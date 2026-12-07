// Prueba del plan de Fernanda para bajar de peso (mujer y hombre).
// Uso: npx tsx scripts/test-dieta-1600.ts
// Verifica: calorías objetivo = máx(1200, mín(1600 mujeres / 1900
// hombres, TDEE−400)), ajustado a cada paciente; proteína 2.0 g/kg y
// menú con UNA sola proteína por opción (la principal en su tope:
// claras 4 pzas, jamón 4 reb, yogur 6 cdas, leche 1 taza, pollo/res/
// tilapia 150 g, atún 1 lata), nunca varias combinadas en la misma
// opción — así lo pidió la nutrióloga: tres proteínas juntas en un
// plato no se comen así, y el atún con leche y yogur no va; el
// yogur siempre va con fruta para acompañar; el encabezado de cada
// comida dice lo que sus opciones realmente aportan; "Arma tu plato"
// sigue con las porciones base exactas de Fernanda; filtros de
// alergias/condiciones; nota de IMC y tip; otros objetivos SIN cambio;
// el espejo del servidor dice los mismos números que el cliente.
// Con una sola proteína por opción, el menú da menos que la meta de
// 2.0 g/kg (la mujer da 98 g de 140 g de meta): el resumen dice lo
// real, y si la nutrióloga quiere más proteína tiene que subir las
// porciones por alimento, no combinar varias en una opción.
// Tope realista: la meta diaria de proteína PARA ARMAR EL MENÚ se
// topa en 200 g (mín(meta, 200), también en los demás objetivos si
// su meta lo supera) y el resumen del plan dice la proteína REAL que
// el menú reparte (la suma de los encabezados), no la meta de la
// evaluación; los macros del resumen suman las calorías del día.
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
// Total del resumen: la suma de los encabezados de las comidas. El
// resumen debe decir exactamente eso (las opciones de una comida
// pueden variar 1-2 g entre sí, así que la primera opción no es el
// total exacto).
function headerTotal(diet: ReturnType<typeof buildDiet>): number {
  return diet.meals.reduce((s, x) => s + x.proteinG, 0);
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

// --- Menú de Fernanda (UNA sola proteína por opción) ---
// Cada opción lleva un solo alimento proteico, la principal en su
// tope (claras 4 pzas, jamón 4 reb, yogur 6 cdas, leche 1 taza,
// pollo/res/tilapia 150 g, atún 1 lata), y el encabezado de cada
// comida dice lo que sus opciones realmente aportan.
const diet = buildDiet(mujerBajar, m);
const allOptions = diet.meals.flatMap((x) => x.options).join(" | ");
console.log("Menú mujer bajar:", JSON.stringify(diet.meals.map((x) => x.options[0]), null, 0));
check("menú: 5 comidas", diet.meals.length === 5);
check("menú: 3 opciones por comida", diet.meals.every((x) => x.options.length === 3));
// Una sola proteína por opción: con los topes de Fernanda, la mujer
// da 109 g (primeras opciones) de 140 g de meta; el resumen dice lo
// real (98 g, promedio de las opciones).
nearGoal("menú mujer: proteína con una proteína por opción (109 g)", menuProtein(diet), 109);

// Topes: ninguna porción de proteína del menú pasa de aquí.
function qtyPortions(text: string, unit: "tercios" | "medios"): number {
  if (unit === "tercios") {
    if (text === "1 lata") return 3;
    const f = text.match(/^(\d+)\/3 de lata$/);
    if (f) return Number(f[1]);
    const mm = text.match(/^(\d+) latas$/);
    if (mm) return Number(mm[1]) * 3;
    const x = text.match(/^(\d+) (\d+)\/3 latas$/);
    if (x) return Number(x[1]) * 3 + Number(x[2]);
    return 0;
  }
  if (text === "1/2 taza") return 1;
  const o = text.match(/^(\d+) taza$/);
  if (o) return Number(o[1]) * 2;
  const x = text.match(/^(\d+) 1\/2 tazas$/);
  if (x) return Number(x[1]) * 2 + 1;
  const mm = text.match(/^(\d+) tazas$/);
  if (mm) return Number(mm[1]) * 2;
  return 0;
}
const CAPS: {
  label: string;
  re: RegExp;
  max: number;
  parse?: (s: string) => number;
}[] = [
  { label: "Claras de huevo", re: /Claras de huevo \((\d+) pzas\)/g, max: 4 },
  { label: "Jamón de pavo", re: /Jamón de pavo \((\d+) reb\)/g, max: 4 },
  { label: "Yogur griego natural", re: /Yogur griego natural \((\d+) cdas\)/g, max: 6 },
  { label: "Leche descremada", re: /Leche descremada \(([^)]+)\)/g, max: 2, parse: (s) => qtyPortions(s, "medios") },
  { label: "Filete de pollo sin piel", re: /Filete de pollo sin piel \((\d+) g\)/g, max: 150 },
  { label: "Filete de res", re: /Filete de res \((\d+) g\)/g, max: 150 },
  { label: "Pescado de tilapia", re: /Pescado de tilapia \((\d+) g\)/g, max: 150 },
  { label: "Atún enlatado en agua", re: /Atún enlatado en agua \(([^)]+)\)/g, max: 3, parse: (s) => qtyPortions(s, "tercios") },
];
function checkCaps(name: string, text: string) {
  for (const c of CAPS) {
    const re = new RegExp(c.re.source, "g");
    let m2: RegExpExecArray | null;
    let worst = 0;
    let worstText = "";
    while ((m2 = re.exec(text)) !== null) {
      const v = c.parse ? c.parse(m2[1]) : Number(m2[1]);
      if (v > worst) {
        worst = v;
        worstText = m2[0];
      }
    }
    check(`${name}: tope ${c.label} ≤ ${c.max}`, worst <= c.max, `peor: ${worstText || "no aparece"}`);
  }
}
checkCaps("menú mujer", allOptions);
// El encabezado de cada comida coincide con lo que sus opciones
// realmente aportan (promedio). Las opciones de una comida pueden
// dar proteínas distintas (una sola proteína por opción, cada una en
// su tope: el atún da 27 g y la leche 8 g), así que ya no se exige
// que todas estén cerca del encabezado. Lo que sí se exige: cada
// opción lleva UNA sola proteína, nunca atún con leche o yogur, y el
// yogur siempre va con fruta para acompañar.
const PROTEIN_LABELS = [
  "Claras de huevo",
  "Jamón de pavo",
  "Yogur griego natural",
  "Leche descremada",
  "Filete de pollo sin piel",
  "Filete de res",
  "Pescado de tilapia",
  "Atún enlatado en agua",
];
function checkHeaders(name: string, dd: ReturnType<typeof buildDiet>) {
  for (const meal of dd.meals) {
    const prots = meal.options.map((o) => estimateFernandaOptionProtein(o));
    const avg = prots.reduce((a, b) => a + b, 0) / prots.length;
    check(
      `${name}: encabezado ${meal.name} = promedio de sus opciones`,
      Math.abs(meal.proteinG - Math.round(avg)) <= 1,
      `header ${meal.proteinG} g, promedio ${avg.toFixed(1)} g`,
    );
    for (const o of meal.options) {
      const n = PROTEIN_LABELS.filter((l) => o.includes(`${l} (`)).length;
      check(`${name}: una sola proteína en ${meal.name}`, n === 1, o);
      check(
        `${name}: sin atún con leche o yogur en ${meal.name}`,
        !(o.includes("Atún enlatado en agua") && (o.includes("Leche descremada") || o.includes("Yogur griego natural"))),
        o,
      );
      if (o.includes("Yogur griego natural")) {
        check(
          `${name}: yogur con fruta en ${meal.name}`,
          /fresas|naranja|manzana/i.test(o),
          o,
        );
      }
    }
  }
}
checkHeaders("menú mujer", diet);
// Las porciones sí suben con el paciente (no se quedan en la base),
// pero siempre dentro de los topes.
function firstNum(text: string, re: RegExp): number {
  const mm = text.match(re);
  return mm ? Number(mm[1]) : 0;
}
const hombreText = buildDiet(hombreBajar, h).meals.flatMap((x) => x.options).join(" | ");
check("hombre: pollo sube de 30 g", firstNum(hombreText, /Filete de pollo sin piel \((\d+) g\)/) > 30);
check("hombre: tilapia sube de 40 g", firstNum(hombreText, /Pescado de tilapia \((\d+) g\)/) > 40);
check("hombre: claras suben de 2 pzas", firstNum(hombreText, /Claras de huevo \((\d+) pzas\)/) > 2);
for (const p of ["naranja (2 pzas)", "1/3 de aguacate", "1 cdita de aceite de oliva"]) {
  check(`menú: acompañamiento sin cambio "${p}"`, allOptions.toLowerCase().includes(p));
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
// Proteína del menú en los demás casos: con una sola proteína por
// opción y los topes de Fernanda, el menú da menos que la meta de
// 2.0 g/kg y el resumen dice lo real.
nearGoal("menú hombre: proteína con una proteína por opción (109 g)", menuProtein(buildDiet(hombreBajar, h)), 109);
nearGoal("menú mujer chica: proteína con una proteína por opción (96 g)", menuProtein(buildDiet(mujerChica, mc)), 96);
nearGoal("menú mujer piso: proteína con una proteína por opción (91 g)", menuProtein(buildDiet(mujerPiso, mp)), 91);
nearGoal("menú hombre chico: proteína con una proteína por opción (97 g)", menuProtein(buildDiet(hombreChico, hc)), 97);
checkCaps("menú hombre", hombreText);
checkHeaders("menú hombre", buildDiet(hombreBajar, h));
const dietChica = buildDiet(mujerChica, mc);
checkCaps("menú mujer chica", dietChica.meals.flatMap((x) => x.options).join(" | "));
checkHeaders("menú mujer chica", dietChica);
// Con 3 comidas al día las porciones suben (menos comidas, misma meta),
// pero siempre dentro de los topes.
const diet3 = buildDiet(profile({ mealsPerDay: 3 }), m);
check("menú 3 comidas: 3 comidas", diet3.meals.length === 3);
nearGoal("menú 3 comidas: proteína con una proteína por opción (73 g)", menuProtein(diet3), 73);
checkCaps("menú 3 comidas", diet3.meals.flatMap((x) => x.options).join(" | "));
checkHeaders("menú 3 comidas", diet3);

// --- Salvador con sus datos reales (124 kg, 33 años, 186 cm, 6 días,
// presupuesto económico, 3 comidas, bajar de peso) ---
const salvador = profile({
  name: "Salvador Morales",
  sex: "masculino",
  age: 33,
  weightKg: 124,
  heightCm: 186,
  waistCm: 40,
  daysPerWeek: 6,
  budget: "economico",
  mealsPerDay: 3,
});
const sm2 = clientMetrics(salvador);
console.log("Salvador real:", JSON.stringify(sm2));
check("Salvador: objetivo 1900 kcal", sm2.targetCalories === 1900, `fue ${sm2.targetCalories}`);
check("Salvador: proteína 2.0 g/kg (248 g)", sm2.proteinG === 248, `fue ${sm2.proteinG}`);
const dietSalvador = buildDiet(salvador, sm2);
console.log("Menú Salvador:", JSON.stringify(dietSalvador.meals, null, 0));
const salvadorText = dietSalvador.meals.flatMap((x) => x.options).join(" | ");
check("Salvador: sin 22 claras", !salvadorText.includes("22 pzas"));
check("Salvador: sin 325 g de pollo", !salvadorText.includes("325 g"));
check("Salvador: sin 430 g de tilapia", !salvadorText.includes("430 g"));
check("Salvador: sin 32 cdas de yogur", !salvadorText.includes("32 cdas"));
checkCaps("Salvador", salvadorText);
checkHeaders("Salvador", dietSalvador);
const desayunoSalvador = dietSalvador.meals.find((x) => x.name === "Desayuno")!;
checkCaps("Salvador Desayuno", desayunoSalvador.options.join(" | "));
const comidaSalvador = dietSalvador.meals.find((x) => x.name === "Comida")!;
checkCaps("Salvador Comida", comidaSalvador.options.join(" | "));
console.log(
  `Salvador: proteína del día (primeras opciones): ${menuProtein(dietSalvador)} g de ${sm2.proteinG} g de meta`,
);
// Con una sola proteína por opción, la evaluación sigue diciendo
// 248 g, pero el menú da lo real: 74 g (Desayuno 12 + Comida 41 +
// Cena 21), con el pollo de la comida en su tope de 150 g y la
// tilapia de la cena en su tope de 150 g. Si la nutrióloga quiere
// más proteína, tiene que subir las porciones por alimento.
const cenaSalvador = dietSalvador.meals.find((x) => x.name === "Cena")!;
check(
  "Salvador: resumen = proteína real del menú",
  dietSalvador.proteinG === headerTotal(dietSalvador),
  `resumen ${dietSalvador.proteinG} g, encabezados ${headerTotal(dietSalvador)} g`,
);
check(
  "Salvador: menú con una proteína por opción (74 g)",
  dietSalvador.proteinG >= 70 && dietSalvador.proteinG <= 78,
  `fue ${dietSalvador.proteinG} g`,
);
check("Salvador: Desayuno 12 g", dietSalvador.meals[0].proteinG === 12, `fue ${dietSalvador.meals[0].proteinG} g`);
check("Salvador: Comida 41 g", dietSalvador.meals[1].proteinG === 41, `fue ${dietSalvador.meals[1].proteinG} g`);
check("Salvador: Cena 21 g", dietSalvador.meals[2].proteinG === 21, `fue ${dietSalvador.meals[2].proteinG} g`);
check(
  "Salvador: pollo de la comida en su tope (150 g)",
  comidaSalvador.options[0].includes("Filete de pollo sin piel (150 g)"),
  comidaSalvador.options[0],
);
check(
  "Salvador: macros del resumen suman las calorías",
  Math.abs(dietSalvador.proteinG * 4 + dietSalvador.carbsG * 4 + dietSalvador.fatG * 9 - dietSalvador.calories) <= 5,
  `proteína ${dietSalvador.proteinG} g, carbos ${dietSalvador.carbsG} g, grasa ${dietSalvador.fatG} g, calorías ${dietSalvador.calories}`,
);

// --- Tope de 200 g para armar el menú ---
// La evaluación sigue calculando 2.0 g/kg (2.2 g/kg en ganar
// músculo), pero el menú se arma con mín(meta, 200 g) y el resumen
// dice la proteína real del menú. En el plan de Fernanda (bajar de
// peso), con una sola proteína por opción, los topes por alimento
// mandan antes que el tope de 200 g: el menú da 98 g con 5 comidas
// y 74 g con 3 comidas, sin importar el peso. En otros objetivos el
// menú genérico sí llega al tope de 200 g.
const hombre100 = profile({ sex: "masculino", weightKg: 100, heightCm: 178, age: 35, daysPerWeek: 5 });
const h100 = clientMetrics(hombre100);
check("tope: hombre 100 kg, meta de evaluación 200 g", h100.proteinG === 200, `fue ${h100.proteinG} g`);
const diet100 = buildDiet(hombre100, h100);
check("tope: hombre 100 kg, menú 98 g (topes por alimento)", diet100.proteinG >= 94 && diet100.proteinG <= 102, `fue ${diet100.proteinG} g`);
check(
  "tope: hombre 100 kg, resumen = menú",
  diet100.proteinG === headerTotal(diet100),
  `resumen ${diet100.proteinG} g, encabezados ${headerTotal(diet100)} g`,
);
checkCaps("tope hombre 100", diet100.meals.flatMap((x) => x.options).join(" | "));
checkHeaders("tope hombre 100", diet100);
const hombre110 = profile({ sex: "masculino", weightKg: 110, heightCm: 180, age: 35, daysPerWeek: 5 });
const h110 = clientMetrics(hombre110);
check("tope: hombre 110 kg, meta de evaluación 220 g", h110.proteinG === 220, `fue ${h110.proteinG} g`);
const diet110 = buildDiet(hombre110, h110);
check("tope: hombre 110 kg, menú 98 g (topes por alimento)", diet110.proteinG >= 94 && diet110.proteinG <= 102, `fue ${diet110.proteinG} g`);
checkCaps("tope hombre 110", diet110.meals.flatMap((x) => x.options).join(" | "));
checkHeaders("tope hombre 110", diet110);
const diet110_3 = buildDiet(profile({ sex: "masculino", weightKg: 110, heightCm: 180, age: 35, daysPerWeek: 5, mealsPerDay: 3 }), h110);
check("tope: hombre 110 kg con 3 comidas, menú 74 g", diet110_3.proteinG >= 70 && diet110_3.proteinG <= 78, `fue ${diet110_3.proteinG} g`);
checkCaps("tope hombre 110 (3 comidas)", diet110_3.meals.flatMap((x) => x.options).join(" | "));
checkHeaders("tope hombre 110 (3 comidas)", diet110_3);
const hombre124ganar = profile({ sex: "masculino", weightKg: 124, heightCm: 186, age: 33, daysPerWeek: 6, goal: "ganar_musculo", mealsPerDay: 3 });
const h124g = clientMetrics(hombre124ganar);
check("tope: 124 kg ganar músculo, meta de evaluación 273 g", h124g.proteinG === 273, `fue ${h124g.proteinG} g`);
const diet124g = buildDiet(hombre124ganar, h124g);
check("tope: 124 kg ganar músculo, menú topado en 200 g", diet124g.proteinG === 200, `fue ${diet124g.proteinG} g`);
const diet90 = buildDiet(hombreBajar, h);
check(
  "tope: hombre 90 kg, menú 98 g (topes por alimento)",
  Math.abs(diet90.proteinG - 98) <= 5,
  `fue ${diet90.proteinG} g`,
);
check(
  "tope: hombre 90 kg, resumen = menú",
  diet90.proteinG === headerTotal(diet90),
  `resumen ${diet90.proteinG} g, encabezados ${headerTotal(diet90)} g`,
);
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
// El resumen dice la proteína REAL que el menú reparte (suma de los
// encabezados), no la meta de la evaluación: la mujer da 98 g de
// 140 g de meta. Y los macros del resumen suman sus calorías.
check(
  "dieta: resumen = proteína real del menú",
  diet.proteinG === headerTotal(diet),
  `resumen ${diet.proteinG} g, encabezados ${headerTotal(diet)} g`,
);
nearGoal("dieta: resumen con una proteína por opción (98 g)", diet.proteinG, 98);
check(
  "dieta: macros del resumen suman las calorías",
  Math.abs(diet.proteinG * 4 + diet.carbsG * 4 + diet.fatG * 9 - diet.calories) <= 5,
  `proteína ${diet.proteinG} g, carbos ${diet.carbsG} g, grasa ${diet.fatG} g, calorías ${diet.calories}`,
);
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
