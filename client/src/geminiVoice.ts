// Voz natural de Gemini: el cliente pide el audio al servidor
// (POST /api/tts) y lo reproduce. La voz del teléfono
// (speechSynthesis) quedó fuera por orden de Salvador: sonaba
// robotizada. Sin internet o si el servidor falla, NO se escucha
// nada: solo queda el texto, jamás la voz robotizada.
//
// Una lectura = una llamada al servidor (textos cortos, máx. 1800
// caracteres por llamada). Los textos largos se parten en trozos por
// frase y se escuchan en orden. Cada lectura nueva corta la anterior.
// La voz se elige por instructor: Valeria (mujer) o Marco (hombre);
// el servidor la traduce a la voz de Gemini (Kore / Fenrir).
//
// Dos cosas que la primera versión no tenía y que hacían que la voz
// no se escuchara sin que nadie supiera por qué:
//   1. Desbloqueo de audio (unlockGeminiAudio): en el teléfono, un
//      audio que empieza segundos después del toque (la llamada al
//      servidor tarda) se bloquea porque el gesto ya caducó. Tocar
//      un sonido mudo DENTRO del gesto desbloquea los audios que
//      vienen después. Se llama desde los botones y al tocar la
//      pestaña.
//   2. Sin fallos en silencio: speakGeminiText avisa con onStart
//      cuando el audio EMPEZÓ a sonar de verdad, y con onError
//      (motivo: sin-sesion, sin-red, servidor, cuota o
//      reproduccion) cuando no suena. La vista muestra el motivo
//      en vez de quedarse muda. "cuota" es cuando el servidor
//      responde 429: se acabó la voz gratis de hoy (la cuota es
//      por día y se libera a medianoche, hora del Pacífico).

export type GeminiVoiceGuia = "valeria" | "marco";

export type GeminiVoiceFailure =
  | "sin-sesion"
  | "sin-red"
  | "servidor"
  | "cuota"
  | "reproduccion";

export interface GeminiVoiceOptions {
  // Se llama cuando el audio empezó a sonar de verdad.
  onStart?: () => void;
  // Se llama cuando la voz no suena, con el motivo.
  onError?: (reason: GeminiVoiceFailure) => void;
}

const MAX_CHARS_PER_CALL = 1800;

export function geminiVoiceSupported(): boolean {
  return (
    typeof window !== "undefined" && typeof window.Audio !== "undefined"
  );
}

// Desbloqueo de audio (ver comentario del encabezado): un sonido
// mudo tocado dentro del gesto del usuario. Si el navegador lo
// bloquea, no pasa nada y la voz se intenta igual. Solo hace falta
// una vez por sesión.
let unlockAudio: HTMLAudioElement | null = null;
let audioUnlocked = false;

function silentWavUrl(): string {
  // WAV mudo de 0,1 s (8 kHz, mono, 8 bits): 44 bytes de cabecera
  // + 800 muestras en silencio (en 8 bits, 128 es silencio).
  const samples = 800;
  const bytes = new Uint8Array(44 + samples);
  const view = new DataView(bytes.buffer);
  const writeStr = (off: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i));
  };
  writeStr(0, "RIFF");
  view.setUint32(4, 36 + samples, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, 8000, true);
  view.setUint32(28, 8000, true);
  view.setUint16(32, 1, true);
  view.setUint16(34, 8, true);
  writeStr(36, "data");
  view.setUint32(40, samples, true);
  bytes.fill(128, 44);
  return URL.createObjectURL(new Blob([bytes], { type: "audio/wav" }));
}

export function unlockGeminiAudio(): void {
  if (audioUnlocked || !geminiVoiceSupported()) return;
  try {
    if (!unlockAudio) {
      unlockAudio = new Audio(silentWavUrl());
      unlockAudio.volume = 0;
    }
    const played = unlockAudio.play();
    if (played) {
      played
        .then(() => {
          audioUnlocked = true;
        })
        .catch(() => {
          // Bloqueado: se reintenta en el siguiente toque.
        });
    }
  } catch {
    // Sin audio: la voz se intenta igual.
  }
}

