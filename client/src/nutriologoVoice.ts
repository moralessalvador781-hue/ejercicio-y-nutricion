// Voz del nutriólogo virtual: habla con la voz del propio teléfono
// (speechSynthesis), eligiendo la voz en español más parecida a su
// instructor: Valeria, voz de mujer, para mujeres; Marco, voz de
// hombre, para la general. Dilo de frente: las voces grabadas de
// Marco y Valeria son MP3 y no pueden leer textos nuevos, así que
// esto usa la voz del sistema del teléfono. La elección de mujer u
// hombre se hace por el nombre de la voz (heurística): si el teléfono
// no tiene una voz en español que se reconozca como de mujer o de
// hombre, se usa la voz en español disponible (primero México).
// La persona la puede apagar y seguir leyendo en texto. La voz nunca
// suena sola sin que la persona haya tocado algo antes: el navegador
// exige un toque para el audio, y la presentación suena al abrir la
// pestaña (que ya es un toque) o con el botón de bocina.
import { pickSpanishVoice, type SpeechVoiceLike } from "./chef";

const NUTRIOLOGO_VOICE_KEY = "eyn:nutriologo:voz";

export type InstructorGuia = "valeria" | "marco";

export function nutriologoVoiceSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function nutriologoVoiceEnabled(): boolean {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      return window.localStorage.getItem(NUTRIOLOGO_VOICE_KEY) !== "off";
    }
  } catch {
    // Sin localStorage: la voz queda prendida.
  }
  return true;
}

export function setNutriologoVoiceEnabled(on: boolean): void {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(NUTRIOLOGO_VOICE_KEY, on ? "on" : "off");
    }
  } catch {
    // Sin localStorage: no se guarda la preferencia.
  }
}

export function stopNutriologoVoice(): void {
  try {
    if (nutriologoVoiceSupported()) window.speechSynthesis.cancel();
  } catch {
    // Sin voz: no hay nada que cortar.
  }
}

// Nombres de voz que delatan el sexo de quien habla. Se compara por
// palabra completa (no por pedazos: "Luisa" no es "Luis"). Los
// nombres "Female"/"Male" los ponen algunas voces del sistema.
const FEMALE_HINTS = [
  "female",
  "mujer",
  "femenina",
  "paulina",
  "sabina",
  "monica",
  "lucia",
  "carmen",
  "sofia",
  "elena",
  "laura",
  "valeria",
  "daniela",
  "camila",
  "maria",
  "isabella",
  "ana",
  "rosa",
  "zira",
  "aria",
  "jenny",
  "sonia",
  "paloma",
  "beatriz",
  "teresa",
  "alondra",
  "ximena",
  "fernanda",
  "natalia",
  "andrea",
  "patricia",
  "samantha",
  "esperanza",
  "alejandra",
  "carolina",
  "gabriela",
  "veronica",
  "lorena",
  "silvia",
  "irene",
  "eva",
  "nuria",
  "marta",
  "claudia",
  "adriana",
  "paola",
  "karen",
];

const MALE_HINTS = [
  "male",
  "hombre",
  "masculino",
  "raul",
  "jorge",
  "juan",
  "diego",
  "miguel",
  "carlos",
  "marco",
  "pedro",
  "pablo",
  "luis",
  "alejandro",
  "fernando",
  "ricardo",
  "manuel",
  "antonio",
  "david",
  "guy",
  "ryan",
  "christopher",
  "enrique",
  "sergio",
  "alvaro",
  "roberto",
  "francisco",
  "daniel",
  "andres",
  "ignacio",
  "federico",
  "esteban",
  "mateo",
  "sebastian",
  "gabriel",
  "tomas",
  "oscar",
  "victor",
  "hector",
  "javier",
  "jose",
  "angel",
  "martin",
  "alberto",
  "eduardo",
  "ramon",
  "emilio",
  "nicolas",
  "felipe",
];

