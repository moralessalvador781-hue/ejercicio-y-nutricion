// Platillos de cocina Británica, generados por scripts/gen-dishes.py.
// NO editar a mano: se regeneran con: python3 scripts/gen-dishes.py
import type { DishRecipe } from "./diet";

export const DISHES_GB: DishRecipe[] = [
  {
    id: "fish-chips",
    name: "Fish and chips",
    keywords: ["fish and chips", "pescado"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Pescado empanizado", amount: 120, unit: "g", kcal: 228, proteinG: 28.8, group: "Proteínas", role: "proteina", dish: "Pescado empanizado", short: "pescado" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "fish-chips-salmon",
    name: "Fish and chips con salmón",
    keywords: ["fish and chips", "salmón"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Salmón a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "full-english",
    name: "Full English breakfast",
    keywords: ["desayuno", "inglés"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Salchicha", amount: 1, unit: "pza", kcal: 140, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Salchicha", short: "salchicha", maxAmount: 2 },
      { label: "Tocino", amount: 1, unit: "reb", kcal: 45, proteinG: 3, group: "Proteínas", role: "extra", dish: "Tocino", short: "tocino", maxAmount: 3 },
      { label: "Frijoles de la olla", amount: 0.25, unit: "taza", kcal: 55, proteinG: 3.5, group: "Proteínas", role: "proteina", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Pan integral", amount: 1, unit: "reb", kcal: 80, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" }
    ],
  },
  {
    id: "full-english-salmon",
    name: "Full English con salmón",
    keywords: ["desayuno", "inglés", "salmón"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Salmón a la plancha", amount: 80, unit: "g", kcal: 168, proteinG: 20.0, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Frijoles de la olla", amount: 0.25, unit: "taza", kcal: 55, proteinG: 3.5, group: "Proteínas", role: "proteina", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Pan integral", amount: 1, unit: "reb", kcal: 80, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" }
    ],
  },
  {
    id: "shepherds-pie",
    name: "Shepherd's pie",
    keywords: ["shepherd's pie", "cordero"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Cordero a la plancha", amount: 100, unit: "g", kcal: 220, proteinG: 25.0, group: "Proteínas", role: "proteina", dish: "Cordero a la plancha", short: "cordero" },
      { label: "Puré de papa", amount: 1, unit: "taza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Puré de papa", short: "puré" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Chícharos", amount: 0.25, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Chícharos", short: "chícharos" }
    ],
  },
  {
    id: "cottage-pie",
    name: "Cottage pie",
    keywords: ["cottage pie", "res"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Res molida magra", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Puré de papa", amount: 1, unit: "taza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Puré de papa", short: "puré" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Chícharos", amount: 0.25, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Chícharos", short: "chícharos" }
    ],
  },
  {
    id: "bangers-mash",
    name: "Bangers and mash",
    keywords: ["bangers", "salchicha"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Salchicha", amount: 1, unit: "pza", kcal: 140, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Salchicha", short: "salchicha", maxAmount: 2 },
      { label: "Puré de papa", amount: 1, unit: "taza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Puré de papa", short: "puré" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Chícharos", amount: 0.25, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Chícharos", short: "chícharos" }
    ],
  },
  {
    id: "bangers-mash-pollo",
    name: "Bangers and mash con pollo",
    keywords: ["bangers", "pollo"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Puré de papa", amount: 1, unit: "taza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Puré de papa", short: "puré" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Chícharos", amount: 0.25, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Chícharos", short: "chícharos" }
    ],
  },
  {
    id: "sunday-roast-pollo",
    name: "Sunday roast de pollo",
    keywords: ["sunday roast", "pollo"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Chícharos", amount: 0.25, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Chícharos", short: "chícharos" }
    ],
  },
  {
    id: "sunday-roast-res",
    name: "Sunday roast de res",
    keywords: ["sunday roast", "res"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Res a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Chícharos", amount: 0.25, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Chícharos", short: "chícharos" }
    ],
  },
  {
    id: "sunday-roast-cerdo",
    name: "Sunday roast de cerdo",
    keywords: ["sunday roast", "cerdo"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 120, unit: "g", kcal: 228, proteinG: 32.4, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Chícharos", amount: 0.25, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Chícharos", short: "chícharos" }
    ],
  },
  {
    id: "steak-pie",
    name: "Steak pie",
    keywords: ["steak pie", "res"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Res guisada", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res guisada", short: "res" },
      { label: "Masa de pie", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Puré de papa", amount: 0.5, unit: "taza", kcal: 75, proteinG: 1.5, group: "Carbohidratos", role: "carbohidrato", dish: "Puré de papa", short: "puré" }
    ],
  },
  {
    id: "steak-pie-pollo",
    name: "Steak pie de pollo",
    keywords: ["steak pie", "pollo"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Pollo cocido", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Masa de pie", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Puré de papa", amount: 0.5, unit: "taza", kcal: 75, proteinG: 1.5, group: "Carbohidratos", role: "carbohidrato", dish: "Puré de papa", short: "puré" }
    ],
  },
  {
    id: "welsh-rarebit",
    name: "Welsh rarebit",
    keywords: ["welsh rarebit", "queso"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Queso cheddar", amount: 60, unit: "g", kcal: 240, proteinG: 15.0, group: "Lácteos", role: "proteina", dish: "Queso cheddar", short: "cheddar", maxAmount: 60 },
      { label: "Pan integral", amount: 2, unit: "reb", kcal: 160, proteinG: 6, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Mostaza", amount: 1, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Mostaza", short: "mostaza" }
    ],
  },
  {
    id: "ploughmans",
    name: "Ploughman's lunch",
    keywords: ["ploughman's", "queso"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Queso cheddar", amount: 60, unit: "g", kcal: 240, proteinG: 15.0, group: "Lácteos", role: "proteina", dish: "Queso cheddar", short: "cheddar", maxAmount: 60 },
      { label: "Jamón de pavo", amount: 1, unit: "reb", kcal: 30, proteinG: 5, group: "Proteínas", role: "proteina", dish: "Jamón de pavo", short: "jamón", maxAmount: 4 },
      { label: "Pan integral", amount: 2, unit: "reb", kcal: 160, proteinG: 6, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "sopa-tomate-gb",
    name: "Sopa de tomate británica",
    keywords: ["sopa", "tomate", "británica"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Queso cheddar", amount: 40, unit: "g", kcal: 160, proteinG: 10.0, group: "Lácteos", role: "proteina", dish: "Queso cheddar", short: "cheddar", maxAmount: 60 },
      { label: "Caldo de jitomate", amount: 1, unit: "taza", kcal: 40, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de jitomate", short: "caldo" },
      { label: "Pan integral", amount: 1, unit: "reb", kcal: 80, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" },
      { label: "Espinaca", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" }
    ],
  },
  {
    id: "sopa-puerros-gb",
    name: "Sopa de puerros británica",
    keywords: ["sopa", "puerros", "británica"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Queso crema", amount: 20, unit: "g", kcal: 70, proteinG: 1.2, group: "Lácteos", role: "proteina", dish: "Queso crema", short: "queso crema", maxAmount: 30 },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Cebolla", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "sopa-lentejas-gb",
    name: "Sopa de lentejas británica",
    keywords: ["sopa", "lentejas", "británica"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Lentejas cocidas", amount: 1, unit: "taza", kcal: 230, proteinG: 18, group: "Proteínas", role: "proteina", dish: "Lentejas cocidas", short: "lentejas", maxAmount: 1.5 },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Pan integral", amount: 1, unit: "reb", kcal: 80, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "ensalada-pollo-gb",
    name: "Ensalada británica de pollo",
    keywords: ["ensalada", "pollo", "británica"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Lechuga y jitomate", amount: 2, unit: "taza", kcal: 60, proteinG: 4, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Mostaza", amount: 1, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Mostaza", short: "mostaza" }
    ],
  },
  {
    id: "ensalada-atun-gb",
    name: "Ensalada de atún británica",
    keywords: ["ensalada", "atún", "británica"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 1, unit: "lata", kcal: 150, proteinG: 26, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Lechuga y jitomate", amount: 2, unit: "taza", kcal: 60, proteinG: 4, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Pan integral", amount: 1, unit: "reb", kcal: 80, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" }
    ],
  },
  {
    id: "sandwich-pollo-gb",
    name: "Sándwich de pollo británico",
    keywords: ["sándwich", "pollo", "británico"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Pan integral", amount: 2, unit: "reb", kcal: 160, proteinG: 6, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" }
    ],
  },
  {
    id: "sandwich-atun-gb",
    name: "Sándwich de atún británico",
    keywords: ["sándwich", "atún", "británico"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 1, unit: "lata", kcal: 150, proteinG: 26, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Pan integral", amount: 2, unit: "reb", kcal: 160, proteinG: 6, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" }
    ],
  },
  {
    id: "sandwich-huevo-gb",
    name: "Sándwich de huevo británico",
    keywords: ["sándwich", "huevo", "británico"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Pan integral", amount: 2, unit: "reb", kcal: 160, proteinG: 6, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" }
    ],
  },
  {
    id: "tikka-masala",
    name: "Chicken tikka masala",
    keywords: ["tikka masala", "pollo"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 },
      { label: "Pan naan", amount: 1, unit: "pza", kcal: 160, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan pita", short: "pita" }
    ],
  },
  {
    id: "tikka-masala-arroz",
    name: "Chicken tikka masala con arroz",
    keywords: ["tikka masala", "pollo", "arroz"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Yogur natural", amount: 0.25, unit: "taza", kcal: 30, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Yogur natural", short: "yogur", maxAmount: 1 }
    ],
  },
  {
    id: "fish-pie",
    name: "Fish pie",
    keywords: ["fish pie", "pescado"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 100, unit: "g", kcal: 130, proteinG: 26.0, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Puré de papa", amount: 1, unit: "taza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Puré de papa", short: "puré" },
      { label: "Chícharos", amount: 0.25, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Chícharos", short: "chícharos" },
      { label: "Leche entera", amount: 0.25, unit: "taza", kcal: 38, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Leche entera", short: "leche", maxAmount: 1 }
    ],
  },
  {
    id: "fish-pie-salmon",
    name: "Fish pie de salmón",
    keywords: ["fish pie", "salmón"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Salmón a la plancha", amount: 100, unit: "g", kcal: 210, proteinG: 25.0, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón" },
      { label: "Puré de papa", amount: 1, unit: "taza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Puré de papa", short: "puré" },
      { label: "Chícharos", amount: 0.25, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Chícharos", short: "chícharos" },
      { label: "Leche entera", amount: 0.25, unit: "taza", kcal: 38, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Leche entera", short: "leche", maxAmount: 1 }
    ],
  },
  {
    id: "gammon-huevo",
    name: "Gammon con huevo",
    keywords: ["gammon", "huevo"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Gammon", amount: 2, unit: "reb", kcal: 60, proteinG: 10, group: "Proteínas", role: "proteina", dish: "Jamón de pavo", short: "jamón", maxAmount: 4 },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "toad-hole",
    name: "Toad in the hole",
    keywords: ["toad in the hole", "salchicha"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Salchicha", amount: 1, unit: "pza", kcal: 140, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Salchicha", short: "salchicha", maxAmount: 2 },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Masa de Yorkshire", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Puré de papa", amount: 0.5, unit: "taza", kcal: 75, proteinG: 1.5, group: "Carbohidratos", role: "carbohidrato", dish: "Puré de papa", short: "puré" }
    ],
  },
  {
    id: "pollo-horno-gb",
    name: "Pollo británico al horno",
    keywords: ["pollo", "horno", "británico"],
    blurb: "Plato británico casero.",
    cuisine: "gb",
    countries: ["GB"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  }
];
