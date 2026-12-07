// Prueba del formulario de evaluación en 2 pasos (orden de Salvador,
// 2026-12-06).
// Uso: npx tsx scripts/test-formulario-dos-pasos.ts
// Sin base de datos. Cuatro partes:
//   A. Guardado local (client/src/offline.ts) y dieta (client/src/diet.ts):
//      guardar solo el paso 1 genera métricas, dieta y rutina sin
//      errores (con los valores por defecto que el código ya usa para
//      lo que falte); guardar el paso 2 después actualiza el perfil
//      sin perder nada del paso 1 y afina las métricas (% de grasa);
//      el aviso de incompleto aparece cuando falta el paso 2 y se
//      quita al completarlo.
//   B. La rutina real (client/src/catalog.ts): con solo el paso 1 ya
//      se arma la semana completa. El catálogo no se puede importar
//      directo con tsx (sus imports de mp4/gif solo los resuelve el
//      plugin de medios de vite), así que se empaqueta con esbuild
//      en /tmp y se corre el paquete (igual que test-nivel.ts).
//   C. Chequeo por texto (App.tsx): los campos del paso 1 van en el
//      primer formulario y los del paso 2 en el segundo, debajo, como
//      «Completa tu dieta (opcional)»; ningún campo se eliminó; el
//      aviso «Te falta completar tu dieta» está en Evaluación y en
//      Hoy, con botón al paso 2.
//   D. Espejo del servidor: con solo el paso 1, el servidor calcula
//      las mismas métricas que el cliente (su esquema ya acepta los
//      campos del paso 2 como opcionales).
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "esbuild";
import {
  applySaveProfile,
  computeMetrics,
  isDietStepComplete,
  step1SaveArgs,
  step2SaveArgs,
  type LocalProfile,
  type LocalState,
  type Step1Fields,
  type Step2Fields,
} from "../client/src/offline.ts";
import { buildDiet } from "../client/src/diet.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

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

/* ---------- A. Guardar solo el paso 1, luego el paso 2 (local) ---------- */

const EMPTY: LocalState = {
  profile: null,
  evaluations: [],
  workoutLogs: [],
  dietAdjustments: [],
  badges: [],
  waterLogs: [],
  seq: 1,
};

const PASO1: Step1Fields = {
  name: "Prueba",
  sex: "masculino",
  age: 35,
  weightKg: 82,
  heightCm: 175,
  goal: "bajar_grasa",
  level: "intermedio",
  place: "gym",
  homeEquipment: null,
  daysPerWeek: 3,
};

const saved1 = applySaveProfile(EMPTY, step1SaveArgs(null, PASO1, "2026-12-06"));
const p1 = saved1.profile as LocalProfile;
check("guardar solo el paso 1 crea el perfil", p1.name === "Prueba");
check(
  "el paso 1 deja los campos del paso 2 vacíos (no inventa datos)",
  p1.waistCm === null &&
    p1.neckCm === null &&
    p1.hipCm === null &&
    p1.allergies === null &&
    p1.conditions === null &&
    p1.medications === null &&
    p1.dislikes === null,
);
check(
  "el paso 1 deja presupuesto y comidas en su valor por defecto",
  p1.budget === "normal" && p1.mealsPerDay === 5,
);
check(
  "el paso 1 agrega una entrada al historial",
  saved1.evaluations.length === 1,
);
const m1 = computeMetrics(p1);
check(
  "con solo el paso 1 ya hay IMC y calorías",
  m1.bmi > 0 && m1.targetCalories > 0 && m1.proteinG > 0,
  `IMC ${m1.bmi}, ${m1.targetCalories} kcal`,
);
check(
  "con solo el paso 1 no hay % de grasa (faltan las medidas con cinta)",
  m1.bodyFatPct === null,
);
let diet1;
try {
  diet1 = buildDiet(p1, m1);
} catch (e) {
  diet1 = null;
  console.log("  dieta paso 1 lanzó:", e);
}
check(
  "con solo el paso 1 la dieta se arma sin errores",
  diet1 != null && diet1.meals.length === 5,
  diet1 ? `${diet1.meals.length} comidas` : "sin dieta",
);
check(
  "la dieta del paso 1 trae opciones en cada comida",
  diet1 != null && diet1.meals.every((m) => m.options.length > 0),
);

