// Platillos de cocina Japonesa, generados por scripts/gen-dishes.py.
// NO editar a mano: se regeneran con: python3 scripts/gen-dishes.py
import type { DishRecipe } from "./diet";

export const DISHES_JP: DishRecipe[] = [
  {
    id: "roll-california",
    name: "California roll",
    keywords: ["sushi", "rollo", "california roll"],
    blurb: "Rollo de sushi con arroz, alga y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Camarones", amount: 60, unit: "g", kcal: 60, proteinG: 14.4, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "roll-philadelphia",
    name: "Philadelphia roll",
    keywords: ["sushi", "rollo", "philadelphia roll"],
    blurb: "Rollo de sushi con arroz, alga y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Salmón a la plancha", amount: 60, unit: "g", kcal: 126, proteinG: 15.0, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "roll-salmon",
    name: "Rollo de salmón",
    keywords: ["sushi", "rollo", "rollo de salmón"],
    blurb: "Rollo de sushi con arroz, alga y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Salmón a la plancha", amount: 80, unit: "g", kcal: 168, proteinG: 20.0, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "roll-atun",
    name: "Rollo de atún",
    keywords: ["sushi", "rollo", "rollo de atún"],
    blurb: "Rollo de sushi con arroz, alga y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 0.5, unit: "lata", kcal: 75, proteinG: 13.0, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "roll-camaron",
    name: "Rollo de camarón",
    keywords: ["sushi", "rollo", "rollo de camarón"],
    blurb: "Rollo de sushi con arroz, alga y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Camarones", amount: 80, unit: "g", kcal: 80, proteinG: 19.2, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "roll-vegetariano",
    name: "Rollo vegetariano",
    keywords: ["sushi", "rollo", "rollo vegetariano"],
    blurb: "Rollo de sushi con arroz, alga y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Queso crema", amount: 30, unit: "g", kcal: 105, proteinG: 1.8, group: "Lácteos", role: "proteina", dish: "Queso crema", short: "queso crema", maxAmount: 30 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "roll-spicy-tuna",
    name: "Spicy tuna roll",
    keywords: ["sushi", "rollo", "spicy tuna roll"],
    blurb: "Rollo de sushi con arroz, alga y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 0.5, unit: "lata", kcal: 75, proteinG: 13.0, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "roll-dragon",
    name: "Dragon roll",
    keywords: ["sushi", "rollo", "dragon roll"],
    blurb: "Rollo de sushi con arroz, alga y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Camarones", amount: 60, unit: "g", kcal: 60, proteinG: 14.4, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "roll-tempura",
    name: "Rollo tempura",
    keywords: ["sushi", "rollo", "rollo tempura"],
    blurb: "Rollo de sushi con arroz, alga y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Camarones", amount: 60, unit: "g", kcal: 60, proteinG: 14.4, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "roll-unagi",
    name: "Rollo de anguila",
    keywords: ["sushi", "rollo", "rollo de anguila"],
    blurb: "Rollo de sushi con arroz, alga y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 60, unit: "g", kcal: 78, proteinG: 15.6, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "roll-tobiko",
    name: "Rollo tobiko",
    keywords: ["sushi", "rollo", "rollo tobiko"],
    blurb: "Rollo de sushi con arroz, alga y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 60, unit: "g", kcal: 78, proteinG: 15.6, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "roll-hawaiano",
    name: "Rollo hawaiano",
    keywords: ["sushi", "rollo", "rollo hawaiano"],
    blurb: "Rollo de sushi con arroz, alga y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Camarones", amount: 60, unit: "g", kcal: 60, proteinG: 14.4, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "nigiri-salmon",
    name: "Nigiri de salmón",
    keywords: ["sushi", "nigiri", "nigiri de salmón"],
    blurb: "Láminas de proteína sobre arroz para sushi.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Salmón a la plancha", amount: 90, unit: "g", kcal: 189, proteinG: 22.5, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" },
      { label: "Jengibre", amount: 1, unit: "cdita", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Jengibre", short: "jengibre" }
    ],
  },
  {
    id: "nigiri-atun",
    name: "Nigiri de atún",
    keywords: ["sushi", "nigiri", "nigiri de atún"],
    blurb: "Láminas de proteína sobre arroz para sushi.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 0.5, unit: "lata", kcal: 75, proteinG: 13.0, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" },
      { label: "Jengibre", amount: 1, unit: "cdita", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Jengibre", short: "jengibre" }
    ],
  },
  {
    id: "nigiri-camaron",
    name: "Nigiri de camarón",
    keywords: ["sushi", "nigiri", "nigiri de camarón"],
    blurb: "Láminas de proteína sobre arroz para sushi.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Camarones", amount: 90, unit: "g", kcal: 90, proteinG: 21.6, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" },
      { label: "Jengibre", amount: 1, unit: "cdita", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Jengibre", short: "jengibre" }
    ],
  },
  {
    id: "nigiri-pulpo",
    name: "Nigiri de pulpo",
    keywords: ["sushi", "nigiri", "nigiri de pulpo"],
    blurb: "Láminas de proteína sobre arroz para sushi.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Pulpo", amount: 90, unit: "g", kcal: 90, proteinG: 22.5, group: "Proteínas", role: "proteina", dish: "Pulpo", short: "pulpo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" },
      { label: "Jengibre", amount: 1, unit: "cdita", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Jengibre", short: "jengibre" }
    ],
  },
  {
    id: "nigiri-anguila",
    name: "Nigiri de anguila",
    keywords: ["sushi", "nigiri", "nigiri de anguila"],
    blurb: "Láminas de proteína sobre arroz para sushi.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 90, unit: "g", kcal: 117, proteinG: 23.4, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" },
      { label: "Jengibre", amount: 1, unit: "cdita", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Jengibre", short: "jengibre" }
    ],
  },
  {
    id: "nigiri-huevo",
    name: "Nigiri de huevo",
    keywords: ["sushi", "nigiri", "nigiri de huevo"],
    blurb: "Láminas de proteína sobre arroz para sushi.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" },
      { label: "Jengibre", amount: 1, unit: "cdita", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Jengibre", short: "jengibre" }
    ],
  },
  {
    id: "ramen-shoyu",
    name: "Ramen shoyu",
    keywords: ["ramen", "ramen shoyu"],
    blurb: "Fideos en caldo caliente con proteína, huevo y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Fideos ramen", amount: 1, unit: "taza", kcal: 200, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos ramen", short: "fideos" },
      { label: "Pollo cocido", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Bok choy", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "verdura", dish: "Bok choy", short: "bok choy" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "ramen-miso",
    name: "Ramen miso",
    keywords: ["ramen", "ramen miso"],
    blurb: "Fideos en caldo caliente con proteína, huevo y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Fideos ramen", amount: 1, unit: "taza", kcal: 200, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos ramen", short: "fideos" },
      { label: "Tofu a la plancha", amount: 100, unit: "g", kcal: 80, proteinG: 8.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Bok choy", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "verdura", dish: "Bok choy", short: "bok choy" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "ramen-tonkotsu",
    name: "Ramen tonkotsu",
    keywords: ["ramen", "ramen tonkotsu"],
    blurb: "Fideos en caldo caliente con proteína, huevo y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Fideos ramen", amount: 1, unit: "taza", kcal: 200, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos ramen", short: "fideos" },
      { label: "Cerdo a la plancha", amount: 100, unit: "g", kcal: 190, proteinG: 27.0, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Bok choy", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "verdura", dish: "Bok choy", short: "bok choy" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "ramen-pollo",
    name: "Ramen de pollo",
    keywords: ["ramen", "ramen de pollo"],
    blurb: "Fideos en caldo caliente con proteína, huevo y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Fideos ramen", amount: 1, unit: "taza", kcal: 200, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos ramen", short: "fideos" },
      { label: "Pollo cocido", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Bok choy", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "verdura", dish: "Bok choy", short: "bok choy" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "ramen-res",
    name: "Ramen de res",
    keywords: ["ramen", "ramen de res"],
    blurb: "Fideos en caldo caliente con proteína, huevo y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Fideos ramen", amount: 1, unit: "taza", kcal: 200, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos ramen", short: "fideos" },
      { label: "Res a la plancha", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Bok choy", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "verdura", dish: "Bok choy", short: "bok choy" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "ramen-vegetariano",
    name: "Ramen vegetariano",
    keywords: ["ramen", "ramen vegetariano"],
    blurb: "Fideos en caldo caliente con proteína, huevo y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Fideos ramen", amount: 1, unit: "taza", kcal: 200, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos ramen", short: "fideos" },
      { label: "Tofu a la plancha", amount: 100, unit: "g", kcal: 80, proteinG: 8.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Bok choy", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "verdura", dish: "Bok choy", short: "bok choy" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "ramen-picante",
    name: "Ramen picante",
    keywords: ["ramen", "ramen picante"],
    blurb: "Fideos en caldo caliente con proteína, huevo y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Fideos ramen", amount: 1, unit: "taza", kcal: 200, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos ramen", short: "fideos" },
      { label: "Pollo cocido", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Bok choy", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "verdura", dish: "Bok choy", short: "bok choy" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "ramen-mariscos",
    name: "Ramen de mariscos",
    keywords: ["ramen", "ramen de mariscos"],
    blurb: "Fideos en caldo caliente con proteína, huevo y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Fideos ramen", amount: 1, unit: "taza", kcal: 200, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos ramen", short: "fideos" },
      { label: "Camarones", amount: 100, unit: "g", kcal: 100, proteinG: 24.0, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Bok choy", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "verdura", dish: "Bok choy", short: "bok choy" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "katsudon",
    name: "Katsudon",
    keywords: ["donburi", "arroz", "katsudon"],
    blurb: "Tazón de arroz con proteína y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Pollo empanizado", amount: 100, unit: "g", kcal: 215, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Pollo empanizado", short: "pollo" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "oyakodon",
    name: "Oyakodon",
    keywords: ["donburi", "arroz", "oyakodon"],
    blurb: "Tazón de arroz con proteína y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Pollo cocido", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "gyudon",
    name: "Gyudon",
    keywords: ["donburi", "arroz", "gyudon"],
    blurb: "Tazón de arroz con proteína y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Res a la plancha", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "teriyaki-don",
    name: "Teriyaki don",
    keywords: ["donburi", "arroz", "teriyaki don"],
    blurb: "Tazón de arroz con proteína y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "unadon",
    name: "Unadon",
    keywords: ["donburi", "arroz", "unadon"],
    blurb: "Tazón de arroz con proteína y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Pescado a la plancha", amount: 100, unit: "g", kcal: 130, proteinG: 26.0, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "kaisendon",
    name: "Kaisendon",
    keywords: ["donburi", "arroz", "kaisendon"],
    blurb: "Tazón de arroz con proteína y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salmón a la plancha", amount: 100, unit: "g", kcal: 210, proteinG: 25.0, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "tendon",
    name: "Tendon",
    keywords: ["donburi", "arroz", "tendon"],
    blurb: "Tazón de arroz con proteína y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Camarones", amount: 100, unit: "g", kcal: 100, proteinG: 24.0, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "butadon",
    name: "Butadon",
    keywords: ["donburi", "arroz", "butadon"],
    blurb: "Tazón de arroz con proteína y verduras.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Cerdo a la plancha", amount: 100, unit: "g", kcal: 190, proteinG: 27.0, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "teriyaki-pollo",
    name: "Pollo teriyaki",
    keywords: ["teriyaki", "pollo"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa teriyaki", amount: 2, unit: "cda", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Salsa teriyaki", short: "teriyaki" },
      { label: "Brócoli", amount: 1, unit: "taza", kcal: 30, proteinG: 3, group: "Verduras", role: "verdura", dish: "Brócoli", short: "brócoli" }
    ],
  },
  {
    id: "teriyaki-salmon",
    name: "Salmón teriyaki",
    keywords: ["teriyaki", "salmón"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Salmón a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa teriyaki", amount: 2, unit: "cda", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Salsa teriyaki", short: "teriyaki" },
      { label: "Brócoli", amount: 1, unit: "taza", kcal: 30, proteinG: 3, group: "Verduras", role: "verdura", dish: "Brócoli", short: "brócoli" }
    ],
  },
  {
    id: "teriyaki-res",
    name: "Res teriyaki",
    keywords: ["teriyaki", "res"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Res a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa teriyaki", amount: 2, unit: "cda", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Salsa teriyaki", short: "teriyaki" },
      { label: "Brócoli", amount: 1, unit: "taza", kcal: 30, proteinG: 3, group: "Verduras", role: "verdura", dish: "Brócoli", short: "brócoli" }
    ],
  },
  {
    id: "teriyaki-tofu",
    name: "Tofu teriyaki",
    keywords: ["teriyaki", "tofu"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Tofu a la plancha", amount: 150, unit: "g", kcal: 120, proteinG: 12.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa teriyaki", amount: 2, unit: "cda", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Salsa teriyaki", short: "teriyaki" },
      { label: "Brócoli", amount: 1, unit: "taza", kcal: 30, proteinG: 3, group: "Verduras", role: "verdura", dish: "Brócoli", short: "brócoli" }
    ],
  },
  {
    id: "tempura-camaron",
    name: "Tempura de camarón",
    keywords: ["tempura", "camarón"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Camarones", amount: 120, unit: "g", kcal: 120, proteinG: 28.8, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" }
    ],
  },
  {
    id: "tempura-verduras",
    name: "Tempura de verduras",
    keywords: ["tempura", "verduras"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Queso crema", amount: 30, unit: "g", kcal: 105, proteinG: 1.8, group: "Lácteos", role: "proteina", dish: "Queso crema", short: "queso crema", maxAmount: 30 },
      { label: "Verduras cocidas", amount: 1, unit: "taza", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Verduras cocidas", short: "verduras" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "yakitori",
    name: "Yakitori",
    keywords: ["yakitori", "pollo"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa teriyaki", amount: 2, unit: "cda", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Salsa teriyaki", short: "teriyaki" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" }
    ],
  },
  {
    id: "okonomiyaki",
    name: "Okonomiyaki",
    keywords: ["okonomiyaki", "tortita"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Repollo", amount: 1, unit: "taza", kcal: 10, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Repollo", short: "repollo" },
      { label: "Camarones", amount: 60, unit: "g", kcal: 60, proteinG: 14.4, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "takoyaki",
    name: "Takoyaki",
    keywords: ["takoyaki", "pulpo"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Pulpo", amount: 100, unit: "g", kcal: 100, proteinG: 25.0, group: "Proteínas", role: "proteina", dish: "Pulpo", short: "pulpo" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "sopa-miso",
    name: "Sopa miso",
    keywords: ["sopa", "miso"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Tofu a la plancha", amount: 100, unit: "g", kcal: 80, proteinG: 8.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "udon-pollo",
    name: "Udon con pollo",
    keywords: ["udon", "pollo", "fideos"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Fideos udon", amount: 1, unit: "taza", kcal: 200, proteinG: 6, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos udon", short: "udon" },
      { label: "Pollo cocido", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Bok choy", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "verdura", dish: "Bok choy", short: "bok choy" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "soba-fria",
    name: "Soba fría",
    keywords: ["soba", "fideos"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Fideos soba", amount: 1, unit: "taza", kcal: 110, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos soba", short: "soba" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "curry-japones",
    name: "Curry japonés",
    keywords: ["curry", "japonés", "pollo"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Pollo cocido", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Zanahoria y calabaza", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" }
    ],
  },
  {
    id: "teppanyaki-pollo",
    name: "Teppanyaki de pollo",
    keywords: ["teppanyaki", "pollo"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Verduras cocidas", amount: 1, unit: "taza", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Verduras cocidas", short: "verduras" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "onigiri-salmon",
    name: "Onigiri de salmón",
    keywords: ["onigiri", "salmón", "arroz"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Salmón a la plancha", amount: 60, unit: "g", kcal: 126, proteinG: 15.0, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "onigiri-atun",
    name: "Onigiri de atún",
    keywords: ["onigiri", "atún", "arroz"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 0.5, unit: "lata", kcal: 75, proteinG: 13.0, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" }
    ],
  },
  {
    id: "gyoza-pollo",
    name: "Gyoza de pollo",
    keywords: ["gyoza", "pollo"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Repollo", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Repollo", short: "repollo" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "gyoza-cerdo",
    name: "Gyoza de cerdo",
    keywords: ["gyoza", "cerdo"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 100, unit: "g", kcal: 190, proteinG: 27.0, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Repollo", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Repollo", short: "repollo" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "katsu-pollo",
    name: "Katsu de pollo",
    keywords: ["katsu", "pollo"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Pollo empanizado", amount: 120, unit: "g", kcal: 258, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Pollo empanizado", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Repollo", amount: 1, unit: "taza", kcal: 10, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Repollo", short: "repollo" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "katsu-cerdo",
    name: "Katsu de cerdo",
    keywords: ["katsu", "cerdo"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Cerdo empanizado", amount: 120, unit: "g", kcal: 228, proteinG: 32.4, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Repollo", amount: 1, unit: "taza", kcal: 10, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Repollo", short: "repollo" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "chirashi",
    name: "Chirashi",
    keywords: ["chirashi", "sushi", "salmón"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Salmón a la plancha", amount: 100, unit: "g", kcal: 210, proteinG: 25.0, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" }
    ],
  },
  {
    id: "sukiyaki",
    name: "Sukiyaki",
    keywords: ["sukiyaki", "res"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Res a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Fideos udon", amount: 0.5, unit: "taza", kcal: 100, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos udon", short: "udon" },
      { label: "Verduras cocidas", amount: 1, unit: "taza", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Verduras cocidas", short: "verduras" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "shabu-shabu",
    name: "Shabu shabu",
    keywords: ["shabu shabu", "res"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Res a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Verduras cocidas", amount: 1, unit: "taza", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Verduras cocidas", short: "verduras" },
      { label: "Fideos udon", amount: 0.5, unit: "taza", kcal: 100, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos udon", short: "udon" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "agedashi-tofu",
    name: "Agedashi tofu",
    keywords: ["tofu", "agedashi"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Tofu a la plancha", amount: 150, unit: "g", kcal: 120, proteinG: 12.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" },
      { label: "Jengibre", amount: 1, unit: "cdita", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Jengibre", short: "jengibre" }
    ],
  },
  {
    id: "ensalada-wakame",
    name: "Ensalada wakame",
    keywords: ["ensalada", "wakame", "alga"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 0.5, unit: "lata", kcal: 75, proteinG: 13.0, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Alga nori", amount: 2, unit: "pza", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Ajonjolí", amount: 1, unit: "cda", kcal: 50, proteinG: 2, group: "Grasas buenas", role: "grasa", dish: "Ajonjolí", short: "ajonjolí" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "sashimi-salmon",
    name: "Sashimi de salmón",
    keywords: ["sashimi", "salmón"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Salmón a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" },
      { label: "Jengibre", amount: 1, unit: "cdita", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Jengibre", short: "jengibre" }
    ],
  },
  {
    id: "sashimi-atun",
    name: "Sashimi de atún",
    keywords: ["sashimi", "atún"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 1, unit: "lata", kcal: 150, proteinG: 26, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" },
      { label: "Jengibre", amount: 1, unit: "cdita", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Jengibre", short: "jengibre" }
    ],
  },
  {
    id: "yakisoba",
    name: "Yakisoba",
    keywords: ["yakisoba", "fideos", "pollo"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Fideos ramen", amount: 1, unit: "taza", kcal: 200, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos ramen", short: "fideos" },
      { label: "Pollo a la plancha", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Repollo", amount: 1, unit: "taza", kcal: 10, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Repollo", short: "repollo" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "karaage",
    name: "Karaage de pollo",
    keywords: ["karaage", "pollo"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Pollo empanizado", amount: 120, unit: "g", kcal: 258, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Pollo empanizado", short: "pollo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Repollo", amount: 1, unit: "taza", kcal: 10, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Repollo", short: "repollo" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "nikujaga",
    name: "Nikujaga",
    keywords: ["nikujaga", "res"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Res guisada", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res guisada", short: "res" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Zanahoria y cebolla", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria y cebolla", short: "zanahoria" },
      { label: "Caldo de pollo", amount: 0.5, unit: "taza", kcal: 10, proteinG: 1.0, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "chawanmushi",
    name: "Chawanmushi",
    keywords: ["chawanmushi", "huevo", "pollo"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Pollo cocido", amount: 60, unit: "g", kcal: 99, proteinG: 18.6, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Champiñones", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Champiñones", short: "champiñones" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "kaisen-salad",
    name: "Ensalada kaisen",
    keywords: ["ensalada", "mariscos"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Camarones", amount: 100, unit: "g", kcal: 100, proteinG: 24.0, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Ensalada verde", amount: 2, unit: "taza", kcal: 50, proteinG: 2, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "sunomono",
    name: "Sunomono",
    keywords: ["sunomono", "pepino", "camarón"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Camarones", amount: 80, unit: "g", kcal: 80, proteinG: 19.2, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Pepino", amount: 1, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Vinagre", amount: 1, unit: "cda", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Vinagre", short: "vinagre" }
    ],
  },
  {
    id: "hiyayakko",
    name: "Hiyayakko",
    keywords: ["tofu", "hiyayakko"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Tofu a la plancha", amount: 150, unit: "g", kcal: 120, proteinG: 12.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" },
      { label: "Jengibre", amount: 1, unit: "cdita", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Jengibre", short: "jengibre" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "tamagoyaki",
    name: "Tamagoyaki",
    keywords: ["tamagoyaki", "huevo"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "temaki-salmon",
    name: "Temaki de salmón",
    keywords: ["temaki", "sushi", "salmón"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Salmón a la plancha", amount: 80, unit: "g", kcal: 168, proteinG: 20.0, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" }
    ],
  },
  {
    id: "temaki-atun",
    name: "Temaki de atún",
    keywords: ["temaki", "sushi", "atún"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 0.5, unit: "lata", kcal: 75, proteinG: 13.0, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" }
    ],
  },
  {
    id: "temaki-camaron",
    name: "Temaki de camarón",
    keywords: ["temaki", "sushi", "camarón"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Camarones", amount: 80, unit: "g", kcal: 80, proteinG: 19.2, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" }
    ],
  },
  {
    id: "temaki-vegetariano",
    name: "Temaki vegetariano",
    keywords: ["temaki", "sushi"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Queso crema", amount: 30, unit: "g", kcal: 105, proteinG: 1.8, group: "Lácteos", role: "proteina", dish: "Queso crema", short: "queso crema", maxAmount: 30 },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" }
    ],
  },
  {
    id: "hosomaki-salmon",
    name: "Hosomaki de salmón",
    keywords: ["hosomaki", "sushi", "salmón"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Salmón a la plancha", amount: 80, unit: "g", kcal: 168, proteinG: 20.0, group: "Proteínas", role: "proteina", dish: "Salmón a la plancha", short: "salmón" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "hosomaki-atun",
    name: "Hosomaki de atún",
    keywords: ["hosomaki", "sushi", "atún"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 0.5, unit: "lata", kcal: 75, proteinG: 13.0, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "hosomaki-pepino",
    name: "Hosomaki de pepino",
    keywords: ["hosomaki", "sushi", "pepino"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Pepino", amount: 0.5, unit: "taza", kcal: 8, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Pepino", short: "pepino" }
    ],
  },
  {
    id: "tonkatsu",
    name: "Tonkatsu",
    keywords: ["tonkatsu", "cerdo"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Cerdo empanizado", amount: 120, unit: "g", kcal: 228, proteinG: 32.4, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Repollo", amount: 1, unit: "taza", kcal: 10, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Repollo", short: "repollo" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "ebi-fry",
    name: "Ebi fry",
    keywords: ["ebi", "camarón"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Camarón empanizado", amount: 120, unit: "g", kcal: 120, proteinG: 28.8, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Repollo", amount: 1, unit: "taza", kcal: 10, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Repollo", short: "repollo" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "korokke",
    name: "Korokke",
    keywords: ["korokke", "papa", "res"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Res molida magra", amount: 80, unit: "g", kcal: 168, proteinG: 23.2, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Repollo", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Repollo", short: "repollo" }
    ],
  },
  {
    id: "korokke-pollo",
    name: "Korokke de pollo",
    keywords: ["korokke", "papa", "pollo"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Pollo deshebrado", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo deshebrado", short: "pollo" },
      { label: "Papa cocida", amount: 1, unit: "pza", kcal: 150, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Repollo", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Repollo", short: "repollo" }
    ],
  },
  {
    id: "chicken-nanban",
    name: "Chicken nanban",
    keywords: ["pollo", "nanban"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Pollo empanizado", amount: 120, unit: "g", kcal: 258, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Pollo empanizado", short: "pollo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Repollo", amount: 1, unit: "taza", kcal: 10, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Repollo", short: "repollo" }
    ],
  },
  {
    id: "nimono-pollo",
    name: "Nimono de pollo",
    keywords: ["nimono", "pollo"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Pollo cocido", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Zanahoria y calabaza", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Caldo de pollo", amount: 0.5, unit: "taza", kcal: 10, proteinG: 1.0, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "nimono-pescado",
    name: "Nimono de pescado",
    keywords: ["nimono", "pescado"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Zanahoria y calabaza", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "ramen-tofu",
    name: "Ramen de tofu",
    keywords: ["ramen", "tofu"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Fideos ramen", amount: 1, unit: "taza", kcal: 200, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos ramen", short: "fideos" },
      { label: "Tofu a la plancha", amount: 150, unit: "g", kcal: 120, proteinG: 12.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Bok choy", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "verdura", dish: "Bok choy", short: "bok choy" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "ramen-cerdo",
    name: "Ramen de cerdo",
    keywords: ["ramen", "cerdo"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Fideos ramen", amount: 1, unit: "taza", kcal: 200, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos ramen", short: "fideos" },
      { label: "Cerdo a la plancha", amount: 100, unit: "g", kcal: 190, proteinG: 27.0, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Bok choy", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "verdura", dish: "Bok choy", short: "bok choy" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "don-camaron",
    name: "Don de camarón",
    keywords: ["donburi", "camarón", "arroz"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Camarones", amount: 100, unit: "g", kcal: 100, proteinG: 24.0, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 }
    ],
  },
  {
    id: "don-tofu",
    name: "Don de tofu",
    keywords: ["donburi", "tofu", "arroz"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Tofu a la plancha", amount: 150, unit: "g", kcal: 120, proteinG: 12.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 }
    ],
  },
  {
    id: "udon-tempura",
    name: "Udon con tempura",
    keywords: ["udon", "tempura", "camarón"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Fideos udon", amount: 1, unit: "taza", kcal: 200, proteinG: 6, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos udon", short: "udon" },
      { label: "Camarones", amount: 80, unit: "g", kcal: 80, proteinG: 19.2, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Bok choy", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "verdura", dish: "Bok choy", short: "bok choy" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "soba-caliente",
    name: "Soba caliente",
    keywords: ["soba", "fideos"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Fideos soba", amount: 1, unit: "taza", kcal: 110, proteinG: 5, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos soba", short: "soba" },
      { label: "Pollo cocido", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "miso-nasu",
    name: "Miso nasu",
    keywords: ["berenjena", "miso"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Berenjena", amount: 1, unit: "taza", kcal: 20, proteinG: 1, group: "Verduras", role: "verdura", dish: "Berenjena", short: "berenjena" },
      { label: "Tofu a la plancha", amount: 100, unit: "g", kcal: 80, proteinG: 8.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Cebollín", amount: 0.5, unit: "taza", kcal: 2, proteinG: 0.0, group: "Verduras", role: "verdura", dish: "Cebollín", short: "cebollín" }
    ],
  },
  {
    id: "kabocha",
    name: "Kabocha con pollo",
    keywords: ["calabaza", "pollo"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Pollo cocido", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Calabacitas", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Calabacitas", short: "calabacitas" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Caldo de pollo", amount: 0.5, unit: "taza", kcal: 10, proteinG: 1.0, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "hijiki",
    name: "Hijiki con tofu",
    keywords: ["hijiki", "alga", "tofu"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Tofu a la plancha", amount: 100, unit: "g", kcal: 80, proteinG: 8.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Alga nori", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Alga nori", short: "nori" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "kinpira",
    name: "Kinpira de verduras",
    keywords: ["kinpira", "verduras"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Tofu a la plancha", amount: 100, unit: "g", kcal: 80, proteinG: 8.0, group: "Proteínas", role: "proteina", dish: "Tofu a la plancha", short: "tofu" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" },
      { label: "Ejotes", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Ejotes", short: "ejotes" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "ohitashi",
    name: "Ohitashi de espinaca",
    keywords: ["ohitashi", "espinaca"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Espinaca", amount: 1, unit: "taza", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Espinaca", short: "espinaca" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Salsa de soya", amount: 1, unit: "cda", kcal: 10, proteinG: 1, group: "Verduras", role: "verdura", dish: "Salsa de soya", short: "soya" }
    ],
  },
  {
    id: "miso-ramen-res",
    name: "Miso ramen de res",
    keywords: ["ramen", "miso", "res"],
    blurb: "Plato japonés casero.",
    cuisine: "jp",
    countries: ["JP"],
    ingredients: [
      { label: "Fideos ramen", amount: 1, unit: "taza", kcal: 200, proteinG: 7, group: "Carbohidratos", role: "carbohidrato", dish: "Fideos ramen", short: "fideos" },
      { label: "Res a la plancha", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Huevos", amount: 1, unit: "pza", kcal: 70, proteinG: 6, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Bok choy", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "verdura", dish: "Bok choy", short: "bok choy" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  }
];
