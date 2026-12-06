// Prueba del ajuste de dieta mensual según el progreso.
// Uso: npx tsx scripts/test-dieta-mensual.ts
// Verifica: por defecto el ciclo es semanal (nada cambia para quien
// ya usa la app); cambiar a mensual guarda una base y el próximo
// ajuste toca un mes después; al pasar el mes, el botón de actualizar
// recalcula la dieta con el peso más reciente de las evaluaciones y
// el resumen dice qué cambió (kilos y calorías); en semanal todo
// sigue como antes; el consejo de pesaje cambia según el modo; las
// fórmulas de calorías y proteína no se tocaron (el espejo del
// servidor dice los mismos números que el cliente).
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  applyMonthlyDietAdjustment,
  applySetDietCycle,
  computeMetrics as clientMetrics,
  type LocalEvaluation,
  type LocalProfile,
  type LocalState,
} from "../client/src/offline.ts";
import {
  addMonthsISO,
  buildDiet,
  formatFechaCorta,
  getDietCycle,
  monthlyAdjustmentChange,
  monthlyDietStatus,
  todayISO,
} from "../client/src/diet.ts";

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

function profile(over: Partial<LocalProfile>): LocalProfile {
  return {
    id: 1,
    name: "Prueba",
    sex: "femenino",
    age: 30,
    weightKg: 70,
    heightCm: 165,
    waistCm: 80,
    neckCm: 32,
    hipCm: 100,
    goal: "bajar_grasa",
    level: "principiante",
    place: "casa",
    homeEquipment: "ninguno",
    daysPerWeek: 4,
    allergies: null,
    conditions: null,
    medications: null,
    dislikes: null,
    budget: "normal",
    mealsPerDay: 5,
    updatedAt: new Date().toISOString(),
    ...over,
  };
}

function state(p: LocalProfile, evaluations: LocalEvaluation[] = []): LocalState {
  return {
    profile: p,
    evaluations,
    workoutLogs: [],
    dietAdjustments: [],
    badges: [],
    waterLogs: [],
    seq: 10,
  };
}

function evaluation(
  p: LocalProfile,
  date: string,
  weightKg: number,
  id: number,
): LocalEvaluation {
  const m = clientMetrics({ ...p, weightKg });
  return {
    id,
    date,
    weightKg,
    bmi: m.bmi,
    bodyFatPct: m.bodyFatPct,
    bmr: m.bmr,
    tdee: m.tdee,
    targetCalories: m.targetCalories,
    proteinG: m.proteinG,
  };
}

// --- Ciclo por defecto: semanal, sin tocar nada ---

const pSemanal = profile({});
check("por defecto el ciclo es semanal", getDietCycle(pSemanal) === "semanal");
const stSemanal = monthlyDietStatus(pSemanal, [], "2026-12-05");
check("semanal: no debe ajuste", stSemanal.due === false);
check(
  "semanal: la dieta usa el peso del perfil",
  stSemanal.basisWeightKg === 70,
);

// --- Fechas: sumar un mes de calendario ---

check("ene 31 + 1 mes = feb 28", addMonthsISO("2026-01-31", 1) === "2026-02-28");
check("dic 15 + 1 mes = ene 15", addMonthsISO("2026-12-15", 1) === "2027-01-15");
check("may 5 + 1 mes = jun 5", addMonthsISO("2026-05-05", 1) === "2026-06-05");
check("feb 28 + 1 mes = mar 28", addMonthsISO("2026-02-28", 1) === "2026-03-28");
check("fecha corta en español", formatFechaCorta("2026-12-05") === "5 dic 2026");
check("todayISO da YYYY-MM-DD", /^\d{4}-\d{2}-\d{2}$/.test(todayISO()));

// --- Cambiar a mensual guarda la base ---

const pMensual = profile({ weightKg: 70 });
const s1 = applySetDietCycle(state(pMensual), {
  cycle: "mensual",
  today: "2026-11-05",
});
check("cambiar a mensual guarda el ciclo", getDietCycle(s1.profile!) === "mensual");
check("cambiar a mensual crea la base", s1.dietAdjustments.length === 1);
check(
  "la base es la dieta de hoy",
  s1.dietAdjustments[0]!.date === "2026-11-05" &&
    s1.dietAdjustments[0]!.weightKg === 70,
);
const st1 = monthlyDietStatus(s1.profile!, s1.dietAdjustments, "2026-11-20");
check("antes del mes no debe ajuste", st1.due === false);
check(
  "el próximo ajuste es un mes después",
  st1.nextDate === "2026-12-05",
  `fue ${st1.nextDate}`,
);
check(
  "el último ajuste es la base",
  st1.lastDate === "2026-11-05",
);

// --- Volver a semanal no borra el historial ---

const s1b = applySetDietCycle(s1, { cycle: "semanal", today: "2026-11-20" });
check("volver a semanal guarda el ciclo", getDietCycle(s1b.profile!) === "semanal");
check("volver a semanal conserva el historial", s1b.dietAdjustments.length === 1);

// --- Flujo mensual completo: un mes de progreso y actualizar ---

const pFlujo = profile({ weightKg: 70 });
const sBase = applySetDietCycle(state(pFlujo), {
  cycle: "mensual",
  today: "2026-11-05",
});
const evals = [
  evaluation(pFlujo, "2026-11-20", 69, 2),
  evaluation(pFlujo, "2026-12-01", 68, 3),
];
const sProgreso: LocalState = { ...sBase, evaluations: evals };
const stAntes = monthlyDietStatus(
  sProgreso.profile!,
  sProgreso.dietAdjustments,
  "2026-12-05",
);
check("al cumplir el mes sí debe ajuste", stAntes.due === true);
check(
  "antes de actualizar, la dieta sigue con el peso base",
  stAntes.basisWeightKg === 70,
);
// La dieta en pantalla antes de actualizar usa el peso base (70 kg).
const dietAntes = buildDiet(
  { ...pFlujo, weightKg: stAntes.basisWeightKg },
  clientMetrics({ ...pFlujo, weightKg: stAntes.basisWeightKg }),
);
check("antes de actualizar: agua con 70 kg", dietAntes.waterLiters === 2.5);

