// Platillos de cocina Francesa, generados por scripts/gen-dishes.py.
// NO editar a mano: se regeneran con: python3 scripts/gen-dishes.py
import type { DishRecipe } from "./diet";

export const DISHES_FR: DishRecipe[] = [
  {
    id: "sopa-cebolla",
    name: "Sopa de cebolla gratinada",
    keywords: ["sopa", "cebolla"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Queso mozzarella", amount: 40, unit: "g", kcal: 112, proteinG: 8.8, group: "Lácteos", role: "proteina", dish: "Queso mozzarella", short: "mozzarella", maxAmount: 80 },
      { label: "Cebolla", amount: 1, unit: "taza", kcal: 10, proteinG: 0.3, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "vichyssoise",
    name: "Vichyssoise",
    keywords: ["sopa", "papa", "puerro"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Queso crema", amount: 20, unit: "g", kcal: 70, proteinG: 1.2, group: "Lácteos", role: "proteina", dish: "Queso crema", short: "queso crema", maxAmount: 30 },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Cebolla", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Leche entera", amount: 0.25, unit: "taza", kcal: 38, proteinG: 2.0, group: "Lácteos", role: "extra", dish: "Leche entera", short: "leche", maxAmount: 1 }
    ],
  },
  {
    id: "bouillabaisse",
    name: "Bouillabaisse",
    keywords: ["sopa", "pescado", "mariscos"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 100, unit: "g", kcal: 130, proteinG: 26.0, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Camarones", amount: 60, unit: "g", kcal: 60, proteinG: 14.4, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" }
    ],
  },
  {
    id: "sopa-puerros",
    name: "Sopa de puerros",
    keywords: ["sopa", "puerros"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Queso crema", amount: 20, unit: "g", kcal: 70, proteinG: 1.2, group: "Lácteos", role: "proteina", dish: "Queso crema", short: "queso crema", maxAmount: 30 },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Cebolla", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "sopa-zanahoria-fr",
    name: "Sopa de zanahoria",
    keywords: ["sopa", "zanahoria"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Queso crema", amount: 20, unit: "g", kcal: 70, proteinG: 1.2, group: "Lácteos", role: "proteina", dish: "Queso crema", short: "queso crema", maxAmount: 30 },
      { label: "Zanahoria", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" }
    ],
  },
  {
    id: "sopa-champinones-fr",
    name: "Sopa de champiñones",
    keywords: ["sopa", "champiñones"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Queso crema", amount: 20, unit: "g", kcal: 70, proteinG: 1.2, group: "Lácteos", role: "proteina", dish: "Queso crema", short: "queso crema", maxAmount: 30 },
      { label: "Champiñones", amount: 1, unit: "taza", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Champiñones", short: "champiñones" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" }
    ],
  },
  {
    id: "sopa-guisantes",
    name: "Sopa de guisantes",
    keywords: ["sopa", "guisantes"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Jamón de pavo", amount: 1, unit: "reb", kcal: 30, proteinG: 5, group: "Proteínas", role: "proteina", dish: "Jamón de pavo", short: "jamón", maxAmount: 4 },
      { label: "Chícharos", amount: 1, unit: "taza", kcal: 60, proteinG: 4, group: "Verduras", role: "verdura", dish: "Chícharos", short: "chícharos" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" }
    ],
  },
  {
    id: "ensalada-lyonnaise",
    name: "Ensalada lyonnaise",
    keywords: ["ensalada", "lyonnaise"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Tocino", amount: 1, unit: "reb", kcal: 45, proteinG: 3, group: "Proteínas", role: "extra", dish: "Tocino", short: "tocino", maxAmount: 3 },
      { label: "Lechuga y jitomate", amount: 2, unit: "taza", kcal: 60, proteinG: 4, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" }
    ],
  },
  {
    id: "ensalada-cabra",
    name: "Ensalada de queso de cabra",
    keywords: ["ensalada", "queso de cabra"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Queso de cabra", amount: 60, unit: "g", kcal: 216, proteinG: 10.8, group: "Lácteos", role: "proteina", dish: "Queso de cabra", short: "queso de cabra", maxAmount: 60 },
      { label: "Lechuga y jitomate", amount: 2, unit: "taza", kcal: 60, proteinG: 4, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Miel", amount: 1, unit: "cda", kcal: 60, proteinG: 0, group: "Carbohidratos", role: "extra", dish: "Miel", short: "miel" }
    ],
  },
  {
    id: "ensalada-lentejas-fr",
    name: "Ensalada de lentejas francesa",
    keywords: ["ensalada", "lentejas"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Lentejas cocidas", amount: 1, unit: "taza", kcal: 230, proteinG: 18, group: "Proteínas", role: "proteina", dish: "Lentejas cocidas", short: "lentejas", maxAmount: 1.5 },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" }
    ],
  },
  {
    id: "ensalada-remolacha",
    name: "Ensalada de remolacha",
    keywords: ["ensalada", "remolacha"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Queso de cabra", amount: 40, unit: "g", kcal: 144, proteinG: 7.2, group: "Lácteos", role: "proteina", dish: "Queso de cabra", short: "queso de cabra", maxAmount: 60 },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Nueces", amount: 15, unit: "g", kcal: 98, proteinG: 2.6, group: "Grasas buenas", role: "grasa", dish: "Nueces", short: "nueces", maxAmount: 30 },
      { label: "Lechuga y jitomate", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "ensalada-pera-azul",
    name: "Ensalada de pera y queso azul",
    keywords: ["ensalada", "pera", "queso azul"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Queso azul", amount: 40, unit: "g", kcal: 144, proteinG: 7.2, group: "Lácteos", role: "proteina", dish: "Queso de cabra", short: "queso de cabra", maxAmount: 60 },
      { label: "Pera", amount: 1, unit: "pza", kcal: 100, proteinG: 0.5, group: "Frutas", role: "carbohidrato", dish: "Pera", short: "pera" },
      { label: "Lechuga y jitomate", amount: 2, unit: "taza", kcal: 60, proteinG: 4, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Nueces", amount: 15, unit: "g", kcal: 98, proteinG: 2.6, group: "Grasas buenas", role: "grasa", dish: "Nueces", short: "nueces", maxAmount: 30 }
    ],
  },
  {
    id: "ensalada-endibias",
    name: "Ensalada de endibias",
    keywords: ["ensalada", "endibias"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Queso de cabra", amount: 40, unit: "g", kcal: 144, proteinG: 7.2, group: "Lácteos", role: "proteina", dish: "Queso de cabra", short: "queso de cabra", maxAmount: 60 },
      { label: "Lechuga y jitomate", amount: 2, unit: "taza", kcal: 60, proteinG: 4, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Nueces", amount: 15, unit: "g", kcal: 98, proteinG: 2.6, group: "Grasas buenas", role: "grasa", dish: "Nueces", short: "nueces", maxAmount: 30 }
    ],
  },
  {
    id: "coq-au-vin",
    name: "Coq au vin",
    keywords: ["coq au vin", "pollo", "vino"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Champiñones", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Champiñones", short: "champiñones" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" }
    ],
  },
  {
    id: "boeuf-bourguignon",
    name: "Boeuf bourguignon",
    keywords: ["boeuf", "res", "vino"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Res guisada", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res guisada", short: "res" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Champiñones", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Champiñones", short: "champiñones" },
      { label: "Puré de papa", amount: 1, unit: "taza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Puré de papa", short: "puré" }
    ],
  },
  {
    id: "confit-pato",
    name: "Confit de pato",
    keywords: ["confit", "pato"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Pato", amount: 120, unit: "g", kcal: 240, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pato", short: "pato" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" }
    ],
  },
  {
    id: "magret-pato",
    name: "Magret de pato",
    keywords: ["magret", "pato"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Pato", amount: 120, unit: "g", kcal: 240, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pato", short: "pato" },
      { label: "Puré de papa", amount: 1, unit: "taza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Puré de papa", short: "puré" },
      { label: "Ejotes", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Ejotes", short: "ejotes" },
      { label: "Naranja", amount: 0.5, unit: "pza", kcal: 30, proteinG: 0.5, group: "Frutas", role: "carbohidrato", dish: "Naranja", short: "naranja" }
    ],
  },
  {
    id: "pato-naranja",
    name: "Pato con naranja",
    keywords: ["pato", "naranja"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Pato", amount: 120, unit: "g", kcal: 240, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pato", short: "pato" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Naranja", amount: 0.5, unit: "pza", kcal: 30, proteinG: 0.5, group: "Frutas", role: "carbohidrato", dish: "Naranja", short: "naranja" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "quiche-lorraine",
    name: "Quiche lorraine",
    keywords: ["quiche", "lorraine"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Tocino", amount: 1, unit: "reb", kcal: 45, proteinG: 3, group: "Proteínas", role: "extra", dish: "Tocino", short: "tocino", maxAmount: 3 },
      { label: "Masa de quiche", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Queso mozzarella", amount: 30, unit: "g", kcal: 84, proteinG: 6.6, group: "Lácteos", role: "extra", dish: "Queso mozzarella", short: "mozzarella", maxAmount: 80 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "quiche-espinacas",
    name: "Quiche de espinacas",
    keywords: ["quiche", "espinacas"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Espinaca", amount: 1, unit: "taza", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Masa de quiche", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Queso mozzarella", amount: 30, unit: "g", kcal: 84, proteinG: 6.6, group: "Lácteos", role: "extra", dish: "Queso mozzarella", short: "mozzarella", maxAmount: 80 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "quiche-salmon",
    name: "Quiche de salmón",
    keywords: ["quiche", "salmón"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Salmón a la plancha", amount: 80, unit: "g", kcal: 168, proteinG: 20.0, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Masa de quiche", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "crepe-jamon-queso",
    name: "Crêpe de jamón y queso",
    keywords: ["crêpe", "jamón", "queso"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Jamón de pavo", amount: 2, unit: "reb", kcal: 60, proteinG: 10, group: "Proteínas", role: "proteina", dish: "Jamón de pavo", short: "jamón", maxAmount: 4 },
      { label: "Queso mozzarella", amount: 40, unit: "g", kcal: 112, proteinG: 8.8, group: "Lácteos", role: "extra", dish: "Queso mozzarella", short: "mozzarella", maxAmount: 80 },
      { label: "Masa de crêpe", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "crepe-pollo",
    name: "Crêpe de pollo",
    keywords: ["crêpe", "pollo"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Champiñones", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Champiñones", short: "champiñones" },
      { label: "Masa de crêpe", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "crepe-espinacas",
    name: "Crêpe de espinacas",
    keywords: ["crêpe", "espinacas"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Queso de cabra", amount: 40, unit: "g", kcal: 144, proteinG: 7.2, group: "Lácteos", role: "proteina", dish: "Queso de cabra", short: "queso de cabra", maxAmount: 60 },
      { label: "Espinaca", amount: 1, unit: "taza", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Masa de crêpe", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "ratatouille-pollo",
    name: "Ratatouille con pollo",
    keywords: ["ratatouille", "pollo"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Calabacitas", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Calabacitas", short: "calabacitas" },
      { label: "Berenjena", amount: 0.5, unit: "taza", kcal: 10, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Berenjena", short: "berenjena" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "ratatouille-huevo",
    name: "Ratatouille con huevo",
    keywords: ["ratatouille", "huevo"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Calabacitas", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Calabacitas", short: "calabacitas" },
      { label: "Berenjena", amount: 0.5, unit: "taza", kcal: 10, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Berenjena", short: "berenjena" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" }
    ],
  },
  {
    id: "gratin-pollo",
    name: "Gratín dauphinois con pollo",
    keywords: ["gratín", "pollo"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Queso mozzarella", amount: 30, unit: "g", kcal: 84, proteinG: 6.6, group: "Lácteos", role: "extra", dish: "Queso mozzarella", short: "mozzarella", maxAmount: 80 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "gratin-coliflor",
    name: "Gratín de coliflor",
    keywords: ["gratín", "coliflor"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Queso mozzarella", amount: 60, unit: "g", kcal: 168, proteinG: 13.2, group: "Lácteos", role: "proteina", dish: "Queso mozzarella", short: "mozzarella", maxAmount: 80 },
      { label: "Coliflor", amount: 1, unit: "taza", kcal: 25, proteinG: 2, group: "Verduras", role: "verdura", dish: "Coliflor", short: "coliflor" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "salmon-papillote",
    name: "Salmón en papillote",
    keywords: ["salmón", "papillote"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Salmón a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Calabacitas", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Calabacitas", short: "calabacitas" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "salmon-crema",
    name: "Salmón a la crema",
    keywords: ["salmón", "crema"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Salmón a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón" },
      { label: "Crema", amount: 2, unit: "cda", kcal: 100, proteinG: 1.0, group: "Lácteos", role: "extra", dish: "Crema", short: "crema" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Espinaca", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" }
    ],
  },
  {
    id: "salmon-eneldo",
    name: "Salmón con eneldo",
    keywords: ["salmón", "eneldo"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Salmón a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "dorada-horno",
    name: "Dorada al horno",
    keywords: ["dorada", "pescado"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "trucha-almendras",
    name: "Trucha aux amandes",
    keywords: ["trucha", "almendras"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Almendras", amount: 15, unit: "g", kcal: 87, proteinG: 3.1, group: "Grasas buenas", role: "grasa", dish: "Almendras", short: "almendras", maxAmount: 30 },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Ejotes", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Ejotes", short: "ejotes" }
    ],
  },
  {
    id: "lenguado-meuniere",
    name: "Lenguado meunière",
    keywords: ["lenguado", "pescado"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "gambas-ajo-fr",
    name: "Gambas al ajo",
    keywords: ["gambas", "camarón", "ajo"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Camarones", amount: 120, unit: "g", kcal: 120, proteinG: 28.8, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Ajo", amount: 2, unit: "pza", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Ajo", short: "ajo" },
      { label: "Aceite de oliva", amount: 1, unit: "cda", kcal: 120, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Aceite de oliva", short: "aceite de oliva" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "mejillones-marinera",
    name: "Mejillones a la marinera",
    keywords: ["mejillones"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Mejillones", amount: 1, unit: "taza", kcal: 150, proteinG: 20, group: "Proteínas", role: "proteina", dish: "Mejillones", short: "mejillones", maxAmount: 1.5 },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "caracoles-fr",
    name: "Caracoles a la borgoñona",
    keywords: ["caracoles"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Caracoles", amount: 1, unit: "taza", kcal: 90, proteinG: 16, group: "Proteínas", role: "proteina", dish: "Caracoles", short: "caracoles", maxAmount: 1 },
      { label: "Ajo", amount: 2, unit: "pza", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Ajo", short: "ajo" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Mantequilla", amount: 1, unit: "cda", kcal: 100, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mantequilla", short: "mantequilla" }
    ],
  },
  {
    id: "cassoulet",
    name: "Cassoulet",
    keywords: ["cassoulet", "frijoles"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 80, unit: "g", kcal: 152, proteinG: 21.6, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Frijoles de la olla", amount: 0.5, unit: "taza", kcal: 110, proteinG: 7.0, group: "Proteínas", role: "proteina", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Chorizo", amount: 30, unit: "g", kcal: 90, proteinG: 6.0, group: "Proteínas", role: "proteina", dish: "Chorizo", short: "chorizo", maxAmount: 60 },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" }
    ],
  },
  {
    id: "blanquette-ternera",
    name: "Blanquette de ternera",
    keywords: ["blanquette", "ternera"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Ternera a la plancha", amount: 120, unit: "g", kcal: 216, proteinG: 36.0, group: "Proteínas", role: "proteina", dish: "Ternera a la plancha", short: "ternera" },
      { label: "Champiñones", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Champiñones", short: "champiñones" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" }
    ],
  },
  {
    id: "steak-frites",
    name: "Steak frites",
    keywords: ["steak", "res", "papas"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Res a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Mostaza", amount: 1, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Mostaza", short: "mostaza" }
    ],
  },
  {
    id: "croque-monsieur",
    name: "Croque monsieur",
    keywords: ["croque", "sándwich", "jamón"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Jamón de pavo", amount: 2, unit: "reb", kcal: 60, proteinG: 10, group: "Proteínas", role: "proteina", dish: "Jamón de pavo", short: "jamón", maxAmount: 4 },
      { label: "Queso mozzarella", amount: 40, unit: "g", kcal: 112, proteinG: 8.8, group: "Lácteos", role: "extra", dish: "Queso mozzarella", short: "mozzarella", maxAmount: 80 },
      { label: "Pan integral", amount: 2, unit: "reb", kcal: 160, proteinG: 6, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "croque-madame",
    name: "Croque madame",
    keywords: ["croque", "sándwich", "huevo"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Jamón de pavo", amount: 2, unit: "reb", kcal: 60, proteinG: 10, group: "Proteínas", role: "proteina", dish: "Jamón de pavo", short: "jamón", maxAmount: 4 },
      { label: "Queso mozzarella", amount: 30, unit: "g", kcal: 84, proteinG: 6.6, group: "Lácteos", role: "extra", dish: "Queso mozzarella", short: "mozzarella", maxAmount: 80 },
      { label: "Pan integral", amount: 2, unit: "reb", kcal: 160, proteinG: 6, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" }
    ],
  },
  {
    id: "tartiflette",
    name: "Tartiflette",
    keywords: ["tartiflette", "papa", "queso"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Tocino", amount: 1, unit: "reb", kcal: 45, proteinG: 3, group: "Proteínas", role: "proteina", dish: "Tocino", short: "tocino", maxAmount: 3 },
      { label: "Queso mozzarella", amount: 60, unit: "g", kcal: 168, proteinG: 13.2, group: "Lácteos", role: "extra", dish: "Queso mozzarella", short: "mozzarella", maxAmount: 80 },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" }
    ],
  },
  {
    id: "pollo-asado-fr",
    name: "Poulet rôti",
    keywords: ["pollo", "asado"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "pollo-estragon",
    name: "Pollo al estragón",
    keywords: ["pollo", "estragón"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Crema", amount: 2, unit: "cda", kcal: 100, proteinG: 1.0, group: "Lácteos", role: "extra", dish: "Crema", short: "crema" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Champiñones", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Champiñones", short: "champiñones" }
    ],
  },
  {
    id: "pollo-champinones-crema",
    name: "Pollo con champiñones a la crema",
    keywords: ["pollo", "champiñones"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Champiñones", amount: 1, unit: "taza", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Champiñones", short: "champiñones" },
      { label: "Crema", amount: 2, unit: "cda", kcal: 100, proteinG: 1.0, group: "Lácteos", role: "extra", dish: "Crema", short: "crema" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "ternera-champinones",
    name: "Ternera con champiñones",
    keywords: ["ternera", "champiñones"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Ternera a la plancha", amount: 120, unit: "g", kcal: 216, proteinG: 36.0, group: "Proteínas", role: "proteina", dish: "Ternera a la plancha", short: "ternera" },
      { label: "Champiñones", amount: 1, unit: "taza", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Champiñones", short: "champiñones" },
      { label: "Puré de papa", amount: 1, unit: "taza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Puré de papa", short: "puré" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "cerdo-manzanas",
    name: "Cerdo con manzanas",
    keywords: ["cerdo", "manzanas"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 120, unit: "g", kcal: 228, proteinG: 32.4, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Manzana", amount: 0.5, unit: "pza", kcal: 40, proteinG: 0.2, group: "Frutas", role: "carbohidrato", dish: "Manzana", short: "manzana" },
      { label: "Puré de papa", amount: 1, unit: "taza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Puré de papa", short: "puré" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "cerdo-mostaza",
    name: "Cerdo a la mostaza",
    keywords: ["cerdo", "mostaza"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 120, unit: "g", kcal: 228, proteinG: 32.4, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Mostaza", amount: 2, unit: "cda", kcal: 20, proteinG: 0, group: "Verduras", role: "verdura", dish: "Mostaza", short: "mostaza" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "cordero-hierbas",
    name: "Cordero con hierbas",
    keywords: ["cordero", "hierbas"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Cordero a la plancha", amount: 120, unit: "g", kcal: 264, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Cordero a la plancha", short: "cordero" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "conejo-mostaza",
    name: "Conejo con mostaza",
    keywords: ["conejo", "mostaza"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Conejo", amount: 120, unit: "g", kcal: 180, proteinG: 36.0, group: "Proteínas", role: "proteina", dish: "Conejo", short: "conejo" },
      { label: "Mostaza", amount: 2, unit: "cda", kcal: 20, proteinG: 0, group: "Verduras", role: "verdura", dish: "Mostaza", short: "mostaza" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "res-vino",
    name: "Res con vino tinto",
    keywords: ["res", "vino"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Res a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Puré de papa", amount: 1, unit: "taza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Puré de papa", short: "puré" },
      { label: "Champiñones", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Champiñones", short: "champiñones" }
    ],
  },
  {
    id: "pescado-papillote",
    name: "Pescado en papillote",
    keywords: ["pescado", "papillote"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Calabacitas", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Calabacitas", short: "calabacitas" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "atun-plancha-fr",
    name: "Atún a la plancha francés",
    keywords: ["atún"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 1, unit: "lata", kcal: 150, proteinG: 26, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "omelette-hierbas",
    name: "Omelette aux fines herbes",
    keywords: ["omelette", "huevo"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Queso mozzarella", amount: 20, unit: "g", kcal: 56, proteinG: 4.4, group: "Lácteos", role: "extra", dish: "Queso mozzarella", short: "mozzarella", maxAmount: 80 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" }
    ],
  },
  {
    id: "omelette-champinones-fr",
    name: "Omelette de champiñones",
    keywords: ["omelette", "huevo", "champiñones"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Champiñones", amount: 1, unit: "taza", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Champiñones", short: "champiñones" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" }
    ],
  },
  {
    id: "tostada-cabra",
    name: "Tostada de queso de cabra",
    keywords: ["tostada", "queso de cabra"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Queso de cabra", amount: 60, unit: "g", kcal: 216, proteinG: 10.8, group: "Lácteos", role: "proteina", dish: "Queso de cabra", short: "queso de cabra", maxAmount: 60 },
      { label: "Pan baguette", amount: 2, unit: "reb", kcal: 160, proteinG: 5.0, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Miel", amount: 1, unit: "cda", kcal: 60, proteinG: 0, group: "Carbohidratos", role: "extra", dish: "Miel", short: "miel" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "tortilla-francesa-jamon",
    name: "Tortilla francesa con jamón",
    keywords: ["tortilla", "huevo", "jamón"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Jamón de pavo", amount: 1, unit: "reb", kcal: 30, proteinG: 5, group: "Proteínas", role: "proteina", dish: "Jamón de pavo", short: "jamón", maxAmount: 4 },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "sandwich-jamon-fr",
    name: "Sándwich de jamón y queso francés",
    keywords: ["sándwich", "jamón", "queso"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Jamón de pavo", amount: 2, unit: "reb", kcal: 60, proteinG: 10, group: "Proteínas", role: "proteina", dish: "Jamón de pavo", short: "jamón", maxAmount: 4 },
      { label: "Queso mozzarella", amount: 30, unit: "g", kcal: 84, proteinG: 6.6, group: "Lácteos", role: "extra", dish: "Queso mozzarella", short: "mozzarella", maxAmount: 80 },
      { label: "Pan baguette", amount: 2, unit: "reb", kcal: 160, proteinG: 5.0, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "huevos-benedictinos-fr",
    name: "Huevos benedictinos franceses",
    keywords: ["huevos", "benedictinos"],
    blurb: "Plato francés casero.",
    cuisine: "fr",
    countries: ["FR"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Jamón de pavo", amount: 1, unit: "reb", kcal: 30, proteinG: 5, group: "Proteínas", role: "proteina", dish: "Jamón de pavo", short: "jamón", maxAmount: 4 },
      { label: "Pan integral", amount: 1, unit: "reb", kcal: 80, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" },
      { label: "Espinaca", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" }
    ],
  }
];
