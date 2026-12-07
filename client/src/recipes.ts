// Recetas fitness con foto real (Unsplash, Wikimedia Commons, Pexels y Flickr, licencia libre).
// 7 recetas llevan foto generada con IA (archivo local en client/public/recetas/,
// se ve también sin internet): no existía foto real del platillo con licencia
// libre y Salvador ordenó que ninguna receta quedara sin foto (2026-12-06).
// Su crédito lo dice: "Imagen generada con IA".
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Banana_blueberry_oatmeal.jpg/960px-Banana_blueberry_oatmeal.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 4.0",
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
    "foto": "https://images.pexels.com/photos/5539849/pexels-photo-5539849.jpeg?auto=compress&cs=tinysrgb&w=960",
    "fotoCredito": "Foto: Pexels · Licencia libre",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Apple_oatmeal_3.jpg/960px-Apple_oatmeal_3.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Tropical_Fruit_%26_Nut_Overnight_Oats_Bowl.jpg/960px-Tropical_Fruit_%26_Nut_Overnight_Oats_Bowl.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Granola_oatmeal_with_soymilk_flickr_user_daisybush.jpg/960px-Granola_oatmeal_with_soymilk_flickr_user_daisybush.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://live.staticflickr.com/3211/2937309004_820195af3c_b.jpg",
    "fotoCredito": "Foto: ryanlachica · Flickr · CC BY-SA 2.0",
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
    "foto": "https://live.staticflickr.com/4132/5026654212_64b1eb500d_b.jpg",
    "fotoCredito": "Foto: Vegan Feast Catering · Flickr · CC BY 2.0",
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
    "foto": "https://pd.w.org/2026/06/8986a2835b4718207.21031253.jpeg",
    "fotoCredito": "Foto: Manjil Aryal · WordPress Photo Directory · CC0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Blueberry_oatmeal.jpg/960px-Blueberry_oatmeal.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 4.0",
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
    "foto": "https://images.pexels.com/photos/36896162/pexels-photo-36896162.jpeg?auto=compress&cs=tinysrgb&w=960",
    "fotoCredito": "Foto: Pexels · Licencia libre",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Gymnema_omelette_-_Chiang_Mai_-_2017-07-09_%28002%29.jpg/960px-Gymnema_omelette_-_Chiang_Mai_-_2017-07-09_%28002%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Eggs_with_mushrooms_cottage_cheese_and_olives.jpg/960px-Eggs_with_mushrooms_cottage_cheese_and_olives.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Hunan_cuisine%2C_stir-fried_tomato_with_eggs.jpg/960px-Hunan_cuisine%2C_stir-fried_tomato_with_eggs.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 3.0",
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
    "foto": "https://live.staticflickr.com/6016/5971373890_262cbe1605_b.jpg",
    "fotoCredito": "Foto: Flickr · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Ham_and_Cheddar_Scramble_%282%29_%2838273824891%29.jpg/960px-Ham_and_Cheddar_Scramble_%282%29_%2838273824891%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Liat_Portal_for_Foodie_Disorder_-_Scrambled_eggs_with_spinach_avocado_and_vegetables.jpg/960px-Liat_Portal_for_Foodie_Disorder_-_Scrambled_eggs_with_spinach_avocado_and_vegetables.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Desayuno_tradicional_de_Costa_Rica.jpg/960px-Desayuno_tradicional_de_Costa_Rica.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/2020-03-10_18_33_58_A_plate_of_scrambled_eggs%2C_chopped_avocado_and_ugali_in_the_Franklin_Farm_section_of_Oak_Hill%2C_Fairfax_County%2C_Virginia.jpg/960px-2020-03-10_18_33_58_A_plate_of_scrambled_eggs%2C_chopped_avocado_and_ugali_in_the_Franklin_Farm_section_of_Oak_Hill%2C_Fairfax_County%2C_Virginia.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://live.staticflickr.com/2018/1845413168_bd68e5b2f2_b.jpg",
    "fotoCredito": "Foto: Flickr · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/%22the_kitchen_sink%22_scramble_%282512109065%29.jpg/960px-%22the_kitchen_sink%22_scramble_%282512109065%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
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
    "foto": "https://live.staticflickr.com/8001/7143560723_9c74250b22_b.jpg",
    "fotoCredito": "Foto: SodanieChea · Flickr · CC BY 2.0",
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
      "Agrega la granola y la chía.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Diamond_Grains_yogurt.jpg/960px-Diamond_Grains_yogurt.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
      "Agrega la granola y la chía.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Fruit%2C_yogurt%2C_granola_%2835130143875%29.jpg/960px-Fruit%2C_yogurt%2C_granola_%2835130143875%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
      "Agrega la granola y la chía.",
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
    "foto": "https://images.pexels.com/photos/23224237/pexels-photo-23224237.jpeg?auto=compress&cs=tinysrgb&w=960",
    "fotoCredito": "Foto: Pexels · Licencia libre",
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
      "Agrega la granola y la chía.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Masusten_errezeta.jpg/960px-Masusten_errezeta.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
      "Agrega la granola y la chía.",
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
    "foto": "https://images.pexels.com/photos/5620409/pexels-photo-5620409.jpeg?auto=compress&cs=tinysrgb&w=960",
    "fotoCredito": "Foto: Pexels · Licencia libre",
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
      "Agrega la granola y la chía.",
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
    "foto": "https://images.pexels.com/photos/12042271/pexels-photo-12042271.jpeg?auto=compress&cs=tinysrgb&w=960",
    "fotoCredito": "Foto: Pexels · Licencia libre",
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
      "Agrega la granola y la chía.",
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
    "foto": "https://images.pexels.com/photos/1590137/pexels-photo-1590137.jpeg?auto=compress&cs=tinysrgb&w=960",
    "fotoCredito": "Foto: Pexels · Licencia libre",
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
      "Agrega la granola y la chía.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Banana_Smoothie.jpg/960px-Banana_Smoothie.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
    "ingredientes": [
      "1 plátano",
      "1/2 taza de avena",
      "1 taza de leche descremada",
      "1 cda de crema de cacahuate",
      "Hielo al gusto"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Muele 1 minuto en la licuadora, hasta que quede parejo.",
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
    "foto": "https://upload.wikimedia.org/wikipedia/commons/a/a2/Plain_yoghurt_and_strawberry_smoothie_%285700145998%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
    "ingredientes": [
      "1 taza de fresas",
      "3/4 de taza de yogur griego",
      "1 taza de leche descremada",
      "1 cdita de miel",
      "Hielo al gusto"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Muele 1 minuto en la licuadora, hasta que quede parejo.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Mango_Banana_Smoothie.jpg/960px-Mango_Banana_Smoothie.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
    "ingredientes": [
      "1 taza de mango",
      "1/2 taza de avena",
      "1 taza de leche descremada",
      "1/2 taza de yogur griego",
      "Hielo al gusto"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Muele 1 minuto en la licuadora, hasta que quede parejo.",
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
      "Muele 1 minuto en la licuadora, hasta que quede parejo.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Chocolate_Smoothie_with_vanilla_ice_cream_and_Dryfruits.jpg/960px-Chocolate_Smoothie_with_vanilla_ice_cream_and_Dryfruits.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
    "ingredientes": [
      "1 plátano",
      "1 cda de cacao",
      "1 taza de leche descremada",
      "1/2 taza de avena",
      "1 cda de crema de cacahuate"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Muele 1 minuto en la licuadora, hasta que quede parejo.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Flickr_-_cyclonebill_-_Kaffe-banan-shake.jpg/960px-Flickr_-_cyclonebill_-_Kaffe-banan-shake.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
    "ingredientes": [
      "1 taza de café frío",
      "1 plátano",
      "1 taza de leche descremada",
      "1/2 taza de avena",
      "1 cdita de miel"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Muele 1 minuto en la licuadora, hasta que quede parejo.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/MyPlate_gov_Cultural_Food_%2820241025-USDA-FNS-UNK-0076%29.jpg/960px-MyPlate_gov_Cultural_Food_%2820241025-USDA-FNS-UNK-0076%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · Public domain",
    "ingredientes": [
      "1 taza de papaya",
      "3/4 de taza de yogur griego",
      "1 taza de leche descremada",
      "1/4 de taza de avena",
      "Hielo al gusto"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Muele 1 minuto en la licuadora, hasta que quede parejo.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Apple_orange_smoothie_%2834365737850%29.jpg/960px-Apple_orange_smoothie_%2834365737850%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
    "ingredientes": [
      "1 manzana sin semillas",
      "1/2 taza de avena",
      "1 taza de leche descremada",
      "1/2 taza de yogur griego",
      "Canela al gusto"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Muele 1 minuto en la licuadora, hasta que quede parejo.",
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
    "foto": "https://upload.wikimedia.org/wikipedia/commons/3/33/Berry_smoothie_on_a_planterbox.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
    "ingredientes": [
      "1/2 taza de frutos rojos",
      "1/2 taza de fresas",
      "3/4 de taza de yogur griego",
      "1 taza de leche descremada",
      "1 cda de chía"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Muele 1 minuto en la licuadora, hasta que quede parejo.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/A_glass_of_hyderabad_smoothie.jpg/960px-A_glass_of_hyderabad_smoothie.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
    "ingredientes": [
      "1/2 taza de avena",
      "1 taza de leche descremada",
      "3/4 de taza de yogur griego",
      "1/2 plátano",
      "Vainilla y hielo al gusto"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Muele 1 minuto en la licuadora, hasta que quede parejo.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Tuna_fish_and_cornichons_mixed_with_garlic_mayonnaise%2C_topped_with_grape_tomatoes_and_black_pepper%2C_on_toasted_whole_wheat_bread%2C_with_baby_carrots_-_Massachusetts.jpg/960px-thumbnail.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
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
    "foto": "https://images.pexels.com/photos/33528382/pexels-photo-33528382.jpeg?auto=compress&cs=tinysrgb&w=960",
    "fotoCredito": "Foto: Pexels · Licencia libre",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Peanut_butter_and_banana_on_toasted_homemade_bread_-_Massachusetts.jpg/960px-Peanut_butter_and_banana_on_toasted_homemade_bread_-_Massachusetts.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Classic_Ham_and_Cheese_Sanwich.jpg/960px-Classic_Ham_and_Cheese_Sanwich.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/BakedBeansAndEggOnToast.jpg/960px-BakedBeansAndEggOnToast.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 3.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Avocado_%26_Smoked_Salmon_On_Sourdough_Toast_-_Amo_2026-02-04.jpg/960px-Avocado_%26_Smoked_Salmon_On_Sourdough_Toast_-_Amo_2026-02-04.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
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
    "foto": "https://images.pexels.com/photos/16144004/pexels-photo-16144004.jpeg?auto=compress&cs=tinysrgb&w=960",
    "fotoCredito": "Foto: Pexels · Licencia libre",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Pancake_Breakfast_%28Unsplash%29.jpg/960px-Pancake_Breakfast_%28Unsplash%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
    "ingredientes": [
      "1/4 de taza de harina de avena",
      "1 huevo",
      "1/2 taza de leche descremada",
      "1 plátano",
      "1 cdita de miel",
      "1 cdita de aceite"
    ],
    "preparacion": [
      "Muele en la licuadora la harina de avena, el huevo y la leche.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Pancakes_with_Berries_%28Unsplash%29.jpg/960px-Pancakes_with_Berries_%28Unsplash%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
    "ingredientes": [
      "1/4 de taza de harina de avena",
      "1 huevo",
      "1/2 taza de leche descremada",
      "1 taza de fresas",
      "1 cdita de miel",
      "1 cdita de aceite"
    ],
    "preparacion": [
      "Muele en la licuadora la harina de avena, el huevo y la leche.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Apple_%26_Cinnamon_pancakes_at_IHOP.jpg/960px-Apple_%26_Cinnamon_pancakes_at_IHOP.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
    "ingredientes": [
      "1/4 de taza de harina de avena",
      "1 huevo",
      "1/2 taza de leche descremada",
      "1 manzana en cubitos",
      "1 cdita de miel",
      "1 cdita de aceite"
    ],
    "preparacion": [
      "Muele en la licuadora la harina de avena, el huevo y la leche.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Banana_Chocolate_Pancakes_%283226474219%29.jpg/960px-Banana_Chocolate_Pancakes_%283226474219%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
    "ingredientes": [
      "1/4 de taza de harina de avena",
      "1 huevo",
      "1/2 taza de leche descremada",
      "1 cda de cacao",
      "1 cdita de miel",
      "1 cdita de aceite"
    ],
    "preparacion": [
      "Muele en la licuadora la harina de avena, el huevo y la leche.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Bacon_%26_maple_pancakes_-_Trading_Post_Coffee_Roasters_2026-02-24.jpg/960px-Bacon_%26_maple_pancakes_-_Trading_Post_Coffee_Roasters_2026-02-24.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
    "ingredientes": [
      "1/4 de taza de harina de avena",
      "1 huevo",
      "1/2 taza de leche descremada",
      "1/2 taza de arándanos",
      "1 cdita de miel",
      "1 cdita de aceite"
    ],
    "preparacion": [
      "Muele en la licuadora la harina de avena, el huevo y la leche.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/American_panecakes.jpg/960px-American_panecakes.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
    "ingredientes": [
      "1/4 de taza de harina de avena",
      "1 huevo",
      "1/2 taza de leche descremada",
      "Vainilla al gusto",
      "1 cdita de miel",
      "1 cdita de aceite"
    ],
    "preparacion": [
      "Muele en la licuadora la harina de avena, el huevo y la leche.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Chilaquiles_verdes_con_pollo.jpg/960px-Chilaquiles_verdes_con_pollo.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Chilaquiles.jpg/960px-Chilaquiles.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Chilaquiles_de_un_restaurante_en_el_Barrio_del_Encino_01.jpg/960px-Chilaquiles_de_un_restaurante_en_el_Barrio_del_Encino_01.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Chilaquiles_at_Rancho_del_Zocalo_Restaurante.jpg/960px-Chilaquiles_at_Rancho_del_Zocalo_Restaurante.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Chilaquiles_caseros.jpg/960px-Chilaquiles_caseros.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/15-_Papaya_nixtamalizada%2C_yogurt%2C_helado_de_miel%2C_lim%C3%B3n_cristalizado%2C_miel_%2811398170486%29.jpg/960px-15-_Papaya_nixtamalizada%2C_yogurt%2C_helado_de_miel%2C_lim%C3%B3n_cristalizado%2C_miel_%2811398170486%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
    "ingredientes": [
      "1 taza de papaya en cubitos",
      "3/4 de taza de yogur griego",
      "1 cda de chía"
    ],
    "preparacion": [
      "Pon la fruta en un tazón.",
      "Agrega la proteína encima.",
      "Agrega la chía y come de inmediato."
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/20120106-OC-AMW-0752_%287943576876%29.jpg/960px-20120106-OC-AMW-0752_%287943576876%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · Public domain",
    "ingredientes": [
      "1 taza de melón en cubitos",
      "1/2 taza de queso cottage",
      "1 cda de chía"
    ],
    "preparacion": [
      "Pon la fruta en un tazón.",
      "Agrega la proteína encima.",
      "Agrega la chía y come de inmediato."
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Watermelon_Vegan_Feta_Salad_%2810695235746%29.jpg/960px-Watermelon_Vegan_Feta_Salad_%2810695235746%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
    "ingredientes": [
      "1 taza de sandía en cubitos",
      "30 g de queso panela en cubitos",
      "1 cda de chía"
    ],
    "preparacion": [
      "Pon la fruta en un tazón.",
      "Agrega la proteína encima.",
      "Agrega la chía y come de inmediato."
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
    "foto": "https://images.pexels.com/photos/33489594/pexels-photo-33489594.jpeg?auto=compress&cs=tinysrgb&w=960",
    "fotoCredito": "Foto: Pexels · Licencia libre",
    "ingredientes": [
      "1 manzana en rebanadas",
      "1 cda de crema de cacahuate",
      "1 cda de chía"
    ],
    "preparacion": [
      "Pon la fruta en un tazón.",
      "Agrega la proteína encima.",
      "Agrega la chía y come de inmediato."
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
    "foto": "https://images.pexels.com/photos/5645159/pexels-photo-5645159.jpeg?auto=compress&cs=tinysrgb&w=960",
    "fotoCredito": "Foto: Pexels · Licencia libre",
    "ingredientes": [
      "1 pera en cubitos",
      "3/4 de taza de yogur griego",
      "1 cda de chía"
    ],
    "preparacion": [
      "Pon la fruta en un tazón.",
      "Agrega la proteína encima.",
      "Agrega la chía y come de inmediato."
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
    "foto": "/recetas/pina-con-queso-cottage.jpg",
    "fotoCredito": "Imagen generada con IA",
    "ingredientes": [
      "1 taza de piña en cubitos",
      "1/2 taza de queso cottage",
      "1 cda de chía"
    ],
    "preparacion": [
      "Pon la fruta en un tazón.",
      "Agrega la proteína encima.",
      "Agrega la chía y come de inmediato."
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Frittata2.jpg/960px-Frittata2.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 3.0",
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
    "foto": "https://live.staticflickr.com/7423/12015275683_ec94b47d83_b.jpg",
    "fotoCredito": "Foto: Andy Hay · Flickr · CC BY 2.0",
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
    "foto": "https://images.pexels.com/photos/23884199/pexels-photo-23884199.jpeg?auto=compress&cs=tinysrgb&w=960",
    "fotoCredito": "Foto: Pexels · Licencia libre",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/-2019-08-09_Courgette%2C_spring_onion_and_cheese_melt_fritter%2C_Cromer.JPG/960px--2019-08-09_Courgette%2C_spring_onion_and_cheese_melt_fritter%2C_Cromer.JPG",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/This_is_frittata_with_sliced_asparagus%2C_goats_cheese_and_parsley_2014-05-25_21-54.jpg/960px-This_is_frittata_with_sliced_asparagus%2C_goats_cheese_and_parsley_2014-05-25_21-54.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 3.0",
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
    "foto": "https://images.pexels.com/photos/5639284/pexels-photo-5639284.jpeg?auto=compress&cs=tinysrgb&w=960",
    "fotoCredito": "Foto: Pexels · Licencia libre",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Hungarian_Mushroom_Omelette_%288414795810%29.jpg/960px-Hungarian_Mushroom_Omelette_%288414795810%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Ham_%26_Cheddar_Omelet_%281%29_%2838273841901%29.jpg/960px-Ham_%26_Cheddar_Omelet_%281%29_%2838273841901%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Bell_Pepper_Omelette_kolkata_West_Bengal_02.jpg/960px-Bell_Pepper_Omelette_kolkata_West_Bengal_02.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://images.pexels.com/photos/11071944/pexels-photo-11071944.jpeg?auto=compress&cs=tinysrgb&w=960",
    "fotoCredito": "Foto: Pexels · Licencia libre",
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
    "foto": "https://live.staticflickr.com/2842/10105800015_11ab625afe_b.jpg",
    "fotoCredito": "Foto: goblinbox · Flickr · CC BY 2.0",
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
    "foto": "https://live.staticflickr.com/3831/10366206283_ea09114f8e_b.jpg",
    "fotoCredito": "Foto: goblinbox · Flickr · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Liat_Portal_for_Foodie_Disorder_-_Homemade_Healthy_Chicken_Lunch.jpg/960px-Liat_Portal_for_Foodie_Disorder_-_Homemade_Healthy_Chicken_Lunch.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
    "ingredientes": [
      "150 g de pechuga de pollo",
      "1/2 taza de arroz cocido",
      "1 taza de brócoli al vapor",
      "1 cdita de aceite",
      "Sal, ajo y limón al gusto"
    ],
    "preparacion": [
      "Ponle sal, ajo y limón al pollo.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Fresh_garden_salad_with_grilled_chicken%2C_lettuce%2C_radishes%2C_and_a_creamy_dressing_undefined.jpg/960px-Fresh_garden_salad_with_grilled_chicken%2C_lettuce%2C_radishes%2C_and_a_creamy_dressing_undefined.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
    "ingredientes": [
      "150 g de pechuga de pollo",
      "1 taza de lechuga",
      "1 jitomate en rebanadas",
      "1 cdita de aceite",
      "Sal, ajo y limón al gusto"
    ],
    "preparacion": [
      "Ponle sal, ajo y limón al pollo.",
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
      "Ponle sal, ajo y limón al pollo.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Fried_Irish_Potatoes_with_grilled_chicken.jpg/960px-Fried_Irish_Potatoes_with_grilled_chicken.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
    "ingredientes": [
      "150 g de pechuga de pollo",
      "1 papa cocida en cubos",
      "1 cdita de aceite",
      "Sal, ajo y limón al gusto"
    ],
    "preparacion": [
      "Ponle sal, ajo y limón al pollo.",
      "Ásalo en un sartén con el aceite, 5 minutos por lado.",
      "Sirve con 1 papa cocida en cuadritos.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Liat_Portal_for_Foodie_Disorder_-_Home_Cooked_Chicken_and_Roasted_Vegetables.jpg/960px-Liat_Portal_for_Foodie_Disorder_-_Home_Cooked_Chicken_and_Roasted_Vegetables.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
    "ingredientes": [
      "150 g de pechuga de pollo",
      "1 camote en cubos",
      "1 cdita de aceite",
      "Sal, ajo y limón al gusto"
    ],
    "preparacion": [
      "Ponle sal, ajo y limón al pollo.",
      "Ásalo en un sartén con el aceite, 5 minutos por lado.",
      "Sirve con 1 camote en cuadritos.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/%28332-365%29_Majam_%286205386194%29.jpg/960px-%28332-365%29_Majam_%286205386194%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
    "ingredientes": [
      "150 g de pechuga de pollo",
      "1 elote",
      "1 cdita de aceite",
      "Sal, ajo y limón al gusto"
    ],
    "preparacion": [
      "Ponle sal, ajo y limón al pollo.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Frida%27s_Mexican_Grill_-_November_2022_-_Sarah_Stierch_07.jpg/960px-Frida%27s_Mexican_Grill_-_November_2022_-_Sarah_Stierch_07.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 4.0",
    "ingredientes": [
      "150 g de pechuga de pollo",
      "1/2 taza de frijoles cocidos",
      "1 cdita de aceite",
      "Sal, ajo y limón al gusto"
    ],
    "preparacion": [
      "Ponle sal, ajo y limón al pollo.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Slater%27s_50-50_products_-_5.jpg/960px-Slater%27s_50-50_products_-_5.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 3.0",
    "ingredientes": [
      "150 g de pechuga de pollo",
      "1 taza de pasta cocida",
      "1 cdita de aceite",
      "Sal, ajo y limón al gusto"
    ],
    "preparacion": [
      "Ponle sal, ajo y limón al pollo.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Grilled_Chicken_Breast_with_Sauteed_Vegetables.jpg/960px-Grilled_Chicken_Breast_with_Sauteed_Vegetables.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
    "ingredientes": [
      "150 g de pechuga de pollo",
      "1 zanahoria en tiras",
      "1 calabacita en tiras",
      "1 cdita de aceite",
      "Sal, ajo y limón al gusto"
    ],
    "preparacion": [
      "Ponle sal, ajo y limón al pollo.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Boneless_Chicken_Trencher%2C_classic_%E2%80%98Hunter%E2%80%99_sauce_-_Sally_Lunn%E2%80%99s_House_2025-07-22.jpg/960px-Boneless_Chicken_Trencher%2C_classic_%E2%80%98Hunter%E2%80%99_sauce_-_Sally_Lunn%E2%80%99s_House_2025-07-22.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
    "ingredientes": [
      "150 g de pechuga de pollo",
      "1 taza de champiñones",
      "1 cdita de aceite",
      "Sal, ajo y limón al gusto"
    ],
    "preparacion": [
      "Ponle sal, ajo y limón al pollo.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Grilled_chicken_with_mashed_potato_and_spinach.jpg/960px-Grilled_chicken_with_mashed_potato_and_spinach.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
    "ingredientes": [
      "150 g de pechuga de pollo",
      "1 taza de espinaca",
      "1 cdita de aceite",
      "Sal, ajo y limón al gusto"
    ],
    "preparacion": [
      "Ponle sal, ajo y limón al pollo.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Barbecue_chicken-05.jpg/960px-Barbecue_chicken-05.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
    "ingredientes": [
      "150 g de pechuga de pollo",
      "1 zanahoria en tiras",
      "1 cdita de aceite",
      "Sal, ajo y limón al gusto"
    ],
    "preparacion": [
      "Ponle sal, ajo y limón al pollo.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Tacos_-_al_pastor%2C_pollo_and_a_sunkist.jpg/960px-Tacos_-_al_pastor%2C_pollo_and_a_sunkist.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/De_Guerreros_Taquer%C3%ADa_Pollo_Tacos.jpg/960px-De_Guerreros_Taquer%C3%ADa_Pollo_Tacos.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/A_bowl_of_chicken_fried_rice.jpg/960px-A_bowl_of_chicken_fried_rice.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Liat_Portal_for_Foodie_Disorder_-_Quinoa%2C_Schnitzel_and_Israeli_Salad.jpg/960px-Liat_Portal_for_Foodie_Disorder_-_Quinoa%2C_Schnitzel_and_Israeli_Salad.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Indian_Fry_Bread_Chicken_Taco.jpg/960px-Indian_Fry_Bread_Chicken_Taco.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Burrito_rice_bowl.jpg/960px-Burrito_rice_bowl.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Grilled_chicken_at_restaurant_Wanha_Mestari.jpg/960px-Grilled_chicken_at_restaurant_Wanha_Mestari.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Chicken_Tacos_%282382785084%29.jpg/960px-Chicken_Tacos_%282382785084%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Grilled_Sirloin_Steak_with_Vegetables.jpg/960px-Grilled_Sirloin_Steak_with_Vegetables.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Picadillo_de_res_con_papa_y_zanahoria.jpg/960px-Picadillo_de_res_con_papa_y_zanahoria.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Meatballs_added_to_tomato_sauce.jpg/960px-Meatballs_added_to_tomato_sauce.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/DSC04532t5re.jpg/960px-DSC04532t5re.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Beef_vegetables_soup.jpg/960px-Beef_vegetables_soup.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/DFC_2244_Juicy_grilled_steak_smothered_in_savory_brown_gravy_served_with_roasted_potatoes_saut%C3%A9ed_vegetables_and_a_crisp_mixed_salad.jpg/960px-DFC_2244_Juicy_grilled_steak_smothered_in_savory_brown_gravy_served_with_roasted_potatoes_saut%C3%A9ed_vegetables_and_a_crisp_mixed_salad.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Beef_and_broccoli_stir_fry.jpg/960px-Beef_and_broccoli_stir_fry.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Beef_stew_%2813499700243%29.jpg/960px-Beef_stew_%2813499700243%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Grilled_fish_on_mixed_salad%2C_Madrid.jpg/960px-Grilled_fish_on_mixed_salad%2C_Madrid.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
    "ingredientes": [
      "150 g de tilapia",
      "1 taza de lechuga",
      "1 jitomate",
      "Limón y sal al gusto"
    ],
    "preparacion": [
      "Ponle sal y limón al pescado.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/2021-02-23_20_32_58_Herb-grilled_salmon%2C_asparagus_and_broccoli_at_the_Olive_Garden_in_Fair_Lakes%2C_Fairfax_County%2C_Virginia.jpg/960px-2021-02-23_20_32_58_Herb-grilled_salmon%2C_asparagus_and_broccoli_at_the_Olive_Garden_in_Fair_Lakes%2C_Fairfax_County%2C_Virginia.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
    "ingredientes": [
      "100 g de salmón",
      "1 taza de brócoli al vapor",
      "Limón y sal al gusto"
    ],
    "preparacion": [
      "Ponle sal y limón al pescado.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Pan_Seared_Tuna_Mandarin_Cashew_Salad.jpg/960px-Pan_Seared_Tuna_Mandarin_Cashew_Salad.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
    "ingredientes": [
      "150 g de atún fresco",
      "1 taza de lechuga",
      "1/2 pepino",
      "1/3 de aguacate"
    ],
    "preparacion": [
      "Ponle sal y limón al pescado.",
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
      "Ponle sal y limón al pescado.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Ceviche.png/960px-Ceviche.png",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
    "ingredientes": [
      "150 g de pescado en cubos",
      "1 jitomate en cubitos",
      "1/4 de cebolla picada",
      "1/3 de aguacate",
      "Limón y sal al gusto"
    ],
    "preparacion": [
      "Ponle sal y limón al pescado.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/BakedFish.jpg/960px-BakedFish.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · Public domain",
    "ingredientes": [
      "150 g de tilapia",
      "1 calabacita en rodajas",
      "1 zanahoria en tiras",
      "1 jitomate en rebanadas",
      "Limón al gusto"
    ],
    "preparacion": [
      "Ponle sal y limón al pescado.",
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
    "foto": "https://upload.wikimedia.org/wikipedia/commons/0/0d/Fish-and-vegetables-soup.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
    "ingredientes": [
      "100 g de pescado en trozos",
      "1 zanahoria",
      "1 papa en cubos",
      "1 jitomate",
      "Limón al gusto"
    ],
    "preparacion": [
      "Ponle sal y limón al pescado.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Fish_fillet_with_rice.jpg/960px-Fish_fillet_with_rice.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
    "ingredientes": [
      "150 g de filete de pescado",
      "1/2 taza de arroz cocido",
      "1 taza de brócoli al vapor"
    ],
    "preparacion": [
      "Ponle sal y limón al pescado.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Fish_tacos_with_lemonade.jpg/960px-Fish_tacos_with_lemonade.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
    "ingredientes": [
      "100 g de pescado a la plancha",
      "2 tortillas de maíz",
      "1 taza de lechuga picada",
      "1/2 jitomate en cubitos",
      "1 cda de crema light"
    ],
    "preparacion": [
      "Ponle sal y limón al pescado.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/CHILEAN_SEA_BASS_with_SUKI_SAUCE_%28Spicy%29_Steamed_sea_bass_topped_with_our_special_spicy_chili_sauce._Served_on_top_of_steamed_vegetables.jpg/960px-CHILEAN_SEA_BASS_with_SUKI_SAUCE_%28Spicy%29_Steamed_sea_bass_topped_with_our_special_spicy_chili_sauce._Served_on_top_of_steamed_vegetables.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
    "ingredientes": [
      "150 g de mojarra",
      "1 taza de brócoli",
      "1 zanahoria",
      "1 calabacita"
    ],
    "preparacion": [
      "Ponle sal y limón al pescado.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Grilled_Sardines_in-the-Charcoal_with_salad_7.50%E2%82%AC_%283784714323%29.jpg/960px-Grilled_Sardines_in-the-Charcoal_with_salad_7.50%E2%82%AC_%283784714323%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
    "ingredientes": [
      "1 lata de sardinas",
      "1 taza de lechuga",
      "1 jitomate",
      "1/4 de cebolla",
      "Limón al gusto"
    ],
    "preparacion": [
      "Ponle sal y limón al pescado.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Chinese_New_Year_Eve_dinner%2C_with_trout%2C_mashed_potatos%2C_green_beans%2C_and_bok_choy_-_Massachusetts.jpg/960px-Chinese_New_Year_Eve_dinner%2C_with_trout%2C_mashed_potatos%2C_green_beans%2C_and_bok_choy_-_Massachusetts.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
    "ingredientes": [
      "150 g de trucha",
      "1 taza de ejotes",
      "Limón y sal al gusto"
    ],
    "preparacion": [
      "Ponle sal y limón al pescado.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Chicken_with_pasta_and_mushroom_ragout_and_Broccoli.jpg/960px-Chicken_with_pasta_and_mushroom_ragout_and_Broccoli.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Pasta_with_tuna%2C_squash%2C_tomatoes_and_philadelphia_%285896331175%29.jpg/960px-Pasta_with_tuna%2C_squash%2C_tomatoes_and_philadelphia_%285896331175%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Black_pepper_beef_tenderloin_pasta.jpg/960px-Black_pepper_beef_tenderloin_pasta.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 4.0",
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
    "foto": "https://images.pexels.com/photos/28767858/pexels-photo-28767858.jpeg?auto=compress&cs=tinysrgb&w=960",
    "fotoCredito": "Foto: Pexels · Licencia libre",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Pasta_Pesto%2C_Dec_2025.jpg/960px-Pasta_Pesto%2C_Dec_2025.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Farfalle_dish_with_chicken_and_mushrooms_at_home.jpg/960px-Farfalle_dish_with_chicken_and_mushrooms_at_home.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Chicken_Vegetable_Soup_%288731954951%29.jpg/960px-Chicken_Vegetable_Soup_%288731954951%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/KFC_Chicken_Soup.jpg/960px-KFC_Chicken_Soup.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 3.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Amy%27s_lentil_vegetable_soup.jpg/960px-Amy%27s_lentil_vegetable_soup.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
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
    "foto": "https://upload.wikimedia.org/wikipedia/commons/f/f6/13-bean_Soup.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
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
    "foto": "https://live.staticflickr.com/7430/16237834089_fddf59dfa2_b.jpg",
    "fotoCredito": "Foto: Flickr · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Fish_soup%2C_Ibiza.jpg/960px-Fish_soup%2C_Ibiza.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Callos_a_la_gallega_2.jpg/960px-Callos_a_la_gallega_2.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Broccoli_soup_Fresh_Buffet_Solaire_23_January_2025_Filipinas17.jpg/960px-Broccoli_soup_Fresh_Buffet_Solaire_23_January_2025_Filipinas17.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Cremas_de_calabaza-2.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/3182Corn_and_malunggay_soup_with_shrimps_Suam_na_Mais_02.jpg/960px-3182Corn_and_malunggay_soup_with_shrimps_Suam_na_Mais_02.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Caesar_salad_with_chicken%2C_homemade_-_Massachusetts.jpg/960px-Caesar_salad_with_chicken%2C_homemade_-_Massachusetts.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Salad_with_tuna_fish_and_bell_peppers%2C_garlic%2C_olive_oil%2C_vinegar%2C_and_black_pepper_-_Massachusetts.jpg/960px-Salad_with_tuna_fish_and_bell_peppers%2C_garlic%2C_olive_oil%2C_vinegar%2C_and_black_pepper_-_Massachusetts.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Chick_pea_salad_%285045986717%29.jpg/960px-Chick_pea_salad_%285045986717%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Healthy_Lentil_Salad_%28Unsplash%29.jpg/960px-Healthy_Lentil_Salad_%28Unsplash%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Grilled_Salmon_Nicoise_Salad.jpg/960px-Grilled_Salmon_Nicoise_Salad.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://images.pexels.com/photos/24356957/pexels-photo-24356957.jpeg?auto=compress&cs=tinysrgb&w=960",
    "fotoCredito": "Foto: Pexels · Licencia libre",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Balsamic_Roasted_Turkey_Salad_%2849164001303%29.jpg/960px-Balsamic_Roasted_Turkey_Salad_%2849164001303%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Gluten-Free_Quinoa_Vegetable_Slaw_With_Peanut_Dressing.jpg/960px-Gluten-Free_Quinoa_Vegetable_Slaw_With_Peanut_Dressing.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 3.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Chicken_Apple_Pimento_Salad_%288309192013%29.jpg/960px-Chicken_Apple_Pimento_Salad_%288309192013%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Caesar_salad_with_shrimp_-_San_Francisco.jpg/960px-Caesar_salad_with_shrimp_-_San_Francisco.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Me_Casa_Tofu_Salad_%283725200257%29.jpg/960px-Me_Casa_Tofu_Salad_%283725200257%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Beef%2C_Mushoom_and_Olive_Salad.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Golden_chicken_and_egg_bowl_of_Nakau.jpg/960px-Golden_chicken_and_egg_bowl_of_Nakau.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Beef_Bowl%2C_Gy%C5%ABdon.jpg/960px-Beef_Bowl%2C_Gy%C5%ABdon.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Philadelphia_Poke_Bowl_-_Happy_Maki_2026-09-08.jpg/960px-Philadelphia_Poke_Bowl_-_Happy_Maki_2026-09-08.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Shrimp_poke_bowl_at_Treffi_Verkkosaari.jpg/960px-Shrimp_poke_bowl_at_Treffi_Verkkosaari.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://images.pexels.com/photos/17597408/pexels-photo-17597408.jpeg?auto=compress&cs=tinysrgb&w=960",
    "fotoCredito": "Foto: Pexels · Licencia libre",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Bowl_of_Chiayi_turkey_rice_2006-10-07.jpg/960px-Bowl_of_Chiayi_turkey_rice_2006-10-07.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/El_Pavo_Real_Lunch_Chicken_Tinga_Tacos.jpg/960px-El_Pavo_Real_Lunch_Chicken_Tinga_Tacos.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Mexican_picadillo.jpg/960px-Mexican_picadillo.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Huevo_con_nopales.jpg/960px-Huevo_con_nopales.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://live.staticflickr.com/3651/3517131314_6fc5146c82_b.jpg",
    "fotoCredito": "Foto: Flickr · CC BY-SA 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Chile_Relleno_-_Step_9_%283849752911%29.jpg/960px-Chile_Relleno_-_Step_9_%283849752911%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/MoleChickenMuniMarketChiapa.jpg/960px-MoleChickenMuniMarketChiapa.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 3.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Authentic_Cochinita_Pibil.jpg/960px-Authentic_Cochinita_Pibil.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Tostadas_de_Rajas_en_Crema_con_Pollo.jpg/960px-Tostadas_de_Rajas_en_Crema_con_Pollo.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 3.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Bratkartoffeln_mit_R%C3%BChrei_und_Bohnen.jpg/960px-Bratkartoffeln_mit_R%C3%BChrei_und_Bohnen.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 3.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/White_bean_and_swiss_chard_soup_%2816101828797%29.jpg/960px-White_bean_and_swiss_chard_soup_%2816101828797%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://upload.wikimedia.org/wikipedia/commons/8/86/Chicken_Noodle_Soup_US.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Bowl_of_lentil_soup_with_green_and_red_lentils.jpg/960px-Bowl_of_lentil_soup_with_green_and_red_lentils.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/A_bowl_of_bean_soup_soup_made_using_a_tiktok_recipe.jpg/960px-A_bowl_of_bean_soup_soup_made_using_a_tiktok_recipe.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/-2021-11-01_Bowl_of_homemade_pumpkin_soup%2C_Trimingham%2C_Norfolk.JPG/960px--2021-11-01_Bowl_of_homemade_pumpkin_soup%2C_Trimingham%2C_Norfolk.JPG",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Broccoli_Soup.JPG/960px-Broccoli_Soup.JPG",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 3.0",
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
    "foto": "https://live.staticflickr.com/7051/6973566295_153eaef49e_b.jpg",
    "fotoCredito": "Foto: Flickr · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Fish_Mulligatawny_Soup_-_Pollack_with_Yam_Sweet_Potatoes.jpg/960px-Fish_Mulligatawny_Soup_-_Pollack_with_Yam_Sweet_Potatoes.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 3.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Green_leafy_veggies_soup_with_shrimp.jpg/960px-Green_leafy_veggies_soup_with_shrimp.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/02022_0887_Tomato_Soup_in_a_mug.jpg/960px-02022_0887_Tomato_Soup_in_a_mug.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Corn_soup.jpg/960px-Corn_soup.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 3.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/House_Special_Tofu_%26_Mushroom_-_The_Big_Bowl_2023-10-25.jpg/960px-House_Special_Tofu_%26_Mushroom_-_The_Big_Bowl_2023-10-25.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/DSC_7112_A_plate_of_grilled_chicken_Caesar_salad_on_a_table_set_for_dinner_with_glasses_of_red_wine_and_soft_candlelight_in_the_background.jpg/960px-DSC_7112_A_plate_of_grilled_chicken_Caesar_salad_on_a_table_set_for_dinner_with_glasses_of_red_wine_and_soft_candlelight_in_the_background.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/120261106_potato%2C_chicken%2C_and_egg_salad_meal_01.jpg/960px-120261106_potato%2C_chicken%2C_and_egg_salad_meal_01.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Salad_with_blackened_salmon%2C_watermelon_radish%2C_pine_nuts%2C_fennel_crystals%2C_etc_-_San_Francisco%2C_CA.jpg/960px-Salad_with_blackened_salmon%2C_watermelon_radish%2C_pine_nuts%2C_fennel_crystals%2C_etc_-_San_Francisco%2C_CA.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Shrimp_Cobb_salad_-_Massachusetts.jpg/960px-Shrimp_Cobb_salad_-_Massachusetts.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Turkey_salad_with_dried_tomatoes.jpg/960px-Turkey_salad_with_dried_tomatoes.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Autumn_Chickpea_Salad_%283986173540%29.jpg/960px-Autumn_Chickpea_Salad_%283986173540%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Cascais_L1190785_%2825208124886%29.jpg/960px-Cascais_L1190785_%2825208124886%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Beancurd_salad_%2836406658502%29.jpg/960px-Beancurd_salad_%2836406658502%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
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
    "foto": "https://upload.wikimedia.org/wikipedia/commons/f/fc/Leftover_Roast_Beef_Rib-Eye_salad_with_Pomegranate_Vinaigrette.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Couscous_and_lentil_salad_%283658113458%29.jpg/960px-Couscous_and_lentil_salad_%283658113458%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Flickr_sa_ku_ra_10556400--Chicken_salad.jpg/960px-Flickr_sa_ku_ra_10556400--Chicken_salad.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/346_-_Mon_Ami_Gabi.jpg/960px-346_-_Mon_Ami_Gabi.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Nopales_con_huevo_%2833798458511%29.jpg/960px-Nopales_con_huevo_%2833798458511%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Nargesi_omelette.jpg/960px-Nargesi_omelette.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Eggs_with_cheese%2C_mushrooms%2C_and_basil.jpg/960px-Eggs_with_cheese%2C_mushrooms%2C_and_basil.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Ela_huevos_rancheros.jpg/960px-Ela_huevos_rancheros.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 3.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Flickr_-_cyclonebill_-_Omelet_med_squash%2C_for%C3%A5rsl%C3%B8g%2C_guler%C3%B8dder_og_gedeost.jpg/960px-Flickr_-_cyclonebill_-_Omelet_med_squash%2C_for%C3%A5rsl%C3%B8g%2C_guler%C3%B8dder_og_gedeost.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Desayuno_veracruzano.jpg/960px-Desayuno_veracruzano.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Breakfast_plate_with_wholemeal_bread%2C_ham%2C_cheese%2C_salami_and_scrambled_eggs.jpg/960px-Breakfast_plate_with_wholemeal_bread%2C_ham%2C_cheese%2C_salami_and_scrambled_eggs.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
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
    "foto": "https://images.pexels.com/photos/30910436/pexels-photo-30910436.jpeg?auto=compress&cs=tinysrgb&w=960",
    "fotoCredito": "Foto: Pexels · Licencia libre",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Tilapia_Grill.jpg/960px-Tilapia_Grill.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
    "ingredientes": [
      "150 g de tilapia",
      "1 taza de brócoli al vapor",
      "1 zanahoria"
    ],
    "preparacion": [
      "Ponle sal y limón al pescado.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/2021-01-02_17_02_06_A_plate_of_cherry_tomatoes%2C_salmon%2C_spinach_and_carrots_in_the_Franklin_Farm_section_of_Oak_Hill%2C_Fairfax_County%2C_Virginia.jpg/960px-2021-01-02_17_02_06_A_plate_of_cherry_tomatoes%2C_salmon%2C_spinach_and_carrots_in_the_Franklin_Farm_section_of_Oak_Hill%2C_Fairfax_County%2C_Virginia.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
    "ingredientes": [
      "100 g de salmón",
      "1 taza de espinaca",
      "Limón y sal al gusto"
    ],
    "preparacion": [
      "Ponle sal y limón al pescado.",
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
    "foto": "https://images.pexels.com/photos/5950496/pexels-photo-5950496.jpeg?auto=compress&cs=tinysrgb&w=960",
    "fotoCredito": "Foto: Pexels · Licencia libre",
    "ingredientes": [
      "1 lata de atún en agua",
      "1/2 pepino en rodajas",
      "1 jitomate",
      "Limón al gusto"
    ],
    "preparacion": [
      "Ponle sal y limón al pescado.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Noyo_River_Grill_-_March_2024_-_Sarah_Stierch_01.jpg/960px-Noyo_River_Grill_-_March_2024_-_Sarah_Stierch_01.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 4.0",
    "ingredientes": [
      "150 g de camarones",
      "1 calabacita",
      "1 cdita de aceite",
      "Ajo y limón al gusto"
    ],
    "preparacion": [
      "Ponle sal y limón al pescado.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Alaskan_ceviche.jpg/960px-Alaskan_ceviche.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
    "ingredientes": [
      "150 g de pescado en cubos",
      "1 jitomate",
      "1/4 de cebolla",
      "1/3 de aguacate",
      "Limón y sal al gusto"
    ],
    "preparacion": [
      "Ponle sal y limón al pescado.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Sliced_fish_soup%2C_Pek_Kio_Market_%26_Food_Centre_%2825065937730%29.jpg/960px-Sliced_fish_soup%2C_Pek_Kio_Market_%26_Food_Centre_%2825065937730%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
    "ingredientes": [
      "100 g de pescado en trozos",
      "1 zanahoria",
      "1 jitomate",
      "Limón al gusto"
    ],
    "preparacion": [
      "Ponle sal y limón al pescado.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Homemade_steamed_fish_in_dinner.jpg/960px-Homemade_steamed_fish_in_dinner.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
    "ingredientes": [
      "150 g de filete de pescado",
      "1 taza de brócoli al vapor",
      "1 zanahoria"
    ],
    "preparacion": [
      "Ponle sal y limón al pescado.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Fish_tacos_from_Pezcow_-_April_2023_-_Sarah_Stierch.jpg/960px-Fish_tacos_from_Pezcow_-_April_2023_-_Sarah_Stierch.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 4.0",
    "ingredientes": [
      "100 g de pescado a la plancha",
      "2 tortillas de maíz",
      "1 taza de lechuga picada",
      "1 cda de crema light"
    ],
    "preparacion": [
      "Ponle sal y limón al pescado.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Branzino_al_cartoccio.jpg/960px-Branzino_al_cartoccio.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
    "ingredientes": [
      "150 g de tilapia",
      "1 calabacita",
      "1 jitomate",
      "Limón al gusto"
    ],
    "preparacion": [
      "Ponle sal y limón al pescado.",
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
      "Ponle sal y limón al pescado.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/El_Meson_Beech_Grove_-_May_2022_-_Sarah_Stierch_03.jpg/960px-El_Meson_Beech_Grove_-_May_2022_-_Sarah_Stierch_03.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 4.0",
    "ingredientes": [
      "150 g de pechuga de pollo",
      "1 taza de lechuga",
      "1 jitomate",
      "1/2 pepino"
    ],
    "preparacion": [
      "Ponle sal y limón al pollo.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Chicken_Noodle_Soup.jpg/960px-Chicken_Noodle_Soup.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 3.0",
    "ingredientes": [
      "100 g de pollo en trozos",
      "1 zanahoria",
      "1 calabacita",
      "1/2 taza de arroz cocido"
    ],
    "preparacion": [
      "Ponle sal y limón al pollo.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Chicken_fajitas.jpg/960px-Chicken_fajitas.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
    "ingredientes": [
      "150 g de pollo en tiras",
      "1/2 pimiento en tiras",
      "1/4 de cebolla",
      "1 tortilla de maíz"
    ],
    "preparacion": [
      "Ponle sal y limón al pollo.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Ginger_chicken_%283168342551%29.jpg/960px-Ginger_chicken_%283168342551%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
    "ingredientes": [
      "150 g de pollo a la plancha",
      "1 taza de brócoli al vapor",
      "1 zanahoria"
    ],
    "preparacion": [
      "Ponle sal y limón al pollo.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Chicken_rolled_with_zucchini_mad_and_potato_crisps.jpg/960px-Chicken_rolled_with_zucchini_mad_and_potato_crisps.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 3.0",
    "ingredientes": [
      "150 g de pollo a la plancha",
      "1 calabacita",
      "1 jitomate"
    ],
    "preparacion": [
      "Ponle sal y limón al pollo.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Bhutanese_red_rice_with_chicken_and_spinach.jpg/960px-Bhutanese_red_rice_with_chicken_and_spinach.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
    "ingredientes": [
      "150 g de pollo a la plancha",
      "1 taza de espinaca",
      "1 taza de champiñones"
    ],
    "preparacion": [
      "Ponle sal y limón al pollo.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Chicken_Piccata_-_52060244637.png/960px-Chicken_Piccata_-_52060244637.png",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
    "ingredientes": [
      "150 g de pollo a la plancha",
      "1 taza de brócoli al vapor",
      "Limón y sal al gusto"
    ],
    "preparacion": [
      "Ponle sal y limón al pollo.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Chicken_Marsala_12.jpg/960px-Chicken_Marsala_12.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.5",
    "ingredientes": [
      "150 g de pollo a la plancha",
      "1 taza de champiñones",
      "1/4 de cebolla"
    ],
    "preparacion": [
      "Ponle sal y limón al pollo.",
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
    "foto": "https://upload.wikimedia.org/wikipedia/commons/6/69/Chicken_Club_Tacos%2C_Chilis_%288428054670%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
    "ingredientes": [
      "100 g de pollo en tiras",
      "2 tortillas de maíz",
      "1 taza de lechuga picada",
      "2 cdas de salsa"
    ],
    "preparacion": [
      "Ponle sal y limón al pollo.",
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
    "foto": "https://live.staticflickr.com/7868/46859275094_bbf5a0b0fa_b.jpg",
    "fotoCredito": "Foto: Flickr · CC0",
    "ingredientes": [
      "150 g de pollo a la plancha",
      "1 nopal en tiras",
      "1 jitomate picado"
    ],
    "preparacion": [
      "Ponle sal y limón al pollo.",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Sandal_sefasi.jpg/960px-Sandal_sefasi.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Algunos_Chiles_rellenos.jpg/960px-Algunos_Chiles_rellenos.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Eggplant_Parmigiana_-_The_Fat_Chef%2C_Bangalore_-_Karnataka_-_PXL6146.jpg/960px-Eggplant_Parmigiana_-_The_Fat_Chef%2C_Bangalore_-_Karnataka_-_PXL6146.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Baby_bella_mushrooms%2C_baked_with_cheeses%2C_garlic%2C_and_olive_oil_-_Massachusetts.jpg/960px-Baby_bella_mushrooms%2C_baked_with_cheeses%2C_garlic%2C_and_olive_oil_-_Massachusetts.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Quinoa_stuffed_peppers.jpg/960px-Quinoa_stuffed_peppers.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Nopal_relleno.jpg/960px-Nopal_relleno.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Cauliflower_cheese_side_dish_for_Sunday_roast_at_The_Black_Bull%2C_Fyfield%2C_Essex%2C_England.jpg/960px-Cauliflower_cheese_side_dish_for_Sunday_roast_at_The_Black_Bull%2C_Fyfield%2C_Essex%2C_England.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Sechium_edule_Stuffed_Chayotes_Rellenos.jpg/960px-Sechium_edule_Stuffed_Chayotes_Rellenos.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://live.staticflickr.com/7051/6789189782_033a9580a2.jpg",
    "fotoCredito": "Foto: topsyntages.gr · Flickr · CC BY-SA 2.0",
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
    "foto": "https://upload.wikimedia.org/wikipedia/commons/f/fb/Sauteed_Garlic_Green_Beans_1_2017-02-22.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Contramar_%2846565418311%29.jpg/960px-Contramar_%2846565418311%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Chicken_Soft_Tacos_from_Panchero%27s.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Tostada_%285076307841%29_%282%29.jpg/960px-Tostada_%285076307841%29_%282%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "/recetas/tostadas-de-requeson.jpg",
    "fotoCredito": "Imagen generada con IA",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Tostada_de_tinga_de_pollo.jpg/960px-Tostada_de_tinga_de_pollo.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Flickr_dongkwan_540812245--Shrimp_Tostada.jpg/960px-Flickr_dongkwan_540812245--Shrimp_Tostada.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Seattle_in_July_2024_-_08.jpg/960px-Seattle_in_July_2024_-_08.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
    "ingredientes": [
      "3/4 de taza de yogur griego",
      "1 taza de fresas",
      "1 cda de chía"
    ],
    "preparacion": [
      "Pon el yogur o el queso cottage en un tazón.",
      "Agrega la fruta encima.",
      "Agrega el extra y come de inmediato."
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
    "foto": "https://live.staticflickr.com/26/51341168_d5b2cb8746_b.jpg",
    "fotoCredito": "Foto: Flickr · CC BY-SA 2.0",
    "ingredientes": [
      "1/2 taza de queso cottage",
      "1 durazno en rebanadas",
      "15 g de nuez"
    ],
    "preparacion": [
      "Pon el yogur o el queso cottage en un tazón.",
      "Agrega la fruta encima.",
      "Agrega el extra y come de inmediato."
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Jazz_apples_with_yoghurt_15-02-2026.jpg/960px-Jazz_apples_with_yoghurt_15-02-2026.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
    "ingredientes": [
      "3/4 de taza de yogur griego",
      "1 manzana en cubitos",
      "Canela al gusto"
    ],
    "preparacion": [
      "Pon el yogur o el queso cottage en un tazón.",
      "Agrega la fruta encima.",
      "Agrega el extra y come de inmediato."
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
    "foto": "https://live.staticflickr.com/29/96212740_589636b2d5_b.jpg",
    "fotoCredito": "Foto: Flickr · CC BY-SA 2.0",
    "ingredientes": [
      "1/2 taza de queso cottage",
      "1 taza de piña en cubitos",
      "1 cda de coco rallado"
    ],
    "preparacion": [
      "Pon el yogur o el queso cottage en un tazón.",
      "Agrega la fruta encima.",
      "Agrega el extra y come de inmediato."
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Berry_Parfait%2C_Chick-fil%E2%80%90A%2C_Northern_Blvd.jpg/960px-Berry_Parfait%2C_Chick-fil%E2%80%90A%2C_Northern_Blvd.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
    "ingredientes": [
      "3/4 de taza de yogur griego",
      "1/2 taza de frutos rojos",
      "1/4 de taza de granola"
    ],
    "preparacion": [
      "Pon el yogur o el queso cottage en un tazón.",
      "Agrega la fruta encima.",
      "Agrega el extra y come de inmediato."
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Muesli_with_Berries.jpg/960px-Muesli_with_Berries.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://upload.wikimedia.org/wikipedia/commons/9/94/Granola%2C_yogurt%2C_fruit._%2816696981528%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "/recetas/durazno-con-queso-cottage.jpg",
    "fotoCredito": "Imagen generada con IA",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Double_choc_yogurt.jpg/960px-Double_choc_yogurt.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Healthy_snack.jpg/960px-Healthy_snack.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · Public domain",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Food_Portions_%28Team_Nutrition%29_%2820210902-FNS-UNC-0055%29.jpg/960px-Food_Portions_%28Team_Nutrition%29_%2820210902-FNS-UNC-0055%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · Public domain",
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
    "foto": "/recetas/pina-en-cubos-con-queso-cottage.jpg",
    "fotoCredito": "Imagen generada con IA",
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
    "foto": "https://images.pexels.com/photos/5862147/pexels-photo-5862147.jpeg?auto=compress&cs=tinysrgb&w=960",
    "fotoCredito": "Foto: Pexels · Licencia libre",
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
    "foto": "/recetas/queso-cottage-con-manzana.jpg",
    "fotoCredito": "Imagen generada con IA",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Flickr_-_cyclonebill_-_Gr%C3%A6sk_yoghurt_med_honning_og_valn%C3%B8dder.jpg/960px-Flickr_-_cyclonebill_-_Gr%C3%A6sk_yoghurt_med_honning_og_valn%C3%B8dder.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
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
    "foto": "https://live.staticflickr.com/84/252041504_563d2a5803_b.jpg",
    "fotoCredito": "Foto: Flickr · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Avocado_Toast_and_Peanut_Butter_Toast_with_Strawberries_and_Bananas.jpg/960px-Avocado_Toast_and_Peanut_Butter_Toast_with_Strawberries_and_Bananas.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "/recetas/pera-en-cubos-con-yogur-griego.jpg",
    "fotoCredito": "Imagen generada con IA",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Yogurt_fruit_bowl.jpg/960px-Yogurt_fruit_bowl.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://images.pexels.com/photos/7450623/pexels-photo-7450623.jpeg?auto=compress&cs=tinysrgb&w=960",
    "fotoCredito": "Foto: Pexels · Licencia libre",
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
    "foto": "https://live.staticflickr.com/5805/22037399151_f113b95501_b.jpg",
    "fotoCredito": "Foto: The Marmot · Flickr · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Watermelon_%26_Feta_Salad.jpg/960px-Watermelon_%26_Feta_Salad.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Cheese_plate_-_Thanksgiving_-_Sarah_Stierch_2019.jpg/960px-Cheese_plate_-_Thanksgiving_-_Sarah_Stierch_2019.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 4.0",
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
    "foto": "/recetas/mango-con-queso-cottage.jpg",
    "fotoCredito": "Imagen generada con IA",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Fruktsallad_%28Fruit_salad%29.jpg/960px-Fruktsallad_%28Fruit_salad%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 3.0",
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
    "foto": "https://upload.wikimedia.org/wikipedia/commons/b/b4/HK_nut_%E5%A0%85%E6%9E%9C_Juglans_regia_%E5%90%88%E6%A1%83_Dec-2013.JPG",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 3.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Almonds_in_a_bowl.jpg/960px-Almonds_in_a_bowl.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Bowl_of_peanuts_-_stonesoup.jpg/960px-Bowl_of_peanuts_-_stonesoup.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Liat_Portal_for_Foodie_Disorder_-_Mixed_nuts_and_dried_cranberries.jpg/960px-Liat_Portal_for_Foodie_Disorder_-_Mixed_nuts_and_dried_cranberries.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Pumpkin_Seeds_macro_1.jpg/960px-Pumpkin_Seeds_macro_1.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 3.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/2020-10-08_08_09_11_A_sample_of_Nature%27s_Promise_Organic_Cranberry_Walnut_Mix_in_the_Franklin_Farm_section_of_Oak_Hill%2C_Fairfax_County%2C_Virginia.jpg/960px-2020-10-08_08_09_11_A_sample_of_Nature%27s_Promise_Organic_Cranberry_Walnut_Mix_in_the_Franklin_Farm_section_of_Oak_Hill%2C_Fairfax_County%2C_Virginia.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/2020-04-27_11_06_37_Orchard_Valley_Harvest_almonds_coated_in_dark_chocolate_in_the_Franklin_Farm_section_of_Oak_Hill%2C_Fairfax_County%2C_Virginia.jpg/960px-2020-04-27_11_06_37_Orchard_Valley_Harvest_almonds_coated_in_dark_chocolate_in_the_Franklin_Farm_section_of_Oak_Hill%2C_Fairfax_County%2C_Virginia.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://upload.wikimedia.org/wikipedia/commons/9/91/Gorp.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 3.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Banana_Milkshake.jpg/960px-Banana_Milkshake.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
    "ingredientes": [
      "1 plátano",
      "1/2 taza de avena",
      "1 taza de leche descremada"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Muele 1 minuto en la licuadora y sirve de inmediato."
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
      "Muele 1 minuto en la licuadora y sirve de inmediato."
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Fresh-mango-smoothie_01.jpg/960px-Fresh-mango-smoothie_01.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
    "ingredientes": [
      "1 taza de mango",
      "3/4 de taza de yogur griego",
      "1 taza de leche descremada"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Muele 1 minuto en la licuadora y sirve de inmediato."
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Chocolate_Smoothie.jpg/960px-Chocolate_Smoothie.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
    "ingredientes": [
      "1 cda de cacao",
      "1 plátano",
      "1 taza de leche descremada",
      "1/2 taza de avena"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Muele 1 minuto en la licuadora y sirve de inmediato."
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
    "foto": "https://upload.wikimedia.org/wikipedia/commons/d/d8/Cold%CC%A0Coffee.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
    "ingredientes": [
      "1 taza de café frío",
      "1 plátano",
      "1 taza de leche descremada"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Muele 1 minuto en la licuadora y sirve de inmediato."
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
    "foto": "https://upload.wikimedia.org/wikipedia/commons/c/ce/Green_smoothie_%288222465502%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
    "ingredientes": [
      "1 taza de espinaca",
      "1 plátano",
      "1 taza de piña",
      "1 taza de leche de almendra"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Muele 1 minuto en la licuadora y sirve de inmediato."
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
    "foto": "https://images.pexels.com/photos/28525197/pexels-photo-28525197.jpeg?auto=compress&cs=tinysrgb&w=960",
    "fotoCredito": "Foto: Pexels · Licencia libre",
    "ingredientes": [
      "1 taza de leche descremada",
      "3/4 de taza de yogur griego",
      "1/2 plátano",
      "Vainilla al gusto"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Muele 1 minuto en la licuadora y sirve de inmediato."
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Batido_de_papaya.jpg/960px-Batido_de_papaya.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
    "ingredientes": [
      "1 taza de papaya",
      "3/4 de taza de yogur griego",
      "1 taza de leche descremada"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Muele 1 minuto en la licuadora y sirve de inmediato."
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Fresh_fruit_smoothie_being_poured_into_a_glass.jpg/960px-Fresh_fruit_smoothie_being_poured_into_a_glass.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
    "ingredientes": [
      "1 manzana sin semillas",
      "1/2 taza de avena",
      "1 taza de leche descremada",
      "Canela al gusto"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Muele 1 minuto en la licuadora y sirve de inmediato."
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Berries_%26_Buttermilk_%284386326529%29.jpg/960px-Berries_%26_Buttermilk_%284386326529%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
    "ingredientes": [
      "1/2 taza de frutos rojos",
      "3/4 de taza de yogur griego",
      "1 taza de leche descremada"
    ],
    "preparacion": [
      "Pon todo en la licuadora.",
      "Muele 1 minuto en la licuadora y sirve de inmediato."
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
    "foto": "https://images.pexels.com/photos/35440206/pexels-photo-35440206.jpeg?auto=compress&cs=tinysrgb&w=960",
    "fotoCredito": "Foto: Pexels · Licencia libre",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Cucumber-raita.jpg/960px-Cucumber-raita.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Celery_Sticks_with_Peanut_Butter.JPG/960px-Celery_Sticks_with_Peanut_Butter.JPG",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 3.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/MyPlate_gov_Cultural_Food_%2820241025-USDA-FNS-UNK-0030%29.jpg/960px-MyPlate_gov_Cultural_Food_%2820241025-USDA-FNS-UNK-0030%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · Public domain",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/2019-11-05_09_59_35_A_paper_plate_holding_a_celery_stick%2C_a_piece_of_broccoli%2C_a_piece_of_cauliflower%2C_a_baby_carrot_and_some_dipping_sauce_in_the_Dulles_section_of_Sterling%2C_Loudoun_County%2C_Virginia.jpg/960px-thumbnail.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Bell_peppers%2C_celery%2C_garlic_hummus%2C_marinated_olives%2C_and_Japanese_rice_soy_crackers_-_Massachusetts.jpg/960px-Bell_peppers%2C_celery%2C_garlic_hummus%2C_marinated_olives%2C_and_Japanese_rice_soy_crackers_-_Massachusetts.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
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
    "foto": "https://images.pexels.com/photos/32153515/pexels-photo-32153515.jpeg?auto=compress&cs=tinysrgb&w=960",
    "fotoCredito": "Foto: Pexels · Licencia libre",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Five_egg_white_fluffy_omlette.jpg/960px-Five_egg_white_fluffy_omlette.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://images.pexels.com/photos/37112193/pexels-photo-37112193.jpeg?auto=compress&cs=tinysrgb&w=960",
    "fotoCredito": "Foto: Pexels · Licencia libre",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Canned_sardines_with_lemon.jpg/960px-Canned_sardines_with_lemon.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/GAI-Indianapolis_Open_House_-_44196897592.jpg/960px-GAI-Indianapolis_Open_House_-_44196897592.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Avocado_Toast_with_Boiled_Eggs_%26_Berry_Seed_Bowl.jpg/960px-Avocado_Toast_with_Boiled_Eggs_%26_Berry_Seed_Bowl.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Salad_of_mixed_greens%2C_tuna_fish%2C_and_grape_tomatoes%2C_with_mustard_and_garlic_olive_oil_dressing%2C_plus_black_pepper_-_Massachusetts.jpg/960px-Salad_of_mixed_greens%2C_tuna_fish%2C_and_grape_tomatoes%2C_with_mustard_and_garlic_olive_oil_dressing%2C_plus_black_pepper_-_Massachusetts.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Gelatina_de_cereza_con_rodajitas_de_banana.jpg/960px-Gelatina_de_cereza_con_rodajitas_de_banana.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 3.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Bagt_%C3%A6ble_med_kanel_og_marcipan_%286936168241%29.jpg/960px-Bagt_%C3%A6ble_med_kanel_og_marcipan_%286936168241%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 2.0",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/BANANA_CHOCOLATE.jpg/960px-BANANA_CHOCOLATE.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY-SA 4.0",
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
    "foto": "https://images.pexels.com/photos/8724098/pexels-photo-8724098.jpeg?auto=compress&cs=tinysrgb&w=960",
    "fotoCredito": "Foto: Pexels · Licencia libre",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/20110703-10-chocolate_strawberries_%285972262155%29.jpg/960px-20110703-10-chocolate_strawberries_%285972262155%29.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC BY 2.0",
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
    "foto": "https://images.pexels.com/photos/30648994/pexels-photo-30648994.jpeg?auto=compress&cs=tinysrgb&w=960",
    "fotoCredito": "Foto: Electra Studio · Pexels",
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
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Frutta_Tropicale_-_Giuseppes_2026-08-17.jpg/960px-Frutta_Tropicale_-_Giuseppes_2026-08-17.jpg",
    "fotoCredito": "Foto: Wikimedia Commons · CC0",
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
