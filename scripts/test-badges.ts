// Prueba de las insignias por cada meta diaria cumplida.
// Uso: npx tsx scripts/test-badges.ts
// Pruebas puras, sin base de datos: la lógica de insignias y de
// vasos de agua vive en client/src/badges.ts y client/src/offline.ts.
// La tabla del servidor (migración 0016) y el esquema Drizzle se
// verifican leyendo sus archivos: sin conexión directa a Postgres en
// esta VM (puerto 5432 bloqueado), como hacen los demás tests.
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  BADGE_INFO,
  GLASS_ML,
  awardBadge,
  hasBadge,
  sortBadgesDesc,
  waterGoalGlasses,
  waterLitersFor,
  type Badge,
} from "../client/src/badges.ts";
import {
  applyAddWaterGlass,
  applyAwardBadge,
  applyDeleteProfile,
  applyMarkDietDone,
  applyRemoveWaterGlass,
  applySaveProfile,
  glassesForDate,
  type LocalProfile,
  type LocalState,
} from "../client/src/offline.ts";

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

function profile(): LocalProfile {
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
    goal: "ganar_musculo",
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
  };
}

function state(p: LocalProfile | null = profile()): LocalState {
  return {
    profile: p,
    evaluations: [],
    workoutLogs: [],
    dietAdjustments: [],
    badges: [],
    waterLogs: [],
    seq: 10,
  };
}

/* ------------------------- Lógica pura (badges.ts) ------------------------ */

const awarded = awardBadge([], "entrenamiento", "2026-12-05", 1);
check(
  "ganar insignia: se guarda la meta y la fecha",
  awarded.awarded?.kind === "entrenamiento" &&
    awarded.awarded.date === "2026-12-05" &&
    awarded.badges.length === 1,
);
check(
  "ganar insignia: hasBadge la encuentra",
  hasBadge(awarded.badges, "entrenamiento", "2026-12-05"),
);
const again = awardBadge(awarded.badges, "entrenamiento", "2026-12-05", 2);
check(
  "una por meta y por día: la misma meta el mismo día no se gana dos veces",
  again.awarded === null && again.badges.length === 1,
);
const otherKind = awardBadge(awarded.badges, "dieta", "2026-12-05", 2);
check(
  "otra meta el mismo día sí se gana",
  otherKind.awarded?.kind === "dieta" && otherKind.badges.length === 2,
);
const otherDay = awardBadge(awarded.badges, "entrenamiento", "2026-12-06", 2);
check(
  "la misma meta otro día sí se gana",
  otherDay.awarded?.date === "2026-12-06" && otherDay.badges.length === 2,
);
const sorted = sortBadgesDesc([
  { id: 1, kind: "dieta", date: "2026-12-01" },
  { id: 2, kind: "agua", date: "2026-12-05" },
  { id: 3, kind: "entrenamiento", date: "2026-12-03" },
] as Badge[]);
check(
  "la colección se ordena de la más nueva a la más vieja",
  sorted[0].date === "2026-12-05" &&
    sorted[1].date === "2026-12-03" &&
    sorted[2].date === "2026-12-01",
);
check(
  "las tres metas tienen texto corto y sencillo",
  (["entrenamiento", "dieta", "agua"] as const).every(
    (k) =>
      BADGE_INFO[k].title.length > 0 &&
      BADGE_INFO[k].title.length <= 30 &&
      BADGE_INFO[k].text.length > 0 &&
      BADGE_INFO[k].text.length <= 60,
  ),
);

/* ------------------------------ Agua del día ------------------------------ */

check("un vaso son 250 ml", GLASS_ML === 250);
check(
  "meta de agua: 70 kg son 2.5 litros",
  waterLitersFor(70) === 2.5,
  `dio ${waterLitersFor(70)}`,
);
check(
  "meta de vasos: 70 kg son 10 vasos",
  waterGoalGlasses(70) === 10,
  `dio ${waterGoalGlasses(70)}`,
);
check(
  "meta de vasos: 50 kg son 8 vasos",
  waterGoalGlasses(50) === 8,
  `dio ${waterGoalGlasses(50)}`,
);

/* ------------------- Mutaciones del estado local ------------------- */

