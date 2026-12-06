// Prueba de la precarga sin internet de los GIFs de ejercicios.
// Uso: npx tsx scripts/test-gif-precache.ts
// Prueba estructural por texto (sin importar el cliente: los imports de
// gif solo los resuelve el plugin de medios de vite, no tsx).
// Verifica que:
//  - todos los GIFs que referencia el catálogo existen en client/src/gifs
//  - precacheGifs.ts junta las URLs de EXERCISES y WOMEN_VIDEOS y las
//    guarda en el caché "eyn-gifs-v1" (una sola vez, en diferido, solo
//    con internet, sin tumbarse si un GIF falla)
//  - main.tsx llama a warmGifCache al arrancar
//  - el service worker (public/sw.js) conserva el caché de GIFs al
//    activar una versión nueva (no lo borra con los cachés viejos)
//  - womenExercise() conserva el GIF de Mujeres aunque el video sea de
//    YouTube (es archivo local y se ve sin internet)
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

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

const catalog = read("client/src/catalog.ts");
const precache = read("client/src/precacheGifs.ts");
const main = read("client/src/main.tsx");
const sw = read("client/public/sw.js");

// Cada import de GIF del catálogo apunta a un archivo que existe.
const gifImports = [...catalog.matchAll(/from "\.\/gifs\/([^"]+\.gif)"/g)].map(
  (m) => m[1],
);
check("hay imports de GIF en el catálogo", gifImports.length > 0, `son ${gifImports.length}`);
const missing = gifImports.filter((f) => !existsSync(path.join(root, "client/src/gifs", f)));
check("todos los GIFs importados existen en client/src/gifs", missing.length === 0, missing.join(", "));
const onDisk = new Set(readdirSync(path.join(root, "client/src/gifs")).filter((f) => f.endsWith(".gif")));
const orphanImports = gifImports.filter((f) => !onDisk.has(f));
check("sin imports huérfanos de GIF", orphanImports.length === 0);
// Los GIFs viejos que mostraban videos que no eran en casa no se
// reutilizan en los ejercicios EN CASA (tienen su *-casa.gif propio).
for (const viejo of ["flexiones.gif", "lagartijas-abiertas.gif", "press-hombros.gif"]) {
  const varName = `g${viejo
    .replace(".gif", "")
    .replace(/-(.)/g, (_, c: string) => c.toUpperCase())}`;
  // Con coma al final: "gif: gFlexiones," no coincide con "gif: gFlexionesCasa,".
  check(`GIF viejo ${viejo} no cableado en ejercicios en casa`, !catalog.includes(`gif: ${varName},`));
}

// precacheGifs.ts: junta URLs, caché versionado, una sola vez, diferido.
check("precacheGifs exporta GIF_CACHE eyn-gifs-v1", precache.includes('GIF_CACHE = "eyn-gifs-v1"'));
check("precacheGifs junta EXERCISES y WOMEN_VIDEOS", precache.includes("EXERCISES") && precache.includes("WOMEN_VIDEOS"));
check("precacheGifs solo corre una vez por carga", precache.includes("warmed"));
check("precacheGifs corre en diferido", precache.includes("requestIdleCallback") && precache.includes("setTimeout"));
check("precacheGifs solo con internet", precache.includes("navigator.onLine"));
check("precacheGifs no se tumba si un GIF falla", precache.includes("allSettled"));

// main.tsx llama a la precarga al arrancar.
check("main.tsx importa warmGifCache", main.includes('from "./precacheGifs"'));
check("main.tsx llama a warmGifCache()", main.includes("warmGifCache()"));

// El service worker conserva el caché de GIFs al activar.
check("sw.js conoce GIF_CACHE", sw.includes('GIF_CACHE = "eyn-gifs-v1"'));
check(
  "sw.js no borra GIF_CACHE al activar",
  sw.includes("k !== GIF_CACHE"),
);
check(
  "sw.js sirve desde cualquier caché sin internet (caches.match)",
  sw.includes("caches.match(event.request)"),
);

// womenExercise conserva el GIF aunque el video sea de YouTube.
check(
  "womenExercise conserva w.gif con video de YouTube",
  catalog.includes("gif: w.gif ?? undefined"),
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
if (fail > 0) process.exit(1);
