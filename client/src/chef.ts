// Chef virtual: guía paso a paso para preparar un platillo de
// "Quiero comer…", con los ingredientes y cantidades reales ya
// ajustados a la persona (los del desglose que está viendo).
//
// - La guía con detalle la genera el servidor con el mismo servicio
//   de inferencia del nutriólogo virtual (server/src/services/chef.ts)
//   y se guarda aquí, en el teléfono (localStorage), por platillo y
//   por cantidades: la segunda vez no se vuelve a pedir y se sigue
//   viendo sin internet, porque es texto.
// - Sin internet, o si la inferencia falla o no está conectada, sale
//   la guía básica (genericChefGuide): pasos derivados de los
//   ingredientes reales del platillo, por tipo de cocción. Nunca
//   menciona un ingrediente bloqueado para esa persona, porque solo
//   usa los que el desglose ya dejó pasar.
export interface ChefGuide {
  prepMinutes: number;
  cookMinutes: number;
  tip: string;
  steps: string[];
}

export interface ChefGuideItem {
  label: string;
  qty: string;
  group: string;
}

export type CookMethod =
  | "plancha"
  | "horno"
  | "hervido"
  | "frito"
  | "crudo"
  | "general";

function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

// Tipo de cocción por el nombre del platillo y sus ingredientes: de
// ahí salen los pasos y los tiempos de la guía básica.
export function detectCookMethod(
  dishName: string,
  labels: string[],
): CookMethod {
  // El nombre del platillo manda cuando se sirve frío (ensalada,
  // ceviche): aunque su proteína vaya a la plancha, el platillo no
  // lleva cocción.
  const name = norm(dishName);
  if (name.includes("ensalada") || name.includes("ceviche")) return "crudo";
  const hay = norm([dishName, ...labels].join(" "));
  if (
    hay.includes("plancha") ||
    hay.includes("asado") ||
    hay.includes("asada") ||
    hay.includes("salteado") ||
    hay.includes("salteada")
  )
    return "plancha";
  if (
    hay.includes("horno") ||
    hay.includes("horneado") ||
    hay.includes("horneada") ||
    hay.includes("gratinado") ||
    hay.includes("gratinada")
  )
    return "horno";
  if (
    hay.includes("caldo") ||
    hay.includes("sopa") ||
    hay.includes("hervido") ||
    hay.includes("hervida") ||
    hay.includes("cocido") ||
    hay.includes("cocida") ||
    hay.includes("pozole")
  )
    return "hervido";
  if (
    hay.includes("frito") ||
    hay.includes("frita") ||
    hay.includes("milanesa") ||
    hay.includes("chilaquiles") ||
    hay.includes("totopos")
  )
    return "frito";
  if (
    hay.includes("crudo") ||
    hay.includes("cruda")
  )
    return "crudo";
  return "general";
}

const METHOD_TIMES: Record<CookMethod, { prep: number; cook: number }> = {
  plancha: { prep: 10, cook: 12 },
  horno: { prep: 15, cook: 25 },
  hervido: { prep: 10, cook: 20 },
  frito: { prep: 10, cook: 10 },
  crudo: { prep: 10, cook: 0 },
  general: { prep: 10, cook: 15 },
};

const METHOD_TIPS: Record<CookMethod, string> = {
  plancha:
    "Calienta bien la plancha antes de poner la proteína: así se sella por fuera y queda jugosa.",
  horno:
    "Precalienta el horno antes de meter el platillo, para que se cueza parejo desde el principio.",
  hervido:
    "Prueba el caldo antes de servir y ajusta la sal al final, no al principio.",
  frito:
    "Calienta bien el aceite antes de freír: si está frío, la comida absorbe mucha grasa.",
  crudo:
    "Arma el platillo justo antes de comerlo, para que las verduras no se aguaden.",
  general:
    "Ten todo medido y a la mano antes de empezar: así cocinas sin prisas.",
};

function shortList(items: ChefGuideItem[], group: string): string {
  return items
    .filter((i) => i.group === group)
    .map((i) => `${i.label} (${i.qty})`)
    .join(", ");
}

