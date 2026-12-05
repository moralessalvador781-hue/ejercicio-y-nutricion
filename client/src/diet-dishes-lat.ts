// Platillos de cocina Latinoamericana, generados por scripts/gen-dishes.py.
// NO editar a mano: se regeneran con: python3 scripts/gen-dishes.py
import type { DishRecipe } from "./diet";

export const DISHES_LAT: DishRecipe[] = [
  {
    id: "arepa-queso",
    name: "Arepa de queso",
    keywords: ["arepa", "queso"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Queso panela", amount: 60, unit: "g", kcal: 159, proteinG: 13.8, group: "Lácteos", role: "proteina", dish: "Queso panela", short: "queso panela", maxAmount: 80 },
      { label: "Arepa", amount: 1, unit: "pza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Arepa", short: "arepa" },
      { label: "Mantequilla", amount: 1, unit: "cda", kcal: 100, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mantequilla", short: "mantequilla" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "arepa-pollo",
    name: "Arepa de pollo",
    keywords: ["arepa", "pollo"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Pollo deshebrado", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo deshebrado", short: "pollo" },
      { label: "Arepa", amount: 1, unit: "pza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Arepa", short: "arepa" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "arepa-carne",
    name: "Arepa de carne",
    keywords: ["arepa", "carne"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Res a la plancha", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Arepa", amount: 1, unit: "pza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Arepa", short: "arepa" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "arepa-huevo",
    name: "Arepa de huevo",
    keywords: ["arepa", "huevo"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Arepa", amount: 1, unit: "pza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Arepa", short: "arepa" },
      { label: "Queso panela", amount: 20, unit: "g", kcal: 53, proteinG: 4.6, group: "Lácteos", role: "extra", dish: "Queso panela", short: "queso panela", maxAmount: 80 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "arepa-atun",
    name: "Arepa de atún",
    keywords: ["arepa", "atún"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 0.5, unit: "lata", kcal: 75, proteinG: 13.0, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Arepa", amount: 1, unit: "pza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Arepa", short: "arepa" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" }
    ],
  },
  {
    id: "arepa-reina",
    name: "Arepa reina pepiada",
    keywords: ["arepa", "pollo", "aguacate"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Pollo deshebrado", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo deshebrado", short: "pollo" },
      { label: "Arepa", amount: 1, unit: "pza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Arepa", short: "arepa" },
      { label: "Aguacate", amount: 0.5, unit: "pza", kcal: 120, proteinG: 2.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "empanada-argentina",
    name: "Empanada argentina",
    keywords: ["empanada", "argentina", "res"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Res molida magra", amount: 80, unit: "g", kcal: 168, proteinG: 23.2, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Masa de empanada", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 }
    ],
  },
  {
    id: "empanada-pollo-lat",
    name: "Empanada de pollo",
    keywords: ["empanada", "pollo"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Pollo deshebrado", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo deshebrado", short: "pollo" },
      { label: "Masa de empanada", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 }
    ],
  },
  {
    id: "empanada-carne-arg",
    name: "Empanada argentina de carne",
    keywords: ["empanada", "carne"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Res molida magra", amount: 80, unit: "g", kcal: 168, proteinG: 23.2, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Masa de empanada", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 }
    ],
  },
  {
    id: "empanada-atun-lat",
    name: "Empanada de atún",
    keywords: ["empanada", "atún"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 0.5, unit: "lata", kcal: 75, proteinG: 13.0, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Masa de empanada", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 }
    ],
  },
  {
    id: "empanada-queso-lat",
    name: "Empanada de queso",
    keywords: ["empanada", "queso"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Queso panela", amount: 60, unit: "g", kcal: 159, proteinG: 13.8, group: "Lácteos", role: "proteina", dish: "Queso panela", short: "queso panela", maxAmount: 80 },
      { label: "Masa de empanada", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 }
    ],
  },
  {
    id: "empanada-chilena",
    name: "Empanada chilena",
    keywords: ["empanada", "chilena", "res"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Res molida magra", amount: 80, unit: "g", kcal: 168, proteinG: 23.2, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Masa de empanada", amount: 1, unit: "pza", kcal: 90, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de harina", short: "tortillas" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Aceitunas", amount: 0.25, unit: "taza", kcal: 30, proteinG: 0.2, group: "Grasas buenas", role: "grasa", dish: "Aceitunas", short: "aceitunas" }
    ],
  },
  {
    id: "asado-argentino",
    name: "Asado argentino",
    keywords: ["asado", "argentino", "res"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Res a la plancha", amount: 150, unit: "g", kcal: 315, proteinG: 43.5, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Chorizo", amount: 30, unit: "g", kcal: 90, proteinG: 6.0, group: "Proteínas", role: "proteina", dish: "Chorizo", short: "chorizo", maxAmount: 60 }
    ],
  },
  {
    id: "parrilla-mixta-lat",
    name: "Parrilla mixta",
    keywords: ["parrilla", "mixta"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Res a la plancha", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Pollo a la plancha", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "lomo-saltado",
    name: "Lomo saltado",
    keywords: ["lomo saltado", "res"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Res a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "lomo-saltado-pollo",
    name: "Lomo saltado de pollo",
    keywords: ["lomo saltado", "pollo"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "arroz-pollo-pe",
    name: "Arroz con pollo peruano",
    keywords: ["arroz", "pollo", "peruano"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Chícharos", amount: 0.5, unit: "taza", kcal: 30, proteinG: 2.0, group: "Verduras", role: "verdura", dish: "Chícharos", short: "chícharos" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" }
    ],
  },
  {
    id: "arroz-pollo-co",
    name: "Arroz con pollo colombiano",
    keywords: ["arroz", "pollo", "colombiano"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Chícharos", amount: 0.5, unit: "taza", kcal: 30, proteinG: 2.0, group: "Verduras", role: "verdura", dish: "Chícharos", short: "chícharos" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Plátano macho", amount: 0.5, unit: "pza", kcal: 75, proteinG: 1.0, group: "Carbohidratos", role: "carbohidrato", dish: "Plátano macho", short: "plátano" }
    ],
  },
  {
    id: "ceviche-peruano",
    name: "Ceviche peruano",
    keywords: ["ceviche", "pescado"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Camote cocido", amount: 0.5, unit: "pza", kcal: 65, proteinG: 1.0, group: "Carbohidratos", role: "carbohidrato", dish: "Camote cocido", short: "camote" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" },
      { label: "Elote", amount: 0.5, unit: "pza", kcal: 50, proteinG: 1.5, group: "Carbohidratos", role: "carbohidrato", dish: "Elote", short: "elote" }
    ],
  },
  {
    id: "ceviche-camaron-lat",
    name: "Ceviche de camarón",
    keywords: ["ceviche", "camarón"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Camarones", amount: 120, unit: "g", kcal: 120, proteinG: 28.8, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Camote cocido", amount: 0.5, unit: "pza", kcal: 65, proteinG: 1.0, group: "Carbohidratos", role: "carbohidrato", dish: "Camote cocido", short: "camote" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "ceviche-mixto",
    name: "Ceviche mixto",
    keywords: ["ceviche", "mixto"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 80, unit: "g", kcal: 104, proteinG: 20.8, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Camarones", amount: 60, unit: "g", kcal: 60, proteinG: 14.4, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Camote cocido", amount: 0.5, unit: "pza", kcal: 65, proteinG: 1.0, group: "Carbohidratos", role: "carbohidrato", dish: "Camote cocido", short: "camote" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "ceviche-pescado-lat",
    name: "Ceviche de pescado con camote",
    keywords: ["ceviche", "pescado"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Camote cocido", amount: 0.5, unit: "pza", kcal: 65, proteinG: 1.0, group: "Carbohidratos", role: "carbohidrato", dish: "Camote cocido", short: "camote" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "bandeja-paisa",
    name: "Bandeja paisa",
    keywords: ["bandeja paisa", "res"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Res molida magra", amount: 80, unit: "g", kcal: 168, proteinG: 23.2, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Frijoles de la olla", amount: 0.5, unit: "taza", kcal: 110, proteinG: 7.0, group: "Proteínas", role: "proteina", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Plátano macho", amount: 0.5, unit: "pza", kcal: 75, proteinG: 1.0, group: "Carbohidratos", role: "carbohidrato", dish: "Plátano macho", short: "plátano" }
    ],
  },
  {
    id: "bandeja-paisa-pollo",
    name: "Bandeja paisa con pollo",
    keywords: ["bandeja paisa", "pollo"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Frijoles de la olla", amount: 0.5, unit: "taza", kcal: 110, proteinG: 7.0, group: "Proteínas", role: "proteina", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Plátano macho", amount: 0.5, unit: "pza", kcal: 75, proteinG: 1.0, group: "Carbohidratos", role: "carbohidrato", dish: "Plátano macho", short: "plátano" }
    ],
  },
  {
    id: "feijoada",
    name: "Feijoada",
    keywords: ["feijoada", "frijoles"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 80, unit: "g", kcal: 152, proteinG: 21.6, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Frijoles de la olla", amount: 1, unit: "taza", kcal: 220, proteinG: 14, group: "Proteínas", role: "proteina", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Naranja", amount: 0.5, unit: "pza", kcal: 30, proteinG: 0.5, group: "Frutas", role: "carbohidrato", dish: "Naranja", short: "naranja" }
    ],
  },
  {
    id: "feijoada-pollo",
    name: "Feijoada de pollo",
    keywords: ["feijoada", "pollo"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Frijoles de la olla", amount: 1, unit: "taza", kcal: 220, proteinG: 14, group: "Proteínas", role: "proteina", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Naranja", amount: 0.5, unit: "pza", kcal: 30, proteinG: 0.5, group: "Frutas", role: "carbohidrato", dish: "Naranja", short: "naranja" }
    ],
  },
  {
    id: "feijoada-veg",
    name: "Feijoada vegetariana",
    keywords: ["feijoada", "vegetariana"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Tofu a la plancha", amount: 100, unit: "g", kcal: 80, proteinG: 8.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Frijoles de la olla", amount: 1, unit: "taza", kcal: 220, proteinG: 14, group: "Proteínas", role: "proteina", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Naranja", amount: 0.5, unit: "pza", kcal: 30, proteinG: 0.5, group: "Frutas", role: "carbohidrato", dish: "Naranja", short: "naranja" }
    ],
  },
  {
    id: "moqueca",
    name: "Moqueca",
    keywords: ["moqueca", "pescado"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Leche de coco", amount: 0.25, unit: "taza", kcal: 38, proteinG: 0.2, group: "Grasas buenas", role: "grasa", dish: "Leche de coco", short: "coco" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" }
    ],
  },
  {
    id: "moqueca-camaron",
    name: "Moqueca de camarón",
    keywords: ["moqueca", "camarón"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Camarones", amount: 120, unit: "g", kcal: 120, proteinG: 28.8, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Leche de coco", amount: 0.25, unit: "taza", kcal: 38, proteinG: 0.2, group: "Grasas buenas", role: "grasa", dish: "Leche de coco", short: "coco" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" }
    ],
  },
  {
    id: "pabellon",
    name: "Pabellón criollo",
    keywords: ["pabellón", "res"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Res a la plancha", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Frijoles de la olla", amount: 0.5, unit: "taza", kcal: 110, proteinG: 7.0, group: "Proteínas", role: "proteina", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Plátano macho", amount: 0.5, unit: "pza", kcal: 75, proteinG: 1.0, group: "Carbohidratos", role: "carbohidrato", dish: "Plátano macho", short: "plátano" }
    ],
  },
  {
    id: "pabellon-pollo",
    name: "Pabellón con pollo",
    keywords: ["pabellón", "pollo"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Frijoles de la olla", amount: 0.5, unit: "taza", kcal: 110, proteinG: 7.0, group: "Proteínas", role: "proteina", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Plátano macho", amount: 0.5, unit: "pza", kcal: 75, proteinG: 1.0, group: "Carbohidratos", role: "carbohidrato", dish: "Plátano macho", short: "plátano" }
    ],
  },
  {
    id: "tamal-co",
    name: "Tamal colombiano",
    keywords: ["tamal", "colombiano"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" }
    ],
  },
  {
    id: "tamal-pe",
    name: "Tamal peruano",
    keywords: ["tamal", "peruano"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Aceitunas", amount: 0.25, unit: "taza", kcal: 30, proteinG: 0.2, group: "Grasas buenas", role: "grasa", dish: "Aceitunas", short: "aceitunas" }
    ],
  },
  {
    id: "tamal-ar",
    name: "Tamal argentino",
    keywords: ["tamal", "argentino"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Res a la plancha", amount: 80, unit: "g", kcal: 168, proteinG: 23.2, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" }
    ],
  },
  {
    id: "tamal-cl",
    name: "Tamal chileno",
    keywords: ["tamal", "chileno"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Chícharos", amount: 0.25, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Chícharos", short: "chícharos" }
    ],
  },
  {
    id: "sopa-lentejas-lat",
    name: "Sopa de lentejas latina",
    keywords: ["sopa", "lentejas"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Lentejas cocidas", amount: 1, unit: "taza", kcal: 230, proteinG: 18, group: "Proteínas", role: "proteina", dish: "Lentejas cocidas", short: "lentejas", maxAmount: 1.5 },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "sopa-frijoles-lat",
    name: "Sopa de frijoles",
    keywords: ["sopa", "frijoles"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Frijoles de la olla", amount: 1, unit: "taza", kcal: 220, proteinG: 14, group: "Proteínas", role: "proteina", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Pan baguette", amount: 1, unit: "reb", kcal: 80, proteinG: 2.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "sopa-platano-lat",
    name: "Sopa de plátano",
    keywords: ["sopa", "plátano"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Pollo cocido", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Plátano macho", amount: 0.5, unit: "pza", kcal: 75, proteinG: 1.0, group: "Carbohidratos", role: "carbohidrato", dish: "Plátano macho", short: "plátano" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" }
    ],
  },
  {
    id: "sopa-yuca-lat",
    name: "Sopa de yuca",
    keywords: ["sopa", "yuca"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Pollo cocido", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Yuca cocida", amount: 0.5, unit: "taza", kcal: 75, proteinG: 1.0, group: "Carbohidratos", role: "carbohidrato", dish: "Yuca cocida", short: "yuca" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" }
    ],
  },
  {
    id: "desayuno-co",
    name: "Desayuno colombiano",
    keywords: ["desayuno", "colombiano"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Arepa", amount: 1, unit: "pza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Arepa", short: "arepa" },
      { label: "Queso panela", amount: 30, unit: "g", kcal: 80, proteinG: 6.9, group: "Lácteos", role: "extra", dish: "Queso panela", short: "queso panela", maxAmount: 80 },
      { label: "Chocolate", amount: 1, unit: "taza", kcal: 150, proteinG: 2, group: "Carbohidratos", role: "extra", dish: "Chocolate", short: "chocolate" }
    ],
  },
  {
    id: "desayuno-pe",
    name: "Desayuno peruano",
    keywords: ["desayuno", "peruano"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Pan integral", amount: 1, unit: "reb", kcal: 80, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" }
    ],
  },
  {
    id: "desayuno-ar",
    name: "Desayuno argentino",
    keywords: ["desayuno", "argentino"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Pan integral", amount: 1, unit: "reb", kcal: 80, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" },
      { label: "Jamón de pavo", amount: 1, unit: "reb", kcal: 30, proteinG: 5, group: "Proteínas", role: "proteina", dish: "Jamón de pavo", short: "jamón", maxAmount: 4 },
      { label: "Queso panela", amount: 20, unit: "g", kcal: 53, proteinG: 4.6, group: "Lácteos", role: "extra", dish: "Queso panela", short: "queso panela", maxAmount: 80 }
    ],
  },
  {
    id: "desayuno-cl",
    name: "Desayuno chileno",
    keywords: ["desayuno", "chileno"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Pan integral", amount: 1, unit: "reb", kcal: 80, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Pan integral", short: "pan" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Jitomate", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate", short: "jitomate" }
    ],
  },
  {
    id: "sandwich-milanesa",
    name: "Sándwich de milanesa",
    keywords: ["sándwich", "milanesa"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Pollo empanizado", amount: 100, unit: "g", kcal: 215, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Pollo empanizado", short: "pollo" },
      { label: "Pan baguette", amount: 2, unit: "reb", kcal: 160, proteinG: 5.0, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" }
    ],
  },
  {
    id: "sandwich-pollo-lat",
    name: "Sándwich de pollo latino",
    keywords: ["sándwich", "pollo"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Pan baguette", amount: 2, unit: "reb", kcal: 160, proteinG: 5.0, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "pollo-brasa",
    name: "Pollo a la brasa",
    keywords: ["pollo", "brasa"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "pollo-brasa-arroz",
    name: "Pollo a la brasa con arroz",
    keywords: ["pollo", "brasa", "arroz"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "churrasco",
    name: "Churrasco",
    keywords: ["churrasco", "res"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Res a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Yuca cocida", amount: 0.5, unit: "taza", kcal: 75, proteinG: 1.0, group: "Carbohidratos", role: "carbohidrato", dish: "Yuca cocida", short: "yuca" }
    ],
  },
  {
    id: "churrasco-pollo",
    name: "Churrasco de pollo",
    keywords: ["churrasco", "pollo"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Yuca cocida", amount: 0.5, unit: "taza", kcal: 75, proteinG: 1.0, group: "Carbohidratos", role: "carbohidrato", dish: "Yuca cocida", short: "yuca" }
    ],
  },
  {
    id: "pescado-frito-lat",
    name: "Pescado frito latino",
    keywords: ["pescado", "frito"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Pescado empanizado", amount: 120, unit: "g", kcal: 228, proteinG: 28.8, group: "Proteínas", role: "proteina", dish: "Pescado empanizado", short: "pescado" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "arroz-mariscos-lat",
    name: "Arroz con mariscos latino",
    keywords: ["arroz", "mariscos"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Camarones", amount: 80, unit: "g", kcal: 80, proteinG: 19.2, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Mejillones", amount: 0.5, unit: "taza", kcal: 75, proteinG: 10.0, group: "Proteínas", role: "proteina", dish: "Mejillones", short: "mejillones", maxAmount: 1.5 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Pimiento morrón", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pimiento morrón", short: "pimiento" }
    ],
  },
  {
    id: "ensalada-pollo-lat",
    name: "Ensalada latina de pollo",
    keywords: ["ensalada", "pollo"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Lechuga y jitomate", amount: 2, unit: "taza", kcal: 60, proteinG: 4, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Maíz", amount: 0.5, unit: "taza", kcal: 65, proteinG: 1.5, group: "Carbohidratos", role: "carbohidrato", dish: "Maíz", short: "maíz" }
    ],
  },
  {
    id: "tostones-pollo",
    name: "Tostones con pollo",
    keywords: ["tostones", "pollo"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Plátano macho", amount: 1, unit: "pza", kcal: 150, proteinG: 2, group: "Carbohidratos", role: "carbohidrato", dish: "Plátano macho", short: "plátano" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Ajo", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Ajo", short: "ajo" }
    ],
  },
  {
    id: "yuca-pollo",
    name: "Yuca con pollo",
    keywords: ["yuca", "pollo"],
    blurb: "Plato latinoamericano casero.",
    cuisine: "lat",
    countries: ["CO", "AR", "CL", "PE", "BR", "VE", "CU", "DO", "UY", "PY", "BO", "EC"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Yuca cocida", amount: 1, unit: "taza", kcal: 150, proteinG: 2, group: "Carbohidratos", role: "carbohidrato", dish: "Yuca cocida", short: "yuca" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  }
];
