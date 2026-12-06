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
  chefCandidateScore,
  chefReadyText,
  chefRecommendationText,
  chefSpeechText,
  chefTotalSeconds,
  chefVoiceEnabled,
  detectCookMethod,
  doctorDishAllowed,
  fmtChefClock,
  genericChefGuide,
  loadChefGuide,
  loadChefSeenIds,
  markChefDishSeen,
  mealForHour,
  pickSpanishVoice,
  recommendChefDish,
  saveChefGuide,
  speakChefRecommendation,
  type ChefCandidateDish,
  type ChefGuideItem,
  type ChefRecommendationContext,
} from "../client/src/chef.ts";
import {
  buildDiet,
  conditionKeys,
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
  "la voz prefiere una neuronal antes que una robótica, aunque la robótica sea de México",
  pickSpanishVoice([
    { lang: "es-MX", name: "Pico TTS" },
    { lang: "es-ES", name: "Microsoft Helena Online (Natural)" },
  ])?.name.includes("Natural") === true &&
    pickSpanishVoice([
      { lang: "es-MX", name: "Google español" },
      { lang: "es-MX", name: "Español (México)" },
    ])?.name === "Google español",
);
check(
  "sin navegador, la voz queda prendida por defecto",
  chefVoiceEnabled() === true,
);

/* ------------------------- Recomendación del chef ------------------------- */

// Candidatos como los arma la vista "Quiero comer…": ya filtrados por
// alergias y condiciones (searchDishes) y ajustados a la meta de la
// comida (scaleDish).
function candidatesFor(
  prof: LocalProfile,
  mealName: string,
): ChefCandidateDish[] {
  const diet = buildDiet(prof, clientMetrics(prof));
  const m =
    diet.meals.find((x) => x.name === mealName) ?? diet.meals[0];
  const out: ChefCandidateDish[] = [];
  for (const d of searchDishes("", prof)) {
    const s = scaleDish(d, m.calories, m.proteinG, prof);
    if (s.noProtein || s.items.length === 0) continue;
    out.push({
      id: d.id,
      name: d.name,
      blurb: d.blurb,
      proteinLabel:
        s.items.find((it) => it.group === "Proteínas")?.label ??
        s.items[0].label,
      labels: s.items.map((it) => it.label),
      calories: s.totals.calories,
      proteinG: s.totals.proteinG,
      removed: s.removed,
      hasVegetables: s.items.some((it) => it.group === "Verduras"),
    });
  }
  return out;
}

function recCtx(
  prof: LocalProfile,
  mealName: string,
  over: Partial<ChefRecommendationContext> = {},
): ChefRecommendationContext {
  const diet = buildDiet(prof, clientMetrics(prof));
  const m =
    diet.meals.find((x) => x.name === mealName) ?? diet.meals[0];
  return {
    goal: prof.goal,
    mealName,
    hour: 13,
    dateISO: "2026-12-05",
    targetCalories: m.calories,
    targetProteinG: m.proteinG,
    conditionKeys: conditionKeys(prof),
    seenIds: [],
    doctorMealText: null,
    ...over,
  };
}

check(
  "la comida que toca sale de la hora: mañana desayuno, mediodía comida, noche cena",
  mealForHour(8) === "Desayuno" &&
    mealForHour(10) === "Colación de media mañana" &&
    mealForHour(13) === "Comida" &&
    mealForHour(17) === "Colación de la tarde" &&
    mealForHour(20) === "Cena",
  `${mealForHour(8)} / ${mealForHour(13)} / ${mealForHour(20)}`,
);

const pBajar = profile({ goal: "bajar_grasa" });
const recBajar = recommendChefDish(
  candidatesFor(pBajar, "Comida"),
  recCtx(pBajar, "Comida"),
);
const recMusculo = recommendChefDish(
  candidatesFor(p, "Comida"),
  recCtx(p, "Comida"),
);
check(
  "la recomendación para bajar de peso habla de bajar poco a poco y nombra su platillo",
  !!recBajar &&
    /bajar poco a poco/.test(recBajar.text) &&
    recBajar.text.includes(recBajar.dish.name),
  recBajar?.text,
);
check(
  "la recomendación para ganar músculo habla de músculo y es distinta a la de bajar de peso",
  !!recMusculo &&
    /músculos/.test(recMusculo.text) &&
    recMusculo.text !== recBajar?.text,
  recMusculo?.text,
);
const recDesayuno = recommendChefDish(
  candidatesFor(p, "Desayuno"),
  recCtx(p, "Desayuno", { hour: 8 }),
);
const recCena = recommendChefDish(
  candidatesFor(p, "Cena"),
  recCtx(p, "Cena", { hour: 20 }),
);
check(
  "la recomendación cambia con la comida del día: desayuno y cena dicen distinto",
  !!recDesayuno &&
    !!recCena &&
    /desayuno/.test(recDesayuno.text) &&
    /cena/.test(recCena.text) &&
    recDesayuno.text !== recCena.text,
  `${recDesayuno?.text} / ${recCena?.text}`,
);
check(
  "la recomendación son dos frases sencillas, sin curas ni diagnósticos",
  !!recBajar &&
    recBajar.text.split(".").filter((s) => s.trim()).length === 2 &&
    !/cura|diagnóstico/i.test(recBajar.text),
  recBajar?.text,
);
check(
  "la misma persona, el mismo día y la misma comida dan la misma recomendación",
  recommendChefDish(candidatesFor(pBajar, "Comida"), recCtx(pBajar, "Comida"))
    ?.dish.id === recBajar?.dish.id,
);

