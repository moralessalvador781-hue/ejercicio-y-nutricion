// Voz del nutriólogo virtual: voz natural de Gemini (misma clave
// gratis del servidor), no la voz del teléfono. La voz del teléfono
// (speechSynthesis) sonaba robotizada y Salvador ordenó quitarla:
// si no hay internet o el servidor falla, NO se escucha nada y solo
// queda el texto, jamás la voz robotizada.
// Valeria, voz de mujer, para mujeres; Marco, voz de hombre, para la
// general. El servidor traduce cada instructor a su voz de Gemini
// (Kore / Fenrir). La persona la puede apagar y seguir leyendo en
// texto. La voz nunca suena sola sin que la persona haya tocado algo
// antes: el navegador exige un toque para el audio, y la presentación
// suena al abrir la pestaña (que ya es un toque) o con el botón de
// bocina.
import {
  geminiVoiceSupported,
  playLocalVoiceClip,
  speakGeminiText,
  stopGeminiVoice,
  unlockGeminiAudio,
  type GeminiVoiceFailure,
  type GeminiVoiceGuia,
  type GeminiVoiceOptions,
} from "./geminiVoice";
import { nutriologoGreetingClipPath } from "./exerciseTtsClips";

const NUTRIOLOGO_VOICE_KEY = "eyn:nutriologo:voz";

export type InstructorGuia = "valeria" | "marco";

export type { GeminiVoiceFailure };

// El avatar del nutriólogo: mismo estilo que los guías Marco y
// Valeria (ilustración plana, fondo teal, camisa verde), pero otra
// persona (bata blanca de nutriólogo) para no confundirlo con ellos.
// La versión que se ve es la de la voz que suena: mujer si la guía
// es Valeria, hombre si es Marco. Las imágenes viajan dentro de la
// app (client/public), así que se ven también sin internet.
export function nutriologoAvatar(guia: InstructorGuia): string {
  return guia === "valeria"
    ? "/nutriologo-mujer.webp"
    : "/nutriologo-hombre.webp";
}

// Desbloqueo de audio (ver geminiVoice.ts): se llama desde un toque
// real para que los audios que vienen después no los bloquee el
// navegador. Reexportado para que la vista lo use sin importar el
// módulo de voz directamente.
export { unlockGeminiAudio };

export function nutriologoVoiceSupported(): boolean {
  return geminiVoiceSupported();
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
  stopGeminiVoice();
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

// Presentación del nutriólogo, en palabras sencillas: quién es y qué
// puede hacer por la persona.
export function nutriologoGreeting(): string {
  return (
    "Hola, soy tu nutriólogo. Te ayudo con tu comida: qué comer, cuánto " +
    "y cuándo, según tu dieta y tu meta. Pregúntame lo que quieras de " +
    "comida y te respondo con tu dieta en la mano."
  );
}

// Lee un texto en voz alta con la voz natural de Gemini del
// instructor. Devuelve una promesa: true cuando el audio terminó de
// sonar, false si la persona apagó la voz, no hay sesión, no hay
// internet, el servidor falló o el texto está vacío. En esos casos
// solo queda el texto. Antes de hablar, corta cualquier lectura
// anterior. onEnd se llama cuando la voz termina; opts.onStart
// cuando el audio empezó a sonar de verdad, y opts.onError con el
// motivo cuando no suena nada (la vista lo muestra: jamás falla en
// silencio).
export function speakNutriologoText(
  text: string,
  guia: InstructorGuia,
  onEnd?: () => void,
  token?: string,
  opts?: GeminiVoiceOptions,
): Promise<boolean> {
  if (!nutriologoVoiceEnabled()) return Promise.resolve(false);
  const clean = cleanSpeechText(text);
  if (!clean) return Promise.resolve(false);
  return speakGeminiText(clean, guia as GeminiVoiceGuia, token ?? "", onEnd, opts);
}

// Ruta del saludo pregrabado del nutriólogo con la voz Gemini del
// guía (Valeria: Kore, Marco: Fenrir), o null si aún no se generó:
// entonces la app usa la voz Gemini en línea.
export function nutriologoGreetingClip(guia: InstructorGuia): string | null {
  return nutriologoGreetingClipPath(guia);
}

// Lee la presentación del nutriólogo en voz alta.
export function speakNutriologoGreeting(
  guia: InstructorGuia,
  onEnd?: () => void,
  token?: string,
  opts?: GeminiVoiceOptions,
): Promise<boolean> {
  return speakNutriologoText(nutriologoGreeting(), guia, onEnd, token, opts);
}

// Lee la presentación con el clip pregrabado (sin internet, sin
// sesión): mismo contrato que speakNutriologoGreeting (onEnd al
// terminar, opts.onStart al empezar, opts.onError si no suena).
// Devuelve false si no hay clip o la voz está apagada. El clip lo
// corta stopNutriologoVoice igual que una lectura de Gemini.
export function speakNutriologoGreetingClip(
  guia: InstructorGuia,
  onEnd?: () => void,
  opts?: GeminiVoiceOptions,
): Promise<boolean> {
  if (!nutriologoVoiceEnabled()) return Promise.resolve(false);
  const src = nutriologoGreetingClip(guia);
  if (!src) return Promise.resolve(false);
  return playLocalVoiceClip(src, onEnd, opts);
}
