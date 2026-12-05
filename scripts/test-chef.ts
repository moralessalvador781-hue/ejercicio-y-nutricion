// Prueba del chef virtual.
// Uso: npx tsx scripts/test-chef.ts
// Pruebas puras, sin base de datos y sin llamar al modelo: la guía
// básica, el caché y el filtro médico viven en client/src/chef.ts; el
// parseo de la respuesta del modelo y la limpieza de lo que manda el
// cliente viven en server/src/services/chef.ts. La llamada real al
// modelo (askChef) se verifica en vivo tras el deploy.
import { computeMetrics as clientMetrics } from "../client/src/offline.ts";
import {
  chefCacheKey,
  chefReadyText,
  chefSpeechText,
  chefTotalSeconds,
  chefVoiceEnabled,
  detectCookMethod,
  fmtChefClock,
  genericChefGuide,
  loadChefGuide,
  pickSpanishVoice,
  saveChefGuide,
  type ChefGuideItem,
} from "../client/src/chef.ts";
import {
  buildDiet,
  scaleDish,
  searchDishes,
  type DishRecipe,
} from "../client/src/diet.ts";
import {
  parseChefGuideText,
  sanitizeChefRequest,
} from "../server/src/services/chef.ts";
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

function comidaTarget(p: LocalProfile): { kcal: number; proteinG: number } {
  const diet = buildDiet(p, clientMetrics(p));
  const m = diet.meals.find((x) => x.name === "Comida") ?? diet.meals[0];
  return { kcal: m.calories, proteinG: m.proteinG };
}

const p = profile({});
const all = searchDishes("", p);
const alambre = findDish(all, "alambre");
const target = comidaTarget(p);
const scaled = scaleDish(alambre, target.kcal, target.proteinG, p);
const items: ChefGuideItem[] = scaled.items.map((it) => ({
  label: it.label,
  qty: it.qty,
  group: it.group,
}));

/* ------------------------- Guía básica ------------------------- */

const guide = genericChefGuide(alambre.name, items, scaled.removed);
check(
  "la guía básica lleva al menos 3 pasos",
  guide.steps.length >= 3,
  `${guide.steps.length} pasos`,
);
check(
  "la guía básica usa los ingredientes reales del desglose",
  guide.steps.some((s) => /res/i.test(s)) &&
    guide.steps.some((s) => /tortilla/i.test(s)),
  guide.steps.join(" | "),
);
check(
  "la guía básica trae tiempos y consejo",
  guide.prepMinutes > 0 &&
    guide.cookMinutes >= 0 &&
    guide.tip.length > 0,
  `prep ${guide.prepMinutes} cook ${guide.cookMinutes}`,
);

// Con lactosa, el queso queda fuera del desglose y la guía no lo
// menciona en ningún paso.
const pLactosa = profile({ allergies: "lactosa" });
const scaledLactosa = scaleDish(alambre, target.kcal, target.proteinG, pLactosa);
const itemsLactosa: ChefGuideItem[] = scaledLactosa.items.map((it) => ({
  label: it.label,
  qty: it.qty,
  group: it.group,
}));
const guideLactosa = genericChefGuide(
  alambre.name,
  itemsLactosa,
  scaledLactosa.removed,
);
check(
  "con lactosa, el queso no sale del desglose",
  scaledLactosa.removed.some((r) => /queso/i.test(r)),
  scaledLactosa.removed.join(", "),
);
check(
  "la guía básica no usa el ingrediente bloqueado en su preparación",
  !/queso/i.test(guideLactosa.steps.slice(0, -1).join(" ")) &&
    !/queso/i.test(guideLactosa.tip) &&
    /no lleva/i.test(guideLactosa.steps[guideLactosa.steps.length - 1] ?? ""),
  guideLactosa.steps.join(" | "),
);

/* ------------------------- Tipo de cocción ------------------------- */

check(
  "el alambre se detecta a la plancha",
  detectCookMethod(alambre.name, items.map((i) => i.label)) === "plancha",
);
const caldo = findDish(all, "caldo-pollo");
check(
  "el caldo se detecta hervido",
  detectCookMethod(caldo.name, caldo.ingredients.map((i) => i.label)) ===
    "hervido",
);
const ensalada = findDish(all, "ensalada-pollo");
const guideEnsalada = genericChefGuide(
  ensalada.name,
  scaleDish(ensalada, target.kcal, target.proteinG, p).items.map((it) => ({
    label: it.label,
    qty: it.qty,
    group: it.group,
  })),
  [],
);
check(
  "la ensalada se detecta cruda y no lleva cocción",
  guideEnsalada.cookMinutes === 0,
  `cook ${guideEnsalada.cookMinutes}`,
);

/* ------------------------- Caché ------------------------- */

const keyA = chefCacheKey("alambre", items, scaled.removed);
const keyB = chefCacheKey("alambre", items, scaled.removed);
check("la clave del caché es estable para los mismos datos", keyA === keyB);
const itemsMas = items.map((it, i) =>
  i === 0 ? { ...it, qty: "200 g" } : it,
);
check(
  "la clave cambia si cambia una cantidad",
  chefCacheKey("alambre", itemsMas, scaled.removed) !== keyA,
);
saveChefGuide(keyA, guide, false);
const loaded = loadChefGuide(keyA);
check(
  "la guía guardada se vuelve a leer igual",
  !!loaded &&
    loaded.guide.steps.length === guide.steps.length &&
    loaded.basic === false,
);
check(
  "una clave que no existe no devuelve nada",
  loadChefGuide("eyn:chef:inexistente:abc") === null,
);

