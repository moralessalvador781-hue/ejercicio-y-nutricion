// Prueba de la capa de medios con B2 como almacén de escrituras.
// Uso: npx tsx scripts/test-media-b2.ts
// Prueba pura, sin base de datos y sin llamar a Neon ni a B2 de
// verdad: dos servidores HTTP locales hacen de S3 (uno es Neon y
// otro es B2) y guardan los objetos en memoria por bucket. Verifica:
//   - las subidas nuevas van a B2 cuando B2 está configurado;
//   - la lectura encuentra lo viejo en Neon y lo nuevo en B2;
//   - la URL firmada apunta al almacén que tiene el objeto;
//   - el borrado quita el objeto de los dos almacenes;
//   - sin B2 configurado, todo sigue en Neon como antes.
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";

let pass = 0;
let fail = 0;
function check(name: string, cond: boolean, extra?: string) {
  if (cond) {
    pass++;
    console.log(`  PASS ${name}`);
  } else {
    fail++;
    console.log(`  FAIL ${name}${extra ? ` — ${extra}` : ""}`);
  }
}

// S3 falso en memoria: guarda objetos por `${bucket}/${key}`.
function mockS3() {
  const objects = new Map<string, Buffer>();
  const server = createServer((req: IncomingMessage, res: ServerResponse) => {
    const url = new URL(req.url ?? "/", "http://x");
    const parts = url.pathname.replace(/^\/+/, "").split("/");
    const bucket = parts[0] ?? "";
    const key = parts.slice(1).join("/");
    const mapKey = `${bucket}/${key}`;
    if (req.method === "PUT") {
      const chunks: Buffer[] = [];
      req.on("data", (c: Buffer) => chunks.push(Buffer.from(c)));
      req.on("end", () => {
        objects.set(mapKey, Buffer.concat(chunks));
        res.writeHead(200, { ETag: '"x"' });
        res.end();
      });
      return;
    }
    if (req.method === "GET" || req.method === "HEAD") {
      const body = objects.get(mapKey);
      if (!body) {
        res.writeHead(404, { "Content-Type": "application/xml" });
        res.end(
          `<?xml version="1.0" encoding="UTF-8"?><Error><Code>NoSuchKey</Code><Message>No existe.</Message></Error>`,
        );
        return;
      }
      res.writeHead(200, {
        "Content-Type": "application/octet-stream",
        "Content-Length": String(body.length),
        ETag: '"x"',
      });
      if (req.method === "GET") res.end(body);
      else res.end();
      return;
    }
    if (req.method === "DELETE") {
      objects.delete(mapKey);
      res.writeHead(204);
      res.end();
      return;
    }
    res.writeHead(405);
    res.end();
  });
  return { server, objects };
}

async function listen(server: ReturnType<typeof mockS3>["server"]): Promise<number> {
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("Sin puerto.");
  return address.port;
}

const neon = mockS3();
const b2 = mockS3();
const neonPort = await listen(neon.server);
const b2Port = await listen(b2.server);

// Variables de los dos almacenes (falsas, solo para esta prueba).
process.env.AWS_ACCESS_KEY_ID = "test";
process.env.AWS_SECRET_ACCESS_KEY = "test";
process.env.AWS_ENDPOINT_URL_S3 = `http://127.0.0.1:${neonPort}`;
process.env.AWS_REGION = "us-east-2";
process.env.NEON_STORAGE_BUCKET = "uploads";
process.env.B2_BUCKET = "ejercicio-y-nutricion";
process.env.B2_APPLICATION_KEY_ID = "test";
process.env.B2_APPLICATION_KEY = "test";
process.env.B2_S3_ENDPOINT = `http://127.0.0.1:${b2Port}`;

const {
  b2Configured,
  deleteMediaObject,
  getMediaObject,
  presignedMediaUrl,
  putMediaObject,
  storageConfigured,
  storageKind,
} = await import("../server/src/services/media.ts");

// Semillas: un archivo viejo solo en Neon y uno nuevo solo en B2.
neon.objects.set("uploads/assets/viejo.wav", Buffer.from("viejo"));
b2.objects.set("ejercicio-y-nutricion/assets/nuevo.wav", Buffer.from("nuevo"));

