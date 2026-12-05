// Platillos de cocina India, generados por scripts/gen-dishes.py.
// NO editar a mano: se regeneran con: python3 scripts/gen-dishes.py
import type { DishRecipe } from "./diet";

export const DISHES_IN: DishRecipe[] = [
  {
    id: "in-curry-tikka-masala-pollo",
    name: "Curry tikka masala de pollo",
    keywords: ["curry", "tikka masala", "pollo", "indio"],
    blurb: "Curry indio tikka masala con pollo, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-tikka-masala-res",
    name: "Curry tikka masala de res",
    keywords: ["curry", "tikka masala", "res", "indio"],
    blurb: "Curry indio tikka masala con res, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Res a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-tikka-masala-cordero",
    name: "Curry tikka masala de cordero",
    keywords: ["curry", "tikka masala", "cordero", "indio"],
    blurb: "Curry indio tikka masala con cordero, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Cordero a la plancha", amount: 120, unit: "g", kcal: 264, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Cordero a la plancha", short: "cordero" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-tikka-masala-garbanzos",
    name: "Curry tikka masala de garbanzos",
    keywords: ["curry", "tikka masala", "garbanzos", "indio"],
    blurb: "Curry indio tikka masala con garbanzos, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 1, unit: "taza", kcal: 270, proteinG: 15, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-tikka-masala-camaron",
    name: "Curry tikka masala de camarón",
    keywords: ["curry", "tikka masala", "camarón", "indio"],
    blurb: "Curry indio tikka masala con camarón, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Camarones", amount: 120, unit: "g", kcal: 120, proteinG: 28.8, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-tikka-masala-tofu",
    name: "Curry tikka masala de tofu",
    keywords: ["curry", "tikka masala", "tofu", "indio"],
    blurb: "Curry indio tikka masala con tofu, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Tofu a la plancha", amount: 150, unit: "g", kcal: 120, proteinG: 12.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-butter-pollo",
    name: "Curry butter de pollo",
    keywords: ["curry", "butter", "pollo", "indio"],
    blurb: "Curry indio butter con pollo, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-butter-res",
    name: "Curry butter de res",
    keywords: ["curry", "butter", "res", "indio"],
    blurb: "Curry indio butter con res, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Res a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-butter-cordero",
    name: "Curry butter de cordero",
    keywords: ["curry", "butter", "cordero", "indio"],
    blurb: "Curry indio butter con cordero, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Cordero a la plancha", amount: 120, unit: "g", kcal: 264, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Cordero a la plancha", short: "cordero" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-butter-garbanzos",
    name: "Curry butter de garbanzos",
    keywords: ["curry", "butter", "garbanzos", "indio"],
    blurb: "Curry indio butter con garbanzos, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 1, unit: "taza", kcal: 270, proteinG: 15, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-butter-camaron",
    name: "Curry butter de camarón",
    keywords: ["curry", "butter", "camarón", "indio"],
    blurb: "Curry indio butter con camarón, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Camarones", amount: 120, unit: "g", kcal: 120, proteinG: 28.8, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-butter-tofu",
    name: "Curry butter de tofu",
    keywords: ["curry", "butter", "tofu", "indio"],
    blurb: "Curry indio butter con tofu, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Tofu a la plancha", amount: 150, unit: "g", kcal: 120, proteinG: 12.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-korma-pollo",
    name: "Curry korma de pollo",
    keywords: ["curry", "korma", "pollo", "indio"],
    blurb: "Curry indio korma con pollo, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-korma-res",
    name: "Curry korma de res",
    keywords: ["curry", "korma", "res", "indio"],
    blurb: "Curry indio korma con res, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Res a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-korma-cordero",
    name: "Curry korma de cordero",
    keywords: ["curry", "korma", "cordero", "indio"],
    blurb: "Curry indio korma con cordero, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Cordero a la plancha", amount: 120, unit: "g", kcal: 264, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Cordero a la plancha", short: "cordero" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-korma-garbanzos",
    name: "Curry korma de garbanzos",
    keywords: ["curry", "korma", "garbanzos", "indio"],
    blurb: "Curry indio korma con garbanzos, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 1, unit: "taza", kcal: 270, proteinG: 15, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-korma-camaron",
    name: "Curry korma de camarón",
    keywords: ["curry", "korma", "camarón", "indio"],
    blurb: "Curry indio korma con camarón, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Camarones", amount: 120, unit: "g", kcal: 120, proteinG: 28.8, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-korma-tofu",
    name: "Curry korma de tofu",
    keywords: ["curry", "korma", "tofu", "indio"],
    blurb: "Curry indio korma con tofu, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Tofu a la plancha", amount: 150, unit: "g", kcal: 120, proteinG: 12.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-vindaloo-pollo",
    name: "Curry vindaloo de pollo",
    keywords: ["curry", "vindaloo", "pollo", "indio"],
    blurb: "Curry indio vindaloo con pollo, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-vindaloo-res",
    name: "Curry vindaloo de res",
    keywords: ["curry", "vindaloo", "res", "indio"],
    blurb: "Curry indio vindaloo con res, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Res a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-vindaloo-cordero",
    name: "Curry vindaloo de cordero",
    keywords: ["curry", "vindaloo", "cordero", "indio"],
    blurb: "Curry indio vindaloo con cordero, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Cordero a la plancha", amount: 120, unit: "g", kcal: 264, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Cordero a la plancha", short: "cordero" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-vindaloo-garbanzos",
    name: "Curry vindaloo de garbanzos",
    keywords: ["curry", "vindaloo", "garbanzos", "indio"],
    blurb: "Curry indio vindaloo con garbanzos, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 1, unit: "taza", kcal: 270, proteinG: 15, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-vindaloo-camaron",
    name: "Curry vindaloo de camarón",
    keywords: ["curry", "vindaloo", "camarón", "indio"],
    blurb: "Curry indio vindaloo con camarón, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Camarones", amount: 120, unit: "g", kcal: 120, proteinG: 28.8, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-vindaloo-tofu",
    name: "Curry vindaloo de tofu",
    keywords: ["curry", "vindaloo", "tofu", "indio"],
    blurb: "Curry indio vindaloo con tofu, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Tofu a la plancha", amount: 150, unit: "g", kcal: 120, proteinG: 12.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-madras-pollo",
    name: "Curry madras de pollo",
    keywords: ["curry", "madras", "pollo", "indio"],
    blurb: "Curry indio madras con pollo, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-madras-res",
    name: "Curry madras de res",
    keywords: ["curry", "madras", "res", "indio"],
    blurb: "Curry indio madras con res, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Res a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-madras-cordero",
    name: "Curry madras de cordero",
    keywords: ["curry", "madras", "cordero", "indio"],
    blurb: "Curry indio madras con cordero, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Cordero a la plancha", amount: 120, unit: "g", kcal: 264, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Cordero a la plancha", short: "cordero" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-madras-garbanzos",
    name: "Curry madras de garbanzos",
    keywords: ["curry", "madras", "garbanzos", "indio"],
    blurb: "Curry indio madras con garbanzos, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 1, unit: "taza", kcal: 270, proteinG: 15, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-madras-camaron",
    name: "Curry madras de camarón",
    keywords: ["curry", "madras", "camarón", "indio"],
    blurb: "Curry indio madras con camarón, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Camarones", amount: 120, unit: "g", kcal: 120, proteinG: 28.8, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "in-curry-madras-tofu",
    name: "Curry madras de tofu",
    keywords: ["curry", "madras", "tofu", "indio"],
    blurb: "Curry indio madras con tofu, arroz y pan naan.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Tofu a la plancha", amount: 150, unit: "g", kcal: 120, proteinG: 12.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "biryani-pollo",
    name: "Biryani de pollo",
    keywords: ["biryani", "pollo", "arroz"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Pollo cocido", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Almendras", amount: 10, unit: "g", kcal: 58, proteinG: 2.1, group: "Grasas buenas", role: "grasa", dish: "Almendras", short: "almendras", maxAmount: 30 }
    ],
  },
  {
    id: "biryani-res",
    name: "Biryani de res",
    keywords: ["biryani", "res", "arroz"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Res guisada", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res guisada", short: "res" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" }
    ],
  },
  {
    id: "biryani-cordero",
    name: "Biryani de cordero",
    keywords: ["biryani", "cordero", "arroz"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Cordero a la plancha", amount: 120, unit: "g", kcal: 264, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Cordero a la plancha", short: "cordero" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" }
    ],
  },
  {
    id: "biryani-verduras",
    name: "Biryani de verduras",
    keywords: ["biryani", "verduras", "arroz"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 1, unit: "taza", kcal: 270, proteinG: 15, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Zanahoria y calabaza", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "tandoori-pollo",
    name: "Pollo tandoori",
    keywords: ["tandoori", "pollo"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "tandoori-camaron",
    name: "Camarón tandoori",
    keywords: ["tandoori", "camarón"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Camarones", amount: 120, unit: "g", kcal: 120, proteinG: 28.8, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "tandoori-tofu",
    name: "Tofu tandoori",
    keywords: ["tandoori", "tofu"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Tofu a la plancha", amount: 150, unit: "g", kcal: 120, proteinG: 12.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "naan-pollo",
    name: "Naan con pollo",
    keywords: ["naan", "pollo"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "naan-queso",
    name: "Naan con queso",
    keywords: ["naan", "queso"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Queso mozzarella", amount: 60, unit: "g", kcal: 168, proteinG: 13.2, group: "Lácteos", role: "proteina", dish: "Queso mozzarella", short: "mozzarella", maxAmount: 80 },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 },
      { label: "Espinaca", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" }
    ],
  },
  {
    id: "samosa-pollo",
    name: "Samosa de pollo",
    keywords: ["samosa", "pollo"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Chícharos", amount: 0.25, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Chícharos", short: "chícharos" },
      { label: "Masa de samosa", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "samosa-papa",
    name: "Samosa de papa",
    keywords: ["samosa", "papa"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Queso panela", amount: 40, unit: "g", kcal: 106, proteinG: 9.2, group: "Lácteos", role: "proteina", dish: "Queso panela", short: "queso panela", maxAmount: 80 },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Chícharos", amount: 0.25, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Chícharos", short: "chícharos" },
      { label: "Masa de samosa", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" }
    ],
  },
  {
    id: "dal",
    name: "Dal",
    keywords: ["dal", "lentejas"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Lentejas cocidas", amount: 1, unit: "taza", kcal: 230, proteinG: 18, group: "Proteínas", role: "proteina", dish: "Lentejas cocidas", short: "lentejas", maxAmount: 1.5 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" }
    ],
  },
  {
    id: "dal-pollo",
    name: "Dal con pollo",
    keywords: ["dal", "lentejas", "pollo"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Pollo cocido", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Lentejas cocidas", amount: 0.5, unit: "taza", kcal: 115, proteinG: 9.0, group: "Proteínas", role: "proteina", dish: "Lentejas cocidas", short: "lentejas", maxAmount: 1.5 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "paneer-tikka",
    name: "Paneer tikka",
    keywords: ["paneer", "queso"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Queso panela", amount: 100, unit: "g", kcal: 265, proteinG: 23.0, group: "Lácteos", role: "proteina", dish: "Queso panela", short: "queso panela", maxAmount: 80 },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "palak-paneer",
    name: "Palak paneer",
    keywords: ["palak", "espinaca", "queso"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Queso panela", amount: 100, unit: "g", kcal: 265, proteinG: 23.0, group: "Lácteos", role: "proteina", dish: "Queso panela", short: "queso panela", maxAmount: 80 },
      { label: "Espinaca", amount: 2, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" }
    ],
  },
  {
    id: "chana-masala",
    name: "Chana masala",
    keywords: ["chana", "garbanzos"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 1, unit: "taza", kcal: 270, proteinG: 15, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" }
    ],
  },
  {
    id: "aloo-gobi",
    name: "Aloo gobi",
    keywords: ["aloo", "papa", "coliflor"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Queso panela", amount: 60, unit: "g", kcal: 159, proteinG: 13.8, group: "Lácteos", role: "proteina", dish: "Queso panela", short: "queso panela", maxAmount: 80 },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Coliflor", amount: 1, unit: "taza", kcal: 25, proteinG: 2, group: "Verduras", role: "verdura", dish: "Coliflor", short: "coliflor" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "dosa-papa",
    name: "Dosa de papa",
    keywords: ["dosa", "papa"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Queso panela", amount: 40, unit: "g", kcal: 106, proteinG: 9.2, group: "Lácteos", role: "proteina", dish: "Queso panela", short: "queso panela", maxAmount: 80 },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Masa de dosa", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Chícharos", amount: 0.25, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Chícharos", short: "chícharos" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "dosa-pollo",
    name: "Dosa de pollo",
    keywords: ["dosa", "pollo"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Masa de dosa", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "kebab-indio",
    name: "Kebab indio",
    keywords: ["kebab", "res"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Res a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "seekh-kebab",
    name: "Seekh kebab",
    keywords: ["kebab", "cordero"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Cordero a la plancha", amount: 120, unit: "g", kcal: 264, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Cordero a la plancha", short: "cordero" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "rogan-josh",
    name: "Rogan josh",
    keywords: ["rogan josh", "cordero"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Cordero a la plancha", amount: 120, unit: "g", kcal: 264, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Cordero a la plancha", short: "cordero" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" }
    ],
  },
  {
    id: "jalfrezi-pollo",
    name: "Jalfrezi de pollo",
    keywords: ["jalfrezi", "pollo"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "pasanda-pollo",
    name: "Pasanda de pollo",
    keywords: ["pasanda", "pollo"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 },
      { label: "Almendras", amount: 10, unit: "g", kcal: 58, proteinG: 2.1, group: "Grasas buenas", role: "grasa", dish: "Almendras", short: "almendras", maxAmount: 30 }
    ],
  },
  {
    id: "kofta",
    name: "Kofta en salsa",
    keywords: ["kofta", "res"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Res molida magra", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "thali",
    name: "Thali",
    keywords: ["thali", "indio"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Pollo cocido", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Lentejas cocidas", amount: 0.5, unit: "taza", kcal: 115, proteinG: 9.0, group: "Proteínas", role: "proteina", dish: "Lentejas cocidas", short: "lentejas", maxAmount: 1.5 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Verduras cocidas", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Verduras cocidas", short: "verduras" }
    ],
  },
  {
    id: "sopa-lentejas-in",
    name: "Sopa de lentejas india",
    keywords: ["sopa", "lentejas", "india"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Lentejas cocidas", amount: 1, unit: "taza", kcal: 230, proteinG: 18, group: "Proteínas", role: "proteina", dish: "Lentejas cocidas", short: "lentejas", maxAmount: 1.5 },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "ensalada-kachumber",
    name: "Ensalada kachumber",
    keywords: ["ensalada", "kachumber"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Queso panela", amount: 60, unit: "g", kcal: 159, proteinG: 13.8, group: "Lácteos", role: "proteina", dish: "Queso panela", short: "queso panela", maxAmount: 80 },
      { label: "Pepino", amount: 1, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "arroz-pilaf",
    name: "Arroz pilaf",
    keywords: ["arroz", "pilaf"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Pollo cocido", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Almendras", amount: 10, unit: "g", kcal: 58, proteinG: 2.1, group: "Grasas buenas", role: "grasa", dish: "Almendras", short: "almendras", maxAmount: 30 }
    ],
  },
  {
    id: "sambar",
    name: "Sambar",
    keywords: ["sambar", "lentejas"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Lentejas cocidas", amount: 1, unit: "taza", kcal: 230, proteinG: 18, group: "Proteínas", role: "proteina", dish: "Lentejas cocidas", short: "lentejas", maxAmount: 1.5 },
      { label: "Zanahoria y calabaza", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "uttapam",
    name: "Uttapam",
    keywords: ["uttapam", "tortita"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Queso panela", amount: 40, unit: "g", kcal: 106, proteinG: 9.2, group: "Lácteos", role: "proteina", dish: "Queso panela", short: "queso panela", maxAmount: 80 },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Masa de uttapam", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" }
    ],
  },
  {
    id: "idli",
    name: "Idli con sambar",
    keywords: ["idli", "arroz"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Lentejas cocidas", amount: 0.5, unit: "taza", kcal: 115, proteinG: 9.0, group: "Proteínas", role: "proteina", dish: "Lentejas cocidas", short: "lentejas", maxAmount: 1.5 },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Masa de idli", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Zanahoria y calabaza", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" }
    ],
  },
  {
    id: "vada-pav",
    name: "Vada pav",
    keywords: ["vada", "lentejas", "pan"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Lentejas cocidas", amount: 0.5, unit: "taza", kcal: 115, proteinG: 9.0, group: "Proteínas", role: "proteina", dish: "Lentejas cocidas", short: "lentejas", maxAmount: 1.5 },
      { label: "Pan para hamburguesa", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Pan para hamburguesa", short: "pan" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" }
    ],
  },
  {
    id: "chicken-65",
    name: "Chicken 65",
    keywords: ["pollo", "chicken 65"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Pollo empanizado", amount: 120, unit: "g", kcal: 258, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Pollo empanizado", short: "pollo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" },
      { label: "Chile jalapeño", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Chile jalapeño", short: "chile" }
    ],
  },
  {
    id: "fish-moilee",
    name: "Fish moilee",
    keywords: ["pescado", "moilee", "coco"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Leche de coco", amount: 0.25, unit: "taza", kcal: 38, proteinG: 0.2, group: "Grasas buenas", role: "grasa", dish: "Leche de coco", short: "coco" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "egg-curry",
    name: "Egg curry",
    keywords: ["huevo", "curry"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" }
    ],
  },
  {
    id: "bhindi",
    name: "Bhindi masala",
    keywords: ["bhindi", "ejotes"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Queso panela", amount: 60, unit: "g", kcal: 159, proteinG: 13.8, group: "Lácteos", role: "proteina", dish: "Queso panela", short: "queso panela", maxAmount: 80 },
      { label: "Ejotes", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Ejotes", short: "ejotes" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "mulligatawny",
    name: "Sopa mulligatawny",
    keywords: ["sopa", "mulligatawny", "pollo"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Pollo cocido", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Lentejas cocidas", amount: 0.5, unit: "taza", kcal: 115, proteinG: 9.0, group: "Proteínas", role: "proteina", dish: "Lentejas cocidas", short: "lentejas", maxAmount: 1.5 },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" }
    ],
  },
  {
    id: "pav-bhaji",
    name: "Pav bhaji",
    keywords: ["pav bhaji", "verduras"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Queso panela", amount: 60, unit: "g", kcal: 159, proteinG: 13.8, group: "Lácteos", role: "proteina", dish: "Queso panela", short: "queso panela", maxAmount: 80 },
      { label: "Verduras cocidas", amount: 1, unit: "taza", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Verduras cocidas", short: "verduras" },
      { label: "Pan para hamburguesa", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Pan para hamburguesa", short: "pan" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "rasam",
    name: "Rasam",
    keywords: ["rasam", "sopa", "lentejas"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Lentejas cocidas", amount: 0.5, unit: "taza", kcal: 115, proteinG: 9.0, group: "Proteínas", role: "proteina", dish: "Lentejas cocidas", short: "lentejas", maxAmount: 1.5 },
      { label: "Jitomate", amount: 1, unit: "taza", kcal: 15, proteinG: 1, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "upma",
    name: "Upma",
    keywords: ["upma", "sémola"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Queso panela", amount: 40, unit: "g", kcal: 106, proteinG: 9.2, group: "Lácteos", role: "proteina", dish: "Queso panela", short: "queso panela", maxAmount: 80 },
      { label: "Sémola", amount: 0.5, unit: "taza", kcal: 75, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Avena cocida", short: "avena" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Chícharos", amount: 0.25, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Chícharos", short: "chícharos" }
    ],
  },
  {
    id: "poha",
    name: "Poha",
    keywords: ["poha", "arroz"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Queso panela", amount: 40, unit: "g", kcal: 106, proteinG: 9.2, group: "Lácteos", role: "proteina", dish: "Queso panela", short: "queso panela", maxAmount: 80 },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Chícharos", amount: 0.25, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Chícharos", short: "chícharos" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "baingan-bharta",
    name: "Baingan bharta",
    keywords: ["berenjena", "bharta"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Queso panela", amount: 60, unit: "g", kcal: 159, proteinG: 13.8, group: "Lácteos", role: "proteina", dish: "Queso panela", short: "queso panela", maxAmount: 80 },
      { label: "Berenjena", amount: 1, unit: "taza", kcal: 20, proteinG: 1, group: "Verduras", role: "verdura", dish: "Berenjena", short: "berenjena" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "tikka-pollo-in",
    name: "Pollo tikka",
    keywords: ["tikka", "pollo"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "malai-kofta",
    name: "Malai kofta",
    keywords: ["kofta", "queso"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Queso panela", amount: 80, unit: "g", kcal: 212, proteinG: 18.4, group: "Lácteos", role: "proteina", dish: "Queso panela", short: "queso panela", maxAmount: 80 },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Crema", amount: 1, unit: "cda", kcal: 50, proteinG: 0.5, group: "Lácteos", role: "extra", dish: "Crema", short: "crema" }
    ],
  },
  {
    id: "saag-pollo",
    name: "Saag de pollo",
    keywords: ["saag", "espinaca", "pollo"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Pollo cocido", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Espinaca", amount: 2, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" }
    ],
  },
  {
    id: "keema",
    name: "Keema",
    keywords: ["keema", "res"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Res molida magra", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Chícharos", amount: 0.25, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Chícharos", short: "chícharos" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" }
    ],
  },
  {
    id: "fish-curry-in",
    name: "Fish curry",
    keywords: ["curry", "pescado"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Leche de coco", amount: 0.25, unit: "taza", kcal: 38, proteinG: 0.2, group: "Grasas buenas", role: "grasa", dish: "Leche de coco", short: "coco" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "prawn-curry-in",
    name: "Prawn curry",
    keywords: ["curry", "camarón"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Camarones", amount: 120, unit: "g", kcal: 120, proteinG: 28.8, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Leche de coco", amount: 0.25, unit: "taza", kcal: 38, proteinG: 0.2, group: "Grasas buenas", role: "grasa", dish: "Leche de coco", short: "coco" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "aloo-matar",
    name: "Aloo matar",
    keywords: ["papa", "chícharos"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Queso panela", amount: 60, unit: "g", kcal: 159, proteinG: 13.8, group: "Lácteos", role: "proteina", dish: "Queso panela", short: "queso panela", maxAmount: 80 },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Chícharos", amount: 0.5, unit: "taza", kcal: 30, proteinG: 2.0, group: "Verduras", role: "verdura", dish: "Chícharos", short: "chícharos" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "navratan-korma",
    name: "Navratan korma",
    keywords: ["korma", "verduras"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Queso panela", amount: 60, unit: "g", kcal: 159, proteinG: 13.8, group: "Lácteos", role: "proteina", dish: "Queso panela", short: "queso panela", maxAmount: 80 },
      { label: "Verduras cocidas", amount: 1, unit: "taza", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Verduras cocidas", short: "verduras" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Almendras", amount: 10, unit: "g", kcal: 58, proteinG: 2.1, group: "Grasas buenas", role: "grasa", dish: "Almendras", short: "almendras", maxAmount: 30 }
    ],
  },
  {
    id: "dhansak",
    name: "Dhansak",
    keywords: ["dhansak", "cordero", "lentejas"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Cordero a la plancha", amount: 100, unit: "g", kcal: 220, proteinG: 25.0, group: "Proteínas", role: "proteina", dish: "Cordero a la plancha", short: "cordero" },
      { label: "Lentejas cocidas", amount: 0.5, unit: "taza", kcal: 115, proteinG: 9.0, group: "Proteínas", role: "proteina", dish: "Lentejas cocidas", short: "lentejas", maxAmount: 1.5 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "in-samosa-verduras",
    name: "Samosa de verduras",
    keywords: ["samosa", "verduras"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Queso panela", amount: 40, unit: "g", kcal: 106, proteinG: 9.2, group: "Lácteos", role: "proteina", dish: "Queso panela", short: "queso panela", maxAmount: 80 },
      { label: "Verduras cocidas", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Verduras cocidas", short: "verduras" },
      { label: "Masa de samosa", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Chícharos", amount: 0.25, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Chícharos", short: "chícharos" }
    ],
  },
  {
    id: "in-curry-huevo",
    name: "Curry de huevo",
    keywords: ["curry", "huevo"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" }
    ],
  },
  {
    id: "in-pollo-mantequilla",
    name: "Pollo a la mantequilla",
    keywords: ["pollo", "mantequilla"],
    blurb: "Plato indio casero.",
    cuisine: "in",
    countries: ["IN"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Crema", amount: 1, unit: "cda", kcal: 50, proteinG: 0.5, group: "Lácteos", role: "extra", dish: "Crema", short: "crema" },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" }
    ],
  }
];
