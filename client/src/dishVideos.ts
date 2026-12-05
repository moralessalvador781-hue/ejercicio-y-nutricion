// Videos de YouTube de los platillos (los que no tienen video real
// descargado en la app): se reproducen DESDE YouTube, con internet,
// sin descargar nada — igual que los videos de YouTube de los
// ejercicios. Solo videos reales que preparan ese platillo exacto,
// verificados por título: nada de enlaces inventados ni de búsquedas.
// Los 35 con video sin internet (10 del catálogo base y 25
// mexicanos) llevan el campo `video` en diet.ts / diet-dishes-mx.ts
// y no van aquí; el video descargado manda sobre YouTube.
//
// Clave: id del platillo en diet.ts. `credit` nombra al creador del
// video, como en los ejercicios. `title` es el título del video en
// YouTube, tal como se verificó.
import type { DishYoutube } from "./diet";

export const DISH_YOUTUBE: Record<string, DishYoutube> = {
  // Catálogo base (16): los 10 con video sin internet no van aquí;
  // pechuga-nopales todavía no tiene video (ni sin internet ni de
  // YouTube) y el chef virtual cubre su preparación.
  "tacos-pollo": {
    id: "sqDOg7h2_D8",
    title: "Tacos de pollo al horno con queso",
    credit: "Platos Fáciles con Tamara",
  },
  "enchiladas-verdes": {
    id: "AMJkzG-3kvU",
    title: "Enchiladas verdes rellenas de pollo",
    credit: "TV Azteca · Qué hay de comer",
  },
  "chilaquiles-pollo": {
    id: "imGTWbV7SGg",
    title: "Chilaquiles verdes auténticos en 20 minutos",
    credit: "Cocina Para Principiantes",
  },
  "ensalada-pollo": {
    id: "yU3llrmQdNM",
    title: "Rica Ensalada De Pollo Con Lechuga Bien Cremosita",
    credit: "La Cocina De Sol",
  },
  "pescado-arroz": {
    id: "hhvIjAotQNo",
    title: "ARROZ DE PESCADO | ARROZ DEL SENYORET",
    credit: "Arroz del Senyoret",
  },
  "omelette-champinones": {
    id: "SSccb7Rwaq0",
    title: "Cómo Hacer Omelette en 1 Minuto",
    credit: "Tenedor Libre",
  },
  "tinga-pollo": {
    id: "IYYFsAR39Dk",
    title: "TINGA DE POLLO fácil y rendidora",
    credit: "Cooking con Claudia",
  },
  "sopa-lentejas": {
    id: "Zf3Ryrkuo-Y",
    title: "Sopa de lentejas con cilantro",
    credit: "Enri Lemoine",
  },
  enfrijoladas: {
    id: "lWm1ysKYGz4",
    title: "Enfrijoladas Mexicanas con Frijoles Negros y Queso",
    credit: "Adriana's Best Recipes",
  },
  "pollo-salsa-verde": {
    id: "HR1MNLtxX4U",
    title: "Pollo en salsa verde con papas",
    credit: "Vicky Receta Fácil",
  },
  "calabacitas-queso": {
    id: "FbA3VQCYeKY",
    title: "Calabacitas rellenas",
    credit: "TV Azteca · Qué hay de comer",
  },
  "milanesa-pollo": {
    id: "GsvstKtHACY",
    title: "Milanesa de pollo",
    credit: "La Chefecita",
  },
  "pozole-pollo": {
    id: "GdhdJr73n4s",
    title: "Pozole rojo de pollo",
    credit: "Radio Fórmula",
  },
  "nopales-huevo": {
    id: "zV6D0UsAaiE",
    title: "Nopales con huevo y salsa de molcajete",
    credit: "Doña Ángela",
  },
  "salmon-plancha": {
    id: "ABtnPwatcLg",
    title: "Salmón a la plancha con salsa de limón",
    credit: "Recetas Fácil con Bela",
  },
  // Mexicanos sin video sin internet (2).
  "enchiladas-suizas": {
    id: "qKF8dFBy9yY",
    title: "Receta: Enchiladas suizas",
    credit: "Cocineros Mexicanos",
  },
  "sopa-fideo-pollo": {
    id: "iEUA9FNQLbk",
    title: "Receta de sopa de fideo con pollo",
    credit: "Cocina Fácil",
  },
  // Los más comunes de las demás cocinas (6).
  "pasta-spaghetti-a-la-carbonara": {
    id: "u5q5duHVyeU",
    title: "Spaghetti a la carbonara – Receta auténtica italiana",
    credit: "CocinaConMarco",
  },
  "pizza-margarita": {
    id: "G3LmiPpjMgY",
    title: "ASÍ hago la pizza ahora / pizza casera",
    credit: "Paulina Cocina",
  },
  "hosomaki-atun": {
    id: "0XpAfyoDYsg",
    title: "¿Cómo hacer sushi en casa? (Receta de maki de atún)",
    credit: "NiniChef",
  },
  "ramen-shoyu": {
    id: "88HlHH-nCfM",
    title: "Receta de ramen FÁCIL, de andar por casa",
    credit: "ComiViajeros",
  },
  "hamburguesa-clasica": {
    id: "5l7S2D1R2BM",
    title: "Hamburguesa casera a mi gusto",
    credit: "Anna Recetas Fáciles",
  },
  "in-curry-butter-pollo": {
    id: "Scw53Lbw4qQ",
    title: "Pollo al curry",
    credit: "Recetube",
  },
};