// Guía básica sin internet: pasos cortos con los ingredientes reales
// del platillo (solo los que la persona sí puede comer). `removed`
// solo se usa para avisar en el paso final si algo quedó fuera.
export function genericChefGuide(
  dishName: string,
  items: ChefGuideItem[],
  removed: string[],
): ChefGuide {
  const labels = items.map((i) => i.label);
  const method = detectCookMethod(dishName, labels);
  const times = METHOD_TIMES[method];
  const protein = items.find((i) => i.group === "Proteínas");
  const carbs = items.filter((i) => i.group === "Carbohidratos");
  const veg = items.filter((i) => i.group === "Verduras");
  const fats = items.filter((i) => i.group === "Grasas buenas");
  const extras = items.filter(
    (i) => i.group !== "Proteínas" && i.group !== "Carbohidratos" && i.group !== "Verduras" && i.group !== "Grasas buenas",
  );
  const steps: string[] = [];
  steps.push(
    veg.length > 0
      ? `Lava y corta: ${veg.map((v) => `${v.label} (${v.qty})`).join(", ")}.`
      : "Ten todos los ingredientes medidos y a la mano.",
  );
  if (protein) {
    if (method === "plancha") {
      steps.push(
        `Calienta la plancha o el sartén a fuego medio${fats.length > 0 ? ` con ${fats[0].label.toLowerCase()} (${fats[0].qty})` : ""}, pon ${protein.label.toLowerCase()} (${protein.qty}) y cocina unos ${Math.max(4, Math.round(times.cook / 2))} minutos por lado, hasta que esté bien cocido por dentro.`,
      );
    } else if (method === "horno") {
      steps.push(
        `Precalienta el horno a 180 °C, pon ${protein.label.toLowerCase()} (${protein.qty}) en una charola y hornea unos ${times.cook} minutos, hasta que esté bien cocido.`,
      );
    } else if (method === "hervido") {
      steps.push(
        `Pon a hervir agua o caldo, agrega ${protein.label.toLowerCase()} (${protein.qty}) y cocina a fuego bajo unos ${times.cook} minutos, quitando la espuma que salga.`,
      );
    } else if (method === "frito") {
      steps.push(
        `Calienta aceite en el sartén, fríe ${protein.label.toLowerCase()} (${protein.qty}) hasta que esté dorado y bien cocido por dentro, y escúrrelo.`,
      );
    } else if (method === "crudo") {
      steps.push(
        `Pon ${protein.label.toLowerCase()} (${protein.qty}) en un tazón y mézclalo con ${veg.length > 0 ? shortList(items, "Verduras") : "las verduras"}.`,
      );
    } else {
      steps.push(
        `Cocina ${protein.label.toLowerCase()} (${protein.qty}) a fuego medio hasta que esté bien cocido por dentro.`,
      );
    }
  }
  if (carbs.length > 0) {
    const carbText = carbs.map((c) => `${c.label} (${c.qty})`).join(", ");
    if (method === "hervido") {
      steps.push(`Agrega ${carbText} al caldo y deja que se cueza junto con lo demás.`);
    } else if (/tortilla/i.test(carbText)) {
      steps.push(`Calienta ${carbText} en el comal, sin aceite, hasta que estén suaves.`);
    } else if (/arroz/i.test(carbText)) {
      steps.push(`Cuece ${carbText} en agua con un poco de sal, hasta que el grano esté suave.`);
    } else {
      steps.push(`Prepara ${carbText} aparte, siguiendo lo de siempre.`);
    }
  }
  if (extras.length > 0) {
    steps.push(
      `Agrega al final: ${extras.map((e) => `${e.label} (${e.qty})`).join(", ")}.`,
    );
  }
  steps.push(
    `Sirve ${protein ? protein.label.toLowerCase() : "todo"}${carbs.length > 0 ? ` con ${carbs.map((c) => c.label.toLowerCase()).join(" y ")}` : ""}${veg.length > 0 ? ` y ${veg.map((v) => v.label.toLowerCase()).join(", ")}` : ""}.`,
  );
  if (removed.length > 0) {
    steps.push(
      `Este platillo no lleva ${removed.join(", ")} por tus alergias o tu condición.`,
    );
  }
  return {
    prepMinutes: times.prep,
    cookMinutes: times.cook,
    tip: METHOD_TIPS[method],
    steps,
  };
}

