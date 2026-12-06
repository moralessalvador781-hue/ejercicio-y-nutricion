// Prueba de la voz del nutriólogo virtual.
// Uso: npx tsx scripts/test-nutriologo-voz.ts
// Pruebas puras, sin base de datos y sin llamar al modelo: la
// elección de la voz (la más parecida a su instructor: Valeria, voz
// de mujer, para mujeres; Marco, voz de hombre, para la general), la
// limpieza del texto para leerlo y la presentación viven en
// client/src/nutriologoVoice.ts. Sin navegador, hablar devuelve false
// (igual que la voz del chef). La voz real en un teléfono se verifica
// en vivo tras el deploy.
import {
  cleanSpeechText,
  nutriologoGreeting,
  nutriologoVoiceEnabled,
  pickInstructorVoice,
  speakNutriologoGreeting,
  speakNutriologoText,
} from "../client/src/nutriologoVoice.ts";

let pass = 0;
let fail = 0;
function check(name: string, cond: boolean, extra?: string) {
  if (cond) {
    pass++;
    console.log(`  PASS ${name}`);
  } else {
    fail++;
    console.log(`  FAIL ${name}${extra ? ` — ${extra}` : ""}`);
  }
}

/* ------------------------- Elección de la voz ------------------------- */

check(
  "Valeria elige la voz de mujer en español de México",
  pickInstructorVoice(
    [
      { lang: "en-US", name: "English" },
      { lang: "es-MX", name: "Jorge" },
      { lang: "es-MX", name: "Paulina" },
    ],
    "valeria",
  )?.name === "Paulina",
);

check(
  "Marco elige la voz de hombre en español de México",
  pickInstructorVoice(
    [
      { lang: "es-MX", name: "Paulina" },
      { lang: "es-MX", name: "Jorge" },
    ],
    "marco",
  )?.name === "Jorge",
);

check(
  "el sexo de la voz pesa más que la región: Valeria prefiere mujer de España antes que hombre de México",
  pickInstructorVoice(
    [
      { lang: "es-MX", name: "Jorge" },
      { lang: "es-ES", name: "Mónica" },
    ],
    "valeria",
  )?.name === "Mónica",
);

check(
  "sin voz del sexo del instructor, usa la voz en español disponible (la de México primero)",
  pickInstructorVoice(
    [
      { lang: "es-MX", name: "Jorge" },
      { lang: "es-ES", name: "Juan" },
    ],
    "valeria",
  )?.name === "Jorge",
);

check(
  "sin voces en español no hay voz para elegir",
  pickInstructorVoice(
    [
      { lang: "en-US", name: "English" },
      { lang: "fr-FR", name: "Thomas" },
    ],
    "marco",
  ) === null,
);

check(
  "las marcas Female/Male del sistema también cuentan",
  pickInstructorVoice(
    [
      { lang: "es-MX", name: "Microsoft Online - Spanish (Mexico) Female" },
      { lang: "es-MX", name: "Microsoft Online - Spanish (Mexico) Male" },
    ],
    "valeria",
  )?.name.includes("Female") === true &&
    pickInstructorVoice(
      [
        { lang: "es-MX", name: "Microsoft Online - Spanish (Mexico) Female" },
        { lang: "es-MX", name: "Microsoft Online - Spanish (Mexico) Male" },
      ],
      "marco",
    )?.name.includes("Male") === true,
);

check(
  "Luisa no se confunde con Luis: la comparación es por palabra completa",
  pickInstructorVoice(
    [
      { lang: "es-MX", name: "Luisa" },
      { lang: "es-MX", name: "Jorge" },
    ],
    "marco",
  )?.name === "Jorge",
);

/* ------------------------- Texto para leer ------------------------- */

check(
  "la limpieza quita el formato de texto sin cambiar las palabras",
  cleanSpeechText("Come **2 huevos** y *una tortilla*.\n- Con frijoles") ===
    "Come 2 huevos y una tortilla. Con frijoles",
);

check(
  "la limpieza quita enlaces y deja solo el texto",
  cleanSpeechText("Ver [tu dieta](https://ejemplo.mx) hoy") ===
    "Ver tu dieta hoy",
);

check(
  "la limpieza deja el texto vacío en vacío",
  cleanSpeechText("   \n ** ") === "",
);

/* ------------------------- Presentación ------------------------- */

const greeting = nutriologoGreeting();
check(
  "la presentación dice quién es y qué puede hacer, en sencillo",
  greeting.includes("soy tu nutriólogo") &&
    greeting.includes("qué comer") &&
    greeting.length > 40 &&
    greeting.length <= 300,
  greeting,
);

console.log(`\nPresentación: "${greeting}"`);

/* ------------------------- Sin navegador ------------------------- */

check(
  "sin navegador, la voz queda prendida por defecto",
  nutriologoVoiceEnabled() === true,
);

check(
  "sin navegador, leer una respuesta devuelve false",
  speakNutriologoText("Hola, te recomiendo el caldo de pollo.", "marco") ===
    false,
);

check(
  "sin navegador, leer la presentación devuelve false",
  speakNutriologoGreeting("valeria") === false,
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
if (fail > 0) process.exit(1);
