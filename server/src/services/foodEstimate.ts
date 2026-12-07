// Estimación de calorías por foto, por porción, con matemática fija
// y caché por foto.
//
// Por qué existe: la estimación anterior le pedía a Gemini el total
// de kcal de la foto y el modelo lo adivinaba de nuevo cada vez —
// la misma foto dio 740 kcal y luego 640 kcal. Eso no puede pasar:
// el total tiene que salir de las porciones, no de una adivinanza.
//
// Cómo funciona ahora:
//   1. La IA solo estima QUÉ hay en la foto y CUÁNTO (gramos y
//      medida casera por alimento). Nunca da el total.
//   2. El servidor calcula las kcal de cada porción con una tabla
//      fija de composición (kcal por 100 g, valores de referencia
//      tipo USDA). El total es la SUMA de las porciones.
//      Cuando la persona escribe los gramos exactos de una porción,
//      sus kcal salen exactas de la tabla (gramos × kcal por 100 g),
//      sin que la IA intervenga en ese cálculo. La IA solo estima
//      los gramos cuando la persona no los pone: en ese caso el
//      cálculo es un aproximado, y la pantalla lo dice así.
//   3. Si un alimento no está en la tabla, se usan las kcal que
//      estimó la IA para ese ítem y se marca como estimado.
//   4. La misma foto da siempre el mismo resultado: la clave del
//      caché es el hash SHA-256 de los bytes de la imagen + el
//      detalle escrito. Si ya existe un análisis guardado para esa
//      clave, se devuelve sin volver a llamar a la IA. Solo se
//      guardan análisis exitosos.
//   5. La llamada a la IA va con temperatura 0 para que varíe lo
//      menos posible entre una foto y otra.
//
// El caché es un extra, nunca un obstáculo: si la base falla o
// guardar falla, el análisis se hace igual y solo se registra el
// fallo en el log (mismo principio que el caché de voces TTS).

import { createHash } from "node:crypto";
import { eq } from "drizzle-orm";
import { foodEstimatesCache } from "../../../db/schema.js";

// Un alimento detectado en la foto, con su porción. `estimated`
// es true cuando sus kcal vienen de la estimación de la IA porque
// el alimento no está en la tabla fija. `gramsByUser` es true
// cuando los gramos los escribió la persona (no la IA): solo
// entonces el cálculo es exacto (ver itemIsExact).
export interface FoodItem {
  name: string;
  grams: number;
  measure: string;
  kcal: number;
  proteinG: number | null;
  carbsG: number | null;
  fatG: number | null;
  estimated: boolean;
  gramsByUser: boolean;
}

// Lo que la IA devuelve por ítem antes de aplicar la tabla fija:
// kcal y macros son su mejor estimación y solo se usan como
// respaldo cuando el alimento no está en la tabla. `gramsByUser`
// solo es true cuando los gramos los puso la persona (al corregir
// una porción antes de guardar); la IA siempre lo deja en false.
export interface RawFoodItem {
  name: string;
  grams: number;
  measure: string;
  kcal?: number | null;
  proteinG?: number | null;
  carbsG?: number | null;
  fatG?: number | null;
  gramsByUser?: boolean;
}

export interface FoodEstimate {
  dish: string;
  items: FoodItem[];
  calories: number;
  proteinG: number | null;
  carbsG: number | null;
  fatG: number | null;
  notes: string;
  cached: boolean;
}

// Tabla fija de composición por 100 g (valores de referencia tipo
// USDA: energía, proteína, carbohidratos y grasa). La IA nunca
// decide las kcal de estos alimentos: el servidor multiplica.
// `keywords` son las formas en que puede aparecer el alimento en
// la respuesta de la IA (sin tildes, en minúsculas); se comparan
// tras normalizar el nombre.
interface TableEntry {
  label: string;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  keywords: string[];
}