// Caché de la guía en el teléfono: la clave incluye el platillo, las
// cantidades ajustadas y lo que quedó fuera, así que si la persona
// cambia de meta o de condición, la guía se vuelve a pedir.
function hashKey(s: string): string {
  let h = 5381;
  for (let i = 0; i < s.length; i++) {
    h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  }
  return (h >>> 0).toString(36);
}

export function chefCacheKey(
  dishId: string,
  items: ChefGuideItem[],
  removed: string[],
): string {
  const sig = JSON.stringify({
    d: dishId,
    i: items.map((it) => [it.label, it.qty]),
    r: removed,
  });
  return `eyn:chef:${dishId}:${hashKey(sig)}`;
}

const memCache = new Map<string, { guide: ChefGuide; basic: boolean }>();

export function loadChefGuide(
  key: string,
): { guide: ChefGuide; basic: boolean } | null {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      const raw = window.localStorage.getItem(key);
      if (!raw) return null;
      const parsed: unknown = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return null;
      const g = (parsed as { guide?: unknown }).guide;
      if (!g || typeof g !== "object") return null;
      const guide = g as ChefGuide;
      if (
        !Array.isArray(guide.steps) ||
        typeof guide.prepMinutes !== "number" ||
        typeof guide.cookMinutes !== "number" ||
        typeof guide.tip !== "string"
      ) {
        return null;
      }
      return {
        guide,
        basic: (parsed as { basic?: unknown }).basic === true,
      };
    }
  } catch {
    return memCache.get(key) ?? null;
  }
  return memCache.get(key) ?? null;
}

export function saveChefGuide(
  key: string,
  guide: ChefGuide,
  basic: boolean,
): void {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(key, JSON.stringify({ guide, basic }));
      return;
    }
  } catch {
    // Sin espacio o sin localStorage: la guía se guarda en memoria.
  }
  memCache.set(key, { guide, basic });
}

// ------------------------- Temporizador -------------------------

// Tiempo total de la receta en segundos (preparación + cocción): es
// lo que cuenta el temporizador del chef, igual que el de ejercicios.
export function chefTotalSeconds(guide: ChefGuide): number {
  return (
    Math.max(0, Math.round(guide.prepMinutes)) +
    Math.max(0, Math.round(guide.cookMinutes))
  ) * 60;
}

