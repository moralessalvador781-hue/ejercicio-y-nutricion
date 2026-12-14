// Cómo suena el guía: clip grabado cuando existe (sin internet)
// o voz Gemini en línea cuando no.
//
// El guía habla por PARTES (por ejemplo: frase grosera y luego la
// técnica). Cada parte tiene su texto y, si ya está grabada, su
// clip. Si el clip existe suena el archivo; si no, la parte se lee
// en línea con la voz Gemini. Así la app suena completa sin
// internet en cuanto todos los clips estén grabados, y no se rompe
// mientras falten: lo que no tiene clip se lee en vivo.
//
// Una sola voz a la vez: al empezar una parte se para lo que sonaba
// (clip o voz en línea). isCurrent protege las secuencias: si el
// temporizador se reinició o cambió de ejercicio, la secuencia vieja
// se para sola.
import {
  prefetchGeminiText,
  speakGeminiText,
  stopGeminiVoice,
} from "./geminiVoice";
import { cleanSpeechText } from "./nutriologoVoice";
import type { GuiaId } from "./guiaExigente";

export interface GuiaPart {
  text: string;
  clip?: string | null;
}

let clipAudio: HTMLAudioElement | null = null;

// Clips precargados: el archivo se descarga ANTES de que toque
// sonar (mientras suena la parte anterior), para que al llegar su
// turno empiece al instante en vez de esperar la descarga. Se
// guardan pocos (los próximos) para no llenar la memoria.
const MAX_PRELOADED_CLIPS = 6;
const preloadedClips = new Map<string, HTMLAudioElement>();

export function preloadGuiaClip(url: string): void {
  if (!url || preloadedClips.has(url)) return;
  try {
    const audio = new Audio(url);
    audio.preload = "auto";
    audio.load();
    preloadedClips.set(url, audio);
    while (preloadedClips.size > MAX_PRELOADED_CLIPS) {
      const oldest = preloadedClips.keys().next().value;
      if (!oldest || oldest === url) break;
      preloadedClips.delete(oldest);
    }
  } catch {
    // Sin precarga: el clip se descarga al sonar, como antes.
  }
}

export function stopGuiaClip(): void {
  if (clipAudio) {
    try {
      clipAudio.pause();
      clipAudio.currentTime = 0;
    } catch {
      // Sin audio que parar.
    }
    // No se borra el src: el archivo ya descargado se queda en el
    // caché del navegador y la próxima vez suena al instante.
    clipAudio = null;
  }
}

export function stopGuiaSpeech(): void {
  stopGuiaClip();
  stopGeminiVoice();
}

function playClip(url: string): Promise<boolean> {
  return new Promise((resolve) => {
    try {
      stopGuiaClip();
      stopGeminiVoice();
      // Si el clip ya se precargó, se usa ese elemento: el archivo
      // ya está descargado y suena sin espera.
      const audio = preloadedClips.get(url) ?? new Audio(url);
      preloadedClips.delete(url);
      audio.preload = "auto";
      try {
        audio.currentTime = 0;
      } catch {
        // Todavía sin metadatos: suena desde el principio igual.
      }
      clipAudio = audio;
      audio.onended = () => {
        if (clipAudio === audio) clipAudio = null;
        resolve(true);
      };
      audio.onerror = () => {
        if (clipAudio === audio) clipAudio = null;
        resolve(false);
      };
      void audio.play().catch(() => {
        if (clipAudio === audio) clipAudio = null;
        resolve(false);
      });
    } catch {
      resolve(false);
    }
  });
}

// Habla una parte: clip grabado si lo tiene, voz en línea si no.
// Si el clip falla, se lee en línea para no dejar la frase en
// silencio. Si no hay sesión (sin token), no suena nada.
export async function speakGuiaPart(
  part: GuiaPart,
  guia: GuiaId,
  token: string | undefined,
  isCurrent: () => boolean,
): Promise<void> {
  if (!isCurrent()) return;
  if (part.clip) {
    const ok = await playClip(part.clip);
    if (!isCurrent()) return;
    if (!ok && token) {
      stopGuiaClip();
      await speakGeminiText(cleanSpeechText(part.text), guia, token);
    }
    return;
  }
  if (token) {
    stopGuiaClip();
    await speakGeminiText(cleanSpeechText(part.text), guia, token);
  }
}

// Habla varias partes en orden. Si la secuencia quedó vieja
// (isCurrent falso), se para sola. Mientras suena una parte, la
// siguiente ya se está descargando (clip precargado o primer trozo
// de la voz en línea), para que entre sin pausa de espera.
export async function speakGuiaParts(
  parts: GuiaPart[],
  guia: GuiaId,
  token: string | undefined,
  isCurrent: () => boolean,
): Promise<void> {
  const preloadPart = (part: GuiaPart | undefined) => {
    if (!part) return;
    if (part.clip) preloadGuiaClip(part.clip);
    else if (token) {
      prefetchGeminiText(cleanSpeechText(part.text), guia, token);
    }
  };
  for (let i = 0; i < parts.length; i++) {
    if (!isCurrent()) return;
    preloadPart(parts[i + 1]);
    await speakGuiaPart(parts[i]!, guia, token, isCurrent);
  }
}
