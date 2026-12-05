// Videos de YouTube de los platillos (los que no tienen video real
// descargado en la app): se reproducen DESDE YouTube, con internet,
// sin descargar nada — igual que los videos de YouTube de los
// ejercicios. Solo videos reales que preparan ese platillo exacto,
// verificados por título: nada de enlaces inventados ni de búsquedas.
// Los 35 con video sin internet (10 del catálogo base y 25
// mexicanos) llevan el campo `video` en diet.ts / diet-dishes-mx.ts
// y no van aquí; el video descargado manda sobre YouTube.
// Todos los demás platillos llevan aquí su video de YouTube:
// ningún platillo queda sin video.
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
  // Nuevos (1093: 978 exactos y 115 con el video más cercano): se ven EN LA PÁGINA del platillo, incrustados con youtube-nocookie, con internet; nada se descarga de YouTube.
  // Catálogo base (1: 1 exactos, 0 más cercanos).
  "pechuga-nopales": {
    id: "1IiYAPi8yig",
    title: "Pechuga de pollo con nopales.",
    credit: "Claudia Sierra",
  },
  // Mexicanos (88: 88 exactos, 0 más cercanos).
  "albondigas": {
    id: "PbW53KLy1R4",
    title: "Albóndigas en Caldillo",
    credit: "Jauja Cocina Mexicana",
  },
  "arroz-pollo-mx": {
    id: "rgXc3RIxGf0",
    title: "Arroz con pollo fácil y rápido: receta casera paso a paso",
    credit: "¡Que Viva La Cocina!",
  },
  "barbacoa-res": {
    id: "N3TU35PnnI8",
    title: "Barbacoa de Res y Consomé al Estilo del Norte",
    credit: "Jauja Cocina Mexicana",
  },
  "birria-caldo": {
    id: "g2F5RO6vNSs",
    title: "Birria de Res FÁCIL | La Capital",
    credit: "La Capital",
  },
  "bowl-atun": {
    id: "QB7inrkjS9I",
    title: "Korean Tuna Rice Bowl is Simple and CHEAP",
    credit: "Flo Lum",
  },
  "bowl-pollo": {
    id: "12mtC44GfJI",
    title: "BOWL DE POLLO MEXICANO (con arroz, salsa & frijoles) - Recetas fáciles Pizca de Sabor",
    credit: "Pizca de Sabor Recetas",
  },
  "caldo-mariscos": {
    id: "uABYqIi4_Zc",
    title: "Como Hacer El Mejor Caldo de Mariscos! Facil y Sabroso 🦐😋",
    credit: "La Marihelena",
  },
  "caldo-pescado": {
    id: "_C2bpfEAwhQ",
    title: "Caldo  de Pescado",
    credit: "Cocina Hogar y Vida",
  },
  "caldo-tlalpeno": {
    id: "p2MUKTsI93c",
    title: "Caldo Tlalpeño",
    credit: "Jauja Cocina Mexicana",
  },
  "cemitas": {
    id: "GOea56DGNU8",
    title: "Cómo hacer pan para cemitas poblanas",
    credit: "Panes Para Disfrutar",
  },
  "cerdo-calabaza": {
    id: "fU0rtVBaFTw",
    title: "Mexican Style Pork and Squash Recipe | Calabacitas Con Puerco | Simply Mama Cooks",
    credit: "Simply Mamá Cooks",
  },
  "cerdo-salsa-verde": {
    id: "Vlky-hcn1Ik",
    title: "Puerco en Salsa Verde de Tlaxcala",
    credit: "Jauja Cocina Mexicana",
  },
  "chalupas": {
    id: "jK84zzcwDPQ",
    title: "Chalupas poblanas receta tradicional",
    credit: "México y su cocina",
  },
  "chilaquiles-cecina": {
    id: "rTh38YBaFFg",
    title: "Chilaquiles verdes con cecina fácil de realizar #cecina #chilaquilesverdes #pocosingredientes",
    credit: "Esmeralda Recetas Y mas",
  },
  "chilaquiles-huevo": {
    id: "0uDlaSepHL0",
    title: "Chilaquiles Verdes con Huevo | La Capital",
    credit: "La Capital",
  },
  "chilaquiles-rojos": {
    id: "B-DOgMNv66Q",
    title: "Los CHILAQUILES ROJOS DE POLLO más fáciles y deliciosos | Chilaquiles Rojos",
    credit: "Cooking Con Claudia",
  },
  "chiles-nogada": {
    id: "g5QcDLIOfBY",
    title: "Chiles en Nogada",
    credit: "",
  },
  "chiles-rellenos": {
    id: "HjBF23VxW0g",
    title: "Los Auténticos Chiles Rellenos de Queso Capeados a la Perfección",
    credit: "Jauja Cocina Mexicana",
  },
  "cochinita-pibil": {
    id: "WUMZBkoNRiE",
    title: "COCHINITA PIBIL EN ESTUFA | #VickyRecetaFacil",
    credit: "VICKY RECETA FACIL",
  },
  "coctel-camaron": {
    id: "VsRVW0qUj0A",
    title: "Mi Nueva Receta de Coctel de Camarón. ¡Mejor que Nunca!",
    credit: "Jauja Cocina Mexicana",
  },
  "elote": {
    id: "GMvQoh26MTw",
    title: "Asi se PREPARA el ELOTE con MAYONESA y QUESO en MEXICO 🇲🇽",
    credit: "Guitarra Viajera",
  },
  "enchiladas-frijoles": {
    id: "lUxNrBc4AfU",
    title: "Bean enchiladas, the cheapest and easiest 🍅🧅🧄🍲",
    credit: "COMPARTIENDO MI COCINA",
  },
  "enchiladas-potosinas": {
    id: "XcHbH4IJR7k",
    title: "Enchiladas Potosinas",
    credit: "Jauja Cocina Mexicana",
  },
  "enchiladas-res": {
    id: "cxl5X2Y1fu4",
    title: "🔥 Enchiladas de Carne de Res Nicaragüenses",
    credit: "Yessi",
  },
  "ensalada-nopales": {
    id: "x1XbfK_Y3ds",
    title: "Ensalada de Nopales a la Mexicana",
    credit: "Jauja Cocina Mexicana",
  },
  "esquites": {
    id: "f2KnURjzqao",
    title: "Esquites de Elote",
    credit: "Jauja Cocina Mexicana",
  },
  "flor-calabaza": {
    id: "RSQzvXHiTe4",
    title: "Flor de Calabaza guisada",
    credit: "La Cocina De Lina",
  },
  "fruta-chile": {
    id: "sVIwMUOIh9Q",
    title: "Simple and easy \"fruta con chile y limon \"",
    credit: "Adriz casillas",
  },
  "gorditas-chicharron": {
    id: "UckEGXhPPt0",
    title: "Gorditas de Chicharrón Prensado",
    credit: "Jauja Cocina Mexicana",
  },
  "gorditas-frijoles": {
    id: "8OypCIMCFxY",
    title: "Gorditas de Frijol",
    credit: "Jauja Cocina Mexicana",
  },
  "gorditas-picadillo": {
    id: "010zkZvjTOk",
    title: "Picadillo Gorditas - Gorditas - How to make Picadillo Gorditas",
    credit: "Marlen Cooks",
  },
  "gorditas-queso": {
    id: "SAJm3mIHqo4",
    title: "🔑 The famous CHEESE GORDITAS from Celaya, Guanajuato. So easy with this recipe! ✅️",
    credit: "Lupita Buenas Recetas",
  },
  "huaraches": {
    id: "CFhhvv13qIQ",
    title: "Huaraches al estilo CDMX PASO A PASO desde zero",
    credit: "Variedades Ofelia",
  },
  "huevos-chorizo": {
    id: "r9gDnoejKwU",
    title: "¡CON HUEVOS! Las 3 recetas de tacos de desayuno más populares: Tocino, chorizo ​​y papa con huevo.",
    credit: "ArnieTex",
  },
  "huevos-divorciados": {
    id: "DMdUF4ktlJ4",
    title: "Receta de HUEVOS DIVORCIADOS con salsa roja y verde | Receta económica",
    credit: "La Yesikita and La receta de la abuelita",
  },
  "huevos-jamon": {
    id: "vK3dcegfvH4",
    title: "Tutorial | Como cocinar Huevo con Jamón |",
    credit: "",
  },
  "huevos-motulenos": {
    id: "8lrPyMY34cU",
    title: "¿Cuál es la receta de los Huevos Motuleños?",
    credit: "Nación Pelaná",
  },
  "huevos-veracruzana": {
    id: "alnQs23ruY4",
    title: "Huevos a la veracruzana | Receta de la cocina mexicana para el desayuno | Directo al Paladar México",
    credit: "Directo al Paladar México",
  },
  "licuado-platano": {
    id: "rGGggbDtV2g",
    title: "Licuado para sustituir la cena (Plátano y Avena)",
    credit: "Cocina de Addy",
  },
  "machaca-huevo": {
    id: "dEelhuMMVR4",
    title: "HOW TO MAKE EGG MACHACA | Vicky's Easy Recipe",
    credit: "VICKY RECETA FACIL",
  },
  "memelas": {
    id: "oaNpTabHEBM",
    title: "COMO HACER UNAS RICAS MEMELAS",
    credit: "Comida Mexicana",
  },
  "menudo": {
    id: "k2JK64Mdp8c",
    title: "Un Rico Menudo!",
    credit: "Cocinando Con Raquel Hernandez",
  },
  "mixiote-pollo": {
    id: "AViHqhRVomo",
    title: "Mixiotes de Pollo",
    credit: "Jauja Cocina Mexicana",
  },
  "mole-olla": {
    id: "j2lAXbQYxMc",
    title: "El Mejor Mole de Olla",
    credit: "Jauja Cocina Mexicana",
  },
  "molletes": {
    id: "Tcy4qiPDjtk",
    title: "Molletes Para Empezar el Año Nuevo",
    credit: "Jauja Cocina Mexicana",
  },
  "mx-tacos-rajas": {
    id: "I4w5XVB9jAg",
    title: "Los mejores tacos de rajas con crema | El manual del taco de Rick Bayless",
    credit: "Rick Bayless",
  },
  "omelette-jamon": {
    id: "Gq6vGWHWxYw",
    title: "#Desayuno Rápido #OMELETTE DE JAMÓN Y QUESO | #VickyRecetaFacil",
    credit: "VICKY RECETA FACIL",
  },
  "pambazos": {
    id: "8x1xct3JeV0",
    title: "Pambazos. Con Mi Receta, el Pan NO Se Aguada",
    credit: "Jauja Cocina Mexicana",
  },
  "pepino-limon": {
    id: "CyLOqxV67ek",
    title: "Paletas de Hielo de Pepino con limón y chile",
    credit: "Cocina con Laura y Pao",
  },
  "pescado-empanizado": {
    id: "YP4zBR2ethQ",
    title: "Pescado Empanizado ¡Crujiente y Delicioso!",
    credit: "UNA VENTANA A MI COCINA",
  },
  "pescado-talla": {
    id: "LXFaS_jnUAo",
    title: "Pescado a La Talla | Con Sabor a Guerrero",
    credit: "Con Sabor a Guerrero",
  },
  "pollo-mole": {
    id: "-Nxc6PKcJWI",
    title: "Mole De Pollo!",
    credit: "Cocinando Con Raquel Hernandez",
  },
  "pollo-pipian": {
    id: "R65MRN0QUE8",
    title: "Cómo Hacer el Mejor Pipián Rojo con Pollo",
    credit: "Jauja Cocina Mexicana",
  },
  "pollo-rajas": {
    id: "LUKVclmx8Ho",
    title: "Rajas Poblanas con Pollo",
    credit: "Jauja Cocina Mexicana",
  },
  "pulpo-plancha": {
    id: "1avvyjxcTzI",
    title: "PULPO a la plancha, Como hacer un delicioso PULPO A LA PLANCHA, FÁCIL RÁPIDO y BLANDO.",
    credit: "ARBUR VLOGS",
  },
  "quesadillas-rajas": {
    id: "1TQCqpixdPE",
    title: "Quesadillas with Rajas and Cream",
    credit: "cocinando con piedad",
  },
  "quesadillas-tinga": {
    id: "Tmzr3XBOzAk",
    title: "How to Make Tinga and Tinga Quesadillas",
    credit: "",
  },
  "rajas-crema": {
    id: "7lDeOnHApFA",
    title: "Rajas with Cream, Delicious Recipe",
    credit: "Chef Rogelio Lara",
  },
  "res-nopales": {
    id: "Y34yqqWrjn4",
    title: "Beef with Nopales",
    credit: "Recetas HD",
  },
  "sopa-fideo": {
    id: "pTamtrKjKPg",
    title: "Sopa de Fideo",
    credit: "Jauja Cocina Mexicana",
  },
  "sopa-lima": {
    id: "WuBgrfLz7fY",
    title: "✅Receta SOPA DE LIMA Auténtica Yucateca😍",
    credit: "Recetas que Inspiran",
  },
  "sopes-champinones": {
    id: "d2Cm4gGLF1E",
    title: "Deliciosos sopes con champinones",
    credit: "Vibra Vegano",
  },
  "sopes-frijoles": {
    id: "0hbD2qrT0cM",
    title: "How to make Bean Sopes",
    credit: "Comida Hecha Fácil",
  },
  "sopes-pollo": {
    id: "MpeokVK-hyI",
    title: "Delicious and Easy Mexican Chicken Sopes!!",
    credit: "Lupita Ochoa",
  },
  "sopes-queso": {
    id: "9DYBjdCHSCA",
    title: "SOPES (Pellizcadas) Rellenas de QUESO | De FRIJOLES con CHORIZO - La Unica Receta que NECESITAS",
    credit: "Cocina Con Gabby",
  },
  "sopes-res": {
    id: "YKhl0rHXHpQ",
    title: "Cómo Hacer SOPES Desde Cero | MASA, Carne Deshebrada y SALSA Roja",
    credit: "Riquísimo Cocina Mexicana",
  },
  "tacos-birria": {
    id: "YwbcH3R1uMs",
    title: "Birria de Res Tradicional, Caldillo y Tacos de Birria",
    credit: "Jauja Cocina Mexicana",
  },
  "tacos-canasta": {
    id: "mnQdJaYbXtY",
    title: "RECETA FACIL DE TACOS DE CANASTA | TACOS AL VAPOR | CC ENGLISH | Ricardo Renteria",
    credit: "Ricardo Renteria",
  },
  "tacos-cerdo": {
    id: "w3Zp9Mfvv_Q",
    title: "Pork Tacos with Carnitas Flavor 🌮🌮 Very Delicious 😍",
    credit: "México En La Mesa",
  },
  "tacos-champinones": {
    id: "tsCAw5z1q_Q",
    title: "Tacos veganos de champiñones adobados",
    credit: "kiwilimón",
  },
  "tacos-chorizo": {
    id: "90SiQro-M3I",
    title: "Chorizo ​​Tacos / Mom's Recipes",
    credit: "Las Recetas de Mamá",
  },
  "tacos-cochinita": {
    id: "CzdpIT2EwL8",
    title: "Cochinita pibil tacos",
    credit: "Cocinando Con GloriaSofía",
  },
  "tacos-nopales": {
    id: "ShdMwD4psnw",
    title: "Golden Nopales Tacos - Easy Recipe",
    credit: "Cocina al Natural",
  },
  "tamal-cerdo": {
    id: "NzglH5dUNd0",
    title: "PORK TAMALES IN RED CHILE SAUCE // I'LL EXPLAIN STEP BY STEP HOW TO PREPARE THE DOUGH",
    credit: "Cocina Y Más Con Armida",
  },
  "tamal-elote": {
    id: "DDnMTcLTdQA",
    title: "TAMALES DE ELOTE | UCHEPOS | #VickyRecetaFacil",
    credit: "VICKY RECETA FACIL",
  },
  "tamal-queso": {
    id: "VsPO18EWDjk",
    title: "🔴 How to Make Delicious Tamales with Poblano Peppers and Cheese 💥",
    credit: "El sabor latino",
  },
  "tamal-res": {
    id: "0YnY0CHeyxE",
    title: "Tamales De Carne Con Chile Rojo!",
    credit: "Cocinando Con Raquel Hernandez",
  },
  "tinga-res": {
    id: "Y6QhE18nhIA",
    title: "TINGA DE RES | Vicky Receta Facil",
    credit: "VICKY RECETA FACIL",
  },
  "tlacoyos": {
    id: "CmTOKVfopwI",
    title: "Tlacoyos de Frijol con Nopales",
    credit: "Jauja Cocina Mexicana",
  },
  "torta-cubana": {
    id: "OhtUId_6O8U",
    title: "How to Make a Cuban Torta in Mexico City Chucheman",
    credit: "CHUCHEMAN OFICIAL",
  },
  "torta-huevo": {
    id: "Cruk6z8yYrU",
    title: "The Recipe My Grandma and Mom Used to Make: Egg Torta with Coffee",
    credit: "De mi Rancho a Tu Cocina",
  },
  "torta-jamon": {
    id: "x11PTN0yUXU",
    title: "Torta de Jamón",
    credit: "",
  },
  "torta-milanesa": {
    id: "MPD8wiNVPDU",
    title: "Torta de Milanesa con Chorizo | La Capital",
    credit: "La Capital",
  },
  "torta-pastor": {
    id: "mPufqoACksA",
    title: "Taco y Torta al Pastor | La Capital",
    credit: "La Capital",
  },
  "tostadas-atun": {
    id: "uGtBtcRqa8k",
    title: "En menos de 20 minutos Haz Tostadas de atún  están DEMASIADO buenas 🔥",
    credit: "Cocina Con Gabby",
  },
  "tostadas-frijoles": {
    id: "i2m7B7Mf6fs",
    title: "TOSTADAS DE FRIJOLES",
    credit: "Cocinando con Soco H Más",
  },
  "tostadas-pata": {
    id: "EBxn5g_DmuY",
    title: "TOSTADAS DE PATA DE RES EN 5 MINUTOS!!/FABI ZEA",
    credit: "Fabi Zea",
  },
  "yogur-fruta": {
    id: "RluxhL1yVb4",
    title: "YOGURT PARFAIT | Yogurt con Granola y Frutas de Bosque",
    credit: "Sazón de Hogar y Más",
  },
  // Chinos (95: 86 exactos, 9 más cercanos).
  "albondigas-leon": {
    id: "JbclyOc9Q4A",
    title: "Albóndigas “cabeza de león” en salsa de soja｜紅燒獅子頭 | COCINA CHINA",
    credit: "Cocina China E.T.C.",
  },
  "arroz-frito-camaron": {
    id: "riwfvhAKIpM",
    title: "Arroz frito con camarones",
    credit: "En la Cocina con Geronimo",
  },
  "arroz-frito-cerdo": {
    id: "HcFqPqpOU-I",
    title: "Como hacer arroz frito Chino con cerdo.",
    credit: "Cocinemosjuntos.com",
  },
  "arroz-frito-huevo": {
    id: "DNnaX8GoEDk",
    title: "HOW TO make the best Chinese-style EGG FRIED RICE - super EASY!",
    credit: "El Juez De la Cocina",
  },
  "arroz-frito-mixto": {
    id: "tromyyuefTs",
    title: "Chinese Style Fried Rice - Basic and Super Easy Recipe - My Quick Kitchen",
    credit: "Mi Cocina Rápida - Karen",
  }, // más cercano: Arroz frito mixto receta
  "arroz-frito-pollo": {
    id: "c-VwLGHQFIE",
    title: "Chinese fried rice with chicken/ Rich, easy and delicious",
    credit: "",
  },
  "arroz-frito-res": {
    id: "pw-yk-bpBq0",
    title: "Beef Fried Rice - Chinese Style",
    credit: "Cocina Facilito con ISA",
  },
  "arroz-frito-tofu": {
    id: "A4Hw5AVH4CU",
    title: "Arroz frito con verduras y tofu- Cocina Vegan Fácil (Reeditado)",
    credit: "Cocina Vegan fácil",
  },
  "arroz-frito-verduras": {
    id: "jsnx1zAfiRM",
    title: "Vegetable Fried Rice | Chef James",
    credit: "",
  },
  "arroz-pegajoso": {
    id: "vC30ddUzX0k",
    title: "Making Crispy Sticky Rice Chicken – Pollo Crujiente con Arroz Pegajoso | Trieu Mai Huong",
    credit: "Huong Mai Cooking Spain",
  },
  "arroz-yangzhou": {
    id: "4qZ8wbDhHUE",
    title: "Arroz frito Yangzhou (Arroz Frito Chino) | Yeung Chow fried rice (Yangzhou fried rice)",
    credit: "Kwan Homsai",
  },
  "baozi-cerdo": {
    id: "4c-sAuD-4ho",
    title: "I'll show you how to make steamed pork Baos! | How to make Baozi | Karina Gao",
    credit: "karinagao",
  },
  "baozi-pollo": {
    id: "lQWrKqN6cUg",
    title: "El secreto de los Baozi chinos: masa perfecta y relleno de pollo sabroso! 🥟🔥",
    credit: "Kwan Homsai",
  },
  "baozi-verduras": {
    id: "CRVtjX_tfjA",
    title: "BAOZI DE VERDURAS 🥬🥕😋😋",
    credit: "Nyam-Nyam",
  },
  "berenjena-cn": {
    id: "U_jeA26veQI",
    title: "Delicia De Berenjena China - Comida China",
    credit: "3 minutos gourmet en casa",
  },
  "berenjena-yuxiang": {
    id: "JRRZD1Vt9NE",
    title: "Chinese-Style Eggplant (YUXIANG) | SoYui",
    credit: "SoYui",
  },
  "bok-choy-ajo": {
    id: "Xfgnl6DwwBU",
    title: "BOK CHOY en Ajo y Limón || Fuego en la cocina",
    credit: "Fuego en La Cocina",
  },
  "camaron-ajo": {
    id: "QqH69i9Gm4E",
    title: "Camarones a la Mantequilla, Ajo y Limón Que Sí Salen Super Jugosos y Suavecitos",
    credit: "Jauja Cocina Mexicana",
  },
  "camaron-sal-pimienta": {
    id: "4u51OebnZP8",
    title: "Camarones a la sal y Pimienta,  como los del restaurant",
    credit: "La Cocina de Paola",
  },
  "camarones-brocoli": {
    id: "MpQITalqhoA",
    title: "Camarones con Brocoli - Listo en 10 minutos",
    credit: "Recetas y Más TV",
  },
  "cerdo-agridulce": {
    id: "r1U79ZHR-as",
    title: "CERDO AGRIDULCE ESTILO CHINO - Recetas de Cocina faciles rapidas y economicas de hacer",
    credit: "¡Que Viva La Cocina!",
  },
  "cerdo-char-siu": {
    id: "umFzNSE194c",
    title: "The Best Char Siu Recipe (Chinese Barbeque Pork Char Siew)",
    credit: "Souped Up Recipes",
  },
  "cerdo-dos-cocciones": {
    id: "QRD-AIxxT-M",
    title: "SECRETO DE CERDO - RECETA EN DOS COCCIONES",
    credit: "La reacción de Maillard",
  },
  "cerdo-pina": {
    id: "oZvkFE9ZRBc",
    title: "CERDO AGRIDULCE CON PIÑA. COMIDA CHINA FÁCIL",
    credit: "Recetas de Esbieta",
  },
  "chop-suey-camaron": {
    id: "tOnVtA55KBI",
    title: "SHRIMP CHOP SUEY | Vicky Easy Recipe",
    credit: "VICKY RECETA FACIL",
  },
  "chop-suey-pollo": {
    id: "OPfHDGXoNSA",
    title: "CHOP SUEY DE POLLO Y VEGETALES ESTILO ORIENTAL | Receta fácil y rápida",
    credit: "",
  },
  "chop-suey-res": {
    id: "RDSuDWRHzr4",
    title: "Como hacer Chop Suey de Ternera - Beef Chop Suey Recipe l Kwan Homsai",
    credit: "Kwan Homsai",
  },
  "chow-mein-camaron": {
    id: "RzpNyDnVM6w",
    title: "🔴How to make Shrimp Chow Mein🍤|| Delicious and easy @laembajadadelsabor862",
    credit: "La Embajada del Sabor",
  },
  "chow-mein-pollo": {
    id: "FAawYBlIu80",
    title: "CHOW-MEIN de POLLO y el tip principal para que NO se te deshaga ni rompa nunca",
    credit: "Sol Cocina y más",
  },
  "chow-mein-res": {
    id: "NxXaa4IxRyM",
    title: "Beef Chow Mein | Flavorful And Easy Beef & Noodle Stir Fry",
    credit: "Cook! Stacey Cook",
  },
  "congee-pollo": {
    id: "hMfi5eonnvw",
    title: "Chinese Chicken Rice Soup or Congee | SoYui",
    credit: "SoYui",
  },
  "congee-res": {
    id: "EiIJqc5mV90",
    title: "Cantonese-Style Beef Congee Rice Porridge Jook — The Comfort Bowl You Need This Winter",
    credit: "",
  },
  "costillas-bbq-cn": {
    id: "eC_FatL_kcs",
    title: "Tienes Que Hacer Está Receta Con Costillas de Cerdo Para Chuparte los Dedos",
    credit: "Recetas y Más TV",
  }, // más cercano: costillas con cerdo receta
  "dan-dan": {
    id: "rkOw0Oz-SNY",
    title: "Dan Dan Noodles, the Chinese Bolognese",
    credit: "Diegodoal",
  },
  "dapanji": {
    id: "C92kLcdtOzs",
    title: "Dapanji 大盘鸡 (a.k.a Big Plate Chicken) Spicy Chicken Noodle Recipe",
    credit: "Nazaket's Kitchen",
  },
  "dumplings-camaron": {
    id: "B7xecwCLFvg",
    title: "Dumplings de Camarón Caseros",
    credit: "Gusto TV Español",
  },
  "dumplings-cerdo": {
    id: "qhVDlOcj_HM",
    title: "Receta de dumplings de cerdo caseros | kiwilimón recetas",
    credit: "kiwilimón",
  },
  "dumplings-pollo": {
    id: "bW3ZbRdngDk",
    title: "Dumplings de pollo 🥟",
    credit: "Carrefour Argentina",
  },
  "dumplings-verduras": {
    id: "YJmuRCWd1IY",
    title: "Vegetable Dumplings",
    credit: "RecipeTin Eats",
  },
  "ejotes-ajo-cn": {
    id: "MGTzcd_lRs4",
    title: "Ejotes con Ajo - Como hacer Ejotes con Ajo - Receta de Ejotes con Ajo",
    credit: "Francisco en la Cocina",
  },
  "ensalada-algas-cn": {
    id: "nt_-nmnQQWw",
    title: "Receta de ensalada fruti algas",
    credit: "Recetascocinaperuana",
  },
  "ensalada-pepino-cn": {
    id: "KBIbM8F4xIs",
    title: "Ensalada de pepino estilo Oriental",
    credit: "Cristina Avalos-mi recetario virtual",
  }, // más cercano: Ensalada de pepino china receta
  "espinaca-ajo-cn": {
    id: "eOfo-yA2CHo",
    title: "Spinach with Garlic",
    credit: "CookingWithRody",
  },
  "estofado-cerdo-cn": {
    id: "T9hNJKmVc04",
    title: "Uso compartido de recetas chinas: Cerdo estofado",
    credit: "Vlog China-ES",
  }, // más cercano: Estofado de cerdo chino receta
  "estofado-res-cn": {
    id: "-qa6AIvW278",
    title: "Receta Estofado De Costillas De Res Al Estilo Chino",
    credit: "CocinandoConMariaDelPilar",
  },
  "fideos-frios-cn": {
    id: "8upShPElbak",
    title: "Cómo hacer fideos fríos con sésamo | El hambre ahoga",
    credit: "America's Test Kitchen",
  },
  "fideos-hormigas": {
    id: "HDxxX5UJVfU",
    title: "Fideos \"Hormigas trepando un árbol\" - La cocina de Marion",
    credit: "Marion Grasby",
  },
  "hong-shao-rou": {
    id: "ln2CKN9WIJg",
    title: "The Easiest Red Braised Pork Belly at Home (Hong Shao Rou)",
    credit: "Aaron and Claire",
  },
  "hot-pot-res": {
    id: "lSZUA0FRLO4",
    title: "Easy Beef Hot Pot | One Pot Chef",
    credit: "OnePotChefShow",
  },
  "jianbing": {
    id: "KJ5CW1Hsums",
    title: "Authentic Chinese Breakfast At Home (Jianbing)",
    credit: "Joshua Weissman Recipes",
  },
  "liangpi": {
    id: "7GWc8mJoJkY",
    title: "Receta de fideos fríos (Liangpi 凉皮)",
    credit: "Souped Up Recipes",
  },
  "lo-mein-pollo": {
    id: "JF4GyDxzBjk",
    title: "Lo Mein de Pollo",
    credit: "Evelyn Dominguez",
  },
  "lo-mein-verduras": {
    id: "UE-0zxNZ9CY",
    title: "CHICKEN AND VEGETABLE CHOW MEIN-CHINESE FOOD!! YOU WON'T WANT TO MAKE IT ANY OTHER WAY.",
    credit: "La Cherada en la USA",
  },
  "mapo-tofu": {
    id: "EZn579gKsUA",
    title: "How to make flavorful tofu? Mapo Tofu | Japanese Cuisine with Yuta",
    credit: "Cocina Japonesa con Yuta",
  },
  "mapo-tofu-res": {
    id: "qKZs0IYqM-0",
    title: "Mapo Tofu, the most traditional Chinese dish",
    credit: "Diegodoal",
  }, // más cercano: Mapo tofu con res receta
  "pato-asado-cn": {
    id: "zake0wRMayw",
    title: "PATO ASADO en Recado",
    credit: "Rancho Cobanero",
  },
  "pato-pekin": {
    id: "ucgVDGzuYts",
    title: "Gourmet: Receta Pato Pekín, paso a paso",
    credit: "ADN TV",
  },
  "pescado-vapor": {
    id: "kZlQxVQ155g",
    title: "Pescado al vapor estilo asiatico - Asian Style Steamed Fish l Kwan Homsai",
    credit: "Kwan Homsai",
  },
  "pollo-agridulce": {
    id: "5Vwhx7rPf-s",
    title: "Sweet and Sour Chicken - Asian Cuisine (Chinese) l Kwan Homsai",
    credit: "Kwan Homsai",
  },
  "pollo-almendras": {
    id: "nw2j5r0XZzg",
    title: "Pollo Almendrado de Fiesta",
    credit: "Jauja Cocina Mexicana",
  },
  "pollo-bambu": {
    id: "-pvfuOqZlqg",
    title: "Pollo salteado chino con champiñones y brotes de bambú - Recetas Morgane",
    credit: "Morgane Recipes",
  },
  "pollo-frijol-negro": {
    id: "Mw4WsddxO5o",
    title: "Frijoles negros - Pollo Tropical style black beans recipe",
    credit: "Cocina Cubana con Luz",
  },
  "pollo-general": {
    id: "aBRSi-3B8WQ",
    title: "How to Cook Perfect General Tso's Chicken Every Time",
    credit: "Taste Show",
  },
  "pollo-kung-pao": {
    id: "eQoV6x9PE-U",
    title: "KUNG PAO CHICKEN | Vicky's Easy Recipe",
    credit: "",
  },
  "pollo-limon": {
    id: "yNit0-kHdsc",
    title: "POLLO AL LIMÓN 🍋 RÁPIDA Y ECONÓMICA con menos de $5.00 dólares",
    credit: "Fuego en La Cocina",
  },
  "pollo-naranja": {
    id: "EY-zLIeF_-o",
    title: "Cómo Hacer un Pollo a la Naranja Fácil y Rico",
    credit: "Jauja Cocina Mexicana",
  },
  "pollo-nuez": {
    id: "h2ZWxG1kEDU",
    title: "Pollo con nuez de la india",
    credit: "Cheff Ozzy Ozz",
  },
  "pollo-sesamo": {
    id: "u6mjyOEGvXI",
    title: "Pollo con sésamo frito al estilo chino - Receta fácil, rápida y económica",
    credit: "Recetas de Esbieta",
  },
  "pollo-szechuan": {
    id: "BS_Hb1m82qw",
    title: "Pollo Sichuan Ahumado Picante",
    credit: "School of Wok",
  },
  "pollo-tres-tazas": {
    id: "k-0l5g_Fhpo",
    title: "Cómo preparar pollo en tres tazas",
    credit: "America's Test Kitchen",
  },
  "pollo-vapor-jengibre": {
    id: "Kt-3UWakEBk",
    title: "HOW TO MAKE STEAMED CHICKEN",
    credit: "Walter Lui",
  }, // más cercano: Pollo al vapor con jengibre receta
  "res-mongol": {
    id: "6ZMvnnEqo74",
    title: "Receta de carne mongola | Salteado de carne con cebolla, sabroso, tierno y jugoso",
    credit: "Cook! Stacey Cook",
  },
  "res-ostras": {
    id: "xTAHZw9YOUU",
    title: "La Mejor Carne en Salsa de Ostras | Receta China",
    credit: "Adelgazar sin hacer dietas",
  },
  "res-pimiento": {
    id: "HYY8cHND_Tg",
    title: "Fajitas de Res Jugosas | Receta Fácil con Pimientos 🥩🌶️",
    credit: "Zelecisne Recetas",
  },
  "rollos-camaron": {
    id: "habfZJKrwMc",
    title: "🍤HOW TO MAKE HOMEMADE SHRIMP SPRING ROLLS",
    credit: "Recetas con Mari B",
  },
  "rollos-primavera": {
    id: "JZ4czLEpJwE",
    title: "Easy Recipe, Spring Rolls, delicious",
    credit: "Easy Cooking with Sandy",
  },
  "roujiamo": {
    id: "lMz4usDyXz0",
    title: "Roujiamo Preparation Live Stream 2026-12-05 21:18:22",
    credit: "neiw",
  },
  "sopa-agria-cn": {
    id: "Vx3xxQamiEY",
    title: "Sopa china de tofu tres delicias 🍲🥢 ligera, saludable y perfecta para la noche 🌙✨",
    credit: "Hammy",
  }, // más cercano: Sopa agria de tofu receta
  "sopa-agripicante": {
    id: "rGt-v5MmO_0",
    title: "Sopa Agripicante China - Receta Auténtica y sencilla",
    credit: "Kwan Homsai",
  },
  "sopa-fideos-cn": {
    id: "aKn9pYHh9fw",
    title: "NOODLE SOUP, ORIENTAL, Chinese food recipes",
    credit: "",
  }, // más cercano: Sopa de fideos china receta
  "sopa-huevo-cn": {
    id: "PZpiRU_6d5o",
    title: "Como hacer sopa de huevo china",
    credit: "Kitchen Noob | by Amir",
  },
  "sopa-wonton": {
    id: "3ZXgxf49as0",
    title: "El Secreto de Sopa Wonton - (Wantán)",
    credit: "Kwan Homsai",
  },
  "suan-cai-yu": {
    id: "8xNJ5Y_zhhc",
    title: "Receta de sopa agridulce (Sichuan Suan Cai Yu)",
    credit: "Souped Up Recipes",
  },
  "tallarines-sesamo": {
    id: "qiutyIioT9s",
    title: "TALLARINES EN SALSA DE SESAMO O AJONJOLI, Riquisimos!!!",
    credit: "Cocina con Hilda Alejandra",
  },
  "ternera-brocoli": {
    id: "BBABeZjlRM8",
    title: "Salteado de ternera y brócoli | Salteado de ternera con verduras",
    credit: "Cook! Stacey Cook",
  },
  "tofu-brocoli": {
    id: "q8yzQqPwWBw",
    title: "Tofu with Broccoli",
    credit: "Panlasang Pinoy",
  },
  "tofu-hunan": {
    id: "b1hkk0dHur4",
    title: "How to make Hunan Tofu authentic Chinese recipe | In Tamil 2021 | 湖南豆腐",
    credit: "Mek's Kitchen and Vlogs",
  },
  "tofu-mapo-verduras": {
    id: "kN5MV8GVYdw",
    title: "How To Make Mapo Tofu | Veg Mapo Tofu Recipe | Instant Mapo Tofu",
    credit: "Cook With Martian Family",
  }, // más cercano: Mapo tofu con verduras receta
  "tofu-sesamo": {
    id: "4-I1vzjm-xw",
    title: "¡Cómo hacer tofu al sésamo pegajoso!",
    credit: "Veganleonora",
  },
  "tomate-huevo-cn": {
    id: "njV2PcUCN2Y",
    title: "Si tienes dos tomates y huevos prepara esta receta para el desayuno ❗😱 Recetas Sabrosas",
    credit: "",
  },
  "tortilla-cebollin": {
    id: "Qf8leH4Dcb4",
    title: "Comida china, Tortilla China, Cebollin con Huevo, Receta facil-Chinese food, Omelette, Egg and onion",
    credit: "Chinita Cocina",
  },
  "wontons-camaron": {
    id: "OhHXg7LqEeA",
    title: "Wontons de camarón",
    credit: "Cocinando Con Jackie",
  },
  "wontons-cerdo": {
    id: "yD_AyLF4lLY",
    title: "Receta de sopa wonton de camarones y cerdo de 30 minutos: ¡MEJOR que la de los restaurantes!",
    credit: "CiCi Li, Asian Home Cooking",
  },
  "wontons-pollo": {
    id: "hRLupfPt6UI",
    title: "Wontón de pollo estilo Thai - Como hacer \"Dumplings\"",
    credit: "Kwan Homsai",
  },
  "zha-jiang": {
    id: "4h6e4yOynVA",
    title: "How to make China’s famous Beijing Fried Sauce Noodles at home | Zha Jiang Mian | Marion’s Kitchen",
    credit: "Marion Grasby",
  },
  // Alemanes (30: 26 exactos, 4 más cercanos).
  "bratwurst": {
    id: "Flz6-Kmo_A4",
    title: "Cómo cocinar salchichas bratwurst en la estufa - en la sartén",
    credit: "Casual Cooking",
  },
  "bratwurst-chucrut": {
    id: "MFyzHwnp4n4",
    title: "Vamo Arriba - Salchichas alemanas con Chucrut",
    credit: "Canal 4",
  },
  "currywurst": {
    id: "xUgL2uf2REA",
    title: "SALCHICHAS currywurst al estilo ALEMAN la RECETA original",
    credit: "cocina con patrick",
  },
  "desayuno-de-huevo": {
    id: "eXHpNcHStYk",
    title: "¡Un desayuno alemán en 5 minutos! Solo toma algunos ingredientes - ¡genial!",
    credit: "Alle Rezepte",
  }, // más cercano: Desayuno alemán con huevo receta
  "desayuno-de-salchicha": {
    id: "5LxGApU1A6M",
    title: "Entre pretzel, salchichas y cerveza: así es un desayuno típico en Alemania",
    credit: "eltrece",
  },
  "eintopf-lentejas": {
    id: "YQX3D8W80ak",
    title: "Guiso de lentejas/Lentil stew/Linsen Eintopf",
    credit: "Cocinando con MC",
  },
  "eintopf-pollo": {
    id: "zrw0QLg2vXM",
    title: "Namibianisches Hähnchen Eintopf / Stufato di pollo namibiano",
    credit: "Cooking with Mimmo 與米莫烹飪",
  },
  "eintopf-res": {
    id: "r1B3KN7ejtA",
    title: "11 German Stews & One-Pot Dishes / German Soups / German Eintopf",
    credit: "Cooking the World",
  }, // más cercano: eintopf receta
  "ensalada-chucrut": {
    id: "eTIFmmZn1NQ",
    title: "Ensalada de chucrut, cebolla, zanahoria y manzana",
    credit: "Cocinillas Vegano",
  },
  "ensalada-papa-de": {
    id: "gH1sXzmeZ1k",
    title: "Kartoffelsalat. Receta de Ensalada Alemana de Patatas ✅",
    credit: "LA COCINA DE LILA",
  },
  "ensalada-pollo-de": {
    id: "M2cwR4Q1u9k",
    title: "GERMAN-STYLE POTATO SALAD WITH CHICKEN - Loli Domínguez - Recipes - Step by Step - Tutorial.",
    credit: "La Cocina de Loli Dominguez",
  }, // más cercano: Ensalada alemana de pollo receta
  "kartoffel-huevo": {
    id: "BjjP0HQsblg",
    title: "Solo ralla 3 papas, agrega 3 huevos.Deliciosa receta de papas.Fácil y barato",
    credit: "Hausgemachte Rezepte",
  },
  "kartoffel-pollo": {
    id: "2xoyqN7VT7k",
    title: "Guiso de Pollo con Patatas muy Fácil y Delicioso | Guiso de la Abuela",
    credit: "Cocina con Carmen",
  },
  "kartoffel-salchicha": {
    id: "Sm9FisFHzkw",
    title: "Salchichas con Papas al Chipotle - Comida Barata y Rápida",
    credit: "Jauja Cocina Mexicana",
  },
  "pescado-de": {
    id: "5PX8AFVE8Vo",
    title: "COCINANDO JUNTOS CON MI ESPOSO!RECETA PESCADO AL HORNO|ALEMANIA,VLOGS!Alegrias Cubita vlogs",
    credit: "Alegrias Cubita en Alemania",
  },
  "pollo-horno-de": {
    id: "Giu174Kcrsg",
    title: "Deliciosa receta alemana 🇩🇪 Alitas de pollo al horno!",
    credit: "Cooking Girls ES",
  },
  "rouladen": {
    id: "YQ-aZDmOJ24",
    title: "Rinder Rouladen, beef rolls, typical German recipe",
    credit: "Bellisssimaa2 TV",
  },
  "rouladen-pollo": {
    id: "Rp4KCMk62Uk",
    title: "CHICKEN AND BACON ROULADE |TASTES LIKE HEAVEN|",
    credit: "SABIDURÍA EN LA COCINA",
  },
  "salmon-de": {
    id: "rIn9sd_NstY",
    title: "¡Encontré esta receta de salmón en una vieja revista alemana! ¡Es la mejor cena que he preparado jam",
    credit: "Food for Good",
  },
  "sandwich-pollo-de": {
    id: "_nYh6bAKKRw",
    title: "PASTA DE POLLO para Sandwich que te sacara de apuros en fiestas, cumpleaños o compartir en familia",
    credit: "Sol Cocina y más",
  }, // más cercano: Sándwich alemán de pollo receta
  "sandwich-salchicha-de": {
    id: "4ifP6T0d_40",
    title: "Sándwich de pescado alemán con salchicha",
    credit: "Ordinary Sausage",
  },
  "sauerbraten": {
    id: "Xtfi7f0OkQQ",
    title: "How I Make The Best Sauerbraten for Oktoberfest",
    credit: "",
  },
  "sauerbraten-pollo": {
    id: "AoF9PFNO9Jo",
    title: "Sauerbraten style chicken",
    credit: "Hillbilly Pops Seasonings",
  },
  "schnitzel-cerdo": {
    id: "5JmYSw4tpJ4",
    title: "🍛 SCHNITZEL vikingo: Receta de escalope/milanesa de cerdo",
    credit: "Vikingo acanariado",
  },
  "schnitzel-pavo": {
    id: "R6_ipVZc7AY",
    title: "3 en 1 Milanesa -Facíl Schnitzel Pavo apanado Puten",
    credit: "Sabores Anai",
  },
  "schnitzel-pollo": {
    id: "zWUlxCYsw-4",
    title: "Chicken Schnitzel Recipe | How to Make Chicken Schnitzel",
    credit: "The Cooking Foodie",
  },
  "schnitzel-res": {
    id: "FyhctgngGsc",
    title: "Perfect Beef Schnitzel",
    credit: "Mummas Kitchen",
  },
  "spatzle-champinones": {
    id: "326cUHTbtX8",
    title: "Champiñones cremosos con spaetzle de cazador",
    credit: "Nobbi's Kochstunde",
  },
  "spatzle-pollo": {
    id: "Adqdq6xh2Dk",
    title: "Cómo hacer pollo paprikash y spaetzle",
    credit: "America's Test Kitchen",
  },
  "spatzle-queso": {
    id: "lrTDg9UEYnk",
    title: "Spätzle con queso (Käsespätzle)",
    credit: "lolete333",
  },
  // Españoles (75: 69 exactos, 6 más cercanos).
  "albondigas-es": {
    id: "jWry0tinqHM",
    title: "Albóndigas a la Jardinera-Receta Fácil Tradicional con TRUCOS para que queden muy TIERNAS y JUGOSAS",
    credit: "La Empana Light de Bego (videos)",
  },
  "arroz-banda-es": {
    id: "pp5JZ5MMuu4",
    title: "Arroz a Banda by Chef Amadeo, made in 30 mins",
    credit: "Chef Amadeo",
  },
  "arroz-caldoso": {
    id: "R49V_0elsbQ",
    title: "Arroz caldoso. Santo Espíritu del Monte. Gilet. Valencia.",
    credit: "Franciscanos Santo Espíritu del Monte Hospedería",
  },
  "arroz-mariscos-es": {
    id: "w7w1E3BxJm4",
    title: "ARROZ CON MARISCOS - muy facil de preparar",
    credit: "Cocina Facilito con ISA",
  },
  "arroz-negro-es": {
    id: "FeqHHD2Jltg",
    title: "Arroz negro",
    credit: "Franciscanos Santo Espíritu del Monte Hospedería",
  },
  "arroz-verduras-es": {
    id: "tjnzzhHqcOE",
    title: "ARROZ BLANCO CON VERDURAS (arroz a la mantequilla) - Recetas fáciles Pizca de Sabor",
    credit: "Pizca de Sabor Recetas",
  },
  "atun-plancha-es": {
    id: "WcvWDNvqrA0",
    title: "GRILLED TUNA with garlic and parsley 🐟 How to make grilled tuna",
    credit: "Rico Rico Recetas",
  },
  "bacalao-ajoarriero": {
    id: "TGZMgGyh3go",
    title: "BACALAO AJOARRIERO | Receta familiar",
    credit: "Sabor y Tradición con David",
  },
  "bacalao-pil-pil": {
    id: "a-sRGIVMn4c",
    title: "Bacalao al pil pil, receta facil con todos los TRUCOS para montar el pil pil",
    credit: "La cocina de Masito",
  },
  "bacalao-tomate": {
    id: "GKg66k9eIro",
    title: "Bacalao con tomate, receta tradicional",
    credit: "Y hoy qué comemos",
  },
  "berenjenas-miel-es": {
    id: "qtiWrZNDVwM",
    title: "Fried eggplants with honey: a typical Andalusian tapa",
    credit: "Las Recetas de MJ",
  },
  "bocadillo-calamares": {
    id: "KOkiRBupOVg",
    title: "BOCADILLO DE CALAMARES, para mi, el mas rico del mundo HACEMOS TAMBIEN EL PAN",
    credit: "La cocina de Masito",
  },
  "bocadillo-tortilla": {
    id: "PQVGrEU9bcc",
    title: "Te dejará con ganas de más - BOCADILLO DE TORTILLA | COCINA FÁCIL",
    credit: "Cocina Fácil con Luis",
  },
  "calamares-es": {
    id: "v9hdR-OQYdM",
    title: "Receta de Calamares a la Romana Crujientes y Esponjosos Fáciles y Rápidos",
    credit: "La Empana Light de Bego (videos)",
  },
  "callos-es": {
    id: "KApeinO93hI",
    title: "Callos a la madrileña",
    credit: "Anna recetasfaciles",
  },
  "cerdo-es": {
    id: "mCENChFtAqg",
    title: "Grilled or pan-fried pork with an oriental flavor (loin - sirloin)",
    credit: "My Wife's Creations",
  },
  "chorizo-sidra": {
    id: "jTcRcg4if_k",
    title: "🍽️🍻 Cómo preparar el mejor CHORIZO a la SIDRA con solo 2 ingredientes | Receta Asturiana tradicional",
    credit: "Saladolandia",
  },
  "cocido": {
    id: "mAHJWcYONsQ",
    title: "Cocido madrileño, para mi, el guiso mas facil y rico del mundo ¡COMPRUEBALO!",
    credit: "La cocina de Masito",
  },
  "conejo-es": {
    id: "dsLAPQq0UH0",
    title: "Conejo al ajillo receta original",
    credit: "Recetas Tradicionales de Cocina",
  },
  "costilla-es": {
    id: "tRHxJ9BKRt8",
    title: "Costilla De Cerdo Asado En Casuela Estilo Cubano | Cocina Con Fujita",
    credit: "Cocina Con Fujita",
  },
  "croquetas-jamon": {
    id: "BMBSuUDnGPU",
    title: "¡Como hacer las croquetas de jamon! 😍 ¡TODOS me piden la receta!",
    credit: "",
  },
  "croquetas-pollo": {
    id: "JVHW8jInEN4",
    title: "😋 CROQUETAS CUBANAS de Pollo MUY Crujientes ► Cómo Hacerlas PASO a PASO",
    credit: "Receta Cubana",
  },
  "empanada-carne": {
    id: "uxb7qSNFkg8",
    title: "Empanadas de Carne",
    credit: "Jauja Cocina Mexicana",
  },
  "empanada-gallega": {
    id: "ftRtUXnaENU",
    title: "Empanada gallega de atún con masa casera",
    credit: "Las Recetas de MJ",
  },
  "ensalada-aguacate-es": {
    id: "XKhK-cQmxxQ",
    title: "Ensalada de aguacate 🥑 la más fácil, la más rica 😋",
    credit: "Xio_Cocina",
  },
  "ensalada-cogollos-es": {
    id: "B6U0gbFpcQw",
    title: "🔴 DIRECTOOO ‼️⭕ENSALADA DE COGOLLOS// RECETA FÁCIL!!// ECONÓMICA!!! // MUY TRADICIONAL",
    credit: "La cocinera Pelirroja",
  },
  "ensalada-mixta-es": {
    id: "O1KQ618L6GE",
    title: "Ensalada mixta | Receta de ensalada ✅",
    credit: "LA COCINA DE LILA",
  },
  "ensalada-naranja-es": {
    id: "oCjdu4wstvo",
    title: "Ensalada de naranjas típica del norte de Extremadura",
    credit: "Nazaret Martín C.",
  },
  "ensalada-pimientos-es": {
    id: "zydlcO5OKG8",
    title: "Cómo hacer ENSALADA DE PIMIENTOS ASADOS. Receta fácil.",
    credit: "Canal cómo se hace",
  },
  "ensalada-rusa": {
    id: "kK2A6qyf404",
    title: "Ensalada Rusa",
    credit: "Jauja Cocina Mexicana",
  },
  "es-arroz-pollo": {
    id: "sTzupSqXarU",
    title: "Cómo preparar ARROZ CON POLLO | La receta de pollo y arroz Tex-Mex de mi abuela",
    credit: "ArnieTex",
  }, // más cercano: Arroz con pollo español receta
  "es-ensalada-garbanzos": {
    id: "UxXfulaEvEE",
    title: "¡ENSALADA de GARBANZOS muy Fácil y Nutritivo!",
    credit: "Cecilia Tupac",
  },
  "es-ensalada-tomate": {
    id: "k8geocVdymE",
    title: "Ensalada de Tomate y queso con Aliño Especial/ Como hacer Ensalada Caprese",
    credit: "Mis Recetas Deliciosas",
  },
  "es-huevos-patatas": {
    id: "gUfKmAAg9qk",
    title: "Huevos con patatas a lo pobre. Platazo por poco dinero",
    credit: "Anna recetasfaciles",
  },
  "es-pescado-patatas": {
    id: "yIGFvHa7Z7o",
    title: "You'll Make Them Eat Fish! | Fish Stew with Potatoes | El Dulce Paladar",
    credit: "El Dulce Paladar",
  },
  "es-pollo-ajo-perejil": {
    id: "R_ev4MGrs6Q",
    title: "Garlic and Parsley Chicken | Chicken Recipes",
    credit: "Cocinando con Angel",
  }, // más cercano: Pollo con ajo y perejil receta
  "es-sopa-verduras": {
    id: "LLq4_921C6w",
    title: "Sopa Juliana de verduras. ¡La cena perfecta!",
    credit: "Anna recetasfaciles",
  }, // más cercano: Sopa de verduras española receta
  "fabada": {
    id: "NvhuoE8ENGQ",
    title: "Asturian Fabada | Authentic Traditional Recipe",
    credit: "Cocina con Carmen",
  },
  "fideua": {
    id: "JNs9R4Zk36A",
    title: "Fideuá de Marisco en 20 Minutos- Receta Fácil y Rápida",
    credit: "La Empana Light de Bego (videos)",
  },
  "gambas-ajillo": {
    id: "aRSkZu3mTvc",
    title: "Gambas al Ajillo fáciles de hacer y deliciosas",
    credit: "Cocina con Carmen",
  },
  "gazpacho": {
    id: "qlPbLc0aaoY",
    title: "Gazpacho - Javi Recetas",
    credit: "Javi Recetas",
  },
  "huevos-flamenca": {
    id: "MAzWhvy3HGo",
    title: "Así convertí unos simples huevos en todo un manjar: Huevos a la flamenca",
    credit: "Food and Glory | Recetas fáciles",
  },
  "huevos-rotos": {
    id: "RYfYFJ67nnQ",
    title: "Spanish HUEVOS ROTOS (Broken Eggs) | FRIED POTATOES & EGGS. Brunch Recipe by Always Yummy!",
    credit: "Always Yummy!",
  },
  "jamon-iberico": {
    id: "Kku0xTBAFNQ",
    title: "Pan Con Jamon Serrano Para Acompañar Tus Cenas",
    credit: "Armando En Tu Cocina",
  }, // más cercano: Jamón ibérico con pan receta
  "lubina-es": {
    id: "NxljYTrtbdo",
    title: "Lubina al horno con patatas panaderas y majado de ajo y perejil",
    credit: "La cocina de Masito",
  },
  "mejillones-es": {
    id: "RixUA8pWF-A",
    title: "Mejillones al Vapor fáciles y con Truco de sabor | Cocina A Buenas Horas",
    credit: "Cocina A Buenas Horas",
  },
  "merluza-es": {
    id: "PU64uk_7UWE",
    title: "FILETE DE MERLUZA A LA PLANCHA FÁCIL Y RÁPIDO",
    credit: "La Cocina Me Fascina",
  },
  "migas-es": {
    id: "idl_yDwxMVw",
    title: "Migas, the original recipe, just like they make them in Tepito",
    credit: "Una chilanga en la cocina",
  },
  "paella-mariscos": {
    id: "rxnd8QHbX70",
    title: "🥘 Paella de Mariscos Fácil y Deliciosa ¡Descubre el Secreto!  🦐🦑 (Receta Auténtica)",
    credit: "Recetas de Arroz Brillante",
  },
  "paella-mixta": {
    id: "il7azfENdsM",
    title: "Paella Mixta de Marisco y Pollo. Receta fácil casera",
    credit: "Recetas de Cocina Casera",
  },
  "paella-negra": {
    id: "uU3VP7Ic4vo",
    title: "Receta: Paella negra | Cocineros Mexicanos",
    credit: "Cocineros Mexicanos",
  },
  "paella-pollo": {
    id: "UFSz9dQS0rc",
    title: "Paella de pollo ¡Como hacer la receta secreta de un chef con estrella Michelin!",
    credit: "¡Que Viva La Cocina!",
  },
  "paella-vegetariana": {
    id: "7uGMQXZ_Zb0",
    title: "Vegetarian Paella | Addy's Kitchen",
    credit: "Cocina de Addy",
  },
  "patatas-bravas": {
    id: "Qph_wEWWTFY",
    title: "Patatas BRAVAS caseras ¡receta con su salsa!",
    credit: "¡Que Viva La Cocina!",
  },
  "pimientos-rellenos": {
    id: "cnualBqPC9Q",
    title: "Receta Pimientos Rellenos  - Come Y Adelgaza",
    credit: "MetabolismoTV",
  },
  "pincho-jamon": {
    id: "5IvDZN8RdAU",
    title: "PINCHO de JAMÓN SERRANO y CHAMPIÑÓN - PINTXOS VASCOS #104",
    credit: "Recetas de Aperitivos",
  },
  "pincho-tortilla": {
    id: "t_2OfdzEea4",
    title: "¡Irresistibles Pinchos de Tortilla! 🥔🍳 #RecetasFáciles #TapasDeliciosas #parati #viral #fyp #food",
    credit: "-La Cocina de Monroy-",
  },
  "pisto-es": {
    id: "JfuIuOOCcPM",
    title: "PISTO MANCHEGO RECETA AUTÉNTICA",
    credit: "",
  },
  "pollo-ajillo": {
    id: "L0ksIfCEU0w",
    title: "Cómo Hacer un Pollo al Ajillo Bien Sabroso",
    credit: "Jauja Cocina Mexicana",
  },
  "pollo-asado-es": {
    id: "nYxFaaSP0TA",
    title: "Los 3 Secretos que usan los Negocios para hacer POLLO ASADO | Cocina Universal",
    credit: "Rodo Zuñiga",
  },
  "pollo-chilindron": {
    id: "JJXja_u_D58",
    title: "Pollo al chilindrón: Traditional Recipe",
    credit: "Las Recetas de MJ",
  },
  "pollo-pepitoria": {
    id: "Rc69NAMLJBw",
    title: "Chicken in Pepitoria | Easy Chicken Recipe",
    credit: "Rico Rico Recetas",
  },
  "pulpo-gallega": {
    id: "oWjmKhA6NE0",
    title: "Pulpo a la Gallega - Receta explicada paso a paso",
    credit: "Cocina con Carmen",
  },
  "salmon-es": {
    id: "rDOdXAm2RKg",
    title: "😋 Cómo Hacer SALMON a la PLANCHA ► JUGOSO y sin que se Pegue",
    credit: "Cocina Guru",
  }, // más cercano: Salmón a la plancha español receta
  "salmon-plancha-es": {
    id: "pRMdebqkKIA",
    title: "SALMÓN a la PLANCHA con PATATAS - COCINA CONMIGO",
    credit: "Cocina Conmigo",
  },
  "salmorejo": {
    id: "FuJk_J9dSj8",
    title: "Salmorejo Cordobés - Auténtica Receta muy Fácil y Rápida",
    credit: "Cocina Para Todos",
  },
  "sopa-ajo-es": {
    id: "-1row0Pw8lg",
    title: "Sopa de ajo: la batalla de recetas de Jose Andrés, Arguiñano y Berasategui | EL COMIDISTA",
    credit: "El Comidista en EL PAÍS",
  },
  "sopa-castellana-es": {
    id: "uZDD9bAQ4lc",
    title: "AUTÉNTICA SOPA DE AJO , SOPA CASTELLANA. Receta fácil.",
    credit: "Canal cómo se hace",
  },
  "sopa-gallego-es": {
    id: "ru7lbsZnYWU",
    title: "Caldo Gallego - Receta de caldo gallego tradicional",
    credit: "La Cocina de Pura - Recetas de cocina",
  },
  "sopa-lentejas-es": {
    id: "OsAJfOllHpg",
    title: "Receta de sopa de lentejas dominicana | Sopa de lentejas | Chef Zee Cooks",
    credit: "Chef Zee Cooks",
  }, // más cercano: Sopa de lentejas española receta
  "tapas-patatas-es": {
    id: "gBL7rRxHq4s",
    title: "Potatoes with Alioli - easy and economical recipes - quick meals to make at home",
    credit: "¡Que Viva La Cocina!",
  },
  "ternera-es": {
    id: "O3Xv3Mnk1Nk",
    title: "Filetes de Ternera a la Plancha; Truco para que queden tiernos y jugosos",
    credit: "La Empana Light de Bego (videos)",
  },
  "tortilla-calabacin-es": {
    id: "bh1uZxNZr7Y",
    title: "Tortilla de Calabacín: La técnica definitiva para una cremosidad real",
    credit: "Recetas de Esbieta",
  },
  "tortilla-espanola": {
    id: "5mKyaTcf9FA",
    title: "La auténtica tortilla española | Receta de tortilla de patata y cebolla",
    credit: "Spain on a Fork",
  },
  "tortilla-espinacas-es": {
    id: "OR06uRLZ8iQ",
    title: "Tortilla de Espinacas | Recetas de Tortillas ✅",
    credit: "LA COCINA DE LILA",
  },
  // Franceses (60: 54 exactos, 6 más cercanos).
  "atun-plancha-fr": {
    id: "C5eqQp8ZQnw",
    title: "😋 How to Make Grilled Tuna ► Easy and Juicy Tuna Recipe",
    credit: "Cocina Guru",
  }, // más cercano: Atún a la plancha francés
  "blanquette-ternera": {
    id: "PM8KGgXB0Hc",
    title: "¡Un solo plato nunca será suficiente! Blanquette de Ternera",
    credit: "Food and Glory | Recetas fáciles",
  },
  "boeuf-bourguignon": {
    id: "-To7Qje2zfM",
    title: "Boeuf Bourguignon, the quintessential beef stew",
    credit: "Las Recetas de MJ",
  },
  "bouillabaisse": {
    id: "HkOMwFBrPvc",
    title: "Bouillabaisse (Traditional Fish Soup) | The World's Most Famous Soups",
    credit: "Las Recetas de MJ",
  },
  "caracoles-fr": {
    id: "iW70K4T5IJE",
    title: "Escargots à la Bourguignonne: receta del famoso plato de caracoles con mantequilla de ajo",
    credit: "Mysteries of Old France",
  }, // más cercano: Caracoles a la borgoñona receta
  "cassoulet": {
    id: "nbuDUDhDU3g",
    title: "La receta de LA CASSOULET de Carcassone - Yocomo Cocina Francesa",
    credit: "YOCOMO Recetas",
  },
  "cerdo-manzanas": {
    id: "MoHsySvdHM4",
    title: "Solomillo de cerdo en salsa de manzana",
    credit: "Andalucía Videorecetas",
  },
  "cerdo-mostaza": {
    id: "9odWTyflFHw",
    title: "LOMO DE CERDO A LA MOSTAZA ANTIGUA ¡Jugoso y Con Mucho Sabor! Receta Fácil y Rápida",
    credit: "Saladolandia",
  },
  "conejo-mostaza": {
    id: "Y1AKm3DXzko",
    title: "La mejor receta de conejo de la historia. Conejo en salsa de mostaza. #SRP",
    credit: "Scott Rea",
  },
  "confit-pato": {
    id: "RHVJLz-DsqA",
    title: "Confit de Canard paso a paso - La mejor forma de comer pato",
    credit: "Gerry Chf | Gourmet sin Esfuerzo",
  },
  "coq-au-vin": {
    id: "sSn6XXe6UzA",
    title: "The Best Chicken Stew You'll Ever Taste (Coq au Vin)",
    credit: "Diegodoal",
  },
  "cordero-hierbas": {
    id: "AuRAhQRj1n4",
    title: "Cordero asado a las finas hierbas || RECETA NAVIDAD",
    credit: "La cocina de casa",
  },
  "crepe-espinacas": {
    id: "C_UPOuzyWZE",
    title: "Crepes de Espinacas ¡La Receta de Espinaca más Rica, Fácil y Nutritiva!",
    credit: "Food and Glory | Recetas fáciles",
  },
  "crepe-jamon-queso": {
    id: "tCx96Z988tk",
    title: "Jamón al horno | #VickyRecetaFacil",
    credit: "VICKY RECETA FACIL",
  }, // más cercano: jamón receta
  "crepe-pollo": {
    id: "ETQmEuHj5VA",
    title: "Savory Crepes? Cheesy Chicken Crepe! | Chef Jean-Pierre",
    credit: "Chef Jean-Pierre",
  },
  "croque-madame": {
    id: "NyqVnxmMq2k",
    title: "El famoso Sándwich Francés | Croque Madame | La Capital",
    credit: "La Capital",
  },
  "croque-monsieur": {
    id: "W6GDCwB7224",
    title: "Sándwich croque monsieur - Receta fácil y rica",
    credit: "Recetas de Esbieta",
  },
  "dorada-horno": {
    id: "KhTS-WXrjnU",
    title: "Dorada al Horno con Patatas y Guarnición de Aceite de Ajos y Guindilla-Receta Fácil con Trucos",
    credit: "La Empana Light de Bego (videos)",
  },
  "ensalada-cabra": {
    id: "z04tRqSIV48",
    title: "Ensalada de queso de cabra",
    credit: "Anna recetasfaciles",
  },
  "ensalada-endibias": {
    id: "1IoBgV0xlJg",
    title: "Receta de ensalada de endibias y nueces - Karlos Arguiñano",
    credit: "Hogarmania",
  },
  "ensalada-lentejas-fr": {
    id: "gYtXPVbtIyU",
    title: "Ensalada de lentejas francesas",
    credit: "ProHealthCare",
  },
  "ensalada-lyonnaise": {
    id: "1c_MT4bqebQ",
    title: "Cómo hacer Ensalada Lyonnaise – Receta francesa fácil y deliciosa",
    credit: "Gerry Chf | Gourmet sin Esfuerzo",
  },
  "ensalada-pera-azul": {
    id: "tkCJ4rzAIIw",
    title: "Ensalada de peras y queso azul!",
    credit: "Barrazasa",
  },
  "ensalada-remolacha": {
    id: "mZtFnJ2xAF8",
    title: "ENSALADA en 5 minutos de REMOLACHA! ¡Una receta de ensalada simple y deliciosa para las vacaciones!",
    credit: "Recetas apetitosas",
  },
  "gambas-ajo-fr": {
    id: "QJ5rbwhMEZs",
    title: "Gambas al ajillo | Garlic prawns",
    credit: "Omar Allibhoy - The Spanish Chef",
  },
  "gratin-coliflor": {
    id: "QhU8k_0nesM",
    title: "BAKED CHEESY CAULIFLOWER GRATIN",
    credit: "Las recetas de mi cocina",
  },
  "gratin-pollo": {
    id: "_E0NME2L3bw",
    title: "Gratin Dauphinois y pollo hierbas provenzales",
    credit: "El canal de Nazali",
  },
  "huevos-benedictinos-fr": {
    id: "ZYrSN-uVoAU",
    title: "Tortilla Francesa Clásica y Huevos Benedictinos - Un Chef en París Comparte 2 Recetas",
    credit: "Aden Films",
  },
  "lenguado-meuniere": {
    id: "lOFZE1ERklg",
    title: "Lenguado a la Meunière o Menier, Receta Francesa que está increíble",
    credit: "La cocina de Masito",
  },
  "magret-pato": {
    id: "pk6hKCJyKYU",
    title: "✅ Cómo hacer MAGRET de PATO ▶ A la plancha 👉 Recetas para Navidad",
    credit: "Recetas Flipantes",
  },
  "mejillones-marinera": {
    id: "T9QvyKSnjeI",
    title: "MEJILLONES A LA MARINERA una salsa increíblemente rica",
    credit: "La cocina de Masito",
  },
  "omelette-champinones-fr": {
    id: "EfybfRnAMNk",
    title: "Mushroom Omelette | Vicky's Easy Recipe",
    credit: "",
  },
  "omelette-hierbas": {
    id: "Ut50qOAOHyk",
    title: "Omelette roulée aux fines herbes",
    credit: "Chef Simon",
  },
  "pato-naranja": {
    id: "MPeewnHuXys",
    title: "Pato a la Naranja.  Receta Muy Fácil",
    credit: "La Empana Light de Bego (videos)",
  },
  "pescado-papillote": {
    id: "qs-gmEi7eXA",
    title: "Receta de pescado al papillote - Karlos Arguiñano",
    credit: "",
  },
  "pollo-asado-fr": {
    id: "W3BlbYUr-v8",
    title: "The Roast Chicken French Families Make Every Sunday: Poulet Rôti | Bon Appétit",
    credit: "Bon Appétit",
  },
  "pollo-champinones-crema": {
    id: "TfZDgh9Y_Tc",
    title: "Pollo en Crema de Champiñones",
    credit: "Jauja Cocina Mexicana",
  },
  "pollo-estragon": {
    id: "RLlpkY-89Jo",
    title: "🍗POLLO AL ESTRAGON RECETA BAJA EN CARBOHIDRATOS | AMAZING KETO TARRAGON CHICKEN | Manu Echeverri",
    credit: "Manu Echeverri",
  },
  "quiche-espinacas": {
    id: "5yhiDA0apiw",
    title: "QUICHE DE ESPINACAS Y QUESO | QUICHE FLORENTINE",
    credit: "Alejandra de Nava",
  },
  "quiche-lorraine": {
    id: "h6gD-UkrQSU",
    title: "How to make Quiche Lorraine - Easy savory tart recipe",
    credit: "Katastrofa La Cocina",
  },
  "quiche-salmon": {
    id: "LT4cvLnhio4",
    title: "Quiche de salmón fácil y rápida | Petitchef",
    credit: "Petitchef.es",
  },
  "ratatouille-huevo": {
    id: "OXrmc4jhGs8",
    title: "Platos Inspirados en Disney: Ratatouille con huevo poché",
    credit: "Disney News Latino",
  },
  "ratatouille-pollo": {
    id: "HOUjtFVe0tk",
    title: "RATATOUILLE WITH CHICKEN, an exquisite, easy and healthy recipe",
    credit: "Temperos e Sabores",
  },
  "res-vino": {
    id: "cTOGrbLbhDg",
    title: "Lomo de res al vino tinto con champiñones. Restaurante El Cascajal | BUENAZO!",
    credit: "Buenazo",
  },
  "salmon-crema": {
    id: "9f5OOUJVyjA",
    title: "How to make salmon with heavy cream 🐟🧈🍋 | Tips!",
    credit: "El Sarten de Jofi by Camila y Farid",
  },
  "salmon-eneldo": {
    id: "XqU4in6tRK4",
    title: "Salmón Marinado con eneldo, 100% casero muy sencillo y delicioso😋😋 (SUBTITULADO  a más de 60 idiomas",
    credit: "HELPING COCINA",
  },
  "salmon-papillote": {
    id: "ClkaF2oJAMc",
    title: "How to make quick and easy baked salmon en PAPILLOTE | RECIPE",
    credit: "Rico Rico Recetas",
  },
  "sandwich-jamon-fr": {
    id: "tR0wuzOEz9U",
    title: "ASÍ SE HACE UN SANDWICH CLÁSICO DE JAMÓN Y QUESO 🥪",
    credit: "",
  }, // más cercano: Sándwich de jamón y queso francés receta
  "sopa-cebolla": {
    id: "W8Q9XnjZf1Q",
    title: "🇫🇷🧅🧀 French Gratin Onion Soup Recipe 🧅🇫🇷🧀",
    credit: "Ñam Ñam Cooking",
  },
  "sopa-champinones-fr": {
    id: "0bAW3Ccx-Po",
    title: "HEALTHY CREAM OF MUSHROOM SOUP RECIPE",
    credit: "recetas de casa LM light",
  },
  "sopa-guisantes": {
    id: "uxidhF1fsEo",
    title: "Una sopa de guisantes deliciosa. Tres consejos ¡más la receta! | Gustoso.TV",
    credit: "Gustoso.TV",
  },
  "sopa-puerros": {
    id: "gLs-jIa8IJk",
    title: "Porrusalda | Sopa de puerro",
    credit: "La cocina de casa",
  },
  "sopa-zanahoria-fr": {
    id: "wXViNagleDg",
    title: "creamy carrot soup, delicious and nutritious, now I only prepare it like this | Katastrofa la cocina",
    credit: "Katastrofa La Cocina",
  },
  "steak-frites": {
    id: "5JcfLxXGzJg",
    title: "Haz Steak Frites Como Un Chef Profesional",
    credit: "Nick's Kitchen",
  },
  "tartiflette": {
    id: "orqFBhqDbGw",
    title: "Reblochon queso tartiflette, French potato gratin",
    credit: "Cocina Francia Cocina Francesa Auténtica",
  },
  "ternera-champinones": {
    id: "TiMLD-qXzPk",
    title: "Ternera con champiñones ¡con una salsa para mojar pan!",
    credit: "Y hoy qué comemos",
  },
  "tortilla-francesa-jamon": {
    id: "zkyCpJ-Jn30",
    title: "Tortilla rápida de Jamón York y Queso | Receta de Cocina en Familia",
    credit: "Cocina en familia",
  }, // más cercano: Tortilla francesa con jamón receta
  "tostada-cabra": {
    id: "tXPW2yHx7L4",
    title: "Tostadas saludables con queso de cabra",
    credit: "Hoy Toca Recetas",
  },
  "trucha-almendras": {
    id: "4tfugdRIifo",
    title: "Trucha con almendras: la clásica Trucha Amandine, cocinada \"al aire libre\" en los Pirineos.",
    credit: "Pete's Pans",
  }, // más cercano: Trucha aux amandes receta
  "vichyssoise": {
    id: "kNsUA9PMH1o",
    title: "Vichyssoise Recipes - Karlos Arguiñano",
    credit: "Hogarmania",
  },
  // Británicos (30: 19 exactos, 11 más cercanos).
  "bangers-mash": {
    id: "EYTEw5XJcek",
    title: "Bangers and Mash - A Classic British Recipe in 30 Minutes",
    credit: "TheCooknShare",
  },
  "bangers-mash-pollo": {
    id: "UwXs3H8Ra1Q",
    title: "Premiumization with Chef Dietrich - Mash & bangers and Buttermilk chicken & chips - UFS Academy",
    credit: "Unilever Food Solutions Arabia",
  },
  "cottage-pie": {
    id: "OCvnZSVdUNg",
    title: "Cottage Pie, el tradicional pastel de carne inglés. Paso  a paso.",
    credit: "",
  },
  "ensalada-atun-gb": {
    id: "7E8bCYyKOzk",
    title: "Tuna Salad, a delicious and refreshing recipe!",
    credit: "Recetas y Más TV",
  }, // más cercano: Ensalada de atún británica receta
  "ensalada-pollo-gb": {
    id: "-M8Oo5tHjvE",
    title: "Ensalada César (de Pollo) | Salsa 100% Casera y Auténtica",
    credit: "Food and Glory | Recetas fáciles",
  }, // más cercano: Ensalada británica de pollo
  "fish-chips": {
    id: "CSBvpy16wvg",
    title: "Fish and Chips, with its two classic accompaniments",
    credit: "Las Recetas de MJ",
  },
  "fish-chips-salmon": {
    id: "Jr0G45O-K64",
    title: "Fish and chips: a recipe by Jorge Rausch | MasterChef Celebrity",
    credit: "Canal RCN",
  }, // más cercano: Fish and chips con salmón receta
  "fish-pie": {
    id: "HKUaoixXxC8",
    title: "Special Fish Pie Recipe/ Deliciously Rich & Flaky",
    credit: "Sweet Adjeley",
  },
  "fish-pie-salmon": {
    id: "mmXSoJqdDBA",
    title: "Smoked Salmon Roast Salmon - Reverse Fish Pie - Food Wishes",
    credit: "Food Wishes",
  },
  "full-english": {
    id: "UEUAHI0AZu4",
    title: "Full English Breakfast, But Like a Chef",
    credit: "Fallow",
  },
  "full-english-salmon": {
    id: "Hln2M4FUqTU",
    title: "Cómo preparar el auténtico desayuno inglés I English Breakfast 🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    credit: "Riquísimo",
  }, // más cercano: desayuno con inglés receta
  "gammon-huevo": {
    id: "5fCy4Sqpl24",
    title: "Christmas Gammon & Eggs | Jamie Oliver & Nanny Betty",
    credit: "Cooking Buddies",
  },
  "ploughmans": {
    id: "VZk6JSuFlK4",
    title: "Cómo preparar un clásico Ploughman's lunch - Recetas británicas",
    credit: "Auntie A's Kitchen",
  },
  "pollo-horno-gb": {
    id: "q-1YVoeOaqw",
    title: "Cómo hacer pollo BBQ en el horno: ¡La MEJOR receta!",
    credit: "Shimi's kitchen",
  }, // más cercano: Pollo británico al horno receta
  "sandwich-atun-gb": {
    id: "pXrecmPTA8s",
    title: "Sandwich de ensalada de pollo.-Sandwich de atun.-Nachos de carne.-Sandwich de huevo.-Macarrones",
    credit: "Acocinar1",
  }, // más cercano: Sándwich de atún británico receta
  "sandwich-huevo-gb": {
    id: "5VKqXUi3cb4",
    title: "The Most British Sandwich: Egg + Mayo | Easy and Elegant Recipe 🥚🍞",
    credit: "MI JARDIN TU COCINA",
  }, // más cercano: Sándwich de huevo británico receta
  "sandwich-pollo-gb": {
    id: "jiUoaBHcJ_A",
    title: "Coronation Chicken Sandwich",
    credit: "Somebody Feed Seb",
  }, // más cercano: Sándwich de pollo británico receta
  "shepherds-pie": {
    id: "lElYYrovajg",
    title: "Receta Easy Shepherd's Pie",
    credit: "Natashas Kitchen",
  },
  "sopa-lentejas-gb": {
    id: "vJ4Sx9js4Z4",
    title: "¿El secreto para una sopa de lentejas perfecta? (¡No es lo que piensas!)",
    credit: "Easy British Cooking",
  }, // más cercano: Sopa de lentejas británica receta
  "sopa-puerros-gb": {
    id: "3FyXeHLVOV4",
    title: "\"Caldo De Puerros Puerros Navideño! 🎄🍵 Receta Fácil y Deliciosa para las Fiestas\"",
    credit: "COCINA EUROPEA",
  }, // más cercano: Sopa de puerros británica receta
  "sopa-tomate-gb": {
    id: "BQn06MxDXbU",
    title: "SOPA DE TOMATE CASERA | hacer una buena sopa casera, es más fácil de lo que parece",
    credit: "¡Que Viva La Cocina!",
  }, // más cercano: Sopa de tomate británica receta
  "steak-pie": {
    id: "XSrHlwc_IgA",
    title: "Delicious Scottish Steak pies | Easy Meat Pie Recipe :)",
    credit: "What's For Tea?",
  },
  "steak-pie-pollo": {
    id: "NwOwh4J8e3E",
    title: "The Best HOMEMADE Chicken Steak Pie Recipe | Chicken Pot Pie | How To Make Chicken Pot Pie",
    credit: "FahmidaFoodCourt",
  },
  "sunday-roast-cerdo": {
    id: "ndhxavR5bUw",
    title: "ROAST PORK RECIPE | 5 MINUTE RECIPES | EASY SUNDAY ROAST RECIPE | PORK ROAST IN COOKER | NO OVEN",
    credit: "The Slow Fire Chef",
  },
  "sunday-roast-pollo": {
    id: "RR6tyzUEP-U",
    title: "Quick Sunday Roast Chicken Dinner Cooked In 45 mins | Jamie Oliver",
    credit: "Jamie Oliver",
  },
  "sunday-roast-res": {
    id: "NUn2yAyKUhg",
    title: "How to make an ENGLISH SUNDAY ROAST BEEF DINNER - From scratch with all the trimmings....",
    credit: "Christopher Shaun",
  },
  "tikka-masala": {
    id: "h47Ae7d7imM",
    title: "How to Make Chicken Tikka Masala / The Best Chicken Recipe / CHICKEN TIKKA MASALA RECIPE",
    credit: "Monica Ruiz",
  },
  "tikka-masala-arroz": {
    id: "fmKDmAqr1Fo",
    title: "Pollo Tikka Masala con arroz basmati | receta india sin lactosa (brutal)",
    credit: "Orielo’s Kitchen. Recetas sin lactosa",
  },
  "toad-hole": {
    id: "k0HqhWezM3k",
    title: "Toad In The Hole | Jamie Oliver",
    credit: "Jamie Oliver",
  },
  "welsh-rarebit": {
    id: "gctA_YhJWtE",
    title: "Welsh Rarebit: Cheap, Quick, Simple, Delicious",
    credit: "John Kirkwood",
  },
  // Indios (84: 71 exactos, 13 más cercanos).
  "aloo-gobi": {
    id: "aGx_1g2ksdA",
    title: "Aloo Gobi Masala Like Never Before | Rustic & Flavorful! Dhaba Style Aloo Gobi Masala Curry",
    credit: "Hebbars Kitchen",
  },
  "aloo-matar": {
    id: "gdhlkJWkOmo",
    title: "aloo matar recipe | aloo mutter recipe | how to make alu matar in cooker",
    credit: "Hebbars Kitchen",
  },
  "arroz-pilaf": {
    id: "SVCS3MfTD7A",
    title: "Cómo hacer arroz pilaf",
    credit: "Recetas de rechupete",
  },
  "baingan-bharta": {
    id: "ONbdjl-CV5U",
    title: "Baingan Bharta | Indian Roast Aubergine with Spices & Yogurt",
    credit: "Curating The Table",
  },
  "bhindi": {
    id: "qHDLUKHmOc4",
    title: "Dhaba style Bhindi masala recipe | Masala Bhindi | Bhindi ki sabzi | Foodworks |Bhindi masala recipe",
    credit: "Foodworks",
  },
  "biryani-cordero": {
    id: "zrOlZIexZ8c",
    title: "🍛 Cómo Hacer un Biryani Masala de Cordero 🐑 | Receta India con Mucho Sabor y Especias ✨",
    credit: "MI JARDIN TU COCINA",
  },
  "biryani-pollo": {
    id: "79zU8RnQiyE",
    title: "Chicken Biryani: Traditional Indian Recipe",
    credit: "Las Recetas de MJ",
  },
  "biryani-res": {
    id: "jF_UjqsCOf0",
    title: "Beef Biryani Recipe By Food Fusion",
    credit: "Food Fusion",
  },
  "biryani-verduras": {
    id: "azNWvcg5GMA",
    title: "Biryani de Verduras: Sabor y Tradición",
    credit: "sanar con sabor",
  },
  "chana-masala": {
    id: "W9jQkOyjmAs",
    title: "Chana Masala- Easy Chickpea Curry Recipe",
    credit: "Full Kitchen",
  },
  "chicken-65": {
    id: "GZQ4RgmLCRI",
    title: "ചിക്കൻ 65 | Chicken 65 Recipe in Malayalam | Easy Recipe",
    credit: "Shaan Geo",
  },
  "dal": {
    id: "e6GTkptEiSY",
    title: "The Most Famous Indian Lentil Curry in the World (Dal Makhani)",
    credit: "Diegodoal",
  },
  "dal-pollo": {
    id: "JkpqWiJs__c",
    title: "LENTEJAS CON POLLO | Como preparar lentejas | Como hacer lentejas /recetas para toda ocasión",
    credit: "Recetas para toda ocasion",
  },
  "dhansak": {
    id: "XaD04wdVZx0",
    title: "How to cook Chicken Dhansak (restaurant style),  quick simple and delicious",
    credit: "Urban Curry Guy",
  },
  "dosa-papa": {
    id: "mDqkxZ3UVzc",
    title: "Masala Dosa | Receta de Masa para Dosa | Curry de Papa | Recetas para el Desayuno",
    credit: "HomeCookingShow",
  },
  "dosa-pollo": {
    id: "9Aq2zdlnNtg",
    title: "Chicken Masala Dosa Recipe by Food Fusion",
    credit: "Food Fusion",
  },
  "egg-curry": {
    id: "ilbr5FQoqWw",
    title: "മുട്ടക്കറി | Egg Curry Recipe | Kerala Style Mutta Curry Recipe | Malayalam",
    credit: "Shaan Geo",
  },
  "ensalada-kachumber": {
    id: "G2mrVm0e3SY",
    title: "Indian Salad (Kachumber)",
    credit: "Little Sunny Kitchen",
  },
  "fish-curry-in": {
    id: "hwC5EKKri0M",
    title: "Meen Kulambu Recipe in Tamil | மீன் குழம்பு | Fish Curry in Tamil",
    credit: "Madras Samayal",
  },
  "fish-moilee": {
    id: "6I7dAoEcoOw",
    title: "Kerala Style Meen Curry - How To Make Fish Moilee At Home - Seafood Series - Varun Inamdar",
    credit: "Get Curried",
  },
  "idli": {
    id: "_QLLo1b5Zcw",
    title: "Idli Sambar Recipe | Hotel Sambar Secret Recipe | Hotel Style Idli Sambar | Chef Sanjyot Keer",
    credit: "Your Food Lab",
  },
  "in-curry-butter-camaron": {
    id: "Lwl2Mb7PLwI",
    title: "Easy Butter Shrimp Curry - Ready in 20 minutes! | Supergolden Bakes",
    credit: "Lucy Parissi",
  },
  "in-curry-butter-cordero": {
    id: "5t8mmAQkXWc",
    title: "Curry de cordero fácil | Curry casero al estilo indio | Ideal para principiantes",
    credit: "SharMissCooking",
  }, // más cercano: Curry butter de cordero receta
  "in-curry-butter-garbanzos": {
    id: "PNkHCM1SD3M",
    title: "MASALA DE GARBANZOS AL ESTILO \"BUTTER CHICKEN\" | Curry de garbanzos vegano en 30 minutos",
    credit: "SharMissCooking",
  },
  "in-curry-butter-res": {
    id: "fmyi88r_U3g",
    title: "Filete de ternera con mantequilla de curry verde",
    credit: "everydaygourmettv",
  },
  "in-curry-butter-tofu": {
    id: "MhzQGkiRMaI",
    title: "Peanut Butter Tofu Curry (Quick, Easy, Vegan)",
    credit: "BOSH!",
  },
  "in-curry-huevo": {
    id: "36K3psBIoW4",
    title: "Platillo Hindú Huevos al Curry Masala | Receta Fácil #comidadelaIndia #comidatipica",
    credit: "India y más",
  },
  "in-curry-korma-camaron": {
    id: "GcxLVzTkyoA",
    title: "KORMA | El mejor curry de camarones de todos los tiempos | John Quilter",
    credit: "",
  },
  "in-curry-korma-cordero": {
    id: "_AE9qowQEAI",
    title: "Lamb Korma Curry",
    credit: "RecipeTin Eats",
  }, // más cercano: Curry korma de cordero receta
  "in-curry-korma-garbanzos": {
    id: "felWVdicm04",
    title: "Chana Korma Masala | The Best Chana Recipe You'll Ever Try | Easy & Flavorful Chickpea Curry By HKK",
    credit: "Huma Ka Kitchen",
  }, // más cercano: curry korma garbanzo indio receta
  "in-curry-korma-pollo": {
    id: "qaoKiH_2Fzo",
    title: "Como hacer pechuga de pollo al curry ❗️ Una COMIDA rápida en tan solo 30 minutos!",
    credit: "¡Que Viva La Cocina!",
  }, // más cercano: curry receta
  "in-curry-korma-res": {
    id: "ZNoTXcWoo1w",
    title: "CURRY DE CARNE DELICIOSO. GUISO PARA COMER CON ARROZ BLANCO",
    credit: "Recetas de Esbieta",
  }, // más cercano: curry receta
  "in-curry-korma-tofu": {
    id: "Tm0luM-eFDk",
    title: "Tofu al Curry Korma y a CociNat!",
    credit: "SalyNata",
  },
  "in-curry-madras-camaron": {
    id: "n-abYyJShwc",
    title: "¡El MEJOR curry de gambas Madras que jamás prepararás! 🔥 ¡Súper fácil, súper delicioso!",
    credit: "Steven Heap Recipes",
  },
  "in-curry-madras-cordero": {
    id: "SOP-R6XoyTs",
    title: "Lamb Madras Curry",
    credit: "Krumpli - Eating in should be special too!",
  }, // más cercano: Curry madras de cordero receta
  "in-curry-madras-garbanzos": {
    id: "yxOsAqar2q8",
    title: "Curry Madrás de garbanzos",
    credit: "Colmado Singular",
  },
  "in-curry-madras-pollo": {
    id: "W_AAKyVGwMs",
    title: "Pollo Madrás | Curry picante casero",
    credit: "Kitchen Sanctuary",
  },
  "in-curry-madras-res": {
    id: "bypxyVB1B78",
    title: "Carne Madrás #carne #recetadecarne #curry",
    credit: "PEARL’S  KITCHEN",
  },
  "in-curry-madras-tofu": {
    id: "ZPQ_U6-pOpA",
    title: "TOFU CURRY MADRAS| BUDGET BOX|SMALL KITCHEN RECIPE | WITH FREE MUSIC DOWNLOAD#enjoycooking",
    credit: "Thunderella",
  },
  "in-curry-tikka-masala-camaron": {
    id: "WwFirgV9c7k",
    title: "Receta de camarones tikka masala: Video de curry indio",
    credit: "Eat East Indian",
  },
  "in-curry-tikka-masala-cordero": {
    id: "XrmXrWxWepk",
    title: "Las CLAVES de Karlos ARGUIÑANO para triunfar con el CORDERO",
    credit: "Hogarmania",
  }, // más cercano: cordero receta
  "in-curry-tikka-masala-garbanzos": {
    id: "E93Pl_2G8d4",
    title: "💚 GARBANZOS (CHANA) GARAM MASALA - CURRY de GARBANZOS con LECHE DE COCO - COMIDA INDIA VEGANA",
    credit: "Belén Ru y sus Tiramisús",
  }, // más cercano: Curry tikka masala de garbanzos
  "in-curry-tikka-masala-pollo": {
    id: "zHNN65co1gw",
    title: "🇮🇳Chicken Tikka Masala Curry with Coconut Milk - Original Recipe | Garam Masala | Garlic Paste",
    credit: "Ñam Ñam Cooking",
  },
  "in-curry-tikka-masala-res": {
    id: "ntTMElALAXA",
    title: "Easy beef masala- best Indian curry recipe",
    credit: "Taste of Asian Food",
  }, // más cercano: Curry tikka masala de res
  "in-curry-tikka-masala-tofu": {
    id: "9swend7F__U",
    title: "TOFU TIKKA MASALA | VEGAN INDIAN RESTAURANT STYLE CURRY - Vegan Richa Recipes",
    credit: "",
  },
  "in-curry-vindaloo-camaron": {
    id: "zVAmIIQ90CU",
    title: "Goan Prawn Vindaloo | Goan Vindaloo Masala Recipe| Simple Red Prawn Curry |Goan Recipes- By Natasha",
    credit: "CLICK ON GOA",
  }, // más cercano: Curry vindaloo de camarón receta
  "in-curry-vindaloo-cordero": {
    id: "yY4ToqDokWI",
    title: "\"Receta de Cordero al Curry Indio\" \"Recetas de Cordero\" \"Recetas de Carne Procedentes de la India\"",
    credit: "MaharajaXpress Menu",
  }, // más cercano: Curry vindaloo de cordero receta
  "in-curry-vindaloo-garbanzos": {
    id: "0jYzMShZ1C0",
    title: "Vindaloo Chick Pea Curry ~ Episode 1",
    credit: "PescatarianDaily",
  }, // más cercano: Curry vindaloo de garbanzos
  "in-curry-vindaloo-pollo": {
    id: "E9c1Ic_2RGY",
    title: "Chicken Vindaloo- Easter Special || Chicken Vindaloo || Spicy Tangy Goan Chicken Curry || Ep:331",
    credit: "Veena's Curryworld",
  },
  "in-curry-vindaloo-res": {
    id: "5KbDca0EuWM",
    title: "Beef vindaloo(Goan beef curry)",
    credit: "Island smile",
  },
  "in-curry-vindaloo-tofu": {
    id: "p78FBWPhF_4",
    title: "TOFU VINDALOO  | RESTAURANT STYLE INDIAN CURRY - Vegan Richa Recipes",
    credit: "Vegan Richa",
  },
  "in-pollo-mantequilla": {
    id: "2xF5LDk3iGk",
    title: "Pollo a la mantequilla",
    credit: "De mi cocina a tú mesa",
  },
  "in-samosa-verduras": {
    id: "W_cjryspaOM",
    title: "Como hacer samosas de verduras en casa | Samosas vegetales con masa casera",
    credit: "Spice and Colour",
  },
  "jalfrezi-pollo": {
    id: "d14A_LFMNB0",
    title: "CHICKEN JALFREZI | RESTAURANT STYLE CHICKEN JALFREZI RECIPE | JALFREZI CHICKEN",
    credit: "",
  },
  "kebab-indio": {
    id: "HsSZmZZNcjQ",
    title: "Pruebo el Kebab INDIO por PRIMERA VEZ",
    credit: "SoyMonxu",
  },
  "keema": {
    id: "3rs98tobVEM",
    title: "How To Make Keema Curry Recipe • Lamb Keema Recipe • Keema Masala • Mince Curry Recipe • Minced Meat",
    credit: "Cook with Nabeela",
  },
  "kofta": {
    id: "3zFbj8kRKvU",
    title: "KOFTA EN SALSA TAHINI",
    credit: "",
  },
  "malai-kofta": {
    id: "Tn1UeCKOACU",
    title: "Malai Kofta Recipe | Restaurant Style with Tips | Hotel-like Malai Kofta | Chef Sanjyot Keer",
    credit: "Your Food Lab",
  },
  "mulligatawny": {
    id: "rEMBA-m2EJk",
    title: "Cómo preparar sopa de pollo Mulligatawny - Receta",
    credit: "Kuma's Kitchen - Fusion recipes by Kevin Riley",
  },
  "naan-pollo": {
    id: "wrK6SwvZOSM",
    title: "Auténtica Receta de Butter Chicken con Pan Naan Casero | Guía Completa Paso a Paso",
    credit: "Olyverse  xLab",
  },
  "naan-queso": {
    id: "Kxo0vdJHCRM",
    title: "Naan de queso | Cómo preparar el auténtico Cheese Naan",
    credit: "Spice and Colour",
  },
  "navratan-korma": {
    id: "eXci8B6Oh7A",
    title: "Restaurant Style Mix Vegetable Korma | Navratan Korma | Navratan Korma Recipe | Chef Kunal Kapur ...",
    credit: "Kunal Kapur",
  },
  "palak-paneer": {
    id: "_jptgiDK2zs",
    title: "Palak Paneer Indian Recipe",
    credit: "Especiate conmigo",
  },
  "paneer-tikka": {
    id: "c-oVDb-O2Q8",
    title: "घर पर बिना तंदूर के पनीर टिक्का | Paneer Tikka recipe | Paneer Tikka No Tandoor | Chef Ranveer",
    credit: "Chef Ranveer Brar",
  },
  "pasanda-pollo": {
    id: "1IeUPmmnA4Q",
    title: "Pollo Pasanda al estilo BIR | Guía paso a paso para cocinar al estilo BIR",
    credit: "The Bengali Cook",
  },
  "pav-bhaji": {
    id: "qMAYG-soxhw",
    title: "pav bhaji recipe | easy mumbai street style pav bhaji | पाव भाजी रेसिपी",
    credit: "Hebbars Kitchen",
  },
  "poha": {
    id: "pNzxeWcbVtU",
    title: "How to make Poha 2 ways - Mumbai Style Kanda Poha & Batata Aloo Poha | Healthy Breakfast recipes",
    credit: "Hebbars Kitchen",
  },
  "prawn-curry-in": {
    id: "btrC4miN66g",
    title: "ఈ రొయ్యల కర్రీ ఎప్పడు చేసుకున్నా అస్సలు బోర్ కొట్టదు😋 Prawns Curry In Telugu👌 Royyala Curry Recipe",
    credit: "Amma Chethi Vanta",
  },
  "rasam": {
    id: "HQ6oiyY2zVw",
    title: "നാടൻ രസം | Rasam Recipe - Kerala Style Malayalam Recipe",
    credit: "Shaan Geo",
  },
  "rogan-josh": {
    id: "g_hvkyYPAMQ",
    title: "ROGAN JOSH | LAMB ROGAN JOSH | MUTTON ROGAN JOSH | ROGAN JOSH KASHMIRI STYLE",
    credit: "Spice Eats",
  },
  "saag-pollo": {
    id: "xoeCewJvWbU",
    title: "Cómo preparar auténtico pollo saag pakistaní | Curry de espinacas frescas | Tutorial paso a paso",
    credit: "Latifs Inspired",
  },
  "sambar": {
    id: "fOANrGiSRKg",
    title: "Traditional Sambar | South Indian Lentil Stew | Flavorful Onam Recipe",
    credit: "Patel Brothers",
  },
  "samosa-papa": {
    id: "q2rY3MjH8-c",
    title: "Potato Samosa | Aloo Samosa Indian Recipe in Spanish",
    credit: "Mix Achar Comida Pakistan india y mas",
  },
  "samosa-pollo": {
    id: "potg5F6mpo8",
    title: "Samosas de Pollo al curry",
    credit: "Anna recetasfaciles",
  },
  "seekh-kebab": {
    id: "T0Of_UI5sXQ",
    title: "La MEJOR receta de Seekh Kebab de carne que jamás probarás",
    credit: "With Wendy and Shannon",
  },
  "sopa-lentejas-in": {
    id: "3tmJnySrnxI",
    title: "Sopa Árabe de Lentejas Verdes (Shorbat Adas) | Muy Fácil",
    credit: "Maher Nowfal",
  }, // más cercano: Sopa de lentejas india receta
  "tandoori-camaron": {
    id: "JFEtjbqmqJE",
    title: "Receta rápida: Camarones Tandoori",
    credit: "World Recipes - Espanol",
  },
  "tandoori-pollo": {
    id: "nUOlskT78ho",
    title: "Tandoori Chicken with Naan Bread: Traditional Indian Recipe",
    credit: "Las Recetas de MJ",
  },
  "tandoori-tofu": {
    id: "9Wy_FyHiQtU",
    title: "Pan Fried Tandoori Tofu Recipe | How to Make Pan Fried Tandoori Tofu Recipe | Chef Bhumika",
    credit: "Rajshri Food",
  },
  "thali": {
    id: "3aZlg8_X7MI",
    title: "Thali, a festival of Indian cuisine recipes",
    credit: "Spice and Colour",
  },
  "tikka-pollo-in": {
    id: "h47Ae7d7imM",
    title: "How to Make Chicken Tikka Masala / The Best Chicken Recipe / CHICKEN TIKKA MASALA RECIPE",
    credit: "Monica Ruiz",
  },
  "upma": {
    id: "7QKOPdBg5co",
    title: "ഉപ്പുമാവ് | Uppumavu | Kerala style Rava Upma | Easy breakfast recipe",
    credit: "Shaan Geo",
  },
  "uttapam": {
    id: "qWfHwRz2n_w",
    title: "Instant 10 Minutes - Rava Uttapam Recipe | Instant Suji Uttapam | Morning Healthy Breakfast",
    credit: "Hebbars Kitchen",
  },
  "vada-pav": {
    id: "FAwimTtNYZg",
    title: "Vada Pav Recipe | How To Make Vada Pav At Home | Batata Vada | Indian Culinary League - Varun",
    credit: "Get Curried",
  },
  // Italianos (108: 94 exactos, 14 más cercanos).
  "arancini": {
    id: "0wEZ5m7iHII",
    title: "🇮🇹 Descubre cómo preparar los ARANCINI Sicilianos. ¡Receta de familia!",
    credit: "Papá Felice - Sabor de Italia",
  },
  "branzino": {
    id: "2YInVx1bGGU",
    title: "¡Branzino entero asado en 20 minutos!",
    credit: "The Mediterranean Dish",
  },
  "bruschetta-champinones": {
    id: "mHyBz7ZLtWo",
    title: "Bruschettas de champiñones en salsa de albahaca",
    credit: "Girasol",
  },
  "bruschetta-tomate": {
    id: "6rC_I879dOY",
    title: "COMO HACER BRUSCHETTAS DE TOMATE | RECETA FACIL",
    credit: "Cecilia Tupac",
  },
  "caponata": {
    id: "3ZEJ0vs3_CY",
    title: "Sicilian Eggplant Caponata",
    credit: "El Pastificio de Nicola",
  },
  "carpaccio-res": {
    id: "X4FIByI0sxo",
    title: "Beef Carpaccio | byOtoya",
    credit: "ByOtoya",
  },
  "ensalada-caprese": {
    id: "UT5wUC-D47I",
    title: "Italian Caprese Salad - Salad Recipes ✅",
    credit: "Recetas de Cocina",
  },
  "ensalada-cesar-it": {
    id: "ef-gPM9UcRo",
    title: "ENSALADA CÉSAR, ¡Todos me piden la receta!",
    credit: "Anna recetasfaciles",
  },
  "focaccia-pollo": {
    id: "S6TV5MqIhFo",
    title: "Sandwich de Pollo en Pan de Focaccia",
    credit: "Manfrey Cooperativa de Tamberos Ltda.",
  },
  "frittata": {
    id: "Gig1ZrgBAAc",
    title: "Como hacer FRITTATA MEDITERRÁNEA, cremosa tortilla de verduras al horno😋MEDITERRANEAN FRITTATA",
    credit: "recetas anita",
  },
  "gnocchi-pesto": {
    id: "pEOFUUq5hhs",
    title: "Potato Gnocchi (with pesto)",
    credit: "Sabores para Todos",
  },
  "gnocchi-pomodoro": {
    id: "kRLH5bhfhQo",
    title: "Gnocchi with Tomato Sauce   Al Pomodoro",
    credit: "The Dinner Bite",
  },
  "insalata-mare": {
    id: "eaVpqkBhdu4",
    title: "Come condire l'insalata di mare pronta - Ricette che Passione",
    credit: "Ricette che Passione di Ornella Scofano (Maria)",
  },
  "involtini-melanzane": {
    id: "8VJEy0vapmQ",
    title: "INVOLTINI di MELANZANE: SEMPLICI e SUPER SFIZIOSI!😋🍆🍅🧀",
    credit: "GialloZafferano",
  },
  "involtini-pollo": {
    id: "fwx-kxRTy-8",
    title: "Involtini di pollo veloci in padella",
    credit: "Benessere e Gusto Blog Annalisa Chianese",
  },
  "lasana-bolonesa": {
    id: "xIQXLTFup6M",
    title: "La verdadera lasaña es boloñesa",
    credit: "Mile Zero Kitchen",
  },
  "lasana-espinaca": {
    id: "6VrDcqrtIuA",
    title: "(Paso a paso) lasaña con espinacas y tres quesos.  (Step by step)lasagna with spinach, three cheeses",
    credit: "CANAL DEL SABOR",
  },
  "lasana-pollo": {
    id: "Y0dIRoxamC8",
    title: "Lasaña de Pollo: La Receta Más Fácil y Deliciosa",
    credit: "Cocina Para Todos",
  },
  "lasana-verduras": {
    id: "xdyitpZRCjc",
    title: "Lasaña de Verduras · Receta Fácil y Rápida",
    credit: "Angechefs",
  },
  "linguine-alfredo": {
    id: "SGWx9hN-bYM",
    title: "TALLARINES A LO ALFREDO FÁCIL Y RÁPIDO | GIACOMO BOCCHIO",
    credit: "Giacomo Bocchio",
  }, // más cercano: pasta con alfredo receta
  "melanzane": {
    id: "QNxUqC0f1Tk",
    title: "Eggplant Parmigiana (Parmigiana di Melanzane)",
    credit: "",
  }, // más cercano: Melanzane alla parmigiana
  "minestrone": {
    id: "SjDSh7jKkrE",
    title: "Cómo hacer SOPA MINESTRONE italiana (receta casera) 🍲",
    credit: "El cuaderno de mis recetas",
  },
  "orecchiette": {
    id: "EssgWYBhGHg",
    title: "Gennaro's Broccoli Orecchiette",
    credit: "Jamie Oliver",
  },
  "ossobuco": {
    id: "MmSG6o9mhkk",
    title: "🇮🇹Receta Osobuco. Ossobuco Toscano.¡Tan delicioso que no dejarás nada!",
    credit: "",
  },
  "panini-jamon-queso": {
    id: "oDwmWXkpKQo",
    title: "Panini de jamon y queso facil y rapido",
    credit: "Programas de Nutricion",
  },
  "panini-pollo": {
    id: "8ne4jA5A3Rc",
    title: "Panini de Pollo a la Parrilla | La Capital",
    credit: "La Capital",
  },
  "panzanella": {
    id: "qyTGqdsBDT8",
    title: "Tuscan Panzanella | The most famous salads in the world",
    credit: "Las Recetas de MJ",
  },
  "parmigiana-pollo": {
    id: "oUK6GRI-6uk",
    title: "Chicken Parmigiana Recipe",
    credit: "OrsaraRecipes",
  }, // más cercano: Parmigiana di pollo
  "pasta-fagioli": {
    id: "Jm1AGk6dhLs",
    title: "How to Make Pasta e Fagioli (Pasta and Beans) | Get Cookin’ | Allrecipes.com",
    credit: "Allrecipes",
  },
  "pasta-fettuccine-a-la-arrabiata": {
    id: "TFMQicdri90",
    title: "Pasta Arrabiata Recipe",
    credit: "The Cooking Foodie",
  }, // más cercano: Fettuccine a la arrabiata receta
  "pasta-fettuccine-a-la-bolonesa": {
    id: "m7B6miBd98A",
    title: "🇵🇪FETTUCCINE A LA BOLOÑESA pasta roja en salsa de carne / chef Rodrigo",
    credit: "La vida de Eva",
  },
  "pasta-fettuccine-a-la-carbonara": {
    id: "OIs9tgALGNU",
    title: "Espaguetis a la carbonara: Receta de pasta fácil y cremosa en 15 minutos",
    credit: "¡Que Viva La Cocina!",
  }, // más cercano: Fettuccine a la carbonara receta
  "pasta-fettuccine-a-la-puttanesca": {
    id: "QzSEhOfX0Xg",
    title: "FETTUCCINE a la PUTTANESCA - Batido de manzana, kiwi y plátano // con Arguiñano",
    credit: "Cocina Abierta",
  },
  "pasta-fettuccine-aglio-e-olio": {
    id: "8ZDzLVeTiUI",
    title: "Garlic & Olive Oil Pasta | Fettuccine Aglio e Olio | One Pot Pasta Recipe | Quick and Easy Dinner",
    credit: "Swadisht",
  },
  "pasta-fettuccine-ai-funghi": {
    id: "gFqLDFI08vc",
    title: "Fettuccine con Funghi Champignon e Panna",
    credit: "Ricette di Casa Mia",
  }, // más cercano: Fettuccine ai funghi receta
  "pasta-fettuccine-al-pesto": {
    id: "KKwXzhOE1GQ",
    title: "Fettuccine with creamy pesto | Nava Ale",
    credit: "Alejandra de Nava",
  },
  "pasta-fettuccine-al-pomodoro": {
    id: "vMsf70Se8Gs",
    title: "Cómo hacer pasta pomodoro | El chef casero",
    credit: "The Stay At Home Chef",
  }, // más cercano: Fettuccine al pomodoro receta
  "pasta-fettuccine-alfredo": {
    id: "hcsFY8JhqRk",
    title: "Easy Fettuccine Alfredo You'll Make Again and Again | Allrecipes",
    credit: "Allrecipes",
  },
  "pasta-fettuccine-marinara": {
    id: "KI8iJvO3Jtk",
    title: "Marinara Sauce... Italian recipe for pasta",
    credit: "Mi Cocina Rápida - Karen",
  }, // más cercano: Fettuccine marinara receta
  "pasta-fettuccine-primavera": {
    id: "rCiz5r_xCgU",
    title: "Fettuccine PRIMAVERA 🥦 A very healthy, quick, EASY, and budget-friendly pasta recipe",
    credit: "DAP",
  },
  "pasta-fettuccine-quattro-formaggi": {
    id: "_WuCzs8xMU8",
    title: "Paccheri ai 4 formaggi con burro e cipolla",
    credit: "Gambero Rosso",
  }, // más cercano: pasta con quattro formaggi receta
  "pasta-pasta-al-pesto-con-camaron": {
    id: "5Fo2fez1PC4",
    title: "Creamy Pesto Pasta with Shrimp | Pesto Pasta Recipe",
    credit: "Kusinamics",
  },
  "pasta-pasta-al-pesto-con-pollo": {
    id: "t6tTTgvxMW8",
    title: "Creamy Chicken Pesto Pasta",
    credit: "Little Sunny Kitchen",
  },
  "pasta-pasta-alfredo-con-camaron": {
    id: "YGRTJJoABh0",
    title: "SHRIMP ALFREDO PASTA, FETTUCCINE ALFREDO, DELICIOUS RECIPE",
    credit: "Chef Rogelio Lara",
  },
  "pasta-pasta-alfredo-con-pollo": {
    id: "OhvWsFuYYio",
    title: "¡Pasta Alfredo con Pollo en 10 minutos! Receta Fácil y Deliciosa",
    credit: "Food and Glory | Recetas fáciles",
  },
  "pasta-pasta-primavera-con-camaron": {
    id: "kPYZ00-51Zw",
    title: "Shrimp Primavera Pasta Recipe",
    credit: "Cocinemosjuntos.com",
  },
  "pasta-pasta-primavera-con-pollo": {
    id: "qhp1Gjx2oYY",
    title: "Restaurant-Quality Chicken Pasta Primavera at Home!",
    credit: "Matthew Augusta",
  },
  "pasta-penne-a-la-arrabiata": {
    id: "ZNLdr9EK0ms",
    title: "The Barefoot Contessa's Penne Arrabiata | Barefoot Contessa: Cook Like a Pro | Food Network",
    credit: "Food Network",
  },
  "pasta-penne-a-la-bolonesa": {
    id: "EHZ5XMl8bM4",
    title: "Espaguetis a la boloñesa, la receta original, muy facil y rica.",
    credit: "La cocina de Masito",
  }, // más cercano: Penne a la boloñesa receta
  "pasta-penne-a-la-carbonara": {
    id: "NY_ujat2zQU",
    title: "Creamy Penne Carbonara Recipe",
    credit: "Pinoy Recipe at iba pa.",
  },
  "pasta-penne-a-la-puttanesca": {
    id: "3Cpm5y4e0XE",
    title: "Easy Penne Puttanesca",
    credit: "Skinny Spatula",
  },
  "pasta-penne-aglio-e-olio": {
    id: "zyAHMKRekmw",
    title: "Penne pasta recipe - Aglio e olio pasta",
    credit: "Yum Curry",
  },
  "pasta-penne-ai-funghi": {
    id: "HJoAhTlCFnE",
    title: "Funghi Chiodini ricetta-Come cucinarli 😋 #funghi#ricette",
    credit: "Anna Dee Yummyfood",
  }, // más cercano: funghi receta
  "pasta-penne-al-pesto": {
    id: "8aue0X0viNA",
    title: "Penne in Basil Pesto Sauce (Penne al Pesto Genovese)",
    credit: "Recipe For Life",
  },
  "pasta-penne-al-pomodoro": {
    id: "1i3gbBWmcho",
    title: "Easy Penne Pomodoro",
    credit: "Skinny Spatula",
  },
  "pasta-penne-alfredo": {
    id: "VWRU1VzhzcU",
    title: "Creamy Penne Alfredo Pasta in Under 20 Minutes",
    credit: "MOMables - Laura Fuentes",
  },
  "pasta-penne-marinara": {
    id: "zu2wM4EFvfE",
    title: "Penne Marinara | This will be your family favourite pasta dish!",
    credit: "Kitchen Dayz",
  },
  "pasta-penne-primavera": {
    id: "K-8WJgBxF6E",
    title: "Pasta Penne Primavera",
    credit: "Así de Fácil",
  },
  "pasta-penne-quattro-formaggi": {
    id: "GaT8EQmserw",
    title: "quattro formaggi penne pasta ( restaurant recipe)👌",
    credit: "Heerlijk eten",
  },
  "pasta-rigatoni-a-la-arrabiata": {
    id: "TFMQicdri90",
    title: "Pasta Arrabiata Recipe",
    credit: "The Cooking Foodie",
  }, // más cercano: Rigatoni a la arrabiata receta
  "pasta-rigatoni-a-la-bolonesa": {
    id: "J22hLsVIrJ0",
    title: "RIGATONI A LA BOLOÑESA FÁCIL Chef Rafael Costa Rica",
    credit: "Chef Rafael",
  },
  "pasta-rigatoni-a-la-carbonara": {
    id: "X3DudkVda8A",
    title: "Better Than Spaghetti? Rigatoni Carbonara in 10 Minutes",
    credit: "Denis Prokopyev",
  },
  "pasta-rigatoni-a-la-puttanesca": {
    id: "Fkkb-HaFCSE",
    title: "RIGATONI ALLA PUTTANESCA",
    credit: "Leonardo Abreu",
  },
  "pasta-rigatoni-aglio-e-olio": {
    id: "mdo3isFOxis",
    title: "Rigatoni Aglio e Olio with Dates",
    credit: "Sheldon Davy",
  },
  "pasta-rigatoni-ai-funghi": {
    id: "EBX09fbjQak",
    title: "RIGATONI AI FUNGHI",
    credit: "Dolcissimo Channel",
  },
  "pasta-rigatoni-al-pesto": {
    id: "j7RpI8pKMAg",
    title: "Rigatoni with Pesto | Byron Talbott",
    credit: "ByronTalbott",
  },
  "pasta-rigatoni-al-pomodoro": {
    id: "x36J7kM6n4M",
    title: "Tony Bennett’s Favorite Pasta 🍝 | Rigatoni al Filetto di Pomodoro",
    credit: "Buzz Cooks",
  },
  "pasta-rigatoni-alfredo": {
    id: "86BXvy1UGQ8",
    title: "THE BEST RIGATONI EVER! | EASY CHICKEN RIGATONI ALFREDO RECIPE",
    credit: "Coop Can Cook",
  },
  "pasta-rigatoni-marinara": {
    id: "DwdTiFah3z8",
    title: "Creamy Rigatoni in Rich HEAVY Marinara Sauce 🍝 | Easy, Delicious Dinner Recipe!",
    credit: "Lee",
  },
  "pasta-rigatoni-primavera": {
    id: "ZBd_R7qZsGQ",
    title: "Rigatoni Primavera con panceta | Food Wishes",
    credit: "Food Wishes",
  },
  "pasta-rigatoni-quattro-formaggi": {
    id: "QYOoNLFG_hg",
    title: "E19 Rigatoni Quattro Formaggi - Chef Mario's Cooking Diaries",
    credit: "Mario Modo Mio (Mario Modo Mio)",
  },
  "pasta-spaghetti-a-la-arrabiata": {
    id: "WGGU2Is8psM",
    title: "Spaghetti Arrabiata",
    credit: "Vegan Cocotte",
  },
  "pasta-spaghetti-a-la-bolonesa": {
    id: "EHZ5XMl8bM4",
    title: "Espaguetis a la boloñesa, la receta original, muy facil y rica.",
    credit: "La cocina de Masito",
  }, // más cercano: Spaghetti a la boloñesa receta
  "pasta-spaghetti-a-la-puttanesca": {
    id: "Loa5YpIzsaQ",
    title: "Spaghetti alla puttanesca",
    credit: "Las Recetas de MJ",
  },
  "pasta-spaghetti-aglio-e-olio": {
    id: "fAzwoWGrek4",
    title: "Ina Garten's 5-Star Spaghetti Aglio e Olio | Barefoot Contessa | Food Network",
    credit: "Food Network",
  },
  "pasta-spaghetti-ai-funghi": {
    id: "_7RQiySBULw",
    title: "Incredibly delicious spaghetti in 15 minutes! The most delicious dinner you have ever had!",
    credit: "Einfach und herzhaft",
  }, // más cercano: funghi champinon spaghetti ai receta
  "pasta-spaghetti-al-pesto": {
    id: "vuN6VSqhB6E",
    title: "Spaghetti with Pesto | A Delicious, Quick and Easy Recipe",
    credit: "Cocina Para Todos",
  },
  "pasta-spaghetti-al-pomodoro": {
    id: "90a1mMEb0Es",
    title: "Pomodoro Pasta - Easy Spaghetti - My Quick Kitchen",
    credit: "Mi Cocina Rápida - Karen",
  },
  "pasta-spaghetti-alfredo": {
    id: "3KnVvyekczg",
    title: "Spaghetti Alfredo - Spaghetti Alfredo",
    credit: "Cocina al Natural",
  },
  "pasta-spaghetti-marinara": {
    id: "tCJgA3401G4",
    title: "Spaghetti with Marinara Sauce. Simple home cooking!",
    credit: "Laura in the Kitchen",
  },
  "pasta-spaghetti-primavera": {
    id: "kWDAQrx0sUY",
    title: "Chef Landi  - Spaghetti Primavera",
    credit: "PastaPlusbyLandi",
  },
  "pasta-spaghetti-quattro-formaggi": {
    id: "1O_Tnf7xLlA",
    title: "Spaghetti Quattro Formaggi (Four Cheese) | Easy Recipe",
    credit: "RecipeGenius",
  },
  "peperonata": {
    id: "1PSpu-Ltpnk",
    title: "Peperonata con pollo.",
    credit: "EL Sazon de la Salud.",
  },
  "piadina": {
    id: "eNp8GvQxOuw",
    title: "celiacos piadina con queso y jamón serrano",
    credit: "magnafood",
  },
  "pizza-camaron": {
    id: "HlU4Pu_xm0c",
    title: "Shrimp Pizza - RecetasdeLuzMa",
    credit: "Recetas de LuzMa",
  },
  "pizza-champinones": {
    id: "GfaCiKN1gRo",
    title: "Mushroom and pancetta pizza - Serradura tart // Eva and Karlos Arguiñano",
    credit: "Cocina Abierta",
  },
  "pizza-cuatro-quesos": {
    id: "QbgrF59Z15Y",
    title: "PIZZA CUATRO QUESOS 🍕 RECETA SIMPLE de los MAESTROS DE LA PIZZA  | El Gourmet",
    credit: "elGourmet",
  },
  "pizza-hawaiana": {
    id: "Fae0v-pUYeo",
    title: "\"Cómo Hacer la  Pizza Hawaiana en Casa 🍍🍕 | Receta Fácil y Deliciosa\"",
    credit: "Cocinando Con Moni",
  },
  "pizza-jamon": {
    id: "TMKr6Zib3xc",
    title: "Pizza casera de jamón y queso",
    credit: "Rosa cocinera y madre",
  },
  "pizza-pepperoni": {
    id: "I892jOtRaX8",
    title: "HOW TO MAKE PEPPERONI PIZZA 🍕**EASY AND IT TURNS OUT WONDERFUL* YUMMY!!!",
    credit: "",
  },
  "pizza-pollo": {
    id: "nJot5ZK-0q8",
    title: "🍕 Pizza sin harina con base de pechuga de pollo",
    credit: "Mariné Nutrición",
  },
  "pizza-tonno": {
    id: "AcuuiFEDaGc",
    title: "How to Make Homemade Tuna and Cheese Pizza | Easy Italian Recipes with Tips",
    credit: "La Cocina de Mirote y Blancana",
  },
  "pizza-vegetariana": {
    id: "_n-UC3awiRQ",
    title: "Pizza con base de coliflor: ¡Una receta extraordinaria de pizza vegetariana! | Gustoso. TV",
    credit: "Gustoso.TV",
  },
  "pollo-limone": {
    id: "yNit0-kHdsc",
    title: "POLLO AL LIMÓN 🍋 RÁPIDA Y ECONÓMICA con menos de $5.00 dólares",
    credit: "Fuego en La Cocina",
  },
  "pollo-parmesano": {
    id: "q5Upu9PL348",
    title: "Amazing chicken parmesan, you'll love this!",
    credit: "Aquella Receta",
  },
  "polpette": {
    id: "f3Axjbf-tNI",
    title: "POLPETTE al SUGO dello  ZIO RAPA senza Friggere",
    credit: "",
  },
  "ribollita": {
    id: "AECwee58p8M",
    title: "Perfect Ribollita Soup Recipe 🥄 | Gino D'Acampo",
    credit: "Gino D'Acampo",
  },
  "risotto-camaron": {
    id: "zoKH8NSH3lM",
    title: "Risotto with Shrimp Italian Recipe",
    credit: "Cocina Fina",
  },
  "risotto-champinones": {
    id: "LVFM0Sb-r0E",
    title: "Mushroom risotto, step-by-step recipe.",
    credit: "SABORES DE MI CASA",
  },
  "risotto-pollo": {
    id: "t0ftK_GVUDY",
    title: "Creamy Chicken Risotto 🍗🍚 Easy Chicken and Rice Recipe",
    credit: "Rico Rico Recetas",
  },
  "risotto-verduras": {
    id: "5w6muMCaxDk",
    title: "Cómo hacer risotto de verduras (receta fácil y muy sabrosa)",
    credit: "Recetas Tradicionales de Cocina",
  },
  "saltimbocca": {
    id: "2bI1pb5N57I",
    title: "Cómo hacer una deliciosa saltimbocca de pollo... de ambas maneras (saltimbocca alla romana)",
    credit: "NOT ANOTHER COOKING SHOW",
  },
  "sopa-tomate-it": {
    id: "Y0xc18KRRYc",
    title: "Sopa de Tomate Italiana fácil | 3 min",
    credit: "",
  },
  "spiedini-pollo": {
    id: "JAhd0E9_-Bk",
    title: "Spiedini de pollo - La comida callejera italiana",
    credit: "Vinny DelGiudice | Always From Scratch",
  },
  "tonno-griglia": {
    id: "v-MY4M5HqTc",
    title: "Tonno alla griglia",
    credit: "Grand Chef Evolution",
  },
  "trofie-pesto": {
    id: "iBEqNHPc0RQ",
    title: "Trofie with Pesto | Kitchen on the Cliff with Giovanna Bellia LaMarca",
    credit: "Kitchen on the Cliff with Giovanna",
  },
  "vitello-tonnato": {
    id: "NimoSpg2Vgc",
    title: "Vitello tonnato (vitel toné): Italian recipe",
    credit: "Las Recetas de MJ",
  },
  "zuppa-toscana": {
    id: "hx-jx28HAXY",
    title: "Dinner: Zuppa Toscana Soup (Olive Garden Copycat Recipe) - Natasha's Kitchen",
    credit: "Natashas Kitchen",
  },
  // Japoneses (93: 90 exactos, 3 más cercanos).
  "agedashi-tofu": {
    id: "6eV6clQ0vJ0",
    title: "Agedashi Tofu Recipe (Secret to Ultra-Crispy Japanese Fried Tofu)",
    credit: "Sudachi | Japanese Recipes | Yuto Omura",
  },
  "butadon": {
    id: "Q5LMMOc29YA",
    title: "¡Prepara Butadon perfecto en 10 minutos en casa! ¡Tazón de arroz con cerdo japonés fácil!",
    credit: "Japanese Cooking Ichie",
  },
  "chawanmushi": {
    id: "J2exg6GWLMU",
    title: "David Chang prepara este chawanmushi japonés digno de restaurante en MINUTOS en el microondas",
    credit: "Anyday",
  },
  "chicken-nanban": {
    id: "Qt6p-cm2Aew",
    title: "How to cook delicious chicken nanban. Fried chicken and tartar sauce.",
    credit: "Kyodokan ~Japanese culture to the world~",
  },
  "chirashi": {
    id: "x1NIrgYqc6w",
    title: "CHIRASHI SUSHI RECIPE - JAPANESE CUISINE",
    credit: "Cocina Japonesa con Yuta",
  },
  "curry-japones": {
    id: "oAbEv2A_N1A",
    title: "¡Receta sencilla de curry japonés que cualquiera puede hacer en casa!",
    credit: "SAORI Cocina Japonesa",
  },
  "don-camaron": {
    id: "QM9qc-Z6iv0",
    title: "Las Comis - Camarones Don Pepe",
    credit: "Las Comis oficiales",
  },
  "don-tofu": {
    id: "gYlumLLdiyo",
    title: "Don’t like tofu? This will change your mind | Vegan and Vegetarian Meal Ideas",
    credit: "Andrew Bernard | The Nard Dog Cooks",
  },
  "ebi-fry": {
    id: "syMFqGBP6ww",
    title: "La MEJOR receta de Ebi Fry (camarones fritos japoneses)",
    credit: "No Recipes",
  },
  "ensalada-wakame": {
    id: "XcQlOoJjUWI",
    title: "Wakame Seaweed Salad",
    credit: "Con cacharros y a lo loco",
  },
  "gyoza-cerdo": {
    id: "oNaijqLvUz0",
    title: "6 Secrets to Juicy Pork Dumplings (Perfect Gyoza!)",
    credit: "Pailin's Kitchen",
  },
  "gyoza-pollo": {
    id: "6XIfQL1Bh2I",
    title: "GYOZAS DE POLLO  🇯🇵 receta rápida!",
    credit: "Recetideas",
  },
  "gyudon": {
    id: "osG3R8WWonc",
    title: "Cómo hacer un Gyudon perfecto (un plato de carne japonés): ¡fácil en casa y auténticamente delici...",
    credit: "Japanese Cooking Ichie",
  },
  "hijiki": {
    id: "WoTZWndvTlc",
    title: "SEASONED HIJIKI WITH TOFU/TOTDUBUMUCHIM/톳두부무침",
    credit: "Lab, Ajumma",
  },
  "hiyayakko": {
    id: "Fkyb1mixSCE",
    title: "7 Easy Toppings for The Ultimate Hiyayakko (Japanese Cold Tofu)",
    credit: "Sudachi | Japanese Recipes | Yuto Omura",
  },
  "hosomaki-pepino": {
    id: "cv0bLmpgBcM",
    title: "Maki SUSHI 🍣 / Hosomaki / Maki Salmon / Maki Pepino / Maki Aguacate",
    credit: "Clase de sushi / Anisa Sushiwoman",
  },
  "hosomaki-salmon": {
    id: "cv0bLmpgBcM",
    title: "Maki SUSHI 🍣 / Hosomaki / Maki Salmon / Maki Pepino / Maki Aguacate",
    credit: "Clase de sushi / Anisa Sushiwoman",
  },
  "kabocha": {
    id: "c_lxzUa7Ahc",
    title: "Curried Kabocha and Chicken Stew",
    credit: "Hawai'i 'Ulu Cooperative",
  },
  "kaisen-salad": {
    id: "gdOdeJCy1dM",
    title: "Osusume kaisen tairyo salad",
    credit: "Himeji Gourmet team",
  },
  "kaisendon": {
    id: "9tHSV4EBPL0",
    title: "【kaisendon】How to make to seafood rice bowl",
    credit: "AkisKitchen",
  },
  "karaage": {
    id: "-W3PUln-7TE",
    title: "Super Crispy Japanese Fried Chicken (Karaage) | Cooking with Coqui",
    credit: "Cocina con Coqui",
  },
  "katsu-cerdo": {
    id: "xo5LlARMQDU",
    title: "The Most Giant Pork Cutlet Bowl in Japan - Katsu Don | Japanese Amazing Food",
    credit: "SugoUma Japan - スゴウマジャパン / Japanese Food",
  },
  "katsu-pollo": {
    id: "WvFvpVipMSs",
    title: "Chicken Katsu Curry, Japanese Cooking Techniques #Ep.10 | Japanese Cooking With Yuta",
    credit: "Cocina Japonesa con Yuta",
  },
  "katsudon": {
    id: "x9hAiBZU0YQ",
    title: "KATSUDON: One of my Favorite Japanese Dishes",
    credit: "Cocina con Coqui",
  },
  "kinpira": {
    id: "2BGxTv09oZM",
    title: "Receta clásica japonesa de raíz de bardana | Sabroso Gobo Kinpira",
    credit: "Chef JA Cooks",
  }, // más cercano: Kinpira de verduras receta
  "korokke": {
    id: "1k3QxONXP9Q",
    title: "Korokke, Japanese Croquettes 【Potato & Meat】",
    credit: "Comida Japonesa de Nao",
  },
  "korokke-pollo": {
    id: "1k3QxONXP9Q",
    title: "Korokke, Japanese Croquettes 【Potato & Meat】",
    credit: "Comida Japonesa de Nao",
  }, // más cercano: Korokke de pollo receta
  "miso-nasu": {
    id: "AO-azxNECzI",
    title: "Miso Glazed Eggplant - Japanese Nasu Dengaku Recipe",
    credit: "Michel Cellier",
  },
  "miso-ramen-res": {
    id: "pEcPPo-RooA",
    title: "This is how I prepare a quick miso and chicken ramen",
    credit: "SoYui",
  }, // más cercano: Miso ramen de res receta
  "nigiri-anguila": {
    id: "J-bOMC2n0CM",
    title: "Cómo hacer sushi - Nigiri de anguila | recetas Sushifresh",
    credit: "Freshperts",
  },
  "nigiri-atun": {
    id: "1OjC1UYzCiA",
    title: "Cómo hacer sushi - Nigiri de atún | recetas Sushifresh",
    credit: "Freshperts",
  },
  "nigiri-camaron": {
    id: "UKk3TXdKuDc",
    title: "Japanese Cooking Techniques #Ep.3, Shrimp Sushi Roll and Nigiri | Japanese Cooking With Yuta",
    credit: "Cocina Japonesa con Yuta",
  },
  "nigiri-huevo": {
    id: "jgYrCoJXs60",
    title: "NIGIRI DE HUEVO DE CODORNIZ Y TRUFA / ￼ EGG NIGIRI",
    credit: "Veronica Blonde kitchen",
  },
  "nigiri-pulpo": {
    id: "E4i58hocX0E",
    title: "Nigiri mit Pulpo",
    credit: "Deutsche See - Die Fischexperten",
  },
  "nigiri-salmon": {
    id: "e8_Wgpq1n3Q",
    title: "Como Hacer Nigiris de Salmón | Juan Pedro Cocina sushi",
    credit: "• Juan Pedro Cocina •",
  },
  "nikujaga": {
    id: "sZW2G-K5fMM",
    title: "Nikujaga Beef and Potato Stew / Easy Homemade Japanese Food【Recipe】",
    credit: "Comida Japonesa de Nao",
  },
  "nimono-pescado": {
    id: "NpZC-UqJMSs",
    title: "JAPANESE dishes \" NIMONO \" @ simmered fish & simmered pumpkin",
    credit: "one cut cooking",
  },
  "nimono-pollo": {
    id: "7kGNgeJ5IZo",
    title: "Simmered Daikon Chicken Recipe (Japanese Nimono) | So Simple, So Good!",
    credit: "[Haruma Recipe]Japanese Food Recipes in English",
  },
  "ohitashi": {
    id: "DfFv9gTxrbs",
    title: "Cómo hacer ohitashi de espinacas (ensalada japonesa de espinacas) (receta)",
    credit: "Just One Cookbook",
  },
  "okonomiyaki": {
    id: "-WPxguSgYWs",
    title: "Prepare Okonomiyaki with Easy Ingredients | Japanese Cooking with Yuta",
    credit: "Cocina Japonesa con Yuta",
  },
  "onigiri-atun": {
    id: "pu9JZeUSgaQ",
    title: "🍙 HOW TO MAKE ONIGIRI WITH REGULAR RICE 🍙 TUNA FILLED 😋 EASY RECIPE",
    credit: "Recetas Con Karla",
  },
  "onigiri-salmon": {
    id: "w9wuRHFNNrA",
    title: "三文魚美乃滋飯糰 - Salmon Mayo Onigiri - 연어마요 삼각김밥",
    credit: "Mrs. Wendii",
  },
  "oyakodon": {
    id: "0EbXcYYDuaY",
    title: "Basic Japanese food \"OYAKO-DON\"｜Japanese cuisine",
    credit: "Cocina Japonesa con Yuta",
  },
  "ramen-cerdo": {
    id: "ln4HCVQ07Kk",
    title: "Make Perfect CHASHU Pork for Ramen | Japanese Braised Pork Belly",
    credit: "Champ's Japanese Kitchen",
  },
  "ramen-mariscos": {
    id: "ZtPPJomA4BU",
    title: "Ramen de mariscos coreano",
    credit: "Seonkyoung Longest",
  },
  "ramen-miso": {
    id: "228nIhfUvLI",
    title: "How to prepare RAMEN MISO SOUP - Japanese Cuisine",
    credit: "Cocina Japonesa con Yuta",
  },
  "ramen-picante": {
    id: "FpvgQ9FVItI",
    title: "Como hacer ramen coreano picante -3 diferente recetas de hacer shin ramen #COMIDACOREANA #SHINRAMEN",
    credit: "Super Mom Coreana",
  },
  "ramen-pollo": {
    id: "2tQy72Nm9cQ",
    title: "SOPA RAMEN DE POLLO MUY FÁCIL Y DELICIOSA 😋 (ラーメン)",
    credit: "Kwan Homsai",
  },
  "ramen-res": {
    id: "xNjxIDZa0jI",
    title: "Maru Receta 4: Ramen Carne de Res",
    credit: "Maruchan Chile",
  },
  "ramen-tofu": {
    id: "DrTGqVXsUIM",
    title: "15 Minute Vegan Ramen with Tofu 🍜",
    credit: "Tasty Thrifty Timely",
  },
  "ramen-tonkotsu": {
    id: "hQkzmS-Rl2Y",
    title: "How to Make Tonkotsu Shoyu Ramen (Japanese Cuisine)",
    credit: "Cocina Japonesa con Yuta",
  },
  "ramen-vegetariano": {
    id: "JZrXRgH7QZo",
    title: "How to prepare Vegetarian Ramen Soup｜Japanese Cuisine",
    credit: "Cocina Japonesa con Yuta",
  },
  "roll-atun": {
    id: "ukDRMGER01Y",
    title: "A Tuna Roll FULL OF FLAVOR | KWA",
    credit: "KWA",
  },
  "roll-california": {
    id: "0AsKth2pkmc",
    title: "Sushi [how to make California roll]",
    credit: "Chef Rogelio Lara",
  },
  "roll-camaron": {
    id: "kJbgis83AuY",
    title: "SPRING ROLLS/ROLLITOS DE PRIMAVERA/DE CAMARON/3SALSAS",
    credit: "La Cocina De Jannett",
  },
  "roll-dragon": {
    id: "gQ8rw4E6uWY",
    title: "Cómo hacer un DRAGON ROLL con The Sushi Man",
    credit: "The Sushi Man",
  },
  "roll-hawaiano": {
    id: "aBS9FTnS9Ok",
    title: "ROLLO DE CERDO HAWAIANO",
    credit: "Nina A La Carta",
  },
  "roll-philadelphia": {
    id: "kRtogDemnZs",
    title: "Sushi PHILADELPHIA roll🥢(cómo hacer sushi casero) #westcoastsushi",
    credit: "West Coast Sushi",
  },
  "roll-salmon": {
    id: "bREhdEQJjDo",
    title: "Smoked salmon rolls: a quick and easy appetizer",
    credit: "Las Recetas de MJ",
  },
  "roll-spicy-tuna": {
    id: "WeizJSIHSnQ",
    title: "How To Make a SPICY TUNA ROLL at Home with The Sushi Man",
    credit: "The Sushi Man",
  },
  "roll-tempura": {
    id: "_ABJbi5D6B4",
    title: "El MEJOR rollo de sushi de camarón tempura",
    credit: "No Recipes",
  },
  "roll-tobiko": {
    id: "9qqaYnBO7k4",
    title: "Cómo hacer Uramaki de Tobiko Roll",
    credit: "Experiencia Kirei",
  },
  "roll-unagi": {
    id: "8UHxwgyHYHk",
    title: "Cocinando con Alfredo #20 Rollo de anguila",
    credit: "Cocinando con Alfredo.",
  },
  "roll-vegetariano": {
    id: "Hch4nosy1b4",
    title: "Rollos de primavera vegetarianos.",
    credit: "Cocinemosjuntos.com",
  },
  "sashimi-atun": {
    id: "snn8r_AnnI8",
    title: "SASHIMI de ATÚN (platillo japones) | Cocinero Improvisado",
    credit: "Cocinero Improvisado",
  },
  "sashimi-salmon": {
    id: "3ELOMh9Lylo",
    title: "Recipe: Salmon Sashimi",
    credit: "En las Mañanas con Uno",
  },
  "shabu-shabu": {
    id: "0YlPtJY4jIA",
    title: "🇯🇵| RECETAS JAPONESAS. COMO PREPARAR SHABU SHABU | TAKA SASAKI 🇯🇵|",
    credit: "Cocina Japonesa",
  },
  "soba-caliente": {
    id: "J3uNzJ2apwM",
    title: "Cómo preparar fideos soba calientes con The Sushi Man",
    credit: "The Sushi Man",
  },
  "soba-fria": {
    id: "2c5QyY087cE",
    title: "🍜 Receta de fideos soba fríos con salsa para mojar (Zaru Soba) en 10 minutos | Costillar de cordero",
    credit: "Rack of Lam",
  },
  "sopa-miso": {
    id: "1g-sSSsROLM",
    title: "Recetas japonesas: Cómo preparar sopa de miso (miso-shiru) | Cocina japonesa con Yuta",
    credit: "Cocina Japonesa con Yuta",
  },
  "sukiyaki": {
    id: "nhETdgo2j9s",
    title: "Japanese Recipes: How to Make Sukiyaki | Japanese Cooking with Yuta",
    credit: "Cocina Japonesa con Yuta",
  },
  "sunomono": {
    id: "u4UG6kuAMoI",
    title: "Ensalada japonesa de pepino (酢の物 - Sunomono)",
    credit: "No Recipes",
  },
  "takoyaki": {
    id: "1aYEjw9nZzc",
    title: "Takoyaki, a typical Japanese street food, Japanese cuisine",
    credit: "Cocina Japonesa con Yuta",
  },
  "tamagoyaki": {
    id: "ZcNaWSB-vTo",
    title: "Tamagoyaki, Japanese Omelette 3 different preparations - Japanese Cuisine with Yuta",
    credit: "",
  },
  "temaki-atun": {
    id: "7dLsJwNx2lQ",
    title: "SPICY TUNA TEMAKI [HOW TO PREPARE IT]",
    credit: "Chef Rogelio Lara",
  },
  "temaki-camaron": {
    id: "T0Zg01N-Les",
    title: "Como hacer un bueno temaki con pulpo, palta, camarón, salmón, kanikama fácilmente/  comida japonesa",
    credit: "",
  },
  "temaki-salmon": {
    id: "EYBZpFFwQC4",
    title: "Receta: Temaki de salmón / Vida Zen 360",
    credit: "Canal Claro",
  },
  "temaki-vegetariano": {
    id: "KgtABfFeT1Y",
    title: "How to make Sushi Rice & Temaki (Hand Rolls : Fish / Vegetarian / Vegan)",
    credit: "Kuzina With Simo",
  },
  "tempura-camaron": {
    id: "iVzLe3LLP08",
    title: "How to Prepare Shrimp and Vegetable Tempura | Japanese Recipe | Japanese Cooking with Yuta",
    credit: "Cocina Japonesa con Yuta",
  },
  "tempura-verduras": {
    id: "RKf5o3jdCOU",
    title: "Vegetable Tempura | How to Make Healthier Fried Foods 🍤🇯🇵",
    credit: "Orielo’s Kitchen. Recetas sin lactosa",
  },
  "tendon": {
    id: "Ugl-oZ3ePNw",
    title: "EASY Beef Tendon Stew - Napakasarap na Lited ng Baka",
    credit: "Mommy Edna’s Cooking",
  },
  "teppanyaki-pollo": {
    id: "pv6VaJq_p7o",
    title: "EASY CHICKEN TEPPANYAKI (SS) / HEALTHY COOKING WITH MARIA",
    credit: "COCINA SALUDABLE CON MARIA",
  },
  "teriyaki-don": {
    id: "XLPwMKjOrEw",
    title: "Teriyaki Chicken Don | Donburi Recipe | wa's Kitchen",
    credit: "wa's Kitchen recipes",
  },
  "teriyaki-pollo": {
    id: "o-jXn6P-4rM",
    title: "HOW TO MAKE TERIYAKI CHICKEN 🍛🥢 (VERY EASY) | Freshly Cooked",
    credit: "Recien Cocinados",
  },
  "teriyaki-res": {
    id: "kim4iXkXUtc",
    title: "Prepara exquisita Carne de res Teriyaki con esta fácil receta | La Cocina | Sale el Sol",
    credit: "Imagen Entretenimiento",
  },
  "teriyaki-salmon": {
    id: "fG6DMl6QeQU",
    title: "SALMÓN EN SALSA TERIYAKI | RECETA JAPONESA CASERA",
    credit: "Tasty Recetas",
  },
  "teriyaki-tofu": {
    id: "n9ToDbeS8XU",
    title: "Tofu frito con glaseado de teriyaki picante - Serie de tutoriales",
    credit: "Hiroyuki Terada - Diaries of a Master Sushi Chef",
  },
  "tonkatsu": {
    id: "roEhb5TTNd0",
    title: "Revelo la RECETA SECRETA DE TONKATSU DE MI PADRE",
    credit: "Nekojitablog",
  },
  "udon-pollo": {
    id: "4qiAJFaNZ-A",
    title: "Salteado de pollo teriyaki y udon | Receta fácil de udon teriyaki",
    credit: "Cook! Stacey Cook",
  },
  "udon-tempura": {
    id: "Yo0MI8Bywh4",
    title: "Japanese Recipes: How to Make Udon with Tempura | Japanese Cooking with Yuta",
    credit: "Cocina Japonesa con Yuta",
  },
  "unadon": {
    id: "v-RwyIqBzPs",
    title: "How To Make Unadon (Eel Rice) (Recipe) 鰻丼レシピ (作り方)",
    credit: "Just One Cookbook",
  },
  "yakisoba": {
    id: "gqe1l7WjufU",
    title: "How to Make Yakisoba | Japanese Cuisine with Yuta",
    credit: "Cocina Japonesa con Yuta",
  },
  "yakitori": {
    id: "ykAq2Y5-52Q",
    title: "How to Make Yakitori - Complete Guide",
    credit: "CHEFSCHWARZ",
  },
  // Coreanos (56: 49 exactos, 7 más cercanos).
  "arroz-frito-kimchi": {
    id: "Wnas8CtHJtA",
    title: "Kimchi Fried Rice (In 10 minutes) | Soyui",
    credit: "SoYui",
  },
  "arroz-frito-kr": {
    id: "aBw3Huy3cxg",
    title: "Perfect Recipe for Korean Fried Rice and White Rice",
    credit: "Cocinando Corea",
  }, // más cercano: Arroz frito coreano receta
  "arroz-frito-pollo-kr": {
    id: "OZo3MbrTf8U",
    title: "How to make Chinese fried rice with chicken / Rich, easy and delicious",
    credit: "A cocinar",
  }, // más cercano: Arroz frito coreano con pollo receta
  "bibimbap": {
    id: "9kEm2B9_HBI",
    title: "Korean Bibimbap Recipe | Cooking with Coqui",
    credit: "Cocina con Coqui",
  },
  "bibimbap-camaron": {
    id: "w66--QxlAoM",
    title: "[ESP SUB] Stray Kids Lee know ✖ 'Bibimbap de olla de piedra para camarones X Bibimbap de camarones",
    credit: "STRAY KIDS SUB ESPAÑOL",
  },
  "bibimbap-pollo": {
    id: "jtSe4Qy9NWI",
    title: "Easy Chicken Bibimbap – Korean Rice Bowls",
    credit: "Wandercooks",
  },
  "bibimbap-res": {
    id: "4Gdyp8Iansc",
    title: "Bibimbap Korean Ground Beef Bowl Recipe",
    credit: "Certified Angus Beef ®",
  },
  "bibimbap-tofu": {
    id: "hcEGaV6YJ6I",
    title: "Korean Rice Bowl • Tofu Bibimbap Recipe",
    credit: "Break the Spice",
  },
  "bibimbap-veg": {
    id: "GjwVNsxspuA",
    title: "Vegan BibimbapㅣVegetarian BibimbapㅣDelicious and Easy Bibimbap Recipe",
    credit: "Cocinando Corea",
  },
  "bulgogi": {
    id: "luvhbrRMgyg",
    title: "Cómo hacer bulgogi coreano 🇰🇷 | Receta fácil, jugosa y llena de sabor",
    credit: "Sabor a Asia",
  },
  "bulgogi-cerdo": {
    id: "pQwfrQ4HI1k",
    title: "Comida Coreana facil de hacer Bulgogi de cerdo picante  - comida coreana recetas en español faciles",
    credit: "Super Mom Coreana",
  },
  "bulgogi-pollo": {
    id: "VbEf4CLjw64",
    title: "Woo Can Cook | Pollo barbacoa picante coreano \"Dak Bulgogi\"",
    credit: "Woo Can Cook",
  },
  "bulgogi-tofu": {
    id: "HzhvnxlH4Jo",
    title: "Bulgogi Style TOFU Recipe | Korean Vegetarian Vegan Plant-based",
    credit: "Berry Berry Life",
  },
  "camaron-gochujang": {
    id: "Div6i1D2T7s",
    title: "How to use GOCHUJANG to make Korean-style SHRIMP | LORENTIX",
    credit: "Lorentix Channel",
  },
  "dak-galbi": {
    id: "gekitem5bSY",
    title: "DAK GALBIㅣEven how to fry fried rice",
    credit: "Cocinando Corea",
  },
  "doenjang-jjigae": {
    id: "Z_olow_z8WI",
    title: "Korean BBQ Isn’t Complete Without THIS Soup! Doenjang Jjigae (Korean Soybean Paste Stew)",
    credit: "Chef Chris Cho",
  },
  "ensalada-kimchi": {
    id: "mhngqUY6Xvk",
    title: "RECETA DE KIMCHI DE PEPINO | Ensalada coreana de pepino | Ensalada de kimchi | Ensalada de pepino...",
    credit: "Spice & Soul Diaries",
  },
  "ensalada-pepino-kr": {
    id: "Yh28sI7nNoc",
    title: "Ensalada de pepino coreana 🇰🇷 | Banchan Ep. #6 Oi-muchim",
    credit: "Sabor a Asia",
  },
  "fideos-frios-kr": {
    id: "K7DQFJb5T5Q",
    title: "Fideo fríos coreanos o BIBIM GUKSU | SoYui",
    credit: "SoYui",
  },
  "fideos-frios-pollo": {
    id: "B0GdVUW3IS0",
    title: "Creamy Chicken and Pasta Salad - Perfect for Parties 🎉 😋",
    credit: "Rashel Román Recetas",
  }, // más cercano: Fideos fríos con pollo receta
  "galbi": {
    id: "gQyVwzSiXBs",
    title: "La mejor receta de costillas de res coreanas Galbi",
    credit: "Seonkyoung Longest",
  },
  "haemul-pajeon": {
    id: "bnYr77vOyM0",
    title: "Haemul-pajeon (Green onion pancake with seafood: 해물파전)",
    credit: "",
  },
  "huevo-kr": {
    id: "PeBU_XUX2Is",
    title: "HUEVO COCIDO AL VAPOR COREANO l GYERAN JJIM l 계란찜 l COMIDA COREANA l COCINERO COREANO l RECETA FÁCIL",
    credit: "우꼬꼬 woococo",
  },
  "japchae": {
    id: "DIXKviwFXBo",
    title: "Fideos de patata de cristal Japchae YT",
    credit: "Chef Chris Cho",
  },
  "japchae-pollo": {
    id: "fyougqbTRZs",
    title: "JAPCHAE WITH CHICKEN BREAST",
    credit: "Tita M",
  },
  "japchae-res": {
    id: "gS49Wt2aNvk",
    title: "Receta fácil de Japchae: fideos de cristal coreanos con res y verduras",
    credit: "yamyamfoods en Español",
  },
  "jjajangmyeon": {
    id: "DCUcVG2sHt0",
    title: "7 Minute Jjajangmyeon Black Bean Noodles Recipe l Better Than Restaurants",
    credit: "Aaron and Claire",
  },
  "jjamppong": {
    id: "p9fjzGI44cU",
    title: "JJAMPPONGㅣSpicy Noodles with Seafood and VegetablesㅣJjamppong Recipe",
    credit: "Cocinando Corea",
  },
  "kimbap": {
    id: "PCBngkX6rtQ",
    title: "Recipe for GIMBAP or KIMBAP (the \"Korean Sushi\") | Cooking with Coqui",
    credit: "Cocina con Coqui",
  },
  "kimbap-atun": {
    id: "0FzlE_TRhic",
    title: "Kimbap de Atun Mayonesa, Carne agridulce y Surimi",
    credit: "COCOCO COREANO COCINA COMIDA",
  },
  "kimbap-pollo": {
    id: "2JDzCe6UCfA",
    title: "How to Make Crispy Chicken Kimbap at Home (Easy & Delicious!)😍💛",
    credit: "Chung's K Food",
  },
  "kimbap-veg": {
    id: "ZB4vsXyrK-c",
    title: "RECETA TRADICIONAL DE KIMBAP VEGANOㅣaka GimbapㅣKimbap vegano",
    credit: "Chef Atulya",
  }, // más cercano: Kimbap vegetariano receta
  "kimchi-jeon": {
    id: "7_tl2xLixGw",
    title: "How to Make Kimchi Jeon 김치전 [Korean Kimchi Pancake]",
    credit: "AngelaMinjiKim",
  },
  "kimchi-jjigae": {
    id: "UPELmHmrTCw",
    title: "Kimchi-Jjigae (Sopa de kimchi con Tofu)ㅣLa cultura coreana detrás del plato",
    credit: "Jin el cocinero coreano",
  },
  "kimchi-jjigae-pollo": {
    id: "Z0Rg8GjAKb0",
    title: "Kimchi Jjigae with Chicken and Tofu Recipe",
    credit: "Home Cooking with Somjit",
  },
  "pajeon": {
    id: "0J0hV3_69C0",
    title: "¿Qué comen los coreanos cuando llueve? 🌧️: Pajeon con Makgeolli",
    credit: "",
  },
  "pescado-kr": {
    id: "UP_E1RpuqbM",
    title: "pasta de pescado casera | suje eomuk | 수제어묵 | pastel de pescado | receta coreana | plato coreano",
    credit: "Hola Vivian",
  },
  "pollo-frito-kr": {
    id: "eg1ADhUYsr8",
    title: "¡El Mejor Pollo Frito Coreano en Casa Paso a Paso! : Súper Crujiente Con una Deliciosa Salsa Picante",
    credit: "Kwan Homsai",
  },
  "pollo-frito-miel-kr": {
    id: "X2pjzGqA91E",
    title: "Pollo Frito Con Miel",
    credit: "Evelyn Dominguez",
  }, // más cercano: pollo frito miel receta
  "pollo-frito-picante": {
    id: "eg1ADhUYsr8",
    title: "¡El Mejor Pollo Frito Coreano en Casa Paso a Paso! : Súper Crujiente Con una Deliciosa Salsa Picante",
    credit: "Kwan Homsai",
  },
  "pollo-gochujang": {
    id: "Eaj8Dlqw4UY",
    title: "This Gochujang Chicken Bulgogi Meal Prep Will Change Your LIFE, Done In 30 Minutes",
    credit: "Aaron and Claire",
  },
  "pollo-plancha-kr": {
    id: "XrcBVZpAFQU",
    title: "Pollo a la Plancha comida china/ chinese style Pan Fried Chicken",
    credit: "Kitchen No. 760",
  }, // más cercano: Pollo a la plancha coreano receta
  "ramyeon": {
    id: "Z1QY7b4N-hk",
    title: "The Best Restaurant-Style Ramen At Home",
    credit: "Ian Fujimoto",
  },
  "ramyeon-huevo": {
    id: "iD8BiSrbCH4",
    title: "¡Simplemente vierte huevos sobre ramen y el resultado será increíble! fácil y delicioso!",
    credit: "Essen Recipes",
  },
  "res-gochujang": {
    id: "GyzWB5wh4Yw",
    title: "Upgrade Your GOCHUJANG! Ground Beef Gochujang and Bibimbap",
    credit: "Aaron and Claire",
  },
  "salmon-kr": {
    id: "tMuCO-pe9Xw",
    title: "Sashimi de salmón enorme │ Mariscos en Corea",
    credit: "궁금한미식가 QriousGourmet",
  },
  "samgyeopsal": {
    id: "2D6HZ9Bdjvs",
    title: "Panceta de cerdo a la parrilla (Samgyeopsal Gui) de la chef Jia Choi",
    credit: "Jia Choi",
  },
  "samgyetang": {
    id: "JUmFtHqwrnk",
    title: "Sopa de Pollo y Jengibre (Samgyetang:삼계탕)",
    credit: "Maangchi",
  },
  "sopa-algas": {
    id: "t47nYBT_9ps",
    title: "Receta de Miyeok-guk: sopa coreana de algas marinas",
    credit: "Nuna Coreana",
  },
  "sopa-kimchi": {
    id: "UPELmHmrTCw",
    title: "Kimchi-Jjigae (Sopa de kimchi con Tofu)ㅣLa cultura coreana detrás del plato",
    credit: "Jin el cocinero coreano",
  },
  "sundubu-jjigae": {
    id: "Mg9zeD01kEw",
    title: "Korean spicy soft tofu stew with seafood (Haemul sundubu-jjigae: 해물 순두부찌개)",
    credit: "Maangchi",
  },
  "tofu-kimchi": {
    id: "wcyXUheSn-0",
    title: "[ESPÑ/ENG] TOFU CON KIMCHI 두부김치 l COMIDA COREANA l CÓMO HACER l COCINERO COREANO l RECETA FÁCIL",
    credit: "우꼬꼬 woococo",
  },
  "tortilla-huevo-kr": {
    id: "xahH7HThg-I",
    title: "Tortilla COREANA / Buchujeon (부추전) - Receta fácil y rápida",
    credit: "Somni",
  }, // más cercano: Tortilla coreana de huevo receta
  "tteokbokki": {
    id: "HQyOZuYrKdY",
    title: "Classic TTEOKBOKKI That Will Change Your LIFE!",
    credit: "Aaron and Claire",
  },
  "tteokbokki-pollo": {
    id: "Da7PSq4n__s",
    title: "Sweet, Spicy and Cheesy Gochujang Chicken with Tteokbokki! 20-minute beginner's recipe",
    credit: "Mon's Easy Kitchen",
  },
  "tteokbokki-queso": {
    id: "_qwUC4yiI8w",
    title: "Receta de Tteokbokki coreano con queso – el mejor y más fácil pastel de arroz picante con queso",
    credit: "Korean Food Recipe",
  },
  // Latinoamericanos (54: 48 exactos, 6 más cercanos).
  "arepa-atun": {
    id: "Kcnv2PW1s_M",
    title: "AREPAS WITH TUNA 🍣 / Easy recipe",
    credit: "Alejita Alvarez",
  },
  "arepa-carne": {
    id: "ZM6SyNlhJ6E",
    title: "Arepas con carne mechada",
    credit: "Cocina Con Adela",
  },
  "arepa-huevo": {
    id: "P1fDrHSeSXs",
    title: "EGG AREPA | How to Make an Egg Arepa | SyS",
    credit: "Sweet y Salado",
  },
  "arepa-pollo": {
    id: "3JWjWI9R86c",
    title: "la Arepa más Famosa  \"REINA PEPIADA\" - rellena de Pollo",
    credit: "Cocina Con Gabby",
  },
  "arepa-queso": {
    id: "N7M1iBrh8Ak",
    title: "Arepas de queso - 🧀🌽😍 **ATENCION PRINCIPIANTES**",
    credit: "Cocina Con Adela",
  },
  "arepa-reina": {
    id: "7WXUfDGUZHA",
    title: "Arepa Reina Pepiada 👑 / How to Make Arepas / Venezuelan Recipes - Easy and Quick",
    credit: "Recetas Venezolanas",
  },
  "arroz-mariscos-lat": {
    id: "62k9z1ga-to",
    title: "Como hacer un \"ARROZ CON MARISCOS\" | muy facil y rapido",
    credit: "Gustavo Osorio Toro",
  }, // más cercano: Arroz con mariscos latino receta
  "arroz-pollo-co": {
    id: "6s5qpxYVht0",
    title: "How to Make Colombian Chicken and Rice | Grandma's Recipe | Tulio Recommends",
    credit: "TULIO Recomienda",
  },
  "arroz-pollo-pe": {
    id: "4Yn0t7FfYLo",
    title: "TE ENSEÑO A PREPARAR UN DELICIOSO ARROZ CON POLLO PERUANO | GIACOMO BOCCHIO",
    credit: "Giacomo Bocchio",
  },
  "asado-argentino": {
    id: "vxscY-dy9IU",
    title: "El verdadero Asado Argentino | La Capital",
    credit: "La Capital",
  },
  "bandeja-paisa": {
    id: "BCZ0-nvQGnY",
    title: "How to make a BANDEJA PAISA in the MITA style",
    credit: "Aprendiendo Con Mita",
  },
  "bandeja-paisa-pollo": {
    id: "dNba-RU65C8",
    title: "Bandeja tipo paisa con pollo",
    credit: "",
  },
  "ceviche-camaron-lat": {
    id: "rNXWxiCsTH8",
    title: "Cómo Hacer El Mejor Ceviche de Camarón",
    credit: "Jauja Cocina Mexicana",
  },
  "ceviche-mixto": {
    id: "DvWlBqhjMEU",
    title: "Ceviche Mixto ecuatoriano 🍤 | El mejor del mundo",
    credit: "Flor Villalta | EnSuPunto",
  },
  "ceviche-peruano": {
    id: "oRw2YNE5kLU",
    title: "Como Preparar Ceviche Peruano en un Toque | Cocina Fácil",
    credit: "Abelca",
  },
  "ceviche-pescado-lat": {
    id: "UmhwNSHW_RY",
    title: "Receta: Ceviche De Pescado Con Camote Y Canchita Peruana (Riquisima!)",
    credit: "Cocinando con Wendy",
  },
  "churrasco": {
    id: "a37idgTenf4",
    title: "RECETA DE CHURRASCO | Mejor que un restaurante.",
    credit: "Cocina Randy",
  },
  "churrasco-pollo": {
    id: "bpNfaj7_ALU",
    title: "Churrasco de Pollo con Salsa Chimichurri - Eldorado Recetas",
    credit: "",
  },
  "desayuno-ar": {
    id: "raM_rZgP4bs",
    title: "DESAYUNO DE CAMPO ARGENTINO",
    credit: "Comemos Diferente",
  },
  "desayuno-cl": {
    id: "3xX1XegdzvA",
    title: "6 DESAYUNOS que no te puedes PERDER en Santiago de Chile",
    credit: "Eliseo Mella",
  },
  "desayuno-co": {
    id: "7nWsl0jaCUg",
    title: "Huevos Criollos  ¿Buscas un desayuno colombiano fácil, rápido y lleno de sabor?",
    credit: "Lola Carola Food",
  },
  "desayuno-pe": {
    id: "LDU_LarX0ao",
    title: "Asi preparo mis clasicos Desayunos carretilleros, bien Peruanos, facil y rico | Abelca",
    credit: "Abelca",
  },
  "empanada-argentina": {
    id: "Oq2fUsdqt6A",
    title: "Empanadas Argentinas de Carne",
    credit: "Tasty Latam",
  },
  "empanada-atun-lat": {
    id: "fYmRco-JlI4",
    title: "Cómo hacer EMPANADA gallega de ATÚN | Receta casera muy FÁCIL",
    credit: "lausarino",
  },
  "empanada-carne-arg": {
    id: "Oq2fUsdqt6A",
    title: "Empanadas Argentinas de Carne",
    credit: "Tasty Latam",
  },
  "empanada-chilena": {
    id: "2CpN6A4GueI",
    title: "Empanadas de Pino Chilenas Receta - Meat Pastry Recipe",
    credit: "Cuisine Quest",
  },
  "empanada-pollo-lat": {
    id: "OwxCamJYJWE",
    title: "Empanadas de Pollo RECETA PERUANA | Sazón y Corazón",
    credit: "",
  },
  "empanada-queso-lat": {
    id: "bfJejU8OVUk",
    title: "Baked cheese empanadas",
    credit: "Recetas de Melito",
  },
  "ensalada-pollo-lat": {
    id: "CD28qmCC3TQ",
    title: "Latin-style Chicken Caesar Salad",
    credit: "Sabores en línea",
  },
  "feijoada": {
    id: "nVWYH9GUAjQ",
    title: "How to make the BEST Brazilian FEIJOADA | MADE by a BRAZILIAN | With a family secret |",
    credit: "",
  },
  "feijoada-pollo": {
    id: "LT92gMrK60E",
    title: "Country-Style Chicken Feijoada",
    credit: "SaborIntenso",
  },
  "feijoada-veg": {
    id: "lwPxXsi69zg",
    title: "VEGETARIAN FEIJOADA | PRACTICAL AND NUTRITIOUS",
    credit: "Célia Rabello",
  },
  "lomo-saltado": {
    id: "sWXRJbGi6yQ",
    title: "El Mejor Lomo Saltado | RECETA PERUANA | Sazón y Corazón",
    credit: "Sazón y Corazón",
  },
  "lomo-saltado-pollo": {
    id: "lM4pZpUGdFw",
    title: "TE ENSEÑO A PREPARAR LOMO SALTADO COMO LO HAGO EN UN RESTAURANTE",
    credit: "Giacomo Bocchio",
  }, // más cercano: Lomo saltado de pollo receta
  "moqueca": {
    id: "CKwSowI3Qpg",
    title: "🐟 Cómo Hacer Moqueca de Pescado Brasileña 🇧🇷 | Guiso Afrobrasileño con Coco y Dendê 🌴🔥 #foodielatino",
    credit: "MI JARDIN TU COCINA",
  },
  "moqueca-camaron": {
    id: "P1EQbubNnSU",
    title: "Recetas de cocina: Cómo hacer “Moqueca” de Camarones | Un Nuevo Día | Telemundo",
    credit: "Hoy Día",
  },
  "pabellon": {
    id: "DbJ8-Uo2MOQ",
    title: "Pabellón Criollo - Easy and delicious Venezuelan recipe",
    credit: "Cocinando con Chefturista",
  },
  "pabellon-pollo": {
    id: "IwhoRkXBe44",
    title: "Pabellón Criollo ​🇻🇪​ - Recetas Mamá Lycha",
    credit: "Mama Lycha",
  }, // más cercano: Pabellón con pollo receta
  "parrilla-mixta-lat": {
    id: "zW7QsqQLEz8",
    title: "¡Parrilla Mixta Venezolana  Un Festín de 2025 05 08",
    credit: "Cocina Facil Casera",
  },
  "pescado-frito-lat": {
    id: "jXgGR_H0FNA",
    title: "🔴Fried Mojarras: How to Make Delicious Fried Fish in Garlic Sauce! Delicious! - The Latin Flavor",
    credit: "El sabor latino",
  },
  "pollo-brasa": {
    id: "YpEXS20-SX4",
    title: "POLLO A LA BRASA PERUANO en un Toque | Abelca",
    credit: "Abelca",
  },
  "pollo-brasa-arroz": {
    id: "WDcb-pH8ZDw",
    title: "Arroz con verduras y pollo a la brasa  - Como Sapiens | RTVE Cocina",
    credit: "RTVE Cocina",
  },
  "sandwich-milanesa": {
    id: "BgNwOMUGFXo",
    title: "MILANESA SANDWICH: Make your own bread.",
    credit: "Marcos Di Cesare",
  },
  "sandwich-pollo-lat": {
    id: "dUyyKfukqDM",
    title: "Salvadoran Chicken Sandwiches | Let's Cook with Cristina",
    credit: "Cocinemos con Cristina",
  }, // más cercano: Sándwich de pollo latino receta
  "sopa-frijoles-lat": {
    id: "WztiQA5ZMa8",
    title: "SOPA de FRIJOLES en 30 minutos ¡La Receta Más Rápida y Deliciosa !",
    credit: "Cocina Con Gabby",
  },
  "sopa-lentejas-lat": {
    id: "sq7YZRK9B4I",
    title: "Sopa de Lentejas",
    credit: "Jauja Cocina Mexicana",
  }, // más cercano: Sopa de lentejas latina receta
  "sopa-platano-lat": {
    id: "FdRbK1xOkKU",
    title: "Sopa de Platano ¿Quieres Probar Una Sopa de Plátano Verde Increíble? receta facil",
    credit: "Sabroso Sabroso",
  },
  "sopa-yuca-lat": {
    id: "59bc8MRYFOk",
    title: "Receta de Sopa de Yuca",
    credit: "Encolombia",
  },
  "tamal-ar": {
    id: "7-HvmkLtUJQ",
    title: "Argentina and the Best Tamales in the World 🌎",
    credit: "🅱️🅰️ Baisers COOKING",
  }, // más cercano: Tamal argentino receta
  "tamal-cl": {
    id: "0YnY0CHeyxE",
    title: "Tamales De Carne Con Chile Rojo!",
    credit: "Cocinando Con Raquel Hernandez",
  },
  "tamal-co": {
    id: "LshM0mXlG-A",
    title: "Delicious Tolima-style tamale - how to make Colombian tamales.",
    credit: "YesiFood",
  },
  "tamal-pe": {
    id: "DbK_tJXwylE",
    title: "TAMAL DE POLLO | Estilo Peruano.",
    credit: "Con azúcar y sal",
  },
  "tostones-pollo": {
    id: "fp2F8KMRn74",
    title: "TOSTONES WITH CHICKEN",
    credit: "Angela Padró",
  },
  "yuca-pollo": {
    id: "QFEnyDFedXU",
    title: "Coastal yuca carimañolas with chicken | 3 secrets to keep them crispy and crispy 🥟🔥",
    credit: "Mantequiando con Adriana",
  },
  // De Medio Oriente (45: 38 exactos, 7 más cercanos).
  "arroz-cordero-me": {
    id: "NxyA9IQUoOA",
    title: "Receta de Arroz con cordero de Karlos Arguiñano",
    credit: "Hogarmania",
  },
  "arroz-garbanzos-me": {
    id: "9fmMSx5V5Zw",
    title: "ARROZ ÁRABE DORADO con Garbanzos Crujientes | Receta Fácil y Espectacular",
    credit: "Maher Nowfal",
  },
  "arroz-pollo-me": {
    id: "3KSU9lKC5Hg",
    title: "Maqluba Palestina | El Secreto del Arroz y Pollo mas  Increíble que vas a probar",
    credit: "Maher Nowfal",
  }, // más cercano: Arroz con pollo árabe receta
  "berenjena-rellena-me": {
    id: "J8tvxMRUWmo",
    title: "COMIDA ARABE 🍆BERENJENA RELLENA te enseño 2 tecnicas faciles 🤗",
    credit: "MayaChan",
  },
  "calabacin-relleno-me": {
    id: "qTpUFLURsa4",
    title: "Calabacines rellenos, deliciosa receta árabe para esta temporada ❄️- Nibal y su familia Arabezolana.",
    credit: "Nibal y su familia Arabezolana",
  },
  "desayuno-arabe-huevo": {
    id: "0Z-ErllUebw",
    title: "Desayuno Árabe con Huevos que Enamora – Shakshuka Cremosa Y Halumi",
    credit: "Maher Nowfal",
  },
  "desayuno-arabe-queso": {
    id: "1O9M6lrATHg",
    title: "Receta de fatayer de queso árabe / Desayuno árabe / Pan árabe para el desayuno",
    credit: "Chef gulam kitchen",
  },
  "ensalada-pepino-me": {
    id: "uhuK5AM95Yc",
    title: "FATTOUSH | Ensalada árabe fresca, crujiente y con historia",
    credit: "Maher Nowfal",
  }, // más cercano: Ensalada de pepino árabe receta
  "ensalada-pollo-me": {
    id: "uhuK5AM95Yc",
    title: "FATTOUSH | Ensalada árabe fresca, crujiente y con historia",
    credit: "Maher Nowfal",
  }, // más cercano: Ensalada árabe de pollo receta
  "ensalada-tomate-me": {
    id: "rn_KTYfU-X0",
    title: "Ensalada árabe de pepino y tomate saludable, deliciosa y muy facil",
    credit: "Recetas Árabes SB",
  },
  "falafel-huevo-me": {
    id: "Dt_3mYXT9VU",
    title: "Huevo hervido envuelto en falafel: ¡Sano y con sorpresa!",
    credit: "Riquísimo",
  },
  "falafel-me": {
    id: "hNNQygDbhEA",
    title: "Así se prepara el FALAFEL original – nadie  lo hace igual”",
    credit: "Maher Nowfal",
  },
  "falafel-pollo-me": {
    id: "Bc4b5L08cFY",
    title: "Falafel de pollo y garbanzos",
    credit: "Super Pollo",
  },
  "fattoush-garbanzos-me": {
    id: "uhuK5AM95Yc",
    title: "FATTOUSH | Ensalada árabe fresca, crujiente y con historia",
    credit: "Maher Nowfal",
  }, // más cercano: Fattoush con garbanzos receta
  "fattoush-pollo-me": {
    id: "Xb87zKAb_XY",
    title: "Grilled Chicken Fattoush Salad",
    credit: "Cooking Room",
  },
  "hojas-parra": {
    id: "FmdpetzQuZQ",
    title: "Hojas de parra rellenas Receta | Hojas rellenas con carne molida Receta | COMIDA TURCA",
    credit: "Tastolia",
  },
  "hummus-camaron-me": {
    id: "4zzcMmWWB1k",
    title: "Hummus Rico y Salsa de Camarones - La Cocina de Eugenia",
    credit: "La Cocina de Eugenia",
  },
  "hummus-clasico": {
    id: "Rqz4vwGEmno",
    title: "Hummus Clasico",
    credit: "Doctora Mildred",
  },
  "hummus-pollo-me": {
    id: "oTuznfzXbsc",
    title: "Hummus la crema arabe perfecta para Untar",
    credit: "Maher Nowfal",
  }, // más cercano: Hummus con pollo árabe receta
  "hummus-res-me": {
    id: "mCYlOFJPXck",
    title: "MUHAMMARA: El DIP ROJO que Supera al Hummus | Receta Paso a Paso + Topping de Carne",
    credit: "Maher Nowfal",
  },
  "kabsa": {
    id: "kZCBZAL0RJE",
    title: "Kabsa Saudi Recipe | Meat Kabsa Recipe | Arabian Kabsa Rice Dish | Meat Kabsa In Pressure Cooker",
    credit: "Chef Kayum Kitchen",
  },
  "kabsa-pollo": {
    id: "WIPIdiwfPto",
    title: "¡Cocinar pollo Kabsa de esta manera tan sencilla lo hace delicioso y sorprendente!",
    credit: "مطبخنا اليمني Our Yemeni Kitchen",
  },
  "kebab-camaron-me": {
    id: "stivRmv7vkI",
    title: "Cómo hacer unos Camarones Tempura con salsa de Kebab. 🍤",
    credit: "Lila Productions",
  },
  "kebab-cordero-me": {
    id: "Ym9s2OllQLw",
    title: "Receta de  Kebab de Cordero",
    credit: "Meat Store",
  },
  "kebab-pollo-me": {
    id: "qarszpQEGuQ",
    title: "Kebab en casa [ RECETA DE POLLO FACIL]",
    credit: "Maher Nowfal",
  },
  "kebab-res-me": {
    id: "x5p1cA5quZk",
    title: "COMO PREPARAR KAFTA O KEBAB DE CARNE",
    credit: "Maher Nowfal",
  },
  "kofta-cordero-me": {
    id: "KB1FzfJq6KY",
    title: "Kofta de cordero con arroz al estilo mandi 🤩 ¡Receta fácil y deliciosa!",
    credit: "هدوء الطبخ Peaceful Cooking",
  },
  "kofta-pollo-me": {
    id: "aVBSfyJJ6BU",
    title: "Chicken Kofta Recipe By Homely Kitchen |  کوفتہ بنانے کا طریقہ |chicken Kofta  Recipe | Easy Recipe",
    credit: "🍳 Homely Kitchen",
  },
  "kofta-res-me": {
    id: "LoHS2yidCMk",
    title: "🥙 Sheet Pan Mediterranean Beef Kofta Kebabs",
    credit: "Easy to Eat Well",
  },
  "mansaf": {
    id: "EFyMIQNjkec",
    title: "Mansaf | Arabic rice recipe with Yoghurt sauce | Jordanian Mansaf recipe | منسف",
    credit: "The cookbook",
  },
  "mansaf-pollo": {
    id: "eMHIOeWJCag",
    title: "Jordanian Chicken Mansaf",
    credit: "Little Sunny Kitchen",
  },
  "musakhan": {
    id: "c2CHukuMMyA",
    title: "Musakhan Poulet Palestinien au sumac et riz libanais/Musakhan Palestinian Recipe and lebanese rice",
    credit: "Orient Cook",
  },
  "musakhan-pollo": {
    id: "YARBLNS91M4",
    title: "Musakhan Chicken Recipe Arabic Food | Musakhan Chicken Roll | Musakhan Recipe",
    credit: "Kitchen with Sorayda",
  },
  "pescado-parrilla-me": {
    id: "Yi9PDQNMRoo",
    title: "Auténtica receta árabe de Mandi de pescado | Pescado a la parrilla Tandoori | Majboos/Mazbi de pe...",
    credit: "Cook4U",
  },
  "pescado-tahini": {
    id: "l_4ZqeofnZ0",
    title: "Pescado en Salsa Árabe Cremosa | ¡El Secreto Está en el Tahini!",
    credit: "",
  },
  "shakshuka-me": {
    id: "0Z-ErllUebw",
    title: "Desayuno Árabe con Huevos que Enamora – Shakshuka Cremosa Y Halumi",
    credit: "Maher Nowfal",
  },
  "shakshuka-pollo-me": {
    id: "WTVARVtgjx8",
    title: "Chicken Shakshuka. Algerian recipe",
    credit: "Cocina para bomberos",
  },
  "shawarma-cordero-me": {
    id: "k_J2E_ijtcY",
    title: "Shawarma de cordero, Fajitas de carne & Siu mai | BUENAZO!",
    credit: "Buenazo",
  },
  "shawarma-mixto-me": {
    id: "oS_Em1Wuh6g",
    title: "Shawarma Mixto",
    credit: "",
  },
  "shawarma-pollo-me": {
    id: "YeEXfgI3ny4",
    title: "SHAWARMA DE POLLO (Aprendí esta receta del mejor chef árabe) Hasan nowfal",
    credit: "Maher Nowfal",
  },
  "shawarma-res-me": {
    id: "G5148nLHcO4",
    title: "SHAWARMA DE CARNE fácil receta en casa",
    credit: "",
  },
  "sopa-lentejas-arabe": {
    id: "3tmJnySrnxI",
    title: "Sopa Árabe de Lentejas Verdes (Shorbat Adas) | Muy Fácil",
    credit: "",
  },
  "sopa-lentejas-pollo-me": {
    id: "DktghJxzgHU",
    title: "Nutritious Lentil Soup with Chicken/Lentil Soup Delicious and Healthy 👌",
    credit: "COCINA Y ESTÉTICA",
  }, // más cercano: Sopa de lentejas con pollo receta
  "tabule-garbanzos-me": {
    id: "G3TvCYCb7S4",
    title: "ENSALADA TABULÉ CON GARBANZOS (TABBOULEH o TABOULI) |Vegana, Fácil, Sin aceite|",
    credit: "Simple Veganizer - Español",
  },
  "tabule-pollo-me": {
    id: "03UfMPj3eks",
    title: "TABULÉ un TESORO del Líbano/  ensalada  super fácil y deliciosa (tabbouleh)",
    credit: "Maher Nowfal",
  }, // más cercano: Tabulé con pollo receta
  // Mediterráneos (80: 72 exactos, 8 más cercanos).
  "arroz-med": {
    id: "fVyBl64bEIg",
    title: "Receta arroz Mediterráneo.",
    credit: "bahia de pescadores",
  },
  "arroz-negro-med": {
    id: "nq69Wlkm_n4",
    title: "Receta de arroz negro mediterráneo - Arroz negro",
    credit: "Spain on a Fork",
  },
  "arroz-pollo-med": {
    id: "FB8-3o9Eh5Q",
    title: "Mediterranean chicken with aromatic rice (pollo Mediterráneo con arroz aromático)",
    credit: "",
  },
  "atun-med": {
    id: "WcvWDNvqrA0",
    title: "GRILLED TUNA with garlic and parsley 🐟 How to make grilled tuna",
    credit: "Rico Rico Recetas",
  }, // más cercano: Atún a la plancha mediterráneo receta
  "atun-tomate-med": {
    id: "JRY5obPKPzo",
    title: "Atún con Salsa de Tomate | Receta MUY FÁCIL",
    credit: "Platos Fáciles con Tamara",
  },
  "avgolemono": {
    id: "d-FnO1Wl_zU",
    title: "The Greek rice and chicken soup that will change your life (Avgolemono)",
    credit: "Diegodoal",
  },
  "baba-ganoush": {
    id: "zAaohk-U8Mg",
    title: "Como hacer menú fácil y económico. BABA GANOUSH, POLLO PICANTE THAI, TARTA DE QUESO.",
    credit: "La Cocina Rebelde",
  },
  "berenjena-med": {
    id: "hnR54Kyb8Us",
    title: "Berenjenas asadas a la plancha",
    credit: "Andalucía Videorecetas",
  },
  "berenjena-rellena-med": {
    id: "aP9DKzmc-ZE",
    title: "Cómo Hacer Berenjenas Rellenas de Carne Picada. Receta Fácil y Deliciosa",
    credit: "Platos Fáciles con Tamara",
  },
  "brochetas-camaron-med": {
    id: "bQu-BwiDsTY",
    title: "BROCHETAS DE CAMARÓN",
    credit: "En Mi Cocina Feliz",
  },
  "brochetas-med": {
    id: "9vV_WTUbFZg",
    title: "Brochetas Mediterráneas | MARILYN MILES",
    credit: "Recetas de la Master",
  },
  "calabacin-relleno-med": {
    id: "zQE62cASIfM",
    title: "Calabacines rellenos ¡Tremendos de sabor!",
    credit: "Y hoy qué comemos",
  },
  "calamares-med": {
    id: "vBLpfj0ilkw",
    title: "Calamares a la plancha: todos los trucos para que te queden tiernos",
    credit: "Las Recetas de MJ",
  },
  "cordero-med": {
    id: "u2wGXokBBoQ",
    title: "Cordero Asado al estilo Aranda de Duero",
    credit: "La Cocina Del Sur",
  },
  "cuscus-pollo": {
    id: "n_jFQTjJDqo",
    title: "CUSCÚS con Pollo y Verduras I Receta Fácil 😋😋",
    credit: "El Mundo En Recetas",
  },
  "cuscus-verduras": {
    id: "n_jFQTjJDqo",
    title: "CUSCÚS con Pollo y Verduras I Receta Fácil 😋😋",
    credit: "El Mundo En Recetas",
  },
  "dolmas": {
    id: "x2e8z4o4fp0",
    title: "CABBAGE DOLMA | RECIPE",
    credit: "Aisha",
  },
  "ensalada-cuscus": {
    id: "IRtNTPadzd8",
    title: "Receta fácil de ensalada de cuscús con limón y hierbas",
    credit: "Inspired Taste",
  },
  "ensalada-fattoush-med": {
    id: "Xb87zKAb_XY",
    title: "Grilled Chicken Fattoush Salad",
    credit: "Cooking Room",
  },
  "ensalada-griega": {
    id: "KR_E41zhzq8",
    title: "Ensalada Griega | Receta de ensalada ✅",
    credit: "LA COCINA DE LILA",
  },
  "ensalada-griega-pollo": {
    id: "cG0HLj4G3Ys",
    title: "Ensalada Griega de pollo",
    credit: "USAPEEC MÉXICO",
  },
  "ensalada-lentejas-med": {
    id: "sBfXW4nPJI8",
    title: "Receta de ensalada mediterránea de lentejas | Receta de ensalada vegana",
    credit: "The Mediterranean Dish",
  },
  "ensalada-nicoise-med": {
    id: "ECR7K4RVR2c",
    title: "Salad Niçoise, authentic Niçoise style | The world's most famous salads",
    credit: "Las Recetas de MJ",
  },
  "ensalada-quinoa-med": {
    id: "fYNCm7zHM3o",
    title: "Mediterranean-Style Quinoa Salad",
    credit: "",
  },
  "espinacas-garbanzos": {
    id: "MOAn1LhMJtQ",
    title: "Cómo hacer espinacas con garbanzos (espinacas y garbanzos al estilo andaluz)",
    credit: "America's Test Kitchen",
  },
  "falafel-wrap": {
    id: "u5E_KvmRT1Y",
    title: "LEBANESE  FALAFEL RECIPE + FALAFEL SANDWICH WRAPS for £6.50 | + Salad Boxes | at Round Falafel",
    credit: "Travels in India, London & the UK",
  },
  "fattoush": {
    id: "uhuK5AM95Yc",
    title: "FATTOUSH | Ensalada árabe fresca, crujiente y con historia",
    credit: "Maher Nowfal",
  },
  "garbanzos-med": {
    id: "z49OXCgjFMU",
    title: "¡Prepara este GUISO nutritivo de GARBANZOS con ESPINACAS, que a TODOS les encantara!",
    credit: "Cecilia Tupac",
  },
  "garbanzos-tomate-med": {
    id: "2jdtKzi1G5A",
    title: "Garbanzos con tomate, el guiso de legumbre que nunca falla",
    credit: "Cocinatis",
  },
  "gazpacho-med": {
    id: "zlaBp5wVCHA",
    title: "Gazpacho Verde, Gamba Blanca de Huelva y Sushi Mediterráneo | Nunca has probado un gazpacho así",
    credit: "Recetas de Cocina  | JRF Chef",
  },
  "huevos-med": {
    id: "kxdMfVHgRQ4",
    title: "Desayuno Exquisito: Huevos Revueltos con Espinacas y Queso Feta | Receta Fácil y Llena de Sabor",
    credit: "Mundo de Sabores",
  },
  "hummus-bowl": {
    id: "LhbwgtPGbek",
    title: "Mediterranean Hummus Bowl with EFI-certified Ingredients",
    credit: "Equitable Food Initiative (EFI)",
  },
  "hummus-pollo-med": {
    id: "4YnRp6bz1ic",
    title: "POLLO AL HUMMUS (salsa de garbanzo)",
    credit: "Mexa Taste",
  },
  "kebab-med": {
    id: "b3deVuOojf0",
    title: "DABIZ MUÑOZ | Durum KEBAB de POLLO de corral con aromas del Mediterráneo y SALSA de YOGUR griego",
    credit: "EntreComandas",
  },
  "labneh-med": {
    id: "K-rjy81vNA0",
    title: "Receta de Jocoque o Labneh, acompaña verduras, platillos, entradas deliciosas - PASIÓN A LA PARRILLA",
    credit: "Pasión a la Parrilla",
  },
  "lentejas-med": {
    id: "iYRmFfM_UbY",
    title: "#Lentejas estilo mediterraneo, deliciosas 😋 #Lentils  Mediterranean stile #lentejas #lentils#cooking",
    credit: "cocinando y mas, con ceci allison",
  },
  "lubina-med": {
    id: "SPIXJDWEWew",
    title: "Lubina al horno con limón y hierbas 🍋🐟 | Jugosa, fácil y mediterránea",
    credit: "cookingwithdaviz10",
  },
  "med-arroz-garbanzos": {
    id: "9fmMSx5V5Zw",
    title: "ARROZ ÁRABE DORADO con Garbanzos Crujientes | Receta Fácil y Espectacular",
    credit: "Maher Nowfal",
  },
  "med-berenjena-tomate": {
    id: "YyZv7AGV2c0",
    title: "Berenjenas con tomate, una receta mediterránea multiuso | EL COMIDISTA",
    credit: "El Comidista en EL PAÍS",
  },
  "med-ensalada-tomate-pepino": {
    id: "SpI3QF_Iauc",
    title: "Ensaladas: Receta de ensalada de pepino, tomate y aguacate - Natasha's Kitchen",
    credit: "Natashas Kitchen",
  },
  "med-pescado-aceitunas": {
    id: "kIzxjmqODkk",
    title: "Pescado con Aceitunas",
    credit: "Alma de la cocina",
  },
  "med-pollo-limon-oregano": {
    id: "iMYXDpieJOU",
    title: "LEMON CHICKEN WITH OREGANO",
    credit: "LO MEJOR DEL RINCON DE MI COCINA",
  },
  "med-sopa-garbanzos": {
    id: "Abxz7c_oYAA",
    title: "¡Coma sopa de garbanzos cada 3 días para la cena y perderá peso rápidamente!",
    credit: "Essen Kochen",
  },
  "med-yogur-pepino": {
    id: "SKpgrRE3OmA",
    title: "SALSA GRIEGA de YOGUR y PEPINO - Receta salsa Tzatziki",
    credit: "2 Bocados",
  },
  "mejillones-med": {
    id: "Np6FWbGCYB4",
    title: "Mejillones al vapor con limón y ajos, muy rico y fácil de preparar 😋 👍💯",
    credit: "cocinando_consalud",
  },
  "merluza-med": {
    id: "b_iXdgCg4f8",
    title: "¡Te encantará la merluza si la cocinas así! Cocina mediterránea #receta #merluza",
    credit: "Casserola club",
  }, // más cercano: Merluza a la plancha mediterránea receta
  "moussaka": {
    id: "ox2z47X18A4",
    title: "Moussaka, the authentic Greek lasagna",
    credit: "",
  },
  "paella-med": {
    id: "Afvm_evkZbg",
    title: "SEAFOOD PAELLA recipe Tabarca Island Mediterranean Jewel!",
    credit: "Los ARROCES de CHEF",
  }, // más cercano: Paella de mariscos mediterránea receta
  "pastitsio": {
    id: "9kJjmQqGPmc",
    title: "Pastitsio - Greek pasta bake",
    credit: "RecipeTin Eats",
  },
  "pescado-griega": {
    id: "PWpEpesKXBs",
    title: "Filete de pescado ala Griega",
    credit: "Chef alex perez",
  },
  "pescado-limon-med": {
    id: "QMmQ3xEZLxE",
    title: "PESCADO AL LIMÓN 🍋 WOW SALSA CREMOSA!!! RÁPIDA Y ECONÓMICA con menos de $5.00 dólares",
    credit: "Fuego en La Cocina",
  },
  "pita-atun-med": {
    id: "wbF0teXvYIo",
    title: "Best Tuna Pita Sandwich | Easy & Healthy",
    credit: "Mama Boi's Kitchen",
  },
  "pita-falafel": {
    id: "EiZzxGP99h4",
    title: "Falafel con salsa de yogur en pan de pita - Recetas Garden Gourmet",
    credit: "Nestlé Cocina España",
  },
  "pita-hummus-med": {
    id: "ygFErOfHWDY",
    title: "Receta de hummus y pan pita Made-SIMPOL na | CONCLUSIÓN | CHEF TATING",
    credit: "",
  },
  "pita-pollo-med": {
    id: "8ZSn93FhzxI",
    title: "El mejor souvlaki de pollo casero en pita",
    credit: "Letscookolet",
  },
  "pollo-aceitunas": {
    id: "2U0fuu3azFQ",
    title: "Si tienes POLLO Y ACEITUNAS prepáralo así y te encantara el resultado fácil de hacer y riquísimo",
    credit: "Recettes icram",
  },
  "pollo-griego": {
    id: "VPBFQW07gxk",
    title: "POLLO GRIEGO",
    credit: "Vera  Kitchen International",
  },
  "pollo-limon-griego": {
    id: "fE3YC4txOiE",
    title: "Pollo asado al limón y orégano estilo griego  :D",
    credit: "Easy Home Cooking With Desirée",
  },
  "pollo-oregano-med": {
    id: "DjRYKq1GGFE",
    title: "My special oregano chicken recipe - Easy and economical recipe | Sonqu",
    credit: "SONQU",
  },
  "pollo-pisto": {
    id: "g3cNZxDyqiQ",
    title: "PURA VERDURA Y MIMO: ASÍ SE HACE EL PISTO (con pollo y huevo) - ft. Dalmau",
    credit: "Paulina Cocina",
  },
  "pollo-tomate-med": {
    id: "KiF5a5O5ulk",
    title: "Chicken with tomato, simple, quick and delicious",
    credit: "Anna recetasfaciles",
  },
  "pulpo-med": {
    id: "ah_VjTFPc8Y",
    title: "DELICIOSO PULPO FRITO AL LIMON l COCINA FACIL 101",
    credit: "Cocina Facil 101",
  }, // más cercano: Pulpo a la plancha con limón
  "res-griega": {
    id: "UtUPx8feORI",
    title: "Mejor Souvlaki de Carne Frita Griega - Receta Fácil y Delicious",
    credit: "World Recipes - Espanol",
  },
  "res-oregano-med": {
    id: "bgPeNShOwho",
    title: "Receta para preparar filete de res con salsa de orégano y jitomate. Receta de filete de res",
    credit: "Imagen Entretenimiento",
  },
  "salmon-limon-med": {
    id: "bHepJyPSPoI",
    title: "Salmón en salsa de ajo y limón",
    credit: "",
  },
  "salmon-med": {
    id: "9zWCfd_X2zw",
    title: "Salmón al limón y ajo con sabores mediterráneos (Receta) | El Plato Mediterráneo",
    credit: "The Mediterranean Dish",
  },
  "sardinas-med": {
    id: "WvP0FFceEAs",
    title: "Sardinas a la Plancha. Trucos para la Receta de Sardinas. Grilled sardines, sarde alla griglia",
    credit: "ARBUR VLOGS",
  },
  "shakshuka-med": {
    id: "-ZPeMbavO6Y",
    title: "🍳 Shakshuka ¡La Receta Considerada un \"Tesoro\" del Medio Oriente!",
    credit: "Food and Glory | Recetas fáciles",
  },
  "shawarma-pollo-med": {
    id: "o2qIq9Y9wPU",
    title: "Como hacer SHAWARMA DE POLLO + SALSA DE AJO | simple y original",
    credit: "Maher Nowfal",
  },
  "sopa-lentejas-med": {
    id: "q7zDYxlNRSs",
    title: "Esta antigua sopa mediterránea es más saludable que muchas recetas modernas.",
    credit: "Einfach leckere Rezepte",
  }, // más cercano: Sopa de lentejas mediterránea receta
  "sopa-tomate-med": {
    id: "NOOswshTshE",
    title: "Sopa mediterránea de jitomate. ¡Una delicia súper fácil y económica!",
    credit: "Cocina creativa vegetariana",
  }, // más cercano: Sopa de tomate mediterránea receta
  "sopa-verduras-med": {
    id: "q7zDYxlNRSs",
    title: "Esta antigua sopa mediterránea es más saludable que muchas recetas modernas.",
    credit: "Einfach leckere Rezepte",
  }, // más cercano: Sopa de verduras mediterránea receta
  "souvlaki-cerdo": {
    id: "SxR0afWbgZk",
    title: "Souvlaki de cerdo griego | Akis Petretzikis",
    credit: "Akis Petretzikis",
  },
  "souvlaki-pollo": {
    id: "8ZSn93FhzxI",
    title: "El mejor souvlaki de pollo casero en pita",
    credit: "Letscookolet",
  },
  "souvlaki-res": {
    id: "tvz9YMPf9oQ",
    title: "Cómo preparar souvlaki de res !!!",
    credit: "BASANT",
  },
  "spanakopita": {
    id: "-d06PztPZ8U",
    title: "Spanakopita (Greek Spinach Feta Pie with Filo Pastry)",
    credit: "RecipeTin Eats",
  },
  "tabule": {
    id: "2XR7ewZfEi8",
    title: "Receta de tabbuleh o tabule | 🥗 Ensalada de comida Libanesa original",
    credit: "Kitchen Noob | by Amir",
  },
  "tortilla-calabacin-med": {
    id: "8BQnULag4zU",
    title: "Tortilla de calabacines. 100% vegetariana y riquísima!",
    credit: "Cocina al grano. Vídeos express",
  }, // más cercano: Tortilla de calabacín mediterránea receta
  "tortilla-espanola-med": {
    id: "THkedZNqAyU",
    title: "Cómo hacer la tortilla de patatas perfecta",
    credit: "EL PAÍS",
  },
  "yogur-griego-bowl": {
    id: "fnyvSlvMRQ4",
    title: "Desayuno Rico: Tazon de Yogur griego 🥣Yummy breakfast: Greek yogurt bowl 🥣 #desayuno #breakfast",
    credit: "The Prickly Ones by YanaWhelan",
  },
  // Tailandeses (65: 54 exactos, 11 más cercanos).
  "arroz-frito-th": {
    id: "MYdB_I6SYy0",
    title: "Arroz frito con pollo estilo Thai - Easy Thai Chicken Fried Rice Recipe l Kwan Homsai",
    credit: "Kwan Homsai",
  }, // más cercano: Arroz frito tailandés receta
  "arroz-pina-th": {
    id: "3uXS46NpmJg",
    title: "Cómo hacer arroz con piña- receta fácil y rápida",
    credit: "El Sabor de Mamá",
  },
  "ensalada-th": {
    id: "lE5WCRKv_O0",
    title: "Ensalada tailandesa de ternera 🧡 Cocinatis",
    credit: "Cocinatis",
  },
  "gaeng-keow": {
    id: "yXgSnvr_2ns",
    title: "How To Make Thai Green Curry Paste | Gaeng Keow Wan | Authentic Family Recipe #10",
    credit: "World of Thai Food",
  }, // más cercano: Gaeng keow wan de tofu
  "gaeng-som": {
    id: "LU3dRxuFG1o",
    title: "Thai Sour Curry Recipe (Gaeng Som) - Hot Thai Kitchen",
    credit: "Pailin's Kitchen",
  },
  "gai-pad-med": {
    id: "UsUGGwmApbo",
    title: "Receta PERFECTA de pollo con anacardos al estilo tailandés (Gai Pad Med Mamuang)",
    credit: "Nin is Cooking",
  },
  "hoi-tod": {
    id: "XPiEMPP2JHM",
    title: "THAI CRISPY MUSSEL PANCAKE (Hoi Tod) | Thai Street Food",
    credit: "",
  },
  "kai-yang": {
    id: "irM4I8MDEUQ",
    title: "Thai kai yang  (Thai Grilled chicken) By Global Chef Shyam  grilled chicken BBQ chicken",
    credit: "Global Chef Shyam",
  },
  "khao-man-gai": {
    id: "qne3CEh17Bc",
    title: "How to make Khao Man Gai by Nong's Khao Man Gai, Portland OR",
    credit: "Nongs",
  },
  "khao-niao": {
    id: "M1djupdK4AM",
    title: "La Cocina del chef: Pad thai, khao niao mamuang",
    credit: "Teleamazonas Ecuador",
  }, // más cercano: Khao niao con pollo receta
  "khao-pad-sap": {
    id: "D4QrszAbaGk",
    title: "🔴 Cómo hacer arroz frito con 🍍piña🍍 Tailandés 🇹🇭 KHAO PAD SAPAROD (ข้าวผัดสับปะรด)",
    credit: "Sabor Asia TV",
  }, // más cercano: Khao pad sapparot receta
  "khao-soi": {
    id: "vH6snHMonOs",
    title: "Khao Soi, the most authentic Thai curry",
    credit: "Diegodoal",
  },
  "larb-pollo": {
    id: "NfdSH63t-Tk",
    title: "Cómo hacer: El MEJOR pollo Laab/Larb",
    credit: "feedthepudge",
  },
  "larb-res": {
    id: "3trh0Mf05Fs",
    title: "Larb de ternera de Phoebe Lapine | con Greatist",
    credit: "Beef. It's What's For Dinner",
  },
  "nam-tok": {
    id: "iJo0_RPdwV8",
    title: "Ensalada tailandesa de ternera picante a la parrilla - Nam Tok Neua | Thai Girl in the Kitchen",
    credit: "Thai Girl in the Kitchen",
  },
  "pad-kra-pao-pollo": {
    id: "mDsVSww0mMY",
    title: "Spicy Thai Basil Chicken Stir Fry - keto, paleo, gluten free | Pad Kra Pao Gai | One Pan Meal",
    credit: "Keto Meals and Recipes",
  },
  "pad-kra-pao-res": {
    id: "28nfxlyFV68",
    title: "The Best Thai Basil Beef in 15 Minutes (Pad Kra Pao)",
    credit: "Aaron and Claire",
  },
  "pad-see-ew-pollo": {
    id: "Kj3RHO7EArU",
    title: "Chicken Pad See Ew Recipe | Broad Rice Noodles Fried With Soy Sauce | Serious Healthiness",
    credit: "Serious Healthiness",
  },
  "pad-see-ew-res": {
    id: "mWmpfEi8ww0",
    title: "Easy Beef Pad See Ew | Thai Stir-Fried Rice Noodles (20 Minutes!)",
    credit: "Mon's Easy Kitchen",
  },
  "pad-see-ew-tofu": {
    id: "M1DdNTUzC0k",
    title: "Pad See Ew Tofu in cooking class",
    credit: "Paula Nielsen",
  },
  "pad-thai-camaron": {
    id: "fwV9CKgyFwI",
    title: "Pad thai de camarones",
    credit: "Neptuno Alimentos Del Mar",
  },
  "pad-thai-pollo": {
    id: "F9ZeZnMKdhU",
    title: "How to prepare Chicken Pad Thai | Quick and easy recipe",
    credit: "SoYui",
  },
  "pad-thai-res": {
    id: "J84wvzflGHw",
    title: "How to make beef Pad Thai? Fanny Lu teaches you | In the kitchen with | El Espectador",
    credit: "El Espectador",
  },
  "pad-thai-tofu": {
    id: "Zv0UI28j8xQ",
    title: "PAD THAI con tofu I Petitchef",
    credit: "Petitchef.es",
  },
  "pad-woonsen": {
    id: "Amd2NR0n0WQ",
    title: "Thai Glass Noodle Stir-Fry (Pad Woon Sen) - Hot Thai Kitchen",
    credit: "Pailin's Kitchen",
  },
  "pescado-th": {
    id: "hwPgPxK4D_o",
    title: "Prepara este pescado al vapor tailandés SIN vaporera | Pescado al vapor tailandés con lima y ajo",
    credit: "Marion Grasby",
  },
  "pla-muk": {
    id: "3BKKpOLPAZo",
    title: "Grilled Dried Squid With Sweet Chilli Sauce | Thai Street Food | Jomtien Beach | Pla Muk yang",
    credit: "Exotic Street Food",
  },
  "pla-neung": {
    id: "ZvGbcKXZBLg",
    title: "Steamed Fish w/ Lime | Pla Neung Manao--Hot Thai Kitchen! ปลากะพงนึ่งมะนาว",
    credit: "Pailin's Kitchen",
  },
  "pollo-coco-th": {
    id: "pONkGOeeXBM",
    title: "POLLO AL COCO CON MANGO & CHIPOTLE - Recetas fáciles Pizca de Sabor",
    credit: "Pizca de Sabor Recetas",
  },
  "rollos-th": {
    id: "AZuStdJZzAk",
    title: "Rollitos de langostinos estilo Thai - Thai Crispy Shrimp Spring Rolls Recipe l Kwan Homsai",
    credit: "Kwan Homsai",
  }, // más cercano: rollos con tailandeses receta
  "sai-oua": {
    id: "htuKAFYx460",
    title: "SAI OUA - The Making of SAI OUA – a seriously tasty herb filled SAUSAGE Northern Thailand",
    credit: "Backyard Chef",
  },
  "satay-pollo": {
    id: "VM0-ZUBU7XU",
    title: "Como hacer Pollo Satay estilo Thai \"Kai Satay\" (ไก่สะเต๊ะ)",
    credit: "Kwan Homsai",
  },
  "satay-res": {
    id: "x9m480YEPUA",
    title: "Salteado de ternera con salsa satay | Jugoso y tierno salteado de ternera y verduras",
    credit: "Cook! Stacey Cook",
  },
  "som-tam": {
    id: "lW2FwotxY2k",
    title: "Authentic Green Papaya Salad (Som Tam) - Somtam",
    credit: "Kwan Homsai",
  },
  "som-tam-pollo": {
    id: "WbBTdH6BfpY",
    title: "Leftover Roast Chicken? Make This Thai Som Tam-Inspired Salad in 15 Minutes!",
    credit: "School of Wok",
  },
  "sopa-th": {
    id: "xWMXeUaw4fI",
    title: "Sopa de noodles con costilla de cerdo - Thai Noodle Soup With Pork Ribs Recipe",
    credit: "Kwan Homsai",
  }, // más cercano: Sopa tailandesa de fideos receta
  "th-arroz-jazmin": {
    id: "5D8bCi59x-Y",
    title: "Como hacer Arroz Jazmine rapido Y Fazil!!",
    credit: "Cocinando con Maribella",
  }, // más cercano: Arroz jazmín con res receta
  "th-camaron-coco": {
    id: "UlL6v4qTXCA",
    title: "CAMARONES AL COCO | ALE DE NAVA",
    credit: "Alejandra de Nava",
  },
  "th-curry-amarillo-camaron": {
    id: "JoL4JO6kt6c",
    title: "Ep:55 Langostinos salteado con curry amarillo/Kung pad pong kraree thai#phacocinathaienmadrid",
    credit: "Pha Cocina Thai En Madrid",
  }, // más cercano: Curry amarillo de camarón receta
  "th-curry-amarillo-pollo": {
    id: "Azu8jaO6Ym4",
    title: "Pollo con curry Tailandés (Curry amarillo) - \"Kaeng Kari Kai\"",
    credit: "Kwan Homsai",
  },
  "th-curry-amarillo-res": {
    id: "Db0xL5DaBD4",
    title: "[RECETA] Curry amarillo de pollo con leche de coco y pasas",
    credit: "Soy Vital",
  }, // más cercano: Curry amarillo de res receta
  "th-curry-massaman-camaron": {
    id: "ufPspReaowY",
    title: "🔴 ¡Aprende a preparar el delicioso Curry Massaman Thai ¡Es una Experiencia!",
    credit: "Sabor Asia TV",
  }, // más cercano: Curry massaman de camarón receta
  "th-curry-massaman-pollo": {
    id: "PFlmVW9Ljwg",
    title: "Curry Massaman de Pollo en 30 Minutos",
    credit: "El Mundo Eats",
  },
  "th-curry-massaman-res": {
    id: "4IZz9SdDf3Q",
    title: "Thai Curry - Thai Massaman Curry: Thai Food (Beef Massaman Curry)",
    credit: "Kwan Homsai",
  },
  "th-curry-panang-camaron": {
    id: "hCdm8U0JDVU",
    title: "Panang Curry Shrimp",
    credit: "Zadinh",
  },
  "th-curry-panang-pollo": {
    id: "K49caLnpgrQ",
    title: "Thai Panang Curry Recipe With Chicken (using store bought curry paste)",
    credit: "Currytrail",
  },
  "th-curry-panang-res": {
    id: "27ryBFN7_go",
    title: "Panang Curry Beef Recipe พะแนงเนื้อ - Thai Recipes - Hot Thai Kitchen",
    credit: "Pailin's Kitchen",
  },
  "th-curry-rojo-camaron": {
    id: "BGNMbE5u6p8",
    title: "Camarones en curry rojo",
    credit: "Rafael CHT",
  },
  "th-curry-rojo-pollo": {
    id: "QTAr5kLHaa0",
    title: "🔴 Curry rojo de pollo al estilo Thai 🍛",
    credit: "Sabor Asia TV",
  },
  "th-curry-rojo-res": {
    id: "57f5W20vJlQ",
    title: "Curry Rojo con carne de res a mi estilo",
    credit: "Gretel sin Hansel",
  },
  "th-curry-tofu": {
    id: "J2atubCFOxc",
    title: "Pak choi con Tofu al Curry Rojo. Alegra la vida. Vegano.",
    credit: "CONSCIENCIA VEGANA",
  },
  "th-curry-verde-camaron": {
    id: "KZW19xIyR_Q",
    title: "Curry verde de Camarones",
    credit: "Imagen Entretenimiento",
  },
  "th-curry-verde-pollo": {
    id: "6_Fy8QKO01M",
    title: "Curry verde tailandés con pollo | Receta fácil de curry verde",
    credit: "Khin's Kitchen",
  },
  "th-curry-verde-res": {
    id: "U8pS4ObCmX8",
    title: "CURRY TAILANDÉS VERDE DE RES PICANTE - Cómo prepararlo",
    credit: "Greg's Kitchen",
  },
  "th-ensalada-papaya": {
    id: "ftm3tjYXPys",
    title: "Ensalada de Papaya Verde  subtitulado español - Papayas From Mexico",
    credit: "PAPAYAS FROM MEXICO",
  },
  "th-pollo-mango": {
    id: "p5oO1zAq_c0",
    title: "Chicken in mango sauce. The easiest and most delicious!!",
    credit: "Hazlo tu mismo",
  },
  "th-sopa-pollo-coco": {
    id: "uGPK5l5OxhU",
    title: "Sopa de pollo con leche de coco: un giro exótico a un clásico. ¡Aprende a prepararla!",
    credit: "John Motta",
  },
  "th-tofu-lemongrass": {
    id: "85BYUQhtpfo",
    title: "El tofu con limoncillo MÁS FÁCIL (receta vegana de 20 minutos)",
    credit: "Veggie Anh",
  },
  "tod-mun": {
    id: "aMD3MLJRV38",
    title: "Thai Fish Cakes Recipe (Tod Mun Pla) ทอดมันปลา - Hot Thai Kitchen!",
    credit: "Pailin's Kitchen",
  },
  "tom-kha-gai": {
    id: "qQ_G0LVzaCI",
    title: "If You Can Only Make ONE Dish, Make Tom Kha Gai",
    credit: "Pailin's Kitchen",
  },
  "tom-kha-tofu": {
    id: "gkgz7rXkeSE",
    title: "Tom Kha de tofu: una sopa tailandesa vegetariana de leche de coco",
    credit: "Thai Caliente",
  },
  "tom-yum-camaron": {
    id: "hW2eNV9p9ik",
    title: "Sopa de Camarones Tailandesa Tom Yum Goong",
    credit: "sbenedettot",
  },
  "tom-yum-pollo": {
    id: "LcxLAB18TNY",
    title: "Easy TOM YUM CHICKEN Soup Recipe",
    credit: "Pailin's Kitchen",
  },
  "yam-nua": {
    id: "AvZ8RMcEedM",
    title: "Cómo preparar ensalada tailandesa de res picante - Yum Neua | Comida tailandesa auténtica | Recet...",
    credit: "World of Thai Food",
  },
  "yam-wunsen": {
    id: "5tQCCjbFJO4",
    title: "Receta de ensalada tailandesa de fideos de cristal (Yum Woon Sen) por CiCi Li",
    credit: "CiCi Li, Asian Home Cooking",
  }, // más cercano: Yam wunsen receta
  // Estadounidenses (84: 79 exactos, 5 más cercanos).
  "alitas-bbq": {
    id: "UKG4E28gNec",
    title: "Alitas BBQ Que te encantará 🍗💯🔥¡Receta rápida y fácil!",
    credit: "Zona Apetito",
  }, // más cercano: Alitas barbecue receta
  "alitas-buffalo": {
    id: "TpaJ0RJsqts",
    title: "Alitas de Pollo Picantes Buffalo. Buffalo Wings",
    credit: "Jauja Cocina Mexicana",
  },
  "alitas-limon": {
    id: "2sunG2SgBwY",
    title: "Como hacer alitas de pollo con limón y pimienta",
    credit: "Kitchen Noob | by Amir",
  },
  "alitas-miel": {
    id: "jC2uYE-tI6Y",
    title: "Alitas de Pollo en Salsa de Mostaza y Miel | Cocina con Nosotros | KWA EN VIVO",
    credit: "KWA",
  },
  "alitas-teriyaki": {
    id: "IiMhE4-UTvo",
    title: "ALITAS DE POLLO EN SALSA TERIYAKI | Fáciles y Deliciosas",
    credit: "SONQU",
  },
  "aros-cebolla": {
    id: "TqcRccCQ7CU",
    title: "AROS DE CEBOLLA CON   POLLO",
    credit: "La Cocina de Guille",
  },
  "avena-us": {
    id: "--2sNMMCOKA",
    title: "4 BOWLS DE AVENA CON FRUTAS  //  (RECETA COMPLETA)",
    credit: "Cocina Delirante",
  },
  "bagel-salmon": {
    id: "db-CDWb5Nc8",
    title: "Bagel Con Salmón listo en 5 Minutos | Desayuno Delicioso y Facil | Ep. 78 - Antojitos de Arnie",
    credit: "Antojitos de Arnie",
  },
  "blt": {
    id: "ngfXt3fV7WM",
    title: "How to Make the Best BLT Sandwich | Easy Bacon, Lettuce, and Tomato Sandwich Recipe",
    credit: "Sweet y Salado",
  },
  "bowl-buddha": {
    id: "3zfnoVLxx6k",
    title: "Buddha bowl | 3 delicious and healthy ideas",
    credit: "Witty Lemon",
  },
  "bowl-poke": {
    id: "CgW1Wz9i3IE",
    title: "2 Easy Poke Bowl Ideas",
    credit: "Cocina con Coqui",
  },
  "burrito-us": {
    id: "W0KLEqZPDU8",
    title: "🔴The Best Delicious Chicken Burritos |Chicken Burrito 🌯 Easy Recipe|",
    credit: "",
  },
  "cerdo-asado-us": {
    id: "ZOx77OgWLI8",
    title: "😋 CERDO ASADO al Horno MUY Fácil ► Queda SÚPER Crujiente y Jugoso",
    credit: "Receta Cubana",
  },
  "chili-carne": {
    id: "XQf2gSl90hU",
    title: "Chili con carne: the jewel of Tex-Mex cuisine",
    credit: "",
  },
  "chili-pollo": {
    id: "sBv83VQBSH4",
    title: "Chili de pollo blanco fácil (receta para estufa)",
    credit: "Natashas Kitchen",
  },
  "clam-chowder": {
    id: "THEm_DyJPxE",
    title: "Creamy Clam Chowder Recipe",
    credit: "Preppy Kitchen",
  },
  "club-sandwich": {
    id: "Iwsp-FNnfeg",
    title: "¡Éxito en Ventas Desde 1894! Delicioso Sándwich Club o Clubhouse Sandwich de pollo (VIPS)",
    credit: "Food and Glory | Recetas fáciles",
  },
  "costillas-bbq-us": {
    id: "boiHSX3A4Wo",
    title: "Costillas BBQ en Horno! | La Capital",
    credit: "La Capital",
  }, // más cercano: Costillas barbecue receta
  "ensalada-atun-us": {
    id: "mtyfxC_wSI0",
    title: "Mi Ensalada de Atún Favorita del Camarógrafo",
    credit: "Jauja Cocina Mexicana",
  },
  "ensalada-cesar-us": {
    id: "e44P399uw7Q",
    title: "Ensalada César con pollo ¡Saludable y buenísima!",
    credit: "Orielo’s Kitchen. Recetas sin lactosa",
  },
  "ensalada-cobb": {
    id: "z_DwkU8hues",
    title: "Como hacer Ensalada Cobb Receta casera fácil de hacer paro a paso - Recetatube",
    credit: "recetatube",
  },
  "ensalada-fruta-us": {
    id: "4lXBION9ngg",
    title: "Ensalada De Fruta Fresca",
    credit: "Los Wiggles - The Wiggles en Español",
  },
  "ensalada-lentejas-us": {
    id: "jr2rtUDZcws",
    title: "Ensalada de Lentejas para Perder Peso Rápidamente",
    credit: "LA COCINA DE LILA",
  },
  "ensalada-pasta-us": {
    id: "QHxKbJXChrY",
    title: "The Most Delicious & Easy-to-Make PASTA SALADS",
    credit: "Pizca de Sabor Recetas",
  },
  "ensalada-quinoa-us": {
    id: "HeGPXDLVjeI",
    title: "Ensalada de Quinoa. Muy sencilla!",
    credit: "",
  },
  "ensalada-southwest": {
    id: "vxY4s0VGXQc",
    title: "Southwestern Salad With Avocado Dressing",
    credit: "Tasty",
  },
  "ensalada-waldorf": {
    id: "cxzg6aywpso",
    title: "COMO PREPARAR ENSALADA WALDORF FACIL Y RÁPIDA | ENSALADA NAVIDEÑA | ACOMER.PE",
    credit: "A comer",
  },
  "filete-res-us": {
    id: "cnqb3p2yZ5c",
    title: "¿Cómo limpiar y cortar un filete de res? Técnicas y secretos de chef 🔪 🥩 | Aprende Institute",
    credit: "Aprende Institute",
  },
  "grilled-cheese": {
    id: "FRkTSEd54-M",
    title: "How to Make a Classic Grilled Cheese Sandwich",
    credit: "Chef Tyler",
  },
  "gumbo": {
    id: "BfNbmN5zcsM",
    title: "Gumbo: Cajun Cooking",
    credit: "Las Recetas de MJ",
  },
  "hamburguesa-bbq": {
    id: "X-chnnrsKfU",
    title: "Amish Baked BBQ Burgers ~ Oven Baked Barbecue Hamburger Recipe",
    credit: "Tess Cooks 4u",
  },
  "hamburguesa-doble": {
    id: "rkVhyFms9JA",
    title: "Hamburguesa Doble diferente a lo Tradicional | Abelca",
    credit: "Abelca",
  },
  "hamburguesa-hawaiana": {
    id: "xWOd9XrJzyk",
    title: "Hamburguesas HAWAIANAS - Lo Sabroso esta en la CARNE - llenas de Sabor para SORPRENDER a Tu Familia",
    credit: "Cocina Con Gabby",
  },
  "hamburguesa-pavo": {
    id: "rjxSLDyBIBI",
    title: "Hamburguesas de Pavo | La Capital",
    credit: "",
  },
  "hamburguesa-pescado": {
    id: "UP-SIEq-GvY",
    title: "Perfect Fish Burger!",
    credit: "Chez Marnie - Marina Rodríguez",
  },
  "hamburguesa-pollo": {
    id: "FGnBC6PaJOc",
    title: "COMO HACER HAMBURGUESAS DE POLLO | RECETA RAPIDA Y FACIL",
    credit: "Cecilia Tupac",
  },
  "hamburguesa-queso": {
    id: "amvC9Xs9sko",
    title: "¡¡LA FAMOSA HAMBURGUESA CON QUESO DERRETIDO!!",
    credit: "Coreano Vlogs",
  },
  "hamburguesa-tocino": {
    id: "sCialN0WrN8",
    title: "Hamburguesa del futuro con tocino, rellena de chedar para guapos",
    credit: "CHEF TOÑO MENDEZ",
  },
  "hamburguesa-vegetariana": {
    id: "XHKJfH7f468",
    title: "¿Hamburguesas Vegetarianas Sin Carne? Hoy es el Día Para Probarlas",
    credit: "Jauja Cocina Mexicana",
  },
  "hash-browns": {
    id: "QiAMav0JVpE",
    title: "HASH BROWN CON HUEVO // Best Breakfast Ever! Hash Brown with Overeasy Egg",
    credit: "Mimicita's Kitchen",
  },
  "hot-dog": {
    id: "18sd1wEHdH0",
    title: "Estos SI son Hot Dogs Caseros | La Capital",
    credit: "La Capital",
  },
  "hot-dog-pollo": {
    id: "gygK-MYXHxY",
    title: "Chicken Hot Dog Recipe | How To Make Chicken Hot Dog Rolls | Budget-Friendly Camping Recipe  | Varun",
    credit: "Get Curried",
  },
  "huevos-benedictinos": {
    id: "ANjNG5Qaa88",
    title: "Eggs Benedict, completely from scratch",
    credit: "Diegodoal",
  },
  "huevos-benedictinos-salmon": {
    id: "x2KDEhi7_Go",
    title: "Eggs Benedict with Salmon the Dani way - with the BEST HOLLANDAISE sauce",
    credit: "Dani García",
  },
  "jambalaya": {
    id: "dCFRY3JCbM4",
    title: "This 100-year-old Jambalaya recipe, taught to me by my grandmother from New Orleans!",
    credit: "Aquella Receta",
  },
  "mac-cheese": {
    id: "XuBeqe9Ak2g",
    title: "How to Make the Creamiest Mac and Cheese Ever | Allrecipes",
    credit: "Allrecipes",
  },
  "mac-cheese-pollo": {
    id: "SjaqQoB5SVc",
    title: "Mac and cheese con pollo",
    credit: "Crisstiani",
  },
  "meatloaf": {
    id: "8s0830bM8sk",
    title: "lo Probé cuando me Casé 👀Pastel de Carne (MEATLOAF)",
    credit: "Cocina Con Gabby",
  },
  "nachos": {
    id: "VTymqMhCwnk",
    title: "¡Los nachos con queso y carne favoritos de nuestra familia: rápidos, fáciles y económicos!",
    credit: "Cooking Con Claudia",
  },
  "pancakes": {
    id: "JCpsBwmKCmY",
    title: "Strawberry Pancakes - Easy Breakfast! - My Quick Kitchen",
    credit: "Mi Cocina Rápida - Karen",
  }, // más cercano: Pancakes con fruta receta
  "pavo-asado-us": {
    id: "M-5Honnbutw",
    title: "Pavo Asado",
    credit: "",
  },
  "philly-cheesesteak": {
    id: "u57qO2NUZuc",
    title: "Cómo hacer un clásico sándwich Philly Cheesesteak",
    credit: "",
  },
  "po-boy": {
    id: "5IqQDL7Iv3M",
    title: "Sandwich de Camaron Estilo Cajun - Shrimp Po Boy",
    credit: "Comiendo Rico",
  },
  "pollo-bbq-us": {
    id: "Qk_P6kVmW2U",
    title: "POLLO EN SALSA BBQ AL HORNO | RECETA JUGOSA Y RIQUISIMA",
    credit: "Cecilia Tupac",
  },
  "pollo-frito": {
    id: "8YcYn4jdeOs",
    title: "Cómo hacer Pollo Frito, truco para que te quede crujiente y dorado",
    credit: "Recetas y Más TV",
  },
  "pollo-frito-miel": {
    id: "X2pjzGqA91E",
    title: "Pollo Frito Con Miel",
    credit: "Evelyn Dominguez",
  },
  "pot-pie-pollo": {
    id: "pu8v72XJJyU",
    title: "Chicken Pot Pie Full Recipe🐓",
    credit: "Gallo’s kitchen",
  },
  "pulled-pork": {
    id: "UkenVuBMW5o",
    title: "Mexican Pulled Pork",
    credit: "Meat Church BBQ",
  },
  "quesadilla-us": {
    id: "eHX2anrtC74",
    title: "Quesadillas de Pollo Mejor que el Restaurante | Quien Prueba Pide DOBLE..",
    credit: "Cocina Con Gabby",
  },
  "reuben": {
    id: "Ge3BA1ezuPc",
    title: "Reuben Sandwich Recipe",
    credit: "The Cooking Foodie",
  },
  "salmon-horneado-us": {
    id: "MfENP70qAiM",
    title: "😋 Quick and Easy Baked Salmon ► Salmon with Asparagus Recipe",
    credit: "Cocina Guru",
  },
  "salmon-us": {
    id: "sTFXYp-oj6Q",
    title: "Salmón a la parrilla",
    credit: "Alejo A La Parrilla",
  },
  "sandwich-pavo": {
    id: "6zP0tKB91Ec",
    title: "Cómo hacer un Sandwich de Pavo | RECETA RÁPIDA | QueApetito",
    credit: "QueApetito",
  },
  "sliders": {
    id: "9EfAvJDSVGQ",
    title: "Hot Roast Beef Sliders Fun Football Food",
    credit: "I Wanna Try That",
  },
  "sopa-calabaza-us": {
    id: "9pO7k1Kq_Sk",
    title: "Cuban-style Pumpkin Soup or Cream of Pumpkin Soup | Meat Lovers",
    credit: "Locos por las carnes",
  },
  "sopa-pollo-us": {
    id: "A3BCRq_jexw",
    title: "Sopa de Fideo con Pollo Casera, Economica, Rápida y Deliciosa",
    credit: "Cocina Con Gabby",
  },
  "sopa-tomate-us": {
    id: "BQn06MxDXbU",
    title: "SOPA DE TOMATE CASERA | hacer una buena sopa casera, es más fácil de lo que parece",
    credit: "",
  },
  "tacos-pescado-us": {
    id: "C4ogoNJMU8Q",
    title: "FISH TACOS, crispy like those in Baja!",
    credit: "Chef JoséRa Castillo",
  },
  "tenders-pollo": {
    id: "WQzpm724eVI",
    title: "Chicken Tenders | Receta de Pollo KFC ✅",
    credit: "LA COCINA DE LILA",
  },
  "tostada-francesa": {
    id: "7NT_QU_0QY8",
    title: "🍞🎉 ¡Descubre el Secreto de la TOSTADA FRANCESA Perfecta! | Receta Esponjosa y Deliciosa",
    credit: "Saladolandia",
  },
  "trucha-us": {
    id: "wWwnlsZfvbo",
    title: "Trucha al horno con tomillo y limón | Petitchef",
    credit: "Petitchef.es",
  },
  "tuna-melt": {
    id: "E8xKnZLxC6c",
    title: "CLASSIC TUNA MELT: Easy, Delicious, & Satisfying/Simple Sandwich Perfect When Pressed for Time",
    credit: "marcy inspired",
  },
  "us-arroz-pollo-sur": {
    id: "vCEUx2T00dQ",
    title: "katsu don (pollo frito en arroz/fried chicken on the rice)🤤🤤🤤",
    credit: "Wakocina Wakomida",
  }, // más cercano: Arroz con pollo estilo sureño receta
  "us-ensalada-espinaca": {
    id: "0COoy9QkNSM",
    title: "Spinach and Apple Salad with Vinaigrette - RecetasdeLuzMa",
    credit: "Recetas de LuzMa",
  },
  "us-ensalada-pollo": {
    id: "cNyIlCf9J40",
    title: "Sándwich de ensalada de pollo con mayonesa Ybarra - Recetas de verano",
    credit: "Recetas de Cocina Ybarra",
  },
  "us-pescado-limon": {
    id: "QMmQ3xEZLxE",
    title: "PESCADO AL LIMÓN 🍋 WOW SALSA CREMOSA!!! RÁPIDA Y ECONÓMICA con menos de $5.00 dólares",
    credit: "",
  },
  "us-pollo-hierbas": {
    id: "vfPWOac0K00",
    title: "POLLO a las Finas Hierbas I Receta de POLLO AL HORNO JUGOSO🍗🍗",
    credit: "El Mundo En Recetas",
  },
  "us-sandwich-atun": {
    id: "Sln20QK6Qf4",
    title: "How to make a tuna sandwich, an easy and economical recipe for Lent and Holy Week.",
    credit: "Recetas y Más TV",
  },
  "us-sopa-elote": {
    id: "PQ-d7Fc-QTo",
    title: "Sopa de Rajas y Elote",
    credit: "Jauja Cocina Mexicana",
  },
  "us-tacos-pollo": {
    id: "w1mZFruhz1E",
    title: "\"Cantinflas-style\" chicken tacos",
    credit: "cocina a lo boricua",
  }, // más cercano: Tacos de pollo estilo Tex-Mex receta
  "waffles": {
    id: "635D1UKLrjE",
    title: "WAFFLES CON FRUTAS",
    credit: "Recetas Nestlé",
  },
  "wrap-atun": {
    id: "rSneWdiqVp4",
    title: "WRAP DE ATÚN EN MENOS DE 10 MINUTOS",
    credit: "Mission Wraps España",
  },
  "wrap-pollo": {
    id: "d7zvrUkMyC4",
    title: "Healthy Chicken Wrap | Fer Atiye",
    credit: "Fernando Atiye",
  },
  "wrap-vegetariano": {
    id: "zzxUq24AohM",
    title: "EASY, high protein Buffalo Chickpea Wrap is a MEAL PREP must! | Vegan and Vegetarian Meal Ideas",
    credit: "Andrew Bernard | The Nard Dog Cooks",
  },
  // Vietnamitas (45: 40 exactos, 5 más cercanos).
  "arroz-frito-pollo-vn": {
    id: "hFefrcD1JiQ",
    title: "¿Cansado del arroz frito de siempre? Sigue esta espectacular receta de arroz frito con pollo.",
    credit: "Kwan Homsai",
  }, // más cercano: Arroz frito con pollo vietnamita receta
  "arroz-frito-vn": {
    id: "2EWZaTEVl9w",
    title: "ARROZ VIETNAMITA - Receita de arroz frito vietnamita (Episódio #85)",
    credit: "Tô Bem na Cozinha",
  },
  "banh-mi-atun": {
    id: "TnJk_YR1TEg",
    title: "Best Tuna Baguette Recipe || How to make Tuna baguette",
    credit: "The Delta pikin",
  },
  "banh-mi-cerdo": {
    id: "22nifDGollQ",
    title: "Cómo hacer: Banh Mi Thit Nuong / Sándwich de cerdo a la parrilla",
    credit: "feedthepudge",
  },
  "banh-mi-huevo": {
    id: "0puH3MhSeF0",
    title: "Vietnamese home recipes: Bánh mì trứng - Egg sandwich",
    credit: "Vietnam Tourism Board",
  },
  "banh-mi-pollo": {
    id: "QLag1W4-qiQ",
    title: "Un Banh Mi de pollo (algo tradicional)",
    credit: "Ethan Chlebowski",
  },
  "banh-mi-res": {
    id: "RP28MFHKRAU",
    title: "Beef Banh Mi: The Ultimate Vietnamese Sandwich!",
    credit: "Morgane Recipes",
  },
  "banh-mi-veg": {
    id: "1ToOYSjnus4",
    title: "💚 Menú Semanal Vegetariano - Vegano ¡FÁCIL y DELICIOSO! 🥒🍅  Meal prep en 2 horas para La Semana 🤩",
    credit: "Maria Chefdemicasa",
  }, // más cercano: vegetariano receta
  "bun-bo-hue": {
    id: "A_o2qfaTgKs",
    title: "Cách nấu BÚN BÒ HUẾ ngon tuyệt đỉnh chuẩn vị Huế nhìn thôi đã thèm | Perfect VN Spicy Beef Noodle",
    credit: "Cô Ba Bình Dương",
  },
  "bun-cha": {
    id: "iZJzTScgB-c",
    title: "Cách làm BÚN CHẢ ngon như ngoài hàng",
    credit: "Helen's Recipes (Vietnamese Food)",
  },
  "bun-rieu": {
    id: "C1P1Cw9J1-I",
    title: "Bí Quyết nấu BÚN RIÊU không cần cua đồng vẫn Thơm Ngon Chuẩn Vị | Amazing Crab Noodle Soup",
    credit: "Cô Ba Bình Dương",
  },
  "bun-thit-nuong": {
    id: "emlDazeUIMM",
    title: "BÚN THỊT NƯỚNG ngon đúng bài, Công Thức Ướp Thịt Siêu Hay cho mọi nhà | Grilled pork noodle recipes",
    credit: "Cô Ba Bình Dương",
  },
  "camaron-limoncillo": {
    id: "jpMrz2IhEig",
    title: "Camarones picantes con limoncillo y albahaca sagrada | Receta de salteado",
    credit: "Eat Life with Mary Jayne",
  },
  "cao-lau": {
    id: "Fmebc_dqPnM",
    title: "Cao Lầu Hội An - Cách làm Cao Lầu chuẩn vị, ăn mê như ở Hội An | Bếp Cô Minh Tập 199",
    credit: "Bếp Cô Minh",
  },
  "cao-lau-pollo": {
    id: "8in5bowmnpY",
    title: "Tập 2170: Chia Sẻ Gia Vị Ướp Thịt Món Cao Lầu Hội An",
    credit: "Cô Hồng Cuộc Sống Mỹ 🇺🇸",
  }, // más cercano: Cao lầu con pollo receta
  "cerdo-limoncillo": {
    id: "EdLQ-pIliSs",
    title: "Cómo hacer: Las chuletas de cerdo con limoncillo en freidora de aire más fáciles: ¡la comida perf...",
    credit: "feedthepudge",
  },
  "cha-ca": {
    id: "ZLwCwyIDJJ4",
    title: "Chả Cá tại nhà từ cá tươi cách làm đơn giản, giòn dai thơm ngon hơn ngoài hàng | Fish cake recipes",
    credit: "Cô Ba Bình Dương",
  },
  "cha-ca-camaron": {
    id: "8vfb78B2Gs0",
    title: "Fried Fish with Shrimp (Chả cá tôm chiên) Recipe",
    credit: "Boriville",
  },
  "com-tam": {
    id: "h__kLq8NG2I",
    title: "Trọn bộ bí kíp làm Cơm Tấm Sườn Nướng bất bại chi tiết nhất | Grilled pork chop rice",
    credit: "Cô Ba Bình Dương",
  },
  "com-tam-cerdo": {
    id: "cJu6tFJe_Gc",
    title: "Bí Quyết ướp Sườn Nướng Cơm Tấm mềm thơm ngon hảo hạng | Grilled Pork Chop Recipe",
    credit: "",
  },
  "com-tam-pollo": {
    id: "jfqyXmPxBhA",
    title: "Cách làm Cơm gà thơm ngon đơn giản bằng Nồi áp suất điện (How to make chicken rice pressure cooker)",
    credit: "Huy Cook and Chill",
  }, // más cercano: Cơm tấm con pollo receta
  "ensalada-mango-vn": {
    id: "y-rtedfC8ks",
    title: "Cómo preparar ensalada vietnamita de mango verde - Recetas de comida asiática",
    credit: "My Basil Leaf-Vietnamese-Asian And American Comfort Food Recipes",
  },
  "ensalada-papaya-vn": {
    id: "I0acl6vxKjk",
    title: "La ensalada con la que sueño ahora mismo | Ensalada vietnamita de gambas y papaya | Marion's Kitchen",
    credit: "Marion Grasby",
  },
  "ensalada-vn-pollo": {
    id: "2uOgxIv-mQM",
    title: "Ensalada vietnamita de pollo sweet and spicy y fideos de arroz | Plan V",
    credit: "Canal13C",
  },
  "fideos-salteados-pollo-vn": {
    id: "tE0wzdZ8RTM",
    title: "Fideos Chinos Fritos en Casa: ¡Fácil y delicioso! (Chow Mein chino con Pollo y Verduras) 😋",
    credit: "Kwan Homsai",
  }, // más cercano: Fideos salteados con pollo receta
  "fideos-salteados-vn": {
    id: "AxrW58lwe6M",
    title: "El AROMA y SABOR ÚNICO de VIETNAM 🇻🇳🍜 Así se HACEN los FIDEOS SALTEADOS PERFECTOS",
    credit: "Calle Global Food",
  },
  "goi-cuon-camaron": {
    id: "S2CZtOsI1gs",
    title: "Cómo preparar auténticos rollitos de primavera vietnamitas de cerdo y gambas (receta de Goi Cuon)",
    credit: "Takes Two Eggs",
  },
  "goi-cuon-pollo": {
    id: "jOlIvYJTs-w",
    title: "Gỏi Gà Bắp Cải và Gỏi Cuốn, Làm Hôm Trước Để Qua Hôm Sau Không Bị Ra Nước, Chicken Salad Vanh Khuyen",
    credit: "Vành Khuyên Lê",
  },
  "goi-cuon-tofu": {
    id: "WLteTZsKAR8",
    title: "Simple Tofu Spring Roll -Gỏi  Cuốn Đậu Phụ Đơn Giản",
    credit: "",
  },
  "goi-cuon-veg": {
    id: "ld-LEONKU5Y",
    title: "Gỏi Cuốn | Vietnamese Spring Roll | Healthy Vegetarian Recipe | Parthavi's Kitchen",
    credit: "Parthavi's Kitchen",
  },
  "huevo-vn": {
    id: "OnX2_84ZuV4",
    title: "PASTEL DE ARROZ FRITO VIETNAMITA CASERO CON HUEVOS",
    credit: "The Virgin Couple",
  },
  "pescado-limoncillo": {
    id: "2lDdmyJHq0Q",
    title: "Receta tailandesa de pescado al vapor con lima, ajo y limoncillo",
    credit: "Taste of Asian Food",
  },
  "pho-camaron": {
    id: "J8D5LXh-G-E",
    title: "Pho de Camarón *sopa Vietnamita* | La Capital",
    credit: "La Capital",
  },
  "pho-cerdo": {
    id: "XJTi308kaeo",
    title: "SOPA PHO DE CERDO: Un caldo delicioso, fácil de preparar y con pocos ingredientes",
    credit: "Morgane Recipes",
  },
  "pho-pollo": {
    id: "30uTFCOPGpg",
    title: "Cómo hacer: Pho de pollo / Sopa de fideos con pollo",
    credit: "feedthepudge",
  },
  "pho-res": {
    id: "yslkYSjAPh4",
    title: "How to Make Quick Beef Pho with Jet Tila | Ready Jet Cook With Jet Tila | Food Network",
    credit: "Food Network",
  },
  "pho-tofu": {
    id: "FPpRP0EMAUo",
    title: "Vegetarian Pho with Tofu and Mushrooms",
    credit: "The Culinary Institute of America",
  },
  "pho-veg": {
    id: "qpMSznt2UM4",
    title: "How to make Vegetarian Pho | MyHealthyDish",
    credit: "MyHealthyDish",
  },
  "pollo-limoncillo": {
    id: "YF9IiOjdrJA",
    title: "El POLLO ÁRABE al Limón más Jugoso con Salsa Cremosa de Yogur y Tahine",
    credit: "Maher Nowfal",
  },
  "rollos-primavera-fritos": {
    id: "vaf7ZflrLME",
    title: "Fried Spring Rolls #foryou #fypage #fypviral #parati #food #comida #cocina #comidachina",
    credit: "Diana's Kitchen",
  },
  "rollos-primavera-pollo": {
    id: "C_ZUCAfwH_s",
    title: "Spring rolls stuffed with chicken and vegetables",
    credit: "Cocinemosjuntos.com",
  },
  "sopa-calabaza-vn": {
    id: "01R4DTFhPAY",
    title: "Sopa de calabaza vietnamita con costilla 🍲 | Receta casera",
    credit: "Recetas Fáciles con Mari",
  },
  "sopa-fideos-vn": {
    id: "hmKq8gNa0LI",
    title: "PHO Vietnamese Fideo Soup - Vietnam Week",
    credit: "Cocinando Corea",
  },
  "sopa-pollo-vn": {
    id: "f14FwE42zdM",
    title: "SOPA DE POLLO VIETNAMITA PHO / CALDO DE POLLO CON TALLARINES DE ARROZ ​⁠​⁠/ COMIDA CHINA",
    credit: "De mi corazon a tu cocina",
  },
  "tofu-limoncillo": {
    id: "As-p6ike2lg",
    title: "Tofu estofado con chile y limoncillo en olla de barro - Dau hu kho to vietnamita - Chef Tan - Wor...",
    credit: "World Food Studio",
  },
};