/* ------------------------- Parseo del modelo ------------------------- */

const SAMPLE = `Tiempo de preparación: 10 minutos
Tiempo de cocción: 12 minutos
Consejo del chef: Calienta bien la plancha antes de poner la carne.
Pasos:
1. Lava y corta el pimiento y la cebolla.
2. Calienta la plancha con el aceite y cocina la carne 6 minutos por lado.
3. Agrega el pimiento y la cebolla y cocina 3 minutos más.
4. Calienta las tortillas y sirve todo junto.`;
const parsed = parseChefGuideText(SAMPLE, []);
check(
  "la respuesta del modelo se parsea con tiempos, consejo y pasos",
  !!parsed &&
    parsed.prepMinutes === 10 &&
    parsed.cookMinutes === 12 &&
    parsed.steps.length === 4 &&
    /plancha/i.test(parsed.tip),
  parsed ? parsed.steps.join(" | ") : "null",
);
check(
  "una respuesta sin formato devuelve null",
  parseChefGuideText("Claro, cocina la carne y listo.", []) === null,
);
check(
  "menos de 3 pasos devuelve null",
  parseChefGuideText(
    "Tiempo de preparación: 5 minutos\nTiempo de cocción: 5 minutos\nConsejo del chef: Ten cuidado.\nPasos:\n1. Cocina.\n2. Sirve.",
    [],
  ) === null,
);
const SAMPLE_QUESO = `Tiempo de preparación: 10 minutos
Tiempo de cocción: 12 minutos
Consejo del chef: Ponle queso Oaxaca al final para que se derrita.
Pasos:
1. Cocina la carne.
2. Agrega el queso Oaxaca.
3. Calienta las tortillas.
4. Sirve todo junto.`;
check(
  "el modelo metiendo queso con lactosa descarta la guía entera",
  parseChefGuideText(SAMPLE_QUESO, ["Queso Oaxaca"]) === null,
);

/* ------------------------- Limpieza del pedido ------------------------- */

const clean = sanitizeChefRequest({
  dishId: "alambre",
  dishName: "Alambre de res",
  ingredients: [
    { label: "Carne de res a la plancha", qty: "180 g" },
    { label: "Tortillas de maíz", qty: "2 pzas" },
  ],
  removed: ["Queso Oaxaca"],
  conditions: "",
});
check(
  "el pedido limpio pasa con sus ingredientes",
  !!clean && clean.ingredients.length === 2 && clean.dishId === "alambre",
);
check(
  "sin ingredientes no hay pedido",
  sanitizeChefRequest({ dishId: "alambre", dishName: "Alambre", ingredients: [] }) ===
    null,
);
check(
  "el texto largo se recorta, no entra basura al prompt",
  (sanitizeChefRequest({
    dishId: "alambre",
    dishName: "x".repeat(500),
    ingredients: [{ label: "Carne", qty: "100 g" }],
  })?.dishName.length ?? 0) <= 120,
);

/* ------------------------- Temporizador ------------------------- */

check(
  "el temporizador suma preparación + cocción en segundos",
  chefTotalSeconds(guide) ===
    (guide.prepMinutes + guide.cookMinutes) * 60,
  `${chefTotalSeconds(guide)} s`,
);
check(
  "el reloj se escribe M:SS",
  fmtChefClock(0) === "0:00" &&
    fmtChefClock(65) === "1:05" &&
    fmtChefClock(1320) === "22:00",
  `${fmtChefClock(65)} / ${fmtChefClock(1320)}`,
);
check(
  "el texto del aviso dice el nombre del platillo",
  chefReadyText("Alambre de res") ===
    "Tu platillo ya está listo: Alambre de res.",
  chefReadyText("Alambre de res"),
);

/* ------------------------- Voz ------------------------- */

const speech = chefSpeechText(guide, alambre.name);
check(
  "el texto de la voz lleva el platillo, los pasos y el consejo",
  /Alambre de res/.test(speech) &&
    /Paso 1/.test(speech) &&
    /Consejo del chef/.test(speech) &&
    guide.steps.every((s) => speech.includes(s)),
  speech.slice(0, 120),
);
check(
  "la voz prefiere la de México, luego la de España, luego otra en español",
  pickSpanishVoice([
    { lang: "en-US", name: "English" },
    { lang: "es-ES", name: "Español" },
    { lang: "es-MX", name: "Español (México)" },
  ])?.lang === "es-MX" &&
    pickSpanishVoice([
      { lang: "en-US", name: "English" },
      { lang: "es-ES", name: "Español" },
    ])?.lang === "es-ES" &&
    pickSpanishVoice([{ lang: "en-US", name: "English" }]) === null,
);
check(
  "sin navegador, la voz queda prendida por defecto",
  chefVoiceEnabled() === true,
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
if (fail > 0) process.exit(1);
