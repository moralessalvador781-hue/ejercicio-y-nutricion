// Recetas fitness con foto real (Unsplash, licencia libre).
// Cada receta trae su foto, ingredientes con medidas caseras, preparación
// en pasos cortos, calorías y macros. Los macros se calcularon desde una
// tabla de alimentos para que las calorías siempre cuadren con la
// proteína, los carbohidratos y las grasas. Las fotos se sirven por URL
// estable de Unsplash y necesitan internet; la receta en texto siempre
// está disponible. "Mantenerse" aplica a todas: con la porción adecuada
// cualquier receta sirve para mantenerte; "bajar" y "ganar" se asignan
// según calorías y proteína de cada receta.
export type ComidaDelDia = "desayuno" | "comida" | "cena" | "snack";
export type ObjetivoReceta = "bajar" | "ganar" | "mantenerse";
export interface Receta {
  id: string;
  nombre: string;
  comida: ComidaDelDia;
  objetivos: ObjetivoReceta[];
  foto: string;
  fotoCredito: string;
  ingredientes: string[];
  preparacion: string[];
  kcal: number;
  proteina: number;
  carbohidratos: number;
  grasas: number;
  tiempo: string;
  porciones: number;
}
export const RECETAS: Receta[] = [
  {
    "id": "avena-con-platano-y-nuez",
    "nombre": "Avena con plátano y nuez",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse"
    ],
    "foto": "https://images.unsplash.com/photo-1494597564530-871f2b93ac55?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "1/2 taza de avena",
      "1 taza de leche descremada",
      "1 plátano en rodajas",
      "15 g de nuez picada",
      "1 cdita de miel",
      "Canela al gusto"
    ],
    "preparacion": [
      "Pon la avena con la leche en una ollita.",
      "Cocina 5 minutos a fuego bajo, moviendo para que no se pegue.",
      "Sirve en un tazón y agrega 1 plátano en rodajas y la nuez.",
      "Endulza con la miel y la canela. Come de inmediato."
    ],
    "kcal": 470,
    "proteina": 16,
    "carbohidratos": 73,
    "grasas": 13,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "avena-con-fresa-y-nuez",
    "nombre": "Avena con fresa y nuez",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Konnyaku_steak_by_jetalone.jpg/960px-Konnyaku_steak_by_jetalone.jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1/2 taza de avena",
      "1 taza de leche descremada",
      "1 taza de fresas en mitades",
      "15 g de nuez picada",
      "1 cdita de miel",
      "Canela al gusto"
    ],
    "preparacion": [
      "Pon la avena con la leche en una ollita.",
      "Cocina 5 minutos a fuego bajo, moviendo para que no se pegue.",
      "Sirve en un tazón y agrega 1 taza de fresas en mitades y la nuez.",
      "Endulza con la miel y la canela. Come de inmediato."
    ],
    "kcal": 415,
    "proteina": 16,
    "carbohidratos": 58,
    "grasas": 13,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "avena-con-manzana-y-nuez",
    "nombre": "Avena con manzana y nuez",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Twisted_Ranch_Oatmeal_Texas_2014.jpg/960px-Twisted_Ranch_Oatmeal_Texas_2014.jpg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "1/2 taza de avena",
      "1 taza de leche descremada",
      "1 manzana en cubitos",
      "15 g de nuez picada",
      "1 cdita de miel",
      "Canela al gusto"
    ],
    "preparacion": [
      "Pon la avena con la leche en una ollita.",
      "Cocina 5 minutos a fuego bajo, moviendo para que no se pegue.",
      "Sirve en un tazón y agrega 1 manzana en cubitos y la nuez.",
      "Endulza con la miel y la canela. Come de inmediato."
    ],
    "kcal": 460,
    "proteina": 16,
    "carbohidratos": 71,
    "grasas": 13,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "avena-con-mango-y-nuez",
    "nombre": "Avena con mango y nuez",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Oatmeal_121345.JPG/960px-Oatmeal_121345.JPG",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1/2 taza de avena",
      "1 taza de leche descremada",
      "1 taza de mango en cubitos",
      "15 g de nuez picada",
      "1 cdita de miel",
      "Canela al gusto"
    ],
    "preparacion": [
      "Pon la avena con la leche en una ollita.",
      "Cocina 5 minutos a fuego bajo, moviendo para que no se pegue.",
      "Sirve en un tazón y agrega 1 taza de mango en cubitos y la nuez.",
      "Endulza con la miel y la canela. Come de inmediato."
    ],
    "kcal": 465,
    "proteina": 16,
    "carbohidratos": 71,
    "grasas": 13,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "avena-con-frutos-rojos-y-nuez",
    "nombre": "Avena con frutos rojos y nuez",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Cooked_oatmeal_in_bowl.jpg/960px-Cooked_oatmeal_in_bowl.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1/2 taza de avena",
      "1 taza de leche descremada",
      "1/2 taza de frutos rojos",
      "15 g de nuez picada",
      "1 cdita de miel",
      "Canela al gusto"
    ],
    "preparacion": [
      "Pon la avena con la leche en una ollita.",
      "Cocina 5 minutos a fuego bajo, moviendo para que no se pegue.",
      "Sirve en un tazón y agrega 1/2 taza de frutos rojos y la nuez.",
      "Endulza con la miel y la canela. Come de inmediato."
    ],
    "kcal": 400,
    "proteina": 16,
    "carbohidratos": 56,
    "grasas": 13,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "avena-con-durazno-y-nuez",
    "nombre": "Avena con durazno y nuez",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Oatmeal_with_raisins.jpg/960px-Oatmeal_with_raisins.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1/2 taza de avena",
      "1 taza de leche descremada",
      "1 durazno en rebanadas",
      "15 g de nuez picada",
      "1 cdita de miel",
      "Canela al gusto"
    ],
    "preparacion": [
      "Pon la avena con la leche en una ollita.",
      "Cocina 5 minutos a fuego bajo, moviendo para que no se pegue.",
      "Sirve en un tazón y agrega 1 durazno en rebanadas y la nuez.",
      "Endulza con la miel y la canela. Come de inmediato."
    ],
    "kcal": 425,
    "proteina": 16,
    "carbohidratos": 61,
    "grasas": 13,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "avena-con-pera-y-nuez",
    "nombre": "Avena con pera y nuez",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Macroom_oatmeal_porridge%2C_topped_with_muscovado_sugar_and_butter.jpg/960px-Macroom_oatmeal_porridge%2C_topped_with_muscovado_sugar_and_butter.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1/2 taza de avena",
      "1 taza de leche descremada",
      "1 pera en cubitos",
      "15 g de nuez picada",
      "1 cdita de miel",
      "Canela al gusto"
    ],
    "preparacion": [
      "Pon la avena con la leche en una ollita.",
      "Cocina 5 minutos a fuego bajo, moviendo para que no se pegue.",
      "Sirve en un tazón y agrega 1 pera en cubitos y la nuez.",
      "Endulza con la miel y la canela. Come de inmediato."
    ],
    "kcal": 470,
    "proteina": 16,
    "carbohidratos": 73,
    "grasas": 13,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "avena-con-papaya-y-nuez",
    "nombre": "Avena con papaya y nuez",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Healthy_Oatmeal_with_Berries.jpg/960px-Healthy_Oatmeal_with_Berries.jpg",
    "fotoCredito": "CC BY-SA 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1/2 taza de avena",
      "1 taza de leche descremada",
      "1 taza de papaya en cubitos",
      "15 g de nuez picada",
      "1 cdita de miel",
      "Canela al gusto"
    ],
    "preparacion": [
      "Pon la avena con la leche en una ollita.",
      "Cocina 5 minutos a fuego bajo, moviendo para que no se pegue.",
      "Sirve en un tazón y agrega 1 taza de papaya en cubitos y la nuez.",
      "Endulza con la miel y la canela. Come de inmediato."
    ],
    "kcal": 420,
    "proteina": 16,
    "carbohidratos": 61,
    "grasas": 13,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "avena-con-arandanos-y-nuez",
    "nombre": "Avena con arándanos y nuez",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Apple_cinnamon_oatmeal.jpg/960px-Apple_cinnamon_oatmeal.jpg",
    "fotoCredito": "CC BY 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1/2 taza de avena",
      "1 taza de leche descremada",
      "1/2 taza de arándanos",
      "15 g de nuez picada",
      "1 cdita de miel",
      "Canela al gusto"
    ],
    "preparacion": [
      "Pon la avena con la leche en una ollita.",
      "Cocina 5 minutos a fuego bajo, moviendo para que no se pegue.",
      "Sirve en un tazón y agrega 1/2 taza de arándanos y la nuez.",
      "Endulza con la miel y la canela. Come de inmediato."
    ],
    "kcal": 405,
    "proteina": 16,
    "carbohidratos": 57,
    "grasas": 13,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "avena-con-kiwi-y-nuez",
    "nombre": "Avena con kiwi y nuez",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Apple_cinnamon_oatmeal_2.jpg/960px-Apple_cinnamon_oatmeal_2.jpg",
    "fotoCredito": "CC BY 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1/2 taza de avena",
      "1 taza de leche descremada",
      "1 kiwi en rodajas",
      "15 g de nuez picada",
      "1 cdita de miel",
      "Canela al gusto"
    ],
    "preparacion": [
      "Pon la avena con la leche en una ollita.",
      "Cocina 5 minutos a fuego bajo, moviendo para que no se pegue.",
      "Sirve en un tazón y agrega 1 kiwi en rodajas y la nuez.",
      "Endulza con la miel y la canela. Come de inmediato."
    ],
    "kcal": 410,
    "proteina": 16,
    "carbohidratos": 57,
    "grasas": 13,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "huevos-revueltos-con-espinaca",
    "nombre": "Huevos revueltos con espinaca",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "2 huevos",
      "1 taza de espinaca",
      "1 cdita de aceite",
      "1 tortilla de maíz",
      "Sal al gusto"
    ],
    "preparacion": [
      "Calienta el aceite en un sartén a fuego medio.",
      "Agrega 1 taza de espinaca y cocina 2 minutos.",
      "Vacía los huevos batidos y revuelve hasta que cuajen.",
      "Sirve con la tortilla. Come de inmediato."
    ],
    "kcal": 250,
    "proteina": 15,
    "carbohidratos": 14,
    "grasas": 15,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "huevos-revueltos-con-champinones",
    "nombre": "Huevos revueltos con champiñones",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Scrambed_eggs.jpg/960px-Scrambed_eggs.jpg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos",
      "1 taza de champiñones en rebanadas",
      "1 cdita de aceite",
      "1 tortilla de maíz",
      "Sal al gusto"
    ],
    "preparacion": [
      "Calienta el aceite en un sartén a fuego medio.",
      "Agrega 1 taza de champiñones en rebanadas y cocina 2 minutos.",
      "Vacía los huevos batidos y revuelve hasta que cuajen.",
      "Sirve con la tortilla. Come de inmediato."
    ],
    "kcal": 270,
    "proteina": 17,
    "carbohidratos": 16,
    "grasas": 16,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "huevos-revueltos-con-jitomate",
    "nombre": "Huevos revueltos con jitomate",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Indian_style_scrambled_eggs_1.JPG/960px-Indian_style_scrambled_eggs_1.JPG",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos",
      "1 jitomate en cubitos",
      "1 cdita de aceite",
      "1 tortilla de maíz",
      "Sal al gusto"
    ],
    "preparacion": [
      "Calienta el aceite en un sartén a fuego medio.",
      "Agrega 1 jitomate en cubitos y cocina 2 minutos.",
      "Vacía los huevos batidos y revuelve hasta que cuajen.",
      "Sirve con la tortilla. Come de inmediato."
    ],
    "kcal": 265,
    "proteina": 15,
    "carbohidratos": 17,
    "grasas": 15,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "huevos-revueltos-con-calabacita",
    "nombre": "Huevos revueltos con calabacita",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Scrambled_Egg_and_Brown_Bread.jpg/960px-Scrambled_Egg_and_Brown_Bread.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos",
      "1 calabacita en cubitos",
      "1 cdita de aceite",
      "1 tortilla de maíz",
      "Sal al gusto"
    ],
    "preparacion": [
      "Calienta el aceite en un sartén a fuego medio.",
      "Agrega 1 calabacita en cubitos y cocina 2 minutos.",
      "Vacía los huevos batidos y revuelve hasta que cuajen.",
      "Sirve con la tortilla. Come de inmediato."
    ],
    "kcal": 285,
    "proteina": 16,
    "carbohidratos": 20,
    "grasas": 16,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "huevos-revueltos-con-jamon-de-pavo",
    "nombre": "Huevos revueltos con jamón de pavo",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Scrambled_Eggs_at_Cracker_Barrel.jpg/960px-Scrambled_Eggs_at_Cracker_Barrel.jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos",
      "2 rebanadas de jamón de pavo picado",
      "1 cdita de aceite",
      "1 tortilla de maíz",
      "Sal al gusto"
    ],
    "preparacion": [
      "Calienta el aceite en un sartén a fuego medio.",
      "Agrega 2 rebanadas de jamón de pavo picado y cocina 2 minutos.",
      "Vacía los huevos batidos y revuelve hasta que cuajen.",
      "Sirve con la tortilla. Come de inmediato."
    ],
    "kcal": 295,
    "proteina": 23,
    "carbohidratos": 14,
    "grasas": 17,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "huevos-revueltos-con-queso-panela",
    "nombre": "Huevos revueltos con queso panela",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Chilli_Scrambled_Eggs.jpg/960px-Chilli_Scrambled_Eggs.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos",
      "30 g de queso panela en cubitos",
      "1 cdita de aceite",
      "1 tortilla de maíz",
      "Sal al gusto"
    ],
    "preparacion": [
      "Calienta el aceite en un sartén a fuego medio.",
      "Agrega 30 g de queso panela en cubitos y cocina 2 minutos.",
      "Vacía los huevos batidos y revuelve hasta que cuajen.",
      "Sirve con la tortilla. Come de inmediato."
    ],
    "kcal": 310,
    "proteina": 19,
    "carbohidratos": 14,
    "grasas": 20,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "huevos-revueltos-con-frijoles",
    "nombre": "Huevos revueltos con frijoles",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Scrambled_egg.jpg/960px-Scrambled_egg.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos",
      "1/2 taza de frijoles cocidos",
      "1 cdita de aceite",
      "1 tortilla de maíz",
      "Sal al gusto"
    ],
    "preparacion": [
      "Calienta el aceite en un sartén a fuego medio.",
      "Agrega 1/2 taza de frijoles cocidos y cocina 2 minutos.",
      "Vacía los huevos batidos y revuelve hasta que cuajen.",
      "Sirve con la tortilla. Come de inmediato."
    ],
    "kcal": 355,
    "proteina": 21,
    "carbohidratos": 33,
    "grasas": 16,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "huevos-revueltos-con-aguacate",
    "nombre": "Huevos revueltos con aguacate",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Cheesy_Scrambled_Eggs_(23)_(37562841324).jpg/960px-Cheesy_Scrambled_Eggs_(23)_(37562841324).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos",
      "1/3 de aguacate en rebanadas",
      "1 cdita de aceite",
      "1 tortilla de maíz",
      "Sal al gusto"
    ],
    "preparacion": [
      "Calienta el aceite en un sartén a fuego medio.",
      "Agrega 1/3 de aguacate en rebanadas y cocina 2 minutos.",
      "Vacía los huevos batidos y revuelve hasta que cuajen.",
      "Sirve con la tortilla. Come de inmediato."
    ],
    "kcal": 325,
    "proteina": 15,
    "carbohidratos": 17,
    "grasas": 22,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "huevos-revueltos-con-rajas",
    "nombre": "Huevos revueltos con rajas",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Cheesy_Scrambled_Eggs_(21)_(38273958861).jpg/960px-Cheesy_Scrambled_Eggs_(21)_(38273958861).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos",
      "1 chile poblano asado en rajas",
      "1 cdita de aceite",
      "1 tortilla de maíz",
      "Sal al gusto"
    ],
    "preparacion": [
      "Calienta el aceite en un sartén a fuego medio.",
      "Agrega 1 chile poblano asado en rajas y cocina 2 minutos.",
      "Vacía los huevos batidos y revuelve hasta que cuajen.",
      "Sirve con la tortilla. Come de inmediato."
    ],
    "kcal": 265,
    "proteina": 15,
    "carbohidratos": 18,
    "grasas": 15,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "huevos-revueltos-a-la-mexicana",
    "nombre": "Huevos revueltos a la mexicana",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Cheesy_Scrambled_Eggs_(19)_(24403179598).jpg/960px-Cheesy_Scrambled_Eggs_(19)_(24403179598).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos",
      "1 jitomate, 1/4 de cebolla y chile al gusto",
      "1 cdita de aceite",
      "1 tortilla de maíz",
      "Sal al gusto"
    ],
    "preparacion": [
      "Calienta el aceite en un sartén a fuego medio.",
      "Agrega 1 jitomate, 1/4 de cebolla y chile al gusto y cocina 2 minutos.",
      "Vacía los huevos batidos y revuelve hasta que cuajen.",
      "Sirve con la tortilla. Come de inmediato."
    ],
    "kcal": 265,
    "proteina": 15,
    "carbohidratos": 17,
    "grasas": 15,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "yogur-griego-con-fresa-y-granola",
    "nombre": "Yogur griego con fresa y granola",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "3/4 de taza de yogur griego natural",
      "1 taza de fresas en mitades",
      "1/4 de taza de granola",
      "1 cda de chía",
      "1 cdita de miel"
    ],
    "preparacion": [
      "Pon el yogur en un tazón.",
      "Agrega 1 taza de fresas en mitades encima.",
      "Añade la granola y la chía.",
      "Endulza con la miel. Come de inmediato."
    ],
    "kcal": 345,
    "proteina": 22,
    "carbohidratos": 45,
    "grasas": 9,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "yogur-griego-con-platano-y-granola",
    "nombre": "Yogur griego con plátano y granola",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Yasuda_yogurt_150ml.jpg/960px-Yasuda_yogurt_150ml.jpg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "3/4 de taza de yogur griego natural",
      "1 plátano en rodajas",
      "1/4 de taza de granola",
      "1 cda de chía",
      "1 cdita de miel"
    ],
    "preparacion": [
      "Pon el yogur en un tazón.",
      "Agrega 1 plátano en rodajas encima.",
      "Añade la granola y la chía.",
      "Endulza con la miel. Come de inmediato."
    ],
    "kcal": 405,
    "proteina": 22,
    "carbohidratos": 60,
    "grasas": 8,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "yogur-griego-con-mango-y-granola",
    "nombre": "Yogur griego con mango y granola",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Yogurt_180.jpg/960px-Yogurt_180.jpg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "3/4 de taza de yogur griego natural",
      "1 taza de mango en cubitos",
      "1/4 de taza de granola",
      "1 cda de chía",
      "1 cdita de miel"
    ],
    "preparacion": [
      "Pon el yogur en un tazón.",
      "Agrega 1 taza de mango en cubitos encima.",
      "Añade la granola y la chía.",
      "Endulza con la miel. Come de inmediato."
    ],
    "kcal": 395,
    "proteina": 22,
    "carbohidratos": 58,
    "grasas": 9,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "yogur-griego-con-manzana-y-granola",
    "nombre": "Yogur griego con manzana y granola",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Yogurt_2014-01-28_01-31.jpg/960px-Yogurt_2014-01-28_01-31.jpg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "3/4 de taza de yogur griego natural",
      "1 manzana en cubitos",
      "1/4 de taza de granola",
      "1 cda de chía",
      "1 cdita de miel"
    ],
    "preparacion": [
      "Pon el yogur en un tazón.",
      "Agrega 1 manzana en cubitos encima.",
      "Añade la granola y la chía.",
      "Endulza con la miel. Come de inmediato."
    ],
    "kcal": 395,
    "proteina": 22,
    "carbohidratos": 58,
    "grasas": 8,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "yogur-griego-con-frutos-rojos-y-granola",
    "nombre": "Yogur griego con frutos rojos y granola",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Vegan_yogurt%2C_March_2012.jpg/960px-Vegan_yogurt%2C_March_2012.jpg",
    "fotoCredito": "CC BY-SA 2.0 · Wikimedia Commons",
    "ingredientes": [
      "3/4 de taza de yogur griego natural",
      "1/2 taza de frutos rojos",
      "1/4 de taza de granola",
      "1 cda de chía",
      "1 cdita de miel"
    ],
    "preparacion": [
      "Pon el yogur en un tazón.",
      "Agrega 1/2 taza de frutos rojos encima.",
      "Añade la granola y la chía.",
      "Endulza con la miel. Come de inmediato."
    ],
    "kcal": 335,
    "proteina": 22,
    "carbohidratos": 43,
    "grasas": 8,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "yogur-griego-con-durazno-y-granola",
    "nombre": "Yogur griego con durazno y granola",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Miyako_loves_Yogurt_(7659190886).jpg/960px-Miyako_loves_Yogurt_(7659190886).jpg",
    "fotoCredito": "CC BY-SA 2.0 · Wikimedia Commons",
    "ingredientes": [
      "3/4 de taza de yogur griego natural",
      "1 durazno en rebanadas",
      "1/4 de taza de granola",
      "1 cda de chía",
      "1 cdita de miel"
    ],
    "preparacion": [
      "Pon el yogur en un tazón.",
      "Agrega 1 durazno en rebanadas encima.",
      "Añade la granola y la chía.",
      "Endulza con la miel. Come de inmediato."
    ],
    "kcal": 355,
    "proteina": 22,
    "carbohidratos": 48,
    "grasas": 8,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "yogur-griego-con-papaya-y-granola",
    "nombre": "Yogur griego con papaya y granola",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Yogurt%2C_Samoa%2C_Yoggi_original.JPG/960px-Yogurt%2C_Samoa%2C_Yoggi_original.JPG",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "3/4 de taza de yogur griego natural",
      "1 taza de papaya en cubitos",
      "1/4 de taza de granola",
      "1 cda de chía",
      "1 cdita de miel"
    ],
    "preparacion": [
      "Pon el yogur en un tazón.",
      "Agrega 1 taza de papaya en cubitos encima.",
      "Añade la granola y la chía.",
      "Endulza con la miel. Come de inmediato."
    ],
    "kcal": 355,
    "proteina": 22,
    "carbohidratos": 48,
    "grasas": 8,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "yogur-griego-con-pera-y-granola",
    "nombre": "Yogur griego con pera y granola",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Llaeth_y_Llan%2C_Village_Dairy_yogurt.jpg/960px-Llaeth_y_Llan%2C_Village_Dairy_yogurt.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "3/4 de taza de yogur griego natural",
      "1 pera en cubitos",
      "1/4 de taza de granola",
      "1 cda de chía",
      "1 cdita de miel"
    ],
    "preparacion": [
      "Pon el yogur en un tazón.",
      "Agrega 1 pera en cubitos encima.",
      "Añade la granola y la chía.",
      "Endulza con la miel. Come de inmediato."
    ],
    "kcal": 400,
    "proteina": 22,
    "carbohidratos": 60,
    "grasas": 8,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "licuado-de-platano-y-avena",
    "nombre": "Licuado de plátano y avena",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse"
    ],
    "foto": "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "1 plátano",
      "1/2 taza de avena",
      "1 taza de leche descremada",
      "1 cda de crema de cacahuate",
      "Hielo al gusto"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Licúa 1 minuto hasta que quede parejo.",
      "Sirve en un vaso grande y toma de inmediato."
    ],
    "kcal": 455,
    "proteina": 18,
    "carbohidratos": 69,
    "grasas": 12,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "licuado-de-fresa-y-yogur",
    "nombre": "Licuado de fresa y yogur",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Emma_%26_Tom's_Whole_Fruit_Smoothie_Range.jpg/960px-Emma_%26_Tom's_Whole_Fruit_Smoothie_Range.jpg",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de fresas",
      "3/4 de taza de yogur griego",
      "1 taza de leche descremada",
      "1 cdita de miel",
      "Hielo al gusto"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Licúa 1 minuto hasta que quede parejo.",
      "Sirve en un vaso grande y toma de inmediato."
    ],
    "kcal": 255,
    "proteina": 26,
    "carbohidratos": 35,
    "grasas": 1,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "licuado-de-mango-y-avena",
    "nombre": "Licuado de mango y avena",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Flickr_-_cyclonebill_-_Smoothie_og_kaffe.jpg/960px-Flickr_-_cyclonebill_-_Smoothie_og_kaffe.jpg",
    "fotoCredito": "CC BY-SA 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de mango",
      "1/2 taza de avena",
      "1 taza de leche descremada",
      "1/2 taza de yogur griego",
      "Hielo al gusto"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Licúa 1 minuto hasta que quede parejo.",
      "Sirve en un vaso grande y toma de inmediato."
    ],
    "kcal": 395,
    "proteina": 23,
    "carbohidratos": 67,
    "grasas": 4,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "licuado-verde-con-espinaca",
    "nombre": "Licuado verde con espinaca",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "1 taza de espinaca",
      "1 plátano",
      "1 taza de piña",
      "1 taza de leche de almendra",
      "1 cda de chía"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Licúa 1 minuto hasta que quede parejo.",
      "Sirve en un vaso grande y toma de inmediato."
    ],
    "kcal": 320,
    "proteina": 6,
    "carbohidratos": 57,
    "grasas": 8,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "licuado-de-cacao-y-platano",
    "nombre": "Licuado de cacao y plátano",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Smoothie_(2580641628).jpg/960px-Smoothie_(2580641628).jpg",
    "fotoCredito": "CC BY-SA 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 plátano",
      "1 cda de cacao",
      "1 taza de leche descremada",
      "1/2 taza de avena",
      "1 cda de crema de cacahuate"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Licúa 1 minuto hasta que quede parejo.",
      "Sirve en un vaso grande y toma de inmediato."
    ],
    "kcal": 475,
    "proteina": 19,
    "carbohidratos": 72,
    "grasas": 12,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "licuado-de-cafe-y-platano",
    "nombre": "Licuado de café y plátano",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Chocolate_Green_Smoothie_Bowl.jpg/960px-Chocolate_Green_Smoothie_Bowl.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de café frío",
      "1 plátano",
      "1 taza de leche descremada",
      "1/2 taza de avena",
      "1 cdita de miel"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Licúa 1 minuto hasta que quede parejo.",
      "Sirve en un vaso grande y toma de inmediato."
    ],
    "kcal": 380,
    "proteina": 14,
    "carbohidratos": 72,
    "grasas": 4,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "licuado-de-papaya-y-yogur",
    "nombre": "Licuado de papaya y yogur",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Banana_smoothie_with_weetbix.jpeg/960px-Banana_smoothie_with_weetbix.jpeg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de papaya",
      "3/4 de taza de yogur griego",
      "1 taza de leche descremada",
      "1/4 de taza de avena",
      "Hielo al gusto"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Licúa 1 minuto hasta que quede parejo.",
      "Sirve en un vaso grande y toma de inmediato."
    ],
    "kcal": 320,
    "proteina": 29,
    "carbohidratos": 47,
    "grasas": 2,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "licuado-de-manzana-y-canela",
    "nombre": "Licuado de manzana y canela",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Smoothie_do_not_use.JPG/960px-Smoothie_do_not_use.JPG",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "1 manzana sin semillas",
      "1/2 taza de avena",
      "1 taza de leche descremada",
      "1/2 taza de yogur griego",
      "Canela al gusto"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Licúa 1 minuto hasta que quede parejo.",
      "Sirve en un vaso grande y toma de inmediato."
    ],
    "kcal": 390,
    "proteina": 22,
    "carbohidratos": 67,
    "grasas": 4,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "licuado-de-frutos-rojos",
    "nombre": "Licuado de frutos rojos",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Smoothie_C_IMG_9650.JPG/960px-Smoothie_C_IMG_9650.JPG",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1/2 taza de frutos rojos",
      "1/2 taza de fresas",
      "3/4 de taza de yogur griego",
      "1 taza de leche descremada",
      "1 cda de chía"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Licúa 1 minuto hasta que quede parejo.",
      "Sirve en un vaso grande y toma de inmediato."
    ],
    "kcal": 340,
    "proteina": 29,
    "carbohidratos": 45,
    "grasas": 5,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "licuado-de-vainilla-y-avena",
    "nombre": "Licuado de vainilla y avena",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Vegan_Papaya_Peach_Smoothie_(4464087422).jpg/960px-Vegan_Papaya_Peach_Smoothie_(4464087422).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1/2 taza de avena",
      "1 taza de leche descremada",
      "3/4 de taza de yogur griego",
      "1/2 plátano",
      "Vainilla y hielo al gusto"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Licúa 1 minuto hasta que quede parejo.",
      "Sirve en un vaso grande y toma de inmediato."
    ],
    "kcal": 390,
    "proteina": 31,
    "carbohidratos": 59,
    "grasas": 4,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "tostada-de-aguacate-y-huevo",
    "nombre": "Tostada de aguacate y huevo",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "1 rebanada de pan integral tostado",
      "1/3 de aguacate",
      "1 huevo estrellado",
      "1/2 jitomate en rebanadas"
    ],
    "preparacion": [
      "Prepara la base: tuesta el pan si la receta lo pide.",
      "Pon los ingredientes encima en el orden de la lista.",
      "Sirve y come de inmediato."
    ],
    "kcal": 260,
    "proteina": 12,
    "carbohidratos": 24,
    "grasas": 13,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "tostada-de-atun",
    "nombre": "Tostada de atún",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Tuna_salad_001.jpg/960px-Tuna_salad_001.jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 rebanada de pan integral tostado",
      "1 lata de atún en agua",
      "1/2 jitomate en cubitos",
      "1/4 de cebolla picada",
      "Limón y sal al gusto"
    ],
    "preparacion": [
      "Prepara la base: tuesta el pan si la receta lo pide.",
      "Pon los ingredientes encima en el orden de la lista.",
      "Sirve y come de inmediato."
    ],
    "kcal": 240,
    "proteina": 34,
    "carbohidratos": 21,
    "grasas": 2,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "pan-con-queso-cottage-y-fresa",
    "nombre": "Pan con queso cottage y fresa",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "1 rebanada de pan integral",
      "1/2 taza de queso cottage",
      "1/2 taza de fresas en rebanadas",
      "1 cdita de miel"
    ],
    "preparacion": [
      "Prepara la base: tuesta el pan si la receta lo pide.",
      "Pon los ingredientes encima en el orden de la lista.",
      "Sirve y come de inmediato."
    ],
    "kcal": 265,
    "proteina": 19,
    "carbohidratos": 38,
    "grasas": 4,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "pan-con-crema-de-cacahuate-y-platano",
    "nombre": "Pan con crema de cacahuate y plátano",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Home_made_bread_and_soup%2C_Omagh_-_geograph.org.uk_-_1073417.jpg/960px-Home_made_bread_and_soup%2C_Omagh_-_geograph.org.uk_-_1073417.jpg",
    "fotoCredito": "CC BY-SA 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 rebanada de pan integral",
      "1 cda de crema de cacahuate",
      "1/2 plátano en rodajas",
      "Canela al gusto"
    ],
    "preparacion": [
      "Prepara la base: tuesta el pan si la receta lo pide.",
      "Pon los ingredientes encima en el orden de la lista.",
      "Sirve y come de inmediato."
    ],
    "kcal": 300,
    "proteina": 9,
    "carbohidratos": 45,
    "grasas": 9,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "sandwich-de-jamon-y-queso-panela",
    "nombre": "Sándwich de jamón y queso panela",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Avocado_lemon_toast.JPG/960px-Avocado_lemon_toast.JPG",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "2 rebanadas de pan integral",
      "2 rebanadas de jamón de pavo",
      "30 g de queso panela",
      "2 rebanadas de jitomate",
      "1 hoja de lechuga"
    ],
    "preparacion": [
      "Prepara la base: tuesta el pan si la receta lo pide.",
      "Pon los ingredientes encima en el orden de la lista.",
      "Sirve y come de inmediato."
    ],
    "kcal": 320,
    "proteina": 24,
    "carbohidratos": 37,
    "grasas": 9,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "pan-con-huevo-y-frijoles",
    "nombre": "Pan con huevo y frijoles",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Avocado_Toast_(17347159772).jpg/960px-Avocado_Toast_(17347159772).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 rebanada de pan integral",
      "1 huevo revuelto",
      "1/2 taza de frijoles cocidos",
      "2 cdas de salsa"
    ],
    "preparacion": [
      "Prepara la base: tuesta el pan si la receta lo pide.",
      "Pon los ingredientes encima en el orden de la lista.",
      "Sirve y come de inmediato."
    ],
    "kcal": 275,
    "proteina": 17,
    "carbohidratos": 38,
    "grasas": 7,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "tostada-de-aguacate-y-salmon",
    "nombre": "Tostada de aguacate y salmón",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Avocado_toast_with_lemon%2C_smoked_paprika%2C_and_sesame_seeds.jpg/960px-Avocado_toast_with_lemon%2C_smoked_paprika%2C_and_sesame_seeds.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1 rebanada de pan integral tostado",
      "1/3 de aguacate",
      "30 g de salmón ahumado",
      "Limón al gusto"
    ],
    "preparacion": [
      "Prepara la base: tuesta el pan si la receta lo pide.",
      "Pon los ingredientes encima en el orden de la lista.",
      "Sirve y come de inmediato."
    ],
    "kcal": 215,
    "proteina": 11,
    "carbohidratos": 19,
    "grasas": 11,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "pan-con-requeson-y-miel",
    "nombre": "Pan con requesón y miel",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Avocado_toast_with_eggs_(28508171495).jpg/960px-Avocado_toast_with_eggs_(28508171495).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 rebanada de pan integral",
      "1/2 taza de requesón",
      "1 cdita de miel",
      "15 g de nuez picada"
    ],
    "preparacion": [
      "Prepara la base: tuesta el pan si la receta lo pide.",
      "Pon los ingredientes encima en el orden de la lista.",
      "Sirve y come de inmediato."
    ],
    "kcal": 300,
    "proteina": 18,
    "carbohidratos": 26,
    "grasas": 14,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "hotcakes-de-avena-con-platano",
    "nombre": "Hotcakes de avena con plátano",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse"
    ],
    "foto": "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "1/4 de taza de harina de avena",
      "1 huevo",
      "1/2 taza de leche descremada",
      "1 plátano",
      "1 cdita de miel",
      "1 cdita de aceite"
    ],
    "preparacion": [
      "Licúa la harina de avena, el huevo y la leche.",
      "Agrega 1 plátano a la mezcla.",
      "Cocina los hotcakes en un sartén con el aceite, 2 minutos por lado.",
      "Sirve con la miel. Come de inmediato."
    ],
    "kcal": 430,
    "proteina": 19,
    "carbohidratos": 64,
    "grasas": 11,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "hotcakes-de-avena-con-fresa",
    "nombre": "Hotcakes de avena con fresa",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Breakfast_Pancakes.jpg/960px-Breakfast_Pancakes.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1/4 de taza de harina de avena",
      "1 huevo",
      "1/2 taza de leche descremada",
      "1 taza de fresas",
      "1 cdita de miel",
      "1 cdita de aceite"
    ],
    "preparacion": [
      "Licúa la harina de avena, el huevo y la leche.",
      "Agrega 1 taza de fresas a la mezcla.",
      "Cocina los hotcakes en un sartén con el aceite, 2 minutos por lado.",
      "Sirve con la miel. Come de inmediato."
    ],
    "kcal": 370,
    "proteina": 19,
    "carbohidratos": 49,
    "grasas": 12,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "hotcakes-de-avena-con-manzana-y-canela",
    "nombre": "Hotcakes de avena con manzana y canela",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Banana_pancakes_Gili_Trawangan.JPG/960px-Banana_pancakes_Gili_Trawangan.JPG",
    "fotoCredito": "CC BY 3.0 · Wikimedia Commons",
    "ingredientes": [
      "1/4 de taza de harina de avena",
      "1 huevo",
      "1/2 taza de leche descremada",
      "1 manzana en cubitos",
      "1 cdita de miel",
      "1 cdita de aceite"
    ],
    "preparacion": [
      "Licúa la harina de avena, el huevo y la leche.",
      "Agrega 1 manzana en cubitos a la mezcla.",
      "Cocina los hotcakes en un sartén con el aceite, 2 minutos por lado.",
      "Sirve con la miel. Come de inmediato."
    ],
    "kcal": 420,
    "proteina": 18,
    "carbohidratos": 62,
    "grasas": 11,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "hotcakes-de-avena-con-cacao",
    "nombre": "Hotcakes de avena con cacao",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "1/4 de taza de harina de avena",
      "1 huevo",
      "1/2 taza de leche descremada",
      "1 cda de cacao",
      "1 cdita de miel",
      "1 cdita de aceite"
    ],
    "preparacion": [
      "Licúa la harina de avena, el huevo y la leche.",
      "Agrega 1 cda de cacao a la mezcla.",
      "Cocina los hotcakes en un sartén con el aceite, 2 minutos por lado.",
      "Sirve con la miel. Come de inmediato."
    ],
    "kcal": 335,
    "proteina": 19,
    "carbohidratos": 40,
    "grasas": 12,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "hotcakes-de-avena-con-arandanos",
    "nombre": "Hotcakes de avena con arándanos",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/The_Original_Pancake_House_Southfield_Michigan.JPG/960px-The_Original_Pancake_House_Southfield_Michigan.JPG",
    "fotoCredito": "CC BY 3.0 · Wikimedia Commons",
    "ingredientes": [
      "1/4 de taza de harina de avena",
      "1 huevo",
      "1/2 taza de leche descremada",
      "1/2 taza de arándanos",
      "1 cdita de miel",
      "1 cdita de aceite"
    ],
    "preparacion": [
      "Licúa la harina de avena, el huevo y la leche.",
      "Agrega 1/2 taza de arándanos a la mezcla.",
      "Cocina los hotcakes en un sartén con el aceite, 2 minutos por lado.",
      "Sirve con la miel. Come de inmediato."
    ],
    "kcal": 365,
    "proteina": 18,
    "carbohidratos": 48,
    "grasas": 11,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "hotcakes-de-avena-con-vainilla",
    "nombre": "Hotcakes de avena con vainilla",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Pancakes%2C_Bacon_and_Eggs.jpeg/960px-Pancakes%2C_Bacon_and_Eggs.jpeg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "1/4 de taza de harina de avena",
      "1 huevo",
      "1/2 taza de leche descremada",
      "Vainilla al gusto",
      "1 cdita de miel",
      "1 cdita de aceite"
    ],
    "preparacion": [
      "Licúa la harina de avena, el huevo y la leche.",
      "Agrega vainilla al gusto a la mezcla.",
      "Cocina los hotcakes en un sartén con el aceite, 2 minutos por lado.",
      "Sirve con la miel. Come de inmediato."
    ],
    "kcal": 315,
    "proteina": 18,
    "carbohidratos": 37,
    "grasas": 11,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "chilaquiles-ligeros-con-pollo",
    "nombre": "Chilaquiles ligeros con pollo",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "2 tostadas horneadas en trozos",
      "4 cdas de salsa verde o roja",
      "100 g de pollo cocido deshebrado",
      "1 cda de crema light",
      "1/4 de cebolla picada"
    ],
    "preparacion": [
      "Calienta la salsa en un sartén.",
      "Agrega las tostadas en trozos y mezcla 1 minuto.",
      "Sirve y pon encima 100 g de pollo cocido deshebrado, la crema y la cebolla.",
      "Come de inmediato."
    ],
    "kcal": 345,
    "proteina": 36,
    "carbohidratos": 33,
    "grasas": 8,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "chilaquiles-ligeros-con-huevo",
    "nombre": "Chilaquiles ligeros con huevo",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Mexico.Chilaquiles.01.jpg/960px-Mexico.Chilaquiles.01.jpg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "2 tostadas horneadas en trozos",
      "4 cdas de salsa verde o roja",
      "2 huevos revueltos",
      "1 cda de crema light",
      "1/4 de cebolla picada"
    ],
    "preparacion": [
      "Calienta la salsa en un sartén.",
      "Agrega las tostadas en trozos y mezcla 1 minuto.",
      "Sirve y pon encima 2 huevos revueltos, la crema y la cebolla.",
      "Come de inmediato."
    ],
    "kcal": 330,
    "proteina": 17,
    "carbohidratos": 34,
    "grasas": 14,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "chilaquiles-ligeros-con-frijoles",
    "nombre": "Chilaquiles ligeros con frijoles",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Chilaquiles_Rojos.JPG/960px-Chilaquiles_Rojos.JPG",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "2 tostadas horneadas en trozos",
      "4 cdas de salsa verde o roja",
      "1/2 taza de frijoles cocidos",
      "1 cda de crema light",
      "1/4 de cebolla picada"
    ],
    "preparacion": [
      "Calienta la salsa en un sartén.",
      "Agrega las tostadas en trozos y mezcla 1 minuto.",
      "Sirve y pon encima 1/2 taza de frijoles cocidos, la crema y la cebolla.",
      "Come de inmediato."
    ],
    "kcal": 300,
    "proteina": 12,
    "carbohidratos": 53,
    "grasas": 5,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "chilaquiles-ligeros-con-queso-panela",
    "nombre": "Chilaquiles ligeros con queso panela",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Chilaquiles_in_Mole_Negro.jpg/960px-Chilaquiles_in_Mole_Negro.jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "2 tostadas horneadas en trozos",
      "4 cdas de salsa verde o roja",
      "30 g de queso panela en cubitos",
      "1 cda de crema light",
      "1/4 de cebolla picada"
    ],
    "preparacion": [
      "Calienta la salsa en un sartén.",
      "Agrega las tostadas en trozos y mezcla 1 minuto.",
      "Sirve y pon encima 30 g de queso panela en cubitos, la crema y la cebolla.",
      "Come de inmediato."
    ],
    "kcal": 255,
    "proteina": 10,
    "carbohidratos": 34,
    "grasas": 9,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "chilaquiles-ligeros-con-atun",
    "nombre": "Chilaquiles ligeros con atún",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/01_Chilaquiles_verdes_con_frijoles_chinos.jpg/960px-01_Chilaquiles_verdes_con_frijoles_chinos.jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "2 tostadas horneadas en trozos",
      "4 cdas de salsa verde o roja",
      "1 lata de atún en agua",
      "1 cda de crema light",
      "1/4 de cebolla picada"
    ],
    "preparacion": [
      "Calienta la salsa en un sartén.",
      "Agrega las tostadas en trozos y mezcla 1 minuto.",
      "Sirve y pon encima 1 lata de atún en agua, la crema y la cebolla.",
      "Come de inmediato."
    ],
    "kcal": 310,
    "proteina": 34,
    "carbohidratos": 33,
    "grasas": 5,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "papaya-con-yogur-griego",
    "nombre": "Papaya con yogur griego",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "1 taza de papaya en cubitos",
      "3/4 de taza de yogur griego",
      "1 cda de chía"
    ],
    "preparacion": [
      "Pon la fruta en un tazón.",
      "Agrega la proteína encima.",
      "Añade la chía y come de inmediato."
    ],
    "kcal": 220,
    "proteina": 20,
    "carbohidratos": 26,
    "grasas": 4,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "melon-con-queso-cottage",
    "nombre": "Melón con queso cottage",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Cheese_platter.jpg/960px-Cheese_platter.jpg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de melón en cubitos",
      "1/2 taza de queso cottage",
      "1 cda de chía"
    ],
    "preparacion": [
      "Pon la fruta en un tazón.",
      "Agrega la proteína encima.",
      "Añade la chía y come de inmediato."
    ],
    "kcal": 230,
    "proteina": 17,
    "carbohidratos": 25,
    "grasas": 7,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "sandia-con-queso-panela",
    "nombre": "Sandía con queso panela",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Cheese_plate_-_Thanksgiving_-_Sarah_Stierch_2019.jpg/960px-Cheese_plate_-_Thanksgiving_-_Sarah_Stierch_2019.jpg",
    "fotoCredito": "CC BY 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de sandía en cubitos",
      "30 g de queso panela en cubitos",
      "1 cda de chía"
    ],
    "preparacion": [
      "Pon la fruta en un tazón.",
      "Agrega la proteína encima.",
      "Añade la chía y come de inmediato."
    ],
    "kcal": 185,
    "proteina": 8,
    "carbohidratos": 17,
    "grasas": 9,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "manzana-con-crema-de-cacahuate",
    "nombre": "Manzana con crema de cacahuate",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Fruit_salad_(1).jpg/960px-Fruit_salad_(1).jpg",
    "fotoCredito": "Public domain · Wikimedia Commons",
    "ingredientes": [
      "1 manzana en rebanadas",
      "1 cda de crema de cacahuate",
      "1 cda de chía"
    ],
    "preparacion": [
      "Pon la fruta en un tazón.",
      "Agrega la proteína encima.",
      "Añade la chía y come de inmediato."
    ],
    "kcal": 270,
    "proteina": 7,
    "carbohidratos": 33,
    "grasas": 12,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "pera-con-yogur-griego",
    "nombre": "Pera con yogur griego",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Making_yogurt_in_a_water_bath_(407042017).jpg/960px-Making_yogurt_in_a_water_bath_(407042017).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 pera en cubitos",
      "3/4 de taza de yogur griego",
      "1 cda de chía"
    ],
    "preparacion": [
      "Pon la fruta en un tazón.",
      "Agrega la proteína encima.",
      "Añade la chía y come de inmediato."
    ],
    "kcal": 270,
    "proteina": 20,
    "carbohidratos": 38,
    "grasas": 4,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "pina-con-queso-cottage",
    "nombre": "Piña con queso cottage",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Cheese_(1105942243).jpg/960px-Cheese_(1105942243).jpg",
    "fotoCredito": "CC BY-SA 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de piña en cubitos",
      "1/2 taza de queso cottage",
      "1 cda de chía"
    ],
    "preparacion": [
      "Pon la fruta en un tazón.",
      "Agrega la proteína encima.",
      "Añade la chía y come de inmediato."
    ],
    "kcal": 260,
    "proteina": 17,
    "carbohidratos": 33,
    "grasas": 7,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "tortitas-de-huevo-de-espinaca",
    "nombre": "Tortitas de huevo de espinaca",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "2 huevos",
      "2 claras",
      "1 taza de espinaca picada",
      "1 cdita de aceite",
      "1 tortilla de maíz"
    ],
    "preparacion": [
      "Bate los huevos con las claras.",
      "Agrega 1 taza de espinaca picada y mezcla.",
      "Cocina tortitas pequeñas en el sartén con el aceite, 2 minutos por lado.",
      "Sirve con la tortilla. Come de inmediato."
    ],
    "kcal": 280,
    "proteina": 22,
    "carbohidratos": 14,
    "grasas": 15,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "tortitas-de-huevo-de-champinones",
    "nombre": "Tortitas de huevo de champiñones",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Cheesy_Scrambled_Eggs_(22)_(37562847414).jpg/960px-Cheesy_Scrambled_Eggs_(22)_(37562847414).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos",
      "2 claras",
      "1 taza de champiñones picados",
      "1 cdita de aceite",
      "1 tortilla de maíz"
    ],
    "preparacion": [
      "Bate los huevos con las claras.",
      "Agrega 1 taza de champiñones picados y mezcla.",
      "Cocina tortitas pequeñas en el sartén con el aceite, 2 minutos por lado.",
      "Sirve con la tortilla. Come de inmediato."
    ],
    "kcal": 300,
    "proteina": 24,
    "carbohidratos": 16,
    "grasas": 16,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "tortitas-de-huevo-de-jamon-de-pavo",
    "nombre": "Tortitas de huevo de jamón de pavo",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Cheesy_Scrambled_Eggs_(20)_(38273961731).jpg/960px-Cheesy_Scrambled_Eggs_(20)_(38273961731).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos",
      "2 claras",
      "2 rebanadas de jamón de pavo picado",
      "1 cdita de aceite",
      "1 tortilla de maíz"
    ],
    "preparacion": [
      "Bate los huevos con las claras.",
      "Agrega 2 rebanadas de jamón de pavo picado y mezcla.",
      "Cocina tortitas pequeñas en el sartén con el aceite, 2 minutos por lado.",
      "Sirve con la tortilla. Come de inmediato."
    ],
    "kcal": 325,
    "proteina": 30,
    "carbohidratos": 14,
    "grasas": 17,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "tortitas-de-huevo-de-calabacita",
    "nombre": "Tortitas de huevo de calabacita",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Cheesy_Scrambled_Eggs_(18)_(24403182848).jpg/960px-Cheesy_Scrambled_Eggs_(18)_(24403182848).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos",
      "2 claras",
      "1 calabacita rallada",
      "1 cdita de aceite",
      "1 tortilla de maíz"
    ],
    "preparacion": [
      "Bate los huevos con las claras.",
      "Agrega 1 calabacita rallada y mezcla.",
      "Cocina tortitas pequeñas en el sartén con el aceite, 2 minutos por lado.",
      "Sirve con la tortilla. Come de inmediato."
    ],
    "kcal": 315,
    "proteina": 23,
    "carbohidratos": 20,
    "grasas": 16,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "tortitas-de-huevo-de-queso-panela",
    "nombre": "Tortitas de huevo de queso panela",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Cheesy_Scrambled_Eggs_(16)_(38219249386).jpg/960px-Cheesy_Scrambled_Eggs_(16)_(38219249386).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos",
      "2 claras",
      "30 g de queso panela rallado",
      "1 cdita de aceite",
      "1 tortilla de maíz"
    ],
    "preparacion": [
      "Bate los huevos con las claras.",
      "Agrega 30 g de queso panela rallado y mezcla.",
      "Cocina tortitas pequeñas en el sartén con el aceite, 2 minutos por lado.",
      "Sirve con la tortilla. Come de inmediato."
    ],
    "kcal": 340,
    "proteina": 26,
    "carbohidratos": 14,
    "grasas": 20,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "omelette-de-espinaca-y-queso-panela",
    "nombre": "Omelette de espinaca y queso panela",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Cheesy_Scrambled_Eggs_(15)_(38242286472).jpg/960px-Cheesy_Scrambled_Eggs_(15)_(38242286472).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos",
      "1 taza de espinaca",
      "30 g de queso panela",
      "1 cdita de aceite"
    ],
    "preparacion": [
      "Bate los huevos en un tazón.",
      "Calienta el aceite y agrega 1 taza de espinaca y 30 g de queso panela.",
      "Vacía el huevo, cocina 2 minutos y dobla por la mitad.",
      "Sirve de inmediato."
    ],
    "kcal": 260,
    "proteina": 18,
    "carbohidratos": 3,
    "grasas": 20,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "omelette-de-champinones",
    "nombre": "Omelette de champiñones",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Cheesy_Scrambled_Eggs_(14)_(38242290212).jpg/960px-Cheesy_Scrambled_Eggs_(14)_(38242290212).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos",
      "1 taza de champiñones",
      "1 cdita de aceite"
    ],
    "preparacion": [
      "Bate los huevos en un tazón.",
      "Calienta el aceite y agrega 1 taza de champiñones.",
      "Vacía el huevo, cocina 2 minutos y dobla por la mitad.",
      "Sirve de inmediato."
    ],
    "kcal": 210,
    "proteina": 15,
    "carbohidratos": 4,
    "grasas": 15,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "omelette-de-jamon-y-queso-panela",
    "nombre": "Omelette de jamón y queso panela",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Cheesy_Scrambled_Eggs_(17)_(24403186088).jpg/960px-Cheesy_Scrambled_Eggs_(17)_(24403186088).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos",
      "2 rebanadas de jamón de pavo",
      "30 g de queso panela",
      "1 cdita de aceite"
    ],
    "preparacion": [
      "Bate los huevos en un tazón.",
      "Calienta el aceite y agrega 2 rebanadas de jamón de pavo y 30 g de queso panela.",
      "Vacía el huevo, cocina 2 minutos y dobla por la mitad.",
      "Sirve de inmediato."
    ],
    "kcal": 305,
    "proteina": 26,
    "carbohidratos": 3,
    "grasas": 21,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "omelette-de-verduras",
    "nombre": "Omelette de verduras",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Cheesy_Scrambled_Eggs_(11)_(26497840479).jpg/960px-Cheesy_Scrambled_Eggs_(11)_(26497840479).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos",
      "1/2 calabacita en cubitos",
      "1/2 jitomate en cubitos",
      "1 cdita de aceite"
    ],
    "preparacion": [
      "Bate los huevos en un tazón.",
      "Calienta el aceite y agrega 1/2 calabacita en cubitos y 1/2 jitomate en cubitos.",
      "Vacía el huevo, cocina 2 minutos y dobla por la mitad.",
      "Sirve de inmediato."
    ],
    "kcal": 245,
    "proteina": 15,
    "carbohidratos": 12,
    "grasas": 15,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "omelette-de-claras-y-espinaca",
    "nombre": "Omelette de claras y espinaca",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Cheesy_Scrambled_Eggs_(9)_(26497859069).jpg/960px-Cheesy_Scrambled_Eggs_(9)_(26497859069).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "4 claras",
      "1 taza de espinaca",
      "1 cdita de aceite"
    ],
    "preparacion": [
      "Bate los huevos en un tazón.",
      "Calienta el aceite y agrega 1 taza de espinaca.",
      "Vacía el huevo, cocina 2 minutos y dobla por la mitad.",
      "Sirve de inmediato."
    ],
    "kcal": 110,
    "proteina": 15,
    "carbohidratos": 2,
    "grasas": 5,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "tacos-de-huevo-con-nopales",
    "nombre": "Tacos de huevo con nopales",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Taco_plate_with_lengua_(left)_and_pastor._-Mexican_-tacos_-oalland_-lengua_-pastor_(15848356933).jpg/960px-Taco_plate_with_lengua_(left)_and_pastor._-Mexican_-tacos_-oalland_-lengua_-pastor_(15848356933).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos revueltos",
      "1 nopal en tiras",
      "2 tortillas de maíz",
      "2 cdas de salsa"
    ],
    "preparacion": [
      "Cocina el nopal en un sartén 3 minutos.",
      "Agrega el huevo y revuelve hasta que cuaje.",
      "Sirve en las tortillas con la salsa."
    ],
    "kcal": 285,
    "proteina": 16,
    "carbohidratos": 30,
    "grasas": 11,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "tacos-de-huevo-con-frijoles",
    "nombre": "Tacos de huevo con frijoles",
    "comida": "desayuno",
    "objetivos": [
      "mantenerse",
      "ganar"
    ],
    "foto": "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "2 huevos revueltos",
      "1/2 taza de frijoles cocidos",
      "2 tortillas de maíz",
      "30 g de queso panela rallado"
    ],
    "preparacion": [
      "Calienta los frijoles.",
      "Revuelve los huevos en un sartén.",
      "Sirve en las tortillas con los frijoles y el queso."
    ],
    "kcal": 445,
    "proteina": 27,
    "carbohidratos": 46,
    "grasas": 17,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "pollo-a-la-plancha-con-arroz-y-brocoli",
    "nombre": "Pollo a la plancha con arroz y brócoli",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "150 g de pechuga de pollo",
      "1/2 taza de arroz cocido",
      "1 taza de brócoli al vapor",
      "1 cdita de aceite",
      "Sal, ajo y limón al gusto"
    ],
    "preparacion": [
      "Sazona el pollo con sal, ajo y limón.",
      "Ásalo en un sartén con el aceite, 5 minutos por lado.",
      "Sirve con 1/2 taza de arroz cocido y 1 taza de brócoli al vapor.",
      "Come de inmediato."
    ],
    "kcal": 445,
    "proteina": 52,
    "carbohidratos": 34,
    "grasas": 11,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "pollo-a-la-plancha-con-ensalada",
    "nombre": "Pollo a la plancha con ensalada",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "150 g de pechuga de pollo",
      "1 taza de lechuga",
      "1 jitomate en rebanadas",
      "1 cdita de aceite",
      "Sal, ajo y limón al gusto"
    ],
    "preparacion": [
      "Sazona el pollo con sal, ajo y limón.",
      "Ásalo en un sartén con el aceite, 5 minutos por lado.",
      "Sirve con 1 taza de lechuga y 1 jitomate en rebanadas.",
      "Come de inmediato."
    ],
    "kcal": 305,
    "proteina": 48,
    "carbohidratos": 5,
    "grasas": 10,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "pollo-a-la-plancha-con-calabacita",
    "nombre": "Pollo a la plancha con calabacita",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "150 g de pechuga de pollo",
      "1 calabacita en rodajas",
      "1 cdita de aceite",
      "Sal, ajo y limón al gusto"
    ],
    "preparacion": [
      "Sazona el pollo con sal, ajo y limón.",
      "Ásalo en un sartén con el aceite, 5 minutos por lado.",
      "Sirve con 1 calabacita en rodajas.",
      "Come de inmediato."
    ],
    "kcal": 315,
    "proteina": 49,
    "carbohidratos": 7,
    "grasas": 10,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "pollo-a-la-plancha-con-papa",
    "nombre": "Pollo a la plancha con papa",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Chicken_makhani.jpg/960px-Chicken_makhani.jpg",
    "fotoCredito": "CC BY-SA 2.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pechuga de pollo",
      "1 papa cocida en cubos",
      "1 cdita de aceite",
      "Sal, ajo y limón al gusto"
    ],
    "preparacion": [
      "Sazona el pollo con sal, ajo y limón.",
      "Ásalo en un sartén con el aceite, 5 minutos por lado.",
      "Sirve con 1 papa cocida en cubos.",
      "Come de inmediato."
    ],
    "kcal": 410,
    "proteina": 50,
    "carbohidratos": 30,
    "grasas": 10,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "pollo-a-la-plancha-con-camote",
    "nombre": "Pollo a la plancha con camote",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Chickens_in_market.jpg/960px-Chickens_in_market.jpg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pechuga de pollo",
      "1 camote en cubos",
      "1 cdita de aceite",
      "Sal, ajo y limón al gusto"
    ],
    "preparacion": [
      "Sazona el pollo con sal, ajo y limón.",
      "Ásalo en un sartén con el aceite, 5 minutos por lado.",
      "Sirve con 1 camote en cubos.",
      "Come de inmediato."
    ],
    "kcal": 390,
    "proteina": 49,
    "carbohidratos": 26,
    "grasas": 10,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "pollo-a-la-plancha-con-elote",
    "nombre": "Pollo a la plancha con elote",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "150 g de pechuga de pollo",
      "1 elote",
      "1 cdita de aceite",
      "Sal, ajo y limón al gusto"
    ],
    "preparacion": [
      "Sazona el pollo con sal, ajo y limón.",
      "Ásalo en un sartén con el aceite, 5 minutos por lado.",
      "Sirve con 1 elote.",
      "Come de inmediato."
    ],
    "kcal": 395,
    "proteina": 50,
    "carbohidratos": 24,
    "grasas": 11,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "pollo-a-la-plancha-con-frijoles",
    "nombre": "Pollo a la plancha con frijoles",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Chicken_February_2009-1.jpg/960px-Chicken_February_2009-1.jpg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pechuga de pollo",
      "1/2 taza de frijoles cocidos",
      "1 cdita de aceite",
      "Sal, ajo y limón al gusto"
    ],
    "preparacion": [
      "Sazona el pollo con sal, ajo y limón.",
      "Ásalo en un sartén con el aceite, 5 minutos por lado.",
      "Sirve con 1/2 taza de frijoles cocidos.",
      "Come de inmediato."
    ],
    "kcal": 390,
    "proteina": 54,
    "carbohidratos": 20,
    "grasas": 10,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "pollo-a-la-plancha-con-pasta",
    "nombre": "Pollo a la plancha con pasta",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://images.unsplash.com/photo-1598866594230-a7c12756260f?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "150 g de pechuga de pollo",
      "1 taza de pasta cocida",
      "1 cdita de aceite",
      "Sal, ajo y limón al gusto"
    ],
    "preparacion": [
      "Sazona el pollo con sal, ajo y limón.",
      "Ásalo en un sartén con el aceite, 5 minutos por lado.",
      "Sirve con 1 taza de pasta cocida.",
      "Come de inmediato."
    ],
    "kcal": 470,
    "proteina": 54,
    "carbohidratos": 40,
    "grasas": 11,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "pollo-a-la-plancha-con-verduras-salteadas",
    "nombre": "Pollo a la plancha con verduras salteadas",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Ayam_kampung_free_range_chicken_meat_Indonesia.JPG/960px-Ayam_kampung_free_range_chicken_meat_Indonesia.JPG",
    "fotoCredito": "CC BY 3.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pechuga de pollo",
      "1 zanahoria en tiras",
      "1 calabacita en tiras",
      "1 cdita de aceite",
      "Sal, ajo y limón al gusto"
    ],
    "preparacion": [
      "Sazona el pollo con sal, ajo y limón.",
      "Ásalo en un sartén con el aceite, 5 minutos por lado.",
      "Sirve con 1 zanahoria en tiras y 1 calabacita en tiras.",
      "Come de inmediato."
    ],
    "kcal": 350,
    "proteina": 50,
    "carbohidratos": 14,
    "grasas": 11,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "pollo-a-la-plancha-con-champinones",
    "nombre": "Pollo a la plancha con champiñones",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Feral_Chickens_at_Chicken_roundabout_-_geograph.org.uk_-_1714813.jpg/960px-Feral_Chickens_at_Chicken_roundabout_-_geograph.org.uk_-_1714813.jpg",
    "fotoCredito": "CC BY-SA 2.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pechuga de pollo",
      "1 taza de champiñones",
      "1 cdita de aceite",
      "Sal, ajo y limón al gusto"
    ],
    "preparacion": [
      "Sazona el pollo con sal, ajo y limón.",
      "Ásalo en un sartén con el aceite, 5 minutos por lado.",
      "Sirve con 1 taza de champiñones.",
      "Come de inmediato."
    ],
    "kcal": 300,
    "proteina": 50,
    "carbohidratos": 3,
    "grasas": 10,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "pollo-a-la-plancha-con-espinacas",
    "nombre": "Pollo a la plancha con espinacas",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Chicken_Egg_without_Eggshell_5859.jpg/960px-Chicken_Egg_without_Eggshell_5859.jpg",
    "fotoCredito": "CC BY 3.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pechuga de pollo",
      "1 taza de espinaca",
      "1 cdita de aceite",
      "Sal, ajo y limón al gusto"
    ],
    "preparacion": [
      "Sazona el pollo con sal, ajo y limón.",
      "Ásalo en un sartén con el aceite, 5 minutos por lado.",
      "Sirve con 1 taza de espinaca.",
      "Come de inmediato."
    ],
    "kcal": 285,
    "proteina": 48,
    "carbohidratos": 1,
    "grasas": 10,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "pollo-a-la-plancha-con-zanahoria",
    "nombre": "Pollo a la plancha con zanahoria",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://images.unsplash.com/photo-1562967914-608f82629710?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "150 g de pechuga de pollo",
      "1 zanahoria en tiras",
      "1 cdita de aceite",
      "Sal, ajo y limón al gusto"
    ],
    "preparacion": [
      "Sazona el pollo con sal, ajo y limón.",
      "Ásalo en un sartén con el aceite, 5 minutos por lado.",
      "Sirve con 1 zanahoria en tiras.",
      "Come de inmediato."
    ],
    "kcal": 310,
    "proteina": 48,
    "carbohidratos": 7,
    "grasas": 10,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "tacos-de-pollo-al-pastor-light",
    "nombre": "Tacos de pollo al pastor light",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Turkey_tacos_at_Punto_y_Coma.jpg/960px-Turkey_tacos_at_Punto_y_Coma.jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "100 g de pollo en tiras",
      "2 tortillas de maíz",
      "1/2 taza de piña en cubitos",
      "1/4 de cebolla picada",
      "Salsa al gusto"
    ],
    "preparacion": [
      "Cocina el pollo a la plancha con sal y limón.",
      "Arma los tacos o el bowl con los demás ingredientes.",
      "Sirve y come de inmediato."
    ],
    "kcal": 380,
    "proteina": 35,
    "carbohidratos": 48,
    "grasas": 5,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "tacos-de-pollo-con-aguacate",
    "nombre": "Tacos de pollo con aguacate",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Tacos_2.jpg/960px-Tacos_2.jpg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "100 g de pollo en tiras",
      "2 tortillas de maíz",
      "1/3 de aguacate",
      "1/2 jitomate en cubitos"
    ],
    "preparacion": [
      "Cocina el pollo a la plancha con sal y limón.",
      "Arma los tacos o el bowl con los demás ingredientes.",
      "Sirve y come de inmediato."
    ],
    "kcal": 380,
    "proteina": 36,
    "carbohidratos": 32,
    "grasas": 12,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "bowl-de-pollo-y-arroz",
    "nombre": "Bowl de pollo y arroz",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "150 g de pollo a la plancha",
      "1/2 taza de arroz cocido",
      "1 taza de brócoli al vapor",
      "1 zanahoria rallada"
    ],
    "preparacion": [
      "Cocina el pollo a la plancha con sal y limón.",
      "Arma los tacos o el bowl con los demás ingredientes.",
      "Sirve y come de inmediato."
    ],
    "kcal": 435,
    "proteina": 53,
    "carbohidratos": 41,
    "grasas": 7,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "bowl-de-pollo-y-quinoa",
    "nombre": "Bowl de pollo y quinoa",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "150 g de pollo a la plancha",
      "1/2 taza de quinoa cocida",
      "1 taza de espinaca",
      "1 jitomate en cubitos"
    ],
    "preparacion": [
      "Cocina el pollo a la plancha con sal y limón.",
      "Arma los tacos o el bowl con los demás ingredientes.",
      "Sirve y come de inmediato."
    ],
    "kcal": 380,
    "proteina": 53,
    "carbohidratos": 25,
    "grasas": 8,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "tacos-dorados-de-pollo-light",
    "nombre": "Tacos dorados de pollo light",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Mi_Amigo's_Mexican_Grill_-_beef_tacos_(32963027705).jpg/960px-Mi_Amigo's_Mexican_Grill_-_beef_tacos_(32963027705).jpg",
    "fotoCredito": "CC BY-SA 2.0 · Wikimedia Commons",
    "ingredientes": [
      "100 g de pollo deshebrado",
      "2 tortillas de maíz",
      "1 taza de lechuga picada",
      "1 cda de crema light",
      "2 cdas de salsa"
    ],
    "preparacion": [
      "Cocina el pollo a la plancha con sal y limón.",
      "Arma los tacos o el bowl con los demás ingredientes.",
      "Sirve y come de inmediato."
    ],
    "kcal": 315,
    "proteina": 35,
    "carbohidratos": 28,
    "grasas": 7,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "bowl-de-pollo-y-frijoles",
    "nombre": "Bowl de pollo y frijoles",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "ganar"
    ],
    "foto": "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "150 g de pollo a la plancha",
      "1/2 taza de frijoles cocidos",
      "1/2 taza de arroz cocido",
      "1/3 de aguacate"
    ],
    "preparacion": [
      "Cocina el pollo a la plancha con sal y limón.",
      "Arma los tacos o el bowl con los demás ingredientes.",
      "Sirve y come de inmediato."
    ],
    "kcal": 535,
    "proteina": 57,
    "carbohidratos": 47,
    "grasas": 13,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "bowl-de-pollo-y-camote",
    "nombre": "Bowl de pollo y camote",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Gali%C3%B1a_-_Gallina_-_Chicken_-_Gallus_gallus_domesticus_-_01.jpg/960px-Gali%C3%B1a_-_Gallina_-_Chicken_-_Gallus_gallus_domesticus_-_01.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pollo a la plancha",
      "1 camote en cubos",
      "1 taza de brócoli al vapor",
      "Limón al gusto"
    ],
    "preparacion": [
      "Cocina el pollo a la plancha con sal y limón.",
      "Arma los tacos o el bowl con los demás ingredientes.",
      "Sirve y come de inmediato."
    ],
    "kcal": 415,
    "proteina": 52,
    "carbohidratos": 37,
    "grasas": 6,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "tacos-de-pollo-con-frijoles",
    "nombre": "Tacos de pollo con frijoles",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Puesto_de_tacos_b%26w.jpg/960px-Puesto_de_tacos_b%26w.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "100 g de pollo en tiras",
      "1/2 taza de frijoles cocidos",
      "2 tortillas de maíz",
      "30 g de queso panela rallado"
    ],
    "preparacion": [
      "Cocina el pollo a la plancha con sal y limón.",
      "Arma los tacos o el bowl con los demás ingredientes.",
      "Sirve y come de inmediato."
    ],
    "kcal": 460,
    "proteina": 46,
    "carbohidratos": 45,
    "grasas": 11,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "bistec-de-res-a-la-plancha",
    "nombre": "Bistec de res a la plancha",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "150 g de bistec de res",
      "Sal y limón al gusto",
      "1 taza de lechuga",
      "1 jitomate en rebanadas",
      "1/2 pepino en rodajas"
    ],
    "preparacion": [
      "Cocina la res con sal, a la plancha o en su jugo.",
      "Prepara el acompañamiento.",
      "Sirve todo junto y come de inmediato."
    ],
    "kcal": 285,
    "proteina": 44,
    "carbohidratos": 7,
    "grasas": 9,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "picadillo-de-res-light",
    "nombre": "Picadillo de res light",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "100 g de carne molida de res",
      "1 jitomate picado",
      "1/4 de cebolla picada",
      "1 papa en cubos",
      "1 zanahoria en cubitos",
      "1/2 taza de arroz cocido"
    ],
    "preparacion": [
      "Cocina la res con sal, a la plancha o en su jugo.",
      "Prepara el acompañamiento.",
      "Sirve todo junto y come de inmediato."
    ],
    "kcal": 470,
    "proteina": 35,
    "carbohidratos": 66,
    "grasas": 7,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "albondigas-de-res-en-salsa",
    "nombre": "Albóndigas de res en salsa",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Steak_and_fries.jpeg/960px-Steak_and_fries.jpeg",
    "fotoCredito": "CC BY-SA 2.0 · Wikimedia Commons",
    "ingredientes": [
      "100 g de carne molida de res",
      "2 jitomates para la salsa",
      "1/4 de cebolla",
      "1/2 taza de arroz cocido"
    ],
    "preparacion": [
      "Cocina la res con sal, a la plancha o en su jugo.",
      "Prepara el acompañamiento.",
      "Sirve todo junto y come de inmediato."
    ],
    "kcal": 325,
    "proteina": 32,
    "carbohidratos": 33,
    "grasas": 7,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "fajitas-de-res-con-pimiento",
    "nombre": "Fajitas de res con pimiento",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "150 g de res en tiras",
      "1/2 pimiento en tiras",
      "1/4 de cebolla en tiras",
      "2 tortillas de maíz"
    ],
    "preparacion": [
      "Cocina la res con sal, a la plancha o en su jugo.",
      "Prepara el acompañamiento.",
      "Sirve todo junto y come de inmediato."
    ],
    "kcal": 395,
    "proteina": 46,
    "carbohidratos": 30,
    "grasas": 10,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "caldo-de-res-con-verduras",
    "nombre": "Caldo de res con verduras",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "100 g de res en trozos",
      "1 zanahoria en rodajas",
      "1 papa en cubos",
      "1/2 chayote en cubos",
      "1 calabacita en cubos"
    ],
    "preparacion": [
      "Cocina la res con sal, a la plancha o en su jugo.",
      "Prepara el acompañamiento.",
      "Sirve todo junto y come de inmediato."
    ],
    "kcal": 395,
    "proteina": 35,
    "carbohidratos": 49,
    "grasas": 7,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "carne-asada-con-papas-light",
    "nombre": "Carne asada con papas light",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Reindeer_steak_2.jpg/960px-Reindeer_steak_2.jpg",
    "fotoCredito": "CC BY-SA 2.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de res asada",
      "1 papa asada en cubos",
      "Sal y limón al gusto",
      "1 taza de lechuga",
      "1 jitomate"
    ],
    "preparacion": [
      "Cocina la res con sal, a la plancha o en su jugo.",
      "Prepara el acompañamiento.",
      "Sirve todo junto y come de inmediato."
    ],
    "kcal": 410,
    "proteina": 47,
    "carbohidratos": 35,
    "grasas": 9,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "hamburguesa-casera-de-res",
    "nombre": "Hamburguesa casera de res",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "100 g de carne molida de res",
      "1 pan integral para hamburguesa",
      "2 rebanadas de jitomate",
      "1 hoja de lechuga",
      "30 g de queso panela"
    ],
    "preparacion": [
      "Cocina la res con sal, a la plancha o en su jugo.",
      "Prepara el acompañamiento.",
      "Sirve todo junto y come de inmediato."
    ],
    "kcal": 350,
    "proteina": 39,
    "carbohidratos": 21,
    "grasas": 12,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "filete-de-res-con-ensalada",
    "nombre": "Filete de res con ensalada",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Essen_Steak_01_(RaBoe).jpg/960px-Essen_Steak_01_(RaBoe).jpg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de filete de res",
      "1 taza de lechuga",
      "1 jitomate",
      "1/3 de aguacate"
    ],
    "preparacion": [
      "Cocina la res con sal, a la plancha o en su jugo.",
      "Prepara el acompañamiento.",
      "Sirve todo junto y come de inmediato."
    ],
    "kcal": 360,
    "proteina": 45,
    "carbohidratos": 9,
    "grasas": 16,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "res-con-brocoli-salteado",
    "nombre": "Res con brócoli salteado",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Steak%2C_tatarka%2C_hranolky.jpg/960px-Steak%2C_tatarka%2C_hranolky.jpg",
    "fotoCredito": "CC BY 3.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de res en tiras",
      "1 taza de brócoli",
      "1 zanahoria en tiras",
      "1 cdita de aceite",
      "1/2 taza de arroz cocido"
    ],
    "preparacion": [
      "Cocina la res con sal, a la plancha o en su jugo.",
      "Prepara el acompañamiento.",
      "Sirve todo junto y come de inmediato."
    ],
    "kcal": 490,
    "proteina": 49,
    "carbohidratos": 41,
    "grasas": 15,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "res-con-ejotes-y-papa",
    "nombre": "Res con ejotes y papa",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Steak_777.jpg/960px-Steak_777.jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de res en trozos",
      "1 taza de ejotes",
      "1 papa en cubos",
      "1 jitomate picado"
    ],
    "preparacion": [
      "Cocina la res con sal, a la plancha o en su jugo.",
      "Prepara el acompañamiento.",
      "Sirve todo junto y come de inmediato."
    ],
    "kcal": 450,
    "proteina": 48,
    "carbohidratos": 43,
    "grasas": 10,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "tilapia-a-la-plancha-con-ensalada",
    "nombre": "Tilapia a la plancha con ensalada",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "150 g de tilapia",
      "1 taza de lechuga",
      "1 jitomate",
      "Limón y sal al gusto"
    ],
    "preparacion": [
      "Sazona el pescado con sal y limón.",
      "Cocínalo a la plancha, al vapor o en caldo, según la receta.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 170,
    "proteina": 32,
    "carbohidratos": 5,
    "grasas": 2,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "salmon-a-la-plancha-con-brocoli",
    "nombre": "Salmón a la plancha con brócoli",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Savory_Cedar_Salmon%2C_Applebee's.jpg/960px-Savory_Cedar_Salmon%2C_Applebee's.jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "100 g de salmón",
      "1 taza de brócoli al vapor",
      "Limón y sal al gusto"
    ],
    "preparacion": [
      "Sazona el pescado con sal y limón.",
      "Cocínalo a la plancha, al vapor o en caldo, según la receta.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 260,
    "proteina": 26,
    "carbohidratos": 11,
    "grasas": 13,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "atun-sellado-con-ensalada",
    "nombre": "Atún sellado con ensalada",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "150 g de atún fresco",
      "1 taza de lechuga",
      "1/2 pepino",
      "1/3 de aguacate"
    ],
    "preparacion": [
      "Sazona el pescado con sal y limón.",
      "Cocínalo a la plancha, al vapor o en caldo, según la receta.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 280,
    "proteina": 41,
    "carbohidratos": 7,
    "grasas": 10,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "camarones-al-ajillo-con-arroz",
    "nombre": "Camarones al ajillo con arroz",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://images.unsplash.com/photo-1559847844-5315695dadae?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "150 g de camarones",
      "1/2 taza de arroz cocido",
      "1 cdita de aceite",
      "Ajo y limón al gusto"
    ],
    "preparacion": [
      "Sazona el pescado con sal y limón.",
      "Cocínalo a la plancha, al vapor o en caldo, según la receta.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 285,
    "proteina": 32,
    "carbohidratos": 25,
    "grasas": 7,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "ceviche-de-pescado",
    "nombre": "Ceviche de pescado",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "150 g de pescado en cubos",
      "1 jitomate en cubitos",
      "1/4 de cebolla picada",
      "1/3 de aguacate",
      "Limón y sal al gusto"
    ],
    "preparacion": [
      "Sazona el pescado con sal y limón.",
      "Cocínalo a la plancha, al vapor o en caldo, según la receta.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 255,
    "proteina": 32,
    "carbohidratos": 10,
    "grasas": 9,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "pescado-empapelado-con-verduras",
    "nombre": "Pescado empapelado con verduras",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Marinated_Fish_Fillets_5994.JPG/960px-Marinated_Fish_Fillets_5994.JPG",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de tilapia",
      "1 calabacita en rodajas",
      "1 zanahoria en tiras",
      "1 jitomate en rebanadas",
      "Limón al gusto"
    ],
    "preparacion": [
      "Sazona el pescado con sal y limón.",
      "Cocínalo a la plancha, al vapor o en caldo, según la receta.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 235,
    "proteina": 34,
    "carbohidratos": 18,
    "grasas": 3,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "caldo-de-pescado-con-verduras",
    "nombre": "Caldo de pescado con verduras",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/ALBAIK%C2%AE_Fish_Fillet_Meal_(5245098802).jpg/960px-ALBAIK%C2%AE_Fish_Fillet_Meal_(5245098802).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "100 g de pescado en trozos",
      "1 zanahoria",
      "1 papa en cubos",
      "1 jitomate",
      "Limón al gusto"
    ],
    "preparacion": [
      "Sazona el pescado con sal y limón.",
      "Cocínalo a la plancha, al vapor o en caldo, según la receta.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 285,
    "proteina": 25,
    "carbohidratos": 41,
    "grasas": 2,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "filete-de-pescado-con-arroz",
    "nombre": "Filete de pescado con arroz",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Fish_Fillet_Tilapia.jpg/960px-Fish_Fillet_Tilapia.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de filete de pescado",
      "1/2 taza de arroz cocido",
      "1 taza de brócoli al vapor"
    ],
    "preparacion": [
      "Sazona el pescado con sal y limón.",
      "Cocínalo a la plancha, al vapor o en caldo, según la receta.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 310,
    "proteina": 36,
    "carbohidratos": 34,
    "grasas": 3,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "tacos-de-pescado",
    "nombre": "Tacos de pescado",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Mexican_Taco.jpg/960px-Mexican_Taco.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "100 g de pescado a la plancha",
      "2 tortillas de maíz",
      "1 taza de lechuga picada",
      "1/2 jitomate en cubitos",
      "1 cda de crema light"
    ],
    "preparacion": [
      "Sazona el pescado con sal y limón.",
      "Cocínalo a la plancha, al vapor o en caldo, según la receta.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 265,
    "proteina": 25,
    "carbohidratos": 30,
    "grasas": 5,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "pescado-con-verduras-al-vapor",
    "nombre": "Pescado con verduras al vapor",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Fish_fillet.jpg/960px-Fish_fillet.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de mojarra",
      "1 taza de brócoli",
      "1 zanahoria",
      "1 calabacita"
    ],
    "preparacion": [
      "Sazona el pescado con sal y limón.",
      "Cocínalo a la plancha, al vapor o en caldo, según la receta.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 300,
    "proteina": 38,
    "carbohidratos": 25,
    "grasas": 5,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "sardinas-con-ensalada",
    "nombre": "Sardinas con ensalada",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Fried_Fish_Fillet.JPG/960px-Fried_Fish_Fillet.JPG",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "1 lata de sardinas",
      "1 taza de lechuga",
      "1 jitomate",
      "1/4 de cebolla",
      "Limón al gusto"
    ],
    "preparacion": [
      "Sazona el pescado con sal y limón.",
      "Cocínalo a la plancha, al vapor o en caldo, según la receta.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 180,
    "proteina": 22,
    "carbohidratos": 7,
    "grasas": 7,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "trucha-a-la-plancha-con-ejotes",
    "nombre": "Trucha a la plancha con ejotes",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Unfried_Ready_Fish_Fillet_-_Baduria_-_North_24_Parganas_2017-05-10_7931.JPG/960px-Unfried_Ready_Fish_Fillet_-_Baduria_-_North_24_Parganas_2017-05-10_7931.JPG",
    "fotoCredito": "CC BY 3.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de trucha",
      "1 taza de ejotes",
      "Limón y sal al gusto"
    ],
    "preparacion": [
      "Sazona el pescado con sal y limón.",
      "Cocínalo a la plancha, al vapor o en caldo, según la receta.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 245,
    "proteina": 32,
    "carbohidratos": 9,
    "grasas": 9,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "pasta-con-pollo-y-brocoli",
    "nombre": "Pasta con pollo y brócoli",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "1 taza de pasta cocida",
      "100 g de pollo en tiras",
      "1 taza de brócoli",
      "1 jitomate en cubitos"
    ],
    "preparacion": [
      "Cuece la pasta en agua con sal y escúrrela.",
      "Prepara la proteína y las verduras aparte.",
      "Mezcla todo en un tazón y sirve de inmediato."
    ],
    "kcal": 440,
    "proteina": 43,
    "carbohidratos": 55,
    "grasas": 5,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "pasta-con-atun-y-jitomate",
    "nombre": "Pasta con atún y jitomate",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "1 taza de pasta cocida",
      "1 lata de atún en agua",
      "1 jitomate en cubitos",
      "1/4 de cebolla picada"
    ],
    "preparacion": [
      "Cuece la pasta en agua con sal y escúrrela.",
      "Prepara la proteína y las verduras aparte.",
      "Mezcla todo en un tazón y sirve de inmediato."
    ],
    "kcal": 355,
    "proteina": 37,
    "carbohidratos": 46,
    "grasas": 2,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "pasta-con-verduras-salteadas",
    "nombre": "Pasta con verduras salteadas",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Bowtie_pasta_salad_bowl.jpg/960px-Bowtie_pasta_salad_bowl.jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de pasta cocida",
      "1 calabacita",
      "1 zanahoria",
      "1 taza de champiñones",
      "1 cdita de aceite"
    ],
    "preparacion": [
      "Cuece la pasta en agua con sal y escúrrela.",
      "Prepara la proteína y las verduras aparte.",
      "Mezcla todo en un tazón y sirve de inmediato."
    ],
    "kcal": 340,
    "proteina": 13,
    "carbohidratos": 57,
    "grasas": 7,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "pasta-con-camarones",
    "nombre": "Pasta con camarones",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "1 taza de pasta cocida",
      "100 g de camarones",
      "1 jitomate en cubitos",
      "1 cdita de aceite"
    ],
    "preparacion": [
      "Cuece la pasta en agua con sal y escúrrela.",
      "Prepara la proteína y las verduras aparte.",
      "Mezcla todo en un tazón y sirve de inmediato."
    ],
    "kcal": 350,
    "proteina": 28,
    "carbohidratos": 45,
    "grasas": 7,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "pasta-con-res-y-pimiento",
    "nombre": "Pasta con res y pimiento",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Steak_banh_mi_with_spicy_mayonnaise_on_fresh_bread.jpg/960px-Steak_banh_mi_with_spicy_mayonnaise_on_fresh_bread.jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de pasta cocida",
      "100 g de res en tiras",
      "1/2 pimiento en tiras",
      "1 jitomate"
    ],
    "preparacion": [
      "Cuece la pasta en agua con sal y escúrrela.",
      "Prepara la proteína y las verduras aparte.",
      "Mezcla todo en un tazón y sirve de inmediato."
    ],
    "kcal": 405,
    "proteina": 37,
    "carbohidratos": 48,
    "grasas": 7,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "pasta-integral-con-jitomate",
    "nombre": "Pasta integral con jitomate",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Bowtie_pasta_salad_bowl_close-up.jpg/960px-Bowtie_pasta_salad_bowl_close-up.jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de pasta integral cocida",
      "2 jitomates en cubitos",
      "1/4 de cebolla",
      "30 g de queso panela rallado"
    ],
    "preparacion": [
      "Cuece la pasta en agua con sal y escúrrela.",
      "Prepara la proteína y las verduras aparte.",
      "Mezcla todo en un tazón y sirve de inmediato."
    ],
    "kcal": 320,
    "proteina": 14,
    "carbohidratos": 51,
    "grasas": 6,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "pasta-al-pesto-light",
    "nombre": "Pasta al pesto light",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Rose_Pasta.jpg/960px-Rose_Pasta.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de pasta cocida",
      "1 taza de espinaca",
      "1 cdita de aceite",
      "15 g de nuez",
      "30 g de queso panela"
    ],
    "preparacion": [
      "Cuece la pasta en agua con sal y escúrrela.",
      "Prepara la proteína y las verduras aparte.",
      "Mezcla todo en un tazón y sirve de inmediato."
    ],
    "kcal": 410,
    "proteina": 15,
    "carbohidratos": 44,
    "grasas": 20,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "pasta-con-champinones-y-pollo",
    "nombre": "Pasta con champiñones y pollo",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Gali%C3%B1a_-_Gallina_-_Chicken_-_Gallus_gallus_domesticus_-_03.jpg/960px-Gali%C3%B1a_-_Gallina_-_Chicken_-_Gallus_gallus_domesticus_-_03.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de pasta cocida",
      "1 taza de champiñones",
      "100 g de pollo en tiras",
      "1 cda de crema light"
    ],
    "preparacion": [
      "Cuece la pasta en agua con sal y escúrrela.",
      "Prepara la proteína y las verduras aparte.",
      "Mezcla todo en un tazón y sirve de inmediato."
    ],
    "kcal": 405,
    "proteina": 42,
    "carbohidratos": 44,
    "grasas": 7,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "caldo-de-pollo-con-verduras",
    "nombre": "Caldo de pollo con verduras",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Gali%C3%B1a_-_Gallina_-_Chicken_-_Gallus_gallus_domesticus_-_02.jpg/960px-Gali%C3%B1a_-_Gallina_-_Chicken_-_Gallus_gallus_domesticus_-_02.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "100 g de pollo en trozos",
      "1 zanahoria",
      "1 papa en cubos",
      "1 calabacita",
      "1/2 taza de arroz cocido"
    ],
    "preparacion": [
      "Pon todo en una olla con agua suficiente.",
      "Cocina 20 minutos a fuego medio.",
      "Sirve caliente y come de inmediato."
    ],
    "kcal": 470,
    "proteina": 39,
    "carbohidratos": 67,
    "grasas": 5,
    "tiempo": "30 min",
    "porciones": 1
  },
  {
    "id": "sopa-de-verduras-con-pollo",
    "nombre": "Sopa de verduras con pollo",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Chicken-IMG_5803.jpg/960px-Chicken-IMG_5803.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "100 g de pollo deshebrado",
      "1 taza de brócoli",
      "1 zanahoria",
      "1/2 chayote",
      "1/2 elote en rodajas"
    ],
    "preparacion": [
      "Pon todo en una olla con agua suficiente.",
      "Cocina 20 minutos a fuego medio.",
      "Sirve caliente y come de inmediato."
    ],
    "kcal": 400,
    "proteina": 39,
    "carbohidratos": 47,
    "grasas": 6,
    "tiempo": "30 min",
    "porciones": 1
  },
  {
    "id": "sopa-de-lentejas",
    "nombre": "Sopa de lentejas",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Soup_of_Tender_Leaves_of_Jutes.jpg/960px-Soup_of_Tender_Leaves_of_Jutes.jpg",
    "fotoCredito": "CC BY 3.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de lentejas cocidas",
      "1 zanahoria",
      "1 jitomate",
      "1/4 de cebolla",
      "Comino al gusto"
    ],
    "preparacion": [
      "Pon todo en una olla con agua suficiente.",
      "Cocina 20 minutos a fuego medio.",
      "Sirve caliente y come de inmediato."
    ],
    "kcal": 185,
    "proteina": 11,
    "carbohidratos": 33,
    "grasas": 1,
    "tiempo": "30 min",
    "porciones": 1
  },
  {
    "id": "sopa-de-frijol",
    "nombre": "Sopa de frijol",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Black_Bean_Vegetable_Soup_in_Sourdough_Bowl_(4465544569).jpg/960px-Black_Bean_Vegetable_Soup_in_Sourdough_Bowl_(4465544569).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de frijoles cocidos",
      "1 jitomate",
      "1/4 de cebolla",
      "30 g de queso panela",
      "1 tostada horneada en tiras"
    ],
    "preparacion": [
      "Pon todo en una olla con agua suficiente.",
      "Cocina 20 minutos a fuego medio.",
      "Sirve caliente y come de inmediato."
    ],
    "kcal": 280,
    "proteina": 15,
    "carbohidratos": 40,
    "grasas": 7,
    "tiempo": "30 min",
    "porciones": 1
  },
  {
    "id": "caldo-de-res-con-ejotes",
    "nombre": "Caldo de res con ejotes",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Steak_with_Chimichurri_Sauce_(13316528445).jpg/960px-Steak_with_Chimichurri_Sauce_(13316528445).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "100 g de res en trozos",
      "1 zanahoria",
      "1 papa",
      "1/2 chayote",
      "1 taza de ejotes"
    ],
    "preparacion": [
      "Pon todo en una olla con agua suficiente.",
      "Cocina 20 minutos a fuego medio.",
      "Sirve caliente y come de inmediato."
    ],
    "kcal": 400,
    "proteina": 35,
    "carbohidratos": 51,
    "grasas": 7,
    "tiempo": "30 min",
    "porciones": 1
  },
  {
    "id": "sopa-de-pescado",
    "nombre": "Sopa de pescado",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/0390jfFish_fillet_salad_pipino_tomatoes_mangoesfvf_02.jpg/960px-0390jfFish_fillet_salad_pipino_tomatoes_mangoesfvf_02.jpg",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "100 g de pescado en trozos",
      "1 jitomate",
      "1/4 de cebolla",
      "1 zanahoria",
      "Limón al gusto"
    ],
    "preparacion": [
      "Pon todo en una olla con agua suficiente.",
      "Cocina 20 minutos a fuego medio.",
      "Sirve caliente y come de inmediato."
    ],
    "kcal": 160,
    "proteina": 22,
    "carbohidratos": 13,
    "grasas": 2,
    "tiempo": "30 min",
    "porciones": 1
  },
  {
    "id": "sopa-de-garbanzo",
    "nombre": "Sopa de garbanzo",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Black_Bean_Vegetable_Soup_in_Sourdough_Bowl_(4466319394).jpg/960px-Black_Bean_Vegetable_Soup_in_Sourdough_Bowl_(4466319394).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de garbanzos cocidos",
      "1 taza de espinaca",
      "1 jitomate",
      "1/4 de cebolla"
    ],
    "preparacion": [
      "Pon todo en una olla con agua suficiente.",
      "Cocina 20 minutos a fuego medio.",
      "Sirve caliente y come de inmediato."
    ],
    "kcal": 175,
    "proteina": 9,
    "carbohidratos": 29,
    "grasas": 2,
    "tiempo": "30 min",
    "porciones": 1
  },
  {
    "id": "crema-de-brocoli-light",
    "nombre": "Crema de brócoli light",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "2 tazas de brócoli",
      "1 taza de leche descremada",
      "30 g de queso panela",
      "1/4 de cebolla"
    ],
    "preparacion": [
      "Pon todo en una olla con agua suficiente.",
      "Cocina 20 minutos a fuego medio.",
      "Sirve caliente y come de inmediato."
    ],
    "kcal": 290,
    "proteina": 21,
    "carbohidratos": 37,
    "grasas": 7,
    "tiempo": "30 min",
    "porciones": 1
  },
  {
    "id": "crema-de-calabaza",
    "nombre": "Crema de calabaza",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Noodle_Soup_in_Chiang_Rai.jpg/960px-Noodle_Soup_in_Chiang_Rai.jpg",
    "fotoCredito": "CC BY 4.0 · Wikimedia Commons",
    "ingredientes": [
      "2 tazas de calabaza cocida",
      "1 taza de leche descremada",
      "1/4 de cebolla",
      "2 cdas de semilla de calabaza"
    ],
    "preparacion": [
      "Pon todo en una olla con agua suficiente.",
      "Cocina 20 minutos a fuego medio.",
      "Sirve caliente y come de inmediato."
    ],
    "kcal": 265,
    "proteina": 15,
    "carbohidratos": 33,
    "grasas": 8,
    "tiempo": "30 min",
    "porciones": 1
  },
  {
    "id": "caldo-de-camaron",
    "nombre": "Caldo de camarón",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/0390jfFish_fillet_salad_pipino_tomatoes_mangoesfvf_01.jpg/960px-0390jfFish_fillet_salad_pipino_tomatoes_mangoesfvf_01.jpg",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "100 g de camarones",
      "1 jitomate",
      "1/4 de cebolla",
      "1 zanahoria",
      "Limón al gusto"
    ],
    "preparacion": [
      "Pon todo en una olla con agua suficiente.",
      "Cocina 20 minutos a fuego medio.",
      "Sirve caliente y come de inmediato."
    ],
    "kcal": 160,
    "proteina": 22,
    "carbohidratos": 14,
    "grasas": 1,
    "tiempo": "30 min",
    "porciones": 1
  },
  {
    "id": "ensalada-cesar-light-con-pollo",
    "nombre": "Ensalada César light con pollo",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Chicken_head_2.jpg/960px-Chicken_head_2.jpg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pollo a la plancha",
      "2 tazas de lechuga",
      "1 jitomate",
      "30 g de queso panela",
      "1/2 taza de yogur griego para el aderezo"
    ],
    "preparacion": [
      "Lava y pica las verduras.",
      "Cocina la proteína si la receta la lleva caliente.",
      "Mezcla todo en un tazón grande y sirve de inmediato."
    ],
    "kcal": 385,
    "proteina": 62,
    "carbohidratos": 10,
    "grasas": 11,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "ensalada-de-atun",
    "nombre": "Ensalada de atún",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "1 lata de atún en agua",
      "1 taza de lechuga",
      "1 jitomate",
      "1/2 pepino",
      "1/3 de aguacate"
    ],
    "preparacion": [
      "Lava y pica las verduras.",
      "Cocina la proteína si la receta la lleva caliente.",
      "Mezcla todo en un tazón grande y sirve de inmediato."
    ],
    "kcal": 245,
    "proteina": 32,
    "carbohidratos": 11,
    "grasas": 8,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "ensalada-de-garbanzos",
    "nombre": "Ensalada de garbanzos",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Salad_-_Kolkata_2014-02-13_2655.JPG/960px-Salad_-_Kolkata_2014-02-13_2655.JPG",
    "fotoCredito": "CC BY 3.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de garbanzos cocidos",
      "1 jitomate",
      "1/2 pepino",
      "1/4 de cebolla",
      "1 cdita de aceite"
    ],
    "preparacion": [
      "Lava y pica las verduras.",
      "Cocina la proteína si la receta la lleva caliente.",
      "Mezcla todo en un tazón grande y sirve de inmediato."
    ],
    "kcal": 215,
    "proteina": 9,
    "carbohidratos": 30,
    "grasas": 7,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "ensalada-de-lentejas",
    "nombre": "Ensalada de lentejas",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Vegetable_Salad_Cuisine.jpg/960px-Vegetable_Salad_Cuisine.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de lentejas cocidas",
      "1 zanahoria rallada",
      "1 jitomate",
      "1/4 de cebolla",
      "Limón al gusto"
    ],
    "preparacion": [
      "Lava y pica las verduras.",
      "Cocina la proteína si la receta la lleva caliente.",
      "Mezcla todo en un tazón grande y sirve de inmediato."
    ],
    "kcal": 185,
    "proteina": 11,
    "carbohidratos": 33,
    "grasas": 1,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "ensalada-de-salmon",
    "nombre": "Ensalada de salmón",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Durham_Ranger_salmon_fly.jpg/960px-Durham_Ranger_salmon_fly.jpg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "100 g de salmón a la plancha",
      "1 taza de espinaca",
      "1 jitomate",
      "1/3 de aguacate"
    ],
    "preparacion": [
      "Lava y pica las verduras.",
      "Cocina la proteína si la receta la lleva caliente.",
      "Mezcla todo en un tazón grande y sirve de inmediato."
    ],
    "kcal": 310,
    "proteina": 25,
    "carbohidratos": 9,
    "grasas": 19,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "ensalada-de-huevo",
    "nombre": "Ensalada de huevo",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Greek_Salad_from_Thessaloniki.jpg/960px-Greek_Salad_from_Thessaloniki.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos cocidos",
      "1 taza de lechuga",
      "1 jitomate",
      "1 zanahoria rallada",
      "Limón al gusto"
    ],
    "preparacion": [
      "Lava y pica las verduras.",
      "Cocina la proteína si la receta la lleva caliente.",
      "Mezcla todo en un tazón grande y sirve de inmediato."
    ],
    "kcal": 205,
    "proteina": 15,
    "carbohidratos": 13,
    "grasas": 10,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "ensalada-de-pavo",
    "nombre": "Ensalada de pavo",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/GOC_Much_Hadham_049_Chicken_(Gallus_gallus_domesticus)_(14864610797).jpg/960px-GOC_Much_Hadham_049_Chicken_(Gallus_gallus_domesticus)_(14864610797).jpg",
    "fotoCredito": "CC BY-SA 2.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pechuga de pavo",
      "1 taza de lechuga",
      "1 jitomate",
      "1/2 pepino",
      "1 cdita de aceite"
    ],
    "preparacion": [
      "Lava y pica las verduras.",
      "Cocina la proteína si la receta la lleva caliente.",
      "Mezcla todo en un tazón grande y sirve de inmediato."
    ],
    "kcal": 285,
    "proteina": 44,
    "carbohidratos": 7,
    "grasas": 9,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "ensalada-de-quinoa-y-verduras",
    "nombre": "Ensalada de quinoa y verduras",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Keto_Caesar_salad.jpg/960px-Keto_Caesar_salad.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1/2 taza de quinoa cocida",
      "1 taza de brócoli",
      "1 zanahoria",
      "1 jitomate",
      "1/2 taza de garbanzos"
    ],
    "preparacion": [
      "Lava y pica las verduras.",
      "Cocina la proteína si la receta la lleva caliente.",
      "Mezcla todo en un tazón grande y sirve de inmediato."
    ],
    "kcal": 370,
    "proteina": 17,
    "carbohidratos": 64,
    "grasas": 5,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "ensalada-de-pollo-y-manzana",
    "nombre": "Ensalada de pollo y manzana",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Plymouth_Rock_chicken_(Gallus_gallus_domesticus).jpg/960px-Plymouth_Rock_chicken_(Gallus_gallus_domesticus).jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pollo a la plancha",
      "1 manzana en cubitos",
      "1 taza de lechuga",
      "15 g de nuez",
      "1/2 taza de yogur griego"
    ],
    "preparacion": [
      "Lava y pica las verduras.",
      "Cocina la proteína si la receta la lleva caliente.",
      "Mezcla todo en un tazón grande y sirve de inmediato."
    ],
    "kcal": 490,
    "proteina": 58,
    "carbohidratos": 31,
    "grasas": 15,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "ensalada-de-camaron",
    "nombre": "Ensalada de camarón",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/0390jfFish_fillet_salad_pipino_tomatoes_mangoesfvf_03.jpg/960px-0390jfFish_fillet_salad_pipino_tomatoes_mangoesfvf_03.jpg",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de camarones",
      "1 taza de lechuga",
      "1 jitomate",
      "1/3 de aguacate",
      "Limón al gusto"
    ],
    "preparacion": [
      "Lava y pica las verduras.",
      "Cocina la proteína si la receta la lleva caliente.",
      "Mezcla todo en un tazón grande y sirve de inmediato."
    ],
    "kcal": 250,
    "proteina": 33,
    "carbohidratos": 11,
    "grasas": 9,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "ensalada-de-tofu-salteado",
    "nombre": "Ensalada de tofu salteado",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Salad_(4447935276).jpg/960px-Salad_(4447935276).jpg",
    "fotoCredito": "CC BY-SA 2.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de tofu en cubos",
      "1 taza de brócoli",
      "1 zanahoria",
      "1 taza de espinaca",
      "1 cdita de aceite"
    ],
    "preparacion": [
      "Lava y pica las verduras.",
      "Cocina la proteína si la receta la lleva caliente.",
      "Mezcla todo en un tazón grande y sirve de inmediato."
    ],
    "kcal": 260,
    "proteina": 18,
    "carbohidratos": 22,
    "grasas": 11,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "ensalada-de-res",
    "nombre": "Ensalada de res",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Steak_with_Chimichurri_Sauce_(13316522335).jpg/960px-Steak_with_Chimichurri_Sauce_(13316522335).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de res a la plancha en tiras",
      "1 taza de lechuga",
      "1 jitomate",
      "1/4 de cebolla",
      "1/3 de aguacate"
    ],
    "preparacion": [
      "Lava y pica las verduras.",
      "Cocina la proteína si la receta la lleva caliente.",
      "Mezcla todo en un tazón grande y sirve de inmediato."
    ],
    "kcal": 370,
    "proteina": 45,
    "carbohidratos": 11,
    "grasas": 16,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "poke-de-atun",
    "nombre": "Poke de atún",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Tuna_Salad.jpg/960px-Tuna_Salad.jpg",
    "fotoCredito": "CC BY-SA 2.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de atún fresco en cubos",
      "1/2 taza de arroz cocido",
      "1/3 de aguacate",
      "1/2 pepino",
      "1/2 taza de edamames"
    ],
    "preparacion": [
      "Cocina la proteína y la base (arroz o quinoa).",
      "Pon la base en un tazón hondo.",
      "Acomoda lo demás encima y sirve de inmediato."
    ],
    "kcal": 480,
    "proteina": 51,
    "carbohidratos": 37,
    "grasas": 15,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "bowl-de-pollo",
    "nombre": "Bowl de pollo",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Scarecrow_in_a_chicken_field_(DSCF5735).jpg/960px-Scarecrow_in_a_chicken_field_(DSCF5735).jpg",
    "fotoCredito": "CC BY 4.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pollo a la plancha",
      "1/2 taza de arroz cocido",
      "1 taza de brócoli",
      "1 zanahoria rallada",
      "1/3 de aguacate"
    ],
    "preparacion": [
      "Cocina la proteína y la base (arroz o quinoa).",
      "Pon la base en un tazón hondo.",
      "Acomoda lo demás encima y sirve de inmediato."
    ],
    "kcal": 520,
    "proteina": 54,
    "carbohidratos": 45,
    "grasas": 14,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "bowl-de-res",
    "nombre": "Bowl de res",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Steak_on_the_grid.JPG/960px-Steak_on_the_grid.JPG",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de res en tiras",
      "1/2 taza de arroz cocido",
      "1 taza de brócoli",
      "1 zanahoria"
    ],
    "preparacion": [
      "Cocina la proteína y la base (arroz o quinoa).",
      "Pon la base en un tazón hondo.",
      "Acomoda lo demás encima y sirve de inmediato."
    ],
    "kcal": 450,
    "proteina": 49,
    "carbohidratos": 41,
    "grasas": 10,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "bowl-vegetariano",
    "nombre": "Bowl vegetariano",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Healthy_veggie_bowl_(44116205882).jpg/960px-Healthy_veggie_bowl_(44116205882).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de garbanzos",
      "1/2 taza de quinoa cocida",
      "1/3 de aguacate",
      "1 jitomate",
      "1 taza de espinaca"
    ],
    "preparacion": [
      "Cocina la proteína y la base (arroz o quinoa).",
      "Pon la base en un tazón hondo.",
      "Acomoda lo demás encima y sirve de inmediato."
    ],
    "kcal": 360,
    "proteina": 14,
    "carbohidratos": 51,
    "grasas": 11,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "bowl-de-salmon",
    "nombre": "Bowl de salmón",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Salmon_Plates_(5161919818).jpg/960px-Salmon_Plates_(5161919818).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "100 g de salmón a la plancha",
      "1/2 taza de arroz cocido",
      "1/2 pepino",
      "1/3 de aguacate",
      "1/2 taza de edamames"
    ],
    "preparacion": [
      "Cocina la proteína y la base (arroz o quinoa).",
      "Pon la base en un tazón hondo.",
      "Acomoda lo demás encima y sirve de inmediato."
    ],
    "kcal": 495,
    "proteina": 34,
    "carbohidratos": 37,
    "grasas": 24,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "bowl-de-camaron",
    "nombre": "Bowl de camarón",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Fried_Fish_Fillet_with_Mayonnaise.jpg/960px-Fried_Fish_Fillet_with_Mayonnaise.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de camarones",
      "1/2 taza de arroz cocido",
      "1/3 de aguacate",
      "1 jitomate",
      "1 taza de lechuga"
    ],
    "preparacion": [
      "Cocina la proteína y la base (arroz o quinoa).",
      "Pon la base en un tazón hondo.",
      "Acomoda lo demás encima y sirve de inmediato."
    ],
    "kcal": 355,
    "proteina": 35,
    "carbohidratos": 34,
    "grasas": 9,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "bowl-de-garbanzo-y-quinoa",
    "nombre": "Bowl de garbanzo y quinoa",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Curry_in_a_Hurry_Chickpea_Bowl_(51383382685).jpg/960px-Curry_in_a_Hurry_Chickpea_Bowl_(51383382685).jpg",
    "fotoCredito": "CC BY-SA 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de garbanzos",
      "1/2 taza de quinoa cocida",
      "1 calabacita",
      "1 zanahoria",
      "1/3 de aguacate"
    ],
    "preparacion": [
      "Cocina la proteína y la base (arroz o quinoa).",
      "Pon la base en un tazón hondo.",
      "Acomoda lo demás encima y sirve de inmediato."
    ],
    "kcal": 405,
    "proteina": 15,
    "carbohidratos": 60,
    "grasas": 12,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "bowl-de-pavo",
    "nombre": "Bowl de pavo",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Chicken_Biryani_combo.jpg/960px-Chicken_Biryani_combo.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pavo a la plancha",
      "1/2 taza de arroz cocido",
      "1 taza de brócoli",
      "1/2 elote"
    ],
    "preparacion": [
      "Cocina la proteína y la base (arroz o quinoa).",
      "Pon la base en un tazón hondo.",
      "Acomoda lo demás encima y sirve de inmediato."
    ],
    "kcal": 500,
    "proteina": 51,
    "carbohidratos": 58,
    "grasas": 7,
    "tiempo": "20 min",
    "porciones": 1
  },
  {
    "id": "tinga-de-pollo",
    "nombre": "Tinga de pollo",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Backyard_chicken_-_australia.jpg/960px-Backyard_chicken_-_australia.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pollo deshebrado",
      "2 jitomates",
      "1/4 de cebolla",
      "2 tostadas horneadas",
      "1 cda de crema light"
    ],
    "preparacion": [
      "Cocina la proteína con sal.",
      "Agrega las verduras y cocina 10 minutos.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 450,
    "proteina": 53,
    "carbohidratos": 37,
    "grasas": 10,
    "tiempo": "30 min",
    "porciones": 1
  },
  {
    "id": "picadillo-de-pavo",
    "nombre": "Picadillo de pavo",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Golden_Chicken_Milanesa_with_Crisp_Breadcrumb_Coating.jpg/960px-Golden_Chicken_Milanesa_with_Crisp_Breadcrumb_Coating.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pavo molido",
      "1 jitomate picado",
      "1/4 de cebolla",
      "1 papa en cubos",
      "1 zanahoria en cubitos"
    ],
    "preparacion": [
      "Cocina la proteína con sal.",
      "Agrega las verduras y cocina 10 minutos.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 405,
    "proteina": 47,
    "carbohidratos": 43,
    "grasas": 5,
    "tiempo": "30 min",
    "porciones": 1
  },
  {
    "id": "nopales-con-huevo",
    "nombre": "Nopales con huevo",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Roasted_asparagus_with_strawberries-836789.jpg/960px-Roasted_asparagus_with_strawberries-836789.jpg",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "2 nopales en tiras",
      "2 huevos",
      "1 jitomate picado",
      "1/4 de cebolla",
      "2 tortillas de maíz"
    ],
    "preparacion": [
      "Cocina la proteína con sal.",
      "Agrega las verduras y cocina 10 minutos.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 325,
    "proteina": 18,
    "carbohidratos": 37,
    "grasas": 12,
    "tiempo": "30 min",
    "porciones": 1
  },
  {
    "id": "calabacitas-rellenas-de-pollo",
    "nombre": "Calabacitas rellenas de pollo",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Dornbirn-Chickens_(Gallus_gallus_domesticus)-04ASD.jpg/960px-Dornbirn-Chickens_(Gallus_gallus_domesticus)-04ASD.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "2 calabacitas",
      "100 g de pollo deshebrado",
      "1 jitomate picado",
      "30 g de queso panela rallado"
    ],
    "preparacion": [
      "Cocina la proteína con sal.",
      "Agrega las verduras y cocina 10 minutos.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 330,
    "proteina": 41,
    "carbohidratos": 19,
    "grasas": 10,
    "tiempo": "30 min",
    "porciones": 1
  },
  {
    "id": "chiles-rellenos-light",
    "nombre": "Chiles rellenos light",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "2 chiles poblanos asados",
      "30 g de queso panela",
      "1 jitomate para la salsa",
      "1/2 taza de arroz cocido"
    ],
    "preparacion": [
      "Cocina la proteína con sal.",
      "Agrega las verduras y cocina 10 minutos.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 245,
    "proteina": 10,
    "carbohidratos": 38,
    "grasas": 6,
    "tiempo": "30 min",
    "porciones": 1
  },
  {
    "id": "mole-light-con-pollo",
    "nombre": "Mole light con pollo",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Dornbirn-Chickens_(Gallus_gallus_domesticus)-08ASD.jpg/960px-Dornbirn-Chickens_(Gallus_gallus_domesticus)-08ASD.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pollo cocido",
      "1/2 taza de arroz cocido",
      "1 cda de ajonjolí",
      "2 cdas de mole en pasta light"
    ],
    "preparacion": [
      "Cocina la proteína con sal.",
      "Agrega las verduras y cocina 10 minutos.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 460,
    "proteina": 52,
    "carbohidratos": 33,
    "grasas": 13,
    "tiempo": "30 min",
    "porciones": 1
  },
  {
    "id": "cochinita-pibil-light",
    "nombre": "Cochinita pibil light",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/New_Mexican_Food_Plate.JPG/960px-New_Mexican_Food_Plate.JPG",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de lomo de cerdo",
      "1/4 de cebolla",
      "2 tortillas de maíz",
      "Achiote y naranja agria al gusto"
    ],
    "preparacion": [
      "Cocina la proteína con sal.",
      "Agrega las verduras y cocina 10 minutos.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 360,
    "proteina": 44,
    "carbohidratos": 26,
    "grasas": 9,
    "tiempo": "30 min",
    "porciones": 1
  },
  {
    "id": "rajas-con-pollo",
    "nombre": "Rajas con pollo",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Fried_Chicken_Kerala.jpg/960px-Fried_Chicken_Kerala.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pollo en tiras",
      "1 chile poblano en rajas",
      "1/2 elote",
      "1 cda de crema light",
      "2 tortillas de maíz"
    ],
    "preparacion": [
      "Cocina la proteína con sal.",
      "Agrega las verduras y cocina 10 minutos.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 525,
    "proteina": 54,
    "carbohidratos": 54,
    "grasas": 10,
    "tiempo": "30 min",
    "porciones": 1
  },
  {
    "id": "ejotes-con-huevo",
    "nombre": "Ejotes con huevo",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Sunday_roast_vegetable_side_dish_at_The_Stag%2C_Little_Easton%2C_Essex%2C_England.jpg/960px-Sunday_roast_vegetable_side_dish_at_The_Stag%2C_Little_Easton%2C_Essex%2C_England.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de ejotes",
      "2 huevos",
      "1 jitomate picado",
      "2 tortillas de maíz"
    ],
    "preparacion": [
      "Cocina la proteína con sal.",
      "Agrega las verduras y cocina 10 minutos.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 330,
    "proteina": 18,
    "carbohidratos": 38,
    "grasas": 12,
    "tiempo": "30 min",
    "porciones": 1
  },
  {
    "id": "acelgas-con-frijoles",
    "nombre": "Acelgas con frijoles",
    "comida": "comida",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://images.unsplash.com/photo-1518843875459-f738682238a6?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "2 tazas de acelga",
      "1/2 taza de frijoles cocidos",
      "1 jitomate picado",
      "1/4 de cebolla",
      "30 g de queso panela"
    ],
    "preparacion": [
      "Cocina la proteína con sal.",
      "Agrega las verduras y cocina 10 minutos.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 235,
    "proteina": 15,
    "carbohidratos": 31,
    "grasas": 6,
    "tiempo": "30 min",
    "porciones": 1
  },
  {
    "id": "sopa-de-verduras",
    "nombre": "Sopa de verduras",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Amy's_lentil_vegetable_soup.jpg/960px-Amy's_lentil_vegetable_soup.jpg",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de brócoli",
      "1 zanahoria",
      "1 calabacita",
      "1/2 chayote",
      "1/2 elote"
    ],
    "preparacion": [
      "Pon todo en una olla con agua suficiente.",
      "Cocina 20 minutos a fuego medio.",
      "Sirve caliente y come de inmediato."
    ],
    "kcal": 280,
    "proteina": 10,
    "carbohidratos": 54,
    "grasas": 3,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "caldo-de-pollo-ligero",
    "nombre": "Caldo de pollo ligero",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Chicken_Paprica_Lyoner_01.jpg/960px-Chicken_Paprica_Lyoner_01.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "100 g de pollo en trozos",
      "1 zanahoria",
      "1 calabacita",
      "1/2 taza de arroz cocido"
    ],
    "preparacion": [
      "Pon todo en una olla con agua suficiente.",
      "Cocina 20 minutos a fuego medio.",
      "Sirve caliente y come de inmediato."
    ],
    "kcal": 335,
    "proteina": 36,
    "carbohidratos": 37,
    "grasas": 5,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "sopa-de-lentejas-ligera",
    "nombre": "Sopa de lentejas ligera",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Song_dynasty's_'Patriotic_soup'_-Protect_the_Country_Dish_(%E8%AD%B7%E5%9C%8B%E8%8F%9C)_.jpg/960px-Song_dynasty's_'Patriotic_soup'_-Protect_the_Country_Dish_(%E8%AD%B7%E5%9C%8B%E8%8F%9C)_.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de lentejas cocidas",
      "1 zanahoria",
      "1 jitomate",
      "1/4 de cebolla"
    ],
    "preparacion": [
      "Pon todo en una olla con agua suficiente.",
      "Cocina 20 minutos a fuego medio.",
      "Sirve caliente y come de inmediato."
    ],
    "kcal": 185,
    "proteina": 11,
    "carbohidratos": 33,
    "grasas": 1,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "sopa-de-frijol-ligera",
    "nombre": "Sopa de frijol ligera",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Leek_Soup.jpg/960px-Leek_Soup.jpg",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de frijoles cocidos",
      "1 jitomate",
      "1/4 de cebolla",
      "1 tostada horneada en tiras"
    ],
    "preparacion": [
      "Pon todo en una olla con agua suficiente.",
      "Cocina 20 minutos a fuego medio.",
      "Sirve caliente y come de inmediato."
    ],
    "kcal": 215,
    "proteina": 10,
    "carbohidratos": 39,
    "grasas": 2,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "crema-de-calabaza-ligera",
    "nombre": "Crema de calabaza ligera",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Song_dynasty's_'patriotic_soup'_(prepared_in_Fresno_California)_-_%E5%AE%8B%E6%9C%9D%E7%9A%84%E2%80%9C%E8%AD%B7%E5%9C%8B%E8%8F%9C%E2%80%9D%EF%BC%88%E5%9C%A8%E5%8A%A0%E5%88%A9%E7%A6%8F%E5%B0%BC%E4%BA%9E%E5%B7%9E%E5%BC%97%E9%9B%B7%E6%96%AF%E8%AB%BE%E5%B8%82%E8%A3%BD%E5%82%99%EF%BC%89.png/960px-Song_dynasty's_'patriotic_soup'_(prepared_in_Fresno_California)_-_%E5%AE%8B%E6%9C%9D%E7%9A%84%E2%80%9C%E8%AD%B7%E5%9C%8B%E8%8F%9C%E2%80%9D%EF%BC%88%E5%9C%A8%E5%8A%A0%E5%88%A9%E7%A6%8F%E5%B0%BC%E4%BA%9E%E5%B7%9E%E5%BC%97%E9%9B%B7%E6%96%AF%E8%AB%BE%E5%B8%82%E8%A3%BD%E5%82%99%EF%BC%89.png",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "2 tazas de calabaza cocida",
      "1 taza de leche descremada",
      "2 cdas de semilla de calabaza"
    ],
    "preparacion": [
      "Pon todo en una olla con agua suficiente.",
      "Cocina 20 minutos a fuego medio.",
      "Sirve caliente y come de inmediato."
    ],
    "kcal": 255,
    "proteina": 15,
    "carbohidratos": 31,
    "grasas": 8,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "crema-de-brocoli-ligera",
    "nombre": "Crema de brócoli ligera",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Song_dynasty's_'patriotic_soup'_(prepared_in_Fresno_California)_-_%E5%AE%8B%E6%9C%9D%E7%9A%84%E2%80%9C%E8%AD%B7%E5%9C%8B%E8%8F%9C%E2%80%9D%EF%BC%88%E5%9C%A8%E5%8A%A0%E5%88%A9%E7%A6%8F%E5%B0%BC%E4%BA%9E%E5%B7%9E%E5%BC%97%E9%9B%B7%E6%96%AF%E8%AB%BE%E5%B8%82%E8%A3%BD%E5%82%99%EF%BC%89_(2).jpg/960px-Song_dynasty's_'patriotic_soup'_(prepared_in_Fresno_California)_-_%E5%AE%8B%E6%9C%9D%E7%9A%84%E2%80%9C%E8%AD%B7%E5%9C%8B%E8%8F%9C%E2%80%9D%EF%BC%88%E5%9C%A8%E5%8A%A0%E5%88%A9%E7%A6%8F%E5%B0%BC%E4%BA%9E%E5%B7%9E%E5%BC%97%E9%9B%B7%E6%96%AF%E8%AB%BE%E5%B8%82%E8%A3%BD%E5%82%99%EF%BC%89_(2).jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "2 tazas de brócoli",
      "1 taza de leche descremada",
      "30 g de queso panela"
    ],
    "preparacion": [
      "Pon todo en una olla con agua suficiente.",
      "Cocina 20 minutos a fuego medio.",
      "Sirve caliente y come de inmediato."
    ],
    "kcal": 280,
    "proteina": 20,
    "carbohidratos": 35,
    "grasas": 7,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "sopa-de-garbanzo-y-espinaca",
    "nombre": "Sopa de garbanzo y espinaca",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Song_dynasty's_'patriotic_soup'_(prepared_in_Fresno_California)_-_%E5%AE%8B%E6%9C%9D%E7%9A%84%E2%80%9C%E8%AD%B7%E5%9C%8B%E8%8F%9C%E2%80%9D%EF%BC%88%E5%9C%A8%E5%8A%A0%E5%88%A9%E7%A6%8F%E5%B0%BC%E4%BA%9E%E5%B7%9E%E5%BC%97%E9%9B%B7%E6%96%AF%E8%AB%BE%E5%B8%82%E8%A3%BD%E5%82%99%EF%BC%89_(3).jpg/960px-Song_dynasty's_'patriotic_soup'_(prepared_in_Fresno_California)_-_%E5%AE%8B%E6%9C%9D%E7%9A%84%E2%80%9C%E8%AD%B7%E5%9C%8B%E8%8F%9C%E2%80%9D%EF%BC%88%E5%9C%A8%E5%8A%A0%E5%88%A9%E7%A6%8F%E5%B0%BC%E4%BA%9E%E5%B7%9E%E5%BC%97%E9%9B%B7%E6%96%AF%E8%AB%BE%E5%B8%82%E8%A3%BD%E5%82%99%EF%BC%89_(3).jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de garbanzos cocidos",
      "1 taza de espinaca",
      "1 jitomate",
      "1/4 de cebolla"
    ],
    "preparacion": [
      "Pon todo en una olla con agua suficiente.",
      "Cocina 20 minutos a fuego medio.",
      "Sirve caliente y come de inmediato."
    ],
    "kcal": 175,
    "proteina": 9,
    "carbohidratos": 29,
    "grasas": 2,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "caldo-de-pescado-ligero",
    "nombre": "Caldo de pescado ligero",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/9442Imelda_fish_fillets_06.jpg/960px-9442Imelda_fish_fillets_06.jpg",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "100 g de pescado en trozos",
      "1 zanahoria",
      "1 jitomate",
      "Limón al gusto"
    ],
    "preparacion": [
      "Pon todo en una olla con agua suficiente.",
      "Cocina 20 minutos a fuego medio.",
      "Sirve caliente y come de inmediato."
    ],
    "kcal": 150,
    "proteina": 22,
    "carbohidratos": 11,
    "grasas": 2,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "caldo-de-camaron-ligero",
    "nombre": "Caldo de camarón ligero",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/9442Imelda_fish_fillets_07.jpg/960px-9442Imelda_fish_fillets_07.jpg",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "100 g de camarones",
      "1 jitomate",
      "1/4 de cebolla",
      "1 zanahoria"
    ],
    "preparacion": [
      "Pon todo en una olla con agua suficiente.",
      "Cocina 20 minutos a fuego medio.",
      "Sirve caliente y come de inmediato."
    ],
    "kcal": 160,
    "proteina": 22,
    "carbohidratos": 14,
    "grasas": 1,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "sopa-de-tomate-asado",
    "nombre": "Sopa de tomate asado",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Song_dynasty's_'patriotic_soup'_(prepared_in_Clovis_California)_%E5%AE%8B%E6%9C%9D%E7%9A%84%E2%80%9C%E8%AD%B7%E5%9C%8B%E8%8F%9C%E2%80%9D%EF%BC%88%E5%9C%A8%E5%8A%A0%E5%88%A9%E7%A6%8F%E5%B0%BC%E4%BA%9E%E5%85%8B%E6%B4%9B%E7%B6%AD%E6%96%AF%E5%B8%82%E8%A3%BD%E5%82%99%EF%BC%89%E3%80%82.jpg/960px-Song_dynasty's_'patriotic_soup'_(prepared_in_Clovis_California)_%E5%AE%8B%E6%9C%9D%E7%9A%84%E2%80%9C%E8%AD%B7%E5%9C%8B%E8%8F%9C%E2%80%9D%EF%BC%88%E5%9C%A8%E5%8A%A0%E5%88%A9%E7%A6%8F%E5%B0%BC%E4%BA%9E%E5%85%8B%E6%B4%9B%E7%B6%AD%E6%96%AF%E5%B8%82%E8%A3%BD%E5%82%99%EF%BC%89%E3%80%82.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "3 jitomates asados",
      "1/4 de cebolla",
      "1 taza de leche descremada",
      "30 g de queso panela"
    ],
    "preparacion": [
      "Pon todo en una olla con agua suficiente.",
      "Cocina 20 minutos a fuego medio.",
      "Sirve caliente y come de inmediato."
    ],
    "kcal": 230,
    "proteina": 16,
    "carbohidratos": 27,
    "grasas": 6,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "sopa-de-elote-light",
    "nombre": "Sopa de elote light",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Song_dynasty's_'patriotic_soup'_(prepared_in_Clovis_California)_%E5%AE%8B%E6%9C%9D%E7%9A%84%E2%80%9C%E8%AD%B7%E5%9C%8B%E8%8F%9C%E2%80%9D%EF%BC%88%E5%9C%A8%E5%8A%A0%E5%88%A9%E7%A6%8F%E5%B0%BC%E4%BA%9E%E5%85%8B%E6%B4%9B%E7%B6%AD%E6%96%AF%E5%B8%82%E8%A3%BD%E5%82%99%EF%BC%89(2)%E3%80%82.jpg/960px-Song_dynasty's_'patriotic_soup'_(prepared_in_Clovis_California)_%E5%AE%8B%E6%9C%9D%E7%9A%84%E2%80%9C%E8%AD%B7%E5%9C%8B%E8%8F%9C%E2%80%9D%EF%BC%88%E5%9C%A8%E5%8A%A0%E5%88%A9%E7%A6%8F%E5%B0%BC%E4%BA%9E%E5%85%8B%E6%B4%9B%E7%B6%AD%E6%96%AF%E5%B8%82%E8%A3%BD%E5%82%99%EF%BC%89(2)%E3%80%82.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1 elote desgranado",
      "1 taza de leche descremada",
      "1/4 de cebolla",
      "30 g de queso panela"
    ],
    "preparacion": [
      "Pon todo en una olla con agua suficiente.",
      "Cocina 20 minutos a fuego medio.",
      "Sirve caliente y come de inmediato."
    ],
    "kcal": 285,
    "proteina": 16,
    "carbohidratos": 39,
    "grasas": 7,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "sopa-de-champinones",
    "nombre": "Sopa de champiñones",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Song_dynasty's_'patriotic_soup'_(prepared_in_Clovis_California)_%E5%AE%8B%E6%9C%9D%E7%9A%84%E2%80%9C%E8%AD%B7%E5%9C%8B%E8%8F%9C%E2%80%9D%EF%BC%88%E5%9C%A8%E5%8A%A0%E5%88%A9%E7%A6%8F%E5%B0%BC%E4%BA%9E%E5%85%8B%E6%B4%9B%E7%B6%AD%E6%96%AF%E5%B8%82%E8%A3%BD%E5%82%99%EF%BC%89(3)%E3%80%82.jpg/960px-Song_dynasty's_'patriotic_soup'_(prepared_in_Clovis_California)_%E5%AE%8B%E6%9C%9D%E7%9A%84%E2%80%9C%E8%AD%B7%E5%9C%8B%E8%8F%9C%E2%80%9D%EF%BC%88%E5%9C%A8%E5%8A%A0%E5%88%A9%E7%A6%8F%E5%B0%BC%E4%BA%9E%E5%85%8B%E6%B4%9B%E7%B6%AD%E6%96%AF%E5%B8%82%E8%A3%BD%E5%82%99%EF%BC%89(3)%E3%80%82.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "2 tazas de champiñones",
      "1 taza de leche descremada",
      "1/4 de cebolla",
      "1 cdita de aceite"
    ],
    "preparacion": [
      "Pon todo en una olla con agua suficiente.",
      "Cocina 20 minutos a fuego medio.",
      "Sirve caliente y come de inmediato."
    ],
    "kcal": 190,
    "proteina": 14,
    "carbohidratos": 20,
    "grasas": 6,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "ensalada-de-pollo-para-cenar",
    "nombre": "Ensalada de pollo para cenar",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Chicken_Paprica_Lyoner_02.jpg/960px-Chicken_Paprica_Lyoner_02.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pollo a la plancha",
      "1 taza de lechuga",
      "1 jitomate",
      "1/2 pepino"
    ],
    "preparacion": [
      "Lava y pica las verduras.",
      "Cocina la proteína si la receta la lleva caliente.",
      "Mezcla todo en un tazón grande y sirve de inmediato."
    ],
    "kcal": 270,
    "proteina": 49,
    "carbohidratos": 7,
    "grasas": 6,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "ensalada-de-atun-para-cenar",
    "nombre": "Ensalada de atún para cenar",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Tuna_salad_Tonnikalasalaatti_H8875_C.jpg/960px-Tuna_salad_Tonnikalasalaatti_H8875_C.jpg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "1 lata de atún en agua",
      "1 taza de lechuga",
      "1 jitomate",
      "1/3 de aguacate"
    ],
    "preparacion": [
      "Lava y pica las verduras.",
      "Cocina la proteína si la receta la lleva caliente.",
      "Mezcla todo en un tazón grande y sirve de inmediato."
    ],
    "kcal": 235,
    "proteina": 32,
    "carbohidratos": 9,
    "grasas": 8,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "ensalada-de-huevo-para-cenar",
    "nombre": "Ensalada de huevo para cenar",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Salad_3.jpg/960px-Salad_3.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos cocidos",
      "1 taza de lechuga",
      "1 zanahoria rallada",
      "1 jitomate"
    ],
    "preparacion": [
      "Lava y pica las verduras.",
      "Cocina la proteína si la receta la lleva caliente.",
      "Mezcla todo en un tazón grande y sirve de inmediato."
    ],
    "kcal": 205,
    "proteina": 15,
    "carbohidratos": 13,
    "grasas": 10,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "ensalada-de-salmon-para-cenar",
    "nombre": "Ensalada de salmón para cenar",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Tomato%2C_Pesto_%26_Bocconcini_Salad_-_Fatto_a_Mano.jpg/960px-Tomato%2C_Pesto_%26_Bocconcini_Salad_-_Fatto_a_Mano.jpg",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "100 g de salmón a la plancha",
      "1 taza de espinaca",
      "1 jitomate"
    ],
    "preparacion": [
      "Lava y pica las verduras.",
      "Cocina la proteína si la receta la lleva caliente.",
      "Mezcla todo en un tazón grande y sirve de inmediato."
    ],
    "kcal": 225,
    "proteina": 24,
    "carbohidratos": 5,
    "grasas": 12,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "ensalada-de-camaron-para-cenar",
    "nombre": "Ensalada de camarón para cenar",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/9442Imelda_fish_fillets_09.jpg/960px-9442Imelda_fish_fillets_09.jpg",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de camarones",
      "1 taza de lechuga",
      "1 jitomate",
      "1/3 de aguacate"
    ],
    "preparacion": [
      "Lava y pica las verduras.",
      "Cocina la proteína si la receta la lleva caliente.",
      "Mezcla todo en un tazón grande y sirve de inmediato."
    ],
    "kcal": 250,
    "proteina": 33,
    "carbohidratos": 11,
    "grasas": 9,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "ensalada-de-pavo-para-cenar",
    "nombre": "Ensalada de pavo para cenar",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Roasted_Chicken_Ongata_Rongai.jpg/960px-Roasted_Chicken_Ongata_Rongai.jpg",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pavo a la plancha",
      "1 taza de lechuga",
      "1/2 pepino",
      "1 zanahoria rallada"
    ],
    "preparacion": [
      "Lava y pica las verduras.",
      "Cocina la proteína si la receta la lleva caliente.",
      "Mezcla todo en un tazón grande y sirve de inmediato."
    ],
    "kcal": 260,
    "proteina": 44,
    "carbohidratos": 10,
    "grasas": 5,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "ensalada-de-garbanzos-para-cenar",
    "nombre": "Ensalada de garbanzos para cenar",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/020211024_114201_shopska_salad%2C_beskids.jpg/960px-020211024_114201_shopska_salad%2C_beskids.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de garbanzos cocidos",
      "1 jitomate",
      "1/2 pepino",
      "1/4 de cebolla"
    ],
    "preparacion": [
      "Lava y pica las verduras.",
      "Cocina la proteína si la receta la lleva caliente.",
      "Mezcla todo en un tazón grande y sirve de inmediato."
    ],
    "kcal": 175,
    "proteina": 9,
    "carbohidratos": 30,
    "grasas": 2,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "ensalada-de-queso-panela",
    "nombre": "Ensalada de queso panela",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Mandalay%2C_Salad_plate%2C_Myanmar.jpg/960px-Mandalay%2C_Salad_plate%2C_Myanmar.jpg",
    "fotoCredito": "CC BY 4.0 · Wikimedia Commons",
    "ingredientes": [
      "60 g de queso panela",
      "1 taza de lechuga",
      "1 jitomate",
      "1/3 de aguacate"
    ],
    "preparacion": [
      "Lava y pica las verduras.",
      "Cocina la proteína si la receta la lleva caliente.",
      "Mezcla todo en un tazón grande y sirve de inmediato."
    ],
    "kcal": 250,
    "proteina": 13,
    "carbohidratos": 11,
    "grasas": 17,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "ensalada-de-tofu-para-cenar",
    "nombre": "Ensalada de tofu para cenar",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Knife_in_salad.jpg/960px-Knife_in_salad.jpg",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de tofu en cubos",
      "1 taza de brócoli",
      "1 zanahoria",
      "1 cdita de aceite"
    ],
    "preparacion": [
      "Lava y pica las verduras.",
      "Cocina la proteína si la receta la lleva caliente.",
      "Mezcla todo en un tazón grande y sirve de inmediato."
    ],
    "kcal": 255,
    "proteina": 17,
    "carbohidratos": 21,
    "grasas": 11,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "ensalada-de-res-para-cenar",
    "nombre": "Ensalada de res para cenar",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/A_steak!_(10945667315).jpg/960px-A_steak!_(10945667315).jpg",
    "fotoCredito": "CC BY-SA 2.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de res en tiras",
      "1 taza de lechuga",
      "1 jitomate",
      "1/4 de cebolla"
    ],
    "preparacion": [
      "Lava y pica las verduras.",
      "Cocina la proteína si la receta la lleva caliente.",
      "Mezcla todo en un tazón grande y sirve de inmediato."
    ],
    "kcal": 285,
    "proteina": 44,
    "carbohidratos": 7,
    "grasas": 9,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "ensalada-de-lentejas-para-cenar",
    "nombre": "Ensalada de lentejas para cenar",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Tomato_salad_with_onions_and_tuna.jpg/960px-Tomato_salad_with_onions_and_tuna.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de lentejas cocidas",
      "1 zanahoria rallada",
      "1 jitomate",
      "1/4 de cebolla"
    ],
    "preparacion": [
      "Lava y pica las verduras.",
      "Cocina la proteína si la receta la lleva caliente.",
      "Mezcla todo en un tazón grande y sirve de inmediato."
    ],
    "kcal": 185,
    "proteina": 11,
    "carbohidratos": 33,
    "grasas": 1,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "ensalada-de-pollo-y-manzana-para-cenar",
    "nombre": "Ensalada de pollo y manzana para cenar",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Roast_Chicken_Hot_Plate.jpg/960px-Roast_Chicken_Hot_Plate.jpg",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pollo a la plancha",
      "1 manzana en cubitos",
      "1 taza de lechuga",
      "15 g de nuez"
    ],
    "preparacion": [
      "Lava y pica las verduras.",
      "Cocina la proteína si la receta la lleva caliente.",
      "Mezcla todo en un tazón grande y sirve de inmediato."
    ],
    "kcal": 440,
    "proteina": 50,
    "carbohidratos": 28,
    "grasas": 15,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "omelette-de-espinaca-para-cenar",
    "nombre": "Omelette de espinaca para cenar",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Cheesy_Scrambled_Eggs_(12)_(38273974111).jpg/960px-Cheesy_Scrambled_Eggs_(12)_(38273974111).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos",
      "1 taza de espinaca",
      "1 cdita de aceite"
    ],
    "preparacion": [
      "Calienta un sartén con el aceite si la receta lo pide.",
      "Cocina las verduras 2 minutos.",
      "Agrega el huevo y cocina hasta que cuaje. Sirve de inmediato."
    ],
    "kcal": 190,
    "proteina": 13,
    "carbohidratos": 2,
    "grasas": 15,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "huevos-con-nopales",
    "nombre": "Huevos con nopales",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Cheesy_Scrambled_Eggs_(10)_(38219270016).jpg/960px-Cheesy_Scrambled_Eggs_(10)_(38219270016).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos",
      "1 nopal en tiras",
      "1 jitomate picado",
      "1 tortilla de maíz"
    ],
    "preparacion": [
      "Calienta un sartén con el aceite si la receta lo pide.",
      "Cocina las verduras 2 minutos.",
      "Agrega el huevo y cocina hasta que cuaje. Sirve de inmediato."
    ],
    "kcal": 240,
    "proteina": 16,
    "carbohidratos": 20,
    "grasas": 11,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "huevos-con-espinaca",
    "nombre": "Huevos con espinaca",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Cheesy_Scrambled_Eggs_(13)_(38242293722).jpg/960px-Cheesy_Scrambled_Eggs_(13)_(38242293722).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos",
      "1 taza de espinaca",
      "30 g de queso panela"
    ],
    "preparacion": [
      "Calienta un sartén con el aceite si la receta lo pide.",
      "Cocina las verduras 2 minutos.",
      "Agrega el huevo y cocina hasta que cuaje. Sirve de inmediato."
    ],
    "kcal": 220,
    "proteina": 18,
    "carbohidratos": 3,
    "grasas": 15,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "huevos-con-champinones",
    "nombre": "Huevos con champiñones",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Cheesy_Scrambled_Eggs_(7)_(38242314432).jpg/960px-Cheesy_Scrambled_Eggs_(7)_(38242314432).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos",
      "1 taza de champiñones",
      "1/4 de cebolla"
    ],
    "preparacion": [
      "Calienta un sartén con el aceite si la receta lo pide.",
      "Cocina las verduras 2 minutos.",
      "Agrega el huevo y cocina hasta que cuaje. Sirve de inmediato."
    ],
    "kcal": 180,
    "proteina": 15,
    "carbohidratos": 6,
    "grasas": 10,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "tortilla-espanola-light",
    "nombre": "Tortilla española light",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Tortilla_espa%C3%B1ola_con_patatas_y_cebolla.jpg/960px-Tortilla_espa%C3%B1ola_con_patatas_y_cebolla.jpg",
    "fotoCredito": "CC BY 4.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos",
      "1 papa en cubos",
      "1/4 de cebolla",
      "1 cdita de aceite"
    ],
    "preparacion": [
      "Calienta un sartén con el aceite si la receta lo pide.",
      "Cocina las verduras 2 minutos.",
      "Agrega el huevo y cocina hasta que cuaje. Sirve de inmediato."
    ],
    "kcal": 325,
    "proteina": 15,
    "carbohidratos": 33,
    "grasas": 15,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "huevos-con-frijoles",
    "nombre": "Huevos con frijoles",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Cheesy_Scrambled_Eggs_(6)_(38242318872).jpg/960px-Cheesy_Scrambled_Eggs_(6)_(38242318872).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos",
      "1/2 taza de frijoles cocidos",
      "2 cdas de salsa"
    ],
    "preparacion": [
      "Calienta un sartén con el aceite si la receta lo pide.",
      "Cocina las verduras 2 minutos.",
      "Agrega el huevo y cocina hasta que cuaje. Sirve de inmediato."
    ],
    "kcal": 265,
    "proteina": 19,
    "carbohidratos": 23,
    "grasas": 11,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "huevos-con-calabacita",
    "nombre": "Huevos con calabacita",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Cheesy_Scrambled_Eggs_(5)_(24403218898).jpg/960px-Cheesy_Scrambled_Eggs_(5)_(24403218898).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos",
      "1 calabacita en cubitos",
      "1 jitomate picado"
    ],
    "preparacion": [
      "Calienta un sartén con el aceite si la receta lo pide.",
      "Cocina las verduras 2 minutos.",
      "Agrega el huevo y cocina hasta que cuaje. Sirve de inmediato."
    ],
    "kcal": 205,
    "proteina": 15,
    "carbohidratos": 12,
    "grasas": 11,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "huevos-con-jitomate",
    "nombre": "Huevos con jitomate",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Cheesy_Scrambled_Eggs_(4)_(38219296706).jpg/960px-Cheesy_Scrambled_Eggs_(4)_(38219296706).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos",
      "1 jitomate picado",
      "1/4 de cebolla",
      "1 tortilla de maíz"
    ],
    "preparacion": [
      "Calienta un sartén con el aceite si la receta lo pide.",
      "Cocina las verduras 2 minutos.",
      "Agrega el huevo y cocina hasta que cuaje. Sirve de inmediato."
    ],
    "kcal": 235,
    "proteina": 15,
    "carbohidratos": 19,
    "grasas": 11,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "huevos-con-jamon-de-pavo",
    "nombre": "Huevos con jamón de pavo",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Cheesy_Scrambled_Eggs_(8)_(38242309782).jpg/960px-Cheesy_Scrambled_Eggs_(8)_(38242309782).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos",
      "2 rebanadas de jamón de pavo",
      "1 tortilla de maíz"
    ],
    "preparacion": [
      "Calienta un sartén con el aceite si la receta lo pide.",
      "Cocina las verduras 2 minutos.",
      "Agrega el huevo y cocina hasta que cuaje. Sirve de inmediato."
    ],
    "kcal": 255,
    "proteina": 23,
    "carbohidratos": 14,
    "grasas": 12,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "huevos-con-queso-panela",
    "nombre": "Huevos con queso panela",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Cheesy_Scrambled_Eggs_(3)_(24403226028).jpg/960px-Cheesy_Scrambled_Eggs_(3)_(24403226028).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "2 huevos",
      "30 g de queso panela",
      "1 tortilla de maíz"
    ],
    "preparacion": [
      "Calienta un sartén con el aceite si la receta lo pide.",
      "Cocina las verduras 2 minutos.",
      "Agrega el huevo y cocina hasta que cuaje. Sirve de inmediato."
    ],
    "kcal": 270,
    "proteina": 19,
    "carbohidratos": 14,
    "grasas": 16,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "tilapia-ligera-con-verduras",
    "nombre": "Tilapia ligera con verduras",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/9442Imelda_fish_fillets_08.jpg/960px-9442Imelda_fish_fillets_08.jpg",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de tilapia",
      "1 taza de brócoli al vapor",
      "1 zanahoria"
    ],
    "preparacion": [
      "Sazona el pescado con sal y limón.",
      "Cocínalo a la plancha o al vapor.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 240,
    "proteina": 35,
    "carbohidratos": 18,
    "grasas": 3,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "salmon-ligero-con-espinaca",
    "nombre": "Salmón ligero con espinaca",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/%22_15_-_ITALY_-_salmon_fillet_esselunga_dishes.jpg/960px-%22_15_-_ITALY_-_salmon_fillet_esselunga_dishes.jpg",
    "fotoCredito": "CC BY-SA 3.0 it · Wikimedia Commons",
    "ingredientes": [
      "100 g de salmón",
      "1 taza de espinaca",
      "Limón y sal al gusto"
    ],
    "preparacion": [
      "Sazona el pescado con sal y limón.",
      "Cocínalo a la plancha o al vapor.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 205,
    "proteina": 23,
    "carbohidratos": 1,
    "grasas": 12,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "atun-ligero-con-pepino",
    "nombre": "Atún ligero con pepino",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Tuna_pasta_salad.jpg/960px-Tuna_pasta_salad.jpg",
    "fotoCredito": "CC BY-SA 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 lata de atún en agua",
      "1/2 pepino en rodajas",
      "1 jitomate",
      "Limón al gusto"
    ],
    "preparacion": [
      "Sazona el pescado con sal y limón.",
      "Cocínalo a la plancha o al vapor.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 155,
    "proteina": 31,
    "carbohidratos": 6,
    "grasas": 1,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "camarones-ligeros-con-calabacita",
    "nombre": "Camarones ligeros con calabacita",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/9442Imelda_fish_fillets_11.jpg/960px-9442Imelda_fish_fillets_11.jpg",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de camarones",
      "1 calabacita",
      "1 cdita de aceite",
      "Ajo y limón al gusto"
    ],
    "preparacion": [
      "Sazona el pescado con sal y limón.",
      "Cocínalo a la plancha o al vapor.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 220,
    "proteina": 32,
    "carbohidratos": 9,
    "grasas": 7,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "ceviche-ligero",
    "nombre": "Ceviche ligero",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/9442Imelda_fish_fillets_12.jpg/960px-9442Imelda_fish_fillets_12.jpg",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pescado en cubos",
      "1 jitomate",
      "1/4 de cebolla",
      "1/3 de aguacate",
      "Limón y sal al gusto"
    ],
    "preparacion": [
      "Sazona el pescado con sal y limón.",
      "Cocínalo a la plancha o al vapor.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 255,
    "proteina": 32,
    "carbohidratos": 10,
    "grasas": 9,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "caldo-ligero-de-pescado",
    "nombre": "Caldo ligero de pescado",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/9442Imelda_fish_fillets_15.jpg/960px-9442Imelda_fish_fillets_15.jpg",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "100 g de pescado en trozos",
      "1 zanahoria",
      "1 jitomate",
      "Limón al gusto"
    ],
    "preparacion": [
      "Sazona el pescado con sal y limón.",
      "Cocínalo a la plancha o al vapor.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 150,
    "proteina": 22,
    "carbohidratos": 11,
    "grasas": 2,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "filete-de-pescado-al-vapor",
    "nombre": "Filete de pescado al vapor",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/9442Imelda_fish_fillets_14.jpg/960px-9442Imelda_fish_fillets_14.jpg",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de filete de pescado",
      "1 taza de brócoli al vapor",
      "1 zanahoria"
    ],
    "preparacion": [
      "Sazona el pescado con sal y limón.",
      "Cocínalo a la plancha o al vapor.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 240,
    "proteina": 35,
    "carbohidratos": 18,
    "grasas": 3,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "tacos-ligeros-de-pescado",
    "nombre": "Tacos ligeros de pescado",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Tacos_misantecos_con_cebolla.jpg/960px-Tacos_misantecos_con_cebolla.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "100 g de pescado a la plancha",
      "2 tortillas de maíz",
      "1 taza de lechuga picada",
      "1 cda de crema light"
    ],
    "preparacion": [
      "Sazona el pescado con sal y limón.",
      "Cocínalo a la plancha o al vapor.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 245,
    "proteina": 24,
    "carbohidratos": 26,
    "grasas": 5,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "pescado-empapelado-ligero",
    "nombre": "Pescado empapelado ligero",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/9442Imelda_fish_fillets_16.jpg/960px-9442Imelda_fish_fillets_16.jpg",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de tilapia",
      "1 calabacita",
      "1 jitomate",
      "Limón al gusto"
    ],
    "preparacion": [
      "Sazona el pescado con sal y limón.",
      "Cocínalo a la plancha o al vapor.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 205,
    "proteina": 33,
    "carbohidratos": 11,
    "grasas": 3,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "ensalada-de-atun-ligera",
    "nombre": "Ensalada de atún ligera",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Tuna_sashimi_salad_with_matsushiba_dressing.JPG/960px-Tuna_sashimi_salad_with_matsushiba_dressing.JPG",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "1 lata de atún en agua",
      "1 taza de lechuga",
      "1 jitomate",
      "1/2 pepino"
    ],
    "preparacion": [
      "Sazona el pescado con sal y limón.",
      "Cocínalo a la plancha o al vapor.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 165,
    "proteina": 31,
    "carbohidratos": 7,
    "grasas": 1,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "pechuga-con-ensalada",
    "nombre": "Pechuga con ensalada",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/A_bowl_of_salad.jpg/960px-A_bowl_of_salad.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pechuga de pollo",
      "1 taza de lechuga",
      "1 jitomate",
      "1/2 pepino"
    ],
    "preparacion": [
      "Sazona el pollo con sal y limón.",
      "Cocínalo a la plancha.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 270,
    "proteina": 49,
    "carbohidratos": 7,
    "grasas": 6,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "caldo-ligero-de-pollo",
    "nombre": "Caldo ligero de pollo",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Chicken_fry_2.jpg/960px-Chicken_fry_2.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "100 g de pollo en trozos",
      "1 zanahoria",
      "1 calabacita",
      "1/2 taza de arroz cocido"
    ],
    "preparacion": [
      "Sazona el pollo con sal y limón.",
      "Cocínalo a la plancha.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 335,
    "proteina": 36,
    "carbohidratos": 37,
    "grasas": 5,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "fajitas-ligeras-de-pollo",
    "nombre": "Fajitas ligeras de pollo",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Chicken_Curry_with_Rice.jpg/960px-Chicken_Curry_with_Rice.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pollo en tiras",
      "1/2 pimiento en tiras",
      "1/4 de cebolla",
      "1 tortilla de maíz"
    ],
    "preparacion": [
      "Sazona el pollo con sal y limón.",
      "Cocínalo a la plancha.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 320,
    "proteina": 49,
    "carbohidratos": 18,
    "grasas": 6,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "pollo-con-brocoli",
    "nombre": "Pollo con brócoli",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Grilled_meat_-_chicken_legs_near_Host%C3%A1kov%2C_Vladislav%2C_T%C5%99eb%C3%AD%C4%8D_District.jpg/960px-Grilled_meat_-_chicken_legs_near_Host%C3%A1kov%2C_Vladislav%2C_T%C5%99eb%C3%AD%C4%8D_District.jpg",
    "fotoCredito": "CC BY 3.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pollo a la plancha",
      "1 taza de brócoli al vapor",
      "1 zanahoria"
    ],
    "preparacion": [
      "Sazona el pollo con sal y limón.",
      "Cocínalo a la plancha.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 335,
    "proteina": 51,
    "carbohidratos": 18,
    "grasas": 6,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "pollo-con-calabacita",
    "nombre": "Pollo con calabacita",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Grilled_chicken_in_Thailand.jpg/960px-Grilled_chicken_in_Thailand.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pollo a la plancha",
      "1 calabacita",
      "1 jitomate"
    ],
    "preparacion": [
      "Sazona el pollo con sal y limón.",
      "Cocínalo a la plancha.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 295,
    "proteina": 50,
    "carbohidratos": 11,
    "grasas": 6,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "pollo-con-espinacas",
    "nombre": "Pollo con espinacas",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/CHICKEN_BREAST.jpg/960px-CHICKEN_BREAST.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pollo a la plancha",
      "1 taza de espinaca",
      "1 taza de champiñones"
    ],
    "preparacion": [
      "Sazona el pollo con sal y limón.",
      "Cocínalo a la plancha.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 270,
    "proteina": 51,
    "carbohidratos": 4,
    "grasas": 6,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "pollo-al-limon",
    "nombre": "Pollo al limón",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Male_chicken_(Gallus_gallus_domesticus)_with_prominent_plumage.jpg/960px-Male_chicken_(Gallus_gallus_domesticus)_with_prominent_plumage.jpg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pollo a la plancha",
      "1 taza de brócoli al vapor",
      "Limón y sal al gusto"
    ],
    "preparacion": [
      "Sazona el pollo con sal y limón.",
      "Cocínalo a la plancha.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 300,
    "proteina": 50,
    "carbohidratos": 11,
    "grasas": 6,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "pollo-con-champinones",
    "nombre": "Pollo con champiñones",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Marathon_chicken_prepration.jpg/960px-Marathon_chicken_prepration.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pollo a la plancha",
      "1 taza de champiñones",
      "1/4 de cebolla"
    ],
    "preparacion": [
      "Sazona el pollo con sal y limón.",
      "Cocínalo a la plancha.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 270,
    "proteina": 50,
    "carbohidratos": 5,
    "grasas": 6,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "tacos-ligeros-de-pollo",
    "nombre": "Tacos ligeros de pollo",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/05_Shrimp_Tacos_-_Puebla_Mexican_Food.jpg/960px-05_Shrimp_Tacos_-_Puebla_Mexican_Food.jpg",
    "fotoCredito": "CC BY-SA 2.0 · Wikimedia Commons",
    "ingredientes": [
      "100 g de pollo en tiras",
      "2 tortillas de maíz",
      "1 taza de lechuga picada",
      "2 cdas de salsa"
    ],
    "preparacion": [
      "Sazona el pollo con sal y limón.",
      "Cocínalo a la plancha.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 290,
    "proteina": 35,
    "carbohidratos": 27,
    "grasas": 5,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "pollo-con-nopales",
    "nombre": "Pollo con nopales",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Chicken_6.jpg/960px-Chicken_6.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "150 g de pollo a la plancha",
      "1 nopal en tiras",
      "1 jitomate picado"
    ],
    "preparacion": [
      "Sazona el pollo con sal y limón.",
      "Cocínalo a la plancha.",
      "Sirve con el acompañamiento y come de inmediato."
    ],
    "kcal": 270,
    "proteina": 49,
    "carbohidratos": 7,
    "grasas": 6,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "calabacitas-rellenas-de-requeson",
    "nombre": "Calabacitas rellenas de requesón",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Soubois%2C_WikiCheese_Lausanne%2C_10-2016.jpg/960px-Soubois%2C_WikiCheese_Lausanne%2C_10-2016.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "2 calabacitas",
      "1/2 taza de requesón",
      "1 jitomate picado",
      "30 g de queso panela rallado"
    ],
    "preparacion": [
      "Prepara las verduras: lava, parte y, si hace falta, cuece 5 minutos.",
      "Rellena o acomoda con los demás ingredientes.",
      "Hornea o cocina 10 minutos y sirve de inmediato."
    ],
    "kcal": 270,
    "proteina": 22,
    "carbohidratos": 23,
    "grasas": 10,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "chiles-poblanos-rellenos-de-queso",
    "nombre": "Chiles poblanos rellenos de queso",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Course_-1-_Lightly_toasted_Mexican_herb_salad_with_Cotija_cheese_and_grilled_tomato_(11303571905).jpg/960px-Course_-1-_Lightly_toasted_Mexican_herb_salad_with_Cotija_cheese_and_grilled_tomato_(11303571905).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "2 chiles poblanos asados",
      "30 g de queso panela",
      "1 jitomate para la salsa",
      "1/2 taza de arroz cocido"
    ],
    "preparacion": [
      "Prepara las verduras: lava, parte y, si hace falta, cuece 5 minutos.",
      "Rellena o acomoda con los demás ingredientes.",
      "Hornea o cocina 10 minutos y sirve de inmediato."
    ],
    "kcal": 245,
    "proteina": 10,
    "carbohidratos": 38,
    "grasas": 6,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "berenjena-al-horno-con-queso",
    "nombre": "Berenjena al horno con queso",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Broccoli_Soup_With_Roasted_Bread_(164927623).jpeg/960px-Broccoli_Soup_With_Roasted_Bread_(164927623).jpeg",
    "fotoCredito": "CC BY 3.0 · Wikimedia Commons",
    "ingredientes": [
      "1 berenjena en rebanadas",
      "30 g de queso panela",
      "1 jitomate en rebanadas",
      "1 cdita de aceite"
    ],
    "preparacion": [
      "Prepara las verduras: lava, parte y, si hace falta, cuece 5 minutos.",
      "Rellena o acomoda con los demás ingredientes.",
      "Hornea o cocina 10 minutos y sirve de inmediato."
    ],
    "kcal": 165,
    "proteina": 7,
    "carbohidratos": 12,
    "grasas": 10,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "champinones-rellenos-de-requeson",
    "nombre": "Champiñones rellenos de requesón",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Belper_M%C3%BCrggel_B%2C_WikiCheese_Lausanne.jpg/960px-Belper_M%C3%BCrggel_B%2C_WikiCheese_Lausanne.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "2 tazas de champiñones grandes",
      "1/2 taza de requesón",
      "1 taza de espinaca picada"
    ],
    "preparacion": [
      "Prepara las verduras: lava, parte y, si hace falta, cuece 5 minutos.",
      "Rellena o acomoda con los demás ingredientes.",
      "Hornea o cocina 10 minutos y sirve de inmediato."
    ],
    "kcal": 160,
    "proteina": 19,
    "carbohidratos": 11,
    "grasas": 5,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "pimientos-rellenos-de-quinoa",
    "nombre": "Pimientos rellenos de quinoa",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Egusi_soup_with_vegetables_and_dried_catfish%2C_prawns%2C_beef_and_roasted_cowskin.jpg/960px-Egusi_soup_with_vegetables_and_dried_catfish%2C_prawns%2C_beef_and_roasted_cowskin.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "2 pimientos",
      "1/2 taza de quinoa cocida",
      "1 jitomate picado",
      "30 g de queso panela rallado"
    ],
    "preparacion": [
      "Prepara las verduras: lava, parte y, si hace falta, cuece 5 minutos.",
      "Rellena o acomoda con los demás ingredientes.",
      "Hornea o cocina 10 minutos y sirve de inmediato."
    ],
    "kcal": 240,
    "proteina": 11,
    "carbohidratos": 33,
    "grasas": 7,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "nopales-asados-con-queso",
    "nombre": "Nopales asados con queso",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Salchich%C3%B3n_sausage%2C_roasted_Roma_tomato%2C_boiled_yellow_potatoes%2C_sauerkraut_with_mixed_vegetables%2C_Boston_brown_bread_with_cheddar_cheese%2C_and_cornichons%2C_with_salt%2C_pepper%2C_two_mustards%2C_and_chili_powder_-_Massachusetts.jpg/960px-Salchich%C3%B3n_sausage%2C_roasted_Roma_tomato%2C_boiled_yellow_potatoes%2C_sauerkraut_with_mixed_vegetables%2C_Boston_brown_bread_with_cheddar_cheese%2C_and_cornichons%2C_with_salt%2C_pepper%2C_two_mustards%2C_and_chili_powder_-_Massachusetts.jpg",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "2 nopales",
      "30 g de queso panela",
      "1 jitomate picado",
      "1/4 de cebolla"
    ],
    "preparacion": [
      "Prepara las verduras: lava, parte y, si hace falta, cuece 5 minutos.",
      "Rellena o acomoda con los demás ingredientes.",
      "Hornea o cocina 10 minutos y sirve de inmediato."
    ],
    "kcal": 130,
    "proteina": 8,
    "carbohidratos": 13,
    "grasas": 5,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "coliflor-al-horno-con-queso",
    "nombre": "Coliflor al horno con queso",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Vegetable_biryani_with_beef_roast.jpg/960px-Vegetable_biryani_with_beef_roast.jpg",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "2 tazas de coliflor",
      "30 g de queso panela",
      "1/2 taza de leche descremada"
    ],
    "preparacion": [
      "Prepara las verduras: lava, parte y, si hace falta, cuece 5 minutos.",
      "Rellena o acomoda con los demás ingredientes.",
      "Hornea o cocina 10 minutos y sirve de inmediato."
    ],
    "kcal": 215,
    "proteina": 17,
    "carbohidratos": 23,
    "grasas": 6,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "chayote-relleno-de-atun",
    "nombre": "Chayote relleno de atún",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Tuna_salad_sandwich_(1).jpg/960px-Tuna_salad_sandwich_(1).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "2 chayotes cocidos",
      "1 lata de atún en agua",
      "1 jitomate picado",
      "30 g de queso panela"
    ],
    "preparacion": [
      "Prepara las verduras: lava, parte y, si hace falta, cuece 5 minutos.",
      "Rellena o acomoda con los demás ingredientes.",
      "Hornea o cocina 10 minutos y sirve de inmediato."
    ],
    "kcal": 260,
    "proteina": 36,
    "carbohidratos": 15,
    "grasas": 6,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "brocoli-gratinado-light",
    "nombre": "Brócoli gratinado light",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Roasted_meat_skewers_with_vegetable_gravy.jpg/960px-Roasted_meat_skewers_with_vegetable_gravy.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "2 tazas de brócoli",
      "1 taza de leche descremada",
      "30 g de queso panela"
    ],
    "preparacion": [
      "Prepara las verduras: lava, parte y, si hace falta, cuece 5 minutos.",
      "Rellena o acomoda con los demás ingredientes.",
      "Hornea o cocina 10 minutos y sirve de inmediato."
    ],
    "kcal": 280,
    "proteina": 20,
    "carbohidratos": 35,
    "grasas": 7,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "ejotes-salteados-con-ajo",
    "nombre": "Ejotes salteados con ajo",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Roasted_Tilapia_bream.jpg/960px-Roasted_Tilapia_bream.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "2 tazas de ejotes",
      "1 cdita de aceite",
      "Ajo al gusto",
      "1/2 taza de queso cottage"
    ],
    "preparacion": [
      "Prepara las verduras: lava, parte y, si hace falta, cuece 5 minutos.",
      "Rellena o acomoda con los demás ingredientes.",
      "Hornea o cocina 10 minutos y sirve de inmediato."
    ],
    "kcal": 235,
    "proteina": 18,
    "carbohidratos": 24,
    "grasas": 7,
    "tiempo": "25 min",
    "porciones": 1
  },
  {
    "id": "tostadas-de-atun",
    "nombre": "Tostadas de atún",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Tuna_salad_sandwich.jpg/960px-Tuna_salad_sandwich.jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 lata de atún en agua",
      "2 tostadas horneadas",
      "1/2 jitomate en cubitos",
      "1/4 de cebolla"
    ],
    "preparacion": [
      "Prepara el relleno aparte.",
      "Ponlo encima de las tostadas o en las tortillas.",
      "Sirve y come de inmediato."
    ],
    "kcal": 295,
    "proteina": 34,
    "carbohidratos": 32,
    "grasas": 3,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "tacos-de-pollo-ligeros",
    "nombre": "Tacos de pollo ligeros",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Tacos_-_Tulum_QR_Feb_2020.jpg/960px-Tacos_-_Tulum_QR_Feb_2020.jpg",
    "fotoCredito": "CC BY-SA 2.0 · Wikimedia Commons",
    "ingredientes": [
      "100 g de pollo en tiras",
      "2 tortillas de maíz",
      "1 taza de lechuga picada",
      "2 cdas de salsa"
    ],
    "preparacion": [
      "Prepara el relleno aparte.",
      "Ponlo encima de las tostadas o en las tortillas.",
      "Sirve y come de inmediato."
    ],
    "kcal": 290,
    "proteina": 35,
    "carbohidratos": 27,
    "grasas": 5,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "tostadas-de-frijoles-con-queso",
    "nombre": "Tostadas de frijoles con queso",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Avocado_Toast_(12565663524).jpg/960px-Avocado_Toast_(12565663524).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1/2 taza de frijoles cocidos",
      "2 tostadas horneadas",
      "30 g de queso panela rallado",
      "1/2 jitomate en cubitos"
    ],
    "preparacion": [
      "Prepara el relleno aparte.",
      "Ponlo encima de las tostadas o en las tortillas.",
      "Sirve y come de inmediato."
    ],
    "kcal": 340,
    "proteina": 17,
    "carbohidratos": 51,
    "grasas": 8,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "tostadas-de-requeson",
    "nombre": "Tostadas de requesón",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Sliced_Avocado_Toast.jpg/960px-Sliced_Avocado_Toast.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1/2 taza de requesón",
      "2 tostadas horneadas",
      "1/2 jitomate en cubitos",
      "Salsa al gusto"
    ],
    "preparacion": [
      "Prepara el relleno aparte.",
      "Ponlo encima de las tostadas o en las tortillas.",
      "Sirve y come de inmediato."
    ],
    "kcal": 260,
    "proteina": 17,
    "carbohidratos": 34,
    "grasas": 6,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "tostadas-de-tinga-de-pollo",
    "nombre": "Tostadas de tinga de pollo",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Chicken_2_2.jpg/960px-Chicken_2_2.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "100 g de pollo deshebrado",
      "1 jitomate",
      "1/4 de cebolla",
      "2 tostadas horneadas",
      "1 cda de crema light"
    ],
    "preparacion": [
      "Prepara el relleno aparte.",
      "Ponlo encima de las tostadas o en las tortillas.",
      "Sirve y come de inmediato."
    ],
    "kcal": 350,
    "proteina": 37,
    "carbohidratos": 33,
    "grasas": 8,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "tostadas-de-camaron",
    "nombre": "Tostadas de camarón",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/9442Imelda_fish_fillets_17.jpg/960px-9442Imelda_fish_fillets_17.jpg",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "100 g de camarones",
      "2 tostadas horneadas",
      "1/3 de aguacate",
      "1/2 jitomate en cubitos"
    ],
    "preparacion": [
      "Prepara el relleno aparte.",
      "Ponlo encima de las tostadas o en las tortillas.",
      "Sirve y come de inmediato."
    ],
    "kcal": 335,
    "proteina": 26,
    "carbohidratos": 35,
    "grasas": 10,
    "tiempo": "15 min",
    "porciones": 1
  },
  {
    "id": "yogur-griego-con-fresa",
    "nombre": "Yogur griego con fresa",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Klosterst%C3%BCbel_St._Marienstern_-_Steak_im_Nussmantel_1.JPG/960px-Klosterst%C3%BCbel_St._Marienstern_-_Steak_im_Nussmantel_1.JPG",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "3/4 de taza de yogur griego",
      "1 taza de fresas",
      "1 cda de chía"
    ],
    "preparacion": [
      "Pon el yogur o el queso cottage en un tazón.",
      "Agrega la fruta encima.",
      "Añade el extra y come de inmediato."
    ],
    "kcal": 215,
    "proteina": 20,
    "carbohidratos": 23,
    "grasas": 5,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "queso-cottage-con-durazno",
    "nombre": "Queso cottage con durazno",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Cheese_Platter_(14362170692).jpg/960px-Cheese_Platter_(14362170692).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1/2 taza de queso cottage",
      "1 durazno en rebanadas",
      "15 g de nuez"
    ],
    "preparacion": [
      "Pon el yogur o el queso cottage en un tazón.",
      "Agrega la fruta encima.",
      "Añade el extra y come de inmediato."
    ],
    "kcal": 265,
    "proteina": 17,
    "carbohidratos": 23,
    "grasas": 12,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "yogur-griego-con-manzana",
    "nombre": "Yogur griego con manzana",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Making_Yogurt_(407042703).jpg/960px-Making_Yogurt_(407042703).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "3/4 de taza de yogur griego",
      "1 manzana en cubitos",
      "Canela al gusto"
    ],
    "preparacion": [
      "Pon el yogur o el queso cottage en un tazón.",
      "Agrega la fruta encima.",
      "Añade el extra y come de inmediato."
    ],
    "kcal": 195,
    "proteina": 18,
    "carbohidratos": 31,
    "grasas": 0,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "queso-cottage-con-pina",
    "nombre": "Queso cottage con piña",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Business_class_cheese_plate_on_Fiji_Airways_910.jpg/960px-Business_class_cheese_plate_on_Fiji_Airways_910.jpg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "1/2 taza de queso cottage",
      "1 taza de piña en cubitos",
      "1 cda de coco rallado"
    ],
    "preparacion": [
      "Pon el yogur o el queso cottage en un tazón.",
      "Agrega la fruta encima.",
      "Añade el extra y come de inmediato."
    ],
    "kcal": 235,
    "proteina": 15,
    "carbohidratos": 30,
    "grasas": 6,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "yogur-griego-con-frutos-rojos",
    "nombre": "Yogur griego con frutos rojos",
    "comida": "cena",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Making_Yogurt_(407042450).jpg/960px-Making_Yogurt_(407042450).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "3/4 de taza de yogur griego",
      "1/2 taza de frutos rojos",
      "1/4 de taza de granola"
    ],
    "preparacion": [
      "Pon el yogur o el queso cottage en un tazón.",
      "Agrega la fruta encima.",
      "Añade el extra y come de inmediato."
    ],
    "kcal": 250,
    "proteina": 20,
    "carbohidratos": 33,
    "grasas": 4,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "yogur-griego-con-fresas",
    "nombre": "Yogur griego con fresas",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Steak_with_mashed_potatoes_and_caramelised_onions.jpg/960px-Steak_with_mashed_potatoes_and_caramelised_onions.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "3/4 de taza de yogur griego",
      "1 taza de fresas"
    ],
    "preparacion": [
      "Pon todo en un tazón pequeño.",
      "Mezcla y come de inmediato."
    ],
    "kcal": 150,
    "proteina": 18,
    "carbohidratos": 18,
    "grasas": 1,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "yogur-griego-con-granola",
    "nombre": "Yogur griego con granola",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Yogurt_to_be_used_in_reverse_spherification.jpg/960px-Yogurt_to_be_used_in_reverse_spherification.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "3/4 de taza de yogur griego",
      "1/4 de taza de granola",
      "1 cdita de miel"
    ],
    "preparacion": [
      "Pon todo en un tazón pequeño.",
      "Mezcla y come de inmediato."
    ],
    "kcal": 225,
    "proteina": 19,
    "carbohidratos": 28,
    "grasas": 4,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "durazno-con-queso-cottage",
    "nombre": "Durazno con queso cottage",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Cheese_%26_meat_plate_at_the_girl_%26_the_fig_-_Sarah_Stierch.jpg/960px-Cheese_%26_meat_plate_at_the_girl_%26_the_fig_-_Sarah_Stierch.jpg",
    "fotoCredito": "CC BY 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1/2 taza de queso cottage",
      "1 durazno en rebanadas"
    ],
    "preparacion": [
      "Pon todo en un tazón pequeño.",
      "Mezcla y come de inmediato."
    ],
    "kcal": 170,
    "proteina": 15,
    "carbohidratos": 21,
    "grasas": 3,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "yogur-griego-con-platano",
    "nombre": "Yogur griego con plátano",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Yogurt_seller.jpg/960px-Yogurt_seller.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "3/4 de taza de yogur griego",
      "1/2 plátano en rodajas",
      "1 cda de chía"
    ],
    "preparacion": [
      "Pon todo en un tazón pequeño.",
      "Mezcla y come de inmediato."
    ],
    "kcal": 270,
    "proteina": 20,
    "carbohidratos": 38,
    "grasas": 4,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "queso-cottage-con-fresas",
    "nombre": "Queso cottage con fresas",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Steak_and_potato_(2378021458).jpg/960px-Steak_and_potato_(2378021458).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1/2 taza de queso cottage",
      "1 taza de fresas"
    ],
    "preparacion": [
      "Pon todo en un tazón pequeño.",
      "Mezcla y come de inmediato."
    ],
    "kcal": 160,
    "proteina": 15,
    "carbohidratos": 18,
    "grasas": 3,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "yogur-griego-con-arandanos",
    "nombre": "Yogur griego con arándanos",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/The_Awesome_Culture_Flavoured_Yogurt_Drinks.jpg/960px-The_Awesome_Culture_Flavoured_Yogurt_Drinks.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "3/4 de taza de yogur griego",
      "1/2 taza de arándanos",
      "15 g de almendra picada"
    ],
    "preparacion": [
      "Pon todo en un tazón pequeño.",
      "Mezcla y come de inmediato."
    ],
    "kcal": 230,
    "proteina": 21,
    "carbohidratos": 20,
    "grasas": 8,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "pina-en-cubos-con-queso-cottage",
    "nombre": "Piña en cubos con queso cottage",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Cheese_%26_meat_plate_-_Sarah_Stierch.jpg/960px-Cheese_%26_meat_plate_-_Sarah_Stierch.jpg",
    "fotoCredito": "CC BY 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1/2 taza de queso cottage",
      "1 taza de piña en cubitos"
    ],
    "preparacion": [
      "Pon todo en un tazón pequeño.",
      "Mezcla y come de inmediato."
    ],
    "kcal": 195,
    "proteina": 15,
    "carbohidratos": 28,
    "grasas": 3,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "yogur-griego-con-cacao",
    "nombre": "Yogur griego con cacao",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Yogurt%2C_grape_-_32916790867.jpg/960px-Yogurt%2C_grape_-_32916790867.jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "3/4 de taza de yogur griego",
      "1 cda de cacao",
      "1 cdita de miel"
    ],
    "preparacion": [
      "Pon todo en un tazón pequeño.",
      "Mezcla y come de inmediato."
    ],
    "kcal": 135,
    "proteina": 18,
    "carbohidratos": 14,
    "grasas": 1,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "queso-cottage-con-manzana",
    "nombre": "Queso cottage con manzana",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Quesos-LaRural-00921.jpg/960px-Quesos-LaRural-00921.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1/2 taza de queso cottage",
      "1 manzana en cubitos",
      "Canela al gusto"
    ],
    "preparacion": [
      "Pon todo en un tazón pequeño.",
      "Mezcla y come de inmediato."
    ],
    "kcal": 205,
    "proteina": 15,
    "carbohidratos": 31,
    "grasas": 3,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "yogur-griego-con-miel-y-nuez",
    "nombre": "Yogur griego con miel y nuez",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Yogurt%2C_grape.jpg/960px-Yogurt%2C_grape.jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "3/4 de taza de yogur griego",
      "1 cdita de miel",
      "15 g de nuez picada"
    ],
    "preparacion": [
      "Pon todo en un tazón pequeño.",
      "Mezcla y come de inmediato."
    ],
    "kcal": 210,
    "proteina": 19,
    "carbohidratos": 13,
    "grasas": 9,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "manzana-en-rebanadas-con-crema-de-cacahuate",
    "nombre": "Manzana en rebanadas con crema de cacahuate",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Song_dynasty's_'patriotic_soup'_(prepared_in_Clovis_California)_%E5%AE%8B%E6%9C%9D%E7%9A%84%E2%80%9C%E8%AD%B7%E5%9C%8B%E8%8F%9C%E2%80%9D%EF%BC%88%E5%9C%A8%E5%8A%A0%E5%88%A9%E7%A6%8F%E5%B0%BC%E4%BA%9E%E5%85%8B%E6%B4%9B%E7%B6%AD%E6%96%AF%E5%B8%82%E8%A3%BD%E5%82%99%EF%BC%89(4)%E3%80%82.jpg/960px-Song_dynasty's_'patriotic_soup'_(prepared_in_Clovis_California)_%E5%AE%8B%E6%9C%9D%E7%9A%84%E2%80%9C%E8%AD%B7%E5%9C%8B%E8%8F%9C%E2%80%9D%EF%BC%88%E5%9C%A8%E5%8A%A0%E5%88%A9%E7%A6%8F%E5%B0%BC%E4%BA%9E%E5%85%8B%E6%B4%9B%E7%B6%AD%E6%96%AF%E5%B8%82%E8%A3%BD%E5%82%99%EF%BC%89(4)%E3%80%82.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1 manzana en rebanadas",
      "1 cda de crema de cacahuate"
    ],
    "preparacion": [
      "Parte la fruta.",
      "Pon la proteína encima o al lado.",
      "Come de inmediato."
    ],
    "kcal": 205,
    "proteina": 5,
    "carbohidratos": 28,
    "grasas": 8,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "platano-con-crema-de-cacahuate",
    "nombre": "Plátano con crema de cacahuate",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Song_dynasty's_'patriotic_soup'_with_tofu.jpg/960px-Song_dynasty's_'patriotic_soup'_with_tofu.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1 plátano",
      "1 cda de crema de cacahuate"
    ],
    "preparacion": [
      "Parte la fruta.",
      "Pon la proteína encima o al lado.",
      "Come de inmediato."
    ],
    "kcal": 215,
    "proteina": 5,
    "carbohidratos": 30,
    "grasas": 8,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "pera-en-cubos-con-yogur-griego",
    "nombre": "Pera en cubos con yogur griego",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/BananaYogurt.jpg/960px-BananaYogurt.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1 pera en cubitos",
      "3/4 de taza de yogur griego"
    ],
    "preparacion": [
      "Parte la fruta.",
      "Pon la proteína encima o al lado.",
      "Come de inmediato."
    ],
    "kcal": 205,
    "proteina": 18,
    "carbohidratos": 33,
    "grasas": 0,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "fresas-con-yogur-griego",
    "nombre": "Fresas con yogur griego",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Steak_and_onions.jpg/960px-Steak_and_onions.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de fresas",
      "3/4 de taza de yogur griego"
    ],
    "preparacion": [
      "Parte la fruta.",
      "Pon la proteína encima o al lado.",
      "Come de inmediato."
    ],
    "kcal": 150,
    "proteina": 18,
    "carbohidratos": 18,
    "grasas": 1,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "papaya-en-cubos-con-yogur-griego",
    "nombre": "Papaya en cubos con yogur griego",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Yogurt_drinks_in_baskets.jpg/960px-Yogurt_drinks_in_baskets.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de papaya en cubitos",
      "3/4 de taza de yogur griego"
    ],
    "preparacion": [
      "Parte la fruta.",
      "Pon la proteína encima o al lado.",
      "Come de inmediato."
    ],
    "kcal": 160,
    "proteina": 18,
    "carbohidratos": 21,
    "grasas": 0,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "melon-en-cubos-con-queso-cottage",
    "nombre": "Melón en cubos con queso cottage",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Cheese_plate_at_Lake_Sonoma_Winery_-_Sarah_Stierch.jpg/960px-Cheese_plate_at_Lake_Sonoma_Winery_-_Sarah_Stierch.jpg",
    "fotoCredito": "CC BY 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de melón en cubitos",
      "1/2 taza de queso cottage"
    ],
    "preparacion": [
      "Parte la fruta.",
      "Pon la proteína encima o al lado.",
      "Come de inmediato."
    ],
    "kcal": 165,
    "proteina": 15,
    "carbohidratos": 20,
    "grasas": 3,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "sandia-en-cubos-con-queso-panela",
    "nombre": "Sandía en cubos con queso panela",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Cheese_platter%2C_french_style_(42231088730).jpg/960px-Cheese_platter%2C_french_style_(42231088730).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de sandía en cubitos",
      "30 g de queso panela en cubitos"
    ],
    "preparacion": [
      "Parte la fruta.",
      "Pon la proteína encima o al lado.",
      "Come de inmediato."
    ],
    "kcal": 120,
    "proteina": 6,
    "carbohidratos": 12,
    "grasas": 5,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "uvas-con-queso-panela",
    "nombre": "Uvas con queso panela",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Cheese_plate_(29957836238).jpg/960px-Cheese_plate_(29957836238).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de uvas",
      "30 g de queso panela en cubitos"
    ],
    "preparacion": [
      "Parte la fruta.",
      "Pon la proteína encima o al lado.",
      "Come de inmediato."
    ],
    "kcal": 185,
    "proteina": 6,
    "carbohidratos": 29,
    "grasas": 5,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "mango-con-queso-cottage",
    "nombre": "Mango con queso cottage",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Vine_%26_Dine_Cheese_plate_New_Orleans.jpg/960px-Vine_%26_Dine_Cheese_plate_New_Orleans.jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de mango en cubitos",
      "1/2 taza de queso cottage"
    ],
    "preparacion": [
      "Parte la fruta.",
      "Pon la proteína encima o al lado.",
      "Come de inmediato."
    ],
    "kcal": 210,
    "proteina": 15,
    "carbohidratos": 31,
    "grasas": 3,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "kiwi-con-yogur-griego",
    "nombre": "Kiwi con yogur griego",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Meiji_Milk_LG21_Yogurt.jpg/960px-Meiji_Milk_LG21_Yogurt.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1 kiwi en rodajas",
      "3/4 de taza de yogur griego"
    ],
    "preparacion": [
      "Parte la fruta.",
      "Pon la proteína encima o al lado.",
      "Come de inmediato."
    ],
    "kcal": 145,
    "proteina": 18,
    "carbohidratos": 17,
    "grasas": 0,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "puno-de-nueces",
    "nombre": "Puño de nueces",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Mixed_nuts_bowl.jpg/960px-Mixed_nuts_bowl.jpg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "30 g de nuez"
    ],
    "preparacion": [
      "Sirve en un tazón pequeño.",
      "Come despacio, masticando bien."
    ],
    "kcal": 195,
    "proteina": 4,
    "carbohidratos": 4,
    "grasas": 18,
    "tiempo": "2 min",
    "porciones": 1
  },
  {
    "id": "puno-de-almendras",
    "nombre": "Puño de almendras",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Mixed_nuts_small_tile.jpg/960px-Mixed_nuts_small_tile.jpg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "30 g de almendras"
    ],
    "preparacion": [
      "Sirve en un tazón pequeño.",
      "Come despacio, masticando bien."
    ],
    "kcal": 185,
    "proteina": 6,
    "carbohidratos": 6,
    "grasas": 15,
    "tiempo": "2 min",
    "porciones": 1
  },
  {
    "id": "puno-de-cacahuates",
    "nombre": "Puño de cacahuates",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Mixed_nuts_small_white1.jpg/960px-Mixed_nuts_small_white1.jpg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "30 g de cacahuates"
    ],
    "preparacion": [
      "Sirve en un tazón pequeño.",
      "Come despacio, masticando bien."
    ],
    "kcal": 180,
    "proteina": 8,
    "carbohidratos": 5,
    "grasas": 14,
    "tiempo": "2 min",
    "porciones": 1
  },
  {
    "id": "mezcla-de-nueces-y-semillas",
    "nombre": "Mezcla de nueces y semillas",
    "comida": "snack",
    "objetivos": [
      "mantenerse"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Mixed_nuts_small_white2.jpg/960px-Mixed_nuts_small_white2.jpg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "15 g de nuez",
      "15 g de almendras",
      "2 cdas de semilla de calabaza"
    ],
    "preparacion": [
      "Sirve en un tazón pequeño.",
      "Come despacio, masticando bien."
    ],
    "kcal": 285,
    "proteina": 10,
    "carbohidratos": 8,
    "grasas": 24,
    "tiempo": "2 min",
    "porciones": 1
  },
  {
    "id": "semillas-de-calabaza-tostadas",
    "nombre": "Semillas de calabaza tostadas",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Avocado_toast_in_Stockholm%2C_Sweden.jpg/960px-Avocado_toast_in_Stockholm%2C_Sweden.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "2 cdas de semilla de calabaza",
      "Sal al gusto"
    ],
    "preparacion": [
      "Sirve en un tazón pequeño.",
      "Come despacio, masticando bien."
    ],
    "kcal": 95,
    "proteina": 5,
    "carbohidratos": 3,
    "grasas": 7,
    "tiempo": "2 min",
    "porciones": 1
  },
  {
    "id": "nuez-con-arandanos",
    "nombre": "Nuez con arándanos",
    "comida": "snack",
    "objetivos": [
      "mantenerse"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Mixed_nuts_small_white3.jpg/960px-Mixed_nuts_small_white3.jpg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "30 g de nuez",
      "1/2 taza de arándanos"
    ],
    "preparacion": [
      "Sirve en un tazón pequeño.",
      "Come despacio, masticando bien."
    ],
    "kcal": 240,
    "proteina": 5,
    "carbohidratos": 15,
    "grasas": 18,
    "tiempo": "2 min",
    "porciones": 1
  },
  {
    "id": "almendras-con-chocolate",
    "nombre": "Almendras con chocolate",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "30 g de almendras",
      "1 cda de cacao en polvo"
    ],
    "preparacion": [
      "Sirve en un tazón pequeño.",
      "Come despacio, masticando bien."
    ],
    "kcal": 205,
    "proteina": 7,
    "carbohidratos": 9,
    "grasas": 16,
    "tiempo": "2 min",
    "porciones": 1
  },
  {
    "id": "cacahuates-con-pasas",
    "nombre": "Cacahuates con pasas",
    "comida": "snack",
    "objetivos": [
      "mantenerse"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Mixed_nuts_small_wood1.jpg/960px-Mixed_nuts_small_wood1.jpg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "30 g de cacahuates",
      "2 cdas de pasas"
    ],
    "preparacion": [
      "Sirve en un tazón pequeño.",
      "Come despacio, masticando bien."
    ],
    "kcal": 245,
    "proteina": 9,
    "carbohidratos": 21,
    "grasas": 14,
    "tiempo": "2 min",
    "porciones": 1
  },
  {
    "id": "batido-de-platano-y-avena",
    "nombre": "Batido de plátano y avena",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Fresh-mango-smoothie_01.jpg/960px-Fresh-mango-smoothie_01.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1 plátano",
      "1/2 taza de avena",
      "1 taza de leche descremada"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Licúa 1 minuto y sirve de inmediato."
    ],
    "kcal": 355,
    "proteina": 14,
    "carbohidratos": 66,
    "grasas": 4,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "batido-de-fresa-y-yogur",
    "nombre": "Batido de fresa y yogur",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Red_berry_smoothie_in_a_jar_(23698836144).jpg/960px-Red_berry_smoothie_in_a_jar_(23698836144).jpg",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de fresas",
      "3/4 de taza de yogur griego",
      "1 taza de leche descremada"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Licúa 1 minuto y sirve de inmediato."
    ],
    "kcal": 235,
    "proteina": 26,
    "carbohidratos": 30,
    "grasas": 1,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "batido-de-mango",
    "nombre": "Batido de mango",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/2009-365-146_Water_Melon_Smoothie_(3570991499).jpg/960px-2009-365-146_Water_Melon_Smoothie_(3570991499).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de mango",
      "3/4 de taza de yogur griego",
      "1 taza de leche descremada"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Licúa 1 minuto y sirve de inmediato."
    ],
    "kcal": 285,
    "proteina": 26,
    "carbohidratos": 43,
    "grasas": 1,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "batido-de-cacao",
    "nombre": "Batido de cacao",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Praha_Bistro_Z%C3%A1meck%C3%A9_schody_Smoothies.jpg/960px-Praha_Bistro_Z%C3%A1meck%C3%A9_schody_Smoothies.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1 cda de cacao",
      "1 plátano",
      "1 taza de leche descremada",
      "1/2 taza de avena"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Licúa 1 minuto y sirve de inmediato."
    ],
    "kcal": 375,
    "proteina": 15,
    "carbohidratos": 69,
    "grasas": 4,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "batido-de-cafe",
    "nombre": "Batido de café",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Acai_Smoothie_Bowls_(Unsplash).jpg/960px-Acai_Smoothie_Bowls_(Unsplash).jpg",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de café frío",
      "1 plátano",
      "1 taza de leche descremada"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Licúa 1 minuto y sirve de inmediato."
    ],
    "kcal": 205,
    "proteina": 9,
    "carbohidratos": 40,
    "grasas": 1,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "batido-verde",
    "nombre": "Batido verde",
    "comida": "snack",
    "objetivos": [
      "mantenerse"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Smoothie_bowlin_(Unsplash).jpg/960px-Smoothie_bowlin_(Unsplash).jpg",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de espinaca",
      "1 plátano",
      "1 taza de piña",
      "1 taza de leche de almendra"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Licúa 1 minuto y sirve de inmediato."
    ],
    "kcal": 255,
    "proteina": 4,
    "carbohidratos": 52,
    "grasas": 4,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "batido-de-vainilla",
    "nombre": "Batido de vainilla",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Zen_Smoothie_Zone_(50299744).jpeg/960px-Zen_Smoothie_Zone_(50299744).jpeg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de leche descremada",
      "3/4 de taza de yogur griego",
      "1/2 plátano",
      "Vainilla al gusto"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Licúa 1 minuto y sirve de inmediato."
    ],
    "kcal": 235,
    "proteina": 26,
    "carbohidratos": 32,
    "grasas": 1,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "batido-de-papaya",
    "nombre": "Batido de papaya",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Apple_orange_smoothie_(34365737850).jpg/960px-Apple_orange_smoothie_(34365737850).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de papaya",
      "3/4 de taza de yogur griego",
      "1 taza de leche descremada"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Licúa 1 minuto y sirve de inmediato."
    ],
    "kcal": 240,
    "proteina": 26,
    "carbohidratos": 33,
    "grasas": 1,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "batido-de-manzana",
    "nombre": "Batido de manzana",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Smoothie_booth_2020.jpg/960px-Smoothie_booth_2020.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1 manzana sin semillas",
      "1/2 taza de avena",
      "1 taza de leche descremada",
      "Canela al gusto"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Licúa 1 minuto y sirve de inmediato."
    ],
    "kcal": 345,
    "proteina": 14,
    "carbohidratos": 64,
    "grasas": 4,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "batido-de-frutos-rojos",
    "nombre": "Batido de frutos rojos",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Green_Smoothie.jpg/960px-Green_Smoothie.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1/2 taza de frutos rojos",
      "3/4 de taza de yogur griego",
      "1 taza de leche descremada"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Licúa 1 minuto y sirve de inmediato."
    ],
    "kcal": 220,
    "proteina": 26,
    "carbohidratos": 28,
    "grasas": 1,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "zanahoria-con-hummus",
    "nombre": "Zanahoria con hummus",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Skordalia%2C_hummus_and_vegetables.jpg/960px-Skordalia%2C_hummus_and_vegetables.jpg",
    "fotoCredito": "CC BY-SA 2.0 · Wikimedia Commons",
    "ingredientes": [
      "2 zanahorias en bastones",
      "2 cdas de hummus"
    ],
    "preparacion": [
      "Lava y corta la verdura.",
      "Sirve con el dip al lado.",
      "Come de inmediato."
    ],
    "kcal": 135,
    "proteina": 4,
    "carbohidratos": 20,
    "grasas": 4,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "pepino-con-yogur",
    "nombre": "Pepino con yogur",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Abstract_Tube_Yogurt.jpg/960px-Abstract_Tube_Yogurt.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1 pepino en rodajas",
      "3/4 de taza de yogur griego",
      "Limón y sal al gusto"
    ],
    "preparacion": [
      "Lava y corta la verdura.",
      "Sirve con el dip al lado.",
      "Come de inmediato."
    ],
    "kcal": 100,
    "proteina": 18,
    "carbohidratos": 8,
    "grasas": 0,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "apio-con-crema-de-cacahuate",
    "nombre": "Apio con crema de cacahuate",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Vegetable_soup_and_beer_in_Tapiola.jpg/960px-Vegetable_soup_and_beer_in_Tapiola.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de apio en bastones",
      "1 cda de crema de cacahuate"
    ],
    "preparacion": [
      "Lava y corta la verdura.",
      "Sirve con el dip al lado.",
      "Come de inmediato."
    ],
    "kcal": 115,
    "proteina": 5,
    "carbohidratos": 6,
    "grasas": 8,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "jicama-con-limon",
    "nombre": "Jícama con limón",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Chayote_Jicama_Slaw_with_Handmade_Tortillas_(4605750948).jpg/960px-Chayote_Jicama_Slaw_with_Handmade_Tortillas_(4605750948).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de jícama en bastones",
      "Limón y sal al gusto"
    ],
    "preparacion": [
      "Lava y corta la verdura.",
      "Sirve con el dip al lado.",
      "Come de inmediato."
    ],
    "kcal": 50,
    "proteina": 1,
    "carbohidratos": 12,
    "grasas": 0,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "brocoli-con-dip-de-yogur",
    "nombre": "Brócoli con dip de yogur",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Yogurt_made_from_EM_rice_wash.jpg/960px-Yogurt_made_from_EM_rice_wash.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de brócoli al vapor",
      "3/4 de taza de yogur griego",
      "Limón y sal al gusto"
    ],
    "preparacion": [
      "Lava y corta la verdura.",
      "Sirve con el dip al lado.",
      "Come de inmediato."
    ],
    "kcal": 155,
    "proteina": 21,
    "carbohidratos": 17,
    "grasas": 1,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "pimiento-con-hummus",
    "nombre": "Pimiento con hummus",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Vegetable_and_Basil-Garlic_Hummus_Wrap_(4800115998).jpg/960px-Vegetable_and_Basil-Garlic_Hummus_Wrap_(4800115998).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 pimiento en tiras",
      "2 cdas de hummus"
    ],
    "preparacion": [
      "Lava y corta la verdura.",
      "Sirve con el dip al lado.",
      "Come de inmediato."
    ],
    "kcal": 85,
    "proteina": 3,
    "carbohidratos": 10,
    "grasas": 4,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "calabacita-con-dip-de-yogur",
    "nombre": "Calabacita con dip de yogur",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Yogurt_fruit_bowl.jpg/960px-Yogurt_fruit_bowl.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1 calabacita en bastones",
      "3/4 de taza de yogur griego"
    ],
    "preparacion": [
      "Lava y corta la verdura.",
      "Sirve con el dip al lado.",
      "Come de inmediato."
    ],
    "kcal": 135,
    "proteina": 19,
    "carbohidratos": 13,
    "grasas": 1,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "pepino-con-hummus",
    "nombre": "Pepino con hummus",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Vegetables_and_Hummus_(7271118362).jpg/960px-Vegetables_and_Hummus_(7271118362).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 pepino en rodajas",
      "2 cdas de hummus"
    ],
    "preparacion": [
      "Lava y corta la verdura.",
      "Sirve con el dip al lado.",
      "Come de inmediato."
    ],
    "kcal": 80,
    "proteina": 3,
    "carbohidratos": 8,
    "grasas": 4,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "huevo-cocido",
    "nombre": "Huevo cocido",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Boiled_eggs%2C_increasing_in_boiling_time_from_left_to_right.jpg/960px-Boiled_eggs%2C_increasing_in_boiling_time_from_left_to_right.jpg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "1 huevo cocido",
      "Sal al gusto"
    ],
    "preparacion": [
      "Prepara los ingredientes.",
      "Sirve en un plato pequeño y come de inmediato."
    ],
    "kcal": 70,
    "proteina": 6,
    "carbohidratos": 1,
    "grasas": 5,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "claras-con-sal-y-limon",
    "nombre": "Claras con sal y limón",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Boiled_Egg_-_Crossection.jpg/960px-Boiled_Egg_-_Crossection.jpg",
    "fotoCredito": "CC BY-SA 2.0 · Wikimedia Commons",
    "ingredientes": [
      "4 claras cocidas",
      "Sal y limón al gusto"
    ],
    "preparacion": [
      "Prepara los ingredientes.",
      "Sirve en un plato pequeño y come de inmediato."
    ],
    "kcal": 60,
    "proteina": 14,
    "carbohidratos": 1,
    "grasas": 0,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "atun-con-galletas-integrales",
    "nombre": "Atún con galletas integrales",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Tuna_salad%2C_Milicz.jpg/960px-Tuna_salad%2C_Milicz.jpg",
    "fotoCredito": "CC BY-SA 4.0 · Wikimedia Commons",
    "ingredientes": [
      "1 lata de atún en agua",
      "3 galletas integrales",
      "1/2 jitomate en cubitos"
    ],
    "preparacion": [
      "Prepara los ingredientes.",
      "Sirve en un plato pequeño y come de inmediato."
    ],
    "kcal": 235,
    "proteina": 32,
    "carbohidratos": 20,
    "grasas": 3,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "sardinas-con-limon",
    "nombre": "Sardinas con limón",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/9442Imelda_fish_fillets_19.jpg/960px-9442Imelda_fish_fillets_19.jpg",
    "fotoCredito": "CC0 · Wikimedia Commons",
    "ingredientes": [
      "1 lata de sardinas",
      "Limón al gusto",
      "3 galletas integrales"
    ],
    "preparacion": [
      "Prepara los ingredientes.",
      "Sirve en un plato pequeño y come de inmediato."
    ],
    "kcal": 235,
    "proteina": 22,
    "carbohidratos": 16,
    "grasas": 9,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "atun-con-pepino",
    "nombre": "Atún con pepino",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Day_242-_Tuna_Salad_(8028465782).jpg/960px-Day_242-_Tuna_Salad_(8028465782).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 lata de atún en agua",
      "1/2 pepino en rodajas",
      "Limón al gusto"
    ],
    "preparacion": [
      "Prepara los ingredientes.",
      "Sirve en un plato pequeño y come de inmediato."
    ],
    "kcal": 135,
    "proteina": 30,
    "carbohidratos": 2,
    "grasas": 1,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "huevo-cocido-con-aguacate",
    "nombre": "Huevo cocido con aguacate",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Half_boiled_eggs_with_coffee.jpg/960px-Half_boiled_eggs_with_coffee.jpg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "1 huevo cocido",
      "1/3 de aguacate",
      "Sal al gusto"
    ],
    "preparacion": [
      "Prepara los ingredientes.",
      "Sirve en un plato pequeño y come de inmediato."
    ],
    "kcal": 155,
    "proteina": 7,
    "carbohidratos": 5,
    "grasas": 12,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "atun-con-jitomate",
    "nombre": "Atún con jitomate",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Day_245-_Tuna_Salad_(8045315284).jpg/960px-Day_245-_Tuna_Salad_(8045315284).jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 lata de atún en agua",
      "1 jitomate en cubitos",
      "1/4 de cebolla picada"
    ],
    "preparacion": [
      "Prepara los ingredientes.",
      "Sirve en un plato pequeño y come de inmediato."
    ],
    "kcal": 155,
    "proteina": 30,
    "carbohidratos": 6,
    "grasas": 1,
    "tiempo": "5 min",
    "porciones": 1
  },
  {
    "id": "gelatina-light-con-fruta",
    "nombre": "Gelatina light con fruta",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "1 taza de gelatina light",
      "1/2 taza de fresas"
    ],
    "preparacion": [
      "Prepara los ingredientes como indica la receta.",
      "Sirve en un tazón pequeño.",
      "Come despacio y disfruta."
    ],
    "kcal": 80,
    "proteina": 3,
    "carbohidratos": 16,
    "grasas": 1,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "manzana-horneada-con-canela",
    "nombre": "Manzana horneada con canela",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&q=80",
    "fotoCredito": "Foto: Unsplash",
    "ingredientes": [
      "1 manzana",
      "Canela al gusto",
      "15 g de nuez picada"
    ],
    "preparacion": [
      "Prepara los ingredientes como indica la receta.",
      "Sirve en un tazón pequeño.",
      "Come despacio y disfruta."
    ],
    "kcal": 200,
    "proteina": 3,
    "carbohidratos": 27,
    "grasas": 9,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "platano-con-cacao",
    "nombre": "Plátano con cacao",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Dessert-miam-miam-p1010507.jpg/960px-Dessert-miam-miam-p1010507.jpg",
    "fotoCredito": "CC BY-SA 2.0 fr · Wikimedia Commons",
    "ingredientes": [
      "1 plátano en rodajas",
      "1 cda de cacao en polvo",
      "1 cda de coco rallado"
    ],
    "preparacion": [
      "Prepara los ingredientes como indica la receta.",
      "Sirve en un tazón pequeño.",
      "Come despacio y disfruta."
    ],
    "kcal": 175,
    "proteina": 2,
    "carbohidratos": 32,
    "grasas": 4,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "paletas-de-yogur-con-fresa",
    "nombre": "Paletas de yogur con fresa",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar",
      "ganar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Dessert_aux_pommes_et_fraises_by_Mikani.jpg/960px-Dessert_aux_pommes_et_fraises_by_Mikani.jpg",
    "fotoCredito": "CC BY-SA 3.0 · Wikimedia Commons",
    "ingredientes": [
      "3/4 de taza de yogur griego",
      "1 taza de fresas",
      "1 cdita de miel"
    ],
    "preparacion": [
      "Prepara los ingredientes como indica la receta.",
      "Sirve en un tazón pequeño.",
      "Come despacio y disfruta."
    ],
    "kcal": 170,
    "proteina": 18,
    "carbohidratos": 23,
    "grasas": 1,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "fresas-con-chocolate",
    "nombre": "Fresas con chocolate",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Fruit_dessert_in_Armenia.jpg/960px-Fruit_dessert_in_Armenia.jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de fresas",
      "1 cda de cacao en polvo",
      "1 cdita de miel"
    ],
    "preparacion": [
      "Prepara los ingredientes como indica la receta.",
      "Sirve en un tazón pequeño.",
      "Come despacio y disfruta."
    ],
    "kcal": 95,
    "proteina": 2,
    "carbohidratos": 20,
    "grasas": 1,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "pera-horneada-con-canela",
    "nombre": "Pera horneada con canela",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Fruit_cup_dessert.jpg/960px-Fruit_cup_dessert.jpg",
    "fotoCredito": "Public domain · Wikimedia Commons",
    "ingredientes": [
      "1 pera",
      "Canela al gusto",
      "15 g de nuez picada"
    ],
    "preparacion": [
      "Prepara los ingredientes como indica la receta.",
      "Sirve en un tazón pequeño.",
      "Come despacio y disfruta."
    ],
    "kcal": 210,
    "proteina": 3,
    "carbohidratos": 29,
    "grasas": 9,
    "tiempo": "10 min",
    "porciones": 1
  },
  {
    "id": "pina-asada-con-canela",
    "nombre": "Piña asada con canela",
    "comida": "snack",
    "objetivos": [
      "mantenerse",
      "bajar"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Fresh_Fruit_Dessert.jpg/960px-Fresh_Fruit_Dessert.jpg",
    "fotoCredito": "CC BY 2.0 · Wikimedia Commons",
    "ingredientes": [
      "1 taza de piña",
      "Canela al gusto",
      "1 cda de coco rallado"
    ],
    "preparacion": [
      "Prepara los ingredientes como indica la receta.",
      "Sirve en un tazón pequeño.",
      "Come despacio y disfruta."
    ],
    "kcal": 130,
    "proteina": 1,
    "carbohidratos": 24,
    "grasas": 4,
    "tiempo": "10 min",
    "porciones": 1
  }
]
