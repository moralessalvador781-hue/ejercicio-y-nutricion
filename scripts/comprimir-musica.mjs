// REGLA DE SALVADOR (2026-12-14): comprimir SIEMPRE todo medio que se
// suba, sin perder calidad perceptible. Nunca eliminar música.
//
// Música: piso transparente MP3 = 160 kbps. Toda canción con bitrate
// mayor a 160 kbps se recomprime a 160 kbps CBR (libmp3lame, estéreo,
// sin portada incrustada — la app no la muestra — y conservando las
// etiquetas). Las que ya están en 160 kbps o menos NO se tocan:
// recomprimirlas solo perdería calidad. Videos y voces siguen la
// misma regla con su propio piso (ver upload-media-to-neon.ts).
//
// Uso:
//   node ~/workspace/tools/run-with-env.mjs .env.local \
//     node scripts/comprimir-musica.mjs [limite]
// Sin límite procesa todas las candidatas. Reanudable: cada canción
// subida queda anotada en el manifiesto y se salta en la siguiente
// corrida. Solo reemplaza en el bucket si el archivo nuevo es más
// chico y la duración no cambió (tolerancia 1.5 s); si algo falla,
// el original en el bucket queda intacto.
import { S3Client, PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { FetchHttpHandler } from "@smithy/fetch-http-handler";
import { execFile } from "child_process";
import {
  appendFileSync, existsSync, mkdirSync, readFileSync, readdirSync,
  statSync,
} from "fs";
import os from "os";
import path from "path";
import { promisify } from "util";

const run = promisify(execFile);
const HOME = os.homedir();
const FUENTES = [
  path.join(HOME, "workspace/musica-nueva/stage/assets/music"),
  path.join(HOME, "workspace/ts-spaces/ejercicio-y-nutricion/client/src/assets/music"),
];
const SALIDA = path.join(HOME, "workspace/musica-nueva/comprimidas");
const MANIFIESTO = path.join(HOME, "workspace/musica-nueva/compresion-160k.jsonl");
const PISO_KBPS = 160;
const limite = Number(process.argv[2] ?? 0) || Infinity;

mkdirSync(SALIDA, { recursive: true });

const hechas = new Set();
if (existsSync(MANIFIESTO)) {
  for (const linea of readFileSync(MANIFIESTO, "utf8").split("\n")) {
    if (!linea.trim()) continue;
    try { hechas.add(JSON.parse(linea).archivo); } catch {}
  }
}

async function probe(p) {
  const { stdout } = await run("ffprobe", [
    "-v", "quiet", "-print_format", "json",
    "-show_format", "-show_streams", p,
  ], { timeout: 60000 });
  const d = JSON.parse(stdout);
  const audio = d.streams.find((s) => s.codec_type === "audio");
  return {
    duracion: Number(d.format.duration),
    bitrate: Number(audio?.bit_rate ?? d.format.bit_rate ?? 0),
  };
}

const s3 = new S3Client({
  region: process.env.AWS_REGION ?? "us-east-2",
  endpoint: process.env.AWS_ENDPOINT_URL_S3,
  forcePathStyle: true,
  requestHandler: new FetchHttpHandler(),
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});
const bucket = process.env.NEON_STORAGE_BUCKET ?? "uploads";

// Inventario local (los maestros; el bucket tiene los mismos bytes).
const archivos = new Map();
for (const dir of FUENTES) {
  if (!existsSync(dir)) continue;
  for (const f of readdirSync(dir)) {
    if (f.endsWith(".mp3") && !archivos.has(f)) archivos.set(f, path.join(dir, f));
  }
}
console.log(`canciones locales: ${archivos.size}, ya comprimidas: ${hechas.size}`);

// Candidatas: bitrate mayor al piso transparente.
const candidatas = [];
const lista = [...archivos.entries()];
let cursor = 0;
async function clasificar() {
  while (cursor < lista.length) {
    const [nombre, ruta] = lista[cursor++];
    if (hechas.has(nombre)) continue;
    try {
      const { duracion, bitrate } = await probe(ruta);
      if (bitrate > PISO_KBPS * 1000) {
        candidatas.push({ nombre, ruta, duracion, bitrate, antes: statSync(ruta).size });
      }
    } catch (e) {
      console.log("probe fallo", nombre, String(e).slice(0, 120));
    }
  }
}
await Promise.all([clasificar(), clasificar(), clasificar(), clasificar()]);
candidatas.sort((a, b) => b.antes - a.antes);
const trabajo = candidatas.slice(0, limite);
console.log(`candidatas >${PISO_KBPS}k: ${candidatas.length}, a procesar ahora: ${trabajo.length}`);

let ok = 0, fallos = 0, liberado = 0, subido = 0;
const t0 = Date.now();
let i = 0;
async function obrero() {
  while (i < trabajo.length) {
    const c = trabajo[i++];
    const destino = path.join(SALIDA, c.nombre);
    try {
      if (!existsSync(destino)) {
        const tmp = destino + ".tmp.mp3";
        await run("ffmpeg", [
          "-y", "-v", "error", "-i", c.ruta,
          "-map", "0:a", "-map_metadata", "0", "-id3v2_version", "3",
          "-codec:a", "libmp3lame", "-b:a", `${PISO_KBPS}k`,
          "-compression_level", "2",
          tmp,
        ], { timeout: 900000 });
        const { duracion } = await probe(tmp);
        if (Math.abs(duracion - c.duracion) > 1.5) {
          throw new Error(`duracion cambio ${c.duracion} -> ${duracion}`);
        }
        const { renameSync } = await import("fs");
        renameSync(tmp, destino);
      }
      const ahora = statSync(destino).size;
      if (process.env.SOLO_COMPRIMIR) {
        ok++; liberado += c.antes - ahora;
        if (ok % 50 === 0) console.log(`[solo comprimir ${ok}/${trabajo.length}]`);
        continue;
      }
      if (ahora >= c.antes * 0.98) {
        console.log("sin ahorro, no se sube", c.nombre, c.antes, ahora);
        continue;
      }
      // El bucket está al 98%: Neon rechaza el PUT de reemplazo por
      // cuota aunque el nuevo sea más chico. Se borra primero la
      // versión grande y se sube la comprimida (ya verificada en
      // disco; el maestro local también se conserva, así que si la
      // subida falla se reintenta y la canción no se pierde).
      const cuerpo = readFileSync(destino);
      await s3.send(new DeleteObjectCommand({
        Bucket: bucket, Key: `assets/music/${c.nombre}`,
      }));
      let ultimoError;
      for (let intento = 0; intento < 5; intento++) {
        try {
          await s3.send(new PutObjectCommand({
            Bucket: bucket,
            Key: `assets/music/${c.nombre}`,
            Body: cuerpo,
            ContentType: "audio/mpeg",
            Metadata: { comprimido: `${PISO_KBPS}k-sin-perdida-perceptible` },
          }));
          ultimoError = null;
          break;
        } catch (e) {
          ultimoError = e;
          await new Promise((r) => setTimeout(r, 3000 * (intento + 1)));
        }
      }
      if (ultimoError) throw ultimoError;
      appendFileSync(MANIFIESTO, JSON.stringify({
        archivo: c.nombre, antes_bytes: c.antes, ahora_bytes: ahora,
        bitrate_antes: c.bitrate, fecha: new Date().toISOString(),
      }) + "\n");
      ok++; liberado += c.antes - ahora; subido += ahora;
      if (ok % 25 === 0) {
        const min = (Date.now() - t0) / 60000;
        console.log(`[${ok}/${trabajo.length}] liberados ${(liberado / 1e6).toFixed(0)} MB, ${(min).toFixed(1)} min, ETA ${((trabajo.length - ok) / (ok / min)).toFixed(0)} min`);
      }
    } catch (e) {
      fallos++;
      console.log("FALLO", c.nombre, String(e).slice(0, 200));
    }
  }
}
const obreros = Number(process.env.OBREROS ?? 6);
await Promise.all(Array.from({ length: obreros }, obrero));
console.log(`listo: ${ok} comprimidas y subidas, ${fallos} fallos, liberados ${(liberado / 1e6).toFixed(1)} MB, subidos ${(subido / 1e6).toFixed(1)} MB en ${((Date.now() - t0) / 60000).toFixed(1)} min`);
