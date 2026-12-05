// Platillos de cocina Vietnamita, generados por scripts/gen-dishes.py.
// NO editar a mano: se regeneran con: python3 scripts/gen-dishes.py
import type { DishRecipe } from "./diet";

export const DISHES_VN: DishRecipe[] = [
  {
    id: "pho-res",
    name: "Phở de res",
    keywords: ["phở", "res"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Res a la plancha", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Fideos de arroz", amount: 1, unit: "taza", kcal: 190, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos de arroz", short: "fideos" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Brócoli", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.5, group: "Verduras", role: "verdura", dish: "Brócoli", short: "brócoli" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "pho-pollo",
    name: "Phở de pollo",
    keywords: ["phở", "pollo"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Fideos de arroz", amount: 1, unit: "taza", kcal: 190, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos de arroz", short: "fideos" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Brócoli", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.5, group: "Verduras", role: "verdura", dish: "Brócoli", short: "brócoli" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "pho-camaron",
    name: "Phở de camarón",
    keywords: ["phở", "camarón"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Camarones", amount: 100, unit: "g", kcal: 100, proteinG: 24.0, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Fideos de arroz", amount: 1, unit: "taza", kcal: 190, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos de arroz", short: "fideos" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Brócoli", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.5, group: "Verduras", role: "verdura", dish: "Brócoli", short: "brócoli" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "pho-veg",
    name: "Phở vegetariano",
    keywords: ["phở", "vegetariano"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Tofu a la plancha", amount: 150, unit: "g", kcal: 120, proteinG: 12.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Fideos de arroz", amount: 1, unit: "taza", kcal: 190, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos de arroz", short: "fideos" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Brócoli", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.5, group: "Verduras", role: "verdura", dish: "Brócoli", short: "brócoli" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "pho-tofu",
    name: "Phở de tofu",
    keywords: ["phở", "tofu"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Tofu a la plancha", amount: 150, unit: "g", kcal: 120, proteinG: 12.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Fideos de arroz", amount: 1, unit: "taza", kcal: 190, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos de arroz", short: "fideos" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Brócoli", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.5, group: "Verduras", role: "verdura", dish: "Brócoli", short: "brócoli" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "pho-cerdo",
    name: "Phở de cerdo",
    keywords: ["phở", "cerdo"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 100, unit: "g", kcal: 190, proteinG: 27.0, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Fideos de arroz", amount: 1, unit: "taza", kcal: 190, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos de arroz", short: "fideos" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Brócoli", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.5, group: "Verduras", role: "verdura", dish: "Brócoli", short: "brócoli" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "banh-mi-pollo",
    name: "Bánh mì de pollo",
    keywords: ["bánh mì", "pollo"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Pan baguette", amount: 2, unit: "reb", kcal: 160, proteinG: 5.0, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" }
    ],
  },
  {
    id: "banh-mi-cerdo",
    name: "Bánh mì de cerdo",
    keywords: ["bánh mì", "cerdo"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 100, unit: "g", kcal: 190, proteinG: 27.0, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Pan baguette", amount: 2, unit: "reb", kcal: 160, proteinG: 5.0, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" }
    ],
  },
  {
    id: "banh-mi-huevo",
    name: "Bánh mì de huevo",
    keywords: ["bánh mì", "huevo"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Pan baguette", amount: 2, unit: "reb", kcal: 160, proteinG: 5.0, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" }
    ],
  },
  {
    id: "banh-mi-atun",
    name: "Bánh mì de atún",
    keywords: ["bánh mì", "atún"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 0.5, unit: "lata", kcal: 75, proteinG: 13.0, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Pan baguette", amount: 2, unit: "reb", kcal: 160, proteinG: 5.0, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" }
    ],
  },
  {
    id: "banh-mi-veg",
    name: "Bánh mì vegetariano",
    keywords: ["bánh mì", "vegetariano"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Tofu a la plancha", amount: 100, unit: "g", kcal: 80, proteinG: 8.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Pan baguette", amount: 2, unit: "reb", kcal: 160, proteinG: 5.0, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" }
    ],
  },
  {
    id: "banh-mi-res",
    name: "Bánh mì de res",
    keywords: ["bánh mì", "res"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Res a la plancha", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Pan baguette", amount: 2, unit: "reb", kcal: 160, proteinG: 5.0, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" }
    ],
  },
  {
    id: "bun-cha",
    name: "Bún chả",
    keywords: ["bún chả", "cerdo"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 100, unit: "g", kcal: 190, proteinG: 27.0, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Fideos de arroz", amount: 1, unit: "taza", kcal: 190, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos de arroz", short: "fideos" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Lechuga y jitomate", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Salsa de pescado", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de pescado", short: "salsa de pescado" }
    ],
  },
  {
    id: "bun-bo-hue",
    name: "Bún bò Huế",
    keywords: ["bún bò", "res"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Res a la plancha", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Fideos de arroz", amount: 1, unit: "taza", kcal: 190, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos de arroz", short: "fideos" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Brócoli", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.5, group: "Verduras", role: "verdura", dish: "Brócoli", short: "brócoli" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "bun-rieu",
    name: "Bún riêu",
    keywords: ["bún riêu", "camarón"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Camarones", amount: 80, unit: "g", kcal: 80, proteinG: 19.2, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Tofu a la plancha", amount: 100, unit: "g", kcal: 80, proteinG: 8.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Fideos de arroz", amount: 1, unit: "taza", kcal: 190, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos de arroz", short: "fideos" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" }
    ],
  },
  {
    id: "bun-thit-nuong",
    name: "Bún thịt nướng",
    keywords: ["bún", "cerdo"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 100, unit: "g", kcal: 190, proteinG: 27.0, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Fideos de arroz", amount: 1, unit: "taza", kcal: 190, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos de arroz", short: "fideos" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Lechuga y jitomate", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "com-tam",
    name: "Cơm tấm",
    keywords: ["cơm tấm", "cerdo"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 100, unit: "g", kcal: 190, proteinG: 27.0, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" }
    ],
  },
  {
    id: "com-tam-pollo",
    name: "Cơm tấm con pollo",
    keywords: ["cơm tấm", "pollo"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" }
    ],
  },
  {
    id: "com-tam-cerdo",
    name: "Cơm tấm con cerdo",
    keywords: ["cơm tấm", "cerdo"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 100, unit: "g", kcal: 190, proteinG: 27.0, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" }
    ],
  },
  {
    id: "goi-cuon-camaron",
    name: "Gỏi cuốn de camarón",
    keywords: ["gỏi cuốn", "camarón"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Camarones", amount: 80, unit: "g", kcal: 80, proteinG: 19.2, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Fideos de arroz", amount: 0.5, unit: "taza", kcal: 95, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos de arroz", short: "fideos" },
      { label: "Lechuga y jitomate", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Salsa de pescado", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de pescado", short: "salsa de pescado" }
    ],
  },
  {
    id: "goi-cuon-pollo",
    name: "Gỏi cuốn de pollo",
    keywords: ["gỏi cuốn", "pollo"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Fideos de arroz", amount: 0.5, unit: "taza", kcal: 95, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos de arroz", short: "fideos" },
      { label: "Lechuga y jitomate", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" }
    ],
  },
  {
    id: "goi-cuon-veg",
    name: "Gỏi cuốn vegetariano",
    keywords: ["gỏi cuốn", "vegetariano"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Tofu a la plancha", amount: 100, unit: "g", kcal: 80, proteinG: 8.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Fideos de arroz", amount: 0.5, unit: "taza", kcal: 95, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos de arroz", short: "fideos" },
      { label: "Lechuga y jitomate", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" }
    ],
  },
  {
    id: "goi-cuon-tofu",
    name: "Gỏi cuốn de tofu",
    keywords: ["gỏi cuốn", "tofu"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Tofu a la plancha", amount: 100, unit: "g", kcal: 80, proteinG: 8.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Fideos de arroz", amount: 0.5, unit: "taza", kcal: 95, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos de arroz", short: "fideos" },
      { label: "Lechuga y jitomate", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" }
    ],
  },
  {
    id: "cha-ca",
    name: "Chả cá",
    keywords: ["chả cá", "pescado"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Fideos de arroz", amount: 1, unit: "taza", kcal: 190, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos de arroz", short: "fideos" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" },
      { label: "Eneldo", amount: 0.5, unit: "cda", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Eneldo", short: "eneldo" }
    ],
  },
  {
    id: "cha-ca-camaron",
    name: "Chả cá con camarón",
    keywords: ["chả cá", "camarón"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Camarones", amount: 100, unit: "g", kcal: 100, proteinG: 24.0, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Fideos de arroz", amount: 1, unit: "taza", kcal: 190, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos de arroz", short: "fideos" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" },
      { label: "Eneldo", amount: 0.5, unit: "cda", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Eneldo", short: "eneldo" }
    ],
  },
  {
    id: "cao-lau",
    name: "Cao lầu",
    keywords: ["cao lầu", "cerdo"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 100, unit: "g", kcal: 190, proteinG: 27.0, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Fideos ramen", amount: 1, unit: "taza", kcal: 200, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos ramen", short: "fideos" },
      { label: "Lechuga y jitomate", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Brócoli", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.5, group: "Verduras", role: "verdura", dish: "Brócoli", short: "brócoli" }
    ],
  },
  {
    id: "cao-lau-pollo",
    name: "Cao lầu con pollo",
    keywords: ["cao lầu", "pollo"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Fideos ramen", amount: 1, unit: "taza", kcal: 200, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos ramen", short: "fideos" },
      { label: "Lechuga y jitomate", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Brócoli", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.5, group: "Verduras", role: "verdura", dish: "Brócoli", short: "brócoli" }
    ],
  },
  {
    id: "ensalada-vn-pollo",
    name: "Ensalada vietnamita de pollo",
    keywords: ["ensalada", "pollo"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Repollo", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Repollo", short: "repollo" },
      { label: "Salsa de pescado", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de pescado", short: "salsa de pescado" },
      { label: "Cacahuates", amount: 10, unit: "g", kcal: 57, proteinG: 2.6, group: "Grasas buenas", role: "grasa", dish: "Cacahuates", short: "cacahuate", maxAmount: 30 }
    ],
  },
  {
    id: "ensalada-papaya-vn",
    name: "Ensalada de papaya vietnamita",
    keywords: ["ensalada", "papaya"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Camarones", amount: 60, unit: "g", kcal: 60, proteinG: 14.4, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Papaya verde", amount: 1, unit: "taza", kcal: 60, proteinG: 1, group: "Verduras", role: "verdura", dish: "Papaya", short: "papaya" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "sopa-pollo-vn",
    name: "Sopa vietnamita de pollo",
    keywords: ["sopa", "pollo"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Pollo cocido", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Fideos de arroz", amount: 0.5, unit: "taza", kcal: 95, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos de arroz", short: "fideos" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "sopa-fideos-vn",
    name: "Sopa de fideos vietnamita",
    keywords: ["sopa", "fideos"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Pollo cocido", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Fideos de arroz", amount: 1, unit: "taza", kcal: 190, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos de arroz", short: "fideos" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "pollo-limoncillo",
    name: "Pollo al limoncillo",
    keywords: ["pollo", "limoncillo"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "cerdo-limoncillo",
    name: "Cerdo al limoncillo",
    keywords: ["cerdo", "limoncillo"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 120, unit: "g", kcal: 228, proteinG: 32.4, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "camaron-limoncillo",
    name: "Camarón al limoncillo",
    keywords: ["camarón", "limoncillo"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Camarones", amount: 120, unit: "g", kcal: 120, proteinG: 28.8, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "tofu-limoncillo",
    name: "Tofu vietnamita al limoncillo",
    keywords: ["tofu", "limoncillo"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Tofu a la plancha", amount: 150, unit: "g", kcal: 120, proteinG: 12.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "pescado-limoncillo",
    name: "Pescado al limoncillo",
    keywords: ["pescado", "limoncillo"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "arroz-frito-vn",
    name: "Arroz frito vietnamita",
    keywords: ["arroz frito", "vietnamita"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" }
    ],
  },
  {
    id: "arroz-frito-pollo-vn",
    name: "Arroz frito con pollo vietnamita",
    keywords: ["arroz frito", "pollo"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" }
    ],
  },
  {
    id: "fideos-salteados-vn",
    name: "Fideos salteados vietnamitas",
    keywords: ["fideos", "salteados"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Fideos de arroz", amount: 1, unit: "taza", kcal: 190, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos de arroz", short: "fideos" },
      { label: "Brócoli", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.5, group: "Verduras", role: "verdura", dish: "Brócoli", short: "brócoli" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" }
    ],
  },
  {
    id: "fideos-salteados-pollo-vn",
    name: "Fideos salteados con pollo",
    keywords: ["fideos", "pollo"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Fideos de arroz", amount: 1, unit: "taza", kcal: 190, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos de arroz", short: "fideos" },
      { label: "Brócoli", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.5, group: "Verduras", role: "verdura", dish: "Brócoli", short: "brócoli" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" }
    ],
  },
  {
    id: "rollos-primavera-fritos",
    name: "Rollos de primavera fritos",
    keywords: ["rollos", "primavera"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 80, unit: "g", kcal: 152, proteinG: 21.6, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Fideos de arroz", amount: 0.5, unit: "taza", kcal: 95, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos de arroz", short: "fideos" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "rollos-primavera-pollo",
    name: "Rollos de primavera de pollo",
    keywords: ["rollos", "pollo"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Fideos de arroz", amount: 0.5, unit: "taza", kcal: 95, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos de arroz", short: "fideos" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "ensalada-mango-vn",
    name: "Ensalada de mango vietnamita",
    keywords: ["ensalada", "mango"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Camarones", amount: 60, unit: "g", kcal: 60, proteinG: 14.4, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Mango", amount: 0.5, unit: "pza", kcal: 50, proteinG: 0.5, group: "Frutas", role: "carbohidrato", dish: "Mango", short: "mango" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "sopa-calabaza-vn",
    name: "Sopa de calabaza vietnamita",
    keywords: ["sopa", "calabaza"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Pollo cocido", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Calabacitas", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Calabacitas", short: "calabacitas" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" }
    ],
  },
  {
    id: "huevo-vn",
    name: "Huevo vietnamita con arroz",
    keywords: ["huevo", "arroz"],
    blurb: "Plato vietnamita casero.",
    cuisine: "vn",
    countries: ["VN"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" },
      { label: "Salsa de pescado", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de pescado", short: "salsa de pescado" }
    ],
  }
];