const sActual = applyMonthlyDietAdjustment(sProgreso, { today: "2026-12-05" });
check(
  "al actualizar, el perfil toma el peso más reciente",
  sActual.profile!.weightKg === 68,
);
check("al actualizar se guarda el ajuste", sActual.dietAdjustments.length === 2);
const ultimo = sActual.dietAdjustments[1]!;
const cambio = monthlyAdjustmentChange(ultimo);
check("el resumen dice -2 kg", cambio.weightDeltaKg === -2, `fue ${cambio.weightDeltaKg}`);
check(
  "el ajuste guarda el peso anterior",
  ultimo.prevWeightKg === 70 && ultimo.weightKg === 68,
);
const stDespues = monthlyDietStatus(
  sActual.profile!,
  sActual.dietAdjustments,
  "2026-12-05",
);
check("después de actualizar ya no debe ajuste", stDespues.due === false);
check(
  "el próximo ajuste es un mes después del nuevo",
  stDespues.nextDate === "2027-01-05",
  `fue ${stDespues.nextDate}`,
);
check(
  "después de actualizar, la dieta usa el peso nuevo",
  stDespues.basisWeightKg === 68,
);
const dietDespues = buildDiet(
  { ...pFlujo, weightKg: stDespues.basisWeightKg },
  clientMetrics({ ...pFlujo, weightKg: stDespues.basisWeightKg }),
);
check("después de actualizar: agua con 68 kg", dietDespues.waterLiters === 2.4);
check(
  "las evaluaciones y el resto del estado no se tocan",
  sActual.evaluations.length === 2 && sActual.workoutLogs.length === 0,
);

// --- Las calorías sí se mueven cuando el gasto cambia ---

const pHombre = profile({
  sex: "masculino",
  age: 35,
  weightKg: 80,
  heightCm: 180,
  waistCm: 90,
  neckCm: 40,
  hipCm: null,
  goal: "ganar_musculo",
  daysPerWeek: 5,
});
const sHombre = applySetDietCycle(state(pHombre), {
  cycle: "mensual",
  today: "2026-11-05",
});
const sHombreProgreso: LocalState = {
  ...sHombre,
  evaluations: [evaluation(pHombre, "2026-12-01", 78, 2)],
};
const sHombreAct = applyMonthlyDietAdjustment(sHombreProgreso, {
  today: "2026-12-05",
});
const cambioHombre = monthlyAdjustmentChange(sHombreAct.dietAdjustments[1]!);
check(
  "hombre ganar músculo: -2 kg en el resumen",
  cambioHombre.weightDeltaKg === -2,
);
check(
  "hombre ganar músculo: las calorías bajan con el peso",
  cambioHombre.caloriesDelta === -34,
  `fue ${cambioHombre.caloriesDelta}`,
);
check(
  "hombre ganar músculo: la proteína baja con el peso",
  cambioHombre.proteinDeltaG === -4,
  `fue ${cambioHombre.proteinDeltaG}`,
);

// --- Sin evaluaciones, actualizar usa el peso del perfil ---

const sSinEval = applyMonthlyDietAdjustment(
  applySetDietCycle(state(profile({ weightKg: 70 })), {
    cycle: "mensual",
    today: "2026-11-05",
  }),
  { today: "2026-12-05" },
);
check(
  "sin evaluaciones el peso no cambia",
  sSinEval.profile!.weightKg === 70 &&
    monthlyAdjustmentChange(sSinEval.dietAdjustments[1]!).weightDeltaKg === 0,
);

// --- El consejo de pesaje cambia según el modo ---

const dietSemanal = buildDiet(profile({}), clientMetrics(profile({})));
check(
  "semanal: el consejo dice una vez por semana",
  dietSemanal.tips.some((t) => t.includes("una vez por semana")),
);
const dietMensual = buildDiet(
  profile({ dietCycle: "mensual" }),
  clientMetrics(profile({ dietCycle: "mensual" })),
);
check(
  "mensual: el consejo dice una vez al mes",
  dietMensual.tips.some((t) => t.includes("una vez al mes")),
);
check(
  "mensual: el consejo ya no dice una vez por semana",
  !dietMensual.tips.some((t) => t.includes("una vez por semana")),
);
check(
  "mensual: las calorías no cambian por el modo",
  dietMensual.calories === dietSemanal.calories,
);

// --- Espejo del servidor: mismos números con el peso del ajuste ---

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const envText = await readFile(path.join(root, ".env.local"), "utf8");
for (const line of envText.split("\n")) {
  const mm2 = line.match(/^([A-Z_]+)=(.*)$/);
  if (!mm2) continue;
  let v = mm2[2].trim();
  if (v.length >= 2 && v.startsWith('"') && v.endsWith('"')) v = v.slice(1, -1);
  if (!(mm2[1] in process.env)) process.env[mm2[1]] = v;
}
const server = await import("../server/src/actions.ts");
const efectivo = { ...pFlujo, weightKg: 68 };
const mc = clientMetrics(efectivo);
const ms = server.computeMetrics(efectivo);
check(
  "servidor: mismos números que el cliente con el peso mensual",
  ms.targetCalories === mc.targetCalories &&
    ms.proteinG === mc.proteinG &&
    ms.tdee === mc.tdee,
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
