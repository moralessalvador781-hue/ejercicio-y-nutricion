// Prueba de la precarga sin internet de los audios grabados de los guías.
// Uso: npx tsx scripts/test-guia-precache.ts
// Verifica que:
//  - la lista de warmGuiaCache cubre EXACTAMENTE todos los mp3 de
//    guia.ts y guia-i18n.ts (92: 37 español + 37 inglés + 6 portugués
//    + 6 francés + 6 alemán) + los 4 avatares (Marco, Valeria y los 2
//    del nutriólogo), sin faltar ni sobrar ninguno, y que todos los
//    archivos existen en client/public
//  - precacheGuia.ts guarda en el caché "eyn-media-v1" (el mismo
//    MEDIA_CACHE de sw.js: la rama isMedia solo busca ahí), una sola
//    vez, en diferido, solo con internet, sin tumbarse si un archivo
//    falla, y NO precarga música ni videos
//  - main.tsx llama a warmGuiaCache al arrancar
//  - isMedia() de sw.js reconoce /guia/, /guia-tts/ y los 4 avatares
//    (probado de verdad: se extrae la función de sw.js y se ejecuta
//    contra cada URL), y el service worker conserva el caché de medios
//    al activar una versión nueva
//  - simulación sin internet con un stub de CacheStorage: tras
//    warmGuiaCache(), el caché "eyn-media-v1" contiene los 96 archivos
//    y la rama de medios del service worker los serviría desde ahí sin
//    red (es un stub, no un service worker real en un navegador: eso
//    solo se puede probar en el teléfono de Salvador tras el deploy)
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { allGuiaUrls, GUIA_CACHE, warmGuiaCache } from "../client/src/precacheGuia.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p: string) => readFileSync(path.join(root, p), "utf8");

let pass = 0;
let fail = 0;
function check(name: string, ok: boolean, extra = "") {
  if (ok) {
    pass++;
    console.log(`  PASS ${name}`);
  } else {
    fail++;
    console.log(`  FAIL ${name}${extra ? ` — ${extra}` : ""}`);
  }
}

const guia = read("client/src/guia.ts");
const guiaI18n = read("client/src/guia-i18n.ts");
const precache = read("client/src/precacheGuia.ts");
const main = read("client/src/main.tsx");
const sw = read("client/public/sw.js");
const app = read("client/src/App.tsx");

/* ------------- Cobertura exacta: lista vs. fuentes y disco ------------- */

// Todos los mp3 que referencian guia.ts y guia-i18n.ts.
const mp3EnFuentes = new Set<string>();
for (const src of [guia, guiaI18n]) {
  for (const m of src.matchAll(/"(\/guia\/[^"]+\.mp3)"/g)) mp3EnFuentes.add(m[1]);
}
const AVATARES = [
  "/guia-marco.webp",
  "/guia-valeria.webp",
  "/nutriologo-hombre.webp",
  "/nutriologo-mujer.webp",
];
const esperados = new Set([...mp3EnFuentes, ...AVATARES]);
check("las fuentes referencian 92 mp3 de guías", mp3EnFuentes.size === 92, `son ${mp3EnFuentes.size}`);

const lista = allGuiaUrls();
check("allGuiaUrls() devuelve 96 URLs (92 mp3 + 4 avatares)", lista.length === 96, `son ${lista.length}`);
check("allGuiaUrls() sin duplicados", new Set(lista).size === lista.length);
const listaSet = new Set(lista);
const faltan = [...esperados].filter((u) => !listaSet.has(u));
const sobran = lista.filter((u) => !esperados.has(u));
check("la lista cubre todos los mp3 y avatares de las fuentes", faltan.length === 0, faltan.join(", "));
check("la lista no trae nada fuera de las fuentes", sobran.length === 0, sobran.join(", "));

// Cada archivo de la lista existe en client/public.
const faltanDisco = lista.filter((u) => !existsSync(path.join(root, "client/public", u)));
check("todos los archivos de la lista existen en client/public", faltanDisco.length === 0, faltanDisco.join(", "));
check(
  "los 4 avatares existen en client/public",
  AVATARES.every((a) => existsSync(path.join(root, "client/public", a))),
);

/* ------------------------- precacheGuia.ts ------------------------- */

check('precacheGuia usa el caché "eyn-media-v1" (MEDIA_CACHE de sw.js)', GUIA_CACHE === "eyn-media-v1");
check("precacheGuia exporta GUIA_CACHE eyn-media-v1", precache.includes('GUIA_CACHE = "eyn-media-v1"'));
check("precacheGuia junta GUIA_MARCO, GUIA_VALERIA y GUIA_I18N", precache.includes("GUIA_MARCO") && precache.includes("GUIA_VALERIA") && precache.includes("GUIA_I18N"));
check("precacheGuia incluye los 4 avatares", precache.includes("nutriologo-hombre.webp") && precache.includes("nutriologo-mujer.webp"));
check("precacheGuia solo corre una vez por carga", precache.includes("warmed"));
check("precacheGuia corre en diferido", precache.includes("requestIdleCallback") && precache.includes("setTimeout"));
check("precacheGuia solo con internet", precache.includes("navigator.onLine"));
check("precacheGuia no se tumba si un archivo falla", precache.includes("allSettled"));
check("precacheGuia no precarga música ni videos", !precache.includes("/media/") && !precache.includes(".mp4") && !precache.includes("music"));