// El paso 2 después: actualiza sin perder el paso 1 y afina.
const PASO2: Step2Fields = {
  waistCm: 90,
  neckCm: 38,
  hipCm: null,
  allergies: "nuez",
  conditions: "diabetes",
  medications: "metformina",
  dislikes: "aguacate",
  budget: "economico",
  mealsPerDay: 4,
};
const saved2 = applySaveProfile(
  saved1,
  step2SaveArgs(p1, PASO2, "2026-12-06"),
);
const p2 = saved2.profile as LocalProfile;
check(
  "guardar el paso 2 no pierde nada del paso 1",
  p2.name === "Prueba" &&
    p2.age === 35 &&
    p2.weightKg === 82 &&
    p2.heightCm === 175 &&
    p2.goal === "bajar_grasa" &&
    p2.level === "intermedio" &&
    p2.place === "gym" &&
    p2.daysPerWeek === 3,
);
check(
  "guardar el paso 2 aplica sus campos",
  p2.waistCm === 90 &&
    p2.neckCm === 38 &&
    p2.allergies === "nuez" &&
    p2.conditions === "diabetes" &&
    p2.medications === "metformina" &&
    p2.dislikes === "aguacate" &&
    p2.budget === "economico" &&
    p2.mealsPerDay === 4,
);
const m2 = computeMetrics(p2);
check(
  "al completar el paso 2, el % de grasa ya se estima",
  m2.bodyFatPct != null && m2.bodyFatPct > 0,
  `grasa ${m2.bodyFatPct}%`,
);
check(
  "el IMC y las calorías no cambian al completar el paso 2",
  m2.bmi === m1.bmi && m2.targetCalories === m1.targetCalories,
);
let diet2;
try {
  diet2 = buildDiet(p2, m2);
} catch (e) {
  diet2 = null;
  console.log("  dieta paso 2 lanzó:", e);
}
check(
  "con el paso 2 completo la dieta se arma sin errores",
  diet2 != null && diet2.meals.length === 4,
  diet2 ? `${diet2.meals.length} comidas` : "sin dieta",
);

// Guardar el paso 1 de nuevo (editar peso) conserva lo del paso 2.
const saved3 = applySaveProfile(
  saved2,
  step1SaveArgs(p2, { ...PASO1, weightKg: 80 }, "2026-12-07"),
);
const p3 = saved3.profile as LocalProfile;
check(
  "editar el paso 1 conserva lo del paso 2",
  p3.weightKg === 80 &&
    p3.waistCm === 90 &&
    p3.allergies === "nuez" &&
    p3.conditions === "diabetes" &&
    p3.mealsPerDay === 4,
);

// Aviso de incompleto: aparece cuando falta el paso 2 y se quita al
// completarlo. En mujeres también pide la cadera.
check("sin perfil, el paso 2 se da por incompleto", isDietStepComplete(null) === false);
check(
  "con solo el paso 1, el paso 2 está incompleto (aviso visible)",
  isDietStepComplete(p1) === false,
);
check(
  "al completar el paso 2, ya no está incompleto (aviso se quita)",
  isDietStepComplete(p2) === true,
);
const mujer1 = applySaveProfile(
  EMPTY,
  step1SaveArgs(null, { ...PASO1, sex: "femenino" }, "2026-12-06"),
).profile as LocalProfile;
const mujerSinCadera = applySaveProfile(
  { ...EMPTY, profile: mujer1, seq: 2 },
  step2SaveArgs(mujer1, { ...PASO2, waistCm: 80, neckCm: 32, hipCm: null }, "2026-12-06"),
).profile as LocalProfile;
check(
  "en mujeres, sin cadera el paso 2 sigue incompleto",
  isDietStepComplete(mujerSinCadera) === false,
);
const mujerCompleta = applySaveProfile(
  { ...EMPTY, profile: mujerSinCadera, seq: 3 },
  step2SaveArgs(mujerSinCadera, { ...PASO2, waistCm: 80, neckCm: 32, hipCm: 100 }, "2026-12-06"),
).profile as LocalProfile;
check(
  "en mujeres, con cadera el paso 2 ya está completo",
  isDietStepComplete(mujerCompleta) === true,
);

