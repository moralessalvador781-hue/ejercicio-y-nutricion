// Prueba del plan de Fernanda para bajar de peso (mujer y hombre).
// Uso: npx tsx scripts/test-dieta-1600.ts
// Verifica: calorías objetivo = máx(1200, mín(1600 mujeres / 1900
// hombres, TDEE−400)), ajustado a cada paciente; proteína 2.0 g/kg y
// menú con las porciones de proteína escaladas por paciente para
// acercarse a su meta diaria; "Arma tu plato" sigue con las porciones
// base exactas de Fernanda; filtros de alergias/condiciones; nota de
// IMC y tip; otros objetivos SIN cambio; el espejo del servidor dice
// los mismos números que el cliente.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { computeMetrics as clientMetrics } from "../client/src/offline.ts";
import { buildDiet, estimateFernandaOptionProtein } from "../client/src/diet.ts";
import type { LocalProfile } from "../client/src/offline.ts";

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

const mujerBajar = profile({});
const m = clientMetrics(mujerBajar);
console.log("Mujer 70 kg bajar:", JSON.stringify(m));
check("mujer bajar: objetivo 1600 kcal", m.targetCalories === 1600, `fue ${m.targetCalories}`);
check("mujer bajar: proteína 2.0 g/kg (140 g)", m.proteinG === 140, `fue ${m.proteinG}`);
check("mujer bajar: TMB/TDEE reales se siguen calculando", m.bmr > 1000 && m.tdee > m.bmr, `bmr ${m.bmr} tdee ${m.tdee}`);

// Proteína del menú: la primera opción de cada comida (la sugerida)
// suma cerca de la meta diaria; tolerancia del 20% por el redondeo de
// las porciones a medidas caseras.
function menuProtein(diet: ReturnType<typeof buildDiet>): number {
  return Math.round(
    diet.meals.reduce((s, x) => s + estimateFernandaOptionProtein(x.options[0] ?? ""), 0),
  );
}
function nearGoal(name: string, got: number, goal: number) {
  check(name, Math.abs(got - goal) <= goal * 0.2, `fue ${got} g, meta ${goal} g`);
}

const hombreBajar = profile({ sex: "masculino", weightKg: 90, heightCm: 175, age: 35, daysPerWeek: 5 });
const h = clientMetrics(hombreBajar);
console.log("Hombre 90 kg bajar:", JSON.stringify(h));
check("hombre bajar: objetivo 1900 kcal", h.targetCalories === 1900, `fue ${h.targetCalories}, tdee ${h.tdee}`);
check("hombre bajar: proteína 2.0 g/kg (180 g)", h.proteinG === 180, `fue ${h.proteinG}`);

// Pacientes chicos y sedentarios: el objetivo baja de la referencia
// (su TDEE−400), nunca por arriba de su gasto menos el déficit.
const mujerChica = profile({ weightKg: 55, heightCm: 160, age: 35, daysPerWeek: 2 });
const mc = clientMetrics(mujerChica);
console.log("Mujer 55 kg sedentaria bajar:", JSON.stringify(mc));
check(
  "mujer chica: objetivo por debajo de 1600 (su TDEE-400)",
  mc.targetCalories === Math.max(1200, Math.round(mc.tdee - 400)) && mc.targetCalories < 1600,
  `fue ${mc.targetCalories}, tdee ${mc.tdee}`,
);
check("mujer chica: proteína 2.0 g/kg (110 g)", mc.proteinG === 110, `fue ${mc.proteinG}`);
const mujerPiso = profile({ weightKg: 50, heightCm: 155, age: 40, daysPerWeek: 1 });
const mp = clientMetrics(mujerPiso);
console.log("Mujer 50 kg sedentaria bajar:", JSON.stringify(mp));
check("mujer chica: piso de 1200 kcal", mp.targetCalories === 1200, `fue ${mp.targetCalories}, tdee ${mp.tdee}`);
const hombreChico = profile({ sex: "masculino", weightKg: 60, heightCm: 165, age: 45, daysPerWeek: 2 });
const hc = clientMetrics(hombreChico);
console.log("Hombre 60 kg sedentario bajar:", JSON.stringify(hc));
check(
  "hombre chico: objetivo por debajo de 1900 (su TDEE-400)",
  hc.targetCalories === Math.max(1200, Math.round(hc.tdee - 400)) && hc.targetCalories < 1900,
  `fue ${hc.targetCalories}, tdee ${hc.tdee}`,
);
check("hombre chico: proteína 2.0 g/kg (120 g)", hc.proteinG === 120, `fue ${hc.proteinG}`);

const mujerMantener = profile({ goal: "mantenerse" });
const mm = clientMetrics(mujerMantener);
check("mujer mantenerse: SIN CAMBIO (TDEE)", mm.targetCalories === Math.round(mm.tdee), `fue ${mm.targetCalories}`);
const mujerSubir = profile({ goal: "subir_peso" });
const ms = clientMetrics(mujerSubir);
check("mujer subir: SIN CAMBIO (TDEE+300)", ms.targetCalories === Math.round(ms.tdee + 300), `fue ${ms.targetCalories}`);

