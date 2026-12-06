// Voz del nutriólogo virtual: habla con la voz del propio teléfono
// (speechSynthesis), eligiendo la voz en español más parecida a su
// instructor y que menos suene a robot: Valeria, voz de mujer, para
// mujeres; Marco, voz de hombre, para la general. Se prefieren las
// voces neuronales ("Natural", "Neural", "Enhanced", Google, Online)
// y se evitan las robóticas ("Pico", "eSpeak"). Dilo de frente: las
// voces grabadas de Marco y Valeria son MP3 y no pueden leer textos
// nuevos, así que esto usa la voz del sistema del teléfono; si el
// teléfono no trae ninguna voz natural en español, se usa la mejor
// disponible y puede sonar robótica: eso es límite del teléfono, no
// de la app. La elección de mujer u hombre se hace por el nombre de
// la voz (heurística): si el teléfono no tiene una voz en español
// que se reconozca como de mujer o de hombre, se usa la voz en
// español disponible (la más natural primero), igual que el chef.
// La persona la puede apagar y seguir leyendo en texto. La voz nunca
// suena sola sin que la persona haya tocado algo antes: el navegador
// exige un toque para el audio, y la presentación suena al abrir la
// pestaña (que ya es un toque) o con el botón de bocina.
import {
  pickSpanishVoice,
  voiceNaturalnessRank,
  type SpeechVoiceLike,
} from "./chef";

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
  activeSpeechId++;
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

// La voz en español más parecida al instructor y que menos suena
// a robot: primero la del sexo del instructor (mujer para Valeria,
// hombre para Marco), luego la más natural (una neuronal de España
// suena mejor que una robótica de México), luego la de México. Si
// ninguna voz en español dice de qué sexo es, se usa la voz en
// español disponible (la más natural primero, igual que el chef).
// Si el teléfono no trae ninguna voz natural en español, se usa la
// mejor disponible: en ese caso la voz puede sonar robótica, y eso
// es límite del teléfono, no de la app.
export function pickInstructorVoice(
  voices: SpeechVoiceLike[],
  guia: InstructorGuia,
): SpeechVoiceLike | null {
  const wanted = guia === "valeria" ? "femenino" : "masculino";
  const spanish = voices.filter(isSpanish);
  const byGender = spanish
    .filter((v) => voiceGender(v) === wanted)
    .sort(
      (a, b) =>
        voiceNaturalnessRank(b) - voiceNaturalnessRank(a) ||
        regionRank(a.lang) - regionRank(b.lang),
    );
  if (byGender.length > 0) return byGender[0];
  return pickSpanishVoice(voices);
}

// ¿La voz elegida es de las naturales (neuronal o de Google) o de
// las básicas del sistema? Sirve para saber si el teléfono puede
// sonar natural o no; no cambia la voz, solo lo describe.
export function isNaturalVoice(v: SpeechVoiceLike): boolean {
  return voiceNaturalnessRank(v) > 0;
}