let activeAudio: HTMLAudioElement | null = null;
let activeObjectUrl: string | null = null;
let activePlayId = 0;

export function stopGeminiVoice(): void {
  activePlayId++;
  try {
    activeAudio?.pause();
  } catch {
    // Sin audio: no hay nada que cortar.
  }
  activeAudio = null;
  if (activeObjectUrl) {
    try {
      URL.revokeObjectURL(activeObjectUrl);
    } catch {
      // La URL ya no existe: nada que liberar.
    }
    activeObjectUrl = null;
  }
}

// Parte un texto largo en trozos de hasta MAX_CHARS_PER_CALL sin
// partir frases: cada trozo es una llamada al servidor.
export function splitTtsChunks(text: string): string[] {
  const clean = text.trim().replace(/\s+/g, " ");
  if (!clean) return [];
  const sentences = clean.match(/[^.!?]+[.!?]+["»)]?/g) ?? [clean];
  const out: string[] = [];
  let acc = "";
  for (const s of sentences) {
    const piece = s.trim();
    if (!piece) continue;
    if (piece.length > MAX_CHARS_PER_CALL) {
      if (acc) {
        out.push(acc);
        acc = "";
      }
      // Una sola frase larguísima se parte por comas.
      const parts = piece.split(/,\s+/);
      let sub = "";
      for (const p of parts) {
        if (sub && sub.length + p.length + 2 > MAX_CHARS_PER_CALL) {
          out.push(sub);
          sub = p;
        } else {
          sub = sub ? `${sub}, ${p}` : p;
        }
      }
      if (sub) out.push(sub);
      continue;
    }
    if (acc && acc.length + piece.length + 1 > MAX_CHARS_PER_CALL) {
      out.push(acc);
      acc = piece;
    } else {
      acc = acc ? `${acc} ${piece}` : piece;
    }
  }
  if (acc) out.push(acc);
  return out;
}

async function fetchTtsAudio(
  text: string,
  guia: GeminiVoiceGuia,
  token: string,
): Promise<Blob> {
  const res = await fetch("/api/tts", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ token, text, voice: guia }),
  });
  if (!res.ok) {
    const err = new Error(`La voz respondió ${res.status}.`) as Error & {
      status?: number;
    };
    err.status = res.status;
    throw err;
  }
  return await res.blob();
}

// Reproduce un audio y resuelve true al terminar, false si se cortó
// (pausa) o falló. La pausa también resuelve: al cortar la voz con
// stopGeminiVoice la espera no se queda colgada. onStarted se llama
// cuando el audio EMPEZÓ a sonar de verdad (la promesa de play se
// cumplió): ahí es donde la vista marca "hablando".
function playAudioBlob(
  blob: Blob,
  playId: number,
  onStarted?: () => void,
): Promise<boolean> {
  return new Promise((resolve) => {
    let done = false;
    const finish = (ok: boolean) => {
      if (done) return;
      done = true;
      if (activeObjectUrl) {
        try {
          URL.revokeObjectURL(activeObjectUrl);
        } catch {
          // La URL ya no existe.
        }
        activeObjectUrl = null;
      }
      if (activeAudio) {
        activeAudio.onended = null;
        activeAudio.onerror = null;
        activeAudio.onpause = null;
      }
      resolve(ok);
    };
    try {
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      activeAudio = audio;
      activeObjectUrl = url;
      audio.onended = () => finish(true);
      audio.onerror = () => finish(false);
      audio.onpause = () => {
        // Si la pausa la ordenó otra lectura, no es el final natural.
        if (playId !== activePlayId) finish(false);
      };
      const played = audio.play();
      if (played) {
        played.then(() => onStarted?.()).catch(() => finish(false));
      }
    } catch {
      finish(false);
    }
  });
}

