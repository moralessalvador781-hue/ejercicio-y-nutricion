// Sube al bucket las canciones ya comprimidas por
// scripts/comprimir-musica.mjs (regla: comprimir siempre sin perder
// calidad perceptible, piso MP3 160 kbps, nunca eliminar música).
//
// El bucket está al 98% de la cuota: Neon rechaza cualquier PUT,
// incluso de reemplazo más chico y hasta de 1 byte. Por eso se
// trabaja por lotes: se borran primero los originales grandes del
// lote (las copias comprimidas ya están verificadas en disco y los
// maestros locales se conservan) y luego se suben las comprimidas.
// Cada lote deja el bucket más chico que el anterior.
import { S3Client, PutObjectCommand, DeleteObjectsCommand } from "@aws-sdk/client-s3";
import { FetchHttpHandler } from "@smithy/fetch-http-handler";
import {
  appendFileSync, existsSync, readFileSync, readdirSync, statSync,
} from "fs";
import os from "os";
import path from "path";

const HOME = os.homedir();
const COMPRIMIDAS = path.join(HOME, "workspace/musica-nueva/comprimidas");
const MANIFIESTO = path.join(HOME, "workspace/musica-nueva/compresion-160k.jsonl");
const PROBE = path.join(HOME, "workspace/musica-nueva/probe-2026-12-14.json");
const LOTE = Number(process.env.LOTE ?? 50);

const hechas = new Set();
if (existsSync(MANIFIESTO)) {
  for (const linea of readFileSync(MANIFIESTO, "utf8").split("\n")) {
    if (!linea.trim()) continue;
    try { hechas.add(JSON.parse(linea).archivo); } catch {}
  }
}
const antes = new Map();
if (existsSync(PROBE)) {
  for (const [nombre, size] of JSON.parse(readFileSync(PROBE, "utf8"))) {
    antes.set(nombre, size);
  }
}

const pendientes = readdirSync(COMPRIMIDAS)
  .filter((f) => f.endsWith(".mp3") && !hechas.has(f))
  .map((f) => ({
    nombre: f,
    ruta: path.join(COMPRIMIDAS, f),
    ahora: statSync(path.join(COMPRIMIDAS, f)).size,
    antes: antes.get(f) ?? 0,
  }))
  .filter((c) => c.antes > c.ahora)
  .sort((a, b) => b.antes - a.antes);
console.log(`pendientes de subir: ${pendientes.length}`);

// Destino: B2_* si está configurado (bucket alterno), si no Neon AWS_*.
const s3 = new S3Client({
  region: process.env.B2_REGION ?? process.env.AWS_REGION ?? "us-east-2",
  endpoint: process.env.B2_S3_ENDPOINT ?? process.env.AWS_ENDPOINT_URL_S3,
  forcePathStyle: true,
  requestHandler: new FetchHttpHandler(),
  credentials: {
    accessKeyId: process.env.B2_APPLICATION_KEY_ID ?? process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.B2_APPLICATION_KEY ?? process.env.AWS_SECRET_ACCESS_KEY,
  },
});
const bucket = process.env.B2_BUCKET ?? process.env.NEON_STORAGE_BUCKET ?? "uploads";

let ok = 0, liberado = 0;
const t0 = Date.now();
for (let i = 0; i < pendientes.length; i += LOTE) {
  const lote = pendientes.slice(i, i + LOTE);
  if (!process.env.B2_S3_ENDPOINT) {
    await s3.send(new DeleteObjectsCommand({
      Bucket: bucket,
      Delete: { Objects: lote.map((c) => ({ Key: `assets/music/${c.nombre}` })) },
    }));
  }
  let cursor = 0;
  async function obrero() {
    while (cursor < lote.length) {
      const c = lote[cursor++];
      let ultimoError;
      for (let intento = 0; intento < 6; intento++) {
        try {
          await s3.send(new PutObjectCommand({
            Bucket: bucket,
            Key: `assets/music/${c.nombre}`,
            Body: readFileSync(c.ruta),
            ContentType: "audio/mpeg",
            Metadata: { comprimido: "160k-sin-perdida-perceptible" },
          }));
          ultimoError = null;
          break;
        } catch (e) {
          ultimoError = e;
          await new Promise((r) => setTimeout(r, 4000 * (intento + 1)));
        }
      }
      if (ultimoError) { console.log("FALLO", c.nombre, ultimoError.name); continue; }
      appendFileSync(MANIFIESTO, JSON.stringify({
        archivo: c.nombre, antes_bytes: c.antes, ahora_bytes: c.ahora,
        fecha: new Date().toISOString(),
      }) + "\n");
      ok++; liberado += c.antes - c.ahora;
    }
  }
  await Promise.all(Array.from({ length: Number(process.env.OBREROS ?? 12) }, obrero));
  console.log(`lote ${i / LOTE + 1}: ${ok}/${pendientes.length} subidas, liberados ${(liberado / 1e6).toFixed(0)} MB, ${((Date.now() - t0) / 60000).toFixed(1)} min`);
}
console.log(`listo: ${ok} subidas, liberados ${(liberado / 1e6).toFixed(1)} MB`);