// Limpia el texto para leerlo en voz alta: las respuestas del
// nutriólogo pueden traer formato de texto (**negritas**, listas,
// enlaces) que la voz leería letra por letra. El texto que se ve no
// cambia: solo se limpia la copia que se escucha. Para que no suene
// a lectura corrida, cada renglón de lista termina en punto (eso es
// una pausa para la voz) y las cantidades se escriben con palabras
// ("200 gramos", "1800 kilocalorías", "2,5 litros") en vez de
// siglas que la voz deletrea. Los decimales con punto se pasan a
// coma ("2.5" -> "2,5") para que la voz no haga una pausa a mitad
// del número.
export function cleanSpeechText(text: string): string {
  const lines = text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`#>]+/g, "")
    .split("\n")
    .map((line) => line.replace(/^\s*[-•]\s+/, "").trim())
    .filter(Boolean)
    .map((line) =>
      /[.!?¿¡:;]$/.test(line) ? line : `${line}.`,
    );
  return lines
    .join(" ")
    .replace(/(\d)\.(\d)/g, "$1,$2")
    .replace(/(\d[\d,]*)\s*kcal\b/gi, "$1 kilocalorías")
    .replace(/(\d[\d,]*)\s*kg\b/gi, "$1 kilos")
    .replace(/(\d[\d,]*)\s*cm\b/gi, "$1 centímetros")
    .replace(/(\d[\d,]*)\s*ml\b/gi, "$1 mililitros")
    .replace(/(\d[\d,]*)\s*g\b/gi, "$1 gramos")
    .replace(/\s+/g, " ")
    .trim();
}

// Parte el texto limpio en frases cortas: cada frase es una
// pausa natural al hablar, y en frases cortas la voz no se
// entrecorta ni se traba en textos largos.
export function splitSpeechSentences(text: string): string[] {
  const clean = cleanSpeechText(text);
  if (!clean) return [];
  const parts = clean.match(/[^.!?]+[.!?]+["»)]?/g) ?? [clean];
  const out: string[] = [];
  for (const part of parts) {
    const s = part.trim();
    if (!s) continue;
    if (s.length <= 220) {
      out.push(s);
      continue;
    }
    const chunks = s.split(/,\s+/);
    let acc = "";
    for (const c of chunks) {
      if (acc && acc.length + c.length + 2 > 220) {
        out.push(acc.trim());
        acc = c;
      } else {
        acc = acc ? `${acc}, ${c}` : c;
      }
    }
    if (acc.trim()) out.push(acc.trim());
  }
  return out;
}

// Ajustes de la voz para que suene a conversación y no a robot:
// ritmo casi normal (0.92, ni rápido ni lento) y tono normal (1.0,
// sin agudos). Lo que más quita lo robotizado es la voz elegida
// (ver pickInstructorVoice), no estos números.
const NUTRIOLOGO_SPEECH_RATE = 0.92;
const NUTRIOLOGO_SPEECH_PITCH = 1.0;

// Espera a que el teléfono cargue sus voces (algunos navegadores
// las traen vacías al principio y las llenan después): sin esto la
// app hablaría con la voz que el navegador ponga por defecto, que
// suele ser la más robótica. Si en 600 ms no llegan, se habla con
// lo que haya.
function waitForVoices(
  synth: SpeechSynthesis,
  timeoutMs = 600,
): Promise<SpeechSynthesisVoice[]> {
  const loaded = synth.getVoices();
  if (loaded.length > 0) return Promise.resolve(loaded);
  return new Promise((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      synth.removeEventListener("voiceschanged", finish);
      resolve(synth.getVoices());
    };
    synth.addEventListener("voiceschanged", finish);
    setTimeout(finish, timeoutMs);
  });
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

// Cada lectura nueva invalida la anterior: si la voz se corta
// antes de que el teléfono cargue sus voces, la lectura pendiente
// ya no suena.
let activeSpeechId = 0;

// Lee un texto en voz alta con la voz del instructor de la persona.
// Devuelve false si el navegador no tiene voz, la persona la apagó o
// el texto está vacío. Antes de hablar, corta cualquier lectura
// anterior. onEnd se llama cuando la voz termina (o si se cortó).
// El texto se lee frase por frase (ver splitSpeechSentences) para
// que suene con pausas naturales y no se entrecorte en respuestas
// largas. Si las voces del teléfono aún no cargaron, se espera a que
// lleguen antes de hablar, para no caer en la voz robótica por
// defecto del navegador.
export function speakNutriologoText(
  text: string,
  guia: InstructorGuia,
  onEnd?: () => void,
): boolean {
  if (!nutriologoVoiceEnabled() || !nutriologoVoiceSupported()) return false;
  const sentences = splitSpeechSentences(text);
  if (sentences.length === 0) return false;
  try {
    const synth = window.speechSynthesis;
    const myId = ++activeSpeechId;
    synth.cancel();
    void waitForVoices(synth).then((voices) => {
      if (myId !== activeSpeechId) return;
      const voice = pickInstructorVoice(
        voices.map((v) => ({ lang: v.lang, name: v.name })),
        guia,
      );
      const real = voice
        ? voices.find((v) => v.lang === voice.lang && v.name === voice.name)
        : undefined;
      sentences.forEach((sentence, i) => {
        const utter = new SpeechSynthesisUtterance(sentence);
        utter.lang = "es-MX";
        utter.rate = NUTRIOLOGO_SPEECH_RATE;
        utter.pitch = NUTRIOLOGO_SPEECH_PITCH;
        if (real) utter.voice = real;
        if (i === sentences.length - 1 && onEnd) {
          utter.onend = onEnd;
          utter.onerror = onEnd;
        }
        synth.speak(utter);
      });
    });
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
