// Generador de la dieta: se arma en el dispositivo, sin internet, a partir
// de la evaluación guardada — el IMC y su categoría OMS, las calorías
// según la meta y la proteína diaria que ya calculó la evaluación.
//
// Reparto estándar de un plan de alimentación:
// - Proteína: la que fijó la evaluación según la meta (1.8–2.2 g/kg).
// - Grasas: ~30% de las calorías en mantenimiento o superávit, ~25% en
//   déficit (para dejar más espacio a proteína y carbohidratos que sacian).
// - Carbohidratos: el resto de las calorías.
// - El día se reparte según las comidas que la persona hace: 5 comidas
//   (desayuno 25%, colación 10%, comida 30%, colación 10%, cena 25%),
//   4 comidas (desayuno 30%, comida 35%, colación 10%, cena 25%) o
//   3 comidas (desayuno 30%, comida 40%, cena 30%).
// Los menús de ejemplo usan alimentos comunes en México y las porciones se
// ajustan a las calorías de cada comida. Son ejemplos educativos con
// cantidades aproximadas, no una dieta clínica: un nutriólogo ajusta el
// plan a gustos, presupuesto, horarios y salud de cada persona.
//
// Lo que la evaluación agrega ahora se usa aquí (sin cambiar calorías ni
// proteína, que siguen saliendo de la evaluación):
// - Alergias y alimentos que no come: las opciones que los contengan se
//   quitan del menú; si una comida se queda sin opciones, se usa una
//   opción segura genérica.
// - Condiciones de salud: consejos específicos y la nota de llevar el
//   plan con su médico o nutriólogo. Es orientación, no tratamiento.
// - Presupuesto económico: las proteínas baratas (huevo, pollo, frijol,
//   lentejas, atún) van primero y se agrega el consejo de comprar de
//   temporada y a granel.
//
// Plan de la nutrióloga (Fernanda) para quien quiere bajar de peso:
// la referencia es un estimado de 1600 kcal en mujeres y 1900 kcal en
// hombres, pero se ajusta a cada paciente (nunca por arriba de su gasto
// menos el déficit, piso de 1200 kcal). La proteína va primero, luego
// los carbohidratos y después las grasas. El menú y "Arma tu plato" de
// ese perfil usan solo sus alimentos; las porciones base son las que
// ella dio (1 porción = tilapia 40 g, pollo 30 g, claras 2 pzas, etc.).
// La proteína de cada comida se alcanza COMBINANDO los alimentos del
// grupo en porciones normales, cada uno con su tope (claras 4 pzas,
// jamón 4 reb, yogur 6 cdas, leche 1 taza, pollo/res/tilapia 150 g,
// atún 1 lata): nunca se multiplica un solo alimento. El encabezado de
// cada comida dice la proteína que sus opciones realmente aportan; con
// los topes, una persona pesada no llega a la parte completa de su
// meta y el encabezado no miente. "Arma tu plato" sigue con las
// porciones base exactas. Los demás perfiles no cambian.
//
// Tope realista de proteína para armar el menú: mín(meta, 200 g/día).
// Por encima de ~200 g no hay beneficio añadido y con porciones
// normales no se alcanza. La evaluación sigue mostrando su meta (p.
// ej. 248 g para 124 kg), pero el menú se arma con la meta topada y
// el resumen del plan dice la proteína REAL que el menú reparte (la
// suma de los encabezados), no la meta de la evaluación. Si el menú
// se queda corto de la meta topada, el faltante se reparte entre las
// comidas que aún tienen margen dentro de sus topes. Los
// carbohidratos son el resto de las calorías con esa proteína real,
// para que los macros del resumen sumen las calorías del día.

import type {
  DietAdjustment,
  LocalProfile,
  Metrics,
} from "./offline";
// Catálogo extenso de platillos, un archivo por cocina, generado por
// scripts/gen-dishes.py (no editar esos archivos a mano).
import { DISHES_MX } from "./diet-dishes-mx";
import { DISHES_IT } from "./diet-dishes-it";
import { DISHES_JP } from "./diet-dishes-jp";
import { DISHES_CN } from "./diet-dishes-cn";
import { DISHES_TH } from "./diet-dishes-th";
import { DISHES_IN } from "./diet-dishes-in";
import { DISHES_US } from "./diet-dishes-us";
import { DISHES_MED } from "./diet-dishes-med";
import { DISHES_ES } from "./diet-dishes-es";
import { DISHES_FR } from "./diet-dishes-fr";
import { DISHES_KR } from "./diet-dishes-kr";
import { DISHES_VN } from "./diet-dishes-vn";
import { DISHES_LAT } from "./diet-dishes-lat";
import { DISHES_ME } from "./diet-dishes-me";
import { DISHES_DE } from "./diet-dishes-de";
import { DISHES_GB } from "./diet-dishes-gb";
// Videos de YouTube por platillo (dishVideos.ts, verificado a mano).
import { DISH_YOUTUBE } from "./dishVideos";

// ¿Cada cuándo se ajusta la dieta? Semanal es lo de siempre; mensual
// la ajusta una sola vez al mes con el progreso registrado. Sin valor
// guardado = semanal.
export type DietCycle = "semanal" | "mensual";

export function getDietCycle(profile: LocalProfile): DietCycle {
  return profile.dietCycle === "mensual" ? "mensual" : "semanal";
}

