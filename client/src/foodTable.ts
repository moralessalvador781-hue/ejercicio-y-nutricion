// Tabla fija de composición por 100 g para la foto de comida,
// ESPEJO de server/src/services/foodEstimate.ts (FOOD_TABLE).
// Vive aquí para que, cuando la persona escribe los gramos exactos
// de una porción, las kcal se recalculen exactas al momento, sin
// esperar al servidor. El servidor vuelve a calcular con SU tabla
// al guardar, así que su tabla manda; el test
// scripts/test-food-estimate.ts verifica que las dos tablas sean
// idénticas, para que nunca se desfasen.
//
// Valores de referencia tipo USDA por 100 g: kcal, proteína,
// carbohidratos y grasa. `keywords` son las formas en que puede
// aparecer el alimento en la respuesta de la IA (sin tildes, en
// minúsculas).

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

export function normalizeFoodName(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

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

// Misma matemática que el servidor: gramos × tabla / 100 para los
// alimentos de la tabla; si no está en la tabla, se quedan las kcal
// que trae el ítem y queda marcado como estimado. El total es la
// suma de las porciones.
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

// Una porción es EXACTA solo cuando el alimento está en la tabla
// fija y los gramos los escribió la persona. Con el peso que
// estimó la foto, es un aproximado.
export function itemIsExact(item: FoodItem): boolean {
  return !item.estimated && item.gramsByUser;
}