/* ------------- B. La rutina real con solo el paso 1 (catálogo) ------------- */

const dir = mkdtempSync(path.join(tmpdir(), "test-formulario-dos-pasos-"));
const entryPath = path.join(dir, "entry.ts");
writeFileSync(
  entryPath,
  `import {
     buildRoutine,
     type RoutineProfile,
   } from ${JSON.stringify(path.join(root, "client/src/catalog.ts"))};
   const checks: { name: string; ok: boolean; extra?: string }[] = [];
   function check(name: string, ok: boolean, extra = "") {
     checks.push({ name, ok, extra });
   }
   // Perfil con solo el paso 1: sin medidas con cinta ni datos de dieta.
   const prof: RoutineProfile = {
     goal: "bajar_grasa",
     level: "intermedio",
     place: "gym",
     homeEquipment: null,
     daysPerWeek: 3,
   };
   const routine = buildRoutine(prof);
   check("con solo el paso 1 la rutina trae 3 días", routine.length === 3, String(routine.length));
   check(
     "cada día trae ejercicios con su prescripción",
     routine.every((d) => d.exercises.length > 0 && d.exercises.every((e) => e.prescription.length > 0)),
   );
   check(
     "la rutina no trae días vacíos",
     routine.every((d) => d.dayLabel.length > 0 && d.focus.length > 0),
   );
   export { checks };
`,
);
const bundlePath = path.join(dir, "bundle.mjs");
await build({
  entryPoints: [entryPath],
  bundle: true,
  platform: "node",
  format: "esm",
  outfile: bundlePath,
  plugins: [
    {
      name: "media-stub",
      setup(b) {
        b.onResolve(
          { filter: /\.(mp4|gif|jpg|jpeg|png|webp)$/ },
          () => ({ path: "media-stub", namespace: "media-stub" }),
        );
        b.onLoad(
          { filter: /.*/, namespace: "media-stub" },
          () => ({ contents: "export default '';", loader: "js" }),
        );
      },
    },
  ],
  logLevel: "silent",
});
const bundled = (await import(pathToFileURL(bundlePath).href)) as {
  checks: { name: string; ok: boolean; extra?: string }[];
};
for (const c of bundled.checks) check(`catálogo: ${c.name}`, c.ok, c.extra);

/* ----------------- C. Cableado en la app (texto de App.tsx) ----------------- */

