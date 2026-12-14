// Medios (videos, música, audios de guías, fotos) en almacenamiento
// S3-compatible, con URLs firmadas (24 h) desde el servidor.
//
// Escrituras (archivos nuevos, incluido el caché de voces TTS):
//   1. Backblaze B2 cuando B2_* está configurado — el bucket de Neon
//      está al ~99% (5 GB), así que lo nuevo va a B2 (10 GB gratis).
//   2. Neon Object Storage si B2 no está configurado.
// Lecturas: se prueba primero el almacén de escritura y luego el
// otro: lo que ya está en Neon sigue cargando, y lo nuevo en B2
// también. No se borra nada de Neon.
// Borrados: se borra de los dos almacenes configurados.
// Backblaze B2 — variables B2_* (verificado 2026-11-26: registro
// SIN tarjeta, 10 GB gratis, salida gratis hasta 3x lo almacenado
// al mes). El bucket debe quedar PRIVADO (los públicos de B2 exigen
// historial de pago o tarjeta).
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
  HeadObjectCommand,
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
    // Neon Object Storage exige path-style (ver skill
    // neon-object-storage).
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
    // Neon Object Storage exige path-style; B2 no. Si el endpoint
    // alterno es de Neon (bucket de otro proyecto), va path-style.
    forcePathStyle: endpoint.includes("neon.tech"),
  };
}

// Almacén donde van los archivos NUEVOS: B2 si está configurado,
// si no Neon. El bucket de Neon está al ~99%, así que lo nuevo va
// a B2 (10 GB gratis).
function writeConfig(): StorageConfig | null {
  return b2Config() ?? neonConfig();
}

// Almacenes configurados, en orden de lectura: primero el de
// escritura y luego el otro. Lo viejo sigue en Neon y lo nuevo en
// B2: los dos cargan.
function readConfigs(): StorageConfig[] {
  const list: StorageConfig[] = [];
  const write = writeConfig();
  if (write) list.push(write);
  for (const cfg of [neonConfig(), b2Config()]) {
    if (cfg && (!write || cfg.kind !== write.kind)) list.push(cfg);
  }
  return list;
}

function configuredStores(): StorageConfig[] {
  return [neonConfig(), b2Config()].filter(
    (cfg): cfg is StorageConfig => cfg !== null,
  );
}

// Almacén donde van los archivos nuevos ("b2" cuando B2 está
// configurado, "neon" si solo está Neon, "none" si no hay ninguno).
export function storageKind(): StorageKind {
  return writeConfig()?.kind ?? "none";
}

export function neonStorageConfigured(): boolean {
  return neonConfig() !== null;
}

export function b2Configured(): boolean {
  return b2Config() !== null;
}

export function storageConfigured(): boolean {
  return writeConfig() !== null;
}

// Un cliente por almacén (la clave incluye endpoint y bucket para
// que un cambio de variables no deje un cliente viejo en caché).
const s3Clients = new Map<string, S3Client>();

function clientFor(cfg: StorageConfig): S3Client {
  const cacheKey = `${cfg.kind}:${cfg.endpoint}:${cfg.bucket}`;
  const existing = s3Clients.get(cacheKey);
  if (existing) return existing;
  const created = new S3Client({
    region: cfg.region,
    endpoint: cfg.endpoint,
    forcePathStyle: cfg.forcePathStyle,
    // FetchHttpHandler (undici): en esta VM el tráfico sale por un proxy
    // de salida (NODE_USE_ENV_PROXY) que el handler Node por defecto no
    // usa. En Render funciona igual.
    requestHandler: new FetchHttpHandler(),
    credentials: { accessKeyId: cfg.keyId, secretAccessKey: cfg.secretKey },
  });
  s3Clients.set(cacheKey, created);
  return created;
}

function httpStatus(err: unknown): number | undefined {
  return (err as { $metadata?: { httpStatusCode?: number } }).$metadata
    ?.httpStatusCode;
}

