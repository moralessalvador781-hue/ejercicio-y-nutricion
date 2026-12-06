// Prueba del orden de la evaluación y de "Hoy" (orden de Salvador,
// 2026-12-06: al entrar se ve "Hoy"; en la evaluación el formulario
// va primero y los 6 artículos van colapsados).
// Uso: npx tsx scripts/test-orden-evaluacion.ts
// Prueba estructural por texto (sin importar App.tsx: los imports de
// medios solo los resuelve el plugin de vite, no tsx). Verifica que:
// 1) la pestaña "evaluacion" sea la primera de la barra de pestañas,
// 2) la pestaña por defecto al entrar sea "hoy",
// 3) la vista de evaluación muestre el formulario ANTES de los 6
//    artículos "Así evalúa un nutriólogo" (colapsados), y ya no la
//    tarjeta "Tu ajuste" (esa queda solo en "Hoy" y en la dieta).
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

// 2) Pestaña por defecto al entrar: "hoy".
check(
  "la pestaña por defecto al entrar es hoy",
  src.includes('useState<Tab>("hoy")'),
);
check(
  "la pestaña por defecto ya no es evaluacion",
  !src.includes('useState<Tab>("evaluacion")'),
);

// 3) EvaluacionView: el formulario va primero, ANTES de los 6
// artículos "Así evalúa un nutriólogo", que van colapsados con
// <details> (ninguno se elimina). "Tu ajuste" ya no está aquí.
const evalView = src.slice(src.indexOf("function EvaluacionView("));
check(
  "la vista de evaluación ya no incluye la tarjeta Tu ajuste",
  !evalView.includes("<TuAjusteCard"),
);
check(
  "el formulario va antes que los artículos en la evaluación",
  evalView.indexOf("<ProfileForm") !== -1 &&
    evalView.indexOf("<ProfileForm") <
      evalView.indexOf('aria-label="Cómo evalúa un nutriólogo"'),
);
check(
  "los 6 artículos siguen en la evaluación, colapsados con <details>",
  evalView.includes("<details") &&
    !evalView.includes("<article") &&
    [
      "1. Historia clínica y hábitos",
      "2. Peso y estatura",
      "3. Índice de masa corporal (IMC)",
      "4. Composición corporal",
      "5. Gasto de energía",
      "6. Plan y seguimiento",
    ].every((t) => evalView.includes(t)),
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

// 5) Nombres nuevos de las pestañas (2026-12-06): "Mi doctor" para el
// doctor humano con código y "Pregunta al nutriólogo" para el chat
// con la IA. Solo textos: las rutas internas no cambian.
check(
  "la pestaña mi-nutriologo se llama Mi doctor (clave i18n)",
  tabsBody.includes('id: "mi-nutriologo"') &&
    tabsBody.includes('uiText(lang, "miDoctor")'),
);
check(
  "la pestaña nutriologo se llama Pregunta al nutriólogo (clave i18n)",
  tabsBody.includes('id: "nutriologo"') &&
    tabsBody.includes('uiText(lang, "preguntaNutriologo")'),
);
const i18n = readFileSync(
  path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    "../client/src/i18n.ts",
  ),
  "utf8",
);
check(
  "las claves miDoctor y preguntaNutriologo existen en los 5 idiomas",
  (i18n.match(/miDoctor:/g) ?? []).length === 5 &&
    (i18n.match(/preguntaNutriologo:/g) ?? []).length === 5,
);

// 6) Calentamiento arriba de la rutina de hoy (2026-12-06): el mismo
// WarmupView de "Mi rutina", antes de los ejercicios del día.
check(
  "Hoy muestra el calentamiento arriba de la rutina de hoy",
  hoyView.includes("<WarmupView") &&
    hoyView.indexOf("<WarmupView") < hoyView.indexOf("<ExerciseRow"),
);
check(
  "Hoy sin perfil sigue mostrando el botón Hacer mi evaluación",
  hoyView.includes("Hacer mi evaluación") &&
    hoyView.includes("if (!profile || !metrics)"),
);

// 7) La tarjeta del guía va colapsada (2026-12-06): solo avatar,
// nombre y el botón "Escuchar a Marco/Valeria" con el saludo; el
// resto sigue detrás de "Ver más".
const guideCard = src.slice(
  src.indexOf("function GuideCard("),
  src.indexOf("function ExerciseDetail("),
);
check(
  "la tarjeta del guía tiene el botón Escuchar a Marco/Valeria (saludo)",
  guideCard.includes("Escuchar a ${guia.nombre}") &&
    guideCard.includes("src={shown.bienvenida}"),
);
check(
  "la tarjeta del guía se expande con Ver más (bienvenida, consejo y ánimo siguen)",
  guideCard.includes("Ver más") &&
    guideCard.includes("{textoBienvenida}") &&
    guideCard.includes('label="Un consejo"'),
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