export const FOOD_TABLE: Record<string, TableEntry> = {
  pechuga_pollo: {
    label: "Pechuga de pollo",
    kcal: 165, protein: 31, carbs: 0, fat: 3.6,
    keywords: ["pechuga de pollo", "pechuga", "pollo asado", "pollo a la plancha", "pollo cocido", "pollo"],
  },
  muslo_pollo: {
    label: "Muslo de pollo",
    kcal: 209, protein: 26, carbs: 0, fat: 11,
    keywords: ["muslo de pollo", "muslo", "pierna de pollo"],
  },
  res_magra: {
    label: "Carne de res magra",
    kcal: 250, protein: 26, carbs: 0, fat: 15,
    keywords: ["carne de res", "res", "bistec", "filete de res", "carne asada"],
  },
  cerdo_lomo: {
    label: "Lomo de cerdo",
    kcal: 242, protein: 27, carbs: 0, fat: 14,
    keywords: ["lomo de cerdo", "cerdo", "chuleta de cerdo", "puerco"],
  },
  pescado_blanco: {
    label: "Pescado blanco",
    kcal: 129, protein: 26, carbs: 0, fat: 2.7,
    keywords: ["pescado blanco", "tilapia", "merluza", "pescado", "filete de pescado"],
  },
  salmon: {
    label: "Salmón",
    kcal: 208, protein: 20, carbs: 0, fat: 13,
    keywords: ["salmon"],
  },
  atun: {
    label: "Atún",
    kcal: 116, protein: 26, carbs: 0, fat: 1,
    keywords: ["atun"],
  },
  huevo: {
    label: "Huevo",
    kcal: 155, protein: 13, carbs: 1.1, fat: 11,
    keywords: ["huevo", "huevos", "huevo cocido", "huevo revuelto"],
  },
  arroz_blanco: {
    label: "Arroz blanco cocido",
    kcal: 130, protein: 2.7, carbs: 28, fat: 0.3,
    keywords: ["arroz blanco", "arroz cocido", "arroz"],
  },
  arroz_integral: {
    label: "Arroz integral cocido",
    kcal: 124, protein: 2.6, carbs: 26, fat: 1,
    keywords: ["arroz integral"],
  },
  pasta: {
    label: "Pasta cocida",
    kcal: 158, protein: 5.8, carbs: 31, fat: 0.9,
    keywords: ["pasta", "espagueti", "fideos", "macarrones"],
  },
  tortilla_maiz: {
    label: "Tortilla de maíz",
    kcal: 218, protein: 5.7, carbs: 44, fat: 2.7,
    keywords: ["tortilla de maiz", "tortilla"],
  },
  tortilla_harina: {
    label: "Tortilla de harina",
    kcal: 290, protein: 7.5, carbs: 49, fat: 6.5,
    keywords: ["tortilla de harina"],
  },
  tostada_maiz: {
    label: "Tostada de maíz",
    kcal: 300, protein: 7, carbs: 55, fat: 8,
    keywords: ["tostada"],
  },
  pan_blanco: {
    label: "Pan blanco",
    kcal: 265, protein: 9, carbs: 49, fat: 3.2,
    keywords: ["pan blanco", "pan", "bolillo", "telera"],
  },
  pan_integral: {
    label: "Pan integral",
    kcal: 247, protein: 13, carbs: 41, fat: 3.4,
    keywords: ["pan integral"],
  },
  frijoles: {
    label: "Frijoles cocidos",
    kcal: 132, protein: 8.9, carbs: 24, fat: 0.5,
    keywords: ["frijoles", "frijol"],
  },
  frijoles_refritos: {
    label: "Frijoles refritos",
    kcal: 160, protein: 8, carbs: 22, fat: 5,
    keywords: ["frijoles refritos"],
  },
  lentejas: {
    label: "Lentejas cocidas",
    kcal: 116, protein: 9, carbs: 20, fat: 0.4,
    keywords: ["lentejas", "lenteja"],
  },
  garbanzos: {
    label: "Garbanzos cocidos",
    kcal: 164, protein: 9, carbs: 27, fat: 2.6,
    keywords: ["garbanzos", "garbanzo"],
  },
  aguacate: {
    label: "Aguacate",
    kcal: 160, protein: 2, carbs: 9, fat: 15,
    keywords: ["aguacate"],
  },
  papa_cocida: {
    label: "Papa cocida",
    kcal: 77, protein: 2, carbs: 17, fat: 0.1,
    keywords: ["papa cocida", "papa hervida", "papa"],
  },
  papa_frita: {
    label: "Papas fritas",
    kcal: 312, protein: 3.4, carbs: 41, fat: 15,
    keywords: ["papas fritas", "papa frita"],
  },
  elote: {
    label: "Elote cocido",
    kcal: 96, protein: 3.4, carbs: 21, fat: 1.5,
    keywords: ["elote", "maiz", "choclo"],
  },
  platano: {
    label: "Plátano",
    kcal: 89, protein: 1.1, carbs: 23, fat: 0.3,
    keywords: ["platano", "banana"],
  },
  manzana: {
    label: "Manzana",
    kcal: 52, protein: 0.3, carbs: 14, fat: 0.2,
    keywords: ["manzana"],
  },
  naranja: {
    label: "Naranja",
    kcal: 47, protein: 0.9, carbs: 12, fat: 0.1,
    keywords: ["naranja"],
  },
  queso_fresco: {
    label: "Queso fresco",
    kcal: 145, protein: 15, carbs: 3.5, fat: 8,
    keywords: ["queso fresco", "queso panela", "panela"],
  },
  queso_oaxaca: {
    label: "Queso Oaxaca",
    kcal: 280, protein: 22, carbs: 2, fat: 20,
    keywords: ["queso oaxaca", "queso", "queso rallado"],
  },
  jamon: {
    label: "Jamón",
    kcal: 145, protein: 16, carbs: 2, fat: 8,
    keywords: ["jamon"],
  },
  salchicha: {
    label: "Salchicha",
    kcal: 300, protein: 12, carbs: 2, fat: 27,
    keywords: ["salchicha"],
  },
  chorizo: {
    label: "Chorizo",
    kcal: 455, protein: 24, carbs: 2, fat: 39,
    keywords: ["chorizo"],
  },
  leche: {
    label: "Leche entera",
    kcal: 61, protein: 3.2, carbs: 4.8, fat: 3.3,
    keywords: ["leche"],
  },
  yogur: {
    label: "Yogur natural",
    kcal: 59, protein: 3.5, carbs: 4.7, fat: 3.3,
    keywords: ["yogur", "yogurt"],
  },
  crema: {
    label: "Crema",
    kcal: 200, protein: 3, carbs: 4, fat: 20,
    keywords: ["crema"],
  },
  mayonesa: {
    label: "Mayonesa",
    kcal: 680, protein: 0.6, carbs: 0.6, fat: 75,
    keywords: ["mayonesa"],
  },
  aceite: {
    label: "Aceite",
    kcal: 884, protein: 0, carbs: 0, fat: 100,
    keywords: ["aceite"],
  },
  mantequilla: {
    label: "Mantequilla",
    kcal: 717, protein: 0.9, carbs: 0.1, fat: 81,
    keywords: ["mantequilla"],
  },
  azucar: {
    label: "Azúcar",
    kcal: 387, protein: 0, carbs: 100, fat: 0,
    keywords: ["azucar"],
  },
  refresco: {
    label: "Refresco",
    kcal: 42, protein: 0, carbs: 11, fat: 0,
    keywords: ["refresco", "coca", "soda"],
  },
  jugo_naranja: {
    label: "Jugo de naranja",
    kcal: 45, protein: 0.7, carbs: 10, fat: 0.2,
    keywords: ["jugo de naranja", "jugo"],
  },
  tomate: {
    label: "Tomate",
    kcal: 18, protein: 0.9, carbs: 3.9, fat: 0.2,
    keywords: ["tomate", "jitomate"],
  },
  cebolla: {
    label: "Cebolla",
    kcal: 40, protein: 1.1, carbs: 9.3, fat: 0.1,
    keywords: ["cebolla"],
  },
  zanahoria: {
    label: "Zanahoria",
    kcal: 41, protein: 0.9, carbs: 10, fat: 0.2,
    keywords: ["zanahoria"],
  },
  brocoli: {
    label: "Brócoli",
    kcal: 34, protein: 2.8, carbs: 6.6, fat: 0.4,
    keywords: ["brocoli"],
  },
  lechuga: {
    label: "Lechuga",
    kcal: 15, protein: 1.4, carbs: 2.9, fat: 0.2,
    keywords: ["lechuga", "ensalada verde"],
  },
  avena: {
    label: "Avena cocida",
    kcal: 68, protein: 2.5, carbs: 12, fat: 1.4,
    keywords: ["avena"],
  },
  tamal: {
    label: "Tamal",
    kcal: 250, protein: 7, carbs: 30, fat: 11,
    keywords: ["tamal"],
  },
  nuez: {
    label: "Nuez",
    kcal: 650, protein: 15, carbs: 14, fat: 65,
    keywords: ["nuez", "nueces"],
  },
  cacahuate: {
    label: "Cacahuate",
    kcal: 567, protein: 26, carbs: 16, fat: 49,
    keywords: ["cacahuate", "mani"],
  },
};