// --- Menú de Fernanda (porciones de proteína escaladas por paciente) ---
const diet = buildDiet(mujerBajar, m);
const allOptions = diet.meals.flatMap((x) => x.options).join(" | ");
console.log("Menú mujer bajar:", JSON.stringify(diet.meals.map((x) => x.options[0]), null, 0));
check("menú: 5 comidas", diet.meals.length === 5);
check("menú: 3 opciones por comida", diet.meals.every((x) => x.options.length === 3));
nearGoal("menú mujer: proteína cerca de su meta (140 g)", menuProtein(diet), 140);
// Las porciones de proteína ya no son las base: se escalaron para
// acercarse a la meta (tilapia y pollo en más gramos, claras en más
// piezas, atún en más de 1/3 de lata, yogur y leche en más cantidad).
function scaledQty(food: string, unit: string): number {
  const mm = allOptions.match(new RegExp(`${food} \\(([^)]+)\\)`));
  if (!mm) return 0;
  const n = mm[1].match(/^(\d+)/);
  return n ? Number(n[1]) : 0;
}
check("menú: tilapia escalada a más de 40 g", scaledQty("Pescado de tilapia", "g") > 40, allOptions);
check("menú: pollo escalado a más de 30 g", scaledQty("Filete de pollo sin piel", "g") > 30, allOptions);
check("menú: claras escaladas a más de 2 pzas", scaledQty("Claras de huevo", "pzas") > 2, allOptions);
check("menú: atún escalado a más de 1/3 de lata", /Atún enlatado en agua \((1 lata|[^)]*latas|2\/3 de lata)\)/.test(allOptions), allOptions);
check("menú: yogur escalado a más de 3 cdas", scaledQty("Yogur griego natural", "cdas") > 3, allOptions);
check("menú: leche escalada a más de 1/2 taza", /Leche descremada \((1 taza|[^)]*tazas)\)/.test(allOptions), allOptions);
for (const p of ["Naranja (2 pzas)", "1/3 de aguacate", "1 cdita de aceite de oliva"]) {
  check(`menú: acompañamiento sin cambio "${p}"`, allOptions.includes(p));
}
// En el menú las verduras, carbohidratos y frutas van dentro de la
// frase (minúsculas y otro orden): se verifican en su forma real.
// Tampoco se escalan: solo la proteína se ajusta por paciente.
const menuLower = allOptions.toLowerCase();
for (const p of [
  "arroz (1/4 de taza)",
  "2 tostadas horneadas",
  "elote (1 pza)",
  "calabacita (1 pza)",
  "brócoli (1 taza)",
  "chayote (1/2 pza)",
  "zanahoria (1 pza)",
  "1/2 manzana verde",
  "fresas (8 pzas)",
]) {
  check(`menú: porción exacta "${p}"`, menuLower.includes(p));
}
// Proteína del menú en los demás casos.
nearGoal("menú hombre: proteína cerca de su meta (180 g)", menuProtein(buildDiet(hombreBajar, h)), 180);
nearGoal("menú mujer chica: proteína cerca de su meta (110 g)", menuProtein(buildDiet(mujerChica, mc)), 110);
nearGoal("menú mujer piso: proteína cerca de su meta (100 g)", menuProtein(buildDiet(mujerPiso, mp)), 100);
nearGoal("menú hombre chico: proteína cerca de su meta (120 g)", menuProtein(buildDiet(hombreChico, hc)), 120);
// Con 3 comidas al día el factor sube (menos comidas, misma meta).
const diet3 = buildDiet(profile({ mealsPerDay: 3 }), m);
check("menú 3 comidas: 3 comidas", diet3.meals.length === 3);
nearGoal("menú 3 comidas: proteína cerca de su meta (140 g)", menuProtein(diet3), 140);
// "Arma tu plato" sigue con las porciones base exactas de Fernanda.
const exactPortions = [
  "Pescado de tilapia (40 g)",
  "Atún enlatado en agua (1/3 de lata)",
  "Filete de pollo sin piel (30 g)",
  "Claras de huevo (2 pzas)",
  "Jamón de pavo (2 reb)",
  "Filete de res (30 g)",
  "Leche descremada (1/2 taza)",
  "Yogur griego natural (3 cdas)",
];
const genericLeftovers = ["Avena cocida", "Quesadillas", "pechuga de pollo a la plancha", "carne molida magra", "Sopa de verduras con", "miel", "mayonesa"];
for (const g of genericLeftovers) {
  check(`menú: sin genérico "${g}"`, !allOptions.includes(g));
}
check("dieta: 1600 kcal en el resumen", diet.calories === 1600, `fue ${diet.calories}`);
check("dieta: proteína 140 g en el resumen", diet.proteinG === 140);
check(
  "dieta: tip 1600 con proteína primero",
  diet.tips.some((t) => t.includes("1600") && t.includes("proteína primero")),
);
check(
  "dieta: nota IMC sin déficit de 400",
  diet.bmiNote.includes("1600") && !diet.bmiNote.includes("400 kcal menos"),
  diet.bmiNote,
);

