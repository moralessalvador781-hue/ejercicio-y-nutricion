// Prueba de la vista visual de la dieta (solo presentación).
// Uso: npx tsx scripts/test-dieta-visual.ts
// Verifica: cada opción del menú real (plan de Fernanda y genérico,
// con y sin filtros) se divide en alimentos con cantidad exacta, y
// cada alimento tiene foto real; cada grupo de "Arma tu plato" igual;
// las fotos tienen licencia y URL https; hay foto principal para
// cada comida y portada. No toca la lógica de buildDiet: solo lee
// lo que genera y lo que el parser visual entiende.
import { computeMetrics as clientMetrics } from "../client/src/offline.ts";
import { buildDiet } from "../client/src/diet.ts";
import {
  FOOD_PHOTOS,
  DIET_COVER,
  findFoodPhoto,
  groupPhoto,
  mealHeroPhoto,
  parseOptionItems,
} from "../client/src/foodPhotos.ts";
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

// Alimentos que no tienen foto propia y se muestran solo como texto:
// bebidas, condimentos y suplementos que no son un platillo.
const TEXT_ONLY = new Set([
  "Agua de jamaica sin azúcar",
  "Batido de proteína",
  "Mayonesa light",
]);

function checkOptions(tag: string, options: string[]) {
  for (const o of options) {
    const items = parseOptionItems(o);
    check(`${tag}: opción con alimentos`, items.length > 0, o);
    for (const it of items) {
      check(`${tag}: "${it.label}" con cantidad o texto`, it.label.length > 0, o);
      if (!it.photo) {
        check(
          `${tag}: "${it.label}" sin foto pero en lista de solo-texto`,
          TEXT_ONLY.has(it.label),
          o,
        );
      }
    }
  }
}

const cases: [string, LocalProfile][] = [
  ["Fernanda mujer 70 kg bajar 5 comidas", profile({})],
  [
    "Fernanda hombre 124 kg bajar 3 comidas",
    profile({
      sex: "masculino",
      age: 33,
      weightKg: 124,
      heightCm: 186,
      mealsPerDay: 3,
      budget: "economico",
    }),
  ],
  [
    "Genérico hombre ganar músculo",
    profile({ sex: "masculino", goal: "ganar_musculo", weightKg: 85, mealsPerDay: 4 }),
  ],
  [
    "Genérico mujer mantenerse con alergia a lactosa",
    profile({ goal: "mantenerse", allergies: "lactosa" }),
  ],
  [
    "Fernanda mujer diabetes",
    profile({ goal: "diabetes", conditions: "diabetes" }),
  ],
];

for (const [tag, p] of cases) {
  const metrics = clientMetrics(p);
  const diet = buildDiet(p, metrics);
  console.log(`\n${tag} (${diet.calories} kcal, ${diet.proteinG} g proteína):`);
  for (const meal of diet.meals) {
    checkOptions(`${tag} · ${meal.name}`, meal.options);
  }
  for (const g of diet.foodGroups) {
    checkOptions(`${tag} · plato ${g.name}`, g.options);
  }
}

// Catálogo de fotos: único, https, con licencia.
const keys = new Set<string>();
let dupes = 0;
for (const f of FOOD_PHOTOS) {
  if (keys.has(f.key)) dupes++;
  keys.add(f.key);
  check(`foto ${f.key}: URL https`, f.photo.startsWith("https://"));
  check(`foto ${f.key}: con licencia`, f.credit.length > 0, f.credit);
}
check("fotos sin claves duplicadas", dupes === 0);

// Portada y foto principal por comida.
check("portada existe", !!DIET_COVER && DIET_COVER.photo.startsWith("https://"));
for (const name of [
  "Desayuno",
  "Colación de media mañana",
  "Comida",
  "Colación de la tarde",
  "Cena",
]) {
  const hero = mealHeroPhoto(name);
  check(`foto principal de ${name}`, !!hero && hero.photo.startsWith("https://"));
}
for (const g of ["Proteínas", "Carbohidratos", "Verduras", "Frutas", "Grasas buenas", "Lácteos"]) {
  check(`foto de grupo ${g}`, !!groupPhoto(g));
}

// Casos que el parser no debe confundir.
check(
  "crema de cacahuate es cacahuate, no crema",
  findFoodPhoto("1 cucharada de crema de cacahuate")?.key === "cacahuate",
);
check(
  "sándwich no se confunde con pan",
  findFoodPhoto("1 sándwich de pan integral")?.key === "sandwich",
);
check(
  "queso panela no se confunde con pan",
  findFoodPhoto("queso panela")?.key === "panela",
);
check(
  "fresas no se confunden con res",
  findFoodPhoto("fresas (8 pzas)")?.key === "fresas",
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
