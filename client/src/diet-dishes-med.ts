// Platillos de cocina Mediterránea, generados por scripts/gen-dishes.py.
// NO editar a mano: se regeneran con: python3 scripts/gen-dishes.py
import type { DishRecipe } from "./diet";

export const DISHES_MED: DishRecipe[] = [
  {
    id: "ensalada-griega",
    name: "Ensalada griega",
    keywords: ["ensalada", "griega"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Queso feta", amount: 60, unit: "g", kcal: 156, proteinG: 8.4, group: "Lácteos", role: "proteina", dish: "Queso feta", short: "feta", maxAmount: 60 },
      { label: "Jitomate", amount: 1, unit: "taza", kcal: 15, proteinG: 1, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Pepino", amount: 1, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Aceite de oliva", amount: 1, unit: "cda", kcal: 120, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Aceite de oliva", short: "aceite de oliva" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" }
    ],
  },
  {
    id: "moussaka",
    name: "Moussaka",
    keywords: ["moussaka", "griega", "berenjena"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Res molida magra", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Berenjena", amount: 1, unit: "taza", kcal: 20, proteinG: 1, group: "Verduras", role: "verdura", dish: "Berenjena", short: "berenjena" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Salsa de tomate", amount: 0.25, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Queso feta", amount: 20, unit: "g", kcal: 52, proteinG: 2.8, group: "Lácteos", role: "extra", dish: "Queso feta", short: "feta", maxAmount: 60 }
    ],
  },
  {
    id: "souvlaki-pollo",
    name: "Souvlaki de pollo",
    keywords: ["souvlaki", "pollo", "griego"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Tzatziki", amount: 0.25, unit: "taza", kcal: 30, proteinG: 1.5, group: "Lácteos", role: "extra", dish: "Tzatziki", short: "tzatziki", maxAmount: 1 },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "souvlaki-cerdo",
    name: "Souvlaki de cerdo",
    keywords: ["souvlaki", "cerdo", "griego"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 120, unit: "g", kcal: 228, proteinG: 32.4, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Tzatziki", amount: 0.25, unit: "taza", kcal: 30, proteinG: 1.5, group: "Lácteos", role: "extra", dish: "Tzatziki", short: "tzatziki", maxAmount: 1 },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "souvlaki-res",
    name: "Souvlaki de res",
    keywords: ["souvlaki", "res", "griego"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Res a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Tzatziki", amount: 0.25, unit: "taza", kcal: 30, proteinG: 1.5, group: "Lácteos", role: "extra", dish: "Tzatziki", short: "tzatziki", maxAmount: 1 },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "hummus-bowl",
    name: "Bowl de hummus",
    keywords: ["hummus", "bowl"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Hummus", amount: 0.5, unit: "taza", kcal: 160, proteinG: 4.0, group: "Proteínas", role: "proteina", dish: "Hummus", short: "hummus", maxAmount: 1 },
      { label: "Garbanzos cocidos", amount: 0.5, unit: "taza", kcal: 135, proteinG: 7.5, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" }
    ],
  },
  {
    id: "falafel-wrap",
    name: "Wrap de falafel",
    keywords: ["falafel", "wrap"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 1, unit: "taza", kcal: 270, proteinG: 15, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Tortillas de harina", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Lechuga y jitomate", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Tzatziki", amount: 0.25, unit: "taza", kcal: 30, proteinG: 1.5, group: "Lácteos", role: "extra", dish: "Tzatziki", short: "tzatziki", maxAmount: 1 }
    ],
  },
  {
    id: "kebab-med",
    name: "Kebab mediterráneo",
    keywords: ["kebab", "res"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Res a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Tzatziki", amount: 0.25, unit: "taza", kcal: 30, proteinG: 1.5, group: "Lácteos", role: "extra", dish: "Tzatziki", short: "tzatziki", maxAmount: 1 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "shawarma-pollo-med",
    name: "Shawarma de pollo",
    keywords: ["shawarma", "pollo"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Tzatziki", amount: 0.25, unit: "taza", kcal: 30, proteinG: 1.5, group: "Lácteos", role: "extra", dish: "Tzatziki", short: "tzatziki", maxAmount: 1 },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "tabule",
    name: "Tabulé",
    keywords: ["tabulé", "ensalada"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Queso feta", amount: 40, unit: "g", kcal: 104, proteinG: 5.6, group: "Lácteos", role: "proteina", dish: "Queso feta", short: "feta", maxAmount: 60 },
      { label: "Jitomate", amount: 1, unit: "taza", kcal: 15, proteinG: 1, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Cuscús", amount: 0.5, unit: "taza", kcal: 88, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Cuscús", short: "cuscús" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "fattoush",
    name: "Fattoush",
    keywords: ["fattoush", "ensalada"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Queso feta", amount: 40, unit: "g", kcal: 104, proteinG: 5.6, group: "Lácteos", role: "proteina", dish: "Queso feta", short: "feta", maxAmount: 60 },
      { label: "Lechuga y jitomate", amount: 2, unit: "taza", kcal: 60, proteinG: 4, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Pan pita tostado", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "baba-ganoush",
    name: "Baba ganoush con pollo",
    keywords: ["baba ganoush", "berenjena", "pollo"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Berenjena", amount: 1, unit: "taza", kcal: 20, proteinG: 1, group: "Verduras", role: "verdura", dish: "Berenjena", short: "berenjena" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Aceite de oliva", amount: 1, unit: "cda", kcal: 120, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Aceite de oliva", short: "aceite de oliva" }
    ],
  },
  {
    id: "dolmas",
    name: "Dolmas",
    keywords: ["dolmas", "hojas de parra", "arroz"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Res molida magra", amount: 80, unit: "g", kcal: 168, proteinG: 23.2, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "spanakopita",
    name: "Spanakopita",
    keywords: ["spanakopita", "espinaca", "queso"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Queso feta", amount: 60, unit: "g", kcal: 156, proteinG: 8.4, group: "Lácteos", role: "proteina", dish: "Queso feta", short: "feta", maxAmount: 60 },
      { label: "Espinaca", amount: 2, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Masa filo", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "pescado-griega",
    name: "Pescado a la griega",
    keywords: ["pescado", "griego"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" },
      { label: "Aceite de oliva", amount: 1, unit: "cda", kcal: 120, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Aceite de oliva", short: "aceite de oliva" }
    ],
  },
  {
    id: "pollo-limon-griego",
    name: "Pollo al limón griego",
    keywords: ["pollo", "limón", "griego"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "pastitsio",
    name: "Pastitsio",
    keywords: ["pastitsio", "pasta", "res"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Res molida magra", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Pasta cocida", amount: 0.5, unit: "taza", kcal: 100, proteinG: 3.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pasta cocida", short: "pasta" },
      { label: "Queso feta", amount: 20, unit: "g", kcal: 52, proteinG: 2.8, group: "Lácteos", role: "extra", dish: "Queso feta", short: "feta", maxAmount: 60 },
      { label: "Salsa de tomate", amount: 0.25, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" }
    ],
  },
  {
    id: "avgolemono",
    name: "Avgolemono",
    keywords: ["avgolemono", "sopa", "pollo"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Pollo cocido", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "shakshuka-med",
    name: "Shakshuka",
    keywords: ["shakshuka", "huevo"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Jitomate", amount: 1, unit: "taza", kcal: 15, proteinG: 1, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Queso feta", amount: 20, unit: "g", kcal: 52, proteinG: 2.8, group: "Lácteos", role: "extra", dish: "Queso feta", short: "feta", maxAmount: 60 }
    ],
  },
  {
    id: "pita-pollo-med",
    name: "Pita de pollo",
    keywords: ["pita", "pollo"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Tzatziki", amount: 0.25, unit: "taza", kcal: 30, proteinG: 1.5, group: "Lácteos", role: "extra", dish: "Tzatziki", short: "tzatziki", maxAmount: 1 },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "pita-atun-med",
    name: "Pita de atún",
    keywords: ["pita", "atún"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 1, unit: "lata", kcal: 150, proteinG: 26, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" }
    ],
  },
  {
    id: "mejillones-med",
    name: "Mejillones al vapor con ajo",
    keywords: ["mejillones"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Mejillones", amount: 1, unit: "taza", kcal: 150, proteinG: 20, group: "Proteínas", role: "proteina", dish: "Mejillones", short: "mejillones", maxAmount: 1.5 },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Ajo", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Ajo", short: "ajo" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "pulpo-med",
    name: "Pulpo a la plancha con limón",
    keywords: ["pulpo"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Pulpo", amount: 120, unit: "g", kcal: 120, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Pulpo", short: "pulpo" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "calamares-med",
    name: "Calamares a la plancha",
    keywords: ["calamares"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Calamares", amount: 120, unit: "g", kcal: 120, proteinG: 21.6, group: "Proteínas", role: "proteina", dish: "Calamares", short: "calamar" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "cordero-med",
    name: "Cordero asado",
    keywords: ["cordero", "asado"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Cordero a la plancha", amount: 120, unit: "g", kcal: 264, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Cordero a la plancha", short: "cordero" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "garbanzos-med",
    name: "Garbanzos con espinaca",
    keywords: ["garbanzos", "espinaca"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 1, unit: "taza", kcal: 270, proteinG: 15, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Espinaca", amount: 1, unit: "taza", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Ajo", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Ajo", short: "ajo" }
    ],
  },
  {
    id: "lentejas-med",
    name: "Lentejas mediterráneas",
    keywords: ["lentejas"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Lentejas cocidas", amount: 1, unit: "taza", kcal: 230, proteinG: 18, group: "Proteínas", role: "proteina", dish: "Lentejas cocidas", short: "lentejas", maxAmount: 1.5 },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "berenjena-med",
    name: "Berenjena asada",
    keywords: ["berenjena"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Queso feta", amount: 40, unit: "g", kcal: 104, proteinG: 5.6, group: "Lácteos", role: "proteina", dish: "Queso feta", short: "feta", maxAmount: 60 },
      { label: "Berenjena", amount: 1, unit: "taza", kcal: 20, proteinG: 1, group: "Verduras", role: "verdura", dish: "Berenjena", short: "berenjena" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Aceite de oliva", amount: 1, unit: "cda", kcal: 120, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Aceite de oliva", short: "aceite de oliva" }
    ],
  },
  {
    id: "sopa-lentejas-med",
    name: "Sopa de lentejas mediterránea",
    keywords: ["sopa", "lentejas"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Lentejas cocidas", amount: 1, unit: "taza", kcal: 230, proteinG: 18, group: "Proteínas", role: "proteina", dish: "Lentejas cocidas", short: "lentejas", maxAmount: 1.5 },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "ensalada-cuscus",
    name: "Ensalada de cuscús",
    keywords: ["ensalada", "cuscús"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 0.5, unit: "taza", kcal: 135, proteinG: 7.5, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Cuscús", amount: 1, unit: "taza", kcal: 175, proteinG: 6, group: "Carbohidratos", role: "carbohidrato", dish: "Cuscús", short: "cuscús" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "arroz-med",
    name: "Arroz mediterráneo",
    keywords: ["arroz", "mediterráneo"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Pollo cocido", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Chícharos", amount: 0.25, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Chícharos", short: "chícharos" },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" }
    ],
  },
  {
    id: "pollo-aceitunas",
    name: "Pollo con aceitunas",
    keywords: ["pollo", "aceitunas"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Aceite de oliva", amount: 1, unit: "cda", kcal: 120, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Aceite de oliva", short: "aceite de oliva" }
    ],
  },
  {
    id: "salmon-med",
    name: "Salmón mediterráneo",
    keywords: ["salmón"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Salmón a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Espinaca", amount: 1, unit: "taza", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "atun-med",
    name: "Atún a la plancha mediterráneo",
    keywords: ["atún"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 1, unit: "lata", kcal: 150, proteinG: 26, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "huevos-med",
    name: "Huevos con espinaca y feta",
    keywords: ["huevos", "espinaca", "feta"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Espinaca", amount: 1, unit: "taza", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Queso feta", amount: 30, unit: "g", kcal: 78, proteinG: 4.2, group: "Lácteos", role: "extra", dish: "Queso feta", short: "feta", maxAmount: 60 },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" }
    ],
  },
  {
    id: "yogur-griego-bowl",
    name: "Bowl de yogur griego",
    keywords: ["yogur", "bowl"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Yogur griego natural", amount: 1, unit: "taza", kcal: 140, proteinG: 20, group: "Lácteos", role: "proteina", dish: "Yogur griego natural", short: "yogur", maxAmount: 1 },
      { label: "Granola", amount: 0.25, unit: "taza", kcal: 50, proteinG: 1.2, group: "Carbohidratos", role: "carbohidrato", dish: "Granola", short: "granola" },
      { label: "Fresas", amount: 0.5, unit: "taza", kcal: 25, proteinG: 0.5, group: "Frutas", role: "carbohidrato", dish: "Fresas", short: "fresas" },
      { label: "Miel", amount: 1, unit: "cda", kcal: 60, proteinG: 0, group: "Carbohidratos", role: "extra", dish: "Miel", short: "miel" }
    ],
  },
  {
    id: "pita-falafel",
    name: "Pita de falafel",
    keywords: ["pita", "falafel"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 1, unit: "taza", kcal: 270, proteinG: 15, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Tzatziki", amount: 0.25, unit: "taza", kcal: 30, proteinG: 1.5, group: "Lácteos", role: "extra", dish: "Tzatziki", short: "tzatziki", maxAmount: 1 }
    ],
  },
  {
    id: "ensalada-fattoush-med",
    name: "Ensalada fattoush con pollo",
    keywords: ["ensalada", "fattoush", "pollo"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Lechuga y jitomate", amount: 2, unit: "taza", kcal: 60, proteinG: 4, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Pan pita tostado", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" }
    ],
  },
  {
    id: "sopa-tomate-med",
    name: "Sopa de tomate mediterránea",
    keywords: ["sopa", "tomate"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Queso feta", amount: 40, unit: "g", kcal: 104, proteinG: 5.6, group: "Lácteos", role: "proteina", dish: "Queso feta", short: "feta", maxAmount: 60 },
      { label: "Caldo de jitomate", amount: 1, unit: "taza", kcal: 40, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de jitomate", short: "caldo" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Espinaca", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" }
    ],
  },
  {
    id: "brochetas-med",
    name: "Brochetas mediterráneas",
    keywords: ["brochetas", "pollo"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" }
    ],
  },
  {
    id: "cuscus-pollo",
    name: "Cuscús con pollo",
    keywords: ["cuscús", "pollo"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Pollo cocido", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Cuscús", amount: 1, unit: "taza", kcal: 175, proteinG: 6, group: "Carbohidratos", role: "carbohidrato", dish: "Cuscús", short: "cuscús" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Chícharos", amount: 0.25, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Chícharos", short: "chícharos" }
    ],
  },
  {
    id: "cuscus-verduras",
    name: "Cuscús con verduras",
    keywords: ["cuscús", "verduras"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 0.5, unit: "taza", kcal: 135, proteinG: 7.5, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Cuscús", amount: 1, unit: "taza", kcal: 175, proteinG: 6, group: "Carbohidratos", role: "carbohidrato", dish: "Cuscús", short: "cuscús" },
      { label: "Verduras cocidas", amount: 1, unit: "taza", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Verduras cocidas", short: "verduras" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "pollo-griego",
    name: "Pollo griego",
    keywords: ["pollo", "griego"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Tzatziki", amount: 0.25, unit: "taza", kcal: 30, proteinG: 1.5, group: "Lácteos", role: "extra", dish: "Tzatziki", short: "tzatziki", maxAmount: 1 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "res-griega",
    name: "Res a la griega",
    keywords: ["res", "griega"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Res a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "sardinas-med",
    name: "Sardinas a la plancha",
    keywords: ["sardinas"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Sardinas", amount: 1, unit: "lata", kcal: 180, proteinG: 22, group: "Proteínas", role: "proteina", dish: "Sardinas", short: "sardinas", maxAmount: 1 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "ensalada-nicoise-med",
    name: "Ensalada niçoise",
    keywords: ["ensalada", "niçoise", "atún"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 1, unit: "lata", kcal: 150, proteinG: 26, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ejotes", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Ejotes", short: "ejotes" },
      { label: "Lechuga y jitomate", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "tortilla-espanola-med",
    name: "Tortilla de patatas",
    keywords: ["tortilla", "patatas", "huevo"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "gazpacho-med",
    name: "Gazpacho mediterráneo",
    keywords: ["gazpacho", "sopa fría"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Queso feta", amount: 30, unit: "g", kcal: 78, proteinG: 4.2, group: "Lácteos", role: "proteina", dish: "Queso feta", short: "feta", maxAmount: 60 },
      { label: "Jitomate", amount: 1, unit: "taza", kcal: 15, proteinG: 1, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" }
    ],
  },
  {
    id: "paella-med",
    name: "Paella de mariscos mediterránea",
    keywords: ["paella", "mariscos"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Camarones", amount: 80, unit: "g", kcal: 80, proteinG: 19.2, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Mejillones", amount: 0.5, unit: "taza", kcal: 75, proteinG: 10.0, group: "Proteínas", role: "proteina", dish: "Mejillones", short: "mejillones", maxAmount: 1.5 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "arroz-negro-med",
    name: "Arroz negro mediterráneo",
    keywords: ["arroz", "calamar"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Calamares", amount: 120, unit: "g", kcal: 120, proteinG: 21.6, group: "Proteínas", role: "proteina", dish: "Calamares", short: "calamar" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Ajo", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Ajo", short: "ajo" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "lubina-med",
    name: "Lubina al horno con hierbas",
    keywords: ["lubina", "pescado"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "merluza-med",
    name: "Merluza a la plancha mediterránea",
    keywords: ["merluza", "pescado"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Espinaca", amount: 1, unit: "taza", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "pollo-pisto",
    name: "Pollo con pisto",
    keywords: ["pollo", "pisto"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Calabacitas", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Calabacitas", short: "calabacitas" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "berenjena-rellena-med",
    name: "Berenjena rellena",
    keywords: ["berenjena", "res"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Res molida magra", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Berenjena", amount: 1, unit: "taza", kcal: 20, proteinG: 1, group: "Verduras", role: "verdura", dish: "Berenjena", short: "berenjena" },
      { label: "Salsa de tomate", amount: 0.25, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Queso feta", amount: 20, unit: "g", kcal: 52, proteinG: 2.8, group: "Lácteos", role: "extra", dish: "Queso feta", short: "feta", maxAmount: 60 },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "calabacin-relleno-med",
    name: "Calabacín relleno",
    keywords: ["calabacín", "res"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Res molida magra", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Calabacitas", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Calabacitas", short: "calabacitas" },
      { label: "Salsa de tomate", amount: 0.25, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "ensalada-griega-pollo",
    name: "Ensalada griega con pollo",
    keywords: ["ensalada", "griega", "pollo"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Queso feta", amount: 30, unit: "g", kcal: 78, proteinG: 4.2, group: "Lácteos", role: "extra", dish: "Queso feta", short: "feta", maxAmount: 60 },
      { label: "Jitomate", amount: 1, unit: "taza", kcal: 15, proteinG: 1, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" }
    ],
  },
  {
    id: "hummus-pollo-med",
    name: "Hummus con pollo",
    keywords: ["hummus", "pollo"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Hummus", amount: 0.25, unit: "taza", kcal: 80, proteinG: 2.0, group: "Proteínas", role: "proteina", dish: "Hummus", short: "hummus", maxAmount: 1 },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" }
    ],
  },
  {
    id: "labneh-med",
    name: "Labneh con verduras",
    keywords: ["labneh", "yogur"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Yogur griego natural", amount: 0.5, unit: "taza", kcal: 70, proteinG: 10.0, group: "Lácteos", role: "proteina", dish: "Yogur griego natural", short: "yogur", maxAmount: 1 },
      { label: "Pepino", amount: 1, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Aceite de oliva", amount: 1, unit: "cda", kcal: 120, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Aceite de oliva", short: "aceite de oliva" }
    ],
  },
  {
    id: "sopa-verduras-med",
    name: "Sopa de verduras mediterránea",
    keywords: ["sopa", "verduras"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 0.5, unit: "taza", kcal: 135, proteinG: 7.5, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Verduras cocidas", amount: 1, unit: "taza", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Verduras cocidas", short: "verduras" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "arroz-pollo-med",
    name: "Arroz con pollo mediterráneo",
    keywords: ["arroz", "pollo"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Pollo cocido", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Chícharos", amount: 0.25, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Chícharos", short: "chícharos" },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" }
    ],
  },
  {
    id: "pescado-limon-med",
    name: "Pescado al limón",
    keywords: ["pescado", "limón"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" },
      { label: "Espinaca", amount: 1, unit: "taza", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" }
    ],
  },
  {
    id: "pollo-tomate-med",
    name: "Pollo al tomate",
    keywords: ["pollo", "tomate"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Espinaca", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" }
    ],
  },
  {
    id: "garbanzos-tomate-med",
    name: "Garbanzos al tomate",
    keywords: ["garbanzos", "tomate"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 1, unit: "taza", kcal: 270, proteinG: 15, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Espinaca", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" }
    ],
  },
  {
    id: "espinacas-garbanzos",
    name: "Espinacas con garbanzos",
    keywords: ["espinaca", "garbanzos"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 1, unit: "taza", kcal: 270, proteinG: 15, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Espinaca", amount: 2, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Ajo", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Ajo", short: "ajo" }
    ],
  },
  {
    id: "tortilla-calabacin-med",
    name: "Tortilla de calabacín mediterránea",
    keywords: ["tortilla", "calabacín", "huevo"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Calabacitas", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Calabacitas", short: "calabacitas" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "ensalada-lentejas-med",
    name: "Ensalada de lentejas mediterránea",
    keywords: ["ensalada", "lentejas"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Lentejas cocidas", amount: 1, unit: "taza", kcal: 230, proteinG: 18, group: "Proteínas", role: "proteina", dish: "Lentejas cocidas", short: "lentejas", maxAmount: 1.5 },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Queso feta", amount: 20, unit: "g", kcal: 52, proteinG: 2.8, group: "Lácteos", role: "extra", dish: "Queso feta", short: "feta", maxAmount: 60 },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "brochetas-camaron-med",
    name: "Brochetas de camarón",
    keywords: ["brochetas", "camarón"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Camarones", amount: 120, unit: "g", kcal: 120, proteinG: 28.8, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "salmon-limon-med",
    name: "Salmón al limón",
    keywords: ["salmón", "limón"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Salmón a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón" },
      { label: "Espinaca", amount: 1, unit: "taza", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "atun-tomate-med",
    name: "Atún con tomate",
    keywords: ["atún", "tomate"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 1, unit: "lata", kcal: 150, proteinG: 26, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "pollo-oregano-med",
    name: "Pollo al orégano",
    keywords: ["pollo", "orégano"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "res-oregano-med",
    name: "Res al orégano",
    keywords: ["res", "orégano"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Res a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "pita-hummus-med",
    name: "Pita con hummus",
    keywords: ["pita", "hummus"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Hummus", amount: 0.5, unit: "taza", kcal: 160, proteinG: 4.0, group: "Proteínas", role: "proteina", dish: "Hummus", short: "hummus", maxAmount: 1 },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" }
    ],
  },
  {
    id: "ensalada-quinoa-med",
    name: "Ensalada de quinoa mediterránea",
    keywords: ["ensalada", "quinoa"],
    blurb: "Plato mediterráneo casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 0.5, unit: "taza", kcal: 135, proteinG: 7.5, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Quinoa cocida", amount: 1, unit: "taza", kcal: 220, proteinG: 8, group: "Carbohidratos", role: "carbohidrato", dish: "Quinoa cocida", short: "quinoa" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "med-ensalada-tomate-pepino",
    name: "Ensalada de tomate y pepino",
    keywords: ["ensalada", "tomate", "pepino"],
    blurb: "Plato casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Queso feta", amount: 40, unit: "g", kcal: 104, proteinG: 5.6, group: "Lácteos", role: "proteina", dish: "Queso feta", short: "feta", maxAmount: 60 },
      { label: "Jitomate", amount: 1, unit: "taza", kcal: 15, proteinG: 1, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Pepino", amount: 1, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Aceite de oliva", amount: 1, unit: "cda", kcal: 120, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Aceite de oliva", short: "aceite de oliva" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" }
    ],
  },
  {
    id: "med-pollo-limon-oregano",
    name: "Pollo con limón y orégano",
    keywords: ["pollo", "limón", "orégano"],
    blurb: "Plato casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "med-pescado-aceitunas",
    name: "Pescado con aceitunas",
    keywords: ["pescado", "aceitunas"],
    blurb: "Plato casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Aceite de oliva", amount: 1, unit: "cda", kcal: 120, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Aceite de oliva", short: "aceite de oliva" }
    ],
  },
  {
    id: "med-arroz-garbanzos",
    name: "Arroz con garbanzos",
    keywords: ["arroz", "garbanzos"],
    blurb: "Plato casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 1, unit: "taza", kcal: 270, proteinG: 15, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Espinaca", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "med-sopa-garbanzos",
    name: "Sopa de garbanzos",
    keywords: ["sopa", "garbanzos"],
    blurb: "Plato casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 1, unit: "taza", kcal: 270, proteinG: 15, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "med-berenjena-tomate",
    name: "Berenjena con tomate",
    keywords: ["berenjena", "tomate"],
    blurb: "Plato casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Queso feta", amount: 40, unit: "g", kcal: 104, proteinG: 5.6, group: "Lácteos", role: "proteina", dish: "Queso feta", short: "feta", maxAmount: 60 },
      { label: "Berenjena", amount: 1, unit: "taza", kcal: 20, proteinG: 1, group: "Verduras", role: "verdura", dish: "Berenjena", short: "berenjena" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" }
    ],
  },
  {
    id: "med-yogur-pepino",
    name: "Yogur con pepino",
    keywords: ["yogur", "pepino"],
    blurb: "Plato casero.",
    cuisine: "med",
    countries: ["GR", "TR", "LB", "EG", "MA"],
    ingredients: [
      { label: "Yogur griego natural", amount: 0.5, unit: "taza", kcal: 70, proteinG: 10.0, group: "Lácteos", role: "proteina", dish: "Yogur griego natural", short: "yogur", maxAmount: 1 },
      { label: "Pepino", amount: 1, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Pan pita", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" },
      { label: "Aceite de oliva", amount: 1, unit: "cda", kcal: 120, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Aceite de oliva", short: "aceite de oliva" }
    ],
  }
];
