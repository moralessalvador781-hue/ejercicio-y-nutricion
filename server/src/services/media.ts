// Medios (videos, música, audios de guías, fotos) en almacenamiento
// S3-compatible, con URLs firmadas (24 h) desde el servidor.
//
// Orden de preferencia (lo primero configurado gana):
//   1. Neon Object Storage — variables AWS_* que inyecta `neon deploy`
//      (AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_ENDPOINT_URL_S3,
//      AWS_REGION; bucket NEON_STORAGE_BUCKET, por defecto "uploads"
//      según neon.ts). Requiere forcePathStyle: true (ver skill
//      neon-object-storage). El bucket es PRIVADO: la app nunca usa
//      enlaces públicos directos, solo URLs firmadas.
//   2. Backblaze B2 — variables B2_* (respaldo; verificado 2026-11-26:
//      registro SIN tarjeta, 10 GB gratis, salida gratis hasta 3x lo
//      almacenado al mes). El bucket debe quedar PRIVADO (los públicos
//      de B2 exigen historial de pago o tarjeta).
//
// Sin ninguno: /media/* sirve el archivo local de MEDIA_LOCAL_DIR
// (respaldo Render) o devuelve 503 (ver server/src/index.ts).
//
// El bucket (Neon o B2) necesita una regla CORS (origen = la URL
// pública de la app, métodos GET y HEAD, encabezado Range) para que
// el service worker pueda cachear los medios y reproducirlos sin
// internet: sin CORS la respuesta es opaca y no se guarda en caché.
// Los scripts de subida (scripts/upload-media-to-neon.ts y
// scripts/upload-media-to-b2.ts) intentan poner esa regla solos; si
// fallan, hay que ponerla a mano en el panel correspondiente.
import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { FetchHttpHandler } from "@smithy/fetch-http-handler";

type StorageKind = "neon" | "b2" | "none";

interface StorageConfig {
  kind: Exclude<StorageKind, "none">;
  bucket: string;
  keyId: string;
  secretKey: string;
  endpoint: string;
  region: string;
  forcePathStyle: boolean;
}

function neonConfig(): StorageConfig | null {
  const keyId = process.env.AWS_ACCESS_KEY_ID ?? "";
  const secretKey = process.env.AWS_SECRET_ACCESS_KEY ?? "";
  const endpoint = process.env.AWS_ENDPOINT_URL_S3 ?? "";
  if (!keyId || !secretKey || !endpoint) return null;
  return {
    kind: "neon",
    bucket: process.env.NEON_STORAGE_BUCKET ?? "uploads",
    keyId,
    secretKey,
    endpoint,
    // Neon Object Storage exige path-style (skill neon-object-storage).
    region: process.env.AWS_REGION ?? "us-east-2",
    forcePathStyle: true,
  };
}

function b2Config(): StorageConfig | null {
  const bucket = process.env.B2_BUCKET ?? "";
  const keyId = process.env.B2_APPLICATION_KEY_ID ?? "";
  const secretKey = process.env.B2_APPLICATION_KEY ?? "";
  const endpoint = process.env.B2_S3_ENDPOINT ?? "";
  if (!bucket || !keyId || !secretKey || !endpoint) return null;
  // La región de firma es la del endpoint S3 de B2, p. ej.
  // https://s3.us-west-004.backblazeb2.com -> us-west-004.
  const m = endpoint.match(/s3\.([^.]+)\.backblazeb2\.com/i);
  return {
    kind: "b2",
    bucket,
    keyId,
    secretKey,
    endpoint,
    region: m?.[1] ?? process.env.B2_REGION ?? "us-west-004",
    forcePathStyle: false,
  };
}

function activeConfig(): StorageConfig | null {
  return neonConfig() ?? b2Config();
}

export function storageKind(): StorageKind {
  return activeConfig()?.kind ?? "none";
}

export function neonStorageConfigured(): boolean {
  return neonConfig() !== null;
}

export function b2Configured(): boolean {
  return b2Config() !== null;
}

export function storageConfigured(): boolean {
  return activeConfig() !== null;
}

let s3: S3Client | null = null;
let s3Kind: StorageKind = "none";

function client(): S3Client | null {
  const cfg = activeConfig();
  if (!cfg) return null;
  if (!s3 || s3Kind !== cfg.kind) {
    s3 = new S3Client({
      region: cfg.region,
      endpoint: cfg.endpoint,
      forcePathStyle: cfg.forcePathStyle,
      // FetchHttpHandler (undici): en esta VM el tráfico sale por un proxy
      // de salida (NODE_USE_ENV_PROXY) que el handler Node por defecto no
      // usa. En Render funciona igual.
      requestHandler: new FetchHttpHandler(),
      credentials: { accessKeyId: cfg.keyId, secretAccessKey: cfg.secretKey },
    });
    s3Kind = cfg.kind;
  }
  return s3;
}

// Sube un objeto al almacenamiento activo (Neon primero, B2
// después). Lo usa el caché de voces TTS: el audio generado se
// guarda para reusarlo sin gastar cuota de Gemini. Lanza si no hay
// almacenamiento configurado.
export async function putMediaObject(
  objectKey: string,
  body: Buffer,
  contentType: string,
): Promise<void> {
  const cfg = activeConfig();
  const c = client();
  if (!cfg || !c) throw new Error("Almacenamiento no configurado.");
  await c.send(
    new PutObjectCommand({
      Bucket: cfg.bucket,
      Key: objectKey,
      Body: body,
      ContentType: contentType,
    }),
  );
}

// Baja un objeto completo a memoria. Devuelve null si no existe o
// no hay almacenamiento configurado.
export async function getMediaObject(
  objectKey: string,
): Promise<Buffer | null> {
  const cfg = activeConfig();
  const c = client();
  if (!cfg || !c) return null;
  try {
    const out = await c.send(
      new GetObjectCommand({ Bucket: cfg.bucket, Key: objectKey }),
    );
    if (!out.Body) return null;
    const chunks: Buffer[] = [];
    for await (const chunk of out.Body as AsyncIterable<Uint8Array>) {
      chunks.push(Buffer.from(chunk));
    }
    return Buffer.concat(chunks);
  } catch (err) {
    const status = (err as { $metadata?: { httpStatusCode?: number } })
      .$metadata?.httpStatusCode;
    if (status === 404) return null;
    throw err;
  }
}

// Borra un objeto. No falla si no existe o no hay almacenamiento.
export async function deleteMediaObject(objectKey: string): Promise<void> {
  const cfg = activeConfig();
  const c = client();
  if (!cfg || !c) return;
  await c.send(
    new DeleteObjectCommand({ Bucket: cfg.bucket, Key: objectKey }),
  );
}

// URL firmada (24 h) para un objeto del bucket privado. Devuelve
// null si no hay almacenamiento configurado.
export async function presignedMediaUrl(
  objectKey: string,
): Promise<string | null> {
  const cfg = activeConfig();
  const c = client();
  if (!cfg || !c) return null;
  return getSignedUrl(
    c,
    new GetObjectCommand({ Bucket: cfg.bucket, Key: objectKey }),
    { expiresIn: 24 * 60 * 60 },
  );
}
