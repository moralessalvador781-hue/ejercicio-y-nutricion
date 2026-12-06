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

export type GeminiVoiceGuia = "valeria" | "marco";

const MAX_CHARS_PER_CALL = 1800;

export function geminiVoiceSupported(): boolean {
  return (
    typeof window !== "undefined" && typeof window.Audio !== "undefined"
  );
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
    throw new Error(`La voz respondió ${res.status}.`);
  }
  return await res.blob();
}

// Reproduce un audio y resuelve true al terminar, false si se cortó
// (pausa) o falló. La pausa también resuelve: al cortar la voz con
// stopGeminiVoice la espera no se queda colgada.
function playAudioBlob(blob: Blob, playId: number): Promise<boolean> {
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
        played.catch(() => finish(false));
      }
    } catch {
      finish(false);
    }
  });
}

// Lee un texto con la voz natural de Gemini. Devuelve true cuando el
// audio EMPEZÓ a sonar (onEnd se llama al terminar todos los trozos)
// y false si no hay voz (sin sesión, sin internet, el servidor falló
// o el texto está vacío). Antes de hablar, corta cualquier lectura
// anterior. Si el servidor no responde, solo queda el texto: jamás
// suena la voz robotizada del teléfono.
export async function speakGeminiText(
  text: string,
  guia: GeminiVoiceGuia,
  token: string,
  onEnd?: () => void,
): Promise<boolean> {
  if (!token || !text.trim() || !geminiVoiceSupported()) return false;
  stopGeminiVoice();
  const myId = ++activePlayId;
  const chunks = splitTtsChunks(text);
  if (chunks.length === 0) return false;
  let blobs: Blob[];
  try {
    blobs = await Promise.all(
      chunks.map((c) => fetchTtsAudio(c, guia, token)),
    );
  } catch {
    return false;
  }
  if (myId !== activePlayId) return false;
  for (const blob of blobs) {
    if (myId !== activePlayId) return false;
    const ok = await playAudioBlob(blob, myId);
    if (!ok) return false;
  }
  if (myId === activePlayId) {
    activeAudio = null;
    onEnd?.();
  }
  return true;
}
