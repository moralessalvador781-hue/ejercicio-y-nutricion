// Prueba del orden de la evaluación antes de "Hoy" (orden de Salvador,
// 2026-12-05: "Quiero la evaluación antes de HOY").
// Uso: npx tsx scripts/test-orden-evaluacion.ts
// Prueba estructural por texto (sin importar App.tsx: los imports de
// medios solo los resuelve el plugin de vite, no tsx). Verifica que:
// 1) la pestaña "evaluacion" sea la primera de la barra de pestañas,
// 2) la pestaña por defecto al entrar sea "evaluacion",
// 3) la vista de evaluación muestre la tarjeta "Tu ajuste" antes de
//    los resultados.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const src = readFileSync(
  path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    "../client/src/App.tsx",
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

// 1) Primera pestaña del arreglo `tabs`: "evaluacion", antes que "hoy".
const tabsMatch = src.match(/const tabs: \{ id: Tab; label: string \}\[\] = \[([\s\S]*?)\n  \];/);
const tabsBody = tabsMatch ? tabsMatch[1] : "";
const firstTab = tabsBody.match(/\{\s*id:\s*"([a-z-]+)"/);
check(
  "la primera pestaña es evaluacion",
  firstTab?.[1] === "evaluacion",
  firstTab ? `primera: ${firstTab[1]}` : "no se encontró el arreglo tabs",
);
const evalPos = tabsBody.indexOf('"evaluacion"');
const hoyPos = tabsBody.indexOf('"hoy"');
check(
  "evaluacion aparece antes que hoy en la barra de pestañas",
  evalPos !== -1 && hoyPos !== -1 && evalPos < hoyPos,
);
check(
  "evaluacion aparece una sola vez en la barra de pestañas",
  (tabsBody.match(/\{\s*id:\s*"evaluacion"/g) ?? []).length === 1,
);

// 2) Pestaña por defecto al entrar: "evaluacion".
check(
  "la pestaña por defecto al entrar es evaluacion",
  src.includes('useState<Tab>("evaluacion")'),
);
check(
  "la pestaña por defecto ya no es hoy",
  !src.includes('useState<Tab>("hoy")'),
);

// 3) EvaluacionView muestra "Tu ajuste" antes de "Tus resultados".
const evalView = src.slice(src.indexOf("function EvaluacionView("));
const ajustePos = evalView.indexOf("<TuAjusteCard");
const resultadosPos = evalView.indexOf('aria-label="Resultados de tu evaluación"');
check(
  "la vista de evaluación incluye la tarjeta Tu ajuste",
  ajustePos !== -1,
);
check(
  "Tu ajuste va antes que los resultados en la evaluación",
  ajustePos !== -1 && resultadosPos !== -1 && ajustePos < resultadosPos,
);

// La tarjeta sigue también primera dentro de la vista Hoy (no se quitó).
const hoyView = src.slice(src.indexOf("function HoyView("));
check(
  "Tu ajuste sigue primera dentro de la vista Hoy",
  hoyView.indexOf("<TuAjusteCard") !== -1 &&
    hoyView.indexOf("<TuAjusteCard") < hoyView.indexOf("<header>"),
);

// 4) "Quiero comer…" es pestaña propia, justo después de MI DIETA
// (orden de Salvador, 2026-12-05: no se veía escondida dentro de
// MI DIETA). Un solo lugar: DietaView ya no la muestra.
const dietaPos = tabsBody.indexOf('"dieta"');
const quieroPos = tabsBody.indexOf('"quiero-comer"');
check(
  "la pestaña quiero-comer existe en la barra de pestañas",
  quieroPos !== -1,
);
check(
  "quiero-comer va justo después de dieta en la barra de pestañas",
  dietaPos !== -1 &&
    quieroPos !== -1 &&
    quieroPos > dietaPos &&
    tabsBody.indexOf('"mi-nutriologo"') > quieroPos,
);
check(
  "quiero-comer aparece una sola vez en la barra de pestañas",
  (tabsBody.match(/\{\s*id:\s*"quiero-comer"/g) ?? []).length === 1,
);
check(
  "al tocar quiero-comer se abre QuieroComerView",
  src.includes('tab === "quiero-comer"') &&
    src.includes("<QuieroComerView"),
);
const dietaView = src.slice(src.indexOf("function DietaView("));
check(
  "DietaView ya no muestra la sección Quiero comer",
  !dietaView.includes('aria-label="Quiero comer"'),
);
const quieroView = src.slice(src.indexOf("function QuieroComerView("));
check(
  "QuieroComerView muestra el buscador con su desglose (DishBreakdown)",
  quieroView.includes("<DishBreakdown"),
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