function stripAccents(s: string): string {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function voiceWords(v: SpeechVoiceLike): string[] {
  const text = stripAccents(`${v.name} ${"voiceURI" in v ? String((v as { voiceURI?: unknown }).voiceURI ?? "") : ""}`.toLowerCase());
  return text.split(/[^a-z]+/).filter(Boolean);
}

function voiceGender(v: SpeechVoiceLike): "femenino" | "masculino" | null {
  const words = voiceWords(v);
  if (words.some((w) => FEMALE_HINTS.includes(w))) return "femenino";
  if (words.some((w) => MALE_HINTS.includes(w))) return "masculino";
  return null;
}

function regionRank(lang: string): number {
  const norm = lang.toLowerCase().replace("_", "-");
  if (norm.startsWith("es-mx")) return 0;
  if (norm.startsWith("es-es")) return 1;
  if (norm.startsWith("es")) return 2;
  return 3;
}

function isSpanish(v: SpeechVoiceLike): boolean {
  return v.lang.toLowerCase().replace("_", "-").startsWith("es");
}

// La voz en español más parecida al instructor: primero la del sexo
// del instructor (mujer para Valeria, hombre para Marco), luego la
// de México, luego la de España, luego otra en español. Si ninguna
// voz en español dice de qué sexo es, se usa la voz en español
// disponible (la de México primero), igual que el chef.
export function pickInstructorVoice(
  voices: SpeechVoiceLike[],
  guia: InstructorGuia,
): SpeechVoiceLike | null {
  const wanted = guia === "valeria" ? "femenino" : "masculino";
  const spanish = voices.filter(isSpanish);
  const byGender = spanish
    .filter((v) => voiceGender(v) === wanted)
    .sort((a, b) => regionRank(a.lang) - regionRank(b.lang));
  if (byGender.length > 0) return byGender[0];
  return pickSpanishVoice(voices);
}

// Limpia el texto para leerlo en voz alta: las respuestas del
// nutriólogo pueden traer formato de texto (**negritas**, listas,
// enlaces) que la voz leería letra por letra. El texto que se ve no
// cambia: solo se limpia la copia que se escucha.
export function cleanSpeechText(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`#>]+/g, "")
    .replace(/^\s*[-•]\s+/gm, "")
    .replace(/\s+/g, " ")
    .trim();
}

// Presentación del nutriólogo, en palabras sencillas: quién es y qué
// puede hacer por la persona.
export function nutriologoGreeting(): string {
  return (
    "Hola, soy tu nutriólogo. Te ayudo con tu comida: qué comer, cuánto " +
    "y cuándo, según tu dieta y tu meta. Pregúntame lo que quieras de " +
    "comida y te respondo con tu dieta en la mano."
  );
}

// Lee un texto en voz alta con la voz del instructor de la persona.
// Devuelve false si el navegador no tiene voz, la persona la apagó o
// el texto está vacío. Antes de hablar, corta cualquier lectura
// anterior. onEnd se llama cuando la voz termina (o si se cortó).
export function speakNutriologoText(
  text: string,
  guia: InstructorGuia,
  onEnd?: () => void,
): boolean {
  if (!nutriologoVoiceEnabled() || !nutriologoVoiceSupported()) return false;
  const clean = cleanSpeechText(text);
  if (!clean) return false;
  try {
    const synth = window.speechSynthesis;
    synth.cancel();
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = "es-MX";
    utter.rate = 0.95;
    const voices = synth.getVoices();
    const voice = pickInstructorVoice(
      voices.map((v) => ({ lang: v.lang, name: v.name })),
      guia,
    );
    if (voice) {
      const real = voices.find(
        (v) => v.lang === voice.lang && v.name === voice.name,
      );
      if (real) utter.voice = real;
    }
    if (onEnd) {
      utter.onend = onEnd;
      utter.onerror = onEnd;
    }
    synth.speak(utter);
    return true;
  } catch {
    return false;
  }
}

// Lee la presentación del nutriólogo en voz alta.
export function speakNutriologoGreeting(
  guia: InstructorGuia,
  onEnd?: () => void,
): boolean {
  return speakNutriologoText(nutriologoGreeting(), guia, onEnd);
}