// Normaliza un nombre para compararlo con la tabla: minúsculas,
// sin tildes, sin espacios de más. Función pura para probarla.
export function normalizeFoodName(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Busca un alimento en la tabla fija. Primero coincidencia exacta
// con la clave o una palabra clave; si no, la palabra clave más
// larga que aparezca dentro del nombre (así "pechuga de pollo"
// gana sobre "pollo"). Devuelve null si no está en la tabla.
export function lookupFood(name: string): TableEntry | null {
  const clean = normalizeFoodName(name);
  if (!clean) return null;
  for (const entry of Object.values(FOOD_TABLE)) {
    if (entry.keywords.some((k) => normalizeFoodName(k) === clean)) {
      return entry;
    }
  }
  let best: TableEntry | null = null;
  let bestLen = 0;
  for (const entry of Object.values(FOOD_TABLE)) {
    for (const k of entry.keywords) {
      const kw = normalizeFoodName(k);
      if (kw.length > bestLen && clean.includes(kw)) {
        best = entry;
        bestLen = kw.length;
      }
    }
  }
  return best;
}

// Aplica la tabla fija a los ítems que estimó la IA (o que la
// persona corrigió) y suma el total: las kcal de cada porción
// salen de gramos × tabla / 100, sin que la IA intervenga en ese
// cálculo. Si el alimento no está en la tabla, se quedan las kcal
// que estimó la IA (o que la persona corrigió) y el ítem queda
// marcado como estimado. El total es la suma de las porciones,
// nunca un número aparte.
export function applyFixedTable(items: RawFoodItem[]): {
  items: FoodItem[];
  calories: number;
  proteinG: number | null;
  carbsG: number | null;
  fatG: number | null;
} {
  const fixed: FoodItem[] = items.map((it) => {
    const grams = Math.max(0, Math.min(2000, Math.round(Number(it.grams) || 0)));
    const gramsByUser = Boolean(it.gramsByUser);
    const entry = lookupFood(it.name);
    if (entry) {
      return {
        name: String(it.name || entry.label),
        grams,
        measure: String(it.measure ?? ""),
        kcal: Math.round((grams * entry.kcal) / 100),
        proteinG: Math.round((grams * entry.protein) / 100),
        carbsG: Math.round((grams * entry.carbs) / 100),
        fatG: Math.round((grams * entry.fat) / 100),
        estimated: false,
        gramsByUser,
      };
    }
    const num = (n: number | null | undefined): number | null =>
      n == null || Number.isNaN(Number(n)) ? null : Math.max(0, Math.round(Number(n)));
    return {
      name: String(it.name || "Comida"),
      grams,
      measure: String(it.measure ?? ""),
      kcal: Math.max(0, Math.round(Number(it.kcal) || 0)),
      proteinG: num(it.proteinG),
      carbsG: num(it.carbsG),
      fatG: num(it.fatG),
      estimated: true,
      gramsByUser,
    };
  });
  const sum = (pick: (i: FoodItem) => number | null): number | null => {
    let total = 0;
    let any = false;
    for (const i of fixed) {
      const v = pick(i);
      if (v != null) {
        total += v;
        any = true;
      }
    }
    return any ? total : null;
  };
  return {
    items: fixed,
    calories: fixed.reduce((acc, i) => acc + i.kcal, 0),
    proteinG: sum((i) => i.proteinG),
    carbsG: sum((i) => i.carbsG),
    fatG: sum((i) => i.fatG),
  };
}

// Una porción es EXACTA solo cuando se cumplen las dos cosas:
// el alimento está en la tabla fija y los gramos los escribió la
// persona. Con el peso que estimó la foto, aunque el alimento
// esté en la tabla, es un aproximado (la foto no pesa la comida);
// y si el alimento no está en la tabla, también es aproximado
// aunque la persona ponga los gramos, porque las kcal vienen de
// la estimación de la IA. Función pura para probarla y para que
// el cliente muestre la misma etiqueta que el servidor.
export function itemIsExact(item: FoodItem): boolean {
  return !item.estimated && item.gramsByUser;
}

// Cálculo directo desde el detalle escrito, SIN llamar a la IA:
// cuando la persona escribe cada alimento con sus gramos ("200
// gramos de arroz blanco con 150 gramos de pechuga de pollo
// asada"), el servidor detecta cada alimento de la tabla y sus
// gramos en el texto y suma sus kcal. Es determinista y exacto,
// no gasta cuota y no depende de que la IA responda. Solo se usa
// cuando el texto queda explicado por completo con porciones con
// gramos de alimentos de la tabla (más conectores y palabras de
// preparación); si hay un alimento sin gramos, un alimento fuera
// de la tabla, un número suelto o texto que no se entiende,
// devuelve null y el detalle va a la IA. Función pura para
// probarla.
const GRAMS_PATTERN =
  /(\d+(?:[.,]\d+)?)\s*(gramos?|grs?\.?|g)\b\s*(?:de\s+)?([a-z][a-z ]*?)(?=\s*(?:,|;|\+|\by\b|\bcon\b|(?:\d+(?:[.,]\d+)?)\s*(?:gramos?|grs?\.?|g)\b|$))/g;

// Conectores y palabras de preparación que pueden quedar sueltas
// en el texto sin cambiar las calorías de forma relevante ("al
// vapor", "asada", "con sal"): no bloquean el cálculo directo.
const FILLER_WORDS = new Set([
  "con", "y", "de", "al", "a", "la", "el", "los", "las", "en", "del",
  "asado", "asada", "asados", "asadas",
  "cocido", "cocida", "cocidos", "cocidas",
  "hervido", "hervida", "hervidos", "hervidas",
  "plancha", "vapor", "horno", "frito", "frita", "fritos", "fritas",
  "crudo", "cruda", "crudos", "crudas",
  "dorado", "dorada", "dorados", "doradas",
  "salteado", "salteada", "guisado", "guisada",
  "rostizado", "rostizada", "ahumado", "ahumada",
  "molido", "molida", "picado", "picada",
  "entero", "entera", "enteros", "enteras",
  "trozo", "trozos", "rebanada", "rebanadas", "pieza", "piezas",
  "sal", "pimienta", "ajo", "limon", "chile", "oregano", "comino",
]);

export function estimateFromWrittenDetail(detail: string): FoodEstimate | null {
  const text = normalizeFoodName(detail);
  if (!text) return null;
  const matches = [...text.matchAll(GRAMS_PATTERN)];
  if (matches.length === 0) return null;
  const rawItems: RawFoodItem[] = [];
  for (const m of matches) {
    const grams = Number((m[1] ?? "").replace(",", "."));
    if (!Number.isFinite(grams) || grams <= 0 || grams > 2000) return null;
    const name = (m[3] ?? "").trim();
    if (!name) return null;
    const entry = lookupFood(name);
    if (!entry) return null;
    rawItems.push({
      name: entry.label,
      grams,
      measure: `${Math.round(grams)} g`,
      gramsByUser: true,
    });
  }
  // Lo que queda del texto tras quitar las porciones: solo se
  // permiten conectores y palabras de preparación. Cualquier otro
  // resto (un alimento sin gramos, un número suelto, texto no
  // entendido) manda el detalle a la IA. Lo que va antes de la
  // primera porción es el nombre del platillo y no se revisa.
  const firstEnd = (matches[0].index ?? 0) + matches[0][0].length;
  let rest = text.slice(firstEnd);
  for (const m of matches.slice(1)) rest = rest.replace(m[0], " ");
  const tokens = rest.split(/[^a-z0-9]+/).filter(Boolean);
  for (const tok of tokens) {
    if (/^\d/.test(tok)) return null;
    if (FILLER_WORDS.has(tok)) continue;
    return null;
  }
  const computed = applyFixedTable(rawItems);
  return {
    dish: computed.items.map((i) => i.name).join(" con "),
    items: computed.items,
    calories: computed.calories,
    proteinG: computed.proteinG,
    carbsG: computed.carbsG,
    fatG: computed.fatG,
    notes: "Calculado directo con la tabla, con los gramos que escribiste.",
    cached: false,
  };
}

// Clave del caché: hash SHA-256 de los bytes de la imagen (en
// base64, tal como llegan) + el detalle escrito normalizado. La
// misma foto con el mismo detalle da siempre la misma clave.
export function foodEstimateCacheKey(
  imageBase64?: string,
  detail?: string,
): string {
  return createHash("sha256")
    .update(`${imageBase64 ?? ""}\n${(detail ?? "").trim().toLowerCase()}`)
    .digest("hex");
}

// Almacén del caché: la implementación real (Postgres, tabla
// food_estimates_cache, migración 0019) está en
// createServerFoodEstimateStore; en las pruebas se usa un doble
// en memoria con esta misma forma.
export interface FoodEstimateStore {
  get(key: string): Promise<FoodEstimate | null>;
  put(key: string, estimate: FoodEstimate): Promise<void>;
}

// Almacén real: el resultado JSON en Postgres. La base se importa
// en diferido para que este módulo se pueda importar en pruebas
// sin DATABASE_URL.
export async function createServerFoodEstimateStore(): Promise<FoodEstimateStore> {
  const { db } = await import("../db.js");
  return {
    async get(key) {
      const rows = await db
        .select()
        .from(foodEstimatesCache)
        .where(eq(foodEstimatesCache.key, key))
        .limit(1);
      if (rows.length === 0) return null;
      return (rows[0].result as unknown as FoodEstimate) ?? null;
    },
    async put(key, estimate) {
      const stored: FoodEstimate = { ...estimate, cached: false };
      await db
        .insert(foodEstimatesCache)
        .values({ key, result: stored })
        .onConflictDoNothing();
    },
  };
}

// El almacén real se crea una sola vez; si la creación falla, se
// reintenta en la siguiente petición (no se queda roto para
// siempre). Si no hay almacén, el análisis se hace directo, sin
// caché.
let storePromise: Promise<FoodEstimateStore> | null = null;
export function serverFoodEstimateStore(): Promise<FoodEstimateStore> {
  if (!storePromise) {
    storePromise = createServerFoodEstimateStore().catch((err) => {
      storePromise = null;
      throw err;
    });
  }
  return storePromise;
}
