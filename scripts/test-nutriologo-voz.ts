// Prueba de la voz del nutriólogo virtual.
// Uso: npx tsx scripts/test-nutriologo-voz.ts
// Pruebas puras, sin base de datos y sin llamar al modelo: la
// limpieza del texto para leerlo y la presentación viven en
// client/src/nutriologoVoice.ts. La voz ya no es la del teléfono
// (speechSynthesis, que sonaba robotizada): es la voz natural de
// Gemini del servidor (POST /api/tts), y sin navegador o sin sesión
// hablar devuelve false y solo queda el texto. La voz real en un
// teléfono se verifica en vivo tras el deploy.
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import {
  cleanSpeechText,
  nutriologoAvatar,
  nutriologoGreeting,
  nutriologoVoiceEnabled,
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
  (await speakNutriologoText(
    "Hola, te recomiendo el caldo de pollo.",
    "marco",
  )) === false,
);

check(
  "sin navegador, leer la presentación devuelve false",
  (await speakNutriologoGreeting("valeria")) === false,
);

check(
  "sin sesión, leer devuelve false aunque haya texto",
  (await speakNutriologoText("Hola.", "marco", undefined, "")) === false,
);

/* ------------------------- Avatar ------------------------- */

check(
  "el avatar es mujer si la guía es Valeria y hombre si es Marco (la versión que se ve es la de la voz que suena)",
  nutriologoAvatar("valeria") === "/nutriologo-mujer.webp" &&
    nutriologoAvatar("marco") === "/nutriologo-hombre.webp",
);

check(
  "las imágenes del avatar existen dentro de la app",
  (() => {
    return ["nutriologo-mujer.webp", "nutriologo-hombre.webp"].every((f) =>
      existsSync(
        fileURLToPath(new URL(`../client/public/${f}`, import.meta.url)),
      ),
    );
  })(),
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
if (fail > 0) process.exit(1);
