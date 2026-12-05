// Platillos de cocina Española, generados por scripts/gen-dishes.py.
// NO editar a mano: se regeneran con: python3 scripts/gen-dishes.py
import type { DishRecipe } from "./diet";

export const DISHES_ES: DishRecipe[] = [
  {
    id: "paella-mariscos",
    name: "Paella de mariscos",
    keywords: ["paella", "mariscos"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Camarones", amount: 80, unit: "g", kcal: 80, proteinG: 19.2, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Mejillones", amount: 0.5, unit: "taza", kcal: 75, proteinG: 10.0, group: "Proteínas", role: "proteina", dish: "Mejillones", short: "mejillones", maxAmount: 1.5 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "paella-pollo",
    name: "Paella de pollo",
    keywords: ["paella", "pollo"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Ejotes", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Ejotes", short: "ejotes" },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "paella-mixta",
    name: "Paella mixta",
    keywords: ["paella", "mixta"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 60, unit: "g", kcal: 99, proteinG: 18.6, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Camarones", amount: 60, unit: "g", kcal: 60, proteinG: 14.4, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" },
      { label: "Ejotes", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Ejotes", short: "ejotes" }
    ],
  },
  {
    id: "paella-vegetariana",
    name: "Paella vegetariana",
    keywords: ["paella", "vegetariana"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 0.5, unit: "taza", kcal: 135, proteinG: 7.5, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" },
      { label: "Ejotes", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Ejotes", short: "ejotes" },
      { label: "Alcachofa", amount: 0.5, unit: "taza", kcal: 30, proteinG: 2.0, group: "Verduras", role: "verdura", dish: "Alcachofa", short: "alcachofa" }
    ],
  },
  {
    id: "paella-negra",
    name: "Paella negra",
    keywords: ["paella", "calamar"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Calamares", amount: 120, unit: "g", kcal: 120, proteinG: 21.6, group: "Proteínas", role: "proteina", dish: "Calamares", short: "calamar" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Ajo", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Ajo", short: "ajo" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "tortilla-espanola",
    name: "Tortilla española",
    keywords: ["tortilla", "patatas", "huevo"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "tortilla-calabacin-es",
    name: "Tortilla de calabacín",
    keywords: ["tortilla", "calabacín", "huevo"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Calabacitas", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Calabacitas", short: "calabacitas" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "gazpacho",
    name: "Gazpacho",
    keywords: ["gazpacho", "sopa fría"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Queso feta", amount: 30, unit: "g", kcal: 78, proteinG: 4.2, group: "Lácteos", role: "proteina", dish: "Queso feta", short: "feta", maxAmount: 60 },
      { label: "Jitomate", amount: 1, unit: "taza", kcal: 15, proteinG: 1, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" }
    ],
  },
  {
    id: "salmorejo",
    name: "Salmorejo",
    keywords: ["salmorejo", "sopa fría"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Jitomate", amount: 1, unit: "taza", kcal: 15, proteinG: 1, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Jamón de pavo", amount: 1, unit: "reb", kcal: 30, proteinG: 5, group: "Proteínas", role: "proteina", dish: "Jamón de pavo", short: "jamón", maxAmount: 4 }
    ],
  },
  {
    id: "jamon-iberico",
    name: "Jamón ibérico con pan",
    keywords: ["jamón", "ibérico"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Jamón ibérico", amount: 2, unit: "reb", kcal: 60, proteinG: 10, group: "Proteínas", role: "proteina", dish: "Jamón de pavo", short: "jamón", maxAmount: 4 },
      { label: "Pan baguette", amount: 2, unit: "reb", kcal: 160, proteinG: 5.0, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Aceite de oliva", amount: 1, unit: "cda", kcal: 120, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Aceite de oliva", short: "aceite de oliva" }
    ],
  },
  {
    id: "croquetas-jamon",
    name: "Croquetas de jamón",
    keywords: ["croquetas", "jamón"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Jamón de pavo", amount: 2, unit: "reb", kcal: 60, proteinG: 10, group: "Proteínas", role: "proteina", dish: "Jamón de pavo", short: "jamón", maxAmount: 4 },
      { label: "Leche entera", amount: 0.25, unit: "taza", kcal: 38, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Leche entera", short: "leche", maxAmount: 1 },
      { label: "Pan rallado", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "croquetas-pollo",
    name: "Croquetas de pollo",
    keywords: ["croquetas", "pollo"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Pollo deshebrado", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo deshebrado", short: "pollo" },
      { label: "Leche entera", amount: 0.25, unit: "taza", kcal: 38, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Leche entera", short: "leche", maxAmount: 1 },
      { label: "Pan rallado", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "patatas-bravas",
    name: "Patatas bravas",
    keywords: ["patatas bravas", "papa"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Salsa de tomate", amount: 0.25, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" }
    ],
  },
  {
    id: "pulpo-gallega",
    name: "Pulpo a la gallega",
    keywords: ["pulpo", "gallega"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Pulpo", amount: 120, unit: "g", kcal: 120, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Pulpo", short: "pulpo" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Aceite de oliva", amount: 1, unit: "cda", kcal: 120, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Aceite de oliva", short: "aceite de oliva" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "fabada",
    name: "Fabada asturiana",
    keywords: ["fabada", "frijoles"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Frijoles de la olla", amount: 1, unit: "taza", kcal: 220, proteinG: 14, group: "Proteínas", role: "proteina", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Chorizo", amount: 40, unit: "g", kcal: 120, proteinG: 8.0, group: "Proteínas", role: "proteina", dish: "Chorizo", short: "chorizo", maxAmount: 60 },
      { label: "Jamón de pavo", amount: 1, unit: "reb", kcal: 30, proteinG: 5, group: "Proteínas", role: "proteina", dish: "Jamón de pavo", short: "jamón", maxAmount: 4 },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" }
    ],
  },
  {
    id: "cocido",
    name: "Cocido madrileño",
    keywords: ["cocido", "garbanzos"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 1, unit: "taza", kcal: 270, proteinG: 15, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Pollo cocido", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Repollo", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Repollo", short: "repollo" }
    ],
  },
  {
    id: "bacalao-pil-pil",
    name: "Bacalao al pil pil",
    keywords: ["bacalao", "pescado"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Ajo", amount: 2, unit: "pza", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Ajo", short: "ajo" },
      { label: "Aceite de oliva", amount: 1, unit: "cda", kcal: 120, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Aceite de oliva", short: "aceite de oliva" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" }
    ],
  },
  {
    id: "bacalao-tomate",
    name: "Bacalao con tomate",
    keywords: ["bacalao", "tomate"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Salsa de tomate", amount: 0.5, unit: "taza", kcal: 30, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "gambas-ajillo",
    name: "Gambas al ajillo",
    keywords: ["gambas", "camarón", "ajo"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Camarones", amount: 120, unit: "g", kcal: 120, proteinG: 28.8, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Ajo", amount: 2, unit: "pza", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Ajo", short: "ajo" },
      { label: "Aceite de oliva", amount: 1, unit: "cda", kcal: 120, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Aceite de oliva", short: "aceite de oliva" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "pimientos-rellenos",
    name: "Pimientos rellenos",
    keywords: ["pimientos", "res"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Res molida magra", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Pimiento morrón", amount: 1, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de tomate", amount: 0.25, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" }
    ],
  },
  {
    id: "albondigas-es",
    name: "Albóndigas a la jardinera",
    keywords: ["albóndigas", "res"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Res molida magra", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Chícharos", amount: 0.5, unit: "taza", kcal: 30, proteinG: 2.0, group: "Verduras", role: "verdura", dish: "Chícharos", short: "chícharos" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" }
    ],
  },
  {
    id: "pollo-ajillo",
    name: "Pollo al ajillo",
    keywords: ["pollo", "ajillo"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Ajo", amount: 2, unit: "pza", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Ajo", short: "ajo" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "chorizo-sidra",
    name: "Chorizo a la sidra",
    keywords: ["chorizo", "sidra"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Chorizo", amount: 60, unit: "g", kcal: 180, proteinG: 12.0, group: "Proteínas", role: "proteina", dish: "Chorizo", short: "chorizo", maxAmount: 60 },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" }
    ],
  },
  {
    id: "empanada-gallega",
    name: "Empanada gallega",
    keywords: ["empanada", "atún"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 0.5, unit: "lata", kcal: 75, proteinG: 13.0, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Masa de empanada", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 }
    ],
  },
  {
    id: "empanada-carne",
    name: "Empanada de carne",
    keywords: ["empanada", "res"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Res molida magra", amount: 80, unit: "g", kcal: 168, proteinG: 23.2, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Masa de empanada", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 }
    ],
  },
  {
    id: "bocadillo-calamares",
    name: "Bocadillo de calamares",
    keywords: ["bocadillo", "calamares"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Calamares", amount: 100, unit: "g", kcal: 100, proteinG: 18.0, group: "Proteínas", role: "proteina", dish: "Calamares", short: "calamar" },
      { label: "Pan baguette", amount: 2, unit: "reb", kcal: 160, proteinG: 5.0, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" }
    ],
  },
  {
    id: "bocadillo-tortilla",
    name: "Bocadillo de tortilla",
    keywords: ["bocadillo", "tortilla", "huevo"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Pan baguette", amount: 2, unit: "reb", kcal: 160, proteinG: 5.0, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Ensalada verde", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "ensalada-mixta-es",
    name: "Ensalada mixta",
    keywords: ["ensalada", "mixta"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 0.5, unit: "lata", kcal: 75, proteinG: 13.0, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Lechuga y jitomate", amount: 2, unit: "taza", kcal: 60, proteinG: 4, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Aceite de oliva", amount: 1, unit: "cda", kcal: 120, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Aceite de oliva", short: "aceite de oliva" }
    ],
  },
  {
    id: "sopa-ajo-es",
    name: "Sopa de ajo",
    keywords: ["sopa", "ajo"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Ajo", amount: 2, unit: "pza", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Ajo", short: "ajo" },
      { label: "Jamón de pavo", amount: 1, unit: "reb", kcal: 30, proteinG: 5, group: "Proteínas", role: "proteina", dish: "Jamón de pavo", short: "jamón", maxAmount: 4 },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "arroz-caldoso",
    name: "Arroz caldoso",
    keywords: ["arroz", "caldoso"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Pollo cocido", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "arroz-mariscos-es",
    name: "Arroz con mariscos",
    keywords: ["arroz", "mariscos"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Camarones", amount: 80, unit: "g", kcal: 80, proteinG: 19.2, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Mejillones", amount: 0.5, unit: "taza", kcal: 75, proteinG: 10.0, group: "Proteínas", role: "proteina", dish: "Mejillones", short: "mejillones", maxAmount: 1.5 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" }
    ],
  },
  {
    id: "merluza-es",
    name: "Merluza a la plancha",
    keywords: ["merluza", "pescado"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "salmon-es",
    name: "Salmón a la plancha español",
    keywords: ["salmón"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Salmón a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Espinaca", amount: 1, unit: "taza", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "ternera-es",
    name: "Ternera a la plancha",
    keywords: ["ternera"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Ternera a la plancha", amount: 120, unit: "g", kcal: 216, proteinG: 36.0, group: "Proteínas", role: "proteina", dish: "Ternera a la plancha", short: "ternera" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "cerdo-es",
    name: "Cerdo a la plancha",
    keywords: ["cerdo"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 120, unit: "g", kcal: 228, proteinG: 32.4, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "huevos-rotos",
    name: "Huevos rotos",
    keywords: ["huevos", "rotos"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Jamón de pavo", amount: 1, unit: "reb", kcal: 30, proteinG: 5, group: "Proteínas", role: "proteina", dish: "Jamón de pavo", short: "jamón", maxAmount: 4 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "tapas-patatas-es",
    name: "Patatas alioli",
    keywords: ["patatas", "alioli"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" },
      { label: "Ajo", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Ajo", short: "ajo" }
    ],
  },
  {
    id: "pincho-tortilla",
    name: "Pincho de tortilla",
    keywords: ["pincho", "tortilla", "huevo"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" }
    ],
  },
  {
    id: "pincho-jamon",
    name: "Pincho de jamón",
    keywords: ["pincho", "jamón"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Jamón de pavo", amount: 2, unit: "reb", kcal: 60, proteinG: 10, group: "Proteínas", role: "proteina", dish: "Jamón de pavo", short: "jamón", maxAmount: 4 },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Aceite de oliva", amount: 1, unit: "cda", kcal: 120, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Aceite de oliva", short: "aceite de oliva" }
    ],
  },
  {
    id: "ensalada-rusa",
    name: "Ensalada rusa",
    keywords: ["ensalada", "rusa"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 0.5, unit: "lata", kcal: 75, proteinG: 13.0, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 }
    ],
  },
  {
    id: "sopa-lentejas-es",
    name: "Sopa de lentejas española",
    keywords: ["sopa", "lentejas"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Lentejas cocidas", amount: 1, unit: "taza", kcal: 230, proteinG: 18, group: "Proteínas", role: "proteina", dish: "Lentejas cocidas", short: "lentejas", maxAmount: 1.5 },
      { label: "Chorizo", amount: 30, unit: "g", kcal: 90, proteinG: 6.0, group: "Proteínas", role: "proteina", dish: "Chorizo", short: "chorizo", maxAmount: 60 },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" }
    ],
  },
  {
    id: "arroz-negro-es",
    name: "Arroz negro",
    keywords: ["arroz", "calamar"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Calamares", amount: 120, unit: "g", kcal: 120, proteinG: 21.6, group: "Proteínas", role: "proteina", dish: "Calamares", short: "calamar" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Ajo", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Ajo", short: "ajo" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "fideua",
    name: "Fideuá",
    keywords: ["fideuá", "fideos", "mariscos"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Camarones", amount: 80, unit: "g", kcal: 80, proteinG: 19.2, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Fideos ramen", amount: 1, unit: "taza", kcal: 200, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos ramen", short: "fideos" },
      { label: "Mejillones", amount: 0.5, unit: "taza", kcal: 75, proteinG: 10.0, group: "Proteínas", role: "proteina", dish: "Mejillones", short: "mejillones", maxAmount: 1.5 },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" }
    ],
  },
  {
    id: "lubina-es",
    name: "Lubina al horno",
    keywords: ["lubina", "pescado"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "pollo-pepitoria",
    name: "Pollo en pepitoria",
    keywords: ["pollo", "pepitoria"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Pollo cocido", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Almendras", amount: 10, unit: "g", kcal: 58, proteinG: 2.1, group: "Grasas buenas", role: "grasa", dish: "Almendras", short: "almendras", maxAmount: 30 }
    ],
  },
  {
    id: "conejo-es",
    name: "Conejo al ajillo",
    keywords: ["conejo", "ajillo"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Conejo", amount: 120, unit: "g", kcal: 180, proteinG: 36.0, group: "Proteínas", role: "proteina", dish: "Conejo", short: "conejo" },
      { label: "Ajo", amount: 2, unit: "pza", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Ajo", short: "ajo" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "callos-es",
    name: "Callos a la madrileña",
    keywords: ["callos", "res"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Res guisada", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res guisada", short: "res" },
      { label: "Chorizo", amount: 30, unit: "g", kcal: 90, proteinG: 6.0, group: "Proteínas", role: "proteina", dish: "Chorizo", short: "chorizo", maxAmount: 60 },
      { label: "Garbanzos cocidos", amount: 0.5, unit: "taza", kcal: 135, proteinG: 7.5, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" }
    ],
  },
  {
    id: "migas-es",
    name: "Migas",
    keywords: ["migas", "pan"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Chorizo", amount: 40, unit: "g", kcal: 120, proteinG: 8.0, group: "Proteínas", role: "proteina", dish: "Chorizo", short: "chorizo", maxAmount: 60 },
      { label: "Pan baguette", amount: 2, unit: "reb", kcal: 160, proteinG: 5.0, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" }
    ],
  },
  {
    id: "pisto-es",
    name: "Pisto manchego",
    keywords: ["pisto", "verduras"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Calabacitas", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Calabacitas", short: "calabacitas" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" }
    ],
  },
  {
    id: "berenjenas-miel-es",
    name: "Berenjenas con miel",
    keywords: ["berenjenas", "miel"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Queso fresco", amount: 40, unit: "g", kcal: 108, proteinG: 8.0, group: "Lácteos", role: "proteina", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Berenjena", amount: 1, unit: "taza", kcal: 20, proteinG: 1, group: "Verduras", role: "verdura", dish: "Berenjena", short: "berenjena" },
      { label: "Miel", amount: 1, unit: "cda", kcal: 60, proteinG: 0, group: "Carbohidratos", role: "extra", dish: "Miel", short: "miel" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" }
    ],
  },
  {
    id: "ensalada-aguacate-es",
    name: "Ensalada de aguacate",
    keywords: ["ensalada", "aguacate"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 0.5, unit: "lata", kcal: 75, proteinG: 13.0, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Aguacate", amount: 0.5, unit: "pza", kcal: 120, proteinG: 2.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Lechuga y jitomate", amount: 2, unit: "taza", kcal: 60, proteinG: 4, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "sopa-gallego-es",
    name: "Caldo gallego",
    keywords: ["caldo", "gallego"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Frijoles de la olla", amount: 0.5, unit: "taza", kcal: 110, proteinG: 7.0, group: "Proteínas", role: "proteina", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Repollo", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Repollo", short: "repollo" },
      { label: "Chorizo", amount: 30, unit: "g", kcal: 90, proteinG: 6.0, group: "Proteínas", role: "proteina", dish: "Chorizo", short: "chorizo", maxAmount: 60 }
    ],
  },
  {
    id: "pollo-chilindron",
    name: "Pollo al chilindrón",
    keywords: ["pollo", "chilindrón"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Pimiento morrón", amount: 1, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "bacalao-ajoarriero",
    name: "Bacalao al ajoarriero",
    keywords: ["bacalao", "ajoarriero"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Ajo", amount: 2, unit: "pza", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Ajo", short: "ajo" },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" }
    ],
  },
  {
    id: "arroz-banda-es",
    name: "Arroz a banda",
    keywords: ["arroz", "pescado"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Ajo", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Ajo", short: "ajo" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "ensalada-naranja-es",
    name: "Ensalada de naranja",
    keywords: ["ensalada", "naranja"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 0.5, unit: "lata", kcal: 75, proteinG: 13.0, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Naranja", amount: 1, unit: "pza", kcal: 60, proteinG: 1, group: "Frutas", role: "carbohidrato", dish: "Naranja", short: "naranja" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Aceite de oliva", amount: 1, unit: "cda", kcal: 120, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Aceite de oliva", short: "aceite de oliva" }
    ],
  },
  {
    id: "salmon-plancha-es",
    name: "Salmón a la plancha con patatas",
    keywords: ["salmón"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Salmón a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "atun-plancha-es",
    name: "Atún a la plancha",
    keywords: ["atún"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 1, unit: "lata", kcal: 150, proteinG: 26, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "huevos-flamenca",
    name: "Huevos a la flamenca",
    keywords: ["huevos", "flamenca"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Chorizo", amount: 30, unit: "g", kcal: 90, proteinG: 6.0, group: "Proteínas", role: "proteina", dish: "Chorizo", short: "chorizo", maxAmount: 60 },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" }
    ],
  },
  {
    id: "tortilla-espinacas-es",
    name: "Tortilla de espinacas",
    keywords: ["tortilla", "espinacas", "huevo"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Espinaca", amount: 1, unit: "taza", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "ensalada-cogollos-es",
    name: "Ensalada de cogollos",
    keywords: ["ensalada", "cogollos"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 0.5, unit: "lata", kcal: 75, proteinG: 13.0, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Lechuga y jitomate", amount: 2, unit: "taza", kcal: 60, proteinG: 4, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Ajo", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Ajo", short: "ajo" },
      { label: "Aceite de oliva", amount: 1, unit: "cda", kcal: 120, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Aceite de oliva", short: "aceite de oliva" }
    ],
  },
  {
    id: "sopa-castellana-es",
    name: "Sopa castellana",
    keywords: ["sopa", "castellana"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Jamón de pavo", amount: 1, unit: "reb", kcal: 30, proteinG: 5, group: "Proteínas", role: "proteina", dish: "Jamón de pavo", short: "jamón", maxAmount: 4 },
      { label: "Ajo", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Ajo", short: "ajo" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "pollo-asado-es",
    name: "Pollo asado",
    keywords: ["pollo", "asado"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "costilla-es",
    name: "Costilla asada",
    keywords: ["costilla", "cerdo"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 120, unit: "g", kcal: 228, proteinG: 32.4, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Salsa barbecue", amount: 1, unit: "cda", kcal: 30, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa barbecue", short: "barbecue" }
    ],
  },
  {
    id: "mejillones-es",
    name: "Mejillones al vapor",
    keywords: ["mejillones"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Mejillones", amount: 1, unit: "taza", kcal: 150, proteinG: 20, group: "Proteínas", role: "proteina", dish: "Mejillones", short: "mejillones", maxAmount: 1.5 },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" },
      { label: "Ajo", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Ajo", short: "ajo" }
    ],
  },
  {
    id: "calamares-es",
    name: "Calamares a la romana",
    keywords: ["calamares", "romana"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Calamares", amount: 120, unit: "g", kcal: 120, proteinG: 21.6, group: "Proteínas", role: "proteina", dish: "Calamares", short: "calamar" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" }
    ],
  },
  {
    id: "ensalada-pimientos-es",
    name: "Ensalada de pimientos asados",
    keywords: ["ensalada", "pimientos"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 0.5, unit: "lata", kcal: 75, proteinG: 13.0, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Pimiento morrón", amount: 1, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Aceite de oliva", amount: 1, unit: "cda", kcal: 120, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Aceite de oliva", short: "aceite de oliva" }
    ],
  },
  {
    id: "arroz-verduras-es",
    name: "Arroz con verduras",
    keywords: ["arroz", "verduras"],
    blurb: "Plato español casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 0.5, unit: "taza", kcal: 135, proteinG: 7.5, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Verduras cocidas", amount: 1, unit: "taza", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Verduras cocidas", short: "verduras" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "es-ensalada-tomate",
    name: "Ensalada de tomate",
    keywords: ["ensalada", "tomate"],
    blurb: "Plato casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 0.5, unit: "lata", kcal: 75, proteinG: 13.0, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Jitomate", amount: 1, unit: "taza", kcal: 15, proteinG: 1, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Aceite de oliva", amount: 1, unit: "cda", kcal: 120, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Aceite de oliva", short: "aceite de oliva" }
    ],
  },
  {
    id: "es-pollo-ajo-perejil",
    name: "Pollo con ajo y perejil",
    keywords: ["pollo", "ajo"],
    blurb: "Plato casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Ajo", amount: 2, unit: "pza", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Ajo", short: "ajo" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "es-pescado-patatas",
    name: "Pescado con patatas",
    keywords: ["pescado", "patatas"],
    blurb: "Plato casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "es-arroz-pollo",
    name: "Arroz con pollo español",
    keywords: ["arroz", "pollo"],
    blurb: "Plato casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" },
      { label: "Ejotes", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Ejotes", short: "ejotes" }
    ],
  },
  {
    id: "es-sopa-verduras",
    name: "Sopa de verduras española",
    keywords: ["sopa", "verduras"],
    blurb: "Plato casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 0.5, unit: "taza", kcal: 135, proteinG: 7.5, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Verduras cocidas", amount: 1, unit: "taza", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Verduras cocidas", short: "verduras" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "es-huevos-patatas",
    name: "Huevos con patatas",
    keywords: ["huevos", "patatas"],
    blurb: "Plato casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "es-ensalada-garbanzos",
    name: "Ensalada de garbanzos",
    keywords: ["ensalada", "garbanzos"],
    blurb: "Plato casero.",
    cuisine: "es",
    countries: ["ES"],
    ingredients: [
      { label: "Garbanzos cocidos", amount: 1, unit: "taza", kcal: 270, proteinG: 15, group: "Proteínas", role: "proteina", dish: "Garbanzos cocidos", short: "garbanzos", maxAmount: 1.5 },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" },
      { label: "Aceite de oliva", amount: 1, unit: "cda", kcal: 120, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Aceite de oliva", short: "aceite de oliva" }
    ],
  }
];
