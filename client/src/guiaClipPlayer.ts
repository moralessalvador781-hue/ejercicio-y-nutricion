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
import { speakGeminiText, stopGeminiVoice } from "./geminiVoice";
import { cleanSpeechText } from "./nutriologoVoice";
import type { GuiaId } from "./guiaExigente";

export interface GuiaPart {
  text: string;
  clip?: string | null;
}

let clipAudio: HTMLAudioElement | null = null;

export function stopGuiaClip(): void {
  if (clipAudio) {
    try {
      clipAudio.pause();
    } catch {
      // Sin audio que parar.
    }
    clipAudio.src = "";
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
      const audio = new Audio(url);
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
// (isCurrent falso), se para sola.
export async function speakGuiaParts(
  parts: GuiaPart[],
  guia: GuiaId,
  token: string | undefined,
  isCurrent: () => boolean,
): Promise<void> {
  for (const part of parts) {
    if (!isCurrent()) return;
    await speakGuiaPart(part, guia, token, isCurrent);
  }
}
