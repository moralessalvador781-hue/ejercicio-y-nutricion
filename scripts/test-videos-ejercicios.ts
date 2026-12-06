// Prueba de los videos de ejercicios (auditoría 2026-12-05).
// Uso: npx tsx scripts/test-videos-ejercicios.ts
// Prueba estructural por texto (sin importar catalog.ts: los imports
// de mp4/gif solo los resuelve el plugin de medios de vite, no tsx).
// Verifica que ningún ejercicio se quede sin video, que cada video de
// YouTube tenga un ID válido, que los reemplazos de la auditoría sigan
// en su sitio y que ninguna nota vuelva a excusar un video incorrecto
// ("variante cercana" con otro equipo u otro movimiento).
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const src = readFileSync(
  path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    "../client/src/catalog.ts",
  ),
  "utf8",
);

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

// Recorta el bloque de cada ejercicio del catálogo general por su id.
function exerciseBlock(id: string): string | null {
  const start = src.indexOf(`    id: "${id}",`);
  if (start < 0) return null;
  const end = src.indexOf("\n  },", start);
  return src.slice(start, end < 0 ? undefined : end);
}

const ids = [...src.matchAll(/^    id: "([^"]+)",$/gm)].map((m) => m[1]);
check("44 ejercicios en el catálogo", ids.length === 44, `son ${ids.length}`);
check("sin ids duplicados", new Set(ids).size === ids.length);

for (const id of ids) {
  const block = exerciseBlock(id)!;
  const hasLocal = /video: v\w+/.test(block);
  const yt = block.match(/youtube: \{\s*\n?\s*id: "([A-Za-z0-9_-]{11})"/);
  check(`${id}: tiene video local o de YouTube`, hasLocal || yt !== null);
  if (yt) {
    check(`${id}: ID de YouTube válido`, /^[A-Za-z0-9_-]{11}$/.test(yt[1]));
  }
}

// Secciones: 20 en casa, 6 solo gym, 6 por disciplina.
const casa = ids.filter((id) => {
  const b = exerciseBlock(id)!;
  return !/place: "gym"/.test(b) && !/discipline:/.test(b);
});
check("20 ejercicios en casa", casa.length === 20, `son ${casa.length}`);
for (const d of ["jump", "pilates", "spinning"] as const) {
  const n = ids.filter((id) => exerciseBlock(id)!.includes(`discipline: "${d}"`)).length;
  check(`6 ejercicios de ${d}`, n === 6, `son ${n}`);
}

// Reemplazos de la auditoría 2026-12-05: el ID nuevo está y el viejo no.
const replaced: Array<[string, string, string]> = [
  ["remo-barra", "FWJR5Ve8bnQ", "remo en barra T"],
  ["remo-mancuerna", "dFzUjzfih7k", "pesa rusa"],
  ["peso-muerto-rumano", "hQgFixeXdZo", "barra"],
  ["lagartijas-diamante", "XtU2VQVuLYs", "pesas rusas"],
  ["subidas-plancha", "L4oFJRDAU4Q", "plancha estática"],
  ["spinning-depie", "cAaNLqprVXU", "RFKJdGLP5Jo"],
  ["spinning-sprint", "JV2nqyGCaPE", "vSpinningSentado"],
  ["spinning-recuperacion", "SDW3aHr8xWw", "vSpinningSentado"],
  ["spinning-cadencia", "hpRAEGb5R7I", "vSpinningSentado"],
  ["jump-rodillas", "0GLkpjcIy_Y", "fIp6Xadfy3g"],
  ["spinning-intervalos", "v35xtQRAnnY", "eOWoJFHWaw0"],
];
for (const [id, nuevo] of replaced) {
  const block = exerciseBlock(id)!;
  check(`${id}: usa el video correcto ${nuevo}`, block.includes(`id: "${nuevo}"`));
}
for (const viejo of ["mkU7DH0KcdE", "RFKJdGLP5Jo", "eOWoJFHWaw0", "fIp6Xadfy3g"]) {
  check(`ID viejo ${viejo} ya no está en el catálogo`, !src.includes(viejo));
}

// Créditos corregidos (canal real, no el que decía la app).
check(
  "hip thrust: crédito ScottHermanFitness",
  src.includes("ScottHermanFitness") && !src.includes("CambiaTuFísico"),
);
check(
  "sentadilla búlgara: crédito Karen Zárate",
  src.includes("Karen Zárate") && !src.includes("Vitónica"),
);

// Mujeres: 17 ejercicios y los 5 reemplazos con video de mujer.
const womenSection = src.slice(src.indexOf("export const WOMEN_VIDEOS"));
const womenIds = [...womenSection.matchAll(/^  "?([a-z0-9-]+)"?: \{/gm)].map((m) => m[1]);
check("17 ejercicios en Mujeres", womenIds.length === 17, `son ${womenIds.length}`);
const womenFixed: Array<[string, string]> = [
  ["flexiones", "zdskdkxFVEU"],
  ["hip-thrust", "Zp26q4BY5HE"],
  ["elevaciones-laterales", "8fMad4bSZmg"],
  ["peso-muerto-rumano", "5WxMW-Fu5KU"],
  ["sentadilla-bulgara", "K-6DG1hcHzU"],
];
for (const [id, nuevo] of womenFixed) {
  check(`Mujeres ${id}: usa ${nuevo}`, womenSection.includes(`id: "${nuevo}"`));
}
check(
  "Mujeres: flexiones e hip thrust con crédito de mujer",
  womenSection.includes("Priscilla_bc — una mujer demuestra las flexiones") &&
    womenSection.includes("Girls Gone Strong — una mujer hace el hip thrust"),
);
check(
  "Mujeres: sin créditos falsos de hombre",
  !womenSection.includes("Tommy Training") && !womenSection.includes("CambiaTuFísico"),
);

// Ninguna nota vuelve a excusar un video con otro equipo u otro movimiento.
for (const frase of ["pesa rusa", "barra T", "reto de plancha", "misma tracción", "mismo patrón"]) {
  check(`ninguna nota dice "${frase}"`, !src.includes(frase));
}
check(
  '"barra hexagonal" solo en el peso muerto convencional (no en el rumano)',
  (src.match(/barra hexagonal/g) || []).length === 1 &&
    exerciseBlock("peso-muerto-rumano")!.indexOf("barra hexagonal") < 0,
);

// Los imports de videos locales que se quitaron no quedan huérfanos.
for (const v of ["vRemoMancuerna", "gRemoMancuerna", "vLagartijasDiamante", "gLagartijasDiamante", "vSubidasPlancha", "gSubidasPlancha", "vHombresRemoBarra", "gHombresRemoBarra", "vElevacionesLaterales", "gElevacionesLaterales"]) {
  check(`sin referencias a ${v}`, !src.includes(v));
}

console.log(`\n${pass} PASS, ${fail} FAIL`);
if (fail > 0) process.exit(1);
