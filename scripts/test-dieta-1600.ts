// Prueba del plan 1600 kcal (Fernanda) para mujer que baja de peso.
// Uso: npx tsx scripts/test-dieta-1600.ts
// Verifica: calorías objetivo 1600 solo para mujer + bajar_grasa,
// proteína 2.0 g/kg, menú y "Arma tu plato" con los alimentos y
// porciones exactas de Fernanda, filtros de alergias/condiciones,
// nota de IMC y tip; hombre y otros objetivos SIN cambio; el espejo
// del servidor dice los mismos números que el cliente.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { computeMetrics as clientMetrics } from "../client/src/offline.ts";
import { buildDiet } from "../client/src/diet.ts";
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

const hombreBajar = profile({ sex: "masculino", weightKg: 90, heightCm: 175, age: 35 });
const h = clientMetrics(hombreBajar);
console.log("Hombre 90 kg bajar:", JSON.stringify(h));
check(
  "hombre bajar: SIN CAMBIO (TDEE-400)",
  h.targetCalories === Math.max(1200, Math.round(h.tdee - 400)),
  `fue ${h.targetCalories}, tdee ${h.tdee}`,
);
check("hombre bajar: proteína 2.0 g/kg (180 g)", h.proteinG === 180, `fue ${h.proteinG}`);

const mujerMantener = profile({ goal: "mantenerse" });
const mm = clientMetrics(mujerMantener);
check("mujer mantenerse: SIN CAMBIO (TDEE)", mm.targetCalories === Math.round(mm.tdee), `fue ${mm.targetCalories}`);
const mujerSubir = profile({ goal: "subir_peso" });
const ms = clientMetrics(mujerSubir);
check("mujer subir: SIN CAMBIO (TDEE+300)", ms.targetCalories === Math.round(ms.tdee + 300), `fue ${ms.targetCalories}`);

// --- Menú de Fernanda ---
const diet = buildDiet(mujerBajar, m);
const allOptions = diet.meals.flatMap((x) => x.options).join(" | ");
console.log("Menú mujer bajar:", JSON.stringify(diet.meals.map((x) => x.name), null, 0));
check("menú: 5 comidas", diet.meals.length === 5);
check("menú: 3 opciones por comida", diet.meals.every((x) => x.options.length === 3));
const exactPortions = [
  "Pescado de tilapia (40 g)",
  "Atún enlatado en agua (1/3 de lata)",
  "Filete de pollo sin piel (30 g)",
  "Claras de huevo (2 pzas)",
  "Jamón de pavo (2 reb)",
  "Filete de res (30 g)",
  // Carbohidratos, verduras y frutas se verifican abajo en su forma
  // real dentro de la frase (minúsculas y otro orden).
  "Naranja (2 pzas)",
  "1/3 de aguacate",
  "1 cdita de aceite de oliva",
  "Leche descremada (1/2 taza)",
  "Yogur griego natural (3 cdas)",
];
for (const p of exactPortions) {
  check(`menú: porción exacta "${p}"`, allOptions.includes(p));
}
// En el menú las verduras, carbohidratos y frutas van dentro de la
// frase (minúsculas y otro orden): se verifican en su forma real.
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
check("filtro: con diabetes el menú sigue siendo el de Fernanda", dietDiabetes.meals.flatMap((x) => x.options).join(" ").includes("Pescado de tilapia (40 g)"));
check("filtro: con diabetes hay nota de condición", dietDiabetes.conditionNotes.length > 0);

// --- Hombre: menú genérico sin cambio ---
const dietHombre = buildDiet(hombreBajar, h);
check(
  "hombre: menú genérico (sin plan de Fernanda)",
  dietHombre.meals.flatMap((x) => x.options).join(" ").includes("pechuga de pollo a la plancha"),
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
check("servidor: hombre bajar TDEE-400", sh.targetCalories === Math.max(1200, Math.round(sh.tdee - 400)));
check("servidor: mismos números que el cliente (mujer)", sm.targetCalories === m.targetCalories && sm.proteinG === m.proteinG && sm.tdee === m.tdee);

console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