// --- Arma tu plato ---
const groups = Object.fromEntries(diet.foodGroups.map((g) => [g.name, g.options]));
check("plato: 6 grupos", diet.foodGroups.length === 6);
check("plato: proteínas 6 de Fernanda", (groups["Proteínas"] ?? []).length === 6 && groups["Proteínas"].every((o: string) => exactPortions.some((p) => o.includes(p.split(" (")[0]))));
check("plato: carbohidratos 4 de Fernanda", (groups["Carbohidratos"] ?? []).length === 4);
check("plato: verduras 4 de Fernanda", (groups["Verduras"] ?? []).length === 4);
check("plato: frutas 3 de Fernanda", (groups["Frutas"] ?? []).length === 3);
check("plato: grasas 3 de Fernanda", (groups["Grasas buenas"] ?? []).length === 3);
check("plato: lácteos 2 de Fernanda", (groups["Lácteos"] ?? []).length === 2);
check("plato: crema 1 cda y aguacate 1/3 en grasas", (groups["Grasas buenas"] ?? []).join(" ").includes("Crema (1 cda)") && (groups["Grasas buenas"] ?? []).join(" ").includes("Aguacate (1/3 de pza)"));

// --- Filtros: alergias y condiciones ---
const dietPescado = buildDiet(profile({ allergies: "pescado" }), m);
const allPescado = [...dietPescado.meals.flatMap((x) => x.options), ...dietPescado.foodGroups.flatMap((g) => g.options)].join(" ");
check("filtro: alergia a pescado quita tilapia y atún", !/tilapia|atún|atun/i.test(allPescado));
check("filtro: con alergia a pescado quedan opciones", dietPescado.meals.every((x) => x.options.length > 0));
const dietLactosa = buildDiet(profile({ allergies: "lactosa" }), m);
const allLactosa = [...dietLactosa.meals.flatMap((x) => x.options), ...dietLactosa.foodGroups.flatMap((g) => g.options)].join(" ");
check("filtro: alergia a lactosa quita leche/yogur/crema", !/leche|yogur|yogurt|crema/i.test(allLactosa));
const dietDiabetes = buildDiet(profile({ conditions: "diabetes" }), m);
check("filtro: con diabetes el menú sigue siendo el de Fernanda", dietDiabetes.meals.flatMap((x) => x.options).join(" ").includes("Pescado de tilapia"));
check("filtro: con diabetes hay nota de condición", dietDiabetes.conditionNotes.length > 0);

// --- Hombre: mismo plan de Fernanda, referencia 1900 kcal ---
const dietHombre = buildDiet(hombreBajar, h);
check(
  "hombre: menú de Fernanda (no genérico)",
  dietHombre.meals.flatMap((x) => x.options).join(" ").includes("Pescado de tilapia"),
);
check(
  "hombre: tip 1900 con proteína primero",
  dietHombre.tips.some((t) => t.includes("1900") && t.includes("proteína primero")),
);
check(
  "hombre: nota IMC con 1900 y sin déficit de 400",
  dietHombre.bmiNote.includes("1900") && !dietHombre.bmiNote.includes("400 kcal menos"),
  dietHombre.bmiNote,
);
check("hombre: sin tip 1600", !dietHombre.tips.some((t) => t.includes("1600")));

// --- Espejo del servidor ---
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
const sm = server.computeMetrics(mujerBajar);
check("servidor: mujer bajar 1600 kcal", sm.targetCalories === 1600, `fue ${sm.targetCalories}`);
check("servidor: mujer bajar proteína 140 g", sm.proteinG === 140);
const sh = server.computeMetrics(hombreBajar);
check("servidor: hombre bajar 1900 kcal", sh.targetCalories === 1900, `fue ${sh.targetCalories}`);
check("servidor: hombre bajar proteína 180 g", sh.proteinG === 180);
const smc = server.computeMetrics(mujerChica);
check("servidor: mujer chica por debajo de 1600", smc.targetCalories === mc.targetCalories && smc.targetCalories < 1600, `fue ${smc.targetCalories}`);
const shc = server.computeMetrics(hombreChico);
check("servidor: hombre chico por debajo de 1900", shc.targetCalories === hc.targetCalories && shc.targetCalories < 1900, `fue ${shc.targetCalories}`);
const smp = server.computeMetrics(mujerPiso);
check("servidor: mujer piso 1200 kcal", smp.targetCalories === 1200, `fue ${smp.targetCalories}`);
check("servidor: mismos números que el cliente (mujer)", sm.targetCalories === m.targetCalories && sm.proteinG === m.proteinG && sm.tdee === m.tdee);
check("servidor: mismos números que el cliente (hombre)", sh.targetCalories === h.targetCalories && sh.proteinG === h.proteinG && sh.tdee === h.tdee);

console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
