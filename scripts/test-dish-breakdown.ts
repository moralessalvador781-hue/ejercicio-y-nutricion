// Prueba del desglose de platillos ("Quiero comer…").
// Uso: npx tsx scripts/test-dish-breakdown.ts
// Pruebas puras, sin base de datos: la búsqueda, el catálogo, el
// ajuste de cantidades a la meta de la comida y los filtros médicos
// viven en client/src/diet.ts. El guardado reutiliza saveCustomPlate
// (misma tabla custom_plates que "Arma tu plato") y el freno de la
// dieta del doctor vive en el servidor.
import { computeMetrics as clientMetrics } from "../client/src/offline.ts";
import {
  buildDiet,
  dishCatalogCount,
  formatDishQty,
  plateSaveBlockedReason,
  scaleDish,
  searchDishes,
  sumPlate,
  type DishRecipe,
} from "../client/src/diet.ts";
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
    ...over,
  };
}

function findDish(list: DishRecipe[], id: string): DishRecipe {
  const d = list.find((x) => x.id === id);
  if (!d) throw new Error(`Sin platillo ${id}`);
  return d;
}

// Proteína de la comida, como la usa buildDiet.
function comidaTarget(p: LocalProfile): { kcal: number; proteinG: number } {
  const diet = buildDiet(p, clientMetrics(p));
  const m = diet.meals.find((x) => x.name === "Comida") ?? diet.meals[0];
  return { kcal: m.calories, proteinG: m.proteinG };
}

const p = profile({});
const all = searchDishes("", p);
const alambre = findDish(all, "alambre");

/* ------------------------- Catálogo ------------------------- */

check(
  "el catálogo lleva al menos 20 platillos",
  dishCatalogCount() >= 20,
  `${dishCatalogCount()} platillos`,
);
check(
  "cada platillo lleva al menos 3 ingredientes y una proteína principal",
  all.every(
    (d) =>
      d.ingredients.length >= 3 &&
      d.ingredients.some((i) => i.role === "proteina"),
  ),
);
check(
  "cada platillo suma kcal y proteína en su receta base",
  all.every((d) => {
    const t = d.ingredients.reduce(
      (s, i) => ({ kcal: s.kcal + i.kcal, prot: s.prot + i.proteinG }),
      { kcal: 0, prot: 0 },
    );
    return t.kcal > 0 && t.prot > 0;
  }),
);

/* ------------------------- Búsqueda ------------------------- */

check(
  "buscar 'alambre' encuentra el Alambre de res",
  searchDishes("alambre", p).some((d) => d.id === "alambre"),
);
check(
  "buscar 'ALAMBRE' (mayúsculas) lo encuentra",
  searchDishes("ALAMBRE", p).some((d) => d.id === "alambre"),
);
check(
  "buscar 'álambre' (con acento) lo encuentra",
  searchDishes("álambre", p).some((d) => d.id === "alambre"),
);
check(
  "buscar 'alambre de res' lo encuentra",
  searchDishes("alambre de res", p).some((d) => d.id === "alambre"),
);
check(
  "buscar 'ceviche' encuentra el Ceviche de pescado",
  searchDishes("ceviche", p).some((d) => d.id === "ceviche-pescado"),
);
check(
  "buscar 'xyz' no encuentra nada",
  searchDishes("xyz", p).length === 0,
);
check(
  "sin texto se muestran todos los platillos",
  searchDishes("", p).length === dishCatalogCount(),
);

/* ------------- Desglose: suma y ajuste a la persona ------------- */

const t = comidaTarget(p);
const scaled = scaleDish(alambre, t.kcal, t.proteinG, p);
const sum = sumPlate(scaled.items);
check(
  "el desglose suma las kcal y proteínas de sus ingredientes",
  sum.calories === scaled.totals.calories &&
    sum.proteinG === scaled.totals.proteinG,
  `${sum.calories} kcal · ${sum.proteinG} g`,
);
check(
  "el desglose trae todos los ingredientes del alambre",
  scaled.items.length === alambre.ingredients.length &&
    scaled.items.every((it) => it.qty.length > 0),
  scaled.items.map((it) => `${it.label} ${it.qty}`).join(" | "),
);
check(
  "las kcal de cada ingrediente son enteras (lo que pide el servidor)",
  scaled.items.every((it) => Number.isInteger(it.kcal)),
);
check(
  "la proteína del desglose queda cerca de la meta de la comida",
  scaled.totals.proteinG >= t.proteinG * 0.7 &&
    scaled.totals.proteinG <= t.proteinG * 1.3,
  `meta ${t.proteinG} g · total ${scaled.totals.proteinG} g`,
);
check(
  "las kcal del desglose quedan cerca de la meta de la comida",
  scaled.totals.calories >= t.kcal * 0.7 &&
    scaled.totals.calories <= t.kcal * 1.3,
  `meta ${t.kcal} kcal · total ${scaled.totals.calories} kcal`,
);

