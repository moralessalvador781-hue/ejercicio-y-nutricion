// Platillos de cocina Alemana, generados por scripts/gen-dishes.py.
// NO editar a mano: se regeneran con: python3 scripts/gen-dishes.py
import type { DishRecipe } from "./diet";

export const DISHES_DE: DishRecipe[] = [
  {
    id: "schnitzel-pollo",
    name: "Schnitzel de pollo",
    keywords: ["schnitzel", "pollo"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Pollo empanizado", amount: 120, unit: "g", kcal: 258, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Pollo empanizado", short: "pollo" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "schnitzel-cerdo",
    name: "Schnitzel de cerdo",
    keywords: ["schnitzel", "cerdo"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 120, unit: "g", kcal: 228, proteinG: 32.4, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "schnitzel-res",
    name: "Schnitzel de res",
    keywords: ["schnitzel", "res"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Res a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "schnitzel-pavo",
    name: "Schnitzel de pavo",
    keywords: ["schnitzel", "pavo"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Pavo a la plancha", amount: 120, unit: "g", kcal: 204, proteinG: 33.6, group: "Proteínas", role: "proteina", dish: "Pavo a la plancha", short: "pavo" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "bratwurst",
    name: "Bratwurst",
    keywords: ["bratwurst", "salchicha"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Salchicha", amount: 1, unit: "pza", kcal: 140, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Salchicha", short: "salchicha", maxAmount: 2 },
      { label: "Pan para bratwurst", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Chucrut", amount: 0.5, unit: "taza", kcal: 10, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Chucrut", short: "chucrut" },
      { label: "Mostaza", amount: 1, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Mostaza", short: "mostaza" }
    ],
  },
  {
    id: "bratwurst-chucrut",
    name: "Bratwurst con chucrut",
    keywords: ["bratwurst", "chucrut"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Salchicha", amount: 1, unit: "pza", kcal: 140, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Salchicha", short: "salchicha", maxAmount: 2 },
      { label: "Chucrut", amount: 1, unit: "taza", kcal: 20, proteinG: 1, group: "Verduras", role: "verdura", dish: "Chucrut", short: "chucrut" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Mostaza", amount: 1, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Mostaza", short: "mostaza" }
    ],
  },
  {
    id: "currywurst",
    name: "Currywurst",
    keywords: ["currywurst", "salchicha"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Salchicha", amount: 1, unit: "pza", kcal: 140, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Salchicha", short: "salchicha", maxAmount: 2 },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Salsa de tomate", amount: 0.25, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Salsa de tomate", short: "salsa de tomate" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" }
    ],
  },
  {
    id: "sauerbraten",
    name: "Sauerbraten",
    keywords: ["sauerbraten", "res"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Res guisada", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res guisada", short: "res" },
      { label: "Puré de papa", amount: 1, unit: "taza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Puré de papa", short: "puré" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Repollo", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Repollo", short: "repollo" }
    ],
  },
  {
    id: "sauerbraten-pollo",
    name: "Sauerbraten de pollo",
    keywords: ["sauerbraten", "pollo"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Puré de papa", amount: 1, unit: "taza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Puré de papa", short: "puré" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Repollo", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Repollo", short: "repollo" }
    ],
  },
  {
    id: "rouladen",
    name: "Rouladen",
    keywords: ["rouladen", "res"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Res a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Puré de papa", amount: 1, unit: "taza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Puré de papa", short: "puré" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Tocino", amount: 1, unit: "reb", kcal: 45, proteinG: 3, group: "Proteínas", role: "extra", dish: "Tocino", short: "tocino", maxAmount: 3 }
    ],
  },
  {
    id: "rouladen-pollo",
    name: "Rouladen de pollo",
    keywords: ["rouladen", "pollo"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Puré de papa", amount: 1, unit: "taza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Puré de papa", short: "puré" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Tocino", amount: 1, unit: "reb", kcal: 45, proteinG: 3, group: "Proteínas", role: "extra", dish: "Tocino", short: "tocino", maxAmount: 3 }
    ],
  },
  {
    id: "spatzle-pollo",
    name: "Spätzle con pollo",
    keywords: ["spätzle", "pollo"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Spätzle", amount: 1, unit: "taza", kcal: 200, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Pasta cocida", short: "pasta" },
      { label: "Queso mozzarella", amount: 20, unit: "g", kcal: 56, proteinG: 4.4, group: "Lácteos", role: "extra", dish: "Queso mozzarella", short: "mozzarella", maxAmount: 80 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "spatzle-queso",
    name: "Spätzle con queso",
    keywords: ["spätzle", "queso"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Queso mozzarella", amount: 60, unit: "g", kcal: 168, proteinG: 13.2, group: "Lácteos", role: "proteina", dish: "Queso mozzarella", short: "mozzarella", maxAmount: 80 },
      { label: "Spätzle", amount: 1, unit: "taza", kcal: 200, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Pasta cocida", short: "pasta" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "spatzle-champinones",
    name: "Spätzle con champiñones",
    keywords: ["spätzle", "champiñones"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Queso mozzarella", amount: 40, unit: "g", kcal: 112, proteinG: 8.8, group: "Lácteos", role: "proteina", dish: "Queso mozzarella", short: "mozzarella", maxAmount: 80 },
      { label: "Spätzle", amount: 1, unit: "taza", kcal: 200, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Pasta cocida", short: "pasta" },
      { label: "Champiñones", amount: 1, unit: "taza", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Champiñones", short: "champiñones" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "kartoffel-pollo",
    name: "Kartoffel con pollo",
    keywords: ["kartoffel", "pollo"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" }
    ],
  },
  {
    id: "kartoffel-salchicha",
    name: "Kartoffel con salchicha",
    keywords: ["kartoffel", "salchicha"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Salchicha", amount: 1, unit: "pza", kcal: 140, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Salchicha", short: "salchicha", maxAmount: 2 },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Mostaza", amount: 1, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Mostaza", short: "mostaza" }
    ],
  },
  {
    id: "kartoffel-huevo",
    name: "Kartoffel con huevo",
    keywords: ["kartoffel", "huevo"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" }
    ],
  },
  {
    id: "eintopf-lentejas",
    name: "Eintopf de lentejas",
    keywords: ["eintopf", "lentejas"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Lentejas cocidas", amount: 1, unit: "taza", kcal: 230, proteinG: 18, group: "Proteínas", role: "proteina", dish: "Lentejas cocidas", short: "lentejas", maxAmount: 1.5 },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Salchicha", amount: 1, unit: "pza", kcal: 140, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Salchicha", short: "salchicha", maxAmount: 2 }
    ],
  },
  {
    id: "eintopf-pollo",
    name: "Eintopf de pollo",
    keywords: ["eintopf", "pollo"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Pollo cocido", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "eintopf-res",
    name: "Eintopf de res",
    keywords: ["eintopf", "res"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Res a la plancha", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "pescado-de",
    name: "Pescado alemán",
    keywords: ["pescado", "alemán"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "salmon-de",
    name: "Salmón alemán",
    keywords: ["salmón", "alemán"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Salmón a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "ensalada-papa-de",
    name: "Ensalada alemana de papa",
    keywords: ["ensalada", "papa"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Salchicha", amount: 1, unit: "pza", kcal: 140, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Salchicha", short: "salchicha", maxAmount: 2 },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Mostaza", amount: 1, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Mostaza", short: "mostaza" }
    ],
  },
  {
    id: "ensalada-pollo-de",
    name: "Ensalada alemana de pollo",
    keywords: ["ensalada", "pollo"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Lechuga y jitomate", amount: 2, unit: "taza", kcal: 60, proteinG: 4, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Mostaza", amount: 1, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Mostaza", short: "mostaza" }
    ],
  },
  {
    id: "ensalada-chucrut",
    name: "Ensalada de chucrut",
    keywords: ["ensalada", "chucrut"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Salchicha", amount: 1, unit: "pza", kcal: 140, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Salchicha", short: "salchicha", maxAmount: 2 },
      { label: "Chucrut", amount: 1, unit: "taza", kcal: 20, proteinG: 1, group: "Verduras", role: "verdura", dish: "Chucrut", short: "chucrut" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Mostaza", amount: 1, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Mostaza", short: "mostaza" }
    ],
  },
  {
    id: "desayuno-de-huevo",
    name: "Desayuno alemán con huevo",
    keywords: ["desayuno", "huevo"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Pan integral", amount: 1, unit: "reb", kcal: 80, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" },
      { label: "Jamón de pavo", amount: 1, unit: "reb", kcal: 30, proteinG: 5, group: "Proteínas", role: "proteina", dish: "Jamón de pavo", short: "jamón", maxAmount: 4 },
      { label: "Queso mozzarella", amount: 20, unit: "g", kcal: 56, proteinG: 4.4, group: "Lácteos", role: "extra", dish: "Queso mozzarella", short: "mozzarella", maxAmount: 80 }
    ],
  },
  {
    id: "desayuno-de-salchicha",
    name: "Desayuno alemán con salchicha",
    keywords: ["desayuno", "salchicha"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Salchicha", amount: 1, unit: "pza", kcal: 140, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Salchicha", short: "salchicha", maxAmount: 2 },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Pan integral", amount: 1, unit: "reb", kcal: 80, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" },
      { label: "Queso mozzarella", amount: 20, unit: "g", kcal: 56, proteinG: 4.4, group: "Lácteos", role: "extra", dish: "Queso mozzarella", short: "mozzarella", maxAmount: 80 }
    ],
  },
  {
    id: "sandwich-salchicha-de",
    name: "Sándwich alemán de salchicha",
    keywords: ["sándwich", "salchicha"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Salchicha", amount: 1, unit: "pza", kcal: 140, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Salchicha", short: "salchicha", maxAmount: 2 },
      { label: "Pan baguette", amount: 2, unit: "reb", kcal: 160, proteinG: 5.0, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Chucrut", amount: 0.5, unit: "taza", kcal: 10, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Chucrut", short: "chucrut" },
      { label: "Mostaza", amount: 1, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Mostaza", short: "mostaza" }
    ],
  },
  {
    id: "sandwich-pollo-de",
    name: "Sándwich alemán de pollo",
    keywords: ["sándwich", "pollo"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Pan baguette", amount: 2, unit: "reb", kcal: 160, proteinG: 5.0, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Mostaza", amount: 1, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Mostaza", short: "mostaza" }
    ],
  },
  {
    id: "pollo-horno-de",
    name: "Pollo alemán al horno",
    keywords: ["pollo", "horno"],
    blurb: "Plato alemán casero.",
    cuisine: "de",
    countries: ["DE"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  }
];