// Hoy en fecha local YYYY-MM-DD, como se guardan las fechas en la app.
export function todayISO(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

// Suma meses de calendario con tope de día (31 ene + 1 mes = 28 feb).
export function addMonthsISO(iso: string, months: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  const target = new Date(y, m - 1 + months, 1);
  const lastDay = new Date(
    target.getFullYear(),
    target.getMonth() + 1,
    0,
  ).getDate();
  const day = Math.min(d, lastDay);
  return todayISO(new Date(target.getFullYear(), target.getMonth(), day));
}

// Fecha corta en español: "5 dic 2026".
export function formatFechaCorta(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString("es-MX", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export interface MonthlyDietStatus {
  cycle: DietCycle;
  // Fecha del último ajuste mensual (null si aún no hay ninguno).
  lastDate: string | null;
  // Fecha en que toca el próximo ajuste (null si aún no hay ninguno).
  nextDate: string | null;
  // Ya pasó el mes: toca actualizar la dieta.
  due: boolean;
  // Peso con el que está armada la dieta actual (en semanal, el del perfil).
  basisWeightKg: number;
  lastAdjustment: DietAdjustment | null;
}

// Estado del ajuste mensual: cuándo fue el último, cuándo toca el
// siguiente y con qué peso está armada la dieta hoy.
export function monthlyDietStatus(
  profile: LocalProfile,
  adjustments: DietAdjustment[],
  today: string,
): MonthlyDietStatus {
  const cycle = getDietCycle(profile);
  if (cycle === "semanal") {
    return {
      cycle,
      lastDate: null,
      nextDate: null,
      due: false,
      basisWeightKg: profile.weightKg,
      lastAdjustment: null,
    };
  }
  const last =
    adjustments.length > 0
      ? adjustments[adjustments.length - 1]!
      : null;
  if (!last) {
    return {
      cycle,
      lastDate: null,
      nextDate: null,
      due: false,
      basisWeightKg: profile.weightKg,
      lastAdjustment: null,
    };
  }
  const nextDate = addMonthsISO(last.date, 1);
  return {
    cycle,
    lastDate: last.date,
    nextDate,
    due: today >= nextDate,
    basisWeightKg: last.weightKg,
    lastAdjustment: last,
  };
}

// Resumen corto de un ajuste: kilos y calorías que cambiaron.
export function monthlyAdjustmentChange(a: DietAdjustment): {
  weightDeltaKg: number;
  caloriesDelta: number;
  proteinDeltaG: number;
} {
  return {
    weightDeltaKg: Math.round((a.weightKg - a.prevWeightKg) * 10) / 10,
    caloriesDelta: a.calories - a.prevCalories,
    proteinDeltaG: a.proteinG - a.prevProteinG,
  };
}

export interface DietMeal {
  name: string;
  pct: number;
  calories: number;
  proteinG: number;
  options: string[];
}

export interface FoodGroup {
  name: string;
  blurb: string;
  options: string[];
}

export interface DietPlan {
  calories: number;
  proteinG: number;
  fatG: number;
  carbsG: number;
  waterLiters: number;
  bmiNote: string;
  meals: DietMeal[];
  tips: string[];
  // Notas por condición de salud y medicamentos: van dentro de `tips`
  // y el PDF las muestra también en la sección de datos de la dieta.
  conditionNotes: string[];
  // Reajuste del nutriólogo por paciente (qué alimentos se quitan o se
  // ponen, qué porciones cambian y por qué): se genera con su
  // evaluación y ya viene aplicado al menú y a los grupos. La dieta
  // del doctor no lo trae: la del doctor manda y se muestra sola.
  adjustment?: NutritionistAdjustment;
  // Arma tu plato: grupos de alimentos con opciones que valen parecido
  // entre sí, para que la persona elija libremente. La regla del plato
  // en 3 pasos y la línea extra se muestran con los grupos.
  foodGroups: FoodGroup[];
  plateRule: string[];
  plateExtra: string;
}

const MEAL_SPLITS: Record<number, { name: string; pct: number }[]> = {
  5: [
    { name: "Desayuno", pct: 25 },
    { name: "Colación de media mañana", pct: 10 },
    { name: "Comida", pct: 30 },
    { name: "Colación de la tarde", pct: 10 },
    { name: "Cena", pct: 25 },
  ],
  4: [
    { name: "Desayuno", pct: 30 },
    { name: "Comida", pct: 35 },
    { name: "Colación de la tarde", pct: 10 },
    { name: "Cena", pct: 25 },
  ],
  3: [
    { name: "Desayuno", pct: 30 },
    { name: "Comida", pct: 40 },
    { name: "Cena", pct: 30 },
  ],
};

/* ----------------- Filtrado por alergias y gustos ----------------- */

// Comparación sin tildes ni mayúsculas: "atún" y "atun" son lo mismo.
function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

// Un término de alergia o disgusto se expande a las palabras que lo
// delatan en el menú (p. ej. "lactosa" → leche, queso, yogur...). Si el
// término no está en el mapa, se usa tal cual (y cada palabra larga
// que lo compone), así cualquier alimento escrito libremente también
// se filtra cuando aparece en una opción.
const ALLERGY_KEYWORDS: Record<string, string[]> = {
  nuez: ["nuez", "nueces", "almendra", "cacahuate"],
  lactosa: ["leche", "queso", "yogur", "yogurt", "crema", "mantequilla", "cottage", "panela"],
  leche: ["leche", "queso", "yogur", "yogurt", "crema", "mantequilla", "cottage", "panela"],
  huevo: ["huevo", "omelette"],
  gluten: ["pan", "avena", "tostada", "sandwich", "harina", "galleta"],
  trigo: ["pan", "avena", "tostada", "sandwich", "harina", "galleta"],
  pescado: ["pescado", "atun", "salmon", "marisco", "camaron"],
  mariscos: ["pescado", "atun", "salmon", "marisco", "camaron"],
  atun: ["atun"],
  soya: ["soya", "soja"],
  soja: ["soya", "soja"],
  aguacate: ["aguacate"],
  frijol: ["frijol", "frijoles", "lenteja", "lentejas", "garbanzo"],
  lenteja: ["lenteja", "lentejas"],
  pollo: ["pollo", "pechuga", "pavo"],
  res: ["res", "carne"],
  carne: ["res", "carne"],
  cerdo: ["cerdo", "jamon", "tocino"],
  jamon: ["jamon"],
  picante: ["chile", "picante"],
  chile: ["chile", "picante"],
  cafe: ["cafe"],
  citrico: ["limon", "naranja", "toronja", "pina", "citrico"],
  citricos: ["limon", "naranja", "toronja", "pina", "citrico"],
  limon: ["limon"],
  azucar: ["azucar", "miel", "refresco", "jugo"],
  jitomate: ["jitomate", "tomate"],
  tomate: ["jitomate", "tomate"],
  cebolla: ["cebolla"],
  champinon: ["champinon", "champinones", "hongo"],
  hongo: ["champinon", "champinones", "hongo"],
  espinaca: ["espinaca"],
  platano: ["platano", "banana"],
  arroz: ["arroz"],
  papa: ["papa"],
  tortilla: ["tortilla", "maiz"],
  maiz: ["maiz", "tortilla"],
  brocoli: ["brocoli"],
  zanahoria: ["zanahoria"],
  calabaza: ["calabaza"],
};

function blockedKeywords(profile: LocalProfile): string[] {
  const out = new Set<string>();
  for (const raw of [profile.allergies, profile.dislikes]) {
    if (!raw) continue;
    for (const part of raw.split(",")) {
      const t = norm(part.trim());
      if (!t) continue;
      out.add(t);
      for (const w of t.split(/\s+/)) {
        if (w.length >= 4) out.add(w);
        const mapped = ALLERGY_KEYWORDS[w];
        if (mapped) for (const k of mapped) out.add(k);
      }
      const mapped = ALLERGY_KEYWORDS[t];
      if (mapped) for (const k of mapped) out.add(k);
    }
  }
  // Condiciones que también quitan alimentos del menú (además del consejo).
  // El objetivo suma sus propias reglas: con diabetes, las de diabetes;
  // con problemas digestivos, las de "gastrointestinal".
  for (const key of [...conditionKeys(profile), ...goalConditionKeys(profile)]) {
    if (key === "diabetes")
      for (const k of ["azucar", "miel", "refresco", "jugo"]) out.add(k);
    if (key === "gastritis")
      for (const k of ["chile", "picante", "cafe", "limon"]) out.add(k);
    if (key === "gastrointestinal")
      for (const k of ["chile", "picante", "cafe", "limon", "fritura", "frito", "mantequilla", "mayonesa"]) out.add(k);
    if (key === "colesterol")
      for (const k of ["fritura", "mantequilla", "mayonesa", "tocino", "embutido"]) out.add(k);
  }
  // El reajuste del nutriólogo también quita alimentos del menú
  // (embutidos con hipertensión o enfermedad renal, crema con
  // colesterol alto, cítricos con gastritis o digestión, pan dulce
  // con diabetes): así el menú, "Arma tu plato" y "Quiero comer…"
  // ya no los muestran.
  for (const k of buildNutritionistAdjustment(profile).blocked) out.add(k);
  return [...out];
}

function isSafe(option: string, blocked: string[]): boolean {
  // "crema de cacahuate" no es lácteo: se quita la palabra "crema" de esa
  // frase antes de filtrar, para que una alergia a la lactosa no quite
  // la crema de cacahuate (y la alergia a la nuez igual la quita por "cacahuate").
  const text = norm(option).replace(/crema de cacahuate/g, "cacahuate");
  const words = text.split(/[^a-z0-9]+/).filter(Boolean);
  return !blocked.some((k) => {
    if (!k) return false;
    // Frases libres del usuario ("queso panela"): coincidencia de frase.
    if (k.includes(" ")) return text.includes(k);
    // Palabra completa, con plural ("tostada" quita "tostadas"), pero sin
    // subcadenas: "pan" no quita "panela" (queso panela) ni "queso" quita
    // "quesadillas".
    return words.some(
      (w) =>
        w === k ||
        (w.startsWith(k) && (w.slice(k.length) === "s" || w.slice(k.length) === "es")),
    );
  });
}

// Opciones de respaldo cuando el filtro deja una comida vacía: también
// se filtran; si ni estas pasan, queda la línea genérica de "arma tu plato".
const SAFE_FALLBACK_OPTIONS = [
  "Pollo a la plancha con arroz y verduras.",
  "Pescado a la plancha con arroz y verduras.",
  "Huevo cocido con frijoles de la olla y tortillas de maíz.",
  "Atún con verduras picadas y arroz.",
];
const GENERIC_PLATE =
  "Arma tu plato: proteína a la plancha + arroz o tortillas de maíz + verduras.";

// Perfil del plan de Fernanda: quien quiere bajar de peso (mujer u
// hombre). La referencia de calorías cambia por sexo (1600 mujeres,
// 1900 hombres), pero los alimentos y las porciones base son los mismos.
function isFernandaPlan(profile: LocalProfile): boolean {
  return profile.goal === "bajar_grasa";
}

// Menú de Fernanda: solo sus alimentos, con la proteína primero en
// cada comida. Cada opción es un alimento proteico principal y su
// acompañamiento; la proteína se COMPLETA combinando los alimentos
// del grupo de esa comida (varios en porciones normales), nunca
// multiplicando un solo alimento. La naranja de la colación va con
// yogur, para que ninguna opción se quede sin proteína. Se filtran
// igual que el menú general (alergias, lo que no come, condiciones)
// en buildDiet.
type FernandaMealOption = { protein: string; tail: string };
const FERNANDA_MEALS: Record<string, FernandaMealOption[]> = {
  Desayuno: [
    { protein: "claras", tail: "con calabacita (1 pza) y 1 tortilla." },
    { protein: "yogur", tail: "con fresas (8 pzas) y 2 tostadas horneadas." },
    { protein: "jamon", tail: "con 1/2 manzana verde y 1 tortilla." },
  ],
  "Colación de media mañana": [
    { protein: "yogur", tail: "con naranja (2 pzas)." },
    { protein: "yogur", tail: "con fresas (8 pzas)." },
    { protein: "leche", tail: "con 1/2 manzana verde." },
  ],
  Comida: [
    { protein: "pollo", tail: "con arroz (1/4 de taza), brócoli (1 taza) y 1 tortilla." },
    { protein: "tilapia", tail: "con chayote (1/2 pza), zanahoria (1 pza) y 1/3 de aguacate." },
    { protein: "res", tail: "con elote (1 pza) y calabacita (1 pza)." },
  ],
  "Colación de la tarde": [
    { protein: "atun", tail: "con 2 tostadas horneadas." },
    { protein: "leche", tail: "con fresas (8 pzas)." },
    { protein: "yogur", tail: "con 1/2 manzana verde." },
  ],
  Cena: [
    { protein: "claras", tail: "con brócoli (1 taza) y 2 tostadas horneadas." },
    { protein: "tilapia", tail: "con chayote (1/2 pza) y 1 cdita de aceite de oliva." },
    { protein: "jamon", tail: "con calabacita (1 pza) y 1 tortilla." },
  ],
};

// Proteína aproximada de cada porción base de Fernanda (valores
// estándar): 1 porción es lo que ella listó. `amount` es la cantidad de
// 1 porción en su unidad: gramos, piezas, rebanadas, cucharadas,
// tercios de lata o medios de taza. `capPortions` es el tope por
// alimento en una comida, en porciones base: claras 4 pzas, jamón
// 4 reb, yogur 6 cdas, leche 1 taza, pollo/res/tilapia 150 g, atún
// 1 lata. Por mucho que pese la persona, ningún alimento pasa de su
// tope en una sola comida.
type FernandaUnit = "g" | "pzas" | "reb" | "cdas" | "tercios" | "medios";
const FERNANDA_PROTEIN_FOODS: {
  word: string;
  label: string;
  amount: number;
  unit: FernandaUnit;
  proteinG: number;
  capPortions: number;
}[] = [
  { word: "tilapia", label: "Pescado de tilapia", amount: 40, unit: "g", proteinG: 10, capPortions: 3.75 },
  { word: "atun", label: "Atún enlatado en agua", amount: 1, unit: "tercios", proteinG: 9, capPortions: 3 },
  { word: "pollo", label: "Filete de pollo sin piel", amount: 30, unit: "g", proteinG: 9, capPortions: 5 },
  { word: "claras", label: "Claras de huevo", amount: 2, unit: "pzas", proteinG: 7, capPortions: 2 },
  { word: "jamon", label: "Jamón de pavo", amount: 2, unit: "reb", proteinG: 6, capPortions: 2 },
  { word: "res", label: "Filete de res", amount: 30, unit: "g", proteinG: 8, capPortions: 5 },
  { word: "yogur", label: "Yogur griego natural", amount: 3, unit: "cdas", proteinG: 4.5, capPortions: 2 },
  { word: "leche", label: "Leche descremada", amount: 1, unit: "medios", proteinG: 4, capPortions: 2 },
];

// Alimento proteico de Fernanda por su palabra clave.
function fernandaFoodByWord(word: string) {
  return FERNANDA_PROTEIN_FOODS.find((f) => f.word === word) ?? null;
}

function formatThirds(thirds: number): string {
  if (thirds <= 1) return "1/3 de lata";
  if (thirds === 2) return "2/3 de lata";
  const whole = Math.floor(thirds / 3);
  const rem = thirds % 3;
  if (rem === 0) return whole === 1 ? "1 lata" : `${whole} latas`;
  return `${whole} ${rem}/3 latas`;
}

function formatHalves(halves: number): string {
  if (halves <= 1) return "1/2 taza";
  if (halves === 2) return "1 taza";
  const whole = Math.floor(halves / 2);
  const rem = halves % 2;
  if (rem === 0) return `${whole} tazas`;
  return `${whole} 1/2 tazas`;
}

// Escribe la cantidad de una porción escalada por `portions` (número de
// porciones base): gramos en pasos de 5, piezas/rebanadas/cucharadas
// enteras, lata en tercios y taza en medios.
function formatScaledQty(
  food: (typeof FERNANDA_PROTEIN_FOODS)[number],
  portions: number,
): string {
  switch (food.unit) {
    case "g": {
      const g = Math.max(5, Math.round((food.amount * portions) / 5) * 5);
      return `${g} g`;
    }
    case "pzas":
      return `${Math.max(1, Math.round(food.amount * portions))} pzas`;
    case "reb":
      return `${Math.max(1, Math.round(food.amount * portions))} reb`;
    case "cdas":
      return `${Math.max(1, Math.round(food.amount * portions))} cdas`;
    case "tercios":
      return formatThirds(Math.max(1, Math.round(portions)));
    case "medios":
      return formatHalves(Math.max(1, Math.round(portions)));
  }
}

// Grupo de proteínas de una comida del plan de Fernanda: los
// alimentos proteicos de sus opciones, sin repetir y sin los que la
// persona no puede comer (alergias, gustos, condiciones). El orden es
// el de las opciones del menú.
function fernandaMealProteinPool(
  mealName: string,
  blocked: string[],
): (typeof FERNANDA_PROTEIN_FOODS)[number][] {
  const pool: (typeof FERNANDA_PROTEIN_FOODS)[number][] = [];
  const seen = new Set<string>();
  for (const o of FERNANDA_MEALS[mealName] ?? []) {
    const food = fernandaFoodByWord(o.protein);
    if (!food || seen.has(food.word)) continue;
    seen.add(food.word);
    if (!isSafe(food.label, blocked)) continue;
    pool.push(food);
  }
  return pool;
}

// Proteína máxima que puede dar una comida del plan de Fernanda sin
// romper los topes por alimento: la suma de cada alimento de su grupo
// en su tope. Sirve para repartir el faltante del día entre las
// comidas que aún tienen margen.
function fernandaMealProteinMax(mealName: string, blocked: string[]): number {
  return fernandaMealProteinPool(mealName, blocked).reduce(
    (s, f) => s + f.capPortions * f.proteinG,
    0,
  );
}

// Arma una opción del menú de Fernanda combinando alimentos con
// proteína de su grupo hasta acercarse a la proteína de la comida:
// la principal primero y luego las demás, cada una en su porción base.
// Si ni todas juntas a su porción base llegan a la meta, se suben las
// porciones en conjunto, sin pasar el tope de cada alimento. Si el
// tope no deja llegar, se queda lo que dé: el encabezado de la comida
// dice lo que la opción realmente aporta, nunca más.
function buildFernandaOption(
  primary: (typeof FERNANDA_PROTEIN_FOODS)[number],
  tail: string,
  pool: (typeof FERNANDA_PROTEIN_FOODS)[number][],
  targetProteinG: number,
): string {
  const foods: (typeof FERNANDA_PROTEIN_FOODS)[number][] = [primary];
  let base = primary.proteinG;
  for (const f of pool) {
    if (base >= targetProteinG) break;
    if (f.word === primary.word) continue;
    foods.push(f);
    base += f.proteinG;
  }
  let portions = foods.map(() => 1);
  if (base < targetProteinG) {
    const f = targetProteinG / base;
    portions = foods.map((food) => Math.min(f, food.capPortions));
  }
  // Si el escalado proporcional se quedó corto porque algunos
  // alimentos ya llegaron a su tope (p. ej. las claras ya están en
  // 4 pzas pero la tilapia no llegó a 150 g), se suben los alimentos
  // que aún tienen margen, en el orden del grupo, hasta llegar a la
  // meta o agotar los topes. Así la opción da lo más cerca posible
  // de su meta sin romper ningún tope.
  let achieved = portions.reduce((s, p, i) => s + p * foods[i].proteinG, 0);
  for (let i = 0; i < foods.length && achieved < targetProteinG; i++) {
    const room = foods[i].capPortions - portions[i];
    if (room <= 0) continue;
    const add = Math.min(room, (targetProteinG - achieved) / foods[i].proteinG);
    portions[i] += add;
    achieved += add * foods[i].proteinG;
  }
  const parts = foods.map(
    (food, i) => `${food.label} (${formatScaledQty(food, portions[i])})`,
  );
  const proteinText =
    parts.length === 1
      ? parts[0]
      : `${parts.slice(0, -1).join(", ")} y ${parts[parts.length - 1]}`;
  return `${proteinText} ${tail}`;
}

// Porciones que dice una cantidad entre paréntesis para un alimento:
// gramos en pasos de 5, piezas/rebanadas/cucharadas enteras, lata en
// tercios y taza en medios. Es lo inverso de formatScaledQty.
function fernandaPortionsFromQty(
  food: (typeof FERNANDA_PROTEIN_FOODS)[number],
  inner: string,
): number {
  if (food.unit === "g") {
    const g = inner.match(/^(\d+)\s*g$/);
    return g ? Number(g[1]) / food.amount : 0;
  }
  if (food.unit === "pzas" || food.unit === "reb" || food.unit === "cdas") {
    const n = inner.match(/^(\d+)\s*(?:pzas|reb|cdas)$/);
    return n ? Number(n[1]) / food.amount : 0;
  }
  if (food.unit === "tercios") {
    const frac = inner.match(/^(\d+)\/3 de lata$/);
    const one = inner.match(/^1 lata$/);
    const many = inner.match(/^(\d+) latas$/);
    const mixed = inner.match(/^(\d+) (\d+)\/3 latas$/);
    if (frac) return Number(frac[1]);
    if (one) return 3;
    if (many) return Number(many[1]) * 3;
    if (mixed) return Number(mixed[1]) * 3 + Number(mixed[2]);
    return 0;
  }
  const half = inner.match(/^1\/2 taza$/);
  const one = inner.match(/^(\d+) taza$/);
  const mixed = inner.match(/^(\d+) 1\/2 tazas$/);
  const many = inner.match(/^(\d+) tazas$/);
  if (half) return 1;
  if (one) return Number(one[1]) * 2;
  if (mixed) return Number(mixed[1]) * 2 + 1;
  if (many) return Number(many[1]) * 2;
  return 0;
}

// Estima la proteína de una opción del menú de Fernanda leyendo
// cuántas porciones dice el texto de CADA alimento proteico que lleva
// (ahora las opciones combinan varios). Sirve para comprobar que el
// menú del día se acerca a la meta diaria de proteína y para que el
// encabezado de cada comida diga lo que sus opciones realmente aportan.
export function estimateFernandaOptionProtein(option: string): number {
  let total = 0;
  for (const food of FERNANDA_PROTEIN_FOODS) {
    const start = option.indexOf(`${food.label} (`);
    if (start < 0) continue;
    const end = option.indexOf(")", start);
    if (end < 0) continue;
    const inner = option.slice(start + food.label.length + 2, end);
    total += fernandaPortionsFromQty(food, inner) * food.proteinG;
  }
  return total;
}

// Con presupuesto económico, las proteínas baratas van primero.
const CHEAP_PROTEINS = ["huevo", "pollo", "frijol", "lenteja", "atun"];
function cheapFirst(options: string[]): string[] {
  const hasCheap = (o: string) =>
    CHEAP_PROTEINS.some((k) => norm(o).includes(k));
  return [...options].sort((a, b) => Number(hasCheap(b)) - Number(hasCheap(a)));
}

/* ------------------- Notas por condición de salud ------------------- */

// `conditions` se guarda como claves coma-separadas (diabetes,
// hipertension, colesterol, gastritis, renal) y, si escribió otra,
// "otra: <texto>".
export function conditionKeys(profile: LocalProfile): string[] {
  if (!profile.conditions) return [];
  return profile.conditions
    .split(",")
    .map((s) => norm(s.trim()))
    .filter(Boolean);
}

export const CONDITION_LABELS: Record<string, string> = {
  diabetes: "Diabetes",
  hipertension: "Hipertensión",
  colesterol: "Colesterol alto",
  gastritis: "Gastritis o reflujo",
  gastrointestinal: "Problemas digestivos",
  renal: "Enfermedad renal",
};

const CONDITION_TIPS: Record<string, string> = {
  diabetes:
    "Tienes diabetes registrada: evita azúcar, miel y refrescos; prefiere la fruta entera y no en jugos, y cuida las porciones de arroz, tortilla y pan.",
  hipertension:
    "Tienes hipertensión registrada: cocina con poca sal y evita embutidos, sopas instantáneas y alimentos muy procesados.",
  colesterol:
    "Tienes colesterol alto registrado: prefiere pollo, pescado y claras; limita frituras, embutidos y carnes grasas.",
  gastritis:
    "Tienes gastritis o reflujo registrado: come porciones pequeñas y frecuentes; evita el picante, el café y los cítricos en ayunas.",
  gastrointestinal:
    "Tu objetivo es cuidar tu digestión: come porciones pequeñas y frecuentes; evita el picante, el café y los cítricos en ayunas, y las frituras y las grasas.",
  renal:
    "Tienes enfermedad renal registrada: lleva esta dieta con tu médico o nutriólogo, sobre todo por la proteína y los líquidos.",
};

// El objetivo también activa reglas de dieta, con las mismas claves de
// arriba: con diabetes, las de diabetes; con problemas digestivos, las
// de "gastrointestinal". Así el menú y "Arma tu plato" usan las reglas
// sin que la persona tenga que registrar la condición aparte.
function goalConditionKeys(profile: LocalProfile): string[] {
  if (profile.goal === "diabetes") return ["diabetes"];
  if (profile.goal === "gastrointestinal") return ["gastrointestinal"];
  return [];
}

// Cuando la clave viene del objetivo y no de una condición registrada,
// el consejo se dice como objetivo, no como condición registrada.
const GOAL_CONDITION_TIPS: Record<string, string> = {
  diabetes:
    "Tu objetivo es controlar tu diabetes: evita azúcar, miel y refrescos; prefiere la fruta entera y no en jugos, y cuida las porciones de arroz, tortilla y pan.",
};

function buildConditionNotes(profile: LocalProfile): string[] {
  const keys = conditionKeys(profile);
  // Claves que vienen del objetivo y no están registradas aparte: se
  // suman para los consejos, sin decir que es una condición registrada.
  const goalKeys = goalConditionKeys(profile).filter((k) => !keys.includes(k));
  const allKeys = [...keys, ...goalKeys];
  if (allKeys.length === 0 && !profile.medications) return [];
  const notes: string[] = [];
  for (const key of allKeys) {
    const tip = goalKeys.includes(key)
      ? (GOAL_CONDITION_TIPS[key] ?? CONDITION_TIPS[key])
      : CONDITION_TIPS[key];
    if (tip) notes.push(tip);
  }
  if (profile.goal === "diabetes") {
    notes.push(
      `Reparte los carbohidratos en tus ${profile.mealsPerDay ?? 5} comidas en porciones parecidas, en vez de concentrarlos en una sola comida.`,
    );
  }
  if (keys.length > 0) {
    notes.push(
      "Tienes una condición registrada: este plan es educativo, llévalo con tu médico o nutriólogo.",
    );
  }
  if (goalKeys.length > 0) {
    notes.push(
      "Tu objetivo necesita cuidado especial: este plan es educativo, llévalo con tu médico o nutriólogo.",
    );
  }
  if (profile.medications) {
    notes.push(
      "Registraste medicamentos: avisa a tu médico o nutriólogo antes de cambiar tu alimentación.",
    );
  }
  return notes;
}

/* ---------- Reajuste del nutriólogo por paciente ---------- */
// El nutriólogo virtual actúa como nutriólogo Y como médico
// internista de la salud: para CADA paciente, según sus
// complicaciones (las de su evaluación) y su objetivo, genera el
// reajuste de su dieta: qué alimentos se quitan o se ponen, qué
// porciones cambian y por qué, en palabras sencillas como para un
// niño de 12 años. Y mira a la persona completa, como lo revisaría
// un internista: sus padecimientos y su estado general (su IMC, su
// edad, si toma medicinas), para dar también los cambios pertinentes
// de sus HÁBITOS (horarios, caminar, agua, descanso), con ese mismo
// criterio. Sin inventar diagnósticos ni prometer curas: solo
// ajustes de comida y hábitos generales y seguros sobre lo que la
// persona ya registró, y siempre con la nota de que esto no
// sustituye a su médico.
//
// El reajuste no es solo texto: se aplica de verdad en buildDiet.
// Las palabras de `blocked` se suman a blockedKeywords (así el menú,
// "Arma tu plato" y "Quiero comer…" ya no muestran esos alimentos);
// `carbPortionFactor` baja las porciones de tortilla y arroz con
// diabetes; y `swaps` reescribe opciones del menú (p. ej. los huevos
// enteros por 1 huevo con 2 claras con colesterol alto). Los filtros
// médicos que ya existían se respetan igual: este reajuste solo los
// amplía. Si el nutriólogo de verdad ya le hizo dieta, la del doctor
// manda: la app muestra la del doctor y este ajuste no se aplica.
// El constructor de platos ("Arma tu plato" con kcal y proteína) no
// se reescribe: sus cantidades llevan números y cambiar el texto sin
// los números mentiría; el menú y los grupos sí reflejan el ajuste.

export interface AdjustmentChange {
  // Qué cambió, en palabras sencillas.
  text: string;
  // Por qué, en palabras sencillas.
  why: string;
}

export interface AdjustmentSwap {
  // Texto exacto que se busca en la opción del menú.
  from: string;
  // Texto que lo reemplaza.
  to: string;
}

export interface NutritionistAdjustment {
  // Siempre true: cada paciente tiene al menos el ajuste de su objetivo.
  applies: boolean;
  // Título corto para la tarjeta ("Tu ajuste por tu diabetes").
  title: string;
  // Una frase que resume el ajuste.
  summary: string;
  // Cambios concretos de comida, uno por línea.
  changes: AdjustmentChange[];
  // Cambios concretos de hábitos (horarios, caminar, agua, descanso),
  // con criterio de internista: según sus padecimientos y su estado
  // general. Son hábitos generales y seguros, no un tratamiento.
  habits: AdjustmentChange[];
  // Palabras clave extra que se bloquean en el menú.
  blocked: string[];
  // Factor de porción de carbohidratos (tortilla y arroz): 1 = sin cambio.
  carbPortionFactor: number;
  // Reescrituras de opciones del menú.
  swaps: AdjustmentSwap[];
}

// Términos sueltos de un campo libre ("lactosa, nuez") para la tarjeta.
function splitTerms(raw: string | null | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

// "a, b y c" para listar términos en una frase.
function joinList(items: string[]): string {
  if (items.length === 0) return "";
  if (items.length === 1) return items[0];
  return `${items.slice(0, -1).join(", ")} y ${items[items.length - 1]}`;
}

// Reescribe opciones del menú con los cambios del reajuste: si la
// opción trae el texto `from`, se reemplaza por `to`.
export function applyAdjustmentSwaps(
  options: string[],
  swaps: AdjustmentSwap[],
): string[] {
  if (swaps.length === 0) return options;
  return options.map((o) => {
    let out = o;
    for (const s of swaps) {
      if (out.includes(s.from)) out = out.replace(s.from, s.to);
    }
    return out;
  });
}

export function buildNutritionistAdjustment(
  profile: LocalProfile,
  // Estado general de la persona (su IMC y su categoría): con él, el
  // reajuste suma hábitos según su estado, no solo según sus
  // padecimientos. Sin métricas, los hábitos salen solo de sus
  // complicaciones, su edad y sus medicinas.
  metrics?: Metrics | null,
): NutritionistAdjustment {
  const keys = conditionKeys(profile);
  const goalKeys = goalConditionKeys(profile).filter((k) => !keys.includes(k));
  const allKeys = [...keys, ...goalKeys];
  // Plan de Fernanda: porciones base chicas y claras en vez de huevo
  // entero; los cambios de porciones se dicen distinto para no mentir.
  const fernanda = isFernandaPlan(profile);
  const blocked = new Set<string>();
  const swaps: AdjustmentSwap[] = [];
  let carbPortionFactor = 1;
  const changes: AdjustmentChange[] = [];
  // Hábitos con criterio de internista: sin repetir el mismo hábito.
  const habits: AdjustmentChange[] = [];
  const addHabit = (text: string, why: string) => {
    if (!habits.some((h) => h.text === text)) habits.push({ text, why });
  };
  const knownLabels: string[] = [];

  for (const key of allKeys) {
    if (key === "diabetes") {
      knownLabels.push("tu diabetes");
      for (const k of ["pan dulce", "galleta", "pastel"]) blocked.add(k);
      carbPortionFactor = Math.min(carbPortionFactor, 0.75);
      changes.push({
        text: "Quitamos el azúcar, la miel, los refrescos y los jugos de tu menú.",
        why: "Con diabetes, el azúcar sube rápido en la sangre y te puede hacer daño.",
      });
      if (!fernanda) {
        swaps.push({
          from: "1 taza de arroz cocido",
          to: "½ taza de arroz cocido y más verduras",
        });
        changes.push({
          text: "Bajamos un poco el arroz y las tortillas de cada comida.",
          why: "Así los carbohidratos se reparten mejor en el día y el azúcar sube más despacio.",
        });
      } else {
        changes.push({
          text: "Tu arroz y tu tortilla ya vienen en porciones chicas (¼ de taza y 1 pieza).",
          why: "Así los carbohidratos se reparten mejor en el día y el azúcar sube más despacio.",
        });
      }
      changes.push({
        text: "La fruta va entera, nunca en jugo.",
        why: "La fruta entera trae fibra y te llena más; el jugo es casi puro azúcar.",
      });
      addHabit(
        "Come a tus horas, sin saltarte comidas.",
        "Si te saltas una comida, el azúcar sube y baja de golpe y te sientes mal.",
      );
      addHabit(
        "Camina un poco después de comer, aunque sean 10 minutos.",
        "Caminar después de comer ayuda a tu cuerpo a usar el azúcar.",
      );
    } else if (key === "hipertension") {
      knownLabels.push("tu hipertensión");
      for (const k of ["embutido", "jamon", "tocino", "salchicha", "sopa instantanea"])
        blocked.add(k);
      changes.push({
        text: "Quitamos los embutidos (jamón, tocino y salchicha) y las sopas instantáneas de tu menú.",
        why: "Traen mucha sal, y la sal sube la presión.",
      });
      addHabit(
        "Camina 30 minutos al día, a tu ritmo.",
        "Caminar todos los días ayuda a bajar la presión.",
      );
    } else if (key === "colesterol") {
      knownLabels.push("tu colesterol alto");
      for (const k of ["crema", "fritura", "mantequilla", "mayonesa", "tocino", "embutido"])
        blocked.add(k);
      changes.push({
        text: "Quitamos las frituras, la mantequilla, la mayonesa y la crema de tu menú.",
        why: "Son grasas que suben el colesterol malo.",
      });
      if (!fernanda) {
        swaps.push(
          {
            from: "Huevos revueltos (2 piezas)",
            to: "1 huevo con 2 claras revueltas",
          },
          {
            from: "Omelette de 2 huevos",
            to: "Omelette de 1 huevo con 2 claras",
          },
        );
        changes.push({
          text: "En el desayuno y la cena, los huevos enteros cambian por 1 huevo con 2 claras.",
          why: "La clara tiene la proteína sin la grasa de la yema.",
        });
      } else {
        changes.push({
          text: "Tu plan ya usa claras de huevo, no huevos enteros.",
          why: "La clara tiene la proteína sin la grasa de la yema.",
        });
      }
      addHabit(
        "Camina 30 minutos al día, a tu ritmo.",
        "Moverse todos los días ayuda a bajar el colesterol malo.",
      );
    } else if (key === "gastritis") {
      knownLabels.push("tu gastritis");
      for (const k of ["naranja", "toronja", "pina", "salsa"]) blocked.add(k);
      changes.push({
        text: "Quitamos el picante, el café, el limón y los cítricos (naranja, toronja y piña) de tu menú.",
        why: "Son ácidos o picosos y pueden arder en el estómago.",
      });
      addHabit(
        "Come despacio, sin prisas, y cena ligero 2 o 3 horas antes de dormir.",
        "Comer con calma cae mejor y la cena ligera no te arde en la noche.",
      );
    } else if (key === "gastrointestinal") {
      knownLabels.push("tu digestión");
      for (const k of ["naranja", "toronja", "pina", "salsa"]) blocked.add(k);
      changes.push({
        text: "Quitamos el picante, el café, los cítricos, las frituras y las grasas de tu menú.",
        why: "Son lo que más trabajo le cuesta digerir a tu estómago.",
      });
      addHabit(
        "Come despacio, sin prisas, y cena ligero 2 o 3 horas antes de dormir.",
        "Comer con calma cae mejor y la cena ligera no te arde en la noche.",
      );
    } else if (key === "renal") {
      knownLabels.push("tu enfermedad renal");
      for (const k of ["embutido", "jamon", "tocino", "salchicha", "sopa instantanea"])
        blocked.add(k);
      changes.push(
        {
          text: "Quitamos los embutidos y las sopas instantáneas de tu menú.",
          why: "Traen mucha sal y tu riñón trabaja de más con la sal.",
        },
        {
          text: "Dejamos tu proteína como estaba: no la subimos ni la bajamos.",
          why: "Con enfermedad renal, la proteína la ajusta tu médico, no la app.",
        },
      );
      addHabit(
        "Toma el agua que te dijo tu médico, ni más ni menos.",
        "Con enfermedad renal, el agua también la decide tu médico.",
      );
    } else {
      // Condición que la app no conoce ("otra: ..."): no inventa un
      // ajuste; solo recuerda llevar el plan con su médico.
      changes.push({
        text: "Registraste otra condición: tu dieta no cambia por ella.",
        why: "La app no sabe ajustar por esa condición; llévala con tu médico o nutriólogo.",
      });
    }
  }

  // Alergias y alimentos que no come: también son parte de tu ajuste.
  const allergyTerms = splitTerms(profile.allergies);
  if (allergyTerms.length > 0) {
    changes.push({
      text: `Quitamos de tu menú todo lo que trae ${joinList(allergyTerms)}.`,
      why: "Tienes alergia a eso y te puede hacer daño.",
    });
  }
  const dislikeTerms = splitTerms(profile.dislikes);
  if (dislikeTerms.length > 0) {
    changes.push({
      text: `Quitamos de tu menú: ${joinList(dislikeTerms)}.`,
      why: "Dijiste que no los comes.",
    });
  }

  // Estado general, como lo revisaría un internista: si toma
  // medicinas, su IMC y su edad también suman hábitos.
  if (profile.medications) {
    addHabit(
      "Sigue tomando tus medicinas como te dijo tu médico.",
      "La comida no sustituye tus medicinas.",
    );
  }
  if (metrics) {
    if (
      metrics.bmiCategory === "sobrepeso" ||
      metrics.bmiCategory === "obesidad"
    ) {
      addHabit(
        "Camina 30 minutos al día, a tu ritmo.",
        "Caminar todos los días ayuda a bajar de peso y a cuidar tu corazón.",
      );
    } else if (metrics.bmiCategory === "bajo_peso") {
      addHabit(
        "No te saltes las colaciones.",
        "Con bajo peso, cada comida cuenta para subir sano.",
      );
    }
  }
  if (profile.age >= 60) {
    addHabit(
      "Haz todo a tu ritmo, sin prisas, y descansa cuando lo necesites.",
      "Tu cuerpo te dice cuándo parar; escúchalo.",
    );
  }
  if (habits.length === 0) {
    addHabit(
      "Camina 30 minutos al día, a tu ritmo.",
      "Caminar todos los días mantiene tu corazón y tus músculos sanos.",
    );
  }

  // El objetivo también ajusta: con diabetes o digestión el ajuste
  // ya está en las reglas de arriba; los demás objetivos suman su línea.
  if (profile.goal === "bajar_grasa") {
    changes.push({
      text: "Tu menú viene ligero: sin miel ni mayonesa, y con verduras en cada comida.",
      why: "Así bajas de peso sin pasar hambre.",
    });
  } else if (profile.goal === "subir_peso") {
    changes.push({
      text: "Tus calorías van un poco por arriba de tu gasto, para que subas de peso.",
      why: "Comer un poco más de lo que gastas es lo que hace subir de peso.",
    });
  } else if (profile.goal === "ganar_musculo") {
    changes.push({
      text: "Tu proteína va alta y repartida en todas tus comidas.",
      why: "El músculo se crea con proteína en cada comida, no toda junta.",
    });
  } else if (profile.goal === "mantenerse") {
    changes.push({
      text: "Tus calorías se quedan cerca de tu gasto, para mantenerte como estás.",
      why: "Comer lo mismo que gastas mantiene tu peso.",
    });
  }

  const goalTitle =
    profile.goal === "bajar_grasa"
      ? "para bajar de peso"
      : profile.goal === "subir_peso"
        ? "para subir de peso"
        : profile.goal === "ganar_musculo"
          ? "para ganar músculo"
          : profile.goal === "mantenerse"
            ? "para mantenerte en forma"
            : profile.goal === "diabetes"
              ? "por tu diabetes"
              : profile.goal === "gastrointestinal"
                ? "por tu digestión"
                : "personal";
  return {
    applies: true,
    title:
      knownLabels.length > 0
        ? `Tu ajuste por ${knownLabels[0]}`
        : `Tu ajuste ${goalTitle}`,
    summary:
      "Tu nutriólogo revisó tu evaluación y ajustó tu dieta a ti. Esto es lo que cambió y por qué.",
    changes,
    habits,
    blocked: [...blocked],
    carbPortionFactor,
    swaps,
  };
}

function round5(n: number): number {
  return Math.round(n / 5) * 5;
}

// Porciones de ejemplo según las calorías de la comida: la proteína
// principal se expresa en gramos (pollo/pescado/res cocidos ≈ 30 g de
// proteína por cada 100 g) y los acompañamientos en piezas o tazas.
function proteinGrams(mealProteinG: number): number {
  return Math.max(60, round5((mealProteinG / 30) * 100));
}

function mealOptions(
  mealName: string,
  kcal: number,
  proteinG: number,
  profile: LocalProfile,
): string[] {
  // Plan de Fernanda: menú fijo con sus alimentos; la proteína de
  // cada comida se alcanza combinando los alimentos del grupo en
  // porciones normales (cada uno con su tope), nunca multiplicando un
  // solo alimento.
  if (isFernandaPlan(profile)) {
    const blocked = blockedKeywords(profile);
    const pool = fernandaMealProteinPool(mealName, blocked);
    return (FERNANDA_MEALS[mealName] ?? [])
      .filter((o) => {
        const food = fernandaFoodByWord(o.protein);
        return food != null && isSafe(food.label, blocked);
      })
      .map((o) => {
        const primary = fernandaFoodByWord(o.protein)!;
        return buildFernandaOption(primary, o.tail, pool, proteinG);
      });
  }
  const prot = proteinGrams(proteinG);
  // Con diabetes, las porciones de carbohidratos bajan un poco (ver el
  // reajuste del nutriólogo): menos tortillas en cada comida.
  const carbFactor =
    buildNutritionistAdjustment(profile).carbPortionFactor;
  const tortillas = Math.max(1, Math.round((kcal / 300) * carbFactor));
  const light = profile.goal === "bajar_grasa";
  switch (mealName) {
    case "Desayuno":
      return [
        `Huevos revueltos (2 piezas) con jitomate y cebolla, ${tortillas} ${tortillas === 1 ? "tortilla" : "tortillas"} de maíz y 1 taza de fruta de temporada.`,
        `Avena cocida (½ taza en seco) con leche, 1 plátano y 1 cucharada de crema de cacahuate${light ? "" : " y 1 cucharada de miel"}.`,
        `Quesadillas de queso panela (${tortillas}) con champiñones y flor de calabaza, más 1 vaso de leche o bebida de soya.`,
      ];
    case "Colación de media mañana":
      return [
        "Yogur natural sin azúcar (1 taza) con ½ taza de frutos rojos o 1 manzana en cubos.",
        "1 puñado de nueces o almendras (30 g) y 1 fruta mediana.",
        light
          ? "Jícama y pepino con limón y chile en polvo, más 1 huevo cocido."
          : "Licuado de leche con avena (2 cucharadas) y ½ plátano.",
      ];
    case "Comida":
      return [
        `${prot} g de pechuga de pollo a la plancha, 1 taza de arroz cocido, verduras cocidas o ensalada grande y ${tortillas} ${tortillas === 1 ? "tortilla" : "tortillas"} de maíz.`,
        `${prot} g de pescado a la plancha o al horno, 1 papa cocida mediana, ensalada de nopales y agua de jamaica sin azúcar.`,
        `${prot} g de carne molida magra guisada con verduras, ¾ taza de frijoles de la olla y ${tortillas} ${tortillas === 1 ? "tortilla" : "tortillas"} de maíz.`,
      ];
    case "Colación de la tarde":
      return [
        "Batido de proteína o 1 vaso grande de leche con 1 cucharada de cocoa sin azúcar.",
        "1 sándwich de pan integral con pechuga de pavo, queso panela, jitomate y aguacate.",
        light
          ? "Gelatina sin azúcar y ½ taza de queso cottage con piña."
          : "2 tostadas horneadas con frijoles refritos y queso rallado.",
      ];
    case "Cena":
      return [
        `Sopa de verduras con ${Math.max(60, prot - 30)} g de pollo deshebrado y 1 tortilla de maíz.`,
        `Tostadas horneadas (2) de atún con verduras picadas${light ? "" : " y 1 cucharada de mayonesa light"}.`,
        "Omelette de 2 huevos con espinacas y queso panela, acompañado de ensalada verde.",
      ];
    default:
      return [];
  }
}

/* ------------------------- Arma tu plato ------------------------- */
// Grupos de alimentos con opciones que valen parecido entre sí
// (equivalentes): la persona elige una opción de cada grupo y arma su
// plato en la comida y en la cena. Lenguaje sencillo, medidas caseras
// (taza, pieza, cucharada, puño) y porciones aproximadas. Las opciones
// se filtran igual que el menú (alergias, lo que no come, condiciones)
// y con presupuesto económico las proteínas baratas van primero.

export const PLATE_RULE: string[] = [
  "Medio plato de verduras.",
  "Un cuarto de proteína.",
  "Un cuarto de carbohidratos.",
];
export const PLATE_EXTRA =
  "Suma 1 fruta al día y 1 grasa buena por comida.";

// Cuando un grupo se queda sin opciones tras filtrar (p. ej. Lácteos
// con alergia a la lactosa), se intenta con estas alternativas seguras
// antes de dejar la línea genérica.
const GROUP_FALLBACKS: Record<string, string[]> = {
  Lácteos: ["1 vaso de bebida de soya", "1 taza de yogur de soya"],
};
const GROUP_EMPTY_LINE =
  "Elige otra opción de este grupo que sí puedas comer.";

// "Arma tu plato" de Fernanda: sus alimentos y porciones exactas.
// Se filtran igual que los grupos generales (alergias, lo que no come,
// condiciones) en foodGroupOptions.
const FERNANDA_DEFS: { name: string; blurb: string; options: string[] }[] = [
  {
    name: "Proteínas",
    blurb:
      "Te ayudan a mantener y crear músculo. Elige una en cada comida principal.",
    options: [
      "Pescado de tilapia (40 g)",
      "Atún enlatado en agua (1/3 de lata)",
      "Filete de pollo sin piel (30 g)",
      "Claras de huevo (2 pzas)",
      "Jamón de pavo (2 reb)",
      "Filete de res (30 g)",
    ],
  },
  {
    name: "Carbohidratos",
    blurb:
      "Te dan energía para el día. Elige uno en cada comida principal.",
    options: [
      "Tortillas (1 pza)",
      "Arroz (1/4 de taza)",
      "Tostadas horneadas (2 pzas)",
      "Elote (1 pza)",
    ],
  },
  {
    name: "Verduras",
    blurb:
      "Llenan el plato sin muchas calorías: come las que quieras.",
    options: [
      "Calabacita (1 pza)",
      "Brócoli (1 taza)",
      "Chayote (1/2 pza)",
      "Zanahoria (1 pza)",
    ],
  },
  {
    name: "Frutas",
    blurb:
      "El postre natural: 1 o 2 piezas al día, mejor entera que en jugo.",
    options: [
      "Manzana verde (1/2 pza)",
      "Naranja (2 pzas)",
      "Fresas (8 pzas)",
    ],
  },
  {
    name: "Grasas buenas",
    blurb:
      "Un poco en cada comida: dan sabor y te mantienen satisfecho.",
    options: [
      "Aguacate (1/3 de pza)",
      "Crema (1 cda)",
      "Aceite de oliva (1 cdita)",
    ],
  },
  {
    name: "Lácteos",
    blurb: "Aportan proteína y calcio. Elige uno al día.",
    options: [
      "Leche descremada (1/2 taza)",
      "Yogur griego natural (3 cdas)",
    ],
  },
];

function foodGroupOptions(
  profile: LocalProfile,
  mainMealProteinG: number,
): FoodGroup[] {
  // La porción de proteína es la de una comida principal: se escala con
  // la proteína del usuario, con la misma lógica de gramos del menú
  // (pollo/pescado/res cocidos ≈ 30 g de proteína por cada 100 g).
  const prot = proteinGrams(mainMealProteinG);
  const eggs = Math.min(4, Math.max(2, Math.round(mainMealProteinG / 12)));
  const genericDefs: { name: string; blurb: string; options: string[] }[] = [
    {
      name: "Proteínas",
      blurb:
        "Te ayudan a mantener y crear músculo. Elige una en cada comida principal.",
      options: [
        `Pechuga de pollo a la plancha, ${prot} g`,
        `Pescado a la plancha o al horno, ${prot} g`,
        `Carne de res magra a la plancha, ${prot} g`,
        `${eggs} huevos cocidos o revueltos`,
      ],
    },
    {
      name: "Carbohidratos",
      blurb:
        "Te dan energía para el día. Elige uno en cada comida principal.",
      options: [
        "1 taza de arroz cocido",
        "2 tortillas de maíz",
        "1 papa cocida mediana",
        "2 rebanadas de pan integral",
      ],
    },
    {
      name: "Verduras",
      blurb:
        "Llenan el plato sin muchas calorías: come las que quieras.",
      options: [
        "1 taza de ensalada verde (lechuga, jitomate y pepino)",
        "1 taza de verduras cocidas (calabaza, zanahoria y brócoli)",
        "1 taza de nopales con jitomate y cebolla",
        "1 taza de sopa de verduras",
      ],
    },
    {
      name: "Frutas",
      blurb:
        "El postre natural: 1 o 2 piezas al día, mejor entera que en jugo.",
      options: [
        "1 pieza de manzana o pera",
        "1 plátano",
        "1 taza de papaya o melón en cubos",
        "1 naranja o 2 mandarinas",
      ],
    },
    {
      name: "Grasas buenas",
      blurb:
        "Un poco en cada comida: dan sabor y te mantienen satisfecho.",
      options: [
        "1 cucharada de aceite de oliva",
        "¼ de aguacate",
        "1 puñado de nueces o almendras (30 g)",
        "1 cucharada de crema de cacahuate",
      ],
    },
    {
      name: "Lácteos",
      blurb: "Aportan proteína y calcio. Elige uno al día.",
      options: [
        "1 vaso de leche (240 ml)",
        "1 taza de yogur natural sin azúcar",
        "30 g de queso panela (2 rebanadas delgadas)",
        "½ taza de queso cottage",
      ],
    },
  ];
  // Plan de Fernanda: los grupos usan sus alimentos y porciones exactas.
  const defs = isFernandaPlan(profile) ? FERNANDA_DEFS : genericDefs;
  const blocked = blockedKeywords(profile);
  const adjustment = buildNutritionistAdjustment(profile);
  return defs.map((d) => {
    let options = d.options.filter((o) => isSafe(o, blocked));
    if (options.length === 0 && GROUP_FALLBACKS[d.name]) {
      options = GROUP_FALLBACKS[d.name].filter((o) => isSafe(o, blocked));
    }
    if (options.length === 0) {
      options = [GROUP_EMPTY_LINE];
    }
    // El reajuste del nutriólogo también se ve en "Arma tu plato":
    // con diabetes, el arroz pasa a ½ taza con más verduras y las
    // tortillas bajan de 2 a 1 pieza.
    options = applyAdjustmentSwaps(options, adjustment.swaps);
    if (d.name === "Carbohidratos" && adjustment.carbPortionFactor < 1) {
      options = options.map((o) =>
        o === "2 tortillas de maíz" ? "1 tortilla de maíz" : o,
      );
    }
    if (d.name === "Proteínas" && profile.budget === "economico") {
      options = cheapFirst(options);
    }
    return { name: d.name, blurb: d.blurb, options };
  });
}

/* ------------- Constructor de platos ("Arma tu plato") ------------- */
// Catálogo estructurado con kcal y proteína por porción casera, para
// que la persona arme su plato tocando ingredientes y vea el total en
// vivo. Los textos son los mismos de foodGroupOptions (mismo filtro
// por alergias, gustos y condiciones), solo que aquí cada opción trae
// sus números y su nombre corto para armar el nombre del platillo.
//
// Valores estándar por porción casera (fuente: valores habituales de
// tablas de composición de alimentos: pollo cocido ~165 kcal y 31 g de
// proteína por 100 g; pescado ~130 kcal y 26 g; res magra ~210 kcal y
// 29 g; huevo ~70 kcal y 6 g por pieza; arroz cocido ~200 kcal por
// taza; tortilla de maíz ~60 kcal por pieza; aceite de oliva ~120 kcal
// por cucharada; leche ~100 kcal y 8 g de proteína por vaso; yogur
// natural ~100 kcal y 10 g por taza). Las porciones del plan de
// Fernanda usan su proteína por porción base (FERNANDA_PROTEIN_FOODS)
// y kcal estándar para esa porción. Todo aproximado, como el resto del
// menú: el plan es educativo, no clínico.

export interface PlateBuilderOption {
  id: string;
  group: string;
  label: string;
  qty: string;
  // Kcal y proteína de UNA porción (la cantidad de `qty`).
  kcal: number;
  proteinG: number;
  // Veces que se puede agregar la misma opción en un plato.
  maxPortions: number;
  // Nombre corto para el nombre del platillo ("Pollo a la plancha").
  dish: string;
  // Nombre corto para acompañamientos ("arroz", "ensalada").
  short: string;
}

export interface PlateGroup {
  name: string;
  blurb: string;
  options: PlateBuilderOption[];
}

// Un ingrediente ya elegido en "Tu plato", con sus porciones.
export interface PlateItem {
  optionId: string;
  group: string;
  label: string;
  qty: string;
  dish: string;
  short: string;
  kcal: number;
  proteinG: number;
  portions: number;
}

// Un plato guardado por el usuario para una comida del día.
export interface SavedPlate {
  mealName: string;
  name: string;
  items: PlateItem[];
  calories: number;
  proteinG: number;
}

// Suma de un plato: cada ingrediente aporta sus kcal y proteína por
// porción, multiplicadas por sus porciones.
export function sumPlate(items: PlateItem[]): {
  calories: number;
  proteinG: number;
} {
  return {
    calories: items.reduce((s, it) => s + it.kcal * it.portions, 0),
    proteinG:
      Math.round(
        items.reduce((s, it) => s + it.proteinG * it.portions, 0) * 10,
      ) / 10,
  };
}

function capFirst(s: string): string {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

// Nombre exacto del platillo a partir de lo elegido: proteína +
// carbohidrato + verdura, como se nombran los platos en México.
// "Pollo a la plancha con arroz y ensalada". Sin proteína, el plato
// se nombra por su carbohidrato o su verdura; con un solo ingrediente,
// por ese ingrediente.
export function namePlate(items: PlateItem[]): string {
  if (items.length === 0) return "Tu plato";
  const protein = items.find((i) => i.group === "Proteínas");
  const carb = items.find((i) => i.group === "Carbohidratos");
  const veg = items.find((i) => i.group === "Verduras");
  let name: string;
  if (protein) name = protein.dish;
  else if (carb) name = capFirst(carb.short);
  else if (veg) name = "Ensalada de verduras";
  else name = items[0].dish;
  if (protein && carb) name += ` con ${carb.short}`;
  if (veg && (protein || carb)) name += ` y ${veg.short}`;
  return name;
}

// ¿Por qué no se puede guardar el plato? Cuando el paciente tiene una
// dieta del doctor activa y pagada, esa manda sobre la automática:
// el plato solo se arma para practicar, no reemplaza su comida.
export function plateSaveBlockedReason(
  hasPaidDoctorDiet: boolean,
): string | null {
  if (!hasPaidDoctorDiet) return null;
  return "Tu nutriólogo te hizo una dieta y esa manda sobre la automática: puedes armar tu plato para practicar y ver sus calorías y proteína, pero no se puede guardar como tu comida.";
}

type PlateDef = Omit<PlateBuilderOption, "group">;

function cheapFirstPlate(options: PlateBuilderOption[]): PlateBuilderOption[] {
  const hasCheap = (o: PlateBuilderOption) =>
    CHEAP_PROTEINS.some((k) => norm(o.label).includes(k));
  return [...options].sort((a, b) => Number(hasCheap(b)) - Number(hasCheap(a)));
}

// Kcal estándar de una porción base del plan de Fernanda.
const FERNANDA_FOOD_KCAL: Record<string, number> = {
  tilapia: 40,
  atun: 45,
  pollo: 50,
  claras: 35,
  jamon: 50,
  res: 60,
  yogur: 45,
  leche: 50,
};

const FERNANDA_FOOD_DISH: Record<string, string> = {
  tilapia: "Tilapia a la plancha",
  atun: "Atún",
  pollo: "Pollo a la plancha",
  claras: "Claras cocidas",
  jamon: "Jamón de pavo",
  res: "Res a la plancha",
  yogur: "Yogur griego natural",
  leche: "Leche descremada",
};

// Grupos estructurados para el constructor: mismas opciones y mismo
// filtro que foodGroupOptions, con kcal y proteína por porción.
export function plateBuilderGroups(
  profile: LocalProfile,
  mainMealProteinG: number,
): PlateGroup[] {
  const prot = proteinGrams(mainMealProteinG);
  const eggs = Math.min(4, Math.max(2, Math.round(mainMealProteinG / 12)));
  const blocked = blockedKeywords(profile);
  const fernanda = isFernandaPlan(profile);

  // Opciones de proteína del plan de Fernanda, desde su tabla: la
  // porción base exacta con su proteína y sus kcal estándar.
  const fernandaProtein = (
    word: string,
  ): Omit<PlateDef, "id" | "group"> | null => {
    const food = fernandaFoodByWord(word);
    if (!food) return null;
    return {
      label: food.label,
      qty: formatScaledQty(food, 1),
      kcal: FERNANDA_FOOD_KCAL[word] ?? 50,
      proteinG: food.proteinG,
      maxPortions: Math.max(1, Math.round(food.capPortions)),
      dish: FERNANDA_FOOD_DISH[word] ?? food.label,
      short: food.word === "atun" ? "atún" : food.word,
    };
  };

  const defs: { name: string; blurb: string; options: PlateDef[] }[] =
    fernanda
      ? [
          {
            name: "Proteínas",
            blurb:
              "Te ayudan a mantener y crear músculo. Elige una en cada comida principal.",
            options: (
              ["tilapia", "atun", "pollo", "claras", "jamon", "res"] as const
            ).flatMap((w) => {
              const o = fernandaProtein(w);
              return o ? [{ ...o, id: `proteinas-${w}` }] : [];
            }),
          },
          {
            name: "Carbohidratos",
            blurb:
              "Te dan energía para el día. Elige uno en cada comida principal.",
            options: [
              { id: "carbohidratos-tortillas", label: "Tortillas", qty: "1 pza", kcal: 60, proteinG: 1.5, maxPortions: 3, dish: "Tortillas", short: "tortillas" },
              { id: "carbohidratos-arroz", label: "Arroz", qty: "1/4 de taza", kcal: 50, proteinG: 1, maxPortions: 3, dish: "Arroz", short: "arroz" },
              { id: "carbohidratos-tostadas", label: "Tostadas horneadas", qty: "2 pzas", kcal: 70, proteinG: 1, maxPortions: 3, dish: "Tostadas horneadas", short: "tostadas" },
              { id: "carbohidratos-elote", label: "Elote", qty: "1 pza", kcal: 100, proteinG: 3, maxPortions: 2, dish: "Elote", short: "elote" },
            ],
          },
          {
            name: "Verduras",
            blurb:
              "Llenan el plato sin muchas calorías: come las que quieras.",
            options: [
              { id: "verduras-calabacita", label: "Calabacita", qty: "1 pza", kcal: 25, proteinG: 1, maxPortions: 3, dish: "Calabacita", short: "calabacita" },
              { id: "verduras-brocoli", label: "Brócoli", qty: "1 taza", kcal: 30, proteinG: 3, maxPortions: 3, dish: "Brócoli", short: "brócoli" },
              { id: "verduras-chayote", label: "Chayote", qty: "1/2 pza", kcal: 20, proteinG: 1, maxPortions: 3, dish: "Chayote", short: "chayote" },
              { id: "verduras-zanahoria", label: "Zanahoria", qty: "1 pza", kcal: 30, proteinG: 1, maxPortions: 3, dish: "Zanahoria", short: "zanahoria" },
            ],
          },
          {
            name: "Frutas",
            blurb:
              "El postre natural: 1 o 2 piezas al día, mejor entera que en jugo.",
            options: [
              { id: "frutas-manzana", label: "Manzana verde", qty: "1/2 pza", kcal: 40, proteinG: 0.3, maxPortions: 2, dish: "Manzana verde", short: "manzana" },
              { id: "frutas-naranja", label: "Naranja", qty: "2 pzas", kcal: 120, proteinG: 2, maxPortions: 2, dish: "Naranja", short: "naranja" },
              { id: "frutas-fresas", label: "Fresas", qty: "8 pzas", kcal: 30, proteinG: 0.6, maxPortions: 2, dish: "Fresas", short: "fresas" },
            ],
          },
          {
            name: "Grasas buenas",
            blurb:
              "Un poco en cada comida: dan sabor y te mantienen satisfecho.",
            options: [
              { id: "grasas-aguacate", label: "Aguacate", qty: "1/3 de pza", kcal: 80, proteinG: 1, maxPortions: 2, dish: "Aguacate", short: "aguacate" },
              { id: "grasas-crema", label: "Crema", qty: "1 cda", kcal: 50, proteinG: 0.5, maxPortions: 2, dish: "Crema", short: "crema" },
              { id: "grasas-aceite", label: "Aceite de oliva", qty: "1 cdita", kcal: 40, proteinG: 0, maxPortions: 2, dish: "Aceite de oliva", short: "aceite de oliva" },
            ],
          },
          {
            name: "Lácteos",
            blurb: "Aportan proteína y calcio. Elige uno al día.",
            options: [
              { id: "lacteos-leche", label: "Leche descremada", qty: "1/2 taza", kcal: 50, proteinG: 4, maxPortions: 2, dish: "Leche descremada", short: "leche" },
              { id: "lacteos-yogur", label: "Yogur griego natural", qty: "3 cdas", kcal: 45, proteinG: 4.5, maxPortions: 2, dish: "Yogur griego natural", short: "yogur" },
            ],
          },
        ]
      : [
          {
            name: "Proteínas",
            blurb:
              "Te ayudan a mantener y crear músculo. Elige una en cada comida principal.",
            options: [
              { id: "proteinas-pollo", label: "Pechuga de pollo a la plancha", qty: `${prot} g`, kcal: Math.round(prot * 1.65), proteinG: Math.round(prot * 0.31), maxPortions: 2, dish: "Pollo a la plancha", short: "pollo" },
              { id: "proteinas-pescado", label: "Pescado a la plancha o al horno", qty: `${prot} g`, kcal: Math.round(prot * 1.3), proteinG: Math.round(prot * 0.26), maxPortions: 2, dish: "Pescado a la plancha", short: "pescado" },
              { id: "proteinas-res", label: "Carne de res magra a la plancha", qty: `${prot} g`, kcal: Math.round(prot * 2.1), proteinG: Math.round(prot * 0.29), maxPortions: 2, dish: "Res a la plancha", short: "res" },
              { id: "proteinas-huevos", label: "Huevos cocidos o revueltos", qty: `${eggs} pzas`, kcal: eggs * 70, proteinG: eggs * 6, maxPortions: 2, dish: "Huevos cocidos", short: "huevo" },
            ],
          },
          {
            name: "Carbohidratos",
            blurb:
              "Te dan energía para el día. Elige uno en cada comida principal.",
            options: [
              { id: "carbohidratos-arroz", label: "Arroz cocido", qty: "1 taza", kcal: 200, proteinG: 4, maxPortions: 2, dish: "Arroz cocido", short: "arroz" },
              { id: "carbohidratos-tortillas", label: "Tortillas de maíz", qty: "2 pzas", kcal: 120, proteinG: 3, maxPortions: 2, dish: "Tortillas de maíz", short: "tortillas" },
              { id: "carbohidratos-papa", label: "Papa cocida", qty: "1 pza", kcal: 150, proteinG: 4, maxPortions: 2, dish: "Papa cocida", short: "papa" },
              { id: "carbohidratos-pan", label: "Pan integral", qty: "2 reb", kcal: 160, proteinG: 6, maxPortions: 2, dish: "Pan integral", short: "pan" },
            ],
          },
          {
            name: "Verduras",
            blurb:
              "Llenan el plato sin muchas calorías: come las que quieras.",
            options: [
              { id: "verduras-ensalada", label: "Ensalada verde", qty: "1 taza", kcal: 25, proteinG: 1, maxPortions: 3, dish: "Ensalada verde", short: "ensalada" },
              { id: "verduras-cocidas", label: "Verduras cocidas", qty: "1 taza", kcal: 40, proteinG: 2, maxPortions: 3, dish: "Verduras cocidas", short: "verduras" },
              { id: "verduras-nopales", label: "Nopales", qty: "1 taza", kcal: 35, proteinG: 2, maxPortions: 3, dish: "Nopales", short: "nopales" },
              { id: "verduras-sopa", label: "Sopa de verduras", qty: "1 taza", kcal: 60, proteinG: 2, maxPortions: 3, dish: "Sopa de verduras", short: "sopa de verduras" },
            ],
          },
          {
            name: "Frutas",
            blurb:
              "El postre natural: 1 o 2 piezas al día, mejor entera que en jugo.",
            options: [
              { id: "frutas-manzana", label: "Manzana o pera", qty: "1 pza", kcal: 80, proteinG: 1, maxPortions: 2, dish: "Manzana", short: "manzana" },
              { id: "frutas-platano", label: "Plátano", qty: "1 pza", kcal: 105, proteinG: 1, maxPortions: 2, dish: "Plátano", short: "plátano" },
              { id: "frutas-papaya", label: "Papaya o melón", qty: "1 taza", kcal: 60, proteinG: 1, maxPortions: 2, dish: "Papaya", short: "papaya" },
              { id: "frutas-naranja", label: "Naranja o mandarinas", qty: "1 pza", kcal: 90, proteinG: 2, maxPortions: 2, dish: "Naranja", short: "naranja" },
            ],
          },
          {
            name: "Grasas buenas",
            blurb:
              "Un poco en cada comida: dan sabor y te mantienen satisfecho.",
            options: [
              { id: "grasas-aceite", label: "Aceite de oliva", qty: "1 cda", kcal: 120, proteinG: 0, maxPortions: 2, dish: "Aceite de oliva", short: "aceite de oliva" },
              { id: "grasas-aguacate", label: "Aguacate", qty: "¼ pza", kcal: 60, proteinG: 1, maxPortions: 2, dish: "Aguacate", short: "aguacate" },
              { id: "grasas-nueces", label: "Nueces o almendras", qty: "30 g", kcal: 170, proteinG: 5, maxPortions: 2, dish: "Nueces", short: "nueces" },
              { id: "grasas-crema", label: "Crema de cacahuate", qty: "1 cda", kcal: 95, proteinG: 4, maxPortions: 2, dish: "Crema de cacahuate", short: "crema de cacahuate" },
            ],
          },
          {
            name: "Lácteos",
            blurb: "Aportan proteína y calcio. Elige uno al día.",
            options: [
              { id: "lacteos-leche", label: "Leche", qty: "1 vaso", kcal: 100, proteinG: 8, maxPortions: 2, dish: "Leche", short: "leche" },
              { id: "lacteos-yogur", label: "Yogur natural", qty: "1 taza", kcal: 100, proteinG: 10, maxPortions: 2, dish: "Yogur natural", short: "yogur" },
              { id: "lacteos-panela", label: "Queso panela", qty: "30 g", kcal: 80, proteinG: 7, maxPortions: 2, dish: "Queso panela", short: "queso panela" },
              { id: "lacteos-cottage", label: "Queso cottage", qty: "½ taza", kcal: 90, proteinG: 12, maxPortions: 2, dish: "Queso cottage", short: "queso cottage" },
            ],
          },
        ];

  return defs.map((d) => {
    let options: PlateBuilderOption[] = d.options
      .filter((o) => isSafe(`${o.label} ${o.qty}`, blocked))
      .map((o) => ({ ...o, group: d.name }));
    if (options.length === 0 && GROUP_FALLBACKS[d.name]) {
      // Respaldo de Lácteos con alergia a la lactosa: bebida de soya.
      options = [
        { id: "lacteos-respaldo-soya", group: d.name, label: "Bebida de soya", qty: "1 vaso", kcal: 90, proteinG: 7, maxPortions: 2, dish: "Bebida de soya", short: "soya" },
        { id: "lacteos-respaldo-yogur", group: d.name, label: "Yogur de soya", qty: "1 taza", kcal: 100, proteinG: 6, maxPortions: 2, dish: "Yogur de soya", short: "yogur de soya" },
      ].filter((o) => isSafe(`${o.label} ${o.qty}`, blocked));
    }
    if (options.length === 0) {
      // Grupo sin opciones que sí pueda comer: línea informativa, no
      // seleccionable (0 porciones).
      options = [
        {
          id: `${d.name}-vacio`,
          group: d.name,
          label: GROUP_EMPTY_LINE,
          qty: "",
          kcal: 0,
          proteinG: 0,
          maxPortions: 0,
          dish: GROUP_EMPTY_LINE,
          short: "",
        },
      ];
    }
    if (d.name === "Proteínas" && profile.budget === "economico") {
      options = cheapFirstPlate(options);
    }
    return { name: d.name, blurb: d.blurb, options };
  });
}

const BMI_NOTES: Record<Metrics["bmiCategory"], string> = {
  bajo_peso:
    "Tu IMC está en bajo peso: el plan suma un superávit moderado sobre tu gasto diario y reparte la comida en 5 tiempos para que sea más fácil comer lo suficiente. Prioriza alimentos con energía y proteína en cada comida (huevo, leche, queso, aguacate, crema de cacahuate) y no te saltes las colaciones.",
  normal:
    "Tu IMC está en el rango normal: el plan mantiene tus calorías cerca de tu gasto diario y cuida la proteína para conservar o ganar músculo según tu objetivo, sin subir grasa de más.",
  sobrepeso:
    "Tu IMC está en sobrepeso: el plan usa un déficit moderado (unas 400 kcal menos que tu gasto) con proteína alta para cuidar el músculo mientras bajas grasa. Las verduras y la fibra de cada comida ayudan a sentirte satisfecho con menos calorías.",
  obesidad:
    "Tu IMC está en obesidad: el plan usa un déficit moderado con proteína alta y comidas con mucha verdura y fibra para saciar. Bajar de forma gradual y constante funciona mejor que las dietas extremas; si tienes presión alta, diabetes u otra condición, lleva este plan con un médico o nutriólogo.",
};

export function buildDiet(profile: LocalProfile, metrics: Metrics): DietPlan {
  const calories = metrics.targetCalories;
  const proteinG = metrics.proteinG;
  // La meta diaria de proteína para armar el menú se topa en 200 g:
  // por encima no hay beneficio añadido y con porciones normales no
  // se alcanza. La evaluación sigue mostrando su meta (p. ej. 248 g
  // para 124 kg), pero el menú se arma con la meta topada.
  const menuProteinG = Math.min(proteinG, 200);
  const fatPct = profile.goal === "bajar_grasa" ? 0.25 : 0.3;
  const fatG = Math.round((calories * fatPct) / 9);
  // Agua: ~35 ml por kilo de peso al día.
  const waterLiters = Math.round(profile.weightKg * 0.035 * 10) / 10;

  const mealCount = profile.mealsPerDay ?? 5;
  const split = MEAL_SPLITS[mealCount] ?? MEAL_SPLITS[5];
  const blocked = blockedKeywords(profile);
  // El reajuste del nutriólogo por paciente: ya viene aplicado al
  // menú (filtros, porciones y reescrituras) y se devuelve en el plan
  // para que la tarjeta "Tu ajuste" lo muestre. Con las métricas, el
  // reajuste suma también los hábitos según su estado general.
  const adjustment = buildNutritionistAdjustment(profile, metrics);

  const buildMeal = (
    m: { name: string; pct: number },
    mealProteinTarget: number,
  ): DietMeal => {
    const mealKcal = Math.round((calories * m.pct) / 100);
    let options = mealOptions(m.name, mealKcal, mealProteinTarget, profile).filter(
      (o) => isSafe(o, blocked),
    );
    if (options.length === 0) {
      options = SAFE_FALLBACK_OPTIONS.filter((o) => isSafe(o, blocked));
    }
    if (options.length === 0) {
      options = [GENERIC_PLATE];
    }
    // Reescrituras del reajuste: arroz a ½ taza con más verduras con
    // diabetes, huevos por 1 huevo con 2 claras con colesterol alto.
    options = applyAdjustmentSwaps(options, adjustment.swaps);
    if (profile.budget === "economico") {
      options = cheapFirst(options);
    }
    // Plan de Fernanda: el encabezado de la comida dice la proteína
    // que sus opciones realmente aportan (promedio de las opciones),
    // no la parte de la meta que le tocaría: con los topes por
    // alimento, una persona pesada no llega a la parte completa y el
    // encabezado no debe mentir. Si las opciones son genéricas (sin
    // proteína de Fernanda), se queda la parte de la meta.
    let mealProteinOut = mealProteinTarget;
    if (isFernandaPlan(profile)) {
      const actual = Math.round(
        options.reduce((s, o) => s + estimateFernandaOptionProtein(o), 0) /
          options.length,
      );
      if (actual > 0) mealProteinOut = actual;
    }
    return {
      name: m.name,
      pct: m.pct,
      calories: mealKcal,
      proteinG: mealProteinOut,
      options,
    };
  };

  let meals: DietMeal[] = split.map((m) =>
    buildMeal(m, Math.round((menuProteinG * m.pct) / 100)),
  );

  // Plan de Fernanda: si el menú se quedó corto de la meta topada, el
  // faltante se reparte entre las comidas que aún tienen margen dentro
  // de sus topes (p. ej. la comida con más carne, o la cena con la
  // tilapia a 150 g), en proporción a ese margen. El desayuno ya está
  // en su tope y no puede dar más. Si ni con todo el margen se llega,
  // se queda lo que dé: el resumen dice el número real.
  if (isFernandaPlan(profile)) {
    const total = meals.reduce((s, x) => s + x.proteinG, 0);
    const shortfall = menuProteinG - total;
    if (shortfall > 0) {
      const headroom = split.map((m, i) =>
        Math.max(0, fernandaMealProteinMax(m.name, blocked) - meals[i].proteinG),
      );
      const totalHeadroom = headroom.reduce((a, b) => a + b, 0);
      if (totalHeadroom > 0) {
        meals = split.map((m, i) => {
          if (headroom[i] <= 0) return meals[i];
          const alloc = Math.min(
            headroom[i],
            (shortfall * headroom[i]) / totalHeadroom,
          );
          if (alloc < 1) return meals[i];
          return buildMeal(m, meals[i].proteinG + alloc);
        });
      }
    }
  }

  // El resumen del plan dice la proteína REAL que el menú reparte (la
  // suma de los encabezados), no la meta de la evaluación; y los
  // carbohidratos son el resto de las calorías con esa proteína real,
  // para que los macros del resumen sumen las calorías del día.
  const realProteinG = meals.reduce((s, x) => s + x.proteinG, 0);
  const carbsG = Math.max(
    0,
    Math.round((calories - realProteinG * 4 - fatG * 9) / 4),
  );

  const conditionNotes = buildConditionNotes(profile);

  // La nota de IMC habla del plan: con sobrepeso u obesidad menciona
  // un déficit de 400 kcal, que solo es verdad con el objetivo de
  // bajar de peso. Con los demás objetivos, el plan mantiene las
  // calorías cerca del gasto diario (o un superávit pequeño), así que
  // la nota dice eso.
  let bmiNote = BMI_NOTES[metrics.bmiCategory].replace(
    "5 tiempos",
    `${mealCount} tiempos`,
  );
  if (profile.goal !== "bajar_grasa") {
    bmiNote = bmiNote
      .replace(
        "el plan usa un déficit moderado (unas 400 kcal menos que tu gasto) con proteína alta para cuidar el músculo mientras bajas grasa",
        "el plan mantiene tus calorías cerca de tu gasto diario, con proteína suficiente para cuidar el músculo",
      )
      .replace(
        "Las verduras y la fibra de cada comida ayudan a sentirte satisfecho con menos calorías.",
        "Las verduras y la fibra de cada comida ayudan a sentirte satisfecho con tu plan.",
      )
      .replace(
        "el plan usa un déficit moderado con proteína alta y comidas con mucha verdura y fibra para saciar",
        "el plan mantiene tus calorías cerca de tu gasto diario, con proteína suficiente y comidas con mucha verdura y fibra para saciar",
      );
  }

  // Plan de Fernanda: con sobrepeso u obesidad la nota ya no habla de
  // un déficit de 400 kcal, porque el plan se centra en unas 1600 kcal
  // en mujeres y 1900 kcal en hombres, ajustadas a cada paciente.
  if (isFernandaPlan(profile)) {
    const refKcal = profile.sex === "femenino" ? 1600 : 1900;
    bmiNote = bmiNote
      .replace(
        "el plan usa un déficit moderado (unas 400 kcal menos que tu gasto) con proteína alta para cuidar el músculo mientras bajas grasa",
        `tu plan se centra en unas ${refKcal} kcal al día, ajustadas a tu gasto, con proteína alta para cuidar el músculo mientras bajas grasa`,
      )
      .replace(
        "el plan usa un déficit moderado con proteína alta y comidas con mucha verdura y fibra para saciar",
        `tu plan se centra en unas ${refKcal} kcal al día, ajustadas a tu gasto, con proteína suficiente y comidas con mucha verdura y fibra para saciar`,
      );
  }
  // Arma tu plato: la porción de proteína es la de la comida principal
  // (la del menú), para que los grupos valgan lo mismo que el menú.
  const mainMeal =
    meals.find((m) => m.name === "Comida") ?? meals[0];
  const foodGroups = foodGroupOptions(
    profile,
    mainMeal ? mainMeal.proteinG : Math.round(proteinG / 3),
  );

  const tips: string[] = [
    ...(isFernandaPlan(profile)
      ? [
          `Tu plan se centra en unas ${profile.sex === "femenino" ? 1600 : 1900} kcal al día, ajustadas a tu gasto, con la proteína primero, luego los carbohidratos y después las grasas. La proteína del menú está ajustada a tu meta diaria.`,
        ]
      : []),
    `Reparte la proteína del día entre las ${mealCount} comidas: así se aprovecha mejor para mantener y crear músculo.`,
    "En comida y cena, llena la mitad del plato con verduras, un cuarto con proteína y un cuarto con cereales o leguminosas (el método del plato).",
    profile.goal === "bajar_grasa" || profile.goal === "diabetes"
      ? "Evita las calorías líquidas: refresco, jugos y aguas azucaradas suman sin saciar. Agua simple es la base."
      : "Si te cuesta llegar a tus calorías, agrega una colación más o suma aguacate, aceite de oliva o frutos secos a las comidas.",
    getDietCycle(profile) === "mensual"
      ? "Pésate una vez al mes, el mismo día y a la misma hora, y cuando te toque en Mi dieta actualiza tu dieta: se recalcula con tus datos nuevos."
      : "Pésate una vez por semana, el mismo día y a la misma hora, y actualiza tu evaluación: la dieta se recalcula sola con tus datos nuevos.",
    "Cocina con poca grasa añadida (a la plancha, al horno, cocido) y mide el aceite: una cucharada tiene unas 120 kcal.",
    ...(profile.budget === "economico"
      ? [
          "Presupuesto económico: compra huevos, pollo, frijoles, lentejas y atún; elige frutas y verduras de temporada y compra a granel.",
        ]
      : []),
    ...conditionNotes,
  ];

  return {
    calories,
    proteinG: realProteinG,
    fatG,
    carbsG,
    waterLiters,
    bmiNote,
    meals,
    tips,
    conditionNotes,
    adjustment,
    foodGroups,
    plateRule: PLATE_RULE,
    plateExtra: PLATE_EXTRA,
  };
}

/* ------------------------- "Quiero comer…" ------------------------- */
// Desglose de un platillo por ingredientes: la persona escribe lo que
// se le antoja (por ejemplo "alambre") y la app le dice qué lleva, con
// la cantidad de cada ingrediente ajustada a sus datos (su IMC, su
// meta de kcal y proteína de esa comida, según buildDiet) y las kcal
// y proteínas exactas de cada uno. El platillo se puede guardar como
// su comida, igual que en "Arma tu plato" (misma tabla custom_plates).
//
// Catálogo extenso de platillos conocidos (mexicanos y de otros
// países: italiana, japonesa, china, tailandesa, india,
// estadounidense, mediterránea, española, francesa, coreana,
// vietnamita, latinoamericana, de Medio Oriente, alemana y
// británica), cada uno con su receta estándar en medidas caseras.
// Los 25 mexicanos de siempre viven arriba (BASE_DISHES); el resto
// se genera con scripts/gen-dishes.py en diet-dishes-*.ts.
// Valores habituales por porción casera
// (no vienen de diet.ts): res magra ~210 kcal y 29 g de proteína por
// 100 g; pollo cocido ~165 kcal y 31 g; pescado ~130 kcal y 26 g;
// salmón ~210 kcal y 25 g; huevo ~70 kcal y 6 g por pieza; atún en
// agua ~125 kcal y 22 g por lata; queso Oaxaca ~300 kcal y 23 g por
// 100 g; queso panela ~265 kcal y 23 g; queso fresco ~270 kcal y 20 g;
// frijoles de la olla ~110 kcal y 7 g por 1/2 taza; lentejas ~230 kcal
// y 18 g por taza; arroz cocido ~200 kcal por taza; tortilla de maíz
// ~60 kcal por pieza; tostada horneada ~70 kcal; papa cocida ~150 kcal
// por pieza; aceite de oliva ~120 kcal por cucharada. Todo aproximado,
// como el resto del menú: el plan es educativo, no clínico.

export type DishUnit = "g" | "pza" | "taza" | "cda" | "cdita" | "reb" | "lata";
export type DishRole =
  | "proteina"
  | "carbohidrato"
  | "verdura"
  | "grasa"
  | "extra";

export interface DishIngredient {
  label: string;
  // Cantidad base de la receta estándar, en su unidad.
  amount: number;
  unit: DishUnit;
  // Kcal y proteína de la cantidad base.
  kcal: number;
  proteinG: number;
  // Grupo de "Arma tu plato" al que pertenece (para el filtro y el guardado).
  group: string;
  // Qué papel juega al ajustar a la persona: la proteína y el
  // carbohidrato principal se escalan a su meta; lo demás queda fijo.
  role: DishRole;
  // Nombre corto para el nombre del platillo y el guardado.
  dish: string;
  short: string;
  // Tope por alimento en su misma unidad (si no se pone, manda el
  // tope general de proteína en gramos).
  maxAmount?: number;
}

export interface DishYoutube {
  // Video de YouTube que prepara este platillo exacto: se reproduce
  // desde YouTube, con internet, sin descargar nada.
  id: string;
  title: string;
  credit: string;
}

export interface DishRecipe {
  id: string;
  name: string;
  // Palabras para encontrarlo al buscar ("alambre", "alambre de res").
  keywords: string[];
  blurb: string;
  // Cocina del platillo ("mx", "it", "jp"…) y países donde es típico
  // ("MX", "IT"…): así los mexicanos destacan primero y, si la persona
  // es de otro país, destacan también los de su país.
  cuisine: string;
  countries: string[];
  ingredients: DishIngredient[];
  // Video real con licencia libre guardado en la app (ruta en
  // client/public/cocina): se ve sin internet, como los videos de
  // ejercicio. Son 35 en total: 10 del catálogo base y 25 mexicanos
  // (diet-dishes-mx.ts). Los demás platillos van con YouTube.
  video?: string;
  videoCredit?: string;
  // Video de YouTube (ver DISH_YOUTUBE en dishVideos.ts): los demás
  // platillos. Necesita internet.
  youtube?: DishYoutube;
}

// Tope de proteína por alimento en una comida, en gramos: el mismo
// tope que usa la dieta (pollo/res/tilapia 150 g en el plan de
// Fernanda; 200 g en el plan general). Nunca se multiplica un solo
// alimento más allá de su tope.
const DISH_PROTEIN_GRAM_CAP = 200;
const DISH_PROTEIN_GRAM_CAP_FERNANDA = 150;

// Los 26 platillos mexicanos que ya había (son cocina mexicana: mx/MX).
const BASE_DISHES: Omit<DishRecipe, "cuisine" | "countries">[] = [
  {
    id: "alambre",
    name: "Alambre de res",
    keywords: ["alambre", "alambre de res", "carne con queso"],
    blurb: "Carne asada con queso, pimiento y cebolla, con tortillas.",
    video: "/cocina/alambre.mp4",
    videoCredit: "Pexels (licencia libre)",
    ingredients: [
      { label: "Carne de res a la plancha", amount: 120, unit: "g", kcal: 250, proteinG: 35, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res", maxAmount: 200 },
      { label: "Queso Oaxaca", amount: 30, unit: "g", kcal: 90, proteinG: 7, group: "Lácteos", role: "extra", dish: "Queso Oaxaca", short: "queso Oaxaca" },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Pimiento", short: "pimiento" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 10, proteinG: 0.3, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Aceite de oliva", amount: 1, unit: "cdita", kcal: 40, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Aceite de oliva", short: "aceite de oliva" },
    ],
  },
  {
    id: "tacos-pollo",
    name: "Tacos de pollo",
    keywords: ["tacos", "tacos de pollo", "pollo"],
    blurb: "Pollo a la plancha en tortillas, con cebolla, cilantro y salsa.",
    ingredients: [
      { label: "Pechuga de pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo", maxAmount: 200 },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Cebolla y cilantro", amount: 0.25, unit: "taza", kcal: 10, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Cebolla y cilantro", short: "cebolla" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" },
    ],
  },
  {
    id: "enchiladas-verdes",
    name: "Enchiladas verdes",
    keywords: ["enchiladas", "enchiladas verdes", "pollo"],
    blurb: "Tortillas bañadas en salsa verde, rellenas de pollo.",
    ingredients: [
      { label: "Pollo deshebrado", amount: 80, unit: "g", kcal: 130, proteinG: 25, group: "Proteínas", role: "proteina", dish: "Pollo deshebrado", short: "pollo", maxAmount: 200 },
      { label: "Tortillas de maíz", amount: 3, unit: "pza", kcal: 180, proteinG: 4.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Salsa verde", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa verde", short: "salsa verde" },
      { label: "Queso fresco", amount: 30, unit: "g", kcal: 80, proteinG: 6, group: "Lácteos", role: "extra", dish: "Queso fresco", short: "queso fresco" },
      { label: "Crema", amount: 1, unit: "cda", kcal: 50, proteinG: 0.5, group: "Lácteos", role: "extra", dish: "Crema", short: "crema" },
    ],
  },
  {
    id: "chilaquiles-pollo",
    name: "Chilaquiles verdes con pollo",
    keywords: ["chilaquiles", "chilaquiles verdes", "pollo"],
    blurb: "Totopos en salsa verde con pollo, queso y crema.",
    ingredients: [
      { label: "Totopos horneados", amount: 1, unit: "taza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Totopos horneados", short: "totopos" },
      { label: "Pollo deshebrado", amount: 80, unit: "g", kcal: 130, proteinG: 25, group: "Proteínas", role: "proteina", dish: "Pollo deshebrado", short: "pollo", maxAmount: 200 },
      { label: "Salsa verde", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa verde", short: "salsa verde" },
      { label: "Queso fresco", amount: 20, unit: "g", kcal: 55, proteinG: 4, group: "Lácteos", role: "extra", dish: "Queso fresco", short: "queso fresco" },
      { label: "Crema", amount: 1, unit: "cda", kcal: 50, proteinG: 0.5, group: "Lácteos", role: "extra", dish: "Crema", short: "crema" },
    ],
  },
  {
    id: "caldo-pollo",
    name: "Caldo de pollo con verduras",
    keywords: ["caldo", "caldo de pollo", "sopa", "pollo"],
    blurb: "Pollo cocido con arroz y verduras en caldo.",
    video: "/cocina/caldo-pollo.mp4",
    videoCredit: "Pexels (licencia libre)",
    ingredients: [
      { label: "Pechuga de pollo cocida", amount: 100, unit: "g", kcal: 165, proteinG: 31, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo", maxAmount: 200 },
      { label: "Arroz cocido", amount: 0.25, unit: "taza", kcal: 50, proteinG: 1, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Zanahoria y calabaza", amount: 1, unit: "taza", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" },
    ],
  },
  {
    id: "ensalada-pollo",
    name: "Ensalada de pollo",
    keywords: ["ensalada", "ensalada de pollo", "pollo"],
    blurb: "Pollo a la plancha sobre lechuga y jitomate, con aguacate.",
    ingredients: [
      { label: "Pechuga de pollo a la plancha", amount: 120, unit: "g", kcal: 200, proteinG: 37, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo", maxAmount: 200 },
      { label: "Lechuga y jitomate", amount: 2, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Aceite de oliva", amount: 1, unit: "cdita", kcal: 40, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Aceite de oliva", short: "aceite de oliva" },
    ],
  },
  {
    id: "pescado-arroz",
    name: "Pescado a la plancha con arroz",
    keywords: ["pescado", "pescado a la plancha", "arroz"],
    blurb: "Pescado a la plancha con arroz y ensalada.",
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 155, proteinG: 31, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado", maxAmount: 200 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" },
    ],
  },
  {
    id: "huevos-mexicana",
    name: "Huevos a la mexicana",
    keywords: ["huevos", "huevos a la mexicana", "huevo"],
    blurb: "Huevos revueltos con jitomate, cebolla y chile, con frijoles.",
    video: "/cocina/huevos-mexicana.mp4",
    videoCredit: "Pexels (licencia libre)",
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Jitomate, cebolla y chile", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" },
      { label: "Frijoles de la olla", amount: 0.5, unit: "taza", kcal: 110, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
    ],
  },
  {
    id: "omelette-champinones",
    name: "Omelette de champiñones y queso",
    keywords: ["omelette", "omelette de champiñones", "huevo", "queso"],
    blurb: "Huevos con champiñones, queso panela y espinaca.",
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Champiñones", amount: 0.5, unit: "taza", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Champiñones", short: "champiñones" },
      { label: "Queso panela", amount: 30, unit: "g", kcal: 80, proteinG: 7, group: "Lácteos", role: "extra", dish: "Queso panela", short: "queso panela" },
      { label: "Espinaca", amount: 1, unit: "taza", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
    ],
  },
  {
    id: "tinga-pollo",
    name: "Tinga de pollo",
    keywords: ["tinga", "tinga de pollo", "pollo", "tostadas"],
    blurb: "Pollo deshebrado en jitomate, sobre tostadas con frijoles.",
    ingredients: [
      { label: "Pollo deshebrado", amount: 100, unit: "g", kcal: 165, proteinG: 31, group: "Proteínas", role: "proteina", dish: "Pollo deshebrado", short: "pollo", maxAmount: 200 },
      { label: "Jitomate y cebolla", amount: 1, unit: "taza", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" },
      { label: "Tostadas horneadas", amount: 2, unit: "pza", kcal: 140, proteinG: 2, group: "Carbohidratos", role: "carbohidrato", dish: "Tostadas horneadas", short: "tostadas" },
      { label: "Frijoles de la olla", amount: 0.25, unit: "taza", kcal: 55, proteinG: 3.5, group: "Carbohidratos", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles" },
      { label: "Lechuga", amount: 0.5, unit: "taza", kcal: 10, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Lechuga", short: "lechuga" },
    ],
  },
  {
    id: "picadillo",
    name: "Picadillo de res",
    keywords: ["picadillo", "picadillo de res", "res", "carne molida"],
    blurb: "Carne molida guisada con papa y zanahoria, con arroz.",
    video: "/cocina/picadillo.mp4",
    videoCredit: "Pexels (licencia libre)",
    ingredients: [
      { label: "Carne de res molida magra", amount: 120, unit: "g", kcal: 250, proteinG: 35, group: "Proteínas", role: "proteina", dish: "Res guisada", short: "res", maxAmount: 200 },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Zanahoria", amount: 0.25, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Tortillas de maíz", amount: 1, unit: "pza", kcal: 60, proteinG: 1.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
    ],
  },
  {
    id: "sopa-lentejas",
    name: "Sopa de lentejas",
    keywords: ["lentejas", "sopa de lentejas", "sopa"],
    blurb: "Lentejas cocidas con zanahoria y jitomate, con pan integral.",
    ingredients: [
      { label: "Lentejas cocidas", amount: 1, unit: "taza", kcal: 230, proteinG: 18, group: "Proteínas", role: "proteina", dish: "Lentejas", short: "lentejas", maxAmount: 1.5 },
      { label: "Zanahoria y cebolla", amount: 0.5, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Zanahoria y cebolla", short: "zanahoria" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Pan integral", amount: 1, unit: "reb", kcal: 80, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" },
    ],
  },
  {
    id: "pechuga-nopales",
    name: "Pechuga con nopales",
    keywords: ["pechuga", "pechuga con nopales", "nopales", "pollo"],
    blurb: "Pollo a la plancha con nopales y queso panela.",
    ingredients: [
      { label: "Pechuga de pollo a la plancha", amount: 120, unit: "g", kcal: 200, proteinG: 37, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo", maxAmount: 200 },
      { label: "Nopales", amount: 1, unit: "taza", kcal: 35, proteinG: 2, group: "Verduras", role: "verdura", dish: "Nopales", short: "nopales" },
      { label: "Queso panela", amount: 30, unit: "g", kcal: 80, proteinG: 7, group: "Lácteos", role: "extra", dish: "Queso panela", short: "queso panela" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
    ],
  },
  {
    id: "atun-verduras",
    name: "Atún con verduras",
    keywords: ["atún", "atun", "atún con verduras", "ensalada de atún"],
    blurb: "Atún en agua con arroz, ensalada y aguacate.",
    video: "/cocina/atun.mp4",
    videoCredit: "Pexels (licencia libre)",
    ingredients: [
      { label: "Atún enlatado en agua", amount: 1, unit: "lata", kcal: 150, proteinG: 26, group: "Proteínas", role: "proteina", dish: "Atún", short: "atún", maxAmount: 1 },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
    ],
  },
  {
    id: "quesadillas-champinones",
    name: "Quesadillas de champiñones",
    keywords: ["quesadillas", "quesadillas de champiñones", "champiñones"],
    blurb: "Tortillas con champiñones y queso Oaxaca, con rajas.",
    video: "/cocina/quesadillas.mp4",
    videoCredit: "Pexels (licencia libre)",
    ingredients: [
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Champiñones", amount: 0.5, unit: "taza", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Champiñones", short: "champiñones" },
      { label: "Queso Oaxaca", amount: 40, unit: "g", kcal: 120, proteinG: 9, group: "Lácteos", role: "proteina", dish: "Queso Oaxaca", short: "queso Oaxaca", maxAmount: 80 },
      { label: "Rajas de chile poblano", amount: 0.25, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Rajas", short: "rajas" },
    ],
  },
  {
    id: "enfrijoladas",
    name: "Enfrijoladas",
    keywords: ["enfrijoladas", "frijoles", "tortillas"],
    blurb: "Tortillas bañadas en frijoles molidos, con queso y crema.",
    ingredients: [
      { label: "Tortillas de maíz", amount: 3, unit: "pza", kcal: 180, proteinG: 4.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Frijoles de la olla molidos", amount: 1, unit: "taza", kcal: 220, proteinG: 14, group: "Proteínas", role: "proteina", dish: "Frijoles molidos", short: "frijoles", maxAmount: 1.5 },
      { label: "Queso fresco", amount: 30, unit: "g", kcal: 80, proteinG: 6, group: "Lácteos", role: "extra", dish: "Queso fresco", short: "queso fresco" },
      { label: "Crema", amount: 1, unit: "cda", kcal: 50, proteinG: 0.5, group: "Lácteos", role: "extra", dish: "Crema", short: "crema" },
    ],
  },
  {
    id: "pollo-salsa-verde",
    name: "Pollo en salsa verde",
    keywords: ["pollo en salsa verde", "pollo", "salsa verde"],
    blurb: "Pollo cocido en salsa verde, con arroz y calabacitas.",
    ingredients: [
      { label: "Pechuga de pollo cocida", amount: 120, unit: "g", kcal: 200, proteinG: 37, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo", maxAmount: 200 },
      { label: "Salsa verde", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa verde", short: "salsa verde" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Calabacitas", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Calabacitas", short: "calabacitas" },
    ],
  },
  {
    id: "calabacitas-queso",
    name: "Calabacitas rellenas de queso",
    keywords: ["calabacitas", "calabacitas rellenas", "queso"],
    blurb: "Calabacitas rellenas de queso panela, con jitomate y arroz.",
    ingredients: [
      { label: "Calabacita", amount: 2, unit: "pza", kcal: 50, proteinG: 2, group: "Verduras", role: "verdura", dish: "Calabacita", short: "calabacita" },
      { label: "Queso panela", amount: 60, unit: "g", kcal: 160, proteinG: 14, group: "Lácteos", role: "proteina", dish: "Queso panela", short: "queso panela", maxAmount: 80 },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
    ],
  },
  {
    id: "tacos-pescado",
    name: "Tacos de pescado",
    keywords: ["tacos de pescado", "pescado", "tacos"],
    blurb: "Pescado a la plancha en tortillas, con repollo y salsa.",
    video: "/cocina/tacos-pescado.mp4",
    videoCredit: "Pexels (licencia libre)",
    ingredients: [
      { label: "Pescado a la plancha", amount: 100, unit: "g", kcal: 130, proteinG: 26, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado", maxAmount: 200 },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Repollo", amount: 0.5, unit: "taza", kcal: 10, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Repollo", short: "repollo" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
    ],
  },
  {
    id: "milanesa-pollo",
    name: "Milanesa de pollo",
    keywords: ["milanesa", "milanesa de pollo", "pollo"],
    blurb: "Pollo empanizado a la plancha, con arroz y ensalada.",
    ingredients: [
      { label: "Pechuga de pollo empanizada", amount: 120, unit: "g", kcal: 260, proteinG: 35, group: "Proteínas", role: "proteina", dish: "Milanesa de pollo", short: "milanesa", maxAmount: 200 },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" },
    ],
  },
  {
    id: "pozole-pollo",
    name: "Pozole de pollo",
    keywords: ["pozole", "pozole de pollo", "pollo"],
    blurb: "Caldo con pollo, maíz pozolero, lechuga y tostadas.",
    ingredients: [
      { label: "Pollo cocido deshebrado", amount: 100, unit: "g", kcal: 165, proteinG: 31, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo", maxAmount: 200 },
      { label: "Maíz pozolero", amount: 1, unit: "taza", kcal: 120, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Maíz pozolero", short: "maíz" },
      { label: "Lechuga y rábano", amount: 1, unit: "taza", kcal: 15, proteinG: 1, group: "Verduras", role: "verdura", dish: "Lechuga y rábano", short: "lechuga" },
      { label: "Tostadas horneadas", amount: 1, unit: "pza", kcal: 70, proteinG: 1, group: "Carbohidratos", role: "carbohidrato", dish: "Tostadas horneadas", short: "tostadas" },
    ],
  },
  {
    id: "ceviche-pescado",
    name: "Ceviche de pescado",
    keywords: ["ceviche", "ceviche de pescado", "pescado"],
    blurb: "Pescado crudo curtido en limón, con jitomate y aguacate.",
    video: "/cocina/ceviche-pescado.mp4",
    videoCredit: "Pexels (licencia libre)",
    ingredients: [
      { label: "Pescado en cubos", amount: 120, unit: "g", kcal: 155, proteinG: 31, group: "Proteínas", role: "proteina", dish: "Pescado", short: "pescado", maxAmount: 200 },
      { label: "Jitomate y cebolla", amount: 1, unit: "taza", kcal: 30, proteinG: 1, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Tostadas horneadas", amount: 2, unit: "pza", kcal: 140, proteinG: 2, group: "Carbohidratos", role: "carbohidrato", dish: "Tostadas horneadas", short: "tostadas" },
    ],
  },
  {
    id: "sopa-tortilla",
    name: "Sopa de tortilla",
    keywords: ["sopa de tortilla", "sopa", "tortilla"],
    blurb: "Caldo de jitomate con totopos, queso panela y crema.",
    video: "/cocina/sopa-tortilla.mp4",
    videoCredit: "Pexels (licencia libre)",
    ingredients: [
      { label: "Totopos horneados", amount: 1, unit: "taza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Totopos horneados", short: "totopos" },
      { label: "Caldo de jitomate", amount: 1, unit: "taza", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Caldo de jitomate", short: "caldo" },
      { label: "Queso panela", amount: 30, unit: "g", kcal: 80, proteinG: 7, group: "Lácteos", role: "proteina", dish: "Queso panela", short: "queso panela", maxAmount: 80 },
      { label: "Crema", amount: 1, unit: "cda", kcal: 50, proteinG: 0.5, group: "Lácteos", role: "extra", dish: "Crema", short: "crema" },
      { label: "Chile pasilla", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Chile pasilla", short: "chile" },
    ],
  },
  {
    id: "nopales-huevo",
    name: "Nopales con huevo",
    keywords: ["nopales", "nopales con huevo", "huevo"],
    blurb: "Huevos revueltos con nopales, jitomate y frijoles.",
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Nopales", amount: 1, unit: "taza", kcal: 35, proteinG: 2, group: "Verduras", role: "verdura", dish: "Nopales", short: "nopales" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" },
      { label: "Frijoles de la olla", amount: 0.5, unit: "taza", kcal: 110, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
    ],
  },
  {
    id: "salmon-plancha",
    name: "Salmón a la plancha",
    keywords: ["salmón", "salmon", "salmón a la plancha", "pescado"],
    blurb: "Salmón a la plancha con papa y brócoli.",
    ingredients: [
      { label: "Salmón a la plancha", amount: 120, unit: "g", kcal: 250, proteinG: 30, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón", maxAmount: 200 },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Brócoli", amount: 1, unit: "taza", kcal: 30, proteinG: 3, group: "Verduras", role: "verdura", dish: "Brócoli", short: "brócoli" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
    ],
  },
  {
    id: "carne-asada",
    name: "Carne asada",
    keywords: ["carne asada", "carne", "res asada", "res"],
    blurb: "Carne de res asada a la plancha, con frijoles, tortillas y guacamole.",
    video: "/cocina/carne-asada.mp4",
    videoCredit: "Pexels (licencia libre)",
    ingredients: [
      { label: "Carne de res a la plancha", amount: 120, unit: "g", kcal: 250, proteinG: 35, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res", maxAmount: 200 },
      { label: "Frijoles de la olla", amount: 0.5, unit: "taza", kcal: 110, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Cebolla asada", amount: 0.25, unit: "taza", kcal: 10, proteinG: 0.3, group: "Verduras", role: "verdura", dish: "Cebolla asada", short: "cebolla" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" },
      { label: "Guacamole", amount: 2, unit: "cda", kcal: 45, proteinG: 0.5, group: "Grasas buenas", role: "grasa", dish: "Guacamole", short: "guacamole" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" },
    ],
  },
];

// El catálogo completo: los 26 base (mexicanos) más los generados por
// cocina — más de 1000 platillos conocidos, mexicanos y de otros
// países. El orden en el que se juntan no manda: searchDishes ordena
// por país (mexicanos primero, luego los del país de la persona).
// A cada platillo se le pega su video de YouTube si lo tiene en
// DISH_YOUTUBE; el video real descargado (campo `video`) ya viene en
// la receta y manda sobre YouTube.
const DISH_CATALOG: DishRecipe[] = [
  ...BASE_DISHES.map((d) => ({ ...d, cuisine: "mx", countries: ["MX"] })),
  ...DISHES_MX,
  ...DISHES_IT,
  ...DISHES_JP,
  ...DISHES_CN,
  ...DISHES_TH,
  ...DISHES_IN,
  ...DISHES_US,
  ...DISHES_MED,
  ...DISHES_ES,
  ...DISHES_FR,
  ...DISHES_KR,
  ...DISHES_VN,
  ...DISHES_LAT,
  ...DISHES_ME,
  ...DISHES_DE,
  ...DISHES_GB,
].map((d) =>
  !d.video && !d.youtube && DISH_YOUTUBE[d.id]
    ? { ...d, youtube: DISH_YOUTUBE[d.id] }
    : d,
);

// ¿Cuántos platillos llevan video sin internet (descargado en la app),
// cuántos llevan video de YouTube (con internet) y cuántos todavía no
// tienen video (el chef virtual cubre su preparación)?
export function dishVideoCounts(): {
  offline: number;
  youtube: number;
  none: number;
} {
  let offline = 0;
  let youtube = 0;
  for (const d of DISH_CATALOG) {
    if (d.video) offline++;
    else if (d.youtube) youtube++;
  }
  return { offline, youtube, none: DISH_CATALOG.length - offline - youtube };
}

// ¿Cuántos platillos lleva el catálogo?
export function dishCatalogCount(): number {
  return DISH_CATALOG.length;
}

// Buscar un platillo por lo que escribe la persona: ignora mayúsculas
// y acentos ("ALAMBRE", "alambre" y "álambre" son lo mismo). Sin texto
// muestra todos los que sí puede comer. Un platillo no se ofrece si su
// proteína principal está bloqueada por alergias, gustos o condición.
// El orden es: mexicanos primero, luego los del país de la persona
// (countryCode, el país que eligió en la app; "MX" si no eligió), y
// después los demás. El orden dentro de cada grupo es el del catálogo.
export function searchDishes(
  query: string,
  profile: LocalProfile,
  countryCode = "MX",
): DishRecipe[] {
  const blocked = blockedKeywords(profile);
  const q = norm(query.trim());
  const words = q.split(/\s+/).filter((w) => w.length >= 3);
  const found = DISH_CATALOG.filter((d) => {
    const protein = d.ingredients.find((i) => i.role === "proteina");
    if (protein && !isSafe(protein.label, blocked)) return false;
    if (!q) return true;
    const hay = `${norm(d.name)} ${d.keywords.map((k) => norm(k)).join(" ")}`;
    if (hay.includes(q)) return true;
    return words.length > 0 && words.every((w) => hay.includes(w));
  });
  const rank = (d: DishRecipe): number => {
    if (d.cuisine === "mx") return 0;
    if (countryCode !== "MX" && d.countries.includes(countryCode)) return 1;
    return 2;
  };
  return [...found].sort((a, b) => rank(a) - rank(b));
}

// Etiqueta que marca los platillos destacados en "Quiero comer…":
// "De México" para los mexicanos, "De tu país" para los del país de
// la persona. Sin etiqueta en los demás.
export function dishOriginBadge(
  dish: DishRecipe,
  countryCode: string,
): string | null {
  if (dish.cuisine === "mx") return "De México";
  if (countryCode && countryCode !== "MX" && dish.countries.includes(countryCode))
    return "De tu país";
  return null;
}

// Paso de redondeo por unidad, para que las cantidades queden en
// medidas caseras: gramos de 10 en 10, tazas en cuartos, piezas y
// cucharadas en medios (rebanadas y latas enteras o en medios).
function roundDishAmount(amount: number, unit: DishUnit): number {
  const step =
    unit === "g" ? 10 : unit === "taza" ? 0.25 : unit === "reb" ? 1 : 0.5;
  return Math.max(step, Math.round(amount / step) * step);
}

// Escribe una cantidad con su unidad, en fracciones caseras: "180 g",
// "2 pzas", "1 ½ tazas", "¼ de aguacate" no aplica aquí: las unidades
// se escriben tal cual ("0.25 pza" sale como "¼ pza").
export function formatDishQty(amount: number, unit: DishUnit): string {
  const whole = Math.floor(amount);
  const frac = Math.round((amount - whole) * 100) / 100;
  const fracText =
    frac === 0.25 ? "¼" : frac === 0.5 ? "½" : frac === 0.75 ? "¾" : "";
  const plural =
    unit === "pza"
      ? amount <= 1
        ? "pza"
        : "pzas"
      : unit === "taza"
        ? amount <= 1
          ? "taza"
          : "tazas"
        : unit === "cda"
          ? amount <= 1
            ? "cda"
            : "cdas"
          : unit === "cdita"
            ? amount <= 1
              ? "cdita"
              : "cditas"
            : unit === "lata"
              ? amount <= 1
                ? "lata"
                : "latas"
              : unit;
  if (whole === 0 && fracText) return `${fracText} ${plural}`;
  if (fracText) return `${whole} ${fracText} ${plural}`;
  return `${whole} ${plural}`;
}

export interface ScaledDish {
  dish: DishRecipe;
  // Ingredientes ya ajustados a la persona, listos para guardar.
  items: PlateItem[];
  // Ingredientes de la receta que no lleva por alergias o condición.
  removed: string[];
  // Sin proteína principal que sí pueda comer: el platillo no se arma.
  noProtein: boolean;
  totals: { calories: number; proteinG: number };
}

// Ajusta un platillo a la persona: su meta de kcal y proteína de esa
// comida (según su IMC y su objetivo, de buildDiet). La proteína
// principal se escala hasta acercarse a la meta de proteína (sin
// pasar su tope por alimento) y el carbohidrato principal rellena
// hasta acercarse a las kcal de la comida; verduras, grasas y extras
// quedan en su porción estándar. Si algún ingrediente está bloqueado
// por alergias o condición, se quita y se avisa cuáles fueron.
export function scaleDish(
  dish: DishRecipe,
  targetKcal: number,
  targetProteinG: number,
  profile: LocalProfile,
): ScaledDish {
  const blocked = blockedKeywords(profile);
  const kept: DishIngredient[] = [];
  const removed: string[] = [];
  for (const ing of dish.ingredients) {
    if (isSafe(ing.label, blocked)) kept.push(ing);
    else removed.push(ing.label);
  }
  const hasProtein = kept.some((i) => i.role === "proteina");
  if (!hasProtein) {
    return {
      dish,
      items: [],
      removed,
      noProtein: true,
      totals: { calories: 0, proteinG: 0 },
    };
  }
  const fernanda = isFernandaPlan(profile);
  const proteinCapG = fernanda
    ? DISH_PROTEIN_GRAM_CAP_FERNANDA
    : DISH_PROTEIN_GRAM_CAP;
  // La proteína se escala sobre la proteína TOTAL de la receta (la
  // principal más lo que aportan los demás ingredientes), para que el
  // total quede cerca de la meta y no solo la proteína principal.
  const baseProteinTotal = kept.reduce((s, i) => s + i.proteinG, 0);
  const proteinFactor = Math.min(
    2.5,
    Math.max(0.5, targetProteinG / Math.max(baseProteinTotal, 1)),
  );

  const scaled = kept.map((ing) => {
    let amount = ing.amount;
    if (ing.role === "proteina") {
      amount = ing.amount * proteinFactor;
      const cap = ing.maxAmount ?? (ing.unit === "g" ? proteinCapG : Infinity);
      // En el plan de Fernanda, la carne y el pescado no pasan de 150 g.
      const gramCap =
        ing.unit === "g" && ing.role === "proteina" ? proteinCapG : cap;
      amount = Math.min(amount, Math.min(cap, gramCap));
      amount = roundDishAmount(amount, ing.unit);
    }
    return { ing, amount };
  });

  // El carbohidrato principal rellena hasta acercarse a las kcal de la
  // comida, sin bajar de la mitad ni pasar del doble de su porción.
  const kcalAfterProtein = scaled.reduce((s, { ing, amount }) => {
    if (ing.role === "carbohidrato") return s + ing.kcal;
    return s + (ing.kcal * amount) / ing.amount;
  }, 0);
  const carbBase = kept
    .filter((i) => i.role === "carbohidrato")
    .reduce((s, i) => s + i.kcal, 0);
  const carbFactor =
    carbBase > 0
      ? Math.min(2, Math.max(0.5, (targetKcal - kcalAfterProtein) / carbBase))
      : 1;
  const final = scaled.map(({ ing, amount }) => {
    if (ing.role === "carbohidrato") {
      amount = roundDishAmount(ing.amount * carbFactor, ing.unit);
    }
    const ratio = amount / ing.amount;
    return {
      ing,
      amount,
      kcal: Math.max(0, Math.round(ing.kcal * ratio)),
      proteinG: Math.round(ing.proteinG * ratio * 10) / 10,
    };
  });

  const items: PlateItem[] = final.map(({ ing, amount, kcal, proteinG }, i) => ({
    optionId: `plato-${dish.id}-${i}`,
    group: ing.group,
    label: ing.label,
    qty: formatDishQty(amount, ing.unit),
    dish: ing.dish,
    short: ing.short,
    kcal,
    proteinG,
    portions: 1,
  }));
  return {
    dish,
    items,
    removed,
    noProtein: false,
    totals: sumPlate(items),
  };
}