check(
  "con los dos configurados, el almacén de escritura es B2",
  storageKind() === "b2" && b2Configured() && storageConfigured(),
  `storageKind=${storageKind()}`,
);

await putMediaObject("assets/tts-cache/abc.wav", Buffer.from("audio"), "audio/wav");
check(
  "la subida nueva va a B2 y no a Neon",
  b2.objects.has("ejercicio-y-nutricion/assets/tts-cache/abc.wav") &&
    !neon.objects.has("uploads/assets/tts-cache/abc.wav"),
);

const viejo = await getMediaObject("assets/viejo.wav");
check(
  "la lectura encuentra lo viejo en Neon",
  !!viejo && viejo.toString() === "viejo",
  viejo?.toString(),
);

const nuevo = await getMediaObject("assets/nuevo.wav");
check(
  "la lectura encuentra lo nuevo en B2",
  !!nuevo && nuevo.toString() === "nuevo",
  nuevo?.toString(),
);

check(
  "lo que no está en ninguno devuelve null",
  (await getMediaObject("assets/no-existe.wav")) === null,
);

const urlViejo = await presignedMediaUrl("assets/viejo.wav");
check(
  "la URL firmada de lo viejo apunta a Neon",
  !!urlViejo &&
    urlViejo.includes(`127.0.0.1:${neonPort}`) &&
    urlViejo.includes("/uploads/assets/viejo.wav"),
  String(urlViejo),
);

const urlNuevo = await presignedMediaUrl("assets/nuevo.wav");
check(
  "la URL firmada de lo nuevo apunta a B2",
  !!urlNuevo &&
    urlNuevo.includes(`127.0.0.1:${b2Port}`) &&
    urlNuevo.includes("/ejercicio-y-nutricion/assets/nuevo.wav"),
  String(urlNuevo),
);

const urlFalta = await presignedMediaUrl("assets/no-existe.wav");
check(
  "la URL firmada de lo que falta se firma en B2 (escritura) sin lanzar",
  !!urlFalta && urlFalta.includes(`127.0.0.1:${b2Port}`),
  String(urlFalta),
);

// Borrado: el objeto está en los dos almacenes y debe salir de ambos.
neon.objects.set("uploads/assets/compartido.wav", Buffer.from("a"));
b2.objects.set("ejercicio-y-nutricion/assets/compartido.wav", Buffer.from("b"));
await deleteMediaObject("assets/compartido.wav");
check(
  "el borrado quita el objeto de los dos almacenes",
  !neon.objects.has("uploads/assets/compartido.wav") &&
    !b2.objects.has("ejercicio-y-nutricion/assets/compartido.wav"),
);

/* ---------------- Sin B2: todo sigue en Neon como antes ---------------- */

delete process.env.B2_BUCKET;
delete process.env.B2_APPLICATION_KEY_ID;
delete process.env.B2_APPLICATION_KEY;
delete process.env.B2_S3_ENDPOINT;

check(
  "sin B2 configurado, el almacén de escritura es Neon",
  storageKind() === "neon" && !b2Configured() && storageConfigured(),
  `storageKind=${storageKind()}`,
);

await putMediaObject("assets/solo-neon.wav", Buffer.from("n"), "audio/wav");
check(
  "sin B2, la subida va a Neon",
  neon.objects.has("uploads/assets/solo-neon.wav") &&
    !b2.objects.has("ejercicio-y-nutricion/assets/solo-neon.wav"),
);

const soloNeon = await getMediaObject("assets/solo-neon.wav");
check(
  "sin B2, la lectura de Neon funciona",
  !!soloNeon && soloNeon.toString() === "n",
);

check(
  "sin B2, lo que solo estaba en B2 ya no se alcanza",
  (await getMediaObject("assets/nuevo.wav")) === null,
);

neon.server.close();
b2.server.close();

console.log(`\n${pass} PASS, ${fail} FAIL`);
if (fail > 0) process.exit(1);