const dietOnce = applyMarkDietDone(state(), "2026-12-05");
check(
  "seguir la dieta hoy gana la insignia de dieta",
  dietOnce.badges.length === 1 && dietOnce.badges[0].kind === "dieta",
);
const dietTwice = applyMarkDietDone(dietOnce, "2026-12-05");
check(
  "marcar la dieta dos veces el mismo día no duplica la insignia",
  dietTwice.badges.length === 1 && dietTwice.seq === dietOnce.seq,
);
const awardOnce = applyAwardBadge(state(), "entrenamiento", "2026-12-05");
const awardTwice = applyAwardBadge(awardOnce, "entrenamiento", "2026-12-05");
check(
  "entrenar dos veces el mismo día no duplica la insignia",
  awardTwice.badges.length === 1,
);

let water = state();
for (let i = 0; i < 9; i++) {
  water = applyAddWaterGlass(water, { date: "2026-12-05", goalGlasses: 10 });
}
check(
  "9 vasos no ganan la insignia de agua todavía",
  glassesForDate(water, "2026-12-05") === 9 && water.badges.length === 0,
);
water = applyAddWaterGlass(water, { date: "2026-12-05", goalGlasses: 10 });
check(
  "al llegar a la meta de vasos se gana la insignia de agua",
  glassesForDate(water, "2026-12-05") === 10 &&
    water.badges.length === 1 &&
    water.badges[0].kind === "agua",
);
water = applyAddWaterGlass(water, { date: "2026-12-05", goalGlasses: 10 });
check(
  "un vaso más no duplica la insignia de agua",
  water.badges.length === 1 && glassesForDate(water, "2026-12-05") === 11,
);
const waterRemoved = applyRemoveWaterGlass(water, "2026-12-05");
check(
  "quitar un vaso no quita la insignia ya ganada",
  glassesForDate(waterRemoved, "2026-12-05") === 10 &&
    waterRemoved.badges.length === 1,
);
check(
  "los vasos de otro día empiezan en cero",
  glassesForDate(water, "2026-12-06") === 0,
);
const noProfile = applyAddWaterGlass(state(null), {
  date: "2026-12-05",
  goalGlasses: 10,
});
check(
  "sin perfil no se suma agua",
  glassesForDate(noProfile, "2026-12-05") === 0,
);

// Guardar la evaluación no borra las insignias ni los vasos.
const saved = applySaveProfile(awardOnce, {
  name: "Prueba",
  sex: "femenino",
  age: 30,
  weightKg: 71,
  heightCm: 165,
  waistCm: 80,
  neckCm: 32,
  hipCm: 100,
  goal: "ganar_musculo",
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
  today: "2026-12-05",
});
check(
  "guardar la evaluación conserva las insignias",
  saved.badges.length === 1 && saved.badges[0].kind === "entrenamiento",
);
// Borrar el perfil borra también las insignias y el agua.
const deleted = applyDeleteProfile(water);
check(
  "borrar el perfil borra las insignias y los vasos",
  deleted.badges.length === 0 && deleted.waterLogs.length === 0,
);

/* ----------------- Servidor: migración 0016 y esquema ----------------- */

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const migration = readFileSync(
  path.join(root, "db/migrations/0016_badges.sql"),
  "utf8",
);
check(
  "migración 0016: crea la tabla badges",
  migration.includes("CREATE TABLE IF NOT EXISTS badges"),
);
check(
  "migración 0016: una insignia por cuenta, meta y día",
  migration.includes("UNIQUE (account_id, kind, date)"),
);
check(
  "migración 0016: solo acepta las tres metas",
  migration.includes("CHECK (kind IN ('entrenamiento', 'dieta', 'agua'))"),
);
const schema = readFileSync(path.join(root, "db/schema.ts"), "utf8");
check(
  "esquema: tabla badges con clave única por cuenta, meta y día",
  schema.includes('export const badges = pgTable(') &&
    schema.includes('"badges"') &&
    schema.includes("badges_account_kind_date_unique"),
);
const actions = readFileSync(path.join(root, "server/src/actions.ts"), "utf8");
check(
  "servidor: getState devuelve las insignias",
  actions.includes("schema.badges") && actions.includes("badges,"),
);
check(
  "servidor: el espejo guarda las insignias sin duplicarlas",
  actions.includes("onConflictDoNothing()") &&
    actions.includes("schema.badges"),
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
if (fail > 0) process.exit(1);