const app = readFileSync(path.join(root, "client/src/App.tsx"), "utf8");
const form = app.slice(app.indexOf("function ProfileForm("));
const step1Open = form.indexOf("onSubmit={submitStep1}");
const step2Open = form.indexOf("onSubmit={submitStep2}");
check(
  "el formulario tiene dos envíos: paso 1 y paso 2",
  step1Open !== -1 && step2Open !== -1 && step1Open < step2Open,
);
const step1Body = form.slice(step1Open, step2Open);
const step2Body = form.slice(step2Open);
check(
  "el paso 1 trae nombre, sexo, edad, peso, estatura, meta, nivel, lugar y días",
  ["Nombre", "Sexo", "Edad (años)", "Peso (kg)", "Estatura (cm)", "¿Cuál es tu objetivo?", "Tu nivel", "¿Dónde vas a entrenar?", "¿Cuántos días por semana puedes entrenar?"].every(
    (t) => step1Body.includes(t),
  ),
);
check(
  "el paso 1 ya no trae las medidas con cinta ni los datos de dieta",
  !step1Body.includes("Cintura") &&
    !step1Body.includes("Cuello") &&
    !step1Body.includes("Cadera") &&
    !step1Body.includes("Alergias") &&
    !step1Body.includes("Medicamentos"),
);
check(
  "el paso 2 se llama «Completa tu dieta (opcional)» y va debajo del paso 1",
  form.includes("Completa tu dieta (opcional)") &&
    form.includes('id="paso-2-dieta"') &&
    form.indexOf("Completa tu dieta (opcional)") > step1Open &&
    form.indexOf('id="paso-2-dieta"') < step2Open,
);
check(
  "el paso 2 trae cintura, cuello, cadera, alergias, condiciones, medicamentos, gustos, presupuesto y comidas",
  ["Cintura (cm, opcional)", "Cuello (cm, opcional)", "Cadera (cm, opcional)", "Alergias o intolerancias (opcional)", "¿Tienes alguna condición de salud? (opcional)", "Medicamentos que tomas (opcional)", "Alimentos que no te gustan o no comes (opcional)", "¿Cuál es tu presupuesto para comer?", "¿Cuántas comidas haces al día?"].every(
    (t) => step2Body.includes(t),
  ),
);
check(
  "ningún campo se eliminó: todos los del formulario viejo siguen",
  ["Nombre", "Sexo", "Edad (años)", "Peso (kg)", "Estatura (cm)", "Cintura (cm, opcional)", "Cuello (cm, opcional)", "Cadera (cm, opcional)", "¿Cuál es tu objetivo?", "Tu nivel", "¿Dónde vas a entrenar?", "¿Qué tienes en casa?", "¿Cuántos días por semana puedes entrenar?", "Alergias o intolerancias (opcional)", "¿Tienes alguna condición de salud? (opcional)", "Medicamentos que tomas (opcional)", "Alimentos que no te gustan o no comes (opcional)", "¿Cuál es tu presupuesto para comer?", "¿Cuántas comidas haces al día?"].every(
    (t) => form.includes(t),
  ),
);
check(
  "el paso 1 guarda con step1SaveArgs y el paso 2 con step2SaveArgs",
  form.includes("step1SaveArgs(") && form.includes("step2SaveArgs("),
);
check(
  "el paso 1 dice «Calcular y crear mi rutina» y el paso 2 «Guardar y afinar mi dieta»",
  form.includes("Calcular y crear mi rutina") &&
    form.includes("Guardar y afinar mi dieta"),
);
const evalView = app.slice(app.indexOf("function EvaluacionView("));
check(
  "Evaluación avisa «Te falta completar tu dieta» cuando falta el paso 2",
  evalView.includes("Te falta completar tu dieta") &&
    evalView.includes("isDietStepComplete(profile)") &&
    evalView.includes('href="#paso-2-dieta"'),
);
check(
  "el aviso de Evaluación va antes del formulario",
  evalView.indexOf("Te falta completar tu dieta") !== -1 &&
    evalView.indexOf("Te falta completar tu dieta") < evalView.indexOf("<ProfileForm"),
);
const hoyView = app.slice(app.indexOf("function HoyView("));
check(
  "Hoy también avisa «Te falta completar tu dieta» con botón a la evaluación",
  hoyView.includes("Te falta completar tu dieta") &&
    hoyView.includes("isDietStepComplete(profile)") &&
    hoyView.includes("onClick={goEval}") &&
    hoyView.includes("Completar mi dieta"),
);
check(
  "el aviso de Hoy va después de Tu ajuste (no lo tapa)",
  hoyView.indexOf("<TuAjusteCard") !== -1 &&
    hoyView.indexOf("Te falta completar tu dieta") > hoyView.indexOf("<TuAjusteCard"),
);

/* ------------------- D. Espejo del servidor (métricas) ------------------- */

// Igual que test-dieta-1600.ts: el servidor exige DATABASE_URL al
// importarse, así que se carga .env.local antes.
const envText = await readFile(path.join(root, ".env.local"), "utf8");
for (const line of envText.split("\n")) {
  const mm2 = line.match(/^([A-Z_]+)=(.*)$/);
  if (!mm2) continue;
  let v = mm2[2].trim();
  if (v.length >= 2 && v.startsWith('"') && v.endsWith('"')) v = v.slice(1, -1);
  if (!(mm2[1] in process.env)) process.env[mm2[1]] = v;
}
const server = await import("../server/src/actions.ts");
const sm = server.computeMetrics({
  sex: "masculino",
  age: 35,
  weightKg: 82,
  heightCm: 175,
  waistCm: null,
  neckCm: null,
  hipCm: null,
  goal: "bajar_grasa",
  daysPerWeek: 3,
});
check(
  "el servidor calcula lo mismo que el cliente con solo el paso 1",
  sm.bmi === m1.bmi &&
    sm.targetCalories === m1.targetCalories &&
    sm.proteinG === m1.proteinG &&
    sm.bodyFatPct === null,
  `servidor IMC ${sm.bmi}, ${sm.targetCalories} kcal`,
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