// Con lactosa, el platillo recomendado no lleva queso en sus
// ingredientes (ya se quitó en el desglose).
const recLactosa = recommendChefDish(
  candidatesFor(pLactosa, "Comida"),
  recCtx(pLactosa, "Comida"),
);
check(
  "con lactosa, el platillo recomendado no lleva queso",
  !!recLactosa &&
    !recLactosa.dish.labels.some((l) => /queso/i.test(l)),
  recLactosa?.dish.labels.join(", "),
);

// Dieta del doctor: solo se recomienda la proteína que el doctor dejó
// para esa comida (pollo o tilapia); el alambre de res queda fuera.
const doctorText =
  "Pollo a la plancha con arroz y verduras. Tilapia a la plancha con ensalada.";
const candsComida = candidatesFor(p, "Comida");
const alambreCand = candsComida.find((c) => c.id === "alambre")!;
const polloCand = candsComida.find((c) => c.id === "tacos-pollo")!;
check(
  "con dieta del doctor, el alambre de res no está permitido y el pollo sí",
  !doctorDishAllowed(alambreCand, doctorText) &&
    doctorDishAllowed(polloCand, doctorText),
  `${alambreCand.proteinLabel} / ${polloCand.proteinLabel}`,
);
const recDoctor = recommendChefDish(
  candsComida,
  recCtx(p, "Comida", { doctorMealText: doctorText }),
);
check(
  "con dieta del doctor, se recomienda pollo o pescado, nunca res, y se dice que el doctor lo dejó",
  !!recDoctor &&
    recDoctor.doctorRespected &&
    recDoctor.dish.id !== "alambre" &&
    /pollo|pescado|tilapia/i.test(recDoctor.dish.proteinLabel) &&
    /nutriólogo/.test(recDoctor.text),
  recDoctor?.text,
);
const twinA: ChefCandidateDish = {
  id: "plato-a",
  name: "Plato A",
  blurb: "",
  proteinLabel: "Pollo a la plancha",
  labels: ["Pollo a la plancha", "Arroz cocido"],
  calories: 500,
  proteinG: 40,
  removed: [],
  hasVegetables: false,
};
const twinB: ChefCandidateDish = { ...twinA, id: "plato-b", name: "Plato B" };
const twinCtx = recCtx(p, "Comida");
const firstPick = recommendChefDish([twinA, twinB], twinCtx);
const secondPick = recommendChefDish([twinA, twinB], {
  ...twinCtx,
  seenIds: firstPick ? [firstPick.dish.id] : [],
});
check(
  "un platillo ya visto pierde y la recomendación cambia al otro",
  !!firstPick &&
    !!secondPick &&
    firstPick.dish.id !== secondPick.dish.id,
  `${firstPick?.dish.id} -> ${secondPick?.dish.id}`,
);
check(
  "ver un platillo baja sus puntos",
  chefCandidateScore(twinA, twinCtx) >
    chefCandidateScore(twinA, { ...twinCtx, seenIds: ["plato-a"] }),
);
// Si ningún platillo coincide con lo del doctor (aquí los dos llevan
// pollo y el doctor solo dejó tofu), igual se recomienda uno seguro y
// se avisa con doctorRespected false.
const recDoctorSinCoincidencia = recommendChefDish(
  [twinA, twinB],
  recCtx(p, "Comida", { doctorMealText: "Tofu con verduras y arroz." }),
);
check(
  "si ningún platillo coincide con lo del doctor, igual se recomienda uno seguro y se avisa",
  !!recDoctorSinCoincidencia &&
    recDoctorSinCoincidencia.doctorRespected === false,
  recDoctorSinCoincidencia?.text,
);
check(
  "el texto de la recomendación se arma con el platillo y su razón",
  !!recBajar &&
    chefRecommendationText(recBajar.dish, recCtx(pBajar, "Comida"), false) ===
      recBajar.text,
);

// Vistos en el teléfono: se guardan y se vuelven a leer.
markChefDishSeen("alambre");
check(
  "el platillo marcado como visto queda guardado",
  loadChefSeenIds().includes("alambre"),
  loadChefSeenIds().join(", "),
);
check(
  "sin navegador, escuchar la recomendación devuelve false",
  speakChefRecommendation("Hola, te recomiendo el caldo de pollo.") === false,
);

console.log("\nEjemplos de recomendación:");
console.log(`  Bajar de peso, comida: ${recBajar?.text}`);
console.log(`  Ganar músculo, desayuno: ${recDesayuno?.text}`);

console.log(`\n${pass} PASS, ${fail} FAIL`);
if (fail > 0) process.exit(1);