// Reloj "M:SS", igual que el temporizador de ejercicios.
export function fmtChefClock(totalSeconds: number): string {
  const s = Math.max(0, Math.round(totalSeconds));
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${String(sec).padStart(2, "0")}`;
}

// Texto del aviso cuando el temporizador termina.
export function chefReadyText(dishName: string): string {
  return `Tu platillo ya está listo: ${dishName}.`;
}

// ------------------------- Voz -------------------------

// La voz del chef usa lo que ya trae el teléfono o el navegador
// (speechSynthesis, voz en español del sistema): no es un servicio
// de pago ni una clave nueva, y funciona sin internet una vez que
// las voces del sistema están cargadas. La persona la puede apagar
// y seguir leyendo los pasos en texto.
const CHEF_VOICE_KEY = "eyn:chef:voz";

export function chefVoiceSupported(): boolean {
  return (
    typeof window !== "undefined" && "speechSynthesis" in window
  );
}

export function chefVoiceEnabled(): boolean {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      return window.localStorage.getItem(CHEF_VOICE_KEY) !== "off";
    }
  } catch {
    // Sin localStorage: la voz queda prendida.
  }
  return true;
}

export function setChefVoiceEnabled(on: boolean): void {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(CHEF_VOICE_KEY, on ? "on" : "off");
    }
  } catch {
    // Sin localStorage: no se guarda la preferencia.
  }
}

export interface SpeechVoiceLike {
  lang: string;
  name: string;
}

// Qué tan natural suena una voz según su nombre: las voces
// "Natural"/"Neural"/"Enhanced" y las de Google o "Online" de
// Microsoft son neuronales y suenan casi como una persona; las de
// "Pico"/"eSpeak" son las robóticas de siempre y se evitan. El
// número solo ordena: más alto = más natural. Sin marcas, la voz
// queda en 0 y decide la región.
const NATURAL_VOICE_MARKS: Array<[RegExp, number]> = [
  [/natural/, 100],
  [/neural/, 90],
  [/enhanced|mejorad[oa]/, 70],
  [/premium/, 60],
  [/google/, 55],
  [/siri/, 55],
  [/online/, 45],
  [/pico|espeak|robot/, -100],
  [/compact/, -40],
];

export function voiceNaturalnessRank(v: SpeechVoiceLike): number {
  const name = v.name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  let rank = 0;
  for (const [mark, points] of NATURAL_VOICE_MARKS) {
    if (mark.test(name)) rank += points;
  }
  return rank;
}

function regionRank(lang: string): number {
  const norm = lang.toLowerCase().replace("_", "-");
  if (norm.startsWith("es-mx")) return 0;
  if (norm.startsWith("es-es")) return 1;
  if (norm.startsWith("es")) return 2;
  return 3;
}

// La voz en español que menos suena a robot: primero la más
// natural (una neuronal de España suena mejor que una robótica de
// México), y entre voces igual de naturales, la de México, luego
// la de España y luego cualquier otra en español.
export function pickSpanishVoice(
  voices: SpeechVoiceLike[],
): SpeechVoiceLike | null {
  const spanish = voices.filter((v) =>
    v.lang.toLowerCase().replace("_", "-").startsWith("es"),
  );
  if (spanish.length === 0) return null;
  return [...spanish].sort(
    (a, b) =>
      voiceNaturalnessRank(b) - voiceNaturalnessRank(a) ||
      regionRank(a.lang) - regionRank(b.lang),
  )[0];
}

// Texto que lee el chef en voz alta: el platillo, los pasos
// numerados y el consejo, en lenguaje sencillo.
export function chefSpeechText(guide: ChefGuide, dishName: string): string {
  const steps = guide.steps
    .map((s, i) => `Paso ${i + 1}. ${s}`)
    .join(" ");
  return (
    `Vamos a preparar ${dishName}. ` +
    `Preparación: ${guide.prepMinutes} minutos. Cocción: ${guide.cookMinutes} minutos. ` +
    steps +
    ` Consejo del chef: ${guide.tip}`
  );
}

// Lee la guía en voz alta con la voz en español del sistema.
// Devuelve false si el navegador no tiene voz o la persona la
// apagó. Antes de hablar, corta cualquier lectura anterior.
export function speakChefGuide(
  guide: ChefGuide,
  dishName: string,
): boolean {
  if (!chefVoiceEnabled() || !chefVoiceSupported()) return false;
  try {
    const synth = window.speechSynthesis;
    synth.cancel();
    const utter = new SpeechSynthesisUtterance(
      chefSpeechText(guide, dishName),
    );
    utter.lang = "es-MX";
    utter.rate = 0.95;
    const voices = synth.getVoices();
    const voice = pickSpanishVoice(
      voices.map((v) => ({ lang: v.lang, name: v.name })),
    );
    if (voice) {
      const real = voices.find(
        (v) => v.lang === voice.lang && v.name === voice.name,
      );
      if (real) utter.voice = real;
    }
    synth.speak(utter);
    return true;
  } catch {
    return false;
  }
}

export function stopChefVoice(): void {
  try {
    if (chefVoiceSupported()) window.speechSynthesis.cancel();
  } catch {
    // Sin voz: no hay nada que cortar.
  }
}

// Lee cualquier texto del chef en voz alta con la voz en español del
// sistema (es-MX preferida). Devuelve false si no hay voz o la
// persona la apagó. Antes de hablar, corta cualquier lectura anterior.
export function speakChefText(text: string): boolean {
  if (!chefVoiceEnabled() || !chefVoiceSupported() || !text.trim())
    return false;
  try {
    const synth = window.speechSynthesis;
    synth.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "es-MX";
    utter.rate = 0.95;
    const voices = synth.getVoices();
    const voice = pickSpanishVoice(
      voices.map((v) => ({ lang: v.lang, name: v.name })),
    );
    if (voice) {
      const real = voices.find(
        (v) => v.lang === voice.lang && v.name === voice.name,
      );
      if (real) utter.voice = real;
    }
    synth.speak(utter);
    return true;
  } catch {
    return false;
  }
}

// ------------------------- Recomendación del chef -------------------------
//
// Al entrar a "Quiero comer…", el chef recomienda UN platillo para la
// comida que toca, según la meta, la hora, los filtros médicos y lo
// que la persona ya vio. Solo vive dentro de esa sección: ni el
// inicio ni "Hoy" ni otras vistas hablan ni recomiendan.
//
// - Los candidatos ya vienen filtrados por alergias, gustos y
//   condiciones (searchDishes + scaleDish): la recomendación nunca
//   ofrece un platillo con algo que la persona no puede comer.
// - Con dieta del doctor activa, solo se recomiendan platillos cuya
//   proteína principal aparece en lo que el doctor dejó para esa
//   comida: lo que el doctor no dejó, no se recomienda. Si ningún
//   platillo coincide con lo del doctor, se avisa (doctorRespected
//   false) y se recomienda uno que sí pasa los filtros médicos.
// - La recomendación cambia con el día (la fecha entra en el desempate),
//   con la hora (la comida que toca), con la meta y con lo ya visto:
//   un platillo ya visto pierde puntos y otro toma su lugar.
// - El texto son dos frases sencillas, como para un niño de 12 años,
//   sin diagnósticos ni promesas de curas.

export type ChefGoal =
  | "bajar_grasa"
  | "subir_peso"
  | "ganar_musculo"
  | "mantenerse"
  | "diabetes"
  | "gastrointestinal";

// Un platillo ya ajustado a la persona (el desglose de scaleDish): sus
// calorías y proteína reales para esa comida, lo que se le quitó por
// sus filtros médicos y si lleva verduras.
export interface ChefCandidateDish {
  id: string;
  name: string;
  blurb: string;
  // Etiqueta de la proteína principal ("Pechuga de pollo a la plancha").
  proteinLabel: string;
  // Etiquetas de los ingredientes que sí lleva (ya sin los bloqueados).
  labels: string[];
  calories: number;
  proteinG: number;
  removed: string[];
  hasVegetables: boolean;
}

export interface ChefRecommendationContext {
  goal: ChefGoal;
  // Comida que se está armando ("Desayuno", "Comida", "Cena"...).
  mealName: string;
  // Hora local (0–23): de ahí sale la frase ("para empezar el día").
  hour: number;
  // Fecha local YYYY-MM-DD: el desempate cambia cada día.
  dateISO: string;
  targetCalories: number;
  targetProteinG: number;
  // Claves de condición normalizadas (conditionKeys de diet.ts):
  // "diabetes", "gastritis", "colesterol"...
  conditionKeys: string[];
  // Platillos que la persona ya vio en esta sección.
  seenIds: string[];
  // Texto de lo que el doctor dejó para esta comida (sus opciones
  // juntas). null o vacío = no hay dieta del doctor activa.
  doctorMealText?: string | null;
}

export interface ChefRecommendation {
  dish: ChefCandidateDish;
  // Dos frases sencillas: qué platillo y por qué le conviene.
  text: string;
  // False cuando ningún platillo coincidió con lo del doctor y se
  // recomendó uno que solo pasa los filtros médicos.
  doctorRespected: boolean;
}

// La comida que toca según la hora: así al entrar en la mañana sale
// el desayuno, al mediodía la comida y en la noche la cena.
export function mealForHour(hour: number): string {
  if (hour >= 5 && hour < 10) return "Desayuno";
  if (hour >= 10 && hour < 12) return "Colación de media mañana";
  if (hour >= 12 && hour < 16) return "Comida";
  if (hour >= 16 && hour < 19) return "Colación de la tarde";
  return "Cena";
}

// Palabras que delatan cada proteína en el texto del doctor.
function proteinKeywords(proteinLabel: string): string[] {
  const t = norm(proteinLabel);
  if (t.includes("pollo") || t.includes("pechuga") || t.includes("pavo"))
    return ["pollo", "pechuga", "pavo"];
  if (t.includes("res") || t.includes("carne"))
    return ["res", "carne"];
  if (t.includes("tilapia")) return ["tilapia", "pescado"];
  if (t.includes("atun")) return ["atun"];
  if (t.includes("salmon")) return ["salmon", "pescado"];
  if (t.includes("camaron") || t.includes("marisco"))
    return ["camaron", "marisco"];
  if (t.includes("pescado")) return ["pescado"];
  if (t.includes("huevo") || t.includes("clara"))
    return ["huevo", "clara"];
  if (t.includes("jamon")) return ["jamon"];
  if (t.includes("cerdo") || t.includes("tocino") || t.includes("puerco"))
    return ["cerdo", "tocino", "puerco"];
  if (t.includes("cordero")) return ["cordero"];
  if (t.includes("pato")) return ["pato"];
  if (t.includes("conejo")) return ["conejo"];
  if (t.includes("chorizo") || t.includes("longaniza"))
    return ["chorizo", "longaniza"];
  if (t.includes("salchicha") || t.includes("salami") || t.includes("pepperoni"))
    return ["salchicha", "salami", "pepperoni"];
  if (t.includes("surimi")) return ["surimi", "pescado"];
  if (t.includes("frijol")) return ["frijol"];
  if (t.includes("lenteja")) return ["lenteja"];
  if (t.includes("garbanzo")) return ["garbanzo"];
  if (t.includes("queso")) return ["queso"];
  if (t.includes("yogur") || t.includes("yogurt")) return ["yogur", "yogurt"];
  if (t.includes("leche")) return ["leche"];
  if (t.includes("tofu") || t.includes("soya") || t.includes("soja"))
    return ["tofu", "soya", "soja"];
  return [];
}

const DOCTOR_PROTEIN_WORDS = [
  "pollo", "pechuga", "pavo", "res", "carne", "tilapia", "pescado",
  "atun", "salmon", "camaron", "marisco", "huevo", "clara", "jamon",
  "cerdo", "tocino", "puerco", "cordero", "pato", "conejo", "chorizo",
  "longaniza", "salchicha", "salami", "pepperoni", "surimi", "frijol",
  "lenteja", "garbanzo", "queso", "yogur", "yogurt", "leche", "tofu",
  "soya", "soja",
];

// ¿El doctor dejó esta proteína para esta comida? Si el texto del
// doctor no menciona ninguna proteína conocida, no se puede saber qué
// quitó y no se excluye nada (los filtros médicos ya pasaron). Si sí
// menciona proteínas y la del platillo no es una de ellas (o no se
// reconoce), el platillo queda fuera.
export function doctorDishAllowed(
  dish: ChefCandidateDish,
  doctorMealText: string | null | undefined,
): boolean {
  if (!doctorMealText || !doctorMealText.trim()) return true;
  const text = norm(doctorMealText);
  if (!DOCTOR_PROTEIN_WORDS.some((w) => text.includes(w))) return true;
  const keywords = proteinKeywords(dish.proteinLabel);
  if (keywords.length === 0) return false;
  return keywords.some((k) => text.includes(k));
}

// Puntos del platillo para esta persona y este momento: qué tan cerca
// queda de la meta de la comida, qué tan bien va con su objetivo, si
// ya lo vio y un desempate que cambia cada día.
export function chefCandidateScore(
  dish: ChefCandidateDish,
  ctx: ChefRecommendationContext,
): number {
  const kcalRatio =
    ctx.targetCalories > 0 ? dish.calories / ctx.targetCalories : 1;
  const proteinRatio =
    ctx.targetProteinG > 0 ? dish.proteinG / ctx.targetProteinG : 1;
  // Cerca de la meta de la comida: hasta 30 por calorías y 25 por proteína.
  let score =
    Math.max(0, 30 - Math.abs(kcalRatio - 1) * 60) +
    25 * Math.min(1, Math.max(0, proteinRatio));
  const method = detectCookMethod(dish.name, dish.labels);
  const keys = ctx.conditionKeys;
  if (ctx.goal === "bajar_grasa") {
    if (kcalRatio > 1.15) score -= 10;
    if (dish.hasVegetables) score += 5;
  }
  if (ctx.goal === "ganar_musculo" || ctx.goal === "subir_peso") {
    if (proteinRatio >= 1) score += 8;
    if (ctx.goal === "subir_peso" && kcalRatio >= 1) score += 5;
  }
  if (method === "frito") score -= 5;
  // Comida pesada o procesada (tocino, crema, mayonesa, hamburguesa,
  // frito...): no es lo primero que el chef recomienda, aunque cuadre
  // en calorías. "Crema de cacahuate" no cuenta: es grasa buena.
  const hay = norm(`${dish.name} ${dish.labels.join(" ")}`).replace(
    /crema de cacahuate/g,
    "cacahuate",
  );
  const HEAVY_WORDS = [
    "tocino", "salchicha", "chorizo", "longaniza", "crema", "mayonesa",
    "mantequilla", "hamburguesa", "pizza", "frito", "frita",
    "empanizado", "empanizada", "capeado", "capeada", "miel", "azucar",
    "refresco",
  ];
  if (HEAVY_WORDS.some((w) => hay.includes(w))) score -= 12;
  // La comida que toca: en el desayuno van huevos, avena, yogur,
  // fruta y pan; en la cena, lo ligero (caldo, ensalada, pescado).
  const meal = ctx.mealName;
  if (meal === "Desayuno") {
    const BREAKFAST_WORDS = [
      "huevo", "omelette", "avena", "yogur", "yogurt", "fruta", "pan",
      "leche", "queso", "tortilla", "frijol", "jamon", "clara",
      "chilaquiles", "hotcake", "platano", "manzana", "fresa", "nopal",
      "aguacate",
    ];
    if (BREAKFAST_WORDS.some((w) => hay.includes(w))) score += 5;
    else score -= 10;
  } else if (meal === "Cena") {
    const LIGHT_WORDS = [
      "ensalada", "caldo", "sopa", "pescado", "atun", "tilapia",
      "verduras", "clara", "yogur", "salmon",
    ];
    if (LIGHT_WORDS.some((w) => hay.includes(w))) score += 5;
  } else if (meal.startsWith("Colación")) {
    const SNACK_WORDS = [
      "yogur", "yogurt", "fruta", "atun", "huevo", "nuez", "almendra",
      "manzana", "fresa",
    ];
    if (SNACK_WORDS.some((w) => hay.includes(w))) score += 5;
  }
  if (
    keys.includes("gastritis") ||
    keys.includes("gastrointestinal")
  ) {
    if (method === "frito") score -= 15;
    else if (method === "hervido" || method === "crudo") score += 5;
  }
  // Ya visto: pierde puntos para que otro platillo tome su lugar.
  if (ctx.seenIds.includes(dish.id)) score -= 15;
  // Desempate que cambia cada día: entre platillos casi iguales, hoy
  // gana uno y mañana otro.
  const jitter =
    parseInt(hashKey(`${dish.id}|${ctx.dateISO}|${ctx.mealName}`), 36) % 6;
  return score + jitter;
}

// ¿El platillo lleva azúcar, miel, refresco o jugo? Con diabetes solo
// se dice que no lleva azúcar cuando de verdad no lleva nada de eso.
function dishHasSugar(dish: ChefCandidateDish): boolean {
  const hay = norm(dish.labels.join(" "));
  return (
    hay.includes("azucar") ||
    hay.includes("miel") ||
    hay.includes("refresco") ||
    hay.includes("jugo")
  );
}

function capFirst(s: string): string {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

// Dos frases sencillas: qué platillo y por qué le conviene a esta
// persona, en este momento. La razón sale de su meta o de su
// condición (solo lo que se puede comprobar del platillo), y si el
// doctor le dejó el platillo, se dice.
export function chefRecommendationText(
  dish: ChefCandidateDish,
  ctx: ChefRecommendationContext,
  doctorRespected: boolean,
): string {
  const meal = ctx.mealName.toLowerCase();
  const timePhrase =
    ctx.hour < 11
      ? "para empezar el día"
      : ctx.hour >= 18
        ? "para cerrar el día"
        : "de hoy";
  const first = `Para tu ${meal} ${timePhrase}, te recomiendo ${dish.name}.`;
  const method = detectCookMethod(dish.name, dish.labels);
  const keys = ctx.conditionKeys;
  let reason: string;
  if (
    (keys.includes("diabetes") || ctx.goal === "diabetes") &&
    !dishHasSugar(dish)
  ) {
    reason = "no lleva azúcar y te ayuda a cuidar tu azúcar en la sangre";
  } else if (
    (keys.includes("gastritis") || keys.includes("gastrointestinal")) &&
    method !== "frito"
  ) {
    reason = "es suave para tu estómago y fácil de digerir";
  } else if (ctx.goal === "bajar_grasa") {
    reason =
      "te llena y tiene mucha proteína para bajar poco a poco";
  } else if (ctx.goal === "ganar_musculo") {
    reason =
      "tiene mucha proteína y ayuda a que tus músculos crezcan fuertes";
  } else if (ctx.goal === "subir_peso") {
    reason =
      "tiene buenas calorías y proteína para subir poco a poco";
  } else if (ctx.goal === "mantenerse") {
    reason =
      "tiene las calorías y la proteína justas para mantenerte";
  } else {
    reason = "tiene las calorías y la proteína justas para esta comida";
  }
  if (doctorRespected && ctx.doctorMealText && ctx.doctorMealText.trim()) {
    reason = `tu nutriólogo te lo dejó en tu dieta y ${reason}`;
  }
  if (dish.removed.length > 0) {
    reason += `, y ya viene sin ${dish.removed[0]}, que no puedes comer`;
  }
  return `${first} ${capFirst(reason)}.`;
}

// Elige el mejor platillo para recomendar. Sin candidatos no hay
// recomendación. Con dieta del doctor, primero solo los que el doctor
// dejó; si ninguno coincide, se avisa con doctorRespected false.
export function recommendChefDish(
  candidates: ChefCandidateDish[],
  ctx: ChefRecommendationContext,
): ChefRecommendation | null {
  const usable = candidates.filter(
    (d) => d.calories > 0 && d.proteinG >= 0 && d.labels.length > 0,
  );
  if (usable.length === 0) return null;
  const hasDoctor = !!ctx.doctorMealText && !!ctx.doctorMealText.trim();
  const allowed = hasDoctor
    ? usable.filter((d) => doctorDishAllowed(d, ctx.doctorMealText))
    : usable;
  const pool = allowed.length > 0 ? allowed : usable;
  let best = pool[0];
  let bestScore = chefCandidateScore(best, ctx);
  for (const d of pool.slice(1)) {
    const s = chefCandidateScore(d, ctx);
    if (s > bestScore) {
      best = d;
      bestScore = s;
    }
  }
  const doctorRespected = !hasDoctor || allowed.length > 0;
  return {
    dish: best,
    text: chefRecommendationText(best, ctx, doctorRespected),
    doctorRespected,
  };
}

// Lee la recomendación del chef en voz alta con la voz del teléfono.
// Devuelve false si no hay voz o la persona la apagó.
export function speakChefRecommendation(text: string): boolean {
  return speakChefText(text);
}

// ------------------------- Platillos ya vistos -------------------------

// Los platillos que la persona ya vio en "Quiero comer…": la
// recomendación les baja puntos para variar. Se guarda en el teléfono,
// solo los últimos 30.
const CHEF_SEEN_KEY = "eyn:chef:vistos";
const CHEF_SEEN_MAX = 30;
let memSeen: string[] = [];

export function loadChefSeenIds(): string[] {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      const raw = window.localStorage.getItem(CHEF_SEEN_KEY);
      if (!raw) return [...memSeen];
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [...memSeen];
      return parsed.filter((x): x is string => typeof x === "string");
    }
  } catch {
    // Sin localStorage: se sigue con lo de memoria.
  }
  return [...memSeen];
}

// Marca un platillo como visto y devuelve la lista actualizada.
export function markChefDishSeen(dishId: string): string[] {
  const next = [
    dishId,
    ...loadChefSeenIds().filter((id) => id !== dishId),
  ].slice(0, CHEF_SEEN_MAX);
  memSeen = next;
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(CHEF_SEEN_KEY, JSON.stringify(next));
    }
  } catch {
    // Sin localStorage: queda solo en memoria.
  }
  return [...next];
}


