// Prueba del reajuste del nutriólogo por paciente.
// Uso: npx tsx scripts/test-ajuste-nutriologo.ts
// Verifica: para CADA paciente, según sus complicaciones y su objetivo,
// el nutriólogo virtual genera su reajuste (qué alimentos se quitan o
// se ponen, qué porciones cambian y por qué, en palabras sencillas) y
// ese reajuste se aplica de verdad a su dieta: los filtros médicos que
// ya existían se respetan y el ajuste se refleja en las comidas que ve
// (menú y "Arma tu plato"). Cada paciente ve solo su propio ajuste
// (título y cambios distintos según su evaluación). Con el plan de
// Fernanda, los cambios se dicen distinto para no mentir (porciones
// base chicas y claras en vez de huevo entero). Sin condiciones, el
// ajuste es el de su objetivo y el menú no cambia. La dieta del doctor
// no trae reajuste: la del doctor manda y se muestra sola.
import { computeMetrics as clientMetrics } from "../client/src/offline.ts";
import {
  applyQuickAdjust,
  type LocalState,
} from "../client/src/offline.ts";
import {
  buildDiet,
  buildNutritionistAdjustment,
  plateBuilderGroups,
} from "../client/src/diet.ts";
import type { LocalProfile } from "../client/src/offline.ts";

let pass = 0;
let fail = 0;
function check(name: string, cond: boolean, extra = "") {
  if (cond) {
    pass++;
    console.log(`  PASS ${name}`);
  } else {
    fail++;
    console.log(`  FAIL ${name}${extra ? ` — ${extra}` : ""}`.slice(0, 400));
  }
}

