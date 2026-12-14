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
// El primer trozo es corto a propósito: generar 1800 caracteres
// tarda varios segundos y la voz no sonaba hasta tenerlo todo.
// Con un primer trozo de ~360 caracteres el audio empieza casi al
// momento y el resto se descarga mientras suena (ver
// speakGeminiText). Los textos cortos no cambian: siguen en una
// sola llamada.
const FIRST_CHUNK_MAX_CHARS = 360;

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

// Parte un texto largo en trozos sin partir frases: cada trozo es
// una llamada al servidor. El primer trozo es corto
// (FIRST_CHUNK_MAX_CHARS) para que la voz empiece a sonar rápido;
// los demás van hasta MAX_CHARS_PER_CALL. Si el texto entero cabe
// en el primer trozo, es una sola llamada, como antes.
export function splitTtsChunks(text: string): string[] {
  const clean = text.trim().replace(/\s+/g, " ");
  if (!clean) return [];
  if (clean.length <= FIRST_CHUNK_MAX_CHARS) return [clean];
  const sentences = clean.match(/[^.!?]+[.!?]+["»)]?/g) ?? [clean];
  const out: string[] = [];
  const limit = () =>
    out.length === 0 ? FIRST_CHUNK_MAX_CHARS : MAX_CHARS_PER_CALL;
  let acc = "";
  for (const s of sentences) {
    const piece = s.trim();
    if (!piece) continue;
    if (piece.length > limit()) {
      if (acc) {
        out.push(acc);
        acc = "";
      }
      // Una sola frase larguísima se parte por comas.
      const parts = piece.split(/,\s+/);
      let sub = "";
      for (const p of parts) {
        if (sub && sub.length + p.length + 2 > limit()) {
          out.push(sub);
          sub = p;
        } else {
          sub = sub ? `${sub}, ${p}` : p;
        }
      }
      if (sub) out.push(sub);
      continue;
    }
    if (acc && acc.length + piece.length + 1 > limit()) {
      out.push(acc);
      acc = piece;
    } else {
      acc = acc ? `${acc} ${piece}` : piece;
    }
  }
  if (acc) out.push(acc);
  return out;
}

// Caché de voces del servidor en el TELÉFONO (Cache Storage,
// mismo caché "eyn-media-v1" que los mp3 de los guías y los clips
// fijos): la primera vez que una voz del servidor suena con
// internet, el audio queda guardado en el teléfono y la siguiente
// vez suena SIN INTERNET, sin llamar al servidor ni gastar cuota.
// La clave es la misma que la del servidor (SHA-256 del texto
// normalizado + la voz), así el audio guardado aquí corresponde al
// mismo audio guardado allá. Cache Storage es un extra: si no está
// disponible o guardar falla, la voz suena igual en línea. El
// navegador puede desalojar el caché si el dispositivo se queda sin
// espacio; en ese caso la voz se vuelve a bajar con internet.
const TTS_PHONE_CACHE = "eyn-media-v1";

// Texto canónico de la clave: misma normalización que el servidor
// (limitTtsText): sin espacios de más. Los trozos que manda el
// cliente ya vienen normalizados (splitTtsChunks), así que la clave
// coincide con la del servidor.
export function ttsCacheKeyText(text: string, voice: GeminiVoiceGuia): string {
  return `${voice}:${text.trim().replace(/\s+/g, " ")}`;
}

export async function ttsCacheKey(
  text: string,
  voice: GeminiVoiceGuia,
): Promise<string | null> {
  try {
    const subtle = globalThis.crypto?.subtle;
    if (!subtle) return null;
    const data = new TextEncoder().encode(ttsCacheKeyText(text, voice));
    const digest = await subtle.digest("SHA-256", data);
    return [...new Uint8Array(digest)]
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  } catch {
    return null;
  }
}

export function ttsCacheUrl(key: string): string {
  return `/tts-cache/${key}.wav`;
}

async function readPhoneTtsCache(key: string): Promise<Blob | null> {
  try {
    if (!("caches" in globalThis)) return null;
    const cache = await caches.open(TTS_PHONE_CACHE);
    const res = await cache.match(ttsCacheUrl(key));
    if (!res) return null;
    return await res.blob();
  } catch {
    return null;
  }
}

async function writePhoneTtsCache(key: string, blob: Blob): Promise<void> {
  try {
    if (!("caches" in globalThis)) return;
    const cache = await caches.open(TTS_PHONE_CACHE);
    await cache.put(
      ttsCacheUrl(key),
      new Response(blob, { headers: { "content-type": "audio/wav" } }),
    );
  } catch {
    // Sin caché: la voz suena igual, solo no queda guardada.
  }
}

// Descargas en curso, para no pedir dos veces el mismo audio: la
// precarga (prefetchGeminiText) y la reproducción comparten la
// misma promesa si piden el mismo texto con la misma voz.
const inFlightTts = new Map<string, Promise<Blob>>();

export function fetchTtsAudio(
  text: string,
  guia: GeminiVoiceGuia,
  token: string,
): Promise<Blob> {
  const flightKey = ttsCacheKeyText(text, guia);
  const existing = inFlightTts.get(flightKey);
  if (existing) return existing;
  const promise = fetchTtsAudioOnce(text, guia, token).finally(() => {
    if (inFlightTts.get(flightKey) === promise) {
      inFlightTts.delete(flightKey);
    }
  });
  inFlightTts.set(flightKey, promise);
  return promise;
}

async function fetchTtsAudioOnce(
  text: string,
  guia: GeminiVoiceGuia,
  token: string,
): Promise<Blob> {
  // Si el audio ya está guardado en el teléfono, suena sin
  // internet y sin llamar al servidor.
  const key = await ttsCacheKey(text, guia);
  if (key) {
    const hit = await readPhoneTtsCache(key);
    if (hit) return hit;
  }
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
  const blob = await res.blob();
  // Guardar en el teléfono para la próxima vez (sin internet).
  if (key) void writePhoneTtsCache(key, blob);
  return blob;
}

// Precarga el primer trozo de un texto que va a sonar enseguida
// (p. ej. la siguiente parte del guía mientras suena la actual):
// el audio queda en el caché del teléfono y al reproducirlo no hay
// espera. No suena nada ni avisa errores: si falla, la reproducción
// lo intentará de nuevo en su momento.
export function prefetchGeminiText(
  text: string,
  guia: GeminiVoiceGuia,
  token: string,
): void {
  if (!token || !text.trim() || !geminiVoiceSupported()) return;
  const first = splitTtsChunks(text)[0];
  if (!first) return;
  void fetchTtsAudio(first, guia, token).catch(() => {});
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
      audio.preload = "auto";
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
  // En cadena, sin esperar a tenerlo todo: el primer trozo suena en
  // cuanto llega y el siguiente se descarga MIENTRAS suena el
  // actual. Antes se esperaba a generar todos los trozos y la voz
  // tardaba varios segundos en empezar.
  let started = false;
  let nextFetch: Promise<Blob> | null = fetchTtsAudio(
    chunks[0]!,
    guia,
    token,
  );
  for (let i = 0; i < chunks.length; i++) {
    if (myId !== activePlayId) return false;
    let blob: Blob;
    try {
      blob = await nextFetch!;
    } catch (err) {
      if (myId !== activePlayId) return false;
      const status = (err as { status?: number }).status;
      if (status === 429) opts?.onError?.("cuota");
      else if (status === 401) opts?.onError?.("sin-sesion");
      else if (status) opts?.onError?.("servidor");
      else opts?.onError?.("sin-red");
      return false;
    }
    if (myId !== activePlayId) return false;
    // Descargar el siguiente trozo mientras suena este.
    nextFetch =
      i + 1 < chunks.length
        ? fetchTtsAudio(chunks[i + 1]!, guia, token)
        : null;
    // Si el siguiente falla, el error se atiende en su turno; sin
    // esto quedaría como rechazo sin manejar si cortan la voz.
    nextFetch?.catch(() => {});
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
