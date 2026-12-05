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
  const tortillas = Math.max(1, Math.round(kcal / 300));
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
  return defs.map((d) => {
    let options = d.options.filter((o) => isSafe(o, blocked));
    if (options.length === 0 && GROUP_FALLBACKS[d.name]) {
      options = GROUP_FALLBACKS[d.name].filter((o) => isSafe(o, blocked));
    }
    if (options.length === 0) {
      options = [GROUP_EMPTY_LINE];
    }
    if (d.name === "Proteínas" && profile.budget === "economico") {
      options = cheapFirst(options);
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
    foodGroups,
    plateRule: PLATE_RULE,
    plateExtra: PLATE_EXTRA,
  };
}