// Reproduce un clip de audio local ya generado (mp3 en la app, p.
// ej. el saludo pregrabado del nutriólogo o la técnica pregrabada
// de un ejercicio): misma maquinaria que la voz de Gemini (un solo
// audio a la vez; stopGeminiVoice lo corta) y mismo aviso de
// onStart/onError. No llama al servidor: suena también sin
// internet y sin sesión. Devuelve true cuando el audio terminó de
// sonar y false si no sonó.
export function playLocalVoiceClip(
  src: string,
  onEnd?: () => void,
  opts?: GeminiVoiceOptions,
): Promise<boolean> {
  if (!geminiVoiceSupported()) return Promise.resolve(false);
  stopGeminiVoice();
  const myId = ++activePlayId;
  return new Promise((resolve) => {
    let done = false;
    let started = false;
    const finish = (ok: boolean) => {
      if (done) return;
      done = true;
      if (activeAudio) {
        activeAudio.onended = null;
        activeAudio.onerror = null;
        activeAudio.onpause = null;
      }
      resolve(ok);
    };
    try {
      const audio = new Audio(src);
      activeAudio = audio;
      audio.onended = () => {
        if (myId === activePlayId) {
          activeAudio = null;
          onEnd?.();
        }
        finish(true);
      };
      audio.onerror = () => finish(false);
      audio.onpause = () => {
        // Si la pausa la ordenó otra lectura, no es el final natural.
        if (myId !== activePlayId) finish(false);
      };
      const played = audio.play();
      if (played) {
        played
          .then(() => {
            started = true;
            opts?.onStart?.();
          })
          .catch(() => {
            if (!started) opts?.onError?.("reproduccion");
            finish(false);
          });
      }
    } catch {
      finish(false);
    }
  });
}

// Lee un texto con la voz natural de Gemini. Devuelve true cuando el
// audio terminó de sonar (onEnd se llama al terminar todos los
// trozos) y false si no hay voz (sin sesión, sin internet, el
// servidor falló o el texto está vacío). Antes de hablar, corta
// cualquier lectura anterior. Si el servidor no responde, solo queda
// el texto: jamás suena la voz robotizada del teléfono.
// opts.onStart se llama cuando el audio EMPEZÓ a sonar de verdad
// (ahí la vista marca "hablando"); opts.onError, con el motivo,
// cuando no suena nada. Sin estos avisos la voz fallaba en silencio
// y nadie sabía si era la sesión, la red, el servidor o el
// navegador bloqueando la reproducción.
export async function speakGeminiText(
  text: string,
  guia: GeminiVoiceGuia,
  token: string,
  onEnd?: () => void,
  opts?: GeminiVoiceOptions,
): Promise<boolean> {
  if (!token || !text.trim() || !geminiVoiceSupported()) {
    if (!token) opts?.onError?.("sin-sesion");
    return false;
  }
  stopGeminiVoice();
  const myId = ++activePlayId;
  const chunks = splitTtsChunks(text);
  if (chunks.length === 0) return false;
  let blobs: Blob[];
  try {
    blobs = await Promise.all(
      chunks.map((c) => fetchTtsAudio(c, guia, token)),
    );
  } catch (err) {
    const status = (err as { status?: number }).status;
    if (status === 429) opts?.onError?.("cuota");
    else if (status === 401) opts?.onError?.("sin-sesion");
    else if (status) opts?.onError?.("servidor");
    else opts?.onError?.("sin-red");
    return false;
  }
  if (myId !== activePlayId) return false;
  let started = false;
  for (const blob of blobs) {
    if (myId !== activePlayId) return false;
    const ok = await playAudioBlob(blob, myId, () => {
      if (!started) {
        started = true;
        opts?.onStart?.();
      }
    });
    if (!ok) {
      // Si nunca empezó a sonar, el navegador bloqueó la
      // reproducción (el gesto ya caducó) o el audio falló.
      if (!started) opts?.onError?.("reproduccion");
      return false;
    }
  }
  if (myId === activePlayId) {
    activeAudio = null;
    onEnd?.();
  }
  return true;
}