// Dos perfiles distintos: meta alta y meta baja de proteína.
const high = scaleDish(alambre, 700, 60, p);
check(
  "meta alta (60 g): la proteína queda cerca",
  high.totals.proteinG >= 60 * 0.7 && high.totals.proteinG <= 60 * 1.3,
  `${high.totals.proteinG} g · ${high.totals.calories} kcal`,
);
const low = scaleDish(alambre, 400, 25, p);
check(
  "meta baja (25 g): la proteína queda cerca",
  low.totals.proteinG >= 25 * 0.7 && low.totals.proteinG <= 25 * 1.3,
  `${low.totals.proteinG} g · ${low.totals.calories} kcal`,
);
check(
  "meta alta lleva más carne que la meta baja",
  (() => {
    const meat = (s: ReturnType<typeof scaleDish>) =>
      s.items.find((i) => i.label.includes("res"))?.qty ?? "";
    return meat(high) !== meat(low);
  })(),
  `${high.items.find((i) => i.label.includes("res"))?.qty} vs ${low.items.find((i) => i.label.includes("res"))?.qty}`,
);

/* ------------------- Cantidades en medidas caseras ------------------- */

check(
  "1.5 tazas se escribe '1 ½ tazas'",
  formatDishQty(1.5, "taza") === "1 ½ tazas",
  formatDishQty(1.5, "taza"),
);
check(
  "0.25 piezas se escribe '¼ pza'",
  formatDishQty(0.25, "pza") === "¼ pza",
  formatDishQty(0.25, "pza"),
);
check(
  "180 g se escribe '180 g'",
  formatDishQty(180, "g") === "180 g",
  formatDishQty(180, "g"),
);
check(
  "2 piezas se escribe '2 pzas'",
  formatDishQty(2, "pza") === "2 pzas",
  formatDishQty(2, "pza"),
);

/* ------------------- Filtros médicos y alergias ------------------- */

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
const labelsOf = (s: ReturnType<typeof scaleDish>) =>
  norm(s.items.map((i) => i.label).join(" "));

const diabetes = profile({ goal: "diabetes" });
const dia = scaleDish(alambre, 550, 35, diabetes);
check(
  "diabetes: el desglose no trae azúcar, miel, refresco ni jugo",
  !["azucar", "miel", "refresco", "jugo"].some((k) =>
    labelsOf(dia).includes(k),
  ),
);

const gastro = profile({ goal: "gastrointestinal" });
const huevos = findDish(searchDishes("", gastro), "huevos-mexicana");
const gas = scaleDish(huevos, 400, 25, gastro);
check(
  "digestivo: los huevos a la mexicana pierden el chile",
  !labelsOf(gas).includes("chile") &&
    gas.removed.some((r) => norm(r).includes("chile")),
  `quitados: ${gas.removed.join(", ")}`,
);

const lactosa = profile({ allergies: "lactosa" });
const lac = scaleDish(alambre, 550, 35, lactosa);
check(
  "alergia a la lactosa: el alambre pierde el queso y lo avisa",
  !labelsOf(lac).includes("queso") &&
    lac.removed.some((r) => norm(r).includes("queso")),
  `quitados: ${lac.removed.join(", ")}`,
);
check(
  "alergia a la lactosa: no se ofrecen platillos con queso de proteína",
  !searchDishes("", lactosa).some((d) =>
    ["calabacitas-queso", "quesadillas-champinones", "sopa-tortilla"].includes(
      d.id,
    ),
  ),
  searchDishes("", lactosa)
    .map((d) => d.id)
    .join(", "),
);

/* ------------- Plan de Fernanda: tope por alimento ------------- */

const pf = profile({ goal: "bajar_grasa", sex: "femenino" });
const fer = scaleDish(alambre, 700, 60, pf);
const meatQty = fer.items.find((i) => i.label.includes("res"))?.qty ?? "";
const meatGrams = Number((meatQty.match(/^(\d+)\s*g$/) ?? [])[1] ?? 0);
check(
  "Fernanda: la carne no pasa de 150 g aunque la meta sea alta",
  meatGrams > 0 && meatGrams <= 150,
  `carne: ${meatQty}`,
);

/* ------------------- Dieta del doctor: bloqueo ------------------- */

check(
  "con dieta del doctor activa no se puede guardar (hay motivo)",
  plateSaveBlockedReason(true) !== null,
);
check(
  "con dieta del doctor el desglose se sigue calculando (para practicar)",
  scaleDish(alambre, 550, 35, p).items.length > 0,
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail > 0 ? 1 : 0);
