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
  isNaturalVoice,
  nutriologoGreeting,
  nutriologoVoiceEnabled,
  pickInstructorVoice,
  speakNutriologoGreeting,
  speakNutriologoText,
  splitSpeechSentences,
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

check(
  "Valeria prefiere la voz neuronal de mujer antes que la básica de México",
  pickInstructorVoice(
    [
      { lang: "es-MX", name: "Paulina" },
      { lang: "es-MX", name: "Microsoft Sabina Online (Natural)" },
    ],
    "valeria",
  )?.name.includes("Natural") === true,
);

check(
  "una voz neuronal de España suena mejor que una básica de México",
  pickInstructorVoice(
    [
      { lang: "es-MX", name: "Microsoft Jorge" },
      { lang: "es-ES", name: "Microsoft Jorge Online (Natural)" },
    ],
    "marco",
  )?.name.includes("Natural") === true,
);

check(
  "sin voz del sexo del instructor, el respaldo toma la más natural (Google antes que un hombre)",
  pickInstructorVoice(
    [
      { lang: "es-MX", name: "Jorge" },
      { lang: "es-MX", name: "Google español" },
    ],
    "valeria",
  )?.name === "Google español",
);

check(
  "isNaturalVoice marca las neuronales y no las básicas ni las robóticas",
  isNaturalVoice({ lang: "es-MX", name: "Microsoft Sabina Online (Natural)" }) === true &&
    isNaturalVoice({ lang: "es-MX", name: "Paulina" }) === false &&
    isNaturalVoice({ lang: "es-MX", name: "Pico TTS" }) === false,
);

/* ------------------------- Texto para leer ------------------------- */

check(
  "la limpieza quita el formato de texto sin cambiar las palabras",
  cleanSpeechText("Come **2 huevos** y *una tortilla*.\n- Con frijoles") ===
    "Come 2 huevos y una tortilla. Con frijoles.",
);

check(
  "la limpieza quita enlaces y deja solo el texto",
  cleanSpeechText("Ver [tu dieta](https://ejemplo.mx) hoy") ===
    "Ver tu dieta hoy.",
);

check(
  "la limpieza escribe las cantidades con palabras y los decimales con coma",
  cleanSpeechText("Toma 200 g de pollo y 1800 kcal.\n- Bebe 250 ml de agua") ===
    "Toma 200 gramos de pollo y 1800 kilocalorías. Bebe 250 mililitros de agua.",
);

check(
  "la limpieza no parte los decimales en dos frases",
  cleanSpeechText("Toma 2.5 litros de agua al día.") ===
    "Toma 2,5 litros de agua al día.",
);

check(
  "cada renglón de lista termina en punto, que es una pausa para la voz",
  cleanSpeechText("- Pollo a la plancha\n- Arroz blanco") ===
    "Pollo a la plancha. Arroz blanco.",
);

check(
  "la limpieza deja el texto vacío en vacío",
  cleanSpeechText("   \n ** ") === "",
);

check(
  "el texto se parte en frases cortas, una pausa natural cada una",
  JSON.stringify(
    splitSpeechSentences("Come pollo. Bebe agua. Descansa."),
  ) === JSON.stringify(["Come pollo.", "Bebe agua.", "Descansa."]),
);

check(
  "partir un texto vacío no da frases",
  splitSpeechSentences("   ")?.length === 0,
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