function profile(over: Partial<LocalProfile>): LocalProfile {
  return {
    id: 1,
    name: "Prueba",
    sex: "masculino",
    age: 40,
    weightKg: 120,
    heightCm: 190,
    waistCm: 110,
    neckCm: 42,
    hipCm: 115,
    goal: "mantenerse",
    level: "principiante",
    place: "casa",
    homeEquipment: "ninguno",
    daysPerWeek: 3,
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

function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

function menuText(d: ReturnType<typeof buildDiet>): string {
  return norm(d.meals.flatMap((m) => m.options).join(" "));
}

function groupsText(d: ReturnType<typeof buildDiet>): string {
  return norm(d.foodGroups.flatMap((g) => g.options).join(" "));
}

function hasNone(text: string, words: string[]): boolean {
  return !words.some((w) => {
    // Palabra completa, como isSafe: "pan" no quita "panela".
    const re = new RegExp(`\\b${w}s?\\b`);
    return re.test(text);
  });
}

/* ------------------------- Diabetes ------------------------- */

const diaP = profile({ conditions: "diabetes" });
const dia = buildDiet(diaP, clientMetrics(diaP));
const diaAdj = buildNutritionistAdjustment(diaP);
check("diabetes: el ajuste aplica", diaAdj.applies);
check(
  "diabetes: título propio",
  diaAdj.title === "Tu ajuste por tu diabetes",
  diaAdj.title,
);
check(
  "diabetes: el ajuste trae sus cambios (3 de diabetes + 1 del objetivo)",
  diaAdj.changes.length === 4,
  `fueron ${diaAdj.changes.length}: ${diaAdj.changes.map((c) => c.text).join(" | ")}`,
);
check(
  "diabetes: el menú no trae azúcar, miel, refresco ni jugo",
  hasNone(menuText(dia), ["azucar", "miel", "refresco", "jugo"]),
  menuText(dia).slice(0, 200),
);
check(
  "diabetes: el arroz de la comida baja a ½ taza con más verduras",
  dia.meals
    .find((m) => m.name === "Comida")
    ?.options.some((o) => o.includes("½ taza de arroz cocido y más verduras")) ??
    false,
  dia.meals.find((m) => m.name === "Comida")?.options.join(" | "),
);
check(
  "diabetes: 'Arma tu plato' también baja el arroz y las tortillas",
  groupsText(dia).includes(norm("½ taza de arroz cocido y más verduras")) &&
    groupsText(dia).includes(norm("1 tortilla de maíz")) &&
    !groupsText(dia).includes(norm("2 tortillas de maíz")),
  groupsText(dia).slice(0, 200),
);
// Porciones de tortilla: con subir de peso y diabetes, la comida pasa
// de 4 a 3 tortillas (el factor 0.75 del reajuste).
const subirP = profile({ goal: "subir_peso" });
const subirDiaP = profile({ goal: "subir_peso", conditions: "diabetes" });
const subir = buildDiet(subirP, clientMetrics(subirP));
const subirDia = buildDiet(subirDiaP, clientMetrics(subirDiaP));
const tortillas = (d: ReturnType<typeof buildDiet>): string =>
  d.meals.find((m) => m.name === "Comida")?.options[0] ?? "";
check(
  "diabetes: sin diabetes la comida trae 4 tortillas",
  tortillas(subir).includes("4 tortillas"),
  tortillas(subir),
);
check(
  "diabetes: con diabetes la comida trae 3 tortillas",
  tortillas(subirDia).includes("3 tortillas"),
  tortillas(subirDia),
);
// El objetivo diabetes, sin condición registrada, ajusta igual.
const diaGoalP = profile({ goal: "diabetes" });
const diaGoalAdj = buildNutritionistAdjustment(diaGoalP);
check(
  "diabetes por objetivo: mismo título y mismo factor",
  diaGoalAdj.title === "Tu ajuste por tu diabetes" &&
    diaGoalAdj.carbPortionFactor === 0.75,
  diaGoalAdj.title,
);

/* ------------------------- Hipertensión ------------------------- */

const hiperP = profile({ conditions: "hipertension" });
const hiper = buildDiet(hiperP, clientMetrics(hiperP));
const hiperAdj = buildNutritionistAdjustment(hiperP);
check(
  "hipertensión: título propio",
  hiperAdj.title === "Tu ajuste por tu hipertensión",
  hiperAdj.title,
);
check(
  "hipertensión: el menú no trae embutidos ni sopas instantáneas",
  hasNone(menuText(hiper), ["embutido", "jamon", "tocino", "salchicha", "sopa instantanea"]),
  menuText(hiper).slice(0, 200),
);
check(
  "hipertensión: 'Arma tu plato' tampoco trae embutidos",
  hasNone(groupsText(hiper), ["embutido", "jamon", "tocino", "salchicha"]),
  groupsText(hiper).slice(0, 200),
);

/* ------------------------- Colesterol alto ------------------------- */

const colP = profile({ conditions: "colesterol" });
const col = buildDiet(colP, clientMetrics(colP));
const colAdj = buildNutritionistAdjustment(colP);
check(
  "colesterol: título propio",
  colAdj.title === "Tu ajuste por tu colesterol alto",
  colAdj.title,
);
check(
  "colesterol: el menú no trae frituras, mantequilla ni mayonesa",
  hasNone(menuText(col), ["fritura", "mantequilla", "mayonesa"]),
  menuText(col).slice(0, 200),
);
check(
  "colesterol: el desayuno cambia a 1 huevo con 2 claras",
  col.meals
    .find((m) => m.name === "Desayuno")
    ?.options.some((o) => o.includes("1 huevo con 2 claras revueltas")) ??
    false,
  col.meals.find((m) => m.name === "Desayuno")?.options.join(" | "),
);
check(
  "colesterol: la cena cambia el omelette a 1 huevo con 2 claras",
  col.meals
    .find((m) => m.name === "Cena")
    ?.options.some((o) => o.includes("Omelette de 1 huevo con 2 claras")) ??
    false,
  col.meals.find((m) => m.name === "Cena")?.options.join(" | "),
);

/* ------------------------- Gastritis y digestión ------------------------- */

const gasP = profile({ conditions: "gastritis" });
const gas = buildDiet(gasP, clientMetrics(gasP));
check(
  "gastritis: el menú no trae picante, café, limón ni cítricos",
  hasNone(menuText(gas), ["chile", "picante", "cafe", "limon", "naranja", "toronja", "pina"]),
  menuText(gas).slice(0, 200),
);
const digP = profile({ goal: "gastrointestinal" });
const dig = buildDiet(digP, clientMetrics(digP));
check(
  "digestivo por objetivo: el menú no trae picante, café, cítricos ni frituras",
  hasNone(menuText(dig), ["chile", "picante", "cafe", "limon", "fritura", "frito"]),
  menuText(dig).slice(0, 200),
);
check(
  "digestivo por objetivo: título propio",
  buildNutritionistAdjustment(digP).title === "Tu ajuste por tu digestión",
  buildNutritionistAdjustment(digP).title,
);

/* ------------------------- Enfermedad renal ------------------------- */

const renalP = profile({ conditions: "renal" });
const renal = buildDiet(renalP, clientMetrics(renalP));
const renalAdj = buildNutritionistAdjustment(renalP);
check(
  "renal: el menú no trae embutidos",
  hasNone(menuText(renal), ["embutido", "jamon", "tocino", "salchicha"]),
  menuText(renal).slice(0, 200),
);
check(
  "renal: el ajuste dice que la proteína no se toca",
  renalAdj.changes.some((c) =>
    c.text.includes("Dejamos tu proteína como estaba"),
  ),
  renalAdj.changes.map((c) => c.text).join(" | "),
);

/* ------------------------- Alergias y gustos ------------------------- */

const lacP = profile({ allergies: "lactosa" });
const lac = buildDiet(lacP, clientMetrics(lacP));
const lacAdj = buildNutritionistAdjustment(lacP);
check(
  "alergia a la lactosa: el menú no trae leche, queso ni yogur",
  hasNone(menuText(lac), ["leche", "queso", "yogur", "yogurt", "cottage", "panela"]),
  menuText(lac).slice(0, 200),
);
check(
  "alergia a la lactosa: el ajuste lo dice con su porqué",
  lacAdj.changes.some(
    (c) => c.text.includes("lactosa") && c.why.includes("alergia"),
  ),
  lacAdj.changes.map((c) => c.text).join(" | "),
);
const dislikeP = profile({ dislikes: "aguacate" });
check(
  "lo que no come: el ajuste lo dice",
  buildNutritionistAdjustment(dislikeP).changes.some((c) =>
    c.text.includes("aguacate"),
  ),
);

/* ------------------------- Plan de Fernanda ------------------------- */

const ferDiaP = profile({
  sex: "femenino",
  weightKg: 70,
  heightCm: 165,
  goal: "bajar_grasa",
  conditions: "diabetes",
});
const ferDia = buildDiet(ferDiaP, clientMetrics(ferDiaP));
const ferDiaAdj = buildNutritionistAdjustment(ferDiaP);
check(
  "Fernanda + diabetes: el menú sigue siendo el de Fernanda",
  menuText(ferDia).includes("tilapia"),
  menuText(ferDia).slice(0, 200),
);
check(
  "Fernanda + diabetes: el ajuste NO dice que bajó el arroz (ya viene chico)",
  !ferDiaAdj.changes.some((c) => c.text.includes("Bajamos un poco el arroz")) &&
    ferDiaAdj.changes.some((c) =>
      c.text.includes("porciones chicas"),
    ),
  ferDiaAdj.changes.map((c) => c.text).join(" | "),
);
const ferColP = profile({
  sex: "femenino",
  weightKg: 70,
  heightCm: 165,
  goal: "bajar_grasa",
  conditions: "colesterol",
});
const ferColAdj = buildNutritionistAdjustment(ferColP);
check(
  "Fernanda + colesterol: el ajuste dice que el plan ya usa claras",
  ferColAdj.changes.some((c) => c.text.includes("ya usa claras de huevo")),
  ferColAdj.changes.map((c) => c.text).join(" | "),
);

/* ------------------------- Sin condiciones ------------------------- */

const baseP = profile({});
const base = buildDiet(baseP, clientMetrics(baseP));
const baseAdj = buildNutritionistAdjustment(baseP);
check(
  "sin condiciones: el ajuste es el de su objetivo",
  baseAdj.title === "Tu ajuste para mantenerte en forma",
  baseAdj.title,
);
check(
  "sin condiciones: el menú no cambia (sigue el desayuno de siempre)",
  base.meals
    .find((m) => m.name === "Desayuno")
    ?.options.some((o) => o.includes("Huevos revueltos (2 piezas)")) ??
    false,
  base.meals.find((m) => m.name === "Desayuno")?.options.join(" | "),
);
// Cada paciente ve solo su propio ajuste.
check(
  "cada paciente ve solo su ajuste",
  diaAdj.title !== hiperAdj.title &&
    diaAdj.title !== colAdj.title &&
    hiperAdj.title !== colAdj.title,
  `${diaAdj.title} / ${hiperAdj.title} / ${colAdj.title}`,
);
// El plan trae el ajuste para que la tarjeta lo muestre.
check(
  "buildDiet devuelve el ajuste en el plan",
  dia.adjustment?.title === "Tu ajuste por tu diabetes",
  dia.adjustment?.title ?? "sin ajuste",
);
// El constructor de platos respeta los filtros del reajuste.
const hiperGroups = plateBuilderGroups(hiperP, 30);
const hiperGroupsText = norm(
  hiperGroups.flatMap((g) => g.options.map((o) => `${o.label} ${o.qty}`)).join(" "),
);
check(
  "hipertensión: el constructor tampoco trae embutidos",
  hasNone(hiperGroupsText, ["embutido", "jamon", "tocino", "salchicha"]),
  hiperGroupsText.slice(0, 200),
);

/* ------------- Hábitos con criterio de internista ------------- */
// El reajuste mira a la persona completa: padecimientos y estado
// general (IMC, edad, medicinas). Son hábitos generales y seguros,
// nunca un diagnóstico ni una promesa de cura.
const habitsOf = (p: LocalProfile) =>
  buildNutritionistAdjustment(p, clientMetrics(p)).habits;
const habitTexts = (p: LocalProfile) => habitsOf(p).map((h) => h.text);

check(
  "hábitos diabetes: comer a sus horas y caminar después de comer",
  habitTexts(diaP).includes("Come a tus horas, sin saltarte comidas.") &&
    habitTexts(diaP).includes(
      "Camina un poco después de comer, aunque sean 10 minutos.",
    ),
  habitTexts(diaP).join(" | "),
);
check(
  "hábitos hipertensión: caminar 30 minutos al día",
  habitTexts(hiperP).includes("Camina 30 minutos al día, a tu ritmo."),
  habitTexts(hiperP).join(" | "),
);
check(
  "hábitos renal: el agua la decide su médico",
  habitTexts(renalP).includes(
    "Toma el agua que te dijo tu médico, ni más ni menos.",
  ),
  habitTexts(renalP).join(" | "),
);
check(
  "hábitos gastritis: comer despacio y cenar ligero temprano",
  habitTexts(gasP).includes(
    "Come despacio y cena ligero 2 o 3 horas antes de dormir.",
  ),
  habitTexts(gasP).join(" | "),
);
const medsP = profile({ medications: "metformina" });
check(
  "hábitos con medicinas: seguir tomándolas como dijo su médico",
  habitTexts(medsP).includes(
    "Sigue tomando tus medicinas como te dijo tu médico.",
  ),
  habitTexts(medsP).join(" | "),
);
// IMC 33 (obesidad, 120 kg / 1.90 m): el estado general suma caminar.
check(
  "hábitos obesidad: el IMC suma caminar 30 minutos",
  habitTexts(baseP).includes("Camina 30 minutos al día, a tu ritmo."),
  `IMC ${clientMetrics(baseP).bmi} (${clientMetrics(baseP).bmiCategory}): ${habitTexts(baseP).join(" | ")}`,
);
const flacoP = profile({ weightKg: 45, heightCm: 170, waistCm: 65 });
check(
  "hábitos bajo peso: no saltarse las colaciones",
  habitTexts(flacoP).includes("No te saltes las colaciones."),
  `IMC ${clientMetrics(flacoP).bmi} (${clientMetrics(flacoP).bmiCategory}): ${habitTexts(flacoP).join(" | ")}`,
);
const mayorP = profile({ age: 65 });
check(
  "hábitos 65 años: todo a su ritmo",
  habitTexts(mayorP).includes(
    "Haz todo a tu ritmo y descansa cuando lo necesites.",
  ),
  habitTexts(mayorP).join(" | "),
);
// Sin nada que ajustar, queda el hábito base de caminar.
const sanoP = profile({
  weightKg: 70,
  heightCm: 175,
  waistCm: 85,
  goal: "mantenerse",
});
check(
  "hábitos sin complicaciones: queda el hábito base de caminar",
  habitTexts(sanoP).includes("Camina 30 minutos al día, a tu ritmo."),
  habitTexts(sanoP).join(" | "),
);
// El mismo hábito no se repite aunque dos motivos lo pidan
// (hipertensión + obesidad piden caminar 30 minutos).
const hiperObesoHabits = habitTexts(hiperP);
check(
  "hábitos: caminar 30 minutos no se repite",
  hiperObesoHabits.filter((t) => t === "Camina 30 minutos al día, a tu ritmo.")
    .length === 1,
  hiperObesoHabits.join(" | "),
);
// El plan trae los hábitos para que la tarjeta los muestre.
check(
  "buildDiet devuelve los hábitos en el plan",
  (dia.adjustment?.habits.length ?? 0) > 0,
  dia.adjustment?.habits.map((h) => h.text).join(" | ") ?? "sin hábitos",
);

/* ------------- Ajuste en tiempo real ------------- */
// Marcar o quitar una complicación, cambiar la meta o las
// preferencias actualiza el perfil y, con él, la dieta y el ajuste
// al momento, sin volver a hacer toda la evaluación y sin agregar
// una evaluación nueva (el peso y las medidas no cambiaron).
function localState(p: LocalProfile | null): LocalState {
  return {
    profile: p,
    evaluations: [],
    workoutLogs: [],
    dietAdjustments: [],
    badges: [],
    waterLogs: [],
    seq: 2,
  };
}
const before = localState(baseP);
const afterDiabetes = applyQuickAdjust(before, { conditions: "diabetes" });
check(
  "ajuste rápido: marcar diabetes cambia la condición",
  afterDiabetes.profile?.conditions === "diabetes",
  afterDiabetes.profile?.conditions ?? "sin perfil",
);
check(
  "ajuste rápido: no toca el resto del perfil",
  afterDiabetes.profile?.weightKg === baseP.weightKg &&
    afterDiabetes.profile?.goal === baseP.goal &&
    afterDiabetes.profile?.name === baseP.name,
);
check(
  "ajuste rápido: no agrega una evaluación nueva",
  afterDiabetes.evaluations.length === 0,
);
const afterDiabetesAdj = afterDiabetes.profile
  ? buildNutritionistAdjustment(afterDiabetes.profile)
  : null;
check(
  "ajuste rápido: el ajuste ya es el de diabetes",
  afterDiabetesAdj?.title === "Tu ajuste por tu diabetes",
  afterDiabetesAdj?.title ?? "sin ajuste",
);
const afterDiabetesDiet = afterDiabetes.profile
  ? buildDiet(afterDiabetes.profile, clientMetrics(afterDiabetes.profile))
  : null;
check(
  "ajuste rápido: la dieta ya no trae azúcar",
  afterDiabetesDiet != null &&
    hasNone(menuText(afterDiabetesDiet), ["azucar", "miel", "refresco", "jugo"]),
  afterDiabetesDiet ? menuText(afterDiabetesDiet).slice(0, 200) : "sin dieta",
);
const afterQuit = applyQuickAdjust(afterDiabetes, { conditions: null });
check(
  "ajuste rápido: quitar la complicación vuelve al ajuste base",
  afterQuit.profile != null &&
    buildNutritionistAdjustment(afterQuit.profile).title ===
      "Tu ajuste para mantenerte en forma",
  afterQuit.profile
    ? buildNutritionistAdjustment(afterQuit.profile).title
    : "sin perfil",
);
const afterGoal = applyQuickAdjust(before, { goal: "diabetes" });
check(
  "ajuste rápido: cambiar la meta cambia el ajuste",
  afterGoal.profile != null &&
    buildNutritionistAdjustment(afterGoal.profile).title ===
      "Tu ajuste por tu diabetes",
  afterGoal.profile
    ? buildNutritionistAdjustment(afterGoal.profile).title
    : "sin perfil",
);
const afterPrefs = applyQuickAdjust(before, {
  allergies: "lactosa",
  dislikes: "aguacate",
});
check(
  "ajuste rápido: cambiar preferencias cambia el ajuste",
  afterPrefs.profile != null &&
    buildNutritionistAdjustment(afterPrefs.profile).changes.some((c) =>
      c.text.includes("lactosa"),
    ),
);
check(
  "ajuste rápido: sin perfil no hace nada",
  applyQuickAdjust(localState(null), { conditions: "diabetes" }).profile ===
    null,
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
