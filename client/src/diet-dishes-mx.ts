// Platillos de cocina Mexicana, generados por scripts/gen-dishes.py.
// NO editar a mano: se regeneran con: python3 scripts/gen-dishes.py
import type { DishRecipe } from "./diet";

export const DISHES_MX: DishRecipe[] = [
  {
    id: "tacos-res",
    name: "Tacos de res",
    keywords: ["tacos", "tacos de res", "taco"],
    blurb: "Tacos de res en tortillas, con cebolla, cilantro y salsa.",
    video: "/cocina/tacos-res.mp4",
    videoCredit: "Pexels (licencia libre)",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Res a la plancha", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Cebolla y cilantro", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla y cilantro", short: "cebolla" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "tacos-cerdo",
    name: "Tacos de cerdo",
    keywords: ["tacos", "tacos de cerdo", "taco"],
    blurb: "Tacos de cerdo en tortillas, con cebolla, cilantro y salsa.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 100, unit: "g", kcal: 190, proteinG: 27.0, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Cebolla y cilantro", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla y cilantro", short: "cebolla" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "tacos-camaron",
    name: "Tacos de camarón",
    keywords: ["tacos", "tacos de camarón", "taco"],
    blurb: "Tacos de camarón en tortillas, con cebolla, cilantro y salsa.",
    video: "/cocina/tacos-camaron.mp4",
    videoCredit: "Pexels (licencia libre)",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Camarones", amount: 100, unit: "g", kcal: 100, proteinG: 24.0, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Cebolla y cilantro", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla y cilantro", short: "cebolla" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "tacos-champinones",
    name: "Tacos de champiñones",
    keywords: ["tacos", "tacos de champiñones", "taco"],
    blurb: "Tacos de champiñones en tortillas, con cebolla, cilantro y salsa.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Champiñones", amount: 1, unit: "taza", kcal: 10, proteinG: 1, group: "Verduras", role: "proteina", dish: "Champiñones", short: "champiñones" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Cebolla y cilantro", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla y cilantro", short: "cebolla" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "tacos-nopales",
    name: "Tacos de nopales",
    keywords: ["tacos", "tacos de nopales", "taco"],
    blurb: "Tacos de nopales en tortillas, con cebolla, cilantro y salsa.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Nopales", amount: 1, unit: "taza", kcal: 35, proteinG: 2, group: "Verduras", role: "proteina", dish: "Nopales", short: "nopales" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Cebolla y cilantro", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla y cilantro", short: "cebolla" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "tacos-chorizo",
    name: "Tacos de chorizo",
    keywords: ["tacos", "tacos de chorizo", "taco"],
    blurb: "Tacos de chorizo en tortillas, con cebolla, cilantro y salsa.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Chorizo", amount: 60, unit: "g", kcal: 180, proteinG: 12.0, group: "Proteínas", role: "proteina", dish: "Chorizo", short: "chorizo", maxAmount: 60 },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Cebolla y cilantro", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla y cilantro", short: "cebolla" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "tacos-birria",
    name: "Tacos de birria",
    keywords: ["tacos", "tacos de birria", "taco"],
    blurb: "Tacos de birria en tortillas, con cebolla, cilantro y salsa.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Res guisada", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res guisada", short: "res" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Cebolla y cilantro", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla y cilantro", short: "cebolla" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "tacos-cochinita",
    name: "Tacos de cochinita pibil",
    keywords: ["tacos", "tacos de cochinita pibil", "taco"],
    blurb: "Tacos de cochinita pibil en tortillas, con cebolla, cilantro y salsa.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Cerdo guisado", amount: 100, unit: "g", kcal: 200, proteinG: 26.0, group: "Proteínas", role: "proteina", dish: "Cerdo guisado", short: "cerdo" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Cebolla y cilantro", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla y cilantro", short: "cebolla" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "tacos-pastor",
    name: "Tacos al pastor",
    keywords: ["tacos", "tacos al pastor", "taco"],
    blurb: "Tacos al pastor en tortillas, con cebolla, cilantro y salsa.",
    video: "/cocina/tacos-pastor.mp4",
    videoCredit: "Pexels (licencia libre)",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 100, unit: "g", kcal: 190, proteinG: 27.0, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Cebolla y cilantro", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla y cilantro", short: "cebolla" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "tacos-suadero",
    name: "Tacos de suadero",
    keywords: ["tacos", "tacos de suadero", "taco"],
    blurb: "Tacos de suadero en tortillas, con cebolla, cilantro y salsa.",
    video: "/cocina/tacos-suadero.mp4",
    videoCredit: "Pexels (licencia libre)",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Res a la plancha", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Cebolla y cilantro", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla y cilantro", short: "cebolla" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "tacos-canasta",
    name: "Tacos de canasta",
    keywords: ["tacos", "tacos de canasta", "canasta"],
    blurb: "Tortillas suaves rellenas de frijoles con papa, con salsa.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Frijoles de la olla", amount: 0.5, unit: "taza", kcal: 110, proteinG: 7.0, group: "Proteínas", role: "proteina", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" }
    ],
  },
  {
    id: "quesadillas-pollo",
    name: "Quesadillas de pollo",
    keywords: ["quesadillas", "quesadillas de pollo", "quesadilla"],
    blurb: "Tortillas con pollo, queso Oaxaca y rajas.",
    video: "/cocina/quesadillas-pollo.mp4",
    videoCredit: "Pexels (licencia libre)",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Pollo deshebrado", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo deshebrado", short: "pollo" },
      { label: "Queso Oaxaca", amount: 30, unit: "g", kcal: 90, proteinG: 6.9, group: "Lácteos", role: "extra", dish: "Queso Oaxaca", short: "queso Oaxaca", maxAmount: 80 },
      { label: "Rajas de chile poblano", amount: 0.25, unit: "taza", kcal: 4, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Rajas de chile poblano", short: "rajas" }
    ],
  },
  {
    id: "quesadillas-flor",
    name: "Quesadillas de flor de calabaza",
    keywords: ["quesadillas", "quesadillas de flor de calabaza", "quesadilla"],
    blurb: "Tortillas con flor de calabaza, queso Oaxaca y rajas.",
    video: "/cocina/quesadillas-flor.mp4",
    videoCredit: "Pexels (licencia libre)",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Calabacitas", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "proteina", dish: "Calabacitas", short: "calabacitas" },
      { label: "Queso Oaxaca", amount: 30, unit: "g", kcal: 90, proteinG: 6.9, group: "Lácteos", role: "extra", dish: "Queso Oaxaca", short: "queso Oaxaca", maxAmount: 80 },
      { label: "Rajas de chile poblano", amount: 0.25, unit: "taza", kcal: 4, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Rajas de chile poblano", short: "rajas" }
    ],
  },
  {
    id: "quesadillas-huitlacoche",
    name: "Quesadillas de huitlacoche",
    keywords: ["quesadillas", "quesadillas de huitlacoche", "quesadilla"],
    blurb: "Tortillas con huitlacoche, queso Oaxaca y rajas.",
    video: "/cocina/quesadillas-huitlacoche.mp4",
    videoCredit: "Pexels (licencia libre)",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Champiñones", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.5, group: "Verduras", role: "proteina", dish: "Champiñones", short: "champiñones" },
      { label: "Queso Oaxaca", amount: 30, unit: "g", kcal: 90, proteinG: 6.9, group: "Lácteos", role: "extra", dish: "Queso Oaxaca", short: "queso Oaxaca", maxAmount: 80 },
      { label: "Rajas de chile poblano", amount: 0.25, unit: "taza", kcal: 4, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Rajas de chile poblano", short: "rajas" }
    ],
  },
  {
    id: "quesadillas-queso",
    name: "Quesadillas de queso",
    keywords: ["quesadillas", "quesadillas de queso", "quesadilla"],
    blurb: "Tortillas con queso, queso Oaxaca y rajas.",
    video: "/cocina/quesadillas-queso.mp4",
    videoCredit: "Pexels (licencia libre)",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Queso Oaxaca", amount: 60, unit: "g", kcal: 180, proteinG: 13.8, group: "Lácteos", role: "proteina", dish: "Queso Oaxaca", short: "queso Oaxaca", maxAmount: 80 },
      { label: "Rajas de chile poblano", amount: 0.25, unit: "taza", kcal: 4, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Rajas de chile poblano", short: "rajas" }
    ],
  },
  {
    id: "quesadillas-tinga",
    name: "Quesadillas de tinga",
    keywords: ["quesadillas", "quesadillas de tinga", "quesadilla"],
    blurb: "Tortillas con tinga, queso Oaxaca y rajas.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Pollo deshebrado", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo deshebrado", short: "pollo" },
      { label: "Queso Oaxaca", amount: 30, unit: "g", kcal: 90, proteinG: 6.9, group: "Lácteos", role: "extra", dish: "Queso Oaxaca", short: "queso Oaxaca", maxAmount: 80 },
      { label: "Rajas de chile poblano", amount: 0.25, unit: "taza", kcal: 4, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Rajas de chile poblano", short: "rajas" }
    ],
  },
  {
    id: "quesadillas-picadillo",
    name: "Quesadillas de picadillo",
    keywords: ["quesadillas", "quesadillas de picadillo", "quesadilla"],
    blurb: "Tortillas con picadillo, queso Oaxaca y rajas.",
    video: "/cocina/quesadillas-picadillo.mp4",
    videoCredit: "Pexels (licencia libre)",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Res molida magra", amount: 80, unit: "g", kcal: 168, proteinG: 23.2, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Queso Oaxaca", amount: 30, unit: "g", kcal: 90, proteinG: 6.9, group: "Lácteos", role: "extra", dish: "Queso Oaxaca", short: "queso Oaxaca", maxAmount: 80 },
      { label: "Rajas de chile poblano", amount: 0.25, unit: "taza", kcal: 4, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Rajas de chile poblano", short: "rajas" }
    ],
  },
  {
    id: "quesadillas-rajas",
    name: "Quesadillas de rajas con crema",
    keywords: ["quesadillas", "quesadillas de rajas con crema", "quesadilla"],
    blurb: "Tortillas con rajas con crema, queso Oaxaca y rajas.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Queso Oaxaca", amount: 40, unit: "g", kcal: 120, proteinG: 9.2, group: "Lácteos", role: "proteina", dish: "Queso Oaxaca", short: "queso Oaxaca", maxAmount: 80 },
      { label: "Queso Oaxaca", amount: 30, unit: "g", kcal: 90, proteinG: 6.9, group: "Lácteos", role: "extra", dish: "Queso Oaxaca", short: "queso Oaxaca", maxAmount: 80 },
      { label: "Rajas de chile poblano", amount: 0.25, unit: "taza", kcal: 4, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Rajas de chile poblano", short: "rajas" }
    ],
  },
  {
    id: "enchiladas-rojas",
    name: "Enchiladas rojas",
    keywords: ["enchiladas", "enchiladas rojas", "enchilada"],
    blurb: "Tortillas bañadas en salsa, rellenas de pollo.",
    video: "/cocina/enchiladas-rojas.mp4",
    videoCredit: "Pexels (licencia libre)",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Pollo deshebrado", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo deshebrado", short: "pollo" },
      { label: "Tortillas de maíz", amount: 3, unit: "pza", kcal: 180, proteinG: 4.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" },
      { label: "Queso fresco", amount: 30, unit: "g", kcal: 81, proteinG: 6.0, group: "Lácteos", role: "extra", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Crema", amount: 1, unit: "cda", kcal: 50, proteinG: 0.5, group: "Lácteos", role: "extra", dish: "Crema", short: "crema" }
    ],
  },
  {
    id: "enchiladas-suizas",
    name: "Enchiladas suizas",
    keywords: ["enchiladas", "enchiladas suizas", "enchilada"],
    blurb: "Tortillas bañadas en salsa, rellenas de pollo.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Pollo deshebrado", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo deshebrado", short: "pollo" },
      { label: "Tortillas de maíz", amount: 3, unit: "pza", kcal: 180, proteinG: 4.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Salsa verde", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Salsa verde", short: "salsa verde" },
      { label: "Queso fresco", amount: 30, unit: "g", kcal: 81, proteinG: 6.0, group: "Lácteos", role: "extra", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Crema", amount: 1, unit: "cda", kcal: 50, proteinG: 0.5, group: "Lácteos", role: "extra", dish: "Crema", short: "crema" }
    ],
  },
  {
    id: "enchiladas-queso",
    name: "Enchiladas de queso",
    keywords: ["enchiladas", "enchiladas de queso", "enchilada"],
    blurb: "Tortillas bañadas en salsa, rellenas de queso.",
    video: "/cocina/enchiladas-queso.mp4",
    videoCredit: "Pexels (licencia libre)",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Queso fresco", amount: 60, unit: "g", kcal: 162, proteinG: 12.0, group: "Lácteos", role: "proteina", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Tortillas de maíz", amount: 3, unit: "pza", kcal: 180, proteinG: 4.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" },
      { label: "Queso fresco", amount: 30, unit: "g", kcal: 81, proteinG: 6.0, group: "Lácteos", role: "extra", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Crema", amount: 1, unit: "cda", kcal: 50, proteinG: 0.5, group: "Lácteos", role: "extra", dish: "Crema", short: "crema" }
    ],
  },
  {
    id: "enchiladas-res",
    name: "Enchiladas de res",
    keywords: ["enchiladas", "enchiladas de res", "enchilada"],
    blurb: "Tortillas bañadas en salsa, rellenas de res.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Res guisada", amount: 80, unit: "g", kcal: 168, proteinG: 23.2, group: "Proteínas", role: "proteina", dish: "Res guisada", short: "res" },
      { label: "Tortillas de maíz", amount: 3, unit: "pza", kcal: 180, proteinG: 4.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Salsa verde", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Salsa verde", short: "salsa verde" },
      { label: "Queso fresco", amount: 30, unit: "g", kcal: 81, proteinG: 6.0, group: "Lácteos", role: "extra", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Crema", amount: 1, unit: "cda", kcal: 50, proteinG: 0.5, group: "Lácteos", role: "extra", dish: "Crema", short: "crema" }
    ],
  },
  {
    id: "enchiladas-frijoles",
    name: "Enchiladas de frijoles",
    keywords: ["enchiladas", "enchiladas de frijoles", "enchilada"],
    blurb: "Tortillas bañadas en salsa, rellenas de frijoles.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Frijoles de la olla", amount: 0.5, unit: "taza", kcal: 110, proteinG: 7.0, group: "Proteínas", role: "proteina", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Tortillas de maíz", amount: 3, unit: "pza", kcal: 180, proteinG: 4.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" },
      { label: "Queso fresco", amount: 30, unit: "g", kcal: 81, proteinG: 6.0, group: "Lácteos", role: "extra", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Crema", amount: 1, unit: "cda", kcal: 50, proteinG: 0.5, group: "Lácteos", role: "extra", dish: "Crema", short: "crema" }
    ],
  },
  {
    id: "enchiladas-potosinas",
    name: "Enchiladas potosinas",
    keywords: ["enchiladas", "enchiladas potosinas", "enchilada"],
    blurb: "Tortillas bañadas en salsa, rellenas de pollo.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Queso fresco", amount: 40, unit: "g", kcal: 108, proteinG: 8.0, group: "Lácteos", role: "proteina", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Tortillas de maíz", amount: 3, unit: "pza", kcal: 180, proteinG: 4.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" },
      { label: "Queso fresco", amount: 30, unit: "g", kcal: 81, proteinG: 6.0, group: "Lácteos", role: "extra", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Crema", amount: 1, unit: "cda", kcal: 50, proteinG: 0.5, group: "Lácteos", role: "extra", dish: "Crema", short: "crema" }
    ],
  },
  {
    id: "chilaquiles-rojos",
    name: "Chilaquiles rojos con pollo",
    keywords: ["chilaquiles", "chilaquiles rojos con pollo", "chilaquiles"],
    blurb: "Totopos en salsa con queso y crema.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Totopos horneados", amount: 1, unit: "taza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Totopos horneados", short: "totopos" },
      { label: "Pollo deshebrado", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo deshebrado", short: "pollo" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" },
      { label: "Queso fresco", amount: 20, unit: "g", kcal: 54, proteinG: 4.0, group: "Lácteos", role: "extra", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Crema", amount: 1, unit: "cda", kcal: 50, proteinG: 0.5, group: "Lácteos", role: "extra", dish: "Crema", short: "crema" }
    ],
  },
  {
    id: "chilaquiles-huevo",
    name: "Chilaquiles verdes con huevo",
    keywords: ["chilaquiles", "chilaquiles verdes con huevo", "chilaquiles"],
    blurb: "Totopos en salsa con queso y crema.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Totopos horneados", amount: 1, unit: "taza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Totopos horneados", short: "totopos" },
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Salsa verde", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Salsa verde", short: "salsa verde" },
      { label: "Queso fresco", amount: 20, unit: "g", kcal: 54, proteinG: 4.0, group: "Lácteos", role: "extra", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Crema", amount: 1, unit: "cda", kcal: 50, proteinG: 0.5, group: "Lácteos", role: "extra", dish: "Crema", short: "crema" }
    ],
  },
  {
    id: "chilaquiles-cecina",
    name: "Chilaquiles con cecina",
    keywords: ["chilaquiles", "chilaquiles con cecina", "chilaquiles"],
    blurb: "Totopos en salsa con queso y crema.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Totopos horneados", amount: 1, unit: "taza", kcal: 150, proteinG: 3, group: "Carbohidratos", role: "carbohidrato", dish: "Totopos horneados", short: "totopos" },
      { label: "Res a la plancha", amount: 80, unit: "g", kcal: 168, proteinG: 23.2, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Salsa verde", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Salsa verde", short: "salsa verde" },
      { label: "Queso fresco", amount: 20, unit: "g", kcal: 54, proteinG: 4.0, group: "Lácteos", role: "extra", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Crema", amount: 1, unit: "cda", kcal: 50, proteinG: 0.5, group: "Lácteos", role: "extra", dish: "Crema", short: "crema" }
    ],
  },
  {
    id: "tamal-pollo",
    name: "Tamal de pollo",
    keywords: ["tamales", "tamal", "tamal de pollo"],
    blurb: "Masa de maíz rellena, cocida en hoja, con salsa.",
    video: "/cocina/tamal-pollo.mp4",
    videoCredit: "Pexels (licencia libre)",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Pollo deshebrado", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo deshebrado", short: "pollo" },
      { label: "Masa de tamal", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" }
    ],
  },
  {
    id: "tamal-res",
    name: "Tamal de res",
    keywords: ["tamales", "tamal", "tamal de res"],
    blurb: "Masa de maíz rellena, cocida en hoja, con salsa.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Res guisada", amount: 80, unit: "g", kcal: 168, proteinG: 23.2, group: "Proteínas", role: "proteina", dish: "Res guisada", short: "res" },
      { label: "Masa de tamal", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" }
    ],
  },
  {
    id: "tamal-cerdo",
    name: "Tamal de cerdo",
    keywords: ["tamales", "tamal", "tamal de cerdo"],
    blurb: "Masa de maíz rellena, cocida en hoja, con salsa.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Cerdo guisado", amount: 80, unit: "g", kcal: 160, proteinG: 20.8, group: "Proteínas", role: "proteina", dish: "Cerdo guisado", short: "cerdo" },
      { label: "Masa de tamal", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" }
    ],
  },
  {
    id: "tamal-queso",
    name: "Tamal de queso",
    keywords: ["tamales", "tamal", "tamal de queso"],
    blurb: "Masa de maíz rellena, cocida en hoja, con salsa.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Queso fresco", amount: 60, unit: "g", kcal: 162, proteinG: 12.0, group: "Lácteos", role: "proteina", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Masa de tamal", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" }
    ],
  },
  {
    id: "tamal-rajas",
    name: "Tamal de rajas con queso",
    keywords: ["tamales", "tamal", "tamal de rajas con queso"],
    blurb: "Masa de maíz rellena, cocida en hoja, con salsa.",
    video: "/cocina/tamal-rajas.mp4",
    videoCredit: "Pexels (licencia libre)",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Queso Oaxaca", amount: 40, unit: "g", kcal: 120, proteinG: 9.2, group: "Lácteos", role: "proteina", dish: "Queso Oaxaca", short: "queso Oaxaca", maxAmount: 80 },
      { label: "Masa de tamal", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" }
    ],
  },
  {
    id: "tamal-elote",
    name: "Tamal de elote",
    keywords: ["tamales", "tamal", "tamal de elote"],
    blurb: "Masa de maíz rellena, cocida en hoja, con salsa.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Queso fresco", amount: 30, unit: "g", kcal: 81, proteinG: 6.0, group: "Lácteos", role: "proteina", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Masa de tamal", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" }
    ],
  },
  {
    id: "sopes-pollo",
    name: "Sopes de pollo",
    keywords: ["sopes", "sope", "sopes de pollo"],
    blurb: "Tortilla gruesa con frijoles, proteína, lechuga y queso.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Pollo deshebrado", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo deshebrado", short: "pollo" },
      { label: "Frijoles de la olla", amount: 0.25, unit: "taza", kcal: 55, proteinG: 3.5, group: "Proteínas", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Masa de sope", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Queso fresco", amount: 20, unit: "g", kcal: 54, proteinG: 4.0, group: "Lácteos", role: "extra", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Crema", amount: 1, unit: "cda", kcal: 50, proteinG: 0.5, group: "Lácteos", role: "extra", dish: "Crema", short: "crema" }
    ],
  },
  {
    id: "sopes-res",
    name: "Sopes de res",
    keywords: ["sopes", "sope", "sopes de res"],
    blurb: "Tortilla gruesa con frijoles, proteína, lechuga y queso.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Res guisada", amount: 80, unit: "g", kcal: 168, proteinG: 23.2, group: "Proteínas", role: "proteina", dish: "Res guisada", short: "res" },
      { label: "Frijoles de la olla", amount: 0.25, unit: "taza", kcal: 55, proteinG: 3.5, group: "Proteínas", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Masa de sope", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Queso fresco", amount: 20, unit: "g", kcal: 54, proteinG: 4.0, group: "Lácteos", role: "extra", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Crema", amount: 1, unit: "cda", kcal: 50, proteinG: 0.5, group: "Lácteos", role: "extra", dish: "Crema", short: "crema" }
    ],
  },
  {
    id: "sopes-queso",
    name: "Sopes de queso",
    keywords: ["sopes", "sope", "sopes de queso"],
    blurb: "Tortilla gruesa con frijoles, proteína, lechuga y queso.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Queso fresco", amount: 60, unit: "g", kcal: 162, proteinG: 12.0, group: "Lácteos", role: "proteina", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Frijoles de la olla", amount: 0.25, unit: "taza", kcal: 55, proteinG: 3.5, group: "Proteínas", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Masa de sope", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Queso fresco", amount: 20, unit: "g", kcal: 54, proteinG: 4.0, group: "Lácteos", role: "extra", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Crema", amount: 1, unit: "cda", kcal: 50, proteinG: 0.5, group: "Lácteos", role: "extra", dish: "Crema", short: "crema" }
    ],
  },
  {
    id: "sopes-champinones",
    name: "Sopes de champiñones",
    keywords: ["sopes", "sope", "sopes de champiñones"],
    blurb: "Tortilla gruesa con frijoles, proteína, lechuga y queso.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Champiñones", amount: 1, unit: "taza", kcal: 10, proteinG: 1, group: "Verduras", role: "proteina", dish: "Champiñones", short: "champiñones" },
      { label: "Frijoles de la olla", amount: 0.25, unit: "taza", kcal: 55, proteinG: 3.5, group: "Proteínas", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Masa de sope", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Queso fresco", amount: 20, unit: "g", kcal: 54, proteinG: 4.0, group: "Lácteos", role: "extra", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Crema", amount: 1, unit: "cda", kcal: 50, proteinG: 0.5, group: "Lácteos", role: "extra", dish: "Crema", short: "crema" }
    ],
  },
  {
    id: "sopes-frijoles",
    name: "Sopes de frijoles",
    keywords: ["sopes", "sope", "sopes de frijoles"],
    blurb: "Tortilla gruesa con frijoles, proteína, lechuga y queso.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Frijoles de la olla", amount: 0.5, unit: "taza", kcal: 110, proteinG: 7.0, group: "Proteínas", role: "proteina", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Frijoles de la olla", amount: 0.25, unit: "taza", kcal: 55, proteinG: 3.5, group: "Proteínas", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Masa de sope", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Queso fresco", amount: 20, unit: "g", kcal: 54, proteinG: 4.0, group: "Lácteos", role: "extra", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Crema", amount: 1, unit: "cda", kcal: 50, proteinG: 0.5, group: "Lácteos", role: "extra", dish: "Crema", short: "crema" }
    ],
  },
  {
    id: "gorditas-chicharron",
    name: "Gorditas de chicharrón",
    keywords: ["gorditas", "gordita", "gorditas de chicharrón"],
    blurb: "Masa de maíz rellena, con lechuga y salsa.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Cerdo guisado", amount: 60, unit: "g", kcal: 120, proteinG: 15.6, group: "Proteínas", role: "proteina", dish: "Cerdo guisado", short: "cerdo" },
      { label: "Masa de gordita", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" }
    ],
  },
  {
    id: "gorditas-queso",
    name: "Gorditas de queso",
    keywords: ["gorditas", "gordita", "gorditas de queso"],
    blurb: "Masa de maíz rellena, con lechuga y salsa.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Queso fresco", amount: 60, unit: "g", kcal: 162, proteinG: 12.0, group: "Lácteos", role: "proteina", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Masa de gordita", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" }
    ],
  },
  {
    id: "gorditas-picadillo",
    name: "Gorditas de picadillo",
    keywords: ["gorditas", "gordita", "gorditas de picadillo"],
    blurb: "Masa de maíz rellena, con lechuga y salsa.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Res molida magra", amount: 80, unit: "g", kcal: 168, proteinG: 23.2, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Masa de gordita", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" }
    ],
  },
  {
    id: "gorditas-frijoles",
    name: "Gorditas de frijoles",
    keywords: ["gorditas", "gordita", "gorditas de frijoles"],
    blurb: "Masa de maíz rellena, con lechuga y salsa.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Frijoles de la olla", amount: 0.5, unit: "taza", kcal: 110, proteinG: 7.0, group: "Proteínas", role: "proteina", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Masa de gordita", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" }
    ],
  },
  {
    id: "tostadas-pollo",
    name: "Tostadas de pollo",
    keywords: ["tostadas", "tostada", "tostadas de pollo"],
    blurb: "Tostada crujiente con frijoles, proteína y ensalada.",
    video: "/cocina/tostadas-pollo.mp4",
    videoCredit: "Pexels (licencia libre)",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Pollo deshebrado", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo deshebrado", short: "pollo" },
      { label: "Tostadas horneadas", amount: 2, unit: "pza", kcal: 140, proteinG: 2, group: "Carbohidratos", role: "carbohidrato", dish: "Tostadas horneadas", short: "tostadas" },
      { label: "Frijoles de la olla", amount: 0.25, unit: "taza", kcal: 55, proteinG: 3.5, group: "Proteínas", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Lechuga y jitomate", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" }
    ],
  },
  {
    id: "tostadas-atun",
    name: "Tostadas de atún",
    keywords: ["tostadas", "tostada", "tostadas de atún"],
    blurb: "Tostada crujiente con frijoles, proteína y ensalada.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 1, unit: "lata", kcal: 150, proteinG: 26, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Tostadas horneadas", amount: 2, unit: "pza", kcal: 140, proteinG: 2, group: "Carbohidratos", role: "carbohidrato", dish: "Tostadas horneadas", short: "tostadas" },
      { label: "Frijoles de la olla", amount: 0.25, unit: "taza", kcal: 55, proteinG: 3.5, group: "Proteínas", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Lechuga y jitomate", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" }
    ],
  },
  {
    id: "tostadas-ceviche",
    name: "Tostadas de ceviche",
    keywords: ["tostadas", "tostada", "tostadas de ceviche"],
    blurb: "Tostada crujiente con frijoles, proteína y ensalada.",
    video: "/cocina/tostadas-ceviche.mp4",
    videoCredit: "Pexels (licencia libre)",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 100, unit: "g", kcal: 130, proteinG: 26.0, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Tostadas horneadas", amount: 2, unit: "pza", kcal: 140, proteinG: 2, group: "Carbohidratos", role: "carbohidrato", dish: "Tostadas horneadas", short: "tostadas" },
      { label: "Frijoles de la olla", amount: 0.25, unit: "taza", kcal: 55, proteinG: 3.5, group: "Proteínas", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Lechuga y jitomate", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" }
    ],
  },
  {
    id: "tostadas-pata",
    name: "Tostadas de pata",
    keywords: ["tostadas", "tostada", "tostadas de pata"],
    blurb: "Tostada crujiente con frijoles, proteína y ensalada.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Cerdo guisado", amount: 60, unit: "g", kcal: 120, proteinG: 15.6, group: "Proteínas", role: "proteina", dish: "Cerdo guisado", short: "cerdo" },
      { label: "Tostadas horneadas", amount: 2, unit: "pza", kcal: 140, proteinG: 2, group: "Carbohidratos", role: "carbohidrato", dish: "Tostadas horneadas", short: "tostadas" },
      { label: "Frijoles de la olla", amount: 0.25, unit: "taza", kcal: 55, proteinG: 3.5, group: "Proteínas", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Lechuga y jitomate", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" }
    ],
  },
  {
    id: "tostadas-frijoles",
    name: "Tostadas de frijoles",
    keywords: ["tostadas", "tostada", "tostadas de frijoles"],
    blurb: "Tostada crujiente con frijoles, proteína y ensalada.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Frijoles de la olla", amount: 0.5, unit: "taza", kcal: 110, proteinG: 7.0, group: "Proteínas", role: "proteina", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Tostadas horneadas", amount: 2, unit: "pza", kcal: 140, proteinG: 2, group: "Carbohidratos", role: "carbohidrato", dish: "Tostadas horneadas", short: "tostadas" },
      { label: "Frijoles de la olla", amount: 0.25, unit: "taza", kcal: 55, proteinG: 3.5, group: "Proteínas", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Lechuga y jitomate", amount: 1, unit: "taza", kcal: 30, proteinG: 2, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" }
    ],
  },
  {
    id: "caldo-res",
    name: "Caldo de res",
    keywords: ["caldo", "sopa", "caldo de res", "res"],
    blurb: "Caldo caliente con verduras y su acompañamiento.",
    video: "/cocina/caldo-res.mp4",
    videoCredit: "Pexels (licencia libre)",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Res guisada", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res guisada", short: "res" },
      { label: "Arroz cocido", amount: 0.25, unit: "taza", kcal: 50, proteinG: 1.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Zanahoria y calabaza", amount: 1, unit: "taza", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "caldo-pescado",
    name: "Caldo de pescado",
    keywords: ["caldo", "sopa", "caldo de pescado", "res"],
    blurb: "Caldo caliente con verduras y su acompañamiento.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Arroz cocido", amount: 0.25, unit: "taza", kcal: 50, proteinG: 1.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Zanahoria y calabaza", amount: 1, unit: "taza", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "caldo-mariscos",
    name: "Caldo de mariscos",
    keywords: ["caldo", "sopa", "caldo de mariscos", "res"],
    blurb: "Caldo caliente con verduras y su acompañamiento.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Camarones", amount: 100, unit: "g", kcal: 100, proteinG: 24.0, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Arroz cocido", amount: 0.25, unit: "taza", kcal: 50, proteinG: 1.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Zanahoria y calabaza", amount: 1, unit: "taza", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "sopa-fideo",
    name: "Sopa de fideo",
    keywords: ["caldo", "sopa", "sopa de fideo", "res"],
    blurb: "Caldo caliente con verduras y su acompañamiento.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Pollo cocido", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Pasta cocida", amount: 0.5, unit: "taza", kcal: 100, proteinG: 3.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pasta cocida", short: "pasta" },
      { label: "Zanahoria y calabaza", amount: 1, unit: "taza", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "sopa-verduras",
    name: "Sopa de verduras",
    keywords: ["caldo", "sopa", "sopa de verduras", "res"],
    blurb: "Caldo caliente con verduras y su acompañamiento.",
    video: "/cocina/sopa-verduras.mp4",
    videoCredit: "Pexels (licencia libre)",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Pollo cocido", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Pasta cocida", amount: 0.25, unit: "taza", kcal: 50, proteinG: 1.8, group: "Carbohidratos", role: "carbohidrato", dish: "Pasta cocida", short: "pasta" },
      { label: "Zanahoria y calabaza", amount: 1, unit: "taza", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "menudo",
    name: "Menudo",
    keywords: ["caldo", "sopa", "menudo", "res"],
    blurb: "Caldo caliente con verduras y su acompañamiento.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Res guisada", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res guisada", short: "res" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Zanahoria y calabaza", amount: 1, unit: "taza", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "birria-caldo",
    name: "Birria de res",
    keywords: ["caldo", "sopa", "birria de res", "res"],
    blurb: "Caldo caliente con verduras y su acompañamiento.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Res guisada", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res guisada", short: "res" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Zanahoria y calabaza", amount: 1, unit: "taza", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "sopa-lima",
    name: "Sopa de lima",
    keywords: ["caldo", "sopa", "sopa de lima", "res"],
    blurb: "Caldo caliente con verduras y su acompañamiento.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Pollo deshebrado", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo deshebrado", short: "pollo" },
      { label: "Tortillas de maíz", amount: 1, unit: "pza", kcal: 60, proteinG: 1.5, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Zanahoria y calabaza", amount: 1, unit: "taza", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "caldo-tlalpeno",
    name: "Caldo tlalpeño",
    keywords: ["caldo", "sopa", "caldo tlalpeño", "res"],
    blurb: "Caldo caliente con verduras y su acompañamiento.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Pollo cocido", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Arroz cocido", amount: 0.25, unit: "taza", kcal: 50, proteinG: 1.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Zanahoria y calabaza", amount: 1, unit: "taza", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "sopa-fideo-pollo",
    name: "Sopa de fideo con pollo",
    keywords: ["caldo", "sopa", "sopa de fideo con pollo", "pollo"],
    blurb: "Caldo caliente con verduras y su acompañamiento.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Pollo cocido", amount: 100, unit: "g", kcal: 165, proteinG: 31.0, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Pasta cocida", amount: 0.5, unit: "taza", kcal: 100, proteinG: 3.5, group: "Carbohidratos", role: "carbohidrato", dish: "Pasta cocida", short: "pasta" },
      { label: "Zanahoria y calabaza", amount: 1, unit: "taza", kcal: 40, proteinG: 2, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Caldo de pollo", amount: 1, unit: "taza", kcal: 20, proteinG: 2, group: "Verduras", role: "extra", dish: "Caldo de pollo", short: "caldo" }
    ],
  },
  {
    id: "pollo-mole",
    name: "Pollo en mole",
    keywords: ["guisado", "pollo en mole"],
    blurb: "Guisado casero con arroz o tortillas y verduras.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Pollo cocido", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Zanahoria y calabaza", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "pollo-pipian",
    name: "Pollo en pipián",
    keywords: ["guisado", "pollo en pipián"],
    blurb: "Guisado casero con arroz o tortillas y verduras.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Pollo cocido", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Zanahoria y calabaza", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "cerdo-salsa-verde",
    name: "Cerdo en salsa verde",
    keywords: ["guisado", "cerdo en salsa verde"],
    blurb: "Guisado casero con arroz o tortillas y verduras.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Cerdo guisado", amount: 120, unit: "g", kcal: 240, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Cerdo guisado", short: "cerdo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Zanahoria y calabaza", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "res-salsa-roja",
    name: "Res en salsa roja",
    keywords: ["guisado", "res en salsa roja"],
    blurb: "Guisado casero con arroz o tortillas y verduras.",
    video: "/cocina/res-salsa-roja.mp4",
    videoCredit: "Pexels (licencia libre)",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Res guisada", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res guisada", short: "res" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Zanahoria y calabaza", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "albondigas",
    name: "Albóndigas en caldillo",
    keywords: ["guisado", "albóndigas en caldillo"],
    blurb: "Guisado casero con arroz o tortillas y verduras.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Res molida magra", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Zanahoria y calabaza", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "chiles-rellenos",
    name: "Chiles rellenos",
    keywords: ["guisado", "chiles rellenos"],
    blurb: "Guisado casero con arroz o tortillas y verduras.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Queso Oaxaca", amount: 60, unit: "g", kcal: 180, proteinG: 13.8, group: "Lácteos", role: "proteina", dish: "Queso Oaxaca", short: "queso Oaxaca", maxAmount: 80 },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Zanahoria y calabaza", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "rajas-crema",
    name: "Rajas con crema",
    keywords: ["guisado", "rajas con crema"],
    blurb: "Guisado casero con arroz o tortillas y verduras.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Queso Oaxaca", amount: 40, unit: "g", kcal: 120, proteinG: 9.2, group: "Lácteos", role: "proteina", dish: "Queso Oaxaca", short: "queso Oaxaca", maxAmount: 80 },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Zanahoria y calabaza", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "huitlacoche",
    name: "Huitlacoche guisado",
    keywords: ["guisado", "huitlacoche guisado"],
    blurb: "Guisado casero con arroz o tortillas y verduras.",
    video: "/cocina/huitlacoche.mp4",
    videoCredit: "Pexels (licencia libre)",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Champiñones", amount: 1, unit: "taza", kcal: 10, proteinG: 1, group: "Verduras", role: "proteina", dish: "Champiñones", short: "champiñones" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Zanahoria y calabaza", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "flor-calabaza",
    name: "Flor de calabaza guisada",
    keywords: ["guisado", "flor de calabaza guisada"],
    blurb: "Guisado casero con arroz o tortillas y verduras.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Calabacitas", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "proteina", dish: "Calabacitas", short: "calabacitas" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Zanahoria y calabaza", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "mixiote-pollo",
    name: "Mixiote de pollo",
    keywords: ["guisado", "mixiote de pollo"],
    blurb: "Guisado casero con arroz o tortillas y verduras.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Pollo cocido", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Zanahoria y calabaza", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "barbacoa-res",
    name: "Barbacoa de res",
    keywords: ["guisado", "barbacoa de res"],
    blurb: "Guisado casero con arroz o tortillas y verduras.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Res guisada", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res guisada", short: "res" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Zanahoria y calabaza", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "carnitas",
    name: "Carnitas",
    keywords: ["guisado", "carnitas"],
    blurb: "Guisado casero con arroz o tortillas y verduras.",
    video: "/cocina/carnitas.mp4",
    videoCredit: "Pexels (licencia libre)",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Cerdo guisado", amount: 120, unit: "g", kcal: 240, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Cerdo guisado", short: "cerdo" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Zanahoria y calabaza", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "cochinita-pibil",
    name: "Cochinita pibil",
    keywords: ["guisado", "cochinita pibil"],
    blurb: "Guisado casero con arroz o tortillas y verduras.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Cerdo guisado", amount: 120, unit: "g", kcal: 240, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Cerdo guisado", short: "cerdo" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Zanahoria y calabaza", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "mole-olla",
    name: "Mole de olla",
    keywords: ["guisado", "mole de olla"],
    blurb: "Guisado casero con arroz o tortillas y verduras.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Res guisada", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res guisada", short: "res" },
      { label: "Arroz cocido", amount: 0.25, unit: "taza", kcal: 50, proteinG: 1.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Zanahoria y calabaza", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "pollo-rajas",
    name: "Pollo con rajas",
    keywords: ["guisado", "pollo con rajas"],
    blurb: "Guisado casero con arroz o tortillas y verduras.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Zanahoria y calabaza", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "res-nopales",
    name: "Res con nopales",
    keywords: ["guisado", "res con nopales"],
    blurb: "Guisado casero con arroz o tortillas y verduras.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Res a la plancha", amount: 120, unit: "g", kcal: 252, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Res a la plancha", short: "res" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Zanahoria y calabaza", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "cerdo-calabaza",
    name: "Cerdo con calabaza",
    keywords: ["guisado", "cerdo con calabaza"],
    blurb: "Guisado casero con arroz o tortillas y verduras.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Cerdo guisado", amount: 120, unit: "g", kcal: 240, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Cerdo guisado", short: "cerdo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Zanahoria y calabaza", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "tinga-res",
    name: "Tinga de res",
    keywords: ["guisado", "tinga de res"],
    blurb: "Guisado casero con arroz o tortillas y verduras.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Res guisada", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res guisada", short: "res" },
      { label: "Tostadas horneadas", amount: 2, unit: "pza", kcal: 140, proteinG: 2, group: "Carbohidratos", role: "carbohidrato", dish: "Tostadas horneadas", short: "tostadas" },
      { label: "Zanahoria y calabaza", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "huevos-rancheros",
    name: "Huevos rancheros",
    keywords: ["desayuno", "huevos", "huevos rancheros"],
    blurb: "Desayuno casero con frijoles, tortillas y salsa.",
    video: "/cocina/huevos-rancheros.mp4",
    videoCredit: "Pexels (licencia libre)",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Frijoles de la olla", amount: 0.5, unit: "taza", kcal: 110, proteinG: 7.0, group: "Proteínas", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "huevos-divorciados",
    name: "Huevos divorciados",
    keywords: ["desayuno", "huevos", "huevos divorciados"],
    blurb: "Desayuno casero con frijoles, tortillas y salsa.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Frijoles de la olla", amount: 0.5, unit: "taza", kcal: 110, proteinG: 7.0, group: "Proteínas", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "machaca-huevo",
    name: "Machaca con huevo",
    keywords: ["desayuno", "huevos", "machaca con huevo"],
    blurb: "Desayuno casero con frijoles, tortillas y salsa.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Frijoles de la olla", amount: 0.5, unit: "taza", kcal: 110, proteinG: 7.0, group: "Proteínas", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "molletes",
    name: "Molletes",
    keywords: ["desayuno", "huevos", "molletes"],
    blurb: "Desayuno casero con frijoles, tortillas y salsa.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Frijoles de la olla", amount: 0.5, unit: "taza", kcal: 110, proteinG: 7.0, group: "Proteínas", role: "proteina", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Pan baguette", amount: 2, unit: "reb", kcal: 160, proteinG: 5.0, group: "Carbohidratos", role: "carbohidrato", dish: "Pan baguette", short: "pan" },
      { label: "Queso fresco", amount: 30, unit: "g", kcal: 81, proteinG: 6.0, group: "Lácteos", role: "extra", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" }
    ],
  },
  {
    id: "huevos-chorizo",
    name: "Huevos con chorizo",
    keywords: ["desayuno", "huevos", "huevos con chorizo"],
    blurb: "Desayuno casero con frijoles, tortillas y salsa.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Chorizo", amount: 40, unit: "g", kcal: 120, proteinG: 8.0, group: "Proteínas", role: "proteina", dish: "Chorizo", short: "chorizo", maxAmount: 60 },
      { label: "Frijoles de la olla", amount: 0.5, unit: "taza", kcal: 110, proteinG: 7.0, group: "Proteínas", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" }
    ],
  },
  {
    id: "huevos-jamon",
    name: "Huevos con jamón",
    keywords: ["desayuno", "huevos", "huevos con jamón"],
    blurb: "Desayuno casero con frijoles, tortillas y salsa.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Jamón de pavo", amount: 2, unit: "reb", kcal: 60, proteinG: 10, group: "Proteínas", role: "proteina", dish: "Jamón de pavo", short: "jamón", maxAmount: 4 },
      { label: "Frijoles de la olla", amount: 0.5, unit: "taza", kcal: 110, proteinG: 7.0, group: "Proteínas", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" }
    ],
  },
  {
    id: "omelette-jamon",
    name: "Omelette de jamón y queso",
    keywords: ["desayuno", "huevos", "omelette de jamón y queso"],
    blurb: "Desayuno casero con frijoles, tortillas y salsa.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Frijoles de la olla", amount: 0.5, unit: "taza", kcal: 110, proteinG: 7.0, group: "Proteínas", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "huevos-veracruzana",
    name: "Huevos a la veracruzana",
    keywords: ["desayuno", "huevos", "huevos a la veracruzana"],
    blurb: "Desayuno casero con frijoles, tortillas y salsa.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Frijoles de la olla", amount: 0.5, unit: "taza", kcal: 110, proteinG: 7.0, group: "Proteínas", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "huevos-motulenos",
    name: "Huevos motuleños",
    keywords: ["desayuno", "huevos", "huevos motuleños"],
    blurb: "Desayuno casero con frijoles, tortillas y salsa.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Frijoles de la olla", amount: 0.5, unit: "taza", kcal: 110, proteinG: 7.0, group: "Proteínas", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" }
    ],
  },
  {
    id: "torta-milanesa",
    name: "Torta de milanesa",
    keywords: ["torta", "torta de milanesa"],
    blurb: "Telera con proteína, frijoles, aguacate y ensalada.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Pollo empanizado", amount: 120, unit: "g", kcal: 258, proteinG: 34.8, group: "Proteínas", role: "proteina", dish: "Pollo empanizado", short: "pollo" },
      { label: "Telera para torta", amount: 1, unit: "pza", kcal: 200, proteinG: 6, group: "Carbohidratos", role: "carbohidrato", dish: "Telera para torta", short: "telera" },
      { label: "Frijoles de la olla", amount: 0.25, unit: "taza", kcal: 55, proteinG: 3.5, group: "Proteínas", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "torta-pastor",
    name: "Torta al pastor",
    keywords: ["torta", "torta al pastor"],
    blurb: "Telera con proteína, frijoles, aguacate y ensalada.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Cerdo a la plancha", amount: 100, unit: "g", kcal: 190, proteinG: 27.0, group: "Proteínas", role: "proteina", dish: "Cerdo a la plancha", short: "cerdo" },
      { label: "Telera para torta", amount: 1, unit: "pza", kcal: 200, proteinG: 6, group: "Carbohidratos", role: "carbohidrato", dish: "Telera para torta", short: "telera" },
      { label: "Frijoles de la olla", amount: 0.25, unit: "taza", kcal: 55, proteinG: 3.5, group: "Proteínas", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "torta-jamon",
    name: "Torta de jamón",
    keywords: ["torta", "torta de jamón"],
    blurb: "Telera con proteína, frijoles, aguacate y ensalada.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Jamón de pavo", amount: 3, unit: "reb", kcal: 90, proteinG: 15, group: "Proteínas", role: "proteina", dish: "Jamón de pavo", short: "jamón", maxAmount: 4 },
      { label: "Telera para torta", amount: 1, unit: "pza", kcal: 200, proteinG: 6, group: "Carbohidratos", role: "carbohidrato", dish: "Telera para torta", short: "telera" },
      { label: "Frijoles de la olla", amount: 0.25, unit: "taza", kcal: 55, proteinG: 3.5, group: "Proteínas", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "torta-cubana",
    name: "Torta cubana",
    keywords: ["torta", "torta cubana"],
    blurb: "Telera con proteína, frijoles, aguacate y ensalada.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Jamón de pavo", amount: 2, unit: "reb", kcal: 60, proteinG: 10, group: "Proteínas", role: "proteina", dish: "Jamón de pavo", short: "jamón", maxAmount: 4 },
      { label: "Telera para torta", amount: 1, unit: "pza", kcal: 200, proteinG: 6, group: "Carbohidratos", role: "carbohidrato", dish: "Telera para torta", short: "telera" },
      { label: "Frijoles de la olla", amount: 0.25, unit: "taza", kcal: 55, proteinG: 3.5, group: "Proteínas", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "torta-huevo",
    name: "Torta de huevo",
    keywords: ["torta", "torta de huevo"],
    blurb: "Telera con proteína, frijoles, aguacate y ensalada.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Huevos", amount: 2, unit: "pza", kcal: 140, proteinG: 12, group: "Proteínas", role: "proteina", dish: "Huevos", short: "huevo", maxAmount: 4 },
      { label: "Telera para torta", amount: 1, unit: "pza", kcal: 200, proteinG: 6, group: "Carbohidratos", role: "carbohidrato", dish: "Telera para torta", short: "telera" },
      { label: "Frijoles de la olla", amount: 0.25, unit: "taza", kcal: 55, proteinG: 3.5, group: "Proteínas", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "tlacoyos",
    name: "Tlacoyos",
    keywords: ["antojitos", "tlacoyos"],
    blurb: "Antojito casero con salsa y queso.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Frijoles de la olla", amount: 0.5, unit: "taza", kcal: 110, proteinG: 7.0, group: "Proteínas", role: "proteina", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" },
      { label: "Queso fresco", amount: 20, unit: "g", kcal: 54, proteinG: 4.0, group: "Lácteos", role: "extra", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "huaraches",
    name: "Huaraches",
    keywords: ["antojitos", "huaraches"],
    blurb: "Antojito casero con salsa y queso.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Res guisada", amount: 80, unit: "g", kcal: 168, proteinG: 23.2, group: "Proteínas", role: "proteina", dish: "Res guisada", short: "res" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" },
      { label: "Queso fresco", amount: 20, unit: "g", kcal: 54, proteinG: 4.0, group: "Lácteos", role: "extra", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "pambazos",
    name: "Pambazos",
    keywords: ["antojitos", "pambazos"],
    blurb: "Antojito casero con salsa y queso.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Pollo deshebrado", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo deshebrado", short: "pollo" },
      { label: "Telera para torta", amount: 1, unit: "pza", kcal: 200, proteinG: 6, group: "Carbohidratos", role: "carbohidrato", dish: "Telera para torta", short: "telera" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" },
      { label: "Queso fresco", amount: 20, unit: "g", kcal: 54, proteinG: 4.0, group: "Lácteos", role: "extra", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "cemitas",
    name: "Cemitas poblanas",
    keywords: ["antojitos", "cemitas poblanas"],
    blurb: "Antojito casero con salsa y queso.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Pollo empanizado", amount: 100, unit: "g", kcal: 215, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Pollo empanizado", short: "pollo" },
      { label: "Telera para torta", amount: 1, unit: "pza", kcal: 200, proteinG: 6, group: "Carbohidratos", role: "carbohidrato", dish: "Telera para torta", short: "telera" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" },
      { label: "Queso fresco", amount: 20, unit: "g", kcal: 54, proteinG: 4.0, group: "Lácteos", role: "extra", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "memelas",
    name: "Memelas",
    keywords: ["antojitos", "memelas"],
    blurb: "Antojito casero con salsa y queso.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Frijoles de la olla", amount: 0.5, unit: "taza", kcal: 110, proteinG: 7.0, group: "Proteínas", role: "proteina", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" },
      { label: "Queso fresco", amount: 20, unit: "g", kcal: 54, proteinG: 4.0, group: "Lácteos", role: "extra", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "chalupas",
    name: "Chalupas poblanas",
    keywords: ["antojitos", "chalupas poblanas"],
    blurb: "Antojito casero con salsa y queso.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Pollo deshebrado", amount: 80, unit: "g", kcal: 132, proteinG: 24.8, group: "Proteínas", role: "proteina", dish: "Pollo deshebrado", short: "pollo" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Salsa roja", amount: 2, unit: "cda", kcal: 10, proteinG: 0, group: "Verduras", role: "verdura", dish: "Salsa roja", short: "salsa" },
      { label: "Queso fresco", amount: 20, unit: "g", kcal: 54, proteinG: 4.0, group: "Lácteos", role: "extra", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Lechuga y jitomate", amount: 0.5, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Lechuga y jitomate", short: "ensalada" }
    ],
  },
  {
    id: "elote",
    name: "Elote con mayonesa y queso",
    keywords: ["elote", "antojitos", "elote con mayonesa"],
    blurb: "Elote cocido con mayonesa, queso y chile.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Elote", amount: 1, unit: "pza", kcal: 100, proteinG: 3, group: "Carbohidratos", role: "proteina", dish: "Elote", short: "elote" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" },
      { label: "Queso fresco", amount: 20, unit: "g", kcal: 54, proteinG: 4.0, group: "Lácteos", role: "extra", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Chile jalapeño", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Chile jalapeño", short: "chile" }
    ],
  },
  {
    id: "esquites",
    name: "Esquites",
    keywords: ["esquites", "elote", "antojitos"],
    blurb: "Granos de elote con mayonesa, queso y limón.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Elote", amount: 1, unit: "pza", kcal: 100, proteinG: 3, group: "Carbohidratos", role: "proteina", dish: "Elote", short: "elote" },
      { label: "Mayonesa", amount: 1, unit: "cda", kcal: 90, proteinG: 0, group: "Grasas buenas", role: "grasa", dish: "Mayonesa", short: "mayonesa" },
      { label: "Queso fresco", amount: 20, unit: "g", kcal: 54, proteinG: 4.0, group: "Lácteos", role: "extra", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "pescado-talla",
    name: "Pescado a la talla",
    keywords: ["pescado", "mariscos", "pescado a la talla"],
    blurb: "Pescado o marisco con arroz y ensalada.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 120, unit: "g", kcal: 156, proteinG: 31.2, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" }
    ],
  },
  {
    id: "camarones-mojo",
    name: "Camarones al mojo de ajo",
    keywords: ["pescado", "mariscos", "camarones al mojo de ajo"],
    blurb: "Pescado o marisco con arroz y ensalada.",
    video: "/cocina/camarones-mojo.mp4",
    videoCredit: "Pexels (licencia libre)",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Camarones", amount: 120, unit: "g", kcal: 120, proteinG: 28.8, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" }
    ],
  },
  {
    id: "coctel-camaron",
    name: "Cóctel de camarón",
    keywords: ["pescado", "mariscos", "cóctel de camarón"],
    blurb: "Pescado o marisco con arroz y ensalada.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Camarones", amount: 120, unit: "g", kcal: 120, proteinG: 28.8, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Tostadas horneadas", amount: 1, unit: "pza", kcal: 70, proteinG: 1, group: "Carbohidratos", role: "carbohidrato", dish: "Tostadas horneadas", short: "tostadas" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" }
    ],
  },
  {
    id: "pulpo-plancha",
    name: "Pulpo a la plancha",
    keywords: ["pescado", "mariscos", "pulpo a la plancha"],
    blurb: "Pescado o marisco con arroz y ensalada.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Pulpo", amount: 120, unit: "g", kcal: 120, proteinG: 30.0, group: "Proteínas", role: "proteina", dish: "Pulpo", short: "pulpo" },
      { label: "Papa cocida", amount: 0.5, unit: "pza", kcal: 75, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Papa cocida", short: "papa" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" }
    ],
  },
  {
    id: "pescado-empanizado",
    name: "Pescado empanizado",
    keywords: ["pescado", "mariscos", "pescado empanizado"],
    blurb: "Pescado o marisco con arroz y ensalada.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Pescado empanizado", amount: 120, unit: "g", kcal: 228, proteinG: 28.8, group: "Proteínas", role: "proteina", dish: "Pescado empanizado", short: "pescado" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" }
    ],
  },
  {
    id: "camarones-diabla",
    name: "Camarones a la diabla",
    keywords: ["pescado", "mariscos", "camarones a la diabla"],
    blurb: "Pescado o marisco con arroz y ensalada.",
    video: "/cocina/camarones-diabla.mp4",
    videoCredit: "Pexels (licencia libre)",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Camarones", amount: 120, unit: "g", kcal: 120, proteinG: 28.8, group: "Proteínas", role: "proteina", dish: "Camarones", short: "camarón" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" }
    ],
  },
  {
    id: "fruta-chile",
    name: "Fruta con chile y limón",
    keywords: ["fruta", "colación", "fruta con chile"],
    blurb: "Fruta picada con chile en polvo y limón.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Papaya", amount: 1, unit: "taza", kcal: 60, proteinG: 1, group: "Frutas", role: "proteina", dish: "Papaya", short: "papaya" },
      { label: "Sandía", amount: 1, unit: "taza", kcal: 45, proteinG: 1, group: "Frutas", role: "carbohidrato", dish: "Sandía", short: "sandía" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" },
      { label: "Chile jalapeño", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Chile jalapeño", short: "chile" }
    ],
  },
  {
    id: "yogur-fruta",
    name: "Yogur con fruta y granola",
    keywords: ["yogur", "colación", "yogur con fruta"],
    blurb: "Yogur griego con fruta y granola.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Yogur griego natural", amount: 1, unit: "taza", kcal: 140, proteinG: 20, group: "Lácteos", role: "proteina", dish: "Yogur griego natural", short: "yogur", maxAmount: 1 },
      { label: "Fresas", amount: 0.5, unit: "taza", kcal: 25, proteinG: 0.5, group: "Frutas", role: "carbohidrato", dish: "Fresas", short: "fresas" },
      { label: "Granola", amount: 0.25, unit: "taza", kcal: 50, proteinG: 1.2, group: "Carbohidratos", role: "carbohidrato", dish: "Granola", short: "granola" },
      { label: "Plátano", amount: 0.5, unit: "pza", kcal: 52, proteinG: 0.5, group: "Frutas", role: "carbohidrato", dish: "Plátano", short: "plátano" }
    ],
  },
  {
    id: "licuado-platano",
    name: "Licuado de plátano con avena",
    keywords: ["licuado", "colación", "licuado de plátano"],
    blurb: "Leche con plátano y avena, sin azúcar añadida.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Leche descremada", amount: 1, unit: "taza", kcal: 90, proteinG: 8, group: "Lácteos", role: "proteina", dish: "Leche descremada", short: "leche", maxAmount: 1 },
      { label: "Plátano", amount: 1, unit: "pza", kcal: 105, proteinG: 1, group: "Frutas", role: "carbohidrato", dish: "Plátano", short: "plátano" },
      { label: "Avena cocida", amount: 0.25, unit: "taza", kcal: 38, proteinG: 1.2, group: "Carbohidratos", role: "carbohidrato", dish: "Avena cocida", short: "avena" },
      { label: "Crema de cacahuate", amount: 1, unit: "cda", kcal: 95, proteinG: 4, group: "Grasas buenas", role: "grasa", dish: "Crema de cacahuate", short: "crema de cacahuate" }
    ],
  },
  {
    id: "pepino-limon",
    name: "Pepino con limón y chile",
    keywords: ["pepino", "colación", "pepino con limón"],
    blurb: "Pepino fresco con limón y chile en polvo.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Pepino", amount: 1, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "proteina", dish: "Pepino", short: "pepino" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" },
      { label: "Chile jalapeño", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Chile jalapeño", short: "chile" },
      { label: "Jícama", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Jícama", short: "jícama" }
    ],
  },
  {
    id: "ensalada-nopales",
    name: "Ensalada de nopales",
    keywords: ["ensalada", "nopales", "ensalada de nopales"],
    blurb: "Nopales con jitomate, cebolla y queso panela.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Queso panela", amount: 60, unit: "g", kcal: 159, proteinG: 13.8, group: "Lácteos", role: "proteina", dish: "Queso panela", short: "queso panela", maxAmount: 80 },
      { label: "Nopales", amount: 1, unit: "taza", kcal: 35, proteinG: 2, group: "Verduras", role: "verdura", dish: "Nopales", short: "nopales" },
      { label: "Jitomate y cebolla", amount: 0.5, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Jitomate y cebolla", short: "jitomate" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Tostadas horneadas", amount: 1, unit: "pza", kcal: 70, proteinG: 1, group: "Carbohidratos", role: "carbohidrato", dish: "Tostadas horneadas", short: "tostadas" }
    ],
  },
  {
    id: "bowl-pollo",
    name: "Bowl de pollo con arroz",
    keywords: ["bowl", "pollo", "bowl de pollo"],
    blurb: "Pollo, arroz, frijoles y verduras en un tazón.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Pollo a la plancha", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo a la plancha", short: "pollo" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Frijoles de la olla", amount: 0.25, unit: "taza", kcal: 55, proteinG: 3.5, group: "Proteínas", role: "carbohidrato", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Elote", amount: 0.5, unit: "pza", kcal: 50, proteinG: 1.5, group: "Carbohidratos", role: "carbohidrato", dish: "Elote", short: "elote" }
    ],
  },
  {
    id: "bowl-atun",
    name: "Bowl de atún con arroz",
    keywords: ["bowl", "atún", "bowl de atún"],
    blurb: "Atún, arroz, edamame y verduras en un tazón.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Atún enlatado en agua", amount: 1, unit: "lata", kcal: 150, proteinG: 26, group: "Proteínas", role: "proteina", dish: "Atún enlatado en agua", short: "atún", maxAmount: 1 },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Edamame", amount: 0.5, unit: "taza", kcal: 60, proteinG: 5.5, group: "Proteínas", role: "proteina", dish: "Edamame", short: "edamame", maxAmount: 1 },
      { label: "Ensalada verde", amount: 1, unit: "taza", kcal: 25, proteinG: 1, group: "Verduras", role: "verdura", dish: "Ensalada verde", short: "ensalada" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Zanahoria", amount: 0.5, unit: "taza", kcal: 12, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Zanahoria", short: "zanahoria" }
    ],
  },
  {
    id: "chiles-nogada",
    name: "Chiles en nogada",
    keywords: ["chiles en nogada", "chile", "nogada"],
    blurb: "Chile poblano relleno de picadillo, con nogada y granada.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Res molida magra", amount: 100, unit: "g", kcal: 210, proteinG: 29.0, group: "Proteínas", role: "proteina", dish: "Res molida magra", short: "res" },
      { label: "Chile poblano", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Chile jalapeño", short: "chile" },
      { label: "Nogada", amount: 30, unit: "g", kcal: 81, proteinG: 6.0, group: "Lácteos", role: "extra", dish: "Queso fresco", short: "queso fresco", maxAmount: 80 },
      { label: "Manzana", amount: 0.5, unit: "pza", kcal: 40, proteinG: 0.2, group: "Frutas", role: "carbohidrato", dish: "Manzana", short: "manzana" },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" }
    ],
  },
  {
    id: "arroz-pollo-mx",
    name: "Arroz con pollo",
    keywords: ["arroz con pollo", "arroz", "pollo"],
    blurb: "Arroz guisado con pollo y verduras.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Pollo cocido", amount: 120, unit: "g", kcal: 198, proteinG: 37.2, group: "Proteínas", role: "proteina", dish: "Pollo cocido", short: "pollo" },
      { label: "Arroz cocido", amount: 1, unit: "taza", kcal: 200, proteinG: 4, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Zanahoria y calabaza", amount: 0.5, unit: "taza", kcal: 20, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Zanahoria y calabaza", short: "verduras" },
      { label: "Chícharos", amount: 0.25, unit: "taza", kcal: 15, proteinG: 1.0, group: "Verduras", role: "verdura", dish: "Chícharos", short: "chícharos" }
    ],
  },
  {
    id: "frijoles-puerco",
    name: "Frijoles con puerco",
    keywords: ["frijoles con puerco", "frijoles", "cerdo"],
    blurb: "Frijoles de la olla con carne de cerdo y arroz.",
    video: "/cocina/frijoles-puerco.mp4",
    videoCredit: "Pexels (licencia libre)",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Cerdo guisado", amount: 100, unit: "g", kcal: 200, proteinG: 26.0, group: "Proteínas", role: "proteina", dish: "Cerdo guisado", short: "cerdo" },
      { label: "Frijoles de la olla", amount: 1, unit: "taza", kcal: 220, proteinG: 14, group: "Proteínas", role: "proteina", dish: "Frijoles de la olla", short: "frijoles", maxAmount: 1.5 },
      { label: "Arroz cocido", amount: 0.5, unit: "taza", kcal: 100, proteinG: 2.0, group: "Carbohidratos", role: "carbohidrato", dish: "Arroz cocido", short: "arroz" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "mx-tacos-pescado",
    name: "Tacos de pescado estilo Ensenada",
    keywords: ["tacos", "pescado"],
    blurb: "Plato casero.",
    video: "/cocina/mx-tacos-pescado.mp4",
    videoCredit: "Pexels (licencia libre)",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Pescado a la plancha", amount: 100, unit: "g", kcal: 130, proteinG: 26.0, group: "Proteínas", role: "proteina", dish: "Pescado a la plancha", short: "pescado" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Repollo", amount: 0.5, unit: "taza", kcal: 5, proteinG: 0.2, group: "Verduras", role: "verdura", dish: "Repollo", short: "repollo" },
      { label: "Aguacate", amount: 0.25, unit: "pza", kcal: 60, proteinG: 1.0, group: "Grasas buenas", role: "grasa", dish: "Aguacate", short: "aguacate" },
      { label: "Limón", amount: 1, unit: "pza", kcal: 5, proteinG: 0, group: "Verduras", role: "verdura", dish: "Limón", short: "limón" }
    ],
  },
  {
    id: "mx-tacos-rajas",
    name: "Tacos de rajas",
    keywords: ["tacos", "rajas"],
    blurb: "Plato casero.",
    cuisine: "mx",
    countries: ["MX"],
    ingredients: [
      { label: "Queso Oaxaca", amount: 40, unit: "g", kcal: 120, proteinG: 9.2, group: "Lácteos", role: "proteina", dish: "Queso Oaxaca", short: "queso Oaxaca", maxAmount: 80 },
      { label: "Rajas de chile poblano", amount: 1, unit: "taza", kcal: 15, proteinG: 0.5, group: "Verduras", role: "verdura", dish: "Rajas de chile poblano", short: "rajas" },
      { label: "Tortillas de maíz", amount: 2, unit: "pza", kcal: 120, proteinG: 3.0, group: "Carbohidratos", role: "carbohidrato", dish: "Tortillas de maíz", short: "tortillas" },
      { label: "Crema", amount: 1, unit: "cda", kcal: 50, proteinG: 0.5, group: "Lácteos", role: "extra", dish: "Crema", short: "crema" },
      { label: "Cebolla", amount: 0.25, unit: "taza", kcal: 2, proteinG: 0.1, group: "Verduras", role: "verdura", dish: "Cebolla", short: "cebolla" }
    ],
  }
];