/* ------------------------- main.tsx y App.tsx ------------------------- */

check("main.tsx importa warmGuiaCache", main.includes('from "./precacheGuia"'));
check("main.tsx llama a warmGuiaCache()", main.includes("warmGuiaCache()"));
check(
  "GuideAudioButton ya no culpa al internet",
  app.includes("El audio aún no está guardado en este teléfono"),
);
check(
  "GuideAudioButton explica abrirlo una vez con internet",
  app.replace(/\s+/g, " ").includes("ábrelo una vez con internet"),
);

/* ------------------------- sw.js: isMedia de verdad ------------------------- */

check('sw.js define MEDIA_CACHE = "eyn-media-v1"', sw.includes('MEDIA_CACHE = "eyn-media-v1"'));
check("sw.js no borra MEDIA_CACHE al activar", sw.includes("k !== MEDIA_CACHE"));

// Extrae la función isMedia de sw.js y la ejecuta contra cada URL.
// isMedia usa la constante MEDIA_HOST_HINTS de sw.js: se extrae
// también, para probar la función tal cual vive en el archivo.
const isMediaSrc = sw.match(/function isMedia\(url\) \{[\s\S]*?\n\}/)?.[0];
const hintsSrc = sw.match(/const MEDIA_HOST_HINTS = \[.*?\];/)?.[0];
check("isMedia() se encontró en sw.js", Boolean(isMediaSrc));
check("MEDIA_HOST_HINTS se encontró en sw.js", Boolean(hintsSrc));
const isMedia = isMediaSrc
  ? (new Function(`${hintsSrc}\nreturn ${isMediaSrc}`)() as (u: URL) => boolean)
  : () => false;
const noReconocidos = lista.filter((u) => !isMedia(new URL(`https://app.example${u}`)));
check("isMedia() reconoce los 96 archivos de la lista", noReconocidos.length === 0, noReconocidos.join(", "));
check(
  "isMedia() reconoce los clips pre-generados /guia-tts/",
  isMedia(new URL("https://app.example/guia-tts/marco-abdominales.mp3")),
);
check(
  "isMedia() reconoce los 4 avatares",
  AVATARES.every((a) => isMedia(new URL(`https://app.example${a}`))),
);
check(
  "isMedia() no se traga un mp3 cualquiera del mismo origen",
  !isMedia(new URL("https://app.example/otros/cosa.mp3")),
);

/* ------------- Simulación sin internet con stub de CacheStorage ------------- */

// Stub mínimo de CacheStorage: guarda qué se añadió en cada caché.
const stored = new Map<string, Set<string>>();
const fakeCaches = {
  open: async (name: string) => {
    if (!stored.has(name)) stored.set(name, new Set());
    const set = stored.get(name)!;
    return {
      add: async (url: string) => {
        set.add(url);
      },
      match: async (req: string) =>
        set.has(req) ? { url: req, fromCache: true } : undefined,
    };
  },
};
(globalThis as unknown as { caches: unknown }).caches = fakeCaches;
// Node 24 trae un navigator global solo-lectura: se redefine.
Object.defineProperty(globalThis, "navigator", {
  value: { onLine: true },
  configurable: true,
});
(globalThis as unknown as { window: unknown }).window = {
  caches: fakeCaches,
  requestIdleCallback: (cb: () => void) => {
    cb();
  },
};

warmGuiaCache();
// cache.add es asíncrono: dar un respiro a las promesas.
await new Promise((r) => setTimeout(r, 100));

const guardados = stored.get("eyn-media-v1");
check(
  'warmGuiaCache() guardó en el caché "eyn-media-v1"',
  Boolean(guardados),
);
check(
  'el caché "eyn-media-v1" tiene los 96 archivos tras warmGuiaCache()',
  guardados?.size === 96,
  `tiene ${guardados?.size ?? 0}`,
);
const faltanCache = lista.filter((u) => !guardados?.has(u));
check("ningún archivo quedó fuera del caché simulado", faltanCache.length === 0, faltanCache.join(", "));

// La rama de medios del service worker, simulada: si isMedia() dice que
// sí y el caché tiene el archivo, se sirve desde el caché sin red.
async function servirSinInternet(urlPath: string): Promise<boolean> {
  const url = new URL(`https://app.example${urlPath}`);
  if (!isMedia(url)) return false;
  const cache = await fakeCaches.open("eyn-media-v1");
  return Boolean(await cache.match(urlPath));
}
check(
  "sin internet se serviría el saludo de Valeria desde el caché",
  await servirSinInternet("/guia/valeria-bienvenida.mp3"),
);
check(
  "sin internet se serviría un ejercicio de Marco desde el caché",
  await servirSinInternet("/guia/marco-flexiones.mp3"),
);
check(
  "sin internet se serviría el avatar del nutriólogo desde el caché",
  await servirSinInternet("/nutriologo-hombre.webp"),
);
check(
  "sin internet NO se serviría un archivo que no está en el caché",
  !(await servirSinInternet("/guia-tts/todavia-no-existe.mp3")),
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
if (fail > 0) process.exit(1);
