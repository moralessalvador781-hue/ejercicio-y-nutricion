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
    "Calienta bien la plancha antes de poner la proteína: así se sella por fuera y queda jugosa por dentro.",
  horno:
    "Precalienta el horno antes de meter el platillo, para que la cocción sea pareja desde el principio.",
  hervido:
    "Prueba el caldo antes de servir y ajusta la sal al final, no al principio.",
  frito:
    "El aceite tiene que estar caliente antes de freír: si está frío, la comida absorbe mucha grasa.",
  crudo:
    "Arma el platillo justo antes de comerlo, para que las verduras no se aguaden.",
  general:
    "Ten todos los ingredientes medidos y a la mano antes de empezar: así cocinas sin prisas.",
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

// La voz en español: primero la de México, luego la de España y
// luego cualquier otra en español.
export function pickSpanishVoice(
  voices: SpeechVoiceLike[],
): SpeechVoiceLike | null {
  const norm = (v: SpeechVoiceLike) => v.lang.toLowerCase().replace("_", "-");
  return (
    voices.find((v) => norm(v).startsWith("es-mx")) ??
    voices.find((v) => norm(v).startsWith("es-es")) ??
    voices.find((v) => norm(v).startsWith("es")) ??
    null
  );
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