// Sube un objeto al almacén de escritura (B2 si está configurado,
// si no Neon). Lo usa el caché de voces TTS: el audio generado se
// guarda para reusarlo sin gastar cuota de Gemini. Lanza si no hay
// almacenamiento configurado.
export async function putMediaObject(
  objectKey: string,
  body: Buffer,
  contentType: string,
): Promise<void> {
  const cfg = writeConfig();
  if (!cfg) throw new Error("Almacenamiento no configurado.");
  await clientFor(cfg).send(
    new PutObjectCommand({
      Bucket: cfg.bucket,
      Key: objectKey,
      Body: body,
      ContentType: contentType,
    }),
  );
}

// Baja un objeto completo a memoria. Prueba cada almacén en orden
// (primero el de escritura, luego el otro) y devuelve el primero
// que lo tenga. Devuelve null si no existe en ninguno o no hay
// almacenamiento configurado. Un error distinto de 404 en un
// almacén no impide probar el otro; si ninguno lo tiene, se lanza
// el primer error (para que una mala configuración no pase en
// silencio).
export async function getMediaObject(
  objectKey: string,
): Promise<Buffer | null> {
  let firstError: unknown = null;
  for (const cfg of readConfigs()) {
    try {
      const out = await clientFor(cfg).send(
        new GetObjectCommand({ Bucket: cfg.bucket, Key: objectKey }),
      );
      if (!out.Body) return null;
      const chunks: Buffer[] = [];
      for await (const chunk of out.Body as AsyncIterable<Uint8Array>) {
        chunks.push(Buffer.from(chunk));
      }
      return Buffer.concat(chunks);
    } catch (err) {
      if (httpStatus(err) === 404) continue;
      if (!firstError) firstError = err;
    }
  }
  if (firstError) throw firstError;
  return null;
}

// Borra un objeto de los dos almacenes configurados (el borrado
// en S3 no falla si no existe). No falla si no hay almacenamiento.
// Solo lanza si el borrado falló en todos los almacenes.
export async function deleteMediaObject(objectKey: string): Promise<void> {
  const stores = configuredStores();
  let firstError: unknown = null;
  let succeeded = 0;
  for (const cfg of stores) {
    try {
      await clientFor(cfg).send(
        new DeleteObjectCommand({ Bucket: cfg.bucket, Key: objectKey }),
      );
      succeeded++;
    } catch (err) {
      if (!firstError) firstError = err;
    }
  }
  // Si al menos un almacén borró bien, el objeto ya no está en ese
  // lado; solo se lanza si fallaron todos.
  if (stores.length > 0 && succeeded === 0 && firstError) {
    throw firstError;
  }
}

// URL firmada (24 h) para un objeto del bucket privado. Se firma
// en el almacén que tiene el objeto (se prueba con HEAD en orden:
// primero el de escritura, luego el otro). Si no está en ninguno,
// se firma en el de escritura como antes (la URL dará 404 al
// pedirla). Devuelve null si no hay almacenamiento configurado.
export async function presignedMediaUrl(
  objectKey: string,
): Promise<string | null> {
  const configs = readConfigs();
  if (configs.length === 0) return null;
  for (const cfg of configs) {
    // Neon a veces corta la conexión del HEAD (fetch failed). Antes
    // eso lanzaba error y /media/* respondía 503 aunque la canción
    // sí estaba en el bucket alterno: al tocarla no se seleccionaba.
    // Se reintenta el HEAD y, si aun así no confirma, se firma igual
    // en el almacén de escritura (firmar es local; el GET del
    // teléfono suele entrar aunque el HEAD haya fallado).
    for (let intento = 0; intento < 3; intento++) {
      try {
        await clientFor(cfg).send(
          new HeadObjectCommand({ Bucket: cfg.bucket, Key: objectKey }),
        );
        return getSignedUrl(
          clientFor(cfg),
          new GetObjectCommand({ Bucket: cfg.bucket, Key: objectKey }),
          { expiresIn: 24 * 60 * 60 },
        );
      } catch (err) {
        if (httpStatus(err) === 404) break;
        if (intento < 2)
          await new Promise((r) => setTimeout(r, 300 * (intento + 1)));
      }
    }
  }
  const write = writeConfig();
  if (!write) return null;
  return getSignedUrl(
    clientFor(write),
    new GetObjectCommand({ Bucket: write.bucket, Key: objectKey }),
    { expiresIn: 24 * 60 * 60 },
  );
}
