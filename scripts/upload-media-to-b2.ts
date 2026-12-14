// REGLA DE SALVADOR (2026-12-14): comprimir SIEMPRE todo medio antes
// de subirlo, sin perder calidad perceptible (música MP3: piso
// 160 kbps, ver scripts/comprimir-musica.mjs; nunca eliminar música).
// Sube los medios de la app (videos MP4, música MP3, audios de los
// guías y fotos) al bucket PRIVADO de Backblaze B2, con la MISMA ruta
// relativa que usan los imports del cliente (assets/...), para que
// las URLs que genera client/vite.config.ts existan:
//   /media/assets/videos/..., /assets/music/...,
//   /assets/guia/..., /assets/gym.jpg, etc.
// (el servidor redirige /media/* a URLs firmadas de B2; ver
// server/src/services/media.ts).
// La lista exacta de archivos es media/MANIFIESTO-MEDIOS.txt (288
// archivos, ~234 MB en el origen).
//
// Uso:
//   MEDIA_SRC=/ruta/client/src  npm run media:upload-b2
// Requiere B2_S3_ENDPOINT, B2_BUCKET, B2_APPLICATION_KEY_ID y
// B2_APPLICATION_KEY en el entorno. Los archivos ya subidos con el
// mismo tamaño se saltan (HEAD antes de PUT).
// El bucket queda PRIVADO (los buckets públicos de B2 exigen
// historial de pago o tarjeta): la app sirve los videos con URLs
// firmadas, nunca con enlaces públicos directos.
// Al final intenta poner la regla CORS del bucket (origen = la URL
// pública de la app, PUBLIC_BASE_URL): sin CORS el service worker
// no puede cachear los medios para usarlos sin internet. Si eso
// falla, hay que poner la regla a mano en el panel de B2.
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import {
  S3Client,
  PutObjectCommand,
  HeadObjectCommand,
  PutBucketCorsCommand,
} from "@aws-sdk/client-s3";

const srcRoot = process.env.MEDIA_SRC;
if (!srcRoot) throw new Error("Falta MEDIA_SRC (ruta a client/src del artifact de Muse).");
const endpoint = process.env.B2_S3_ENDPOINT ?? "";
const bucket = process.env.B2_BUCKET ?? "";
if (!endpoint || !bucket || !process.env.B2_APPLICATION_KEY_ID || !process.env.B2_APPLICATION_KEY) {
  throw new Error("Faltan las credenciales de B2 (ver .env.example).");
}

const region =
  endpoint.match(/s3\.([^.]+)\.backblazeb2\.com/i)?.[1] ??
  process.env.B2_REGION ??
  "us-west-004";

const s3 = new S3Client({
  region,
  endpoint,
  credentials: {
    accessKeyId: process.env.B2_APPLICATION_KEY_ID,
    secretAccessKey: process.env.B2_APPLICATION_KEY,
  },
});

const CONTENT_TYPES: Record<string, string> = {
  ".mp4": "video/mp4",
  ".mp3": "audio/mpeg",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".json": "application/json",
};

async function walk(dir: string): Promise<string[]> {
  const out: string[] = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else out.push(full);
  }
  return out;
}

const assetsDir = path.join(srcRoot, "assets");
const files = (await walk(assetsDir)).filter((f) =>
  Object.keys(CONTENT_TYPES).includes(path.extname(f).toLowerCase()),
);
console.log(`Medios a subir: ${files.length}`);
let uploaded = 0;
let skipped = 0;
for (const file of files) {
  const key = path.relative(srcRoot, file).split(path.sep).join("/");
  const size = (await stat(file)).size;
  try {
    const head = await s3.send(new HeadObjectCommand({ Bucket: bucket, Key: key }));
    if (head.ContentLength === size) {
      skipped++;
      continue;
    }
  } catch {
    // No existe todavía: se sube.
  }
  await s3.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: await readFile(file),
      ContentType: CONTENT_TYPES[path.extname(file).toLowerCase()] ?? "application/octet-stream",
      // Inmutable: nombre de archivo fijo por contenido de la app.
      CacheControl: "public, max-age=31536000, immutable",
    }),
  );
  uploaded++;
  if (uploaded % 25 === 0) console.log(`  subidos ${uploaded}...`);
}
console.log(`Listo: ${uploaded} subidos, ${skipped} ya estaban.`);

// CORS del bucket para que el service worker pueda cachear los
// medios (origen = la app pública). Si falla, ponerlo a mano en B2.
const appOrigin = (process.env.PUBLIC_BASE_URL ?? "").replace(/\/$/, "");
if (appOrigin) {
  try {
    await s3.send(
      new PutBucketCorsCommand({
        Bucket: bucket,
        CORSConfiguration: {
          CORSRules: [
            {
              AllowedOrigins: [appOrigin],
              AllowedMethods: ["GET", "HEAD"],
              AllowedHeaders: ["Range"],
              ExposeHeaders: ["Content-Length", "Content-Range", "Accept-Ranges"],
              MaxAgeSeconds: 86400,
            },
          ],
        },
      }),
    );
    console.log(`CORS del bucket puesto para ${appOrigin}.`);
  } catch (err) {
    console.warn(
      "No se pudo poner el CORS del bucket solo (hay que ponerlo a mano en el panel de B2):",
      err instanceof Error ? err.message : err,
    );
  }
} else {
  console.warn(
    "Sin PUBLIC_BASE_URL no se puso el CORS del bucket: ponlo a mano en el panel de B2 (origen = la URL pública de la app, GET/HEAD, encabezado Range).",
  );
}
console.log("Verifica un video desde la app ya desplegada (/media/assets/...) antes de avisar que está listo.");
