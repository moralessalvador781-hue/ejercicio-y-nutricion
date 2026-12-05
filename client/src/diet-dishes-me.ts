// Platillos de cocina Medio Oriente, generados por scripts/gen-dishes.py.
// NO editar a mano: se regeneran con: python3 scripts/gen-dishes.py
import type { DishRecipe } from "./diet";

export const DISHES_ME: DishRecipe[] = [
  {
    id: "hummus-clasico",
    name: "Hummus clásico",
    keywords: ["hummus"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Hummus", amount: 0.5, unit: "taza", kcal: 160, proteinG: 4.0, group: "Proteínas", role: "proteina", dish: "Hummus", short: "hummus", maxAmount: 1 },
      { label: "Garbanzos cocidos", amount: 0.5, unit: "taza", kcal: 135, proteinG: 7.5, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" }
    ],
  },
  {
    id: "hummus-pollo-me",
    name: "Hummus con pollo árabe",
    keywords: ["hummus", "pollo"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Hummus", amount: 0.25, unit: "taza", kcal: 80, proteinG: 2.0, group: "Proteínas", role: "proteina", dish: "Hummus", short: "hummus", maxAmount: 1 },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" }
    ],
  },
  {
    id: "hummus-res-me",
    name: "Hummus con res",
    keywords: ["hummus", "res"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Res a la plancha", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Hummus", amount: 0.25, unit: "taza", kcal: 80, proteinG: 2.0, group: "Proteínas", role: "proteina", dish: "Hummus", short: "hummus", maxAmount: 1 },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" }
    ],
  },
  {
    id: "hummus-camaron-me",
    name: "Hummus con camarón",
    keywords: ["hummus", "camarón"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Camarones", amount: 100, unit: "g", kcal: 100, proteinG: 24.0, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Hummus", amount: 0.25, unit: "taza", kcal: 80, proteinG: 2.0, group: "Proteínas", role: "proteina", dish: "Hummus", short: "hummus", maxAmount: 1 },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" }
    ],
  },
  {
    id: "falafel-me",
    name: "Falafel",
    keywords: ["falafel"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 1, unit: "taza", kcal: 270, proteinG: 15, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Lechuga y jitomate", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Tzatziki", amount: 0.25, unit: "taza", kcal: 30, proteinG: 1.5, group: "Lácteos", role: "extra", dish: "Tzatziki", short: "tzatziki", maxAmount: 1 }
    ],
  },
  {
    id: "falafel-pollo-me",
    name: "Falafel con pollo",
    keywords: ["falafel", "pollo"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Garbanzos cocidos", amount: 0.5, unit: "taza", kcal: 135, proteinG: 7.5, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "falafel-huevo-me",
    name: "Falafel con huevo",
    keywords: ["falafel", "huevo"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Garbanzos cocidos", amount: 1, unit: "taza", kcal: 270, proteinG: 15, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "shawarma-pollo-me",
    name: "Shawarma de pollo árabe",
    keywords: ["shawarma", "pollo"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Tzatziki", amount: 0.25, unit: "taza", kcal: 30, proteinG: 1.5, group: "Lácteos", role: "extra", dish: "Tzatziki", short: "tzatziki", maxAmount: 1 },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "shawarma-res-me",
    name: "Shawarma de res",
    keywords: ["shawarma", "res"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Res a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Tzatziki", amount: 0.25, unit: "taza", kcal: 30, proteinG: 1.5, group: "Lácteos", role: "extra", dish: "Tzatziki", short: "tzatziki", maxAmount: 1 },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "shawarma-cordero-me",
    name: "Shawarma de cordero",
    keywords: ["shawarma", "cordero"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Cordero a la plancha", amount: 120, unit: "g", kcal: 264, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Cordero a la plancha", short: "cordero" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Tzatziki", amount: 0.25, unit: "taza", kcal: 30, proteinG: 1.5, group: "Lácteos", role: "extra", dish: "Tzatziki", short: "tzatziki", maxAmount: 1 },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "shawarma-mixto-me",
    name: "Shawarma mixto",
    keywords: ["shawarma", "mixto"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 60, unit: "g", kcal: 99, proteinG: 18.6, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Res a la plancha", amount: 60, unit: "g", kcal: 126, proteinG: 17.4, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "kebab-res-me",
    name: "Kebab de res",
    keywords: ["kebab", "res"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Res a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Tzatziki", amount: 0.25, unit: "taza", kcal: 30, proteinG: 1.5, group: "Lácteos", role: "extra", dish: "Tzatziki", short: "tzatziki", maxAmount: 1 }
    ],
  },
  {
    id: "kebab-pollo-me",
    name: "Kebab de pollo",
    keywords: ["kebab", "pollo"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Tzatziki", amount: 0.25, unit: "taza", kcal: 30, proteinG: 1.5, group: "Lácteos", role: "extra", dish: "Tzatziki", short: "tzatziki", maxAmount: 1 }
    ],
  },
  {
    id: "kebab-cordero-me",
    name: "Kebab de cordero",
    keywords: ["kebab", "cordero"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Cordero a la plancha", amount: 120, unit: "g", kcal: 264, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Cordero a la plancha", short: "cordero" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Tzatziki", amount: 0.25, unit: "taza", kcal: 30, proteinG: 1.5, group: "Lácteos", role: "extra", dish: "Tzatziki", short: "tzatziki", maxAmount: 1 }
    ],
  },
  {
    id: "kebab-camaron-me",
    name: "Kebab de camarón",
    keywords: ["kebab", "camarón"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Camarones", amount: 120, unit: "g", kcal: 120, proteinG: 28.8, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Tzatziki", amount: 0.25, unit: "taza", kcal: 30, proteinG: 1.5, group: "Lácteos", role: "extra", dish: "Tzatziki", short: "tzatziki", maxAmount: 1 }
    ],
  },
  {
    id: "kofta-res-me",
    name: "Kofta de res",
    keywords: ["kofta", "res"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Res molida magra", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Tzatziki", amount: 0.25, unit: "taza", kcal: 30, proteinG: 1.5, group: "Lácteos", role: "extra", dish: "Tzatziki", short: "tzatziki", maxAmount: 1 }
    ],
  },
  {
    id: "kofta-pollo-me",
    name: "Kofta de pollo",
    keywords: ["kofta", "pollo"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Tzatziki", amount: 0.25, unit: "taza", kcal: 30, proteinG: 1.5, group: "Lácteos", role: "extra", dish: "Tzatziki", short: "tzatziki", maxAmount: 1 }
    ],
  },
  {
    id: "kofta-cordero-me",
    name: "Kofta de cordero",
    keywords: ["kofta", "cordero"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Cordero a la plancha", amount: 120, unit: "g", kcal: 264, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Cordero a la plancha", short: "cordero" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Tzatziki", amount: 0.25, unit: "taza", kcal: 30, proteinG: 1.5, group: "Lácteos", role: "extra", dish: "Tzatziki", short: "tzatziki", maxAmount: 1 }
    ],
  },
  {
    id: "tabule-pollo-me",
    name: "Tabulé con pollo",
    keywords: ["tabulé", "pollo"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Bulgur", amount: 0.5, unit: "taza", kcal: 75, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Bulgur", short: "bulgur" },
      { label: "Jitomate", amount: 1, unit: "taza", kcal: 15, proteinG: 1, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "tabule-garbanzos-me",
    name: "Tabulé con garbanzos",
    keywords: ["tabulé", "garbanzos"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 1, unit: "taza", kcal: 270, proteinG: 15, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Bulgur", amount: 0.5, unit: "taza", kcal: 75, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Bulgur", short: "bulgur" },
      { label: "Jitomate", amount: 1, unit: "taza", kcal: 15, proteinG: 1, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "fattoush-pollo-me",
    name: "Fattoush con pollo",
    keywords: ["fattoush", "pollo"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Lechuga y jitomate", amount: 2, unit: "taza", kcal: 60, proteinG: 4, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Pan pita tostado", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" }
    ],
  },
  {
    id: "fattoush-garbanzos-me",
    name: "Fattoush con garbanzos",
    keywords: ["fattoush", "garbanzos"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 1, unit: "taza", kcal: 270, proteinG: 15, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Lechuga y jitomate", amount: 2, unit: "taza", kcal: 60, proteinG: 4, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Pan pita tostado", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" }
    ],
  },
  {
    id: "shakshuka-me",
    name: "Shakshuka con huevo",
    keywords: ["shakshuka", "huevo"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Jitomate", amount: 1, unit: "taza", kcal: 15, proteinG: 1, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" }
    ],
  },
  {
    id: "shakshuka-pollo-me",
    name: "Shakshuka con pollo",
    keywords: ["shakshuka", "pollo"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Jitomate", amount: 1, unit: "taza", kcal: 15, proteinG: 1, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" }
    ],
  },
  {
    id: "mansaf",
    name: "Mansaf",
    keywords: ["mansaf", "cordero"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Cordero a la plancha", amount: 120, unit: "g", kcal: 264, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Cordero a la plancha", short: "cordero" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Yogur natural", amount: 0.5, unit: "taza", kcal: 60, proteinG: 4.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 },
      { label: "Almendras", amount: 10, unit: "g", kcal: 58, proteinG: 2.1, group: "Grasas buenas", role: "grasa", dish: "Almendras", short: "almendras", maxAmount: 30 }
    ],
  },
  {
    id: "mansaf-pollo",
    name: "Mansaf con pollo",
    keywords: ["mansaf", "pollo"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Yogur natural", amount: 0.5, unit: "taza", kcal: 60, proteinG: 4.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 },
      { label: "Almendras", amount: 10, unit: "g", kcal: 58, proteinG: 2.1, group: "Grasas buenas", role: "grasa", dish: "Almendras", short: "almendras", maxAmount: 30 }
    ],
  },
  {
    id: "kabsa",
    name: "Kabsa",
    keywords: ["kabsa", "pollo"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Pasas", amount: 0.25, unit: "taza", kcal: 30, proteinG: 0.2, group: "Frutas", role: "carbohidrato", dish: "Pasas", short: "pasas" }
    ],
  },
  {
    id: "kabsa-pollo",
    name: "Kabsa con pollo",
    keywords: ["kabsa", "pollo"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Almendras", amount: 10, unit: "g", kcal: 58, proteinG: 2.1, group: "Grasas buenas", role: "grasa", dish: "Almendras", short: "almendras", maxAmount: 30 }
    ],
  },
  {
    id: "musakhan",
    name: "Musakhan",
    keywords: ["musakhan", "pollo"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Cebolla", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Almendras", amount: 10, unit: "g", kcal: 58, proteinG: 2.1, group: "Grasas buenas", role: "grasa", dish: "Almendras", short: "almendras", maxAmount: 30 }
    ],
  },
  {
    id: "musakhan-pollo",
    name: "Musakhan con pollo",
    keywords: ["musakhan", "pollo"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Cebolla", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "sopa-lentejas-arabe",
    name: "Sopa de lentejas árabe",
    keywords: ["sopa", "lentejas", "árabe"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Lentejas cocidas", amount: 1, unit: "taza", kcal: 230, proteinG: 18, group: "Proteínas", role: "proteina", dish: "Lentejas cocidas", short: "lentejas", maxAmount: 1.5 },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "sopa-lentejas-pollo-me",
    name: "Sopa de lentejas con pollo",
    keywords: ["sopa", "lentejas", "pollo"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Pollo cocido", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Lentejas cocidas", amount: 1, unit: "taza", kcal: 230, proteinG: 18, group: "Proteínas", role: "proteina", dish: "Lentejas cocidas", short: "lentejas", maxAmount: 1.5 },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" }
    ],
  },
  {
    id: "hojas-parra",
    name: "Hojas de parra rellenas",
    keywords: ["hojas de parra", "arroz"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Res molida magra", amount: 80, unit: "g", kcal: 168, proteinG: 23.2, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "berenjena-rellena-me",
    name: "Berenjena rellena árabe",
    keywords: ["berenjena", "res"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Res molida magra", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Berenjena", amount: 1, unit: "taza", kcal: 20, proteinG: 1, group: "Verduras", role: "verdura", dish: "Berenjena", short: "berenjena" },
      { label: "Salsa de tomate", amount: 0.25, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "calabacin-relleno-me",
    name: "Calabacín relleno árabe",
    keywords: ["calabacín", "res"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Res molida magra", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Calabacitas", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Calabacitas", short: "calabacitas" },
      { label: "Salsa de tomate", amount: 0.25, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "pescado-parrilla-me",
    name: "Pescado a la parrilla árabe",
    keywords: ["pescado", "árabe"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "pescado-tahini",
    name: "Pescado con tahini",
    keywords: ["pescado", "tahini"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Tahini", amount: 1, unit: "cda", kcal: 90, proteinG: 3, group: "Grasas buenas", role: "grasa", dish: "Tahini", short: "tahini" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "arroz-pollo-me",
    name: "Arroz con pollo árabe",
    keywords: ["arroz", "pollo", "árabe"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Almendras", amount: 10, unit: "g", kcal: 58, proteinG: 2.1, group: "Grasas buenas", role: "grasa", dish: "Almendras", short: "almendras", maxAmount: 30 },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" }
    ],
  },
  {
    id: "arroz-cordero-me",
    name: "Arroz con cordero",
    keywords: ["arroz", "cordero"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Cordero a la plancha", amount: 120, unit: "g", kcal: 264, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Cordero a la plancha", short: "cordero" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Almendras", amount: 10, unit: "g", kcal: 58, proteinG: 2.1, group: "Grasas buenas", role: "grasa", dish: "Almendras", short: "almendras", maxAmount: 30 },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" }
    ],
  },
  {
    id: "arroz-garbanzos-me",
    name: "Arroz árabe con garbanzos",
    keywords: ["arroz", "garbanzos"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 1, unit: "taza", kcal: 270, proteinG: 15, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Espinaca", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "ensalada-pollo-me",
    name: "Ensalada árabe de pollo",
    keywords: ["ensalada", "pollo", "árabe"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Lechuga y jitomate", amount: 2, unit: "taza", kcal: 60, proteinG: 4, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Tahini", amount: 1, unit: "cda", kcal: 90, proteinG: 3, group: "Grasas buenas", role: "grasa", dish: "Tahini", short: "tahini" }
    ],
  },
  {
    id: "ensalada-pepino-me",
    name: "Ensalada de pepino árabe",
    keywords: ["ensalada", "pepino"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Yogur griego natural", amount: 0.5, unit: "taza", kcal: 70, proteinG: 10.0, group: "Lácteos", role: "proteina", dish: "Yogur griego natural", short: "yogur", maxAmount: 1 },
      { label: "Pepino", amount: 1, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "ensalada-tomate-me",
    name: "Ensalada de tomate árabe",
    keywords: ["ensalada", "tomate"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Queso feta", amount: 40, unit: "g", kcal: 104, proteinG: 5.6, group: "Lácteos", role: "proteina", dish: "Queso feta", short: "feta", maxAmount: 60 },
      { label: "Jitomate", amount: 1, unit: "taza", kcal: 15, proteinG: 1, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "desayuno-arabe-huevo",
    name: "Desayuno árabe con huevo",
    keywords: ["desayuno", "huevo"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Queso feta", amount: 20, unit: "g", kcal: 52, proteinG: 2.8, group: "Lácteos", role: "extra", dish: "Queso feta", short: "feta", maxAmount: 60 },
      { label: "Aceitunas", amount: 0.25, unit: "taza", kcal: 30, proteinG: 0.2, group: "Grasas buenas", role: "grasa", dish: "Aceitunas", short: "aceitunas" }
    ],
  },
  {
    id: "desayuno-arabe-queso",
    name: "Desayuno árabe con queso",
    keywords: ["desayuno", "queso"],
    blurb: "Plato de Medio Oriente casero.",
    cuisine: "me",
    countries: ["TR", "LB", "EG", "IL", "SA", "AE"],
    ingredients: [
      { label: "Queso feta", amount: 60, unit: "g", kcal: 156, proteinG: 8.4, group: "Lácteos", role: "proteina", dish: "Queso feta", short: "feta", maxAmount: 60 },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Aceitunas", amount: 0.25, unit: "taza", kcal: 30, proteinG: 0.2, group: "Grasas buenas", role: "grasa", dish: "Aceitunas", short: "aceitunas" }
    ],
  }
];
