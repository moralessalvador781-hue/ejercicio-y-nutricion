// Platillos de cocina Coreana, generados por scripts/gen-dishes.py.
// NO editar a mano: se regeneran con: python3 scripts/gen-dishes.py
import type { DishRecipe } from "./diet";

export const DISHES_KR: DishRecipe[] = [
  {
    id: "bibimbap",
    name: "Bibimbap",
    keywords: ["bibimbap", "arroz"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Res a la plancha", amount: 80, unit: "g", kcal: 168, proteinG: 23.2, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Espinaca", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Gochujang", amount: 1, unit: "cda", kcal: 25, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Gochujang", short: "gochujang" }
    ],
  },
  {
    id: "bibimbap-pollo",
    name: "Bibimbap de pollo",
    keywords: ["bibimbap", "pollo"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Espinaca", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" }
    ],
  },
  {
    id: "bibimbap-res",
    name: "Bibimbap de res",
    keywords: ["bibimbap", "res"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Res a la plancha", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Espinaca", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" }
    ],
  },
  {
    id: "bibimbap-tofu",
    name: "Bibimbap de tofu",
    keywords: ["bibimbap", "tofu"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Tofu a la plancha", amount: 150, unit: "g", kcal: 120, proteinG: 12.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Espinaca", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" }
    ],
  },
  {
    id: "bibimbap-camaron",
    name: "Bibimbap de camarón",
    keywords: ["bibimbap", "camarón"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Camarones", amount: 100, unit: "g", kcal: 100, proteinG: 24.0, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Espinaca", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" }
    ],
  },
  {
    id: "bibimbap-veg",
    name: "Bibimbap vegetariano",
    keywords: ["bibimbap", "vegetariano"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Tofu a la plancha", amount: 100, unit: "g", kcal: 80, proteinG: 8.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Espinaca", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Champiñones", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Champiñones", short: "champiñones" }
    ],
  },
  {
    id: "kimchi-jjigae",
    name: "Kimchi jjigae",
    keywords: ["kimchi", "sopa", "cerdo"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 100, unit: "g", kcal: 190, proteinG: 27.0, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Kimchi", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Kimchi", short: "kimchi" },
      { label: "Tofu a la plancha", amount: 100, unit: "g", kcal: 80, proteinG: 8.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "kimchi-jjigae-pollo",
    name: "Kimchi jjigae con pollo",
    keywords: ["kimchi", "sopa", "pollo"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Kimchi", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Kimchi", short: "kimchi" },
      { label: "Tofu a la plancha", amount: 100, unit: "g", kcal: 80, proteinG: 8.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "doenjang-jjigae",
    name: "Doenjang jjigae",
    keywords: ["doenjang", "sopa", "tofu"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Tofu a la plancha", amount: 150, unit: "g", kcal: 120, proteinG: 12.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Calabacitas", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Calabacitas", short: "calabacitas" },
      { label: "Champiñones", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Champiñones", short: "champiñones" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "sundubu-jjigae",
    name: "Sundubu jjigae",
    keywords: ["sundubu", "sopa", "tofu"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Tofu a la plancha", amount: 150, unit: "g", kcal: 120, proteinG: 12.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Kimchi", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Kimchi", short: "kimchi" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "samgyetang",
    name: "Samgyetang",
    keywords: ["samgyetang", "sopa", "pollo"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Ajo", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Ajo", short: "ajo" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "bulgogi",
    name: "Bulgogi",
    keywords: ["bulgogi", "res"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Res a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Champiñones", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Champiñones", short: "champiñones" }
    ],
  },
  {
    id: "bulgogi-pollo",
    name: "Bulgogi de pollo",
    keywords: ["bulgogi", "pollo"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Champiñones", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Champiñones", short: "champiñones" }
    ],
  },
  {
    id: "bulgogi-cerdo",
    name: "Bulgogi de cerdo",
    keywords: ["bulgogi", "cerdo"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 120, unit: "g", kcal: 228, proteinG: 32.4, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Champiñones", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Champiñones", short: "champiñones" }
    ],
  },
  {
    id: "bulgogi-tofu",
    name: "Bulgogi de tofu",
    keywords: ["bulgogi", "tofu"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Tofu a la plancha", amount: 150, unit: "g", kcal: 120, proteinG: 12.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Champiñones", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Champiñones", short: "champiñones" }
    ],
  },
  {
    id: "galbi",
    name: "Galbi",
    keywords: ["galbi", "res"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Res a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Kimchi", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Kimchi", short: "kimchi" }
    ],
  },
  {
    id: "samgyeopsal",
    name: "Samgyeopsal",
    keywords: ["samgyeopsal", "cerdo"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 120, unit: "g", kcal: 228, proteinG: 32.4, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Lechuga y jitomate", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Kimchi", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Kimchi", short: "kimchi" }
    ],
  },
  {
    id: "dak-galbi",
    name: "Dak galbi",
    keywords: ["dak galbi", "pollo"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Gochujang", amount: 1, unit: "cda", kcal: 25, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Gochujang", short: "gochujang" },
      { label: "Camote cocido", amount: 0.5, unit: "pza", kcal: 65, proteinG: 1.0, group: "Carbohidratos", role: "carbohidrato", dish: "Camote cocido", short: "camote" }
    ],
  },
  {
    id: "pollo-frito-kr",
    name: "Pollo frito coreano",
    keywords: ["pollo frito", "coreano"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Pollo empanizado", amount: 120, unit: "g", kcal: 258, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Pollo empanizado", short: "pollo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "pollo-frito-picante",
    name: "Pollo frito coreano picante",
    keywords: ["pollo frito", "picante"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Pollo empanizado", amount: 120, unit: "g", kcal: 258, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Pollo empanizado", short: "pollo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Gochujang", amount: 1, unit: "cda", kcal: 25, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Gochujang", short: "gochujang" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "pollo-frito-miel-kr",
    name: "Pollo frito coreano con miel",
    keywords: ["pollo frito", "miel"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Pollo empanizado", amount: 120, unit: "g", kcal: 258, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Pollo empanizado", short: "pollo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Miel", amount: 1, unit: "cda", kcal: 60, proteinG: 0, group: "Carbohidratos", role: "extra", dish: "Miel", short: "miel" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "tteokbokki",
    name: "Tteokbokki",
    keywords: ["tteokbokki", "arroz"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Pastel de arroz", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Gochujang", amount: 1, unit: "cda", kcal: 25, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Gochujang", short: "gochujang" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" }
    ],
  },
  {
    id: "tteokbokki-queso",
    name: "Tteokbokki con queso",
    keywords: ["tteokbokki", "queso"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Queso mozzarella", amount: 40, unit: "g", kcal: 112, proteinG: 8.8, group: "Lácteos", role: "proteina", dish: "Queso mozzarella", short: "mozzarella", maxAmount: 80 },
      { label: "Pastel de arroz", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Gochujang", amount: 1, unit: "cda", kcal: 25, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Gochujang", short: "gochujang" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" }
    ],
  },
  {
    id: "tteokbokki-pollo",
    name: "Tteokbokki con pollo",
    keywords: ["tteokbokki", "pollo"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Pastel de arroz", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Gochujang", amount: 1, unit: "cda", kcal: 25, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Gochujang", short: "gochujang" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" }
    ],
  },
  {
    id: "japchae",
    name: "Japchae",
    keywords: ["japchae", "fideos"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Res a la plancha", amount: 80, unit: "g", kcal: 168, proteinG: 23.2, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Fideos ramen", amount: 1, unit: "taza", kcal: 200, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos ramen", short: "fideos" },
      { label: "Espinaca", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Champiñones", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Champiñones", short: "champiñones" }
    ],
  },
  {
    id: "japchae-pollo",
    name: "Japchae con pollo",
    keywords: ["japchae", "pollo"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Fideos ramen", amount: 1, unit: "taza", kcal: 200, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos ramen", short: "fideos" },
      { label: "Espinaca", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" }
    ],
  },
  {
    id: "japchae-res",
    name: "Japchae con res",
    keywords: ["japchae", "res"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Res a la plancha", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Fideos ramen", amount: 1, unit: "taza", kcal: 200, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos ramen", short: "fideos" },
      { label: "Espinaca", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" }
    ],
  },
  {
    id: "kimbap",
    name: "Kimbap",
    keywords: ["kimbap", "arroz"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Jamón de pavo", amount: 1, unit: "reb", kcal: 30, proteinG: 5, group: "Proteínas", role: "proteina", dish: "Jamón de pavo", short: "jamón", maxAmount: 4 },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Espinaca", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" }
    ],
  },
  {
    id: "kimbap-atun",
    name: "Kimbap de atún",
    keywords: ["kimbap", "atún"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 0.5, unit: "lata", kcal: 75, proteinG: 13.0, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Espinaca", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" }
    ],
  },
  {
    id: "kimbap-pollo",
    name: "Kimbap de pollo",
    keywords: ["kimbap", "pollo"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Espinaca", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" }
    ],
  },
  {
    id: "kimbap-veg",
    name: "Kimbap vegetariano",
    keywords: ["kimbap", "vegetariano"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Tofu a la plancha", amount: 100, unit: "g", kcal: 80, proteinG: 8.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Espinaca", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" }
    ],
  },
  {
    id: "pajeon",
    name: "Pajeon",
    keywords: ["pajeon", "tortilla"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Camarones", amount: 60, unit: "g", kcal: 60, proteinG: 14.4, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Cebollín", amount: 1, unit: "taza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "haemul-pajeon",
    name: "Haemul pajeon",
    keywords: ["pajeon", "mariscos"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Camarones", amount: 80, unit: "g", kcal: 80, proteinG: 19.2, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Cebollín", amount: 1, unit: "taza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "kimchi-jeon",
    name: "Kimchi jeon",
    keywords: ["kimchi", "tortilla"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Kimchi", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Kimchi", short: "kimchi" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "ramyeon",
    name: "Ramyeon",
    keywords: ["ramyeon", "fideos"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Fideos ramen", amount: 1, unit: "taza", kcal: 200, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos ramen", short: "fideos" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" },
      { label: "Kimchi", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Kimchi", short: "kimchi" }
    ],
  },
  {
    id: "ramyeon-huevo",
    name: "Ramyeon con huevo",
    keywords: ["ramyeon", "huevo"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Fideos ramen", amount: 1, unit: "taza", kcal: 200, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos ramen", short: "fideos" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" },
      { label: "Kimchi", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Kimchi", short: "kimchi" }
    ],
  },
  {
    id: "jjajangmyeon",
    name: "Jjajangmyeon",
    keywords: ["jjajangmyeon", "fideos", "cerdo"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 80, unit: "g", kcal: 152, proteinG: 21.6, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Fideos ramen", amount: 1, unit: "taza", kcal: 200, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos ramen", short: "fideos" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Calabacitas", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Calabacitas", short: "calabacitas" }
    ],
  },
  {
    id: "jjamppong",
    name: "Jjamppong",
    keywords: ["jjamppong", "fideos", "mariscos"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Camarones", amount: 80, unit: "g", kcal: 80, proteinG: 19.2, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Fideos ramen", amount: 1, unit: "taza", kcal: 200, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos ramen", short: "fideos" },
      { label: "Calabacitas", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Calabacitas", short: "calabacitas" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" }
    ],
  },
  {
    id: "arroz-frito-kr",
    name: "Arroz frito coreano",
    keywords: ["arroz frito", "coreano"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Kimchi", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Kimchi", short: "kimchi" }
    ],
  },
  {
    id: "arroz-frito-kimchi",
    name: "Arroz frito con kimchi",
    keywords: ["arroz frito", "kimchi"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Kimchi", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Kimchi", short: "kimchi" }
    ],
  },
  {
    id: "arroz-frito-pollo-kr",
    name: "Arroz frito coreano con pollo",
    keywords: ["arroz frito", "pollo"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" }
    ],
  },
  {
    id: "sopa-algas",
    name: "Sopa de algas",
    keywords: ["sopa", "algas"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Res a la plancha", amount: 80, unit: "g", kcal: 168, proteinG: 23.2, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "sopa-kimchi",
    name: "Sopa de kimchi",
    keywords: ["sopa", "kimchi"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Tofu a la plancha", amount: 100, unit: "g", kcal: 80, proteinG: 8.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Kimchi", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Kimchi", short: "kimchi" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "ensalada-kimchi",
    name: "Ensalada de kimchi",
    keywords: ["ensalada", "kimchi"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Kimchi", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Kimchi", short: "kimchi" },
      { label: "Lechuga y jitomate", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "tofu-kimchi",
    name: "Tofu con kimchi",
    keywords: ["tofu", "kimchi"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Tofu a la plancha", amount: 150, unit: "g", kcal: 120, proteinG: 12.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Kimchi", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Kimchi", short: "kimchi" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" }
    ],
  },
  {
    id: "pollo-gochujang",
    name: "Pollo con gochujang",
    keywords: ["pollo", "gochujang"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Gochujang", amount: 1, unit: "cda", kcal: 25, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Gochujang", short: "gochujang" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "res-gochujang",
    name: "Res con gochujang",
    keywords: ["res", "gochujang"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Res a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Gochujang", amount: 1, unit: "cda", kcal: 25, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Gochujang", short: "gochujang" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "camaron-gochujang",
    name: "Camarón con gochujang",
    keywords: ["camarón", "gochujang"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Camarones", amount: 120, unit: "g", kcal: 120, proteinG: 28.8, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Gochujang", amount: 1, unit: "cda", kcal: 25, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Gochujang", short: "gochujang" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "huevo-kr",
    name: "Huevo coreano",
    keywords: ["huevo", "coreano"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Kimchi", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Kimchi", short: "kimchi" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" }
    ],
  },
  {
    id: "tortilla-huevo-kr",
    name: "Tortilla coreana de huevo",
    keywords: ["tortilla", "huevo"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Kimchi", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Kimchi", short: "kimchi" }
    ],
  },
  {
    id: "ensalada-pepino-kr",
    name: "Ensalada coreana de pepino",
    keywords: ["ensalada", "pepino"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Pepino", amount: 1, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "fideos-frios-kr",
    name: "Fideos fríos coreanos",
    keywords: ["fideos", "fríos"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Fideos soba", amount: 1, unit: "taza", kcal: 110, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos soba", short: "soba" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 }
    ],
  },
  {
    id: "fideos-frios-pollo",
    name: "Fideos fríos con pollo",
    keywords: ["fideos", "pollo"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Fideos soba", amount: 1, unit: "taza", kcal: 110, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos soba", short: "soba" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 }
    ],
  },
  {
    id: "pollo-plancha-kr",
    name: "Pollo a la plancha coreano",
    keywords: ["pollo", "coreano"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Kimchi", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Kimchi", short: "kimchi" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "pescado-kr",
    name: "Pescado coreano",
    keywords: ["pescado", "coreano"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Kimchi", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Kimchi", short: "kimchi" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "salmon-kr",
    name: "Salmón coreano",
    keywords: ["salmón", "coreano"],
    blurb: "Plato coreano casero.",
    cuisine: "kr",
    countries: ["KR"],
    ingredients: [
      { label: "Salmón a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Kimchi", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Kimchi", short: "kimchi" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  }
];
