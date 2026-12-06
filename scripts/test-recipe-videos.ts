// Prueba de los videos de preparación de las 300 recetas fitness.
// Uso: npx tsx scripts/test-recipe-videos.ts
// Pruebas puras, sin base de datos: cada receta de RECETAS (recipes.ts)
// debe tener su video de YouTube en RECIPE_YOUTUBE (recipeVideos.ts),
// con id válido, título y crédito, idioma y tipo de coincidencia.
// Los videos solo se enlazan/incrustan (youtube-nocookie en la app):
// jamás se descarga nada de YouTube.
import { RECETAS } from "../client/src/recipes.ts";
import { RECIPE_YOUTUBE } from "../client/src/recipeVideos.ts";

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

const YT_ID = /^[A-Za-z0-9_-]{11}$/;
const LANGS = new Set(["es", "en", "otro"]);
const MATCHES = new Set(["exacto-es", "exacto", "cercano"]);

check("hay 300 recetas", RECETAS.length === 300, `${RECETAS.length}`);

const sinVideo = RECETAS.filter((r) => !RECIPE_YOUTUBE[r.id]);
// Regla nueva (auditoría 2026-12-06): todo video presente debe ser de
// preparación real; las recetas sin video de preparación real quedan
// sin video y la app no muestra la sección. La lista de las 14 es
// cerrada: si una receta nueva queda sin video, hay que agregarla aquí
// a conciencia, no por descuido.
const RECETAS_SIN_VIDEO = [
  "cacahuates-con-pasas",
  "calabacita-con-dip-de-yogur",
  "durazno-con-queso-cottage",
  "kiwi-con-yogur-griego",
  "nuez-con-arandanos",
  "pan-con-queso-cottage-y-fresa",
  "pasta-con-res-y-pimiento",
  "puno-de-almendras",
  "puno-de-cacahuates",
  "puno-de-nueces",
  "queso-cottage-con-durazno",
  "tortitas-de-huevo-de-champinones",
  "tortitas-de-huevo-de-jamon-de-pavo",
  "uvas-con-queso-panela",
];
check(
  "solo las 14 recetas auditadas quedan sin video",
  sinVideo.length === RECETAS_SIN_VIDEO.length &&
    JSON.stringify(sinVideo.map((r) => r.id).sort()) ===
      JSON.stringify([...RECETAS_SIN_VIDEO].sort()),
  sinVideo.map((r) => r.id).join(", "),
);

const extras = Object.keys(RECIPE_YOUTUBE).filter(
  (id) => !RECETAS.some((r) => r.id === id),
);
check(
  "no hay videos de recetas que no existen",
  extras.length === 0,
  extras.join(", "),
);

const idMal = RECETAS.filter(
  (r) => RECIPE_YOUTUBE[r.id] && !YT_ID.test(RECIPE_YOUTUBE[r.id].id),
);
check(
  "todos los ids de YouTube tienen formato válido (11 caracteres)",
  idMal.length === 0,
  idMal.map((r) => r.id).join(", "),
);

const sinTitulo = RECETAS.filter(
  (r) => RECIPE_YOUTUBE[r.id] && !RECIPE_YOUTUBE[r.id].title.trim(),
);
check(
  "todos los videos traen su título de YouTube",
  sinTitulo.length === 0,
  sinTitulo.map((r) => r.id).join(", "),
);

const sinCredito = RECETAS.filter(
  (r) => RECIPE_YOUTUBE[r.id] && !RECIPE_YOUTUBE[r.id].credit.trim(),
);
check(
  "todos los videos traen su crédito (canal)",
  sinCredito.length === 0,
  sinCredito.map((r) => r.id).join(", "),
);

const langMal = RECETAS.filter(
  (r) => RECIPE_YOUTUBE[r.id] && !LANGS.has(RECIPE_YOUTUBE[r.id].lang),
);
check(
  "todos los videos traen idioma válido (es/en/otro)",
  langMal.length === 0,
  langMal.map((r) => r.id).join(", "),
);

const matchMal = RECETAS.filter(
  (r) => RECIPE_YOUTUBE[r.id] && !MATCHES.has(RECIPE_YOUTUBE[r.id].match),
);
check(
  "todos los videos traen tipo de coincidencia válido",
  matchMal.length === 0,
  matchMal.map((r) => r.id).join(", "),
);

const cercanoSinNota = RECETAS.filter(
  (r) =>
    RECIPE_YOUTUBE[r.id] &&
    RECIPE_YOUTUBE[r.id].match === "cercano" &&
    !RECIPE_YOUTUBE[r.id].note?.trim(),
);
check(
  "cada video cercano trae su motivo en la nota",
  cercanoSinNota.length === 0,
  cercanoSinNota.map((r) => r.id).join(", "),
);

// Conteo: la mayoría debe ser exacta en español.
const conteo = { "exacto-es": 0, exacto: 0, cercano: 0 };
for (const r of RECETAS) {
  const v = RECIPE_YOUTUBE[r.id];
  if (v) conteo[v.match]++;
}
console.log(
  `  Conteo: exacto-es ${conteo["exacto-es"]}, exacto ${conteo.exacto}, cercano ${conteo.cercano}`,
);
check(
  "al menos 250 videos son exactos en español",
  conteo["exacto-es"] >= 250,
  `${conteo["exacto-es"]}`,
);
check(
  "a lo sumo 20 videos son cercanos",
  conteo.cercano <= 20,
  `${conteo.cercano}`,
);

// Videos reutilizados: solo entre recetas gemelas (mismo platillo con
// otro nombre, p. ej. "Queso cottage con durazno" y "Durazno con queso
// cottage"). Se listan para revisión, no se falla por ellos.
const porVideo = new Map<string, string[]>();
for (const r of RECETAS) {
  const v = RECIPE_YOUTUBE[r.id];
  if (!v) continue;
  const lista = porVideo.get(v.id) ?? [];
  lista.push(r.id);
  porVideo.set(v.id, lista);
}
const reutilizados = [...porVideo.entries()].filter(([, ids]) => ids.length > 1);
console.log(`  Videos reutilizados entre recetas gemelas: ${reutilizados.length}`);
for (const [vid, ids] of reutilizados) {
  console.log(`    ${vid}: ${ids.join(", ")}`);
}
check(
  "ningún video se reutiliza en más de 3 recetas",
  reutilizados.every(([, ids]) => ids.length <= 3),
  reutilizados
    .filter(([, ids]) => ids.length > 3)
    .map(([vid]) => vid)
    .join(", "),
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail > 0 ? 1 : 0);
