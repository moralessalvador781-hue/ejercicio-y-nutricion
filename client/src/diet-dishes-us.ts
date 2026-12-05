// Platillos de cocina Estadounidense, generados por scripts/gen-dishes.py.
// NO editar a mano: se regeneran con: python3 scripts/gen-dishes.py
import type { DishRecipe } from "./diet";

export const DISHES_US: DishRecipe[] = [
  {
    id: "hamburguesa-clasica",
    name: "Hamburguesa clásica",
    keywords: ["hamburguesa", "hamburguesa clásica"],
    blurb: "Hamburguesa con lechuga, jitomate y papas.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Res molida magra", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Pan para hamburguesa", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Pan para hamburguesa", short: "pan" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" }
    ],
  },
  {
    id: "hamburguesa-queso",
    name: "Hamburguesa con queso",
    keywords: ["hamburguesa", "hamburguesa con queso"],
    blurb: "Hamburguesa con lechuga, jitomate y papas.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Res molida magra", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Pan para hamburguesa", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Pan para hamburguesa", short: "pan" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" },
      { label: "Queso cheddar", amount: 30, unit: "g", kcal: 120, proteinG: 7.5, group: "Lácteos", role: "extra", dish: "Queso cheddar", short: "cheddar", maxAmount: 60 }
    ],
  },
  {
    id: "hamburguesa-doble",
    name: "Hamburguesa doble",
    keywords: ["hamburguesa", "hamburguesa doble"],
    blurb: "Hamburguesa con lechuga, jitomate y papas.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Res molida magra", amount: 180, unit: "g", kcal: 378, proteinG: 52.2, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Pan para hamburguesa", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Pan para hamburguesa", short: "pan" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" },
      { label: "Queso cheddar", amount: 30, unit: "g", kcal: 120, proteinG: 7.5, group: "Lácteos", role: "extra", dish: "Queso cheddar", short: "cheddar", maxAmount: 60 }
    ],
  },
  {
    id: "hamburguesa-pollo",
    name: "Hamburguesa de pollo",
    keywords: ["hamburguesa", "hamburguesa de pollo"],
    blurb: "Hamburguesa con lechuga, jitomate y papas.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo empanizado", amount: 120, unit: "g", kcal: 258, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Pollo empanizado", short: "pollo" },
      { label: "Pan para hamburguesa", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Pan para hamburguesa", short: "pan" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" }
    ],
  },
  {
    id: "hamburguesa-pavo",
    name: "Hamburguesa de pavo",
    keywords: ["hamburguesa", "hamburguesa de pavo"],
    blurb: "Hamburguesa con lechuga, jitomate y papas.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pavo a la plancha", amount: 120, unit: "g", kcal: 204, proteinG: 33.6, group: "Proteínas", role: "proteina", dish: "Pavo a la plancha", short: "pavo" },
      { label: "Pan para hamburguesa", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Pan para hamburguesa", short: "pan" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" }
    ],
  },
  {
    id: "hamburguesa-vegetariana",
    name: "Hamburguesa vegetariana",
    keywords: ["hamburguesa", "hamburguesa vegetariana"],
    blurb: "Hamburguesa con lechuga, jitomate y papas.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Frijoles de la olla", amount: 1, unit: "taza", kcal: 220, proteinG: 14, group: "Proteínas", role: "proteina", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Pan para hamburguesa", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Pan para hamburguesa", short: "pan" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" },
      { label: "Queso cheddar", amount: 20, unit: "g", kcal: 80, proteinG: 5.0, group: "Lácteos", role: "extra", dish: "Queso cheddar", short: "cheddar", maxAmount: 60 }
    ],
  },
  {
    id: "hamburguesa-bbq",
    name: "Hamburguesa barbecue",
    keywords: ["hamburguesa", "hamburguesa barbecue"],
    blurb: "Hamburguesa con lechuga, jitomate y papas.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Res molida magra", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Pan para hamburguesa", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Pan para hamburguesa", short: "pan" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" },
      { label: "Salsa barbecue", amount: 2, unit: "cda", kcal: 60, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa barbecue", short: "barbecue" },
      { label: "Tocino", amount: 1, unit: "reb", kcal: 45, proteinG: 3, group: "Proteínas", role: "extra", dish: "Tocino", short: "tocino", maxAmount: 3 }
    ],
  },
  {
    id: "hamburguesa-hawaiana",
    name: "Hamburguesa hawaiana",
    keywords: ["hamburguesa", "hamburguesa hawaiana"],
    blurb: "Hamburguesa con lechuga, jitomate y papas.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Jamón de pavo", amount: 2, unit: "reb", kcal: 60, proteinG: 10, group: "Proteínas", role: "proteina", dish: "Jamón de pavo", short: "jamón", maxAmount: 4 },
      { label: "Pan para hamburguesa", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Pan para hamburguesa", short: "pan" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" },
      { label: "Piña", amount: 0.25, unit: "taza", kcal: 20, proteinG: 0.2, group: "Frutas", role: "carbohidrato", dish: "Piña", short: "piña" }
    ],
  },
  {
    id: "hamburguesa-tocino",
    name: "Hamburguesa con tocino",
    keywords: ["hamburguesa", "hamburguesa con tocino"],
    blurb: "Hamburguesa con lechuga, jitomate y papas.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Res molida magra", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Pan para hamburguesa", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Pan para hamburguesa", short: "pan" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" },
      { label: "Tocino", amount: 2, unit: "reb", kcal: 90, proteinG: 6, group: "Proteínas", role: "extra", dish: "Tocino", short: "tocino", maxAmount: 3 },
      { label: "Queso cheddar", amount: 20, unit: "g", kcal: 80, proteinG: 5.0, group: "Lácteos", role: "extra", dish: "Queso cheddar", short: "cheddar", maxAmount: 60 }
    ],
  },
  {
    id: "hamburguesa-pescado",
    name: "Hamburguesa de pescado",
    keywords: ["hamburguesa", "hamburguesa de pescado"],
    blurb: "Hamburguesa con lechuga, jitomate y papas.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pescado empanizado", amount: 120, unit: "g", kcal: 228, proteinG: 28.8, group: "Proteínas", role: "proteina", dish: "Pescado empanizado", short: "pescado" },
      { label: "Pan para hamburguesa", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Pan para hamburguesa", short: "pan" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" }
    ],
  },
  {
    id: "alitas-bbq",
    name: "Alitas barbecue",
    keywords: ["alitas", "barbecue"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 150, unit: "g", kcal: 248, proteinG: 46.5, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Salsa barbecue", amount: 1, unit: "cda", kcal: 30, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa barbecue", short: "barbecue" }
    ],
  },
  {
    id: "alitas-buffalo",
    name: "Alitas buffalo",
    keywords: ["alitas", "buffalo"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 150, unit: "g", kcal: 248, proteinG: 46.5, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Salsa barbecue", amount: 1, unit: "cda", kcal: 30, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa barbecue", short: "barbecue" }
    ],
  },
  {
    id: "alitas-miel",
    name: "Alitas miel mostaza",
    keywords: ["alitas", "miel"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 150, unit: "g", kcal: 248, proteinG: 46.5, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Salsa barbecue", amount: 1, unit: "cda", kcal: 30, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa barbecue", short: "barbecue" }
    ],
  },
  {
    id: "alitas-limon",
    name: "Alitas limón pimienta",
    keywords: ["alitas", "limón"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 150, unit: "g", kcal: 248, proteinG: 46.5, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Salsa barbecue", amount: 1, unit: "cda", kcal: 30, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa barbecue", short: "barbecue" }
    ],
  },
  {
    id: "alitas-teriyaki",
    name: "Alitas teriyaki",
    keywords: ["alitas", "teriyaki"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 150, unit: "g", kcal: 248, proteinG: 46.5, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Salsa barbecue", amount: 1, unit: "cda", kcal: 30, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa barbecue", short: "barbecue" }
    ],
  },
  {
    id: "pollo-frito",
    name: "Pollo frito",
    keywords: ["pollo frito", "pollo"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo empanizado", amount: 150, unit: "g", kcal: 322, proteinG: 43.5, group: "Proteínas", role: "proteina", dish: "Pollo empanizado", short: "pollo" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Salsa barbecue", amount: 1, unit: "cda", kcal: 30, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa barbecue", short: "barbecue" }
    ],
  },
  {
    id: "pollo-frito-miel",
    name: "Pollo frito con miel",
    keywords: ["pollo frito", "miel"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo empanizado", amount: 150, unit: "g", kcal: 322, proteinG: 43.5, group: "Proteínas", role: "proteina", dish: "Pollo empanizado", short: "pollo" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Salsa barbecue", amount: 1, unit: "cda", kcal: 30, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa barbecue", short: "barbecue" }
    ],
  },
  {
    id: "tenders-pollo",
    name: "Tenders de pollo",
    keywords: ["tenders", "pollo"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo empanizado", amount: 120, unit: "g", kcal: 258, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Pollo empanizado", short: "pollo" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Salsa barbecue", amount: 1, unit: "cda", kcal: 30, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa barbecue", short: "barbecue" }
    ],
  },
  {
    id: "costillas-bbq-us",
    name: "Costillas barbecue",
    keywords: ["costillas", "barbecue", "cerdo"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 150, unit: "g", kcal: 285, proteinG: 40.5, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Salsa barbecue", amount: 1, unit: "cda", kcal: 30, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa barbecue", short: "barbecue" }
    ],
  },
  {
    id: "pulled-pork",
    name: "Pulled pork",
    keywords: ["pulled pork", "cerdo"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Cerdo guisado", amount: 120, unit: "g", kcal: 240, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Cerdo guisado", short: "cerdo" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Salsa barbecue", amount: 1, unit: "cda", kcal: 30, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa barbecue", short: "barbecue" }
    ],
  },
  {
    id: "mac-cheese",
    name: "Mac and cheese",
    keywords: ["mac and cheese", "pasta", "queso"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Queso cheddar", amount: 60, unit: "g", kcal: 240, proteinG: 15.0, group: "Lácteos", role: "proteina", dish: "Queso cheddar", short: "cheddar", maxAmount: 60 },
      { label: "Pasta cocida", amount: 1, unit: "taza", kcal: 200, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Pasta cocida", short: "pasta" },
      { label: "Leche entera", amount: 0.25, unit: "taza", kcal: 38, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Leche entera", short: "leche", maxAmount: 1 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "mac-cheese-pollo",
    name: "Mac and cheese con pollo",
    keywords: ["mac and cheese", "pollo"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Queso cheddar", amount: 40, unit: "g", kcal: 160, proteinG: 10.0, group: "Lácteos", role: "extra", dish: "Queso cheddar", short: "cheddar", maxAmount: 60 },
      { label: "Pasta cocida", amount: 1, unit: "taza", kcal: 200, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Pasta cocida", short: "pasta" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "ensalada-cesar-us",
    name: "Ensalada César con pollo",
    keywords: ["ensalada", "césar", "pollo"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Lechuga y jitomate", amount: 2, unit: "taza", kcal: 60, proteinG: 4, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Queso parmesano", amount: 10, unit: "g", kcal: 43, proteinG: 3.8, group: "Lácteos", role: "extra", dish: "Queso parmesano", short: "parmesano", maxAmount: 30 },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" }
    ],
  },
  {
    id: "ensalada-cobb",
    name: "Ensalada Cobb",
    keywords: ["ensalada", "cobb"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Lechuga y jitomate", amount: 2, unit: "taza", kcal: 60, proteinG: 4, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Tocino", amount: 1, unit: "reb", kcal: 45, proteinG: 3, group: "Proteínas", role: "extra", dish: "Tocino", short: "tocino", maxAmount: 3 }
    ],
  },
  {
    id: "ensalada-waldorf",
    name: "Ensalada Waldorf",
    keywords: ["ensalada", "waldorf"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Manzana", amount: 0.5, unit: "pza", kcal: 40, proteinG: 0.2, group: "Frutas", role: "carbohidrato", dish: "Manzana", short: "manzana" },
      { label: "Apio", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Apio", short: "apio" },
      { label: "Nueces", amount: 15, unit: "g", kcal: 98, proteinG: 2.6, group: "Grasas buenas", role: "grasa", dish: "Nueces", short: "nueces", maxAmount: 30 },
      { label: "Lechuga y jitomate", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "ensalada-atun-us",
    name: "Ensalada de atún",
    keywords: ["ensalada", "atún"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 1, unit: "lata", kcal: 150, proteinG: 26, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Lechuga y jitomate", amount: 2, unit: "taza", kcal: 60, proteinG: 4, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Pan integral", amount: 1, unit: "reb", kcal: 80, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" }
    ],
  },
  {
    id: "ensalada-southwest",
    name: "Ensalada southwest",
    keywords: ["ensalada", "southwest", "pollo"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Frijoles de la olla", amount: 0.25, unit: "taza", kcal: 55, proteinG: 3.5, group: "Proteínas", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Elote", amount: 0.5, unit: "pza", kcal: 50, proteinG: 1.5, group: "Carbohidratos", role: "carbohidrato", dish: "Elote", short: "elote" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Lechuga y jitomate", amount: 2, unit: "taza", kcal: 60, proteinG: 4, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "club-sandwich",
    name: "Club sandwich",
    keywords: ["sándwich", "club", "pollo"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Jamón de pavo", amount: 1, unit: "reb", kcal: 30, proteinG: 5, group: "Proteínas", role: "proteina", dish: "Jamón de pavo", short: "jamón", maxAmount: 4 },
      { label: "Pan integral", amount: 2, unit: "reb", kcal: 160, proteinG: 6, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" }
    ],
  },
  {
    id: "blt",
    name: "Sándwich BLT",
    keywords: ["sándwich", "blt", "tocino"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Tocino", amount: 2, unit: "reb", kcal: 90, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Tocino", short: "tocino", maxAmount: 3 },
      { label: "Lechuga y jitomate", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Pan integral", amount: 2, unit: "reb", kcal: 160, proteinG: 6, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 }
    ],
  },
  {
    id: "philly-cheesesteak",
    name: "Philly cheesesteak",
    keywords: ["sándwich", "philly", "res"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Res a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Queso cheddar", amount: 30, unit: "g", kcal: 120, proteinG: 7.5, group: "Lácteos", role: "extra", dish: "Queso cheddar", short: "cheddar", maxAmount: 60 },
      { label: "Pan baguette", amount: 2, unit: "reb", kcal: 160, proteinG: 5.0, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Pimiento y cebolla", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.4, group: "Verduras", role: "verdura", dish: "Pimiento y cebolla", short: "pimiento" }
    ],
  },
  {
    id: "reuben",
    name: "Sándwich Reuben",
    keywords: ["sándwich", "reuben", "res"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Res guisada", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res guisada", short: "res" },
      { label: "Queso cheddar", amount: 30, unit: "g", kcal: 120, proteinG: 7.5, group: "Lácteos", role: "extra", dish: "Queso cheddar", short: "cheddar", maxAmount: 60 },
      { label: "Pan integral", amount: 2, unit: "reb", kcal: 160, proteinG: 6, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" },
      { label: "Repollo", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Repollo", short: "repollo" }
    ],
  },
  {
    id: "grilled-cheese",
    name: "Grilled cheese",
    keywords: ["sándwich", "queso"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Queso cheddar", amount: 60, unit: "g", kcal: 240, proteinG: 15.0, group: "Lácteos", role: "proteina", dish: "Queso cheddar", short: "cheddar", maxAmount: 60 },
      { label: "Pan integral", amount: 2, unit: "reb", kcal: 160, proteinG: 6, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" },
      { label: "Mantequilla", amount: 1, unit: "cda", kcal: 100, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mantequilla", short: "mantequilla" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" }
    ],
  },
  {
    id: "tuna-melt",
    name: "Tuna melt",
    keywords: ["sándwich", "atún"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 1, unit: "lata", kcal: 150, proteinG: 26, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Queso cheddar", amount: 30, unit: "g", kcal: 120, proteinG: 7.5, group: "Lácteos", role: "extra", dish: "Queso cheddar", short: "cheddar", maxAmount: 60 },
      { label: "Pan integral", amount: 2, unit: "reb", kcal: 160, proteinG: 6, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "pancakes",
    name: "Pancakes con fruta",
    keywords: ["pancakes", "desayuno"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Harina para pancakes", amount: 0.5, unit: "taza", kcal: 75, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Avena cocida", short: "avena" },
      { label: "Plátano", amount: 0.5, unit: "pza", kcal: 52, proteinG: 0.5, group: "Frutas", role: "carbohidrato", dish: "Plátano", short: "plátano" },
      { label: "Fresas", amount: 0.5, unit: "taza", kcal: 25, proteinG: 0.5, group: "Frutas", role: "carbohidrato", dish: "Fresas", short: "fresas" },
      { label: "Miel", amount: 1, unit: "cda", kcal: 60, proteinG: 0, group: "Carbohidratos", role: "extra", dish: "Miel", short: "miel" }
    ],
  },
  {
    id: "waffles",
    name: "Waffles con fruta",
    keywords: ["waffles", "desayuno"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Harina para waffles", amount: 0.5, unit: "taza", kcal: 75, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Avena cocida", short: "avena" },
      { label: "Plátano", amount: 0.5, unit: "pza", kcal: 52, proteinG: 0.5, group: "Frutas", role: "carbohidrato", dish: "Plátano", short: "plátano" },
      { label: "Fresas", amount: 0.5, unit: "taza", kcal: 25, proteinG: 0.5, group: "Frutas", role: "carbohidrato", dish: "Fresas", short: "fresas" }
    ],
  },
  {
    id: "huevos-benedictinos",
    name: "Huevos benedictinos",
    keywords: ["huevos", "benedictinos", "desayuno"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Jamón de pavo", amount: 1, unit: "reb", kcal: 30, proteinG: 5, group: "Proteínas", role: "proteina", dish: "Jamón de pavo", short: "jamón", maxAmount: 4 },
      { label: "Pan integral", amount: 1, unit: "reb", kcal: 80, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" },
      { label: "Espinaca", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" }
    ],
  },
  {
    id: "bagel-salmon",
    name: "Bagel con salmón",
    keywords: ["bagel", "salmón", "desayuno"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Salmón a la plancha", amount: 60, unit: "g", kcal: 126, proteinG: 15.0, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón" },
      { label: "Queso crema", amount: 20, unit: "g", kcal: 70, proteinG: 1.2, group: "Lácteos", role: "extra", dish: "Queso crema", short: "queso crema", maxAmount: 30 },
      { label: "Pan bagel", amount: 1, unit: "pza", kcal: 280, proteinG: 11, group: "Carbohidratos", role: "carbohidrato", dish: "Pan bagel", short: "bagel" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" }
    ],
  },
  {
    id: "tostada-francesa",
    name: "Tostada francesa",
    keywords: ["tostada francesa", "desayuno"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Pan integral", amount: 2, unit: "reb", kcal: 160, proteinG: 6, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" },
      { label: "Plátano", amount: 0.5, unit: "pza", kcal: 52, proteinG: 0.5, group: "Frutas", role: "carbohidrato", dish: "Plátano", short: "plátano" },
      { label: "Fresas", amount: 0.5, unit: "taza", kcal: 25, proteinG: 0.5, group: "Frutas", role: "carbohidrato", dish: "Fresas", short: "fresas" }
    ],
  },
  {
    id: "clam-chowder",
    name: "Clam chowder",
    keywords: ["sopa", "clam chowder", "almejas"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Almejas", amount: 1, unit: "taza", kcal: 140, proteinG: 22, group: "Proteínas", role: "proteina", dish: "Almejas", short: "almejas", maxAmount: 1.5 },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Leche entera", amount: 0.5, unit: "taza", kcal: 75, proteinG: 4.0, group: "Lácteos", role: "extra", dish: "Leche entera", short: "leche", maxAmount: 1 },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" }
    ],
  },
  {
    id: "sopa-tomate-us",
    name: "Sopa de tomate",
    keywords: ["sopa", "tomate"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Queso cheddar", amount: 40, unit: "g", kcal: 160, proteinG: 10.0, group: "Lácteos", role: "proteina", dish: "Queso cheddar", short: "cheddar", maxAmount: 60 },
      { label: "Caldo de jitomate", amount: 1, unit: "taza", kcal: 40, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de jitomate", short: "caldo" },
      { label: "Pan integral", amount: 1, unit: "reb", kcal: 80, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" },
      { label: "Espinaca", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" }
    ],
  },
  {
    id: "chili-carne",
    name: "Chili con carne",
    keywords: ["chili", "res", "frijoles"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Res molida magra", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Frijoles de la olla", amount: 0.5, unit: "taza", kcal: 110, proteinG: 7.0, group: "Proteínas", role: "proteina", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Queso cheddar", amount: 20, unit: "g", kcal: 80, proteinG: 5.0, group: "Lácteos", role: "extra", dish: "Queso cheddar", short: "cheddar", maxAmount: 60 }
    ],
  },
  {
    id: "chili-pollo",
    name: "Chili de pollo",
    keywords: ["chili", "pollo", "frijoles"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo deshebrado", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo deshebrado", short: "pollo" },
      { label: "Frijoles de la olla", amount: 0.5, unit: "taza", kcal: 110, proteinG: 7.0, group: "Proteínas", role: "proteina", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "bowl-buddha",
    name: "Buddha bowl",
    keywords: ["bowl", "vegetariano"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 1, unit: "taza", kcal: 270, proteinG: 15, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Quinoa cocida", amount: 1, unit: "taza", kcal: 220, proteinG: 8, group: "Carbohidratos", role: "carbohidrato", dish: "Quinoa cocida", short: "quinoa" },
      { label: "Espinaca", amount: 1, unit: "taza", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Camote cocido", amount: 0.5, unit: "pza", kcal: 65, proteinG: 1.0, group: "Carbohidratos", role: "carbohidrato", dish: "Camote cocido", short: "camote" }
    ],
  },
  {
    id: "bowl-poke",
    name: "Poke bowl",
    keywords: ["poke", "atún", "bowl"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 1, unit: "lata", kcal: 150, proteinG: 26, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Edamame", amount: 0.5, unit: "taza", kcal: 60, proteinG: 5.5, group: "Proteínas", role: "proteina", dish: "Edamame", short: "edamame", maxAmount: 1 },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" }
    ],
  },
  {
    id: "filete-res-us",
    name: "Filete de res",
    keywords: ["filete", "res"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Res a la plancha", amount: 150, unit: "g", kcal: 315, proteinG: 43.5, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Puré de papa", amount: 1, unit: "taza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Puré de papa", short: "puré" },
      { label: "Ejotes", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Ejotes", short: "ejotes" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "salmon-us",
    name: "Salmón a la parrilla",
    keywords: ["salmón", "parrilla"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Salmón a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Espárragos", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "verdura", dish: "Espárragos", short: "espárragos" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "nachos",
    name: "Nachos con queso",
    keywords: ["nachos", "queso"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Res molida magra", amount: 80, unit: "g", kcal: 168, proteinG: 23.2, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Queso cheddar", amount: 40, unit: "g", kcal: 160, proteinG: 10.0, group: "Lácteos", role: "extra", dish: "Queso cheddar", short: "cheddar", maxAmount: 60 },
      { label: "Totopos horneados", amount: 1, unit: "taza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Totopos horneados", short: "totopos" },
      { label: "Frijoles de la olla", amount: 0.25, unit: "taza", kcal: 55, proteinG: 3.5, group: "Proteínas", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "aros-cebolla",
    name: "Aros de cebolla con pollo",
    keywords: ["aros", "cebolla", "pollo"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Cebolla", amount: 1, unit: "taza", kcal: 10, proteinG: 0.3, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Salsa barbecue", amount: 1, unit: "cda", kcal: 30, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa barbecue", short: "barbecue" }
    ],
  },
  {
    id: "pot-pie-pollo",
    name: "Pot pie de pollo",
    keywords: ["pot pie", "pollo"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo cocido", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Zanahoria y calabaza", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Masa de pot pie", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" }
    ],
  },
  {
    id: "meatloaf",
    name: "Meatloaf",
    keywords: ["meatloaf", "res"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Res molida magra", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Puré de papa", amount: 1, unit: "taza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Puré de papa", short: "puré" },
      { label: "Ejotes", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Ejotes", short: "ejotes" },
      { label: "Salsa de tomate", amount: 0.25, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" }
    ],
  },
  {
    id: "jambalaya",
    name: "Jambalaya",
    keywords: ["jambalaya", "pollo", "camarón"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Camarones", amount: 60, unit: "g", kcal: 60, proteinG: 14.4, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" },
      { label: "Salchicha", amount: 1, unit: "pza", kcal: 140, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Salchicha", short: "salchicha", maxAmount: 2 }
    ],
  },
  {
    id: "gumbo",
    name: "Gumbo",
    keywords: ["gumbo", "pollo", "camarón"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Camarones", amount: 60, unit: "g", kcal: 60, proteinG: 14.4, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" }
    ],
  },
  {
    id: "po-boy",
    name: "Po' boy de camarón",
    keywords: ["po' boy", "camarón", "sándwich"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Camarones", amount: 120, unit: "g", kcal: 120, proteinG: 28.8, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Pan baguette", amount: 2, unit: "reb", kcal: 160, proteinG: 5.0, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" }
    ],
  },
  {
    id: "sliders",
    name: "Sliders de res",
    keywords: ["sliders", "res"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Res molida magra", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Queso cheddar", amount: 20, unit: "g", kcal: 80, proteinG: 5.0, group: "Lácteos", role: "extra", dish: "Queso cheddar", short: "cheddar", maxAmount: 60 },
      { label: "Pan para hamburguesa", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Pan para hamburguesa", short: "pan" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "wrap-pollo",
    name: "Wrap de pollo",
    keywords: ["wrap", "pollo"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Tortillas de harina", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Lechuga y jitomate", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" }
    ],
  },
  {
    id: "wrap-atun",
    name: "Wrap de atún",
    keywords: ["wrap", "atún"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 1, unit: "lata", kcal: 150, proteinG: 26, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Tortillas de harina", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Lechuga y jitomate", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" }
    ],
  },
  {
    id: "wrap-vegetariano",
    name: "Wrap vegetariano",
    keywords: ["wrap", "vegetariano"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Hummus", amount: 0.25, unit: "taza", kcal: 80, proteinG: 2.0, group: "Proteínas", role: "proteina", dish: "Hummus", short: "hummus", maxAmount: 1 },
      { label: "Tortillas de harina", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" }
    ],
  },
  {
    id: "hot-dog",
    name: "Hot dog",
    keywords: ["hot dog", "salchicha"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Salchicha", amount: 1, unit: "pza", kcal: 140, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Salchicha", short: "salchicha", maxAmount: 2 },
      { label: "Pan para hot dog", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Pan para hamburguesa", short: "pan" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Mostaza", amount: 1, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Mostaza", short: "mostaza" },
      { label: "Jitomate", amount: 0.25, unit: "taza", kcal: 4, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" }
    ],
  },
  {
    id: "hot-dog-pollo",
    name: "Hot dog de pollo",
    keywords: ["hot dog", "pollo"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Pan para hot dog", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Pan para hamburguesa", short: "pan" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Mostaza", amount: 1, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Mostaza", short: "mostaza" }
    ],
  },
  {
    id: "hash-browns",
    name: "Hash browns con huevo",
    keywords: ["hash browns", "huevo", "desayuno"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Jamón de pavo", amount: 1, unit: "reb", kcal: 30, proteinG: 5, group: "Proteínas", role: "proteina", dish: "Jamón de pavo", short: "jamón", maxAmount: 4 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "burrito-us",
    name: "Burrito de pollo",
    keywords: ["burrito", "pollo"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Tortillas de harina", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Frijoles de la olla", amount: 0.25, unit: "taza", kcal: 55, proteinG: 3.5, group: "Proteínas", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" }
    ],
  },
  {
    id: "quesadilla-us",
    name: "Quesadilla de pollo",
    keywords: ["quesadilla", "pollo"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Queso cheddar", amount: 30, unit: "g", kcal: 120, proteinG: 7.5, group: "Lácteos", role: "extra", dish: "Queso cheddar", short: "cheddar", maxAmount: 60 },
      { label: "Tortillas de harina", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Pimiento morrón", amount: 0.25, unit: "taza", kcal: 4, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" }
    ],
  },
  {
    id: "ensalada-fruta-us",
    name: "Ensalada de frutas",
    keywords: ["ensalada", "frutas"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Yogur griego natural", amount: 0.5, unit: "taza", kcal: 70, proteinG: 10.0, group: "Lácteos", role: "proteina", dish: "Yogur griego natural", short: "yogur", maxAmount: 1 },
      { label: "Fresas", amount: 0.5, unit: "taza", kcal: 25, proteinG: 0.5, group: "Frutas", role: "carbohidrato", dish: "Fresas", short: "fresas" },
      { label: "Plátano", amount: 0.5, unit: "pza", kcal: 52, proteinG: 0.5, group: "Frutas", role: "carbohidrato", dish: "Plátano", short: "plátano" },
      { label: "Uvas", amount: 0.5, unit: "taza", kcal: 30, proteinG: 0.5, group: "Frutas", role: "carbohidrato", dish: "Uvas", short: "uvas" },
      { label: "Granola", amount: 0.25, unit: "taza", kcal: 50, proteinG: 1.2, group: "Carbohidratos", role: "carbohidrato", dish: "Granola", short: "granola" }
    ],
  },
  {
    id: "avena-us",
    name: "Avena con fruta",
    keywords: ["avena", "desayuno"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Yogur griego natural", amount: 0.5, unit: "taza", kcal: 70, proteinG: 10.0, group: "Lácteos", role: "proteina", dish: "Yogur griego natural", short: "yogur", maxAmount: 1 },
      { label: "Avena cocida", amount: 1, unit: "taza", kcal: 150, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Avena cocida", short: "avena" },
      { label: "Plátano", amount: 0.5, unit: "pza", kcal: 52, proteinG: 0.5, group: "Frutas", role: "carbohidrato", dish: "Plátano", short: "plátano" },
      { label: "Fresas", amount: 0.5, unit: "taza", kcal: 25, proteinG: 0.5, group: "Frutas", role: "carbohidrato", dish: "Fresas", short: "fresas" },
      { label: "Almendras", amount: 10, unit: "g", kcal: 58, proteinG: 2.1, group: "Grasas buenas", role: "grasa", dish: "Almendras", short: "almendras", maxAmount: 30 }
    ],
  },
  {
    id: "sopa-pollo-us",
    name: "Sopa de pollo con fideos",
    keywords: ["sopa", "pollo", "fideos"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo cocido", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Fideos ramen", amount: 0.5, unit: "taza", kcal: 100, proteinG: 3.5, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos ramen", short: "fideos" },
      { label: "Zanahoria y calabaza", amount: 1, unit: "taza", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "ensalada-pasta-us",
    name: "Ensalada de pasta",
    keywords: ["ensalada", "pasta"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Pasta cocida", amount: 0.5, unit: "taza", kcal: 100, proteinG: 3.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pasta cocida", short: "pasta" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Aceite de oliva", amount: 1, unit: "cda", kcal: 120, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Aceite de oliva", short: "aceite de oliva" }
    ],
  },
  {
    id: "pollo-bbq-us",
    name: "Pollo barbecue",
    keywords: ["pollo", "barbecue"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa barbecue", amount: 2, unit: "cda", kcal: 60, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa barbecue", short: "barbecue" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Elote", amount: 0.5, unit: "pza", kcal: 50, proteinG: 1.5, group: "Carbohidratos", role: "carbohidrato", dish: "Elote", short: "elote" }
    ],
  },
  {
    id: "cerdo-asado-us",
    name: "Cerdo asado",
    keywords: ["cerdo", "asado"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 120, unit: "g", kcal: 228, proteinG: 32.4, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Puré de papa", amount: 1, unit: "taza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Puré de papa", short: "puré" },
      { label: "Ejotes", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Ejotes", short: "ejotes" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" }
    ],
  },
  {
    id: "pavo-asado-us",
    name: "Pavo asado",
    keywords: ["pavo", "asado"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pavo a la plancha", amount: 120, unit: "g", kcal: 204, proteinG: 33.6, group: "Proteínas", role: "proteina", dish: "Pavo a la plancha", short: "pavo" },
      { label: "Puré de papa", amount: 1, unit: "taza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Puré de papa", short: "puré" },
      { label: "Ejotes", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Ejotes", short: "ejotes" },
      { label: "Arándanos", amount: 0.25, unit: "taza", kcal: 20, proteinG: 0.2, group: "Frutas", role: "carbohidrato", dish: "Arándanos", short: "arándanos" }
    ],
  },
  {
    id: "salmon-horneado-us",
    name: "Salmón al horno",
    keywords: ["salmón", "horno"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Salmón a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Brócoli", amount: 1, unit: "taza", kcal: 30, proteinG: 3, group: "Verduras", role: "verdura", dish: "Brócoli", short: "brócoli" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "trucha-us",
    name: "Trucha al horno",
    keywords: ["trucha", "pescado"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Espinaca", amount: 1, unit: "taza", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "ensalada-quinoa-us",
    name: "Ensalada de quinoa",
    keywords: ["ensalada", "quinoa"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 0.5, unit: "taza", kcal: 135, proteinG: 7.5, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Quinoa cocida", amount: 1, unit: "taza", kcal: 220, proteinG: 8, group: "Carbohidratos", role: "carbohidrato", dish: "Quinoa cocida", short: "quinoa" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Aceite de oliva", amount: 1, unit: "cda", kcal: 120, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Aceite de oliva", short: "aceite de oliva" }
    ],
  },
  {
    id: "tacos-pescado-us",
    name: "Tacos de pescado estilo Baja",
    keywords: ["tacos", "pescado", "Baja"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pescado empanizado", amount: 100, unit: "g", kcal: 190, proteinG: 24.0, group: "Proteínas", role: "proteina", dish: "Pescado empanizado", short: "pescado" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Repollo", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Repollo", short: "repollo" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "sopa-calabaza-us",
    name: "Sopa de calabaza",
    keywords: ["sopa", "calabaza"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Queso crema", amount: 20, unit: "g", kcal: 70, proteinG: 1.2, group: "Lácteos", role: "proteina", dish: "Queso crema", short: "queso crema", maxAmount: 30 },
      { label: "Calabacitas", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Calabacitas", short: "calabacitas" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" },
      { label: "Pan integral", amount: 1, unit: "reb", kcal: 80, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" }
    ],
  },
  {
    id: "huevos-benedictinos-salmon",
    name: "Huevos benedictinos con salmón",
    keywords: ["huevos", "benedictinos", "salmón"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Salmón a la plancha", amount: 60, unit: "g", kcal: 126, proteinG: 15.0, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón" },
      { label: "Pan integral", amount: 1, unit: "reb", kcal: 80, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" },
      { label: "Espinaca", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" }
    ],
  },
  {
    id: "sandwich-pavo",
    name: "Sándwich de pavo",
    keywords: ["sándwich", "pavo"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pavo a la plancha", amount: 100, unit: "g", kcal: 170, proteinG: 28.0, group: "Proteínas", role: "proteina", dish: "Pavo a la plancha", short: "pavo" },
      { label: "Pan integral", amount: 2, unit: "reb", kcal: 160, proteinG: 6, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" }
    ],
  },
  {
    id: "ensalada-lentejas-us",
    name: "Ensalada de lentejas",
    keywords: ["ensalada", "lentejas"],
    blurb: "Plato estadounidense casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Lentejas cocidas", amount: 1, unit: "taza", kcal: 230, proteinG: 18, group: "Proteínas", role: "proteina", dish: "Lentejas cocidas", short: "lentejas", maxAmount: 1.5 },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Aceite de oliva", amount: 1, unit: "cda", kcal: 120, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Aceite de oliva", short: "aceite de oliva" },
      { label: "Pan integral", amount: 1, unit: "reb", kcal: 80, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" }
    ],
  },
  {
    id: "us-ensalada-pollo",
    name: "Ensalada de pollo con mayonesa",
    keywords: ["ensalada", "pollo"],
    blurb: "Plato casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Lechuga y jitomate", amount: 2, unit: "taza", kcal: 60, proteinG: 4, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" },
      { label: "Pan integral", amount: 1, unit: "reb", kcal: 80, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" }
    ],
  },
  {
    id: "us-pollo-hierbas",
    name: "Pollo al horno con hierbas",
    keywords: ["pollo", "horno"],
    blurb: "Plato casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "us-pescado-limon",
    name: "Pescado con limón",
    keywords: ["pescado", "limón"],
    blurb: "Plato casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" },
      { label: "Espinaca", amount: 1, unit: "taza", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" }
    ],
  },
  {
    id: "us-sandwich-atun",
    name: "Sándwich de atún",
    keywords: ["sándwich", "atún"],
    blurb: "Plato casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 1, unit: "lata", kcal: 150, proteinG: 26, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Pan integral", amount: 2, unit: "reb", kcal: 160, proteinG: 6, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" }
    ],
  },
  {
    id: "us-sopa-elote",
    name: "Sopa de elote",
    keywords: ["sopa", "elote"],
    blurb: "Plato casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo cocido", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Elote", amount: 1, unit: "pza", kcal: 100, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Elote", short: "elote" },
      { label: "Leche entera", amount: 0.25, unit: "taza", kcal: 38, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Leche entera", short: "leche", maxAmount: 1 },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "us-ensalada-espinaca",
    name: "Ensalada de espinaca",
    keywords: ["ensalada", "espinaca"],
    blurb: "Plato casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Espinaca", amount: 2, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Fresas", amount: 0.25, unit: "taza", kcal: 12, proteinG: 0.2, group: "Frutas", role: "carbohidrato", dish: "Fresas", short: "fresas" },
      { label: "Almendras", amount: 10, unit: "g", kcal: 58, proteinG: 2.1, group: "Grasas buenas", role: "grasa", dish: "Almendras", short: "almendras", maxAmount: 30 }
    ],
  },
  {
    id: "us-tacos-pollo",
    name: "Tacos de pollo estilo Tex-Mex",
    keywords: ["tacos", "pollo", "Tex-Mex"],
    blurb: "Plato casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Tortillas de harina", amount: 2, unit: "pza", kcal: 180, proteinG: 5.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Queso cheddar", amount: 20, unit: "g", kcal: 80, proteinG: 5.0, group: "Lácteos", role: "extra", dish: "Queso cheddar", short: "cheddar", maxAmount: 60 },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" }
    ],
  },
  {
    id: "us-arroz-pollo-sur",
    name: "Arroz con pollo estilo sureño",
    keywords: ["arroz", "pollo"],
    blurb: "Plato casero.",
    cuisine: "us",
    countries: ["US"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Ejotes", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Ejotes", short: "ejotes" },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" }
    ],
  }
];
