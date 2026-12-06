// Voz natural de Gemini para el nutriólogo virtual y el chef.
// La voz del teléfono (speechSynthesis) sonaba robotizada y Salvador
// ordenó quitarla: ahora el servidor genera el audio con la API
// nativa de Gemini (texto a voz) y el cliente solo lo reproduce.
//
// API (docs oficiales, https://ai.google.dev/gemini-api/docs/speech-generation):
//   POST {base}/interactions
//   cabecera x-goog-api-key: <misma INFERENCE_API_KEY de Gemini>
//   cuerpo: { model, input: [{ type: "user_input", content: [{ type: "text",
//             text, annotations: [{ type: "speech_metadata", style }] }] }],
//             response_format: { type: "audio" },
//             generation_config: { speech_config: [{ voice }] } }
//   respuesta: steps[] -> el último model_output trae content[] con
//   { type: "audio", data: "<base64>" }. Los modelos gemini-3.8-flash-tts
//   devuelven WAV completo (RIFF, 24 kHz, mono, 16 bits); los modelos
//   preview anteriores devolvían PCM crudo (audio/l16), que aquí se
//   envuelve en WAV.
// Modelos: INFERENCE_TTS_MODEL (por defecto gemini-3.8-flash-tts);
//   si ese modelo no existe en el proyecto, se reintenta con
//   gemini-3.1-flash-tts-preview (misma forma de llamada).
// Voces predefinidas de Gemini (30, multilingües: el idioma sale del
// texto, en español suenan en español): Valeria -> Kore (mujer),
// Marco -> Fenrir (hombre). Se pueden cambiar con TTS_VOICE_FEMALE /
// TTS_VOICE_MALE.
// Base nativa: INFERENCE_NATIVE_BASE_URL, o INFERENCE_BASE_URL sin el
// "/openai" final (Render trae .../v1beta/openai), o la de Gemini.
//
// Cuota (nivel gratuito, sin tarjeta): la página oficial de límites
// no publica el RPD gratuito exacto de los modelos TTS en el texto
// consultado, así que el código no depende de ningún número: textos
// cortos (máx. 2000 caracteres, una llamada por lectura), una llamada
// como mucho cada segundo, y si Google responde 429 la app solo
// muestra el texto (nunca vuelve a la voz robotizada del teléfono).
// Sin INFERENCE_API_KEY no hay voz: se lanza TtsNotConfiguredError y
// la app sigue en texto.

export class TtsNotConfiguredError extends Error {
  constructor() {
    super("TTS_NOT_CONFIGURED");
    this.name = "TtsNotConfiguredError";
  }
}

export class TtsRateLimitedError extends Error {
  constructor() {
    super("La voz está ocupada ahora mismo. Inténtalo en un momento.");
    this.name = "TtsRateLimitedError";
  }
}

export class TtsError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "TtsError";
  }
}

export type TtsVoice = "valeria" | "marco";

export const TTS_MAX_CHARS = 2000;
// Mínimo entre llamadas (1 s por defecto; TTS_MIN_INTERVAL_MS lo
// cambia, sobre todo para las pruebas).
function minIntervalMs(): number {
  const raw = Number(process.env.TTS_MIN_INTERVAL_MS ?? 1000);
  return Number.isFinite(raw) && raw >= 0 ? raw : 1000;
}
const TTS_TIMEOUT_MS = 30_000;
const DEFAULT_TTS_MODEL = "gemini-3.8-flash-tts";
const FALLBACK_TTS_MODEL = "gemini-3.1-flash-tts-preview";
const DEFAULT_NATIVE_BASE = "https://generativelanguage.googleapis.com/v1beta";

// Estilo fijo y corto: una voz cálida y cercana, a ritmo natural.
// El mismo en todas las lecturas para que la voz no cambie de un
// turno a otro.
const TTS_STYLE = "warm and friendly, speaking at a natural pace";

// La voz de Gemini que suena para cada instructor. Kore es voz de
// mujer y Fenrir de hombre en la biblioteca predefinida de Gemini.
export function geminiVoiceName(voice: TtsVoice): string {
  if (voice === "valeria") {
    return process.env.TTS_VOICE_FEMALE ?? "Kore";
  }
  return process.env.TTS_VOICE_MALE ?? "Fenrir";
}

export function ttsConfigured(): boolean {
  return Boolean(process.env.INFERENCE_API_KEY);
}

function nativeBaseUrl(): string {
  const explicit = process.env.INFERENCE_NATIVE_BASE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");
  const openAi = process.env.INFERENCE_BASE_URL?.trim() ?? "";
  if (openAi) {
    return openAi.replace(/\/$/, "").replace(/\/openai$/, "");
  }
  return DEFAULT_NATIVE_BASE;
}

function ttsModel(): string {
  return process.env.INFERENCE_TTS_MODEL?.trim() || DEFAULT_TTS_MODEL;
}

// Corta el texto a TTS_MAX_CHARS sin partir una frase por la mitad:
// se queda con las frases completas que caben.
export function limitTtsText(text: string): string {
  const clean = text.trim().replace(/\s+/g, " ");
  if (clean.length <= TTS_MAX_CHARS) return clean;
  const sentences =
    clean.match(/[^.!?]+[.!?]+["»)]?/g) ?? [clean];
  let out = "";
  for (const s of sentences) {
    const next = out ? `${out} ${s.trim()}` : s.trim();
    if (next.length > TTS_MAX_CHARS) break;
    out = next;
  }
  return out || clean.slice(0, TTS_MAX_CHARS);
}

// Envoltorio WAV mínimo (44 bytes) para PCM crudo s16le 24 kHz mono.
export function pcmToWav(pcm: Buffer): Buffer {
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20); // PCM
  header.writeUInt16LE(1, 22); // mono
  header.writeUInt32LE(24000, 24);
  header.writeUInt32LE(24000 * 2, 28); // byte rate
  header.writeUInt16LE(2, 32); // block align
  header.writeUInt16LE(16, 34); // bits
  header.write("data", 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

function isWav(bytes: Buffer): boolean {
  return (
    bytes.length >= 12 &&
    bytes.toString("ascii", 0, 4) === "RIFF" &&
    bytes.toString("ascii", 8, 12) === "WAVE"
  );
}

interface InteractionsStep {
  type?: string;
  content?: { type?: string; data?: string }[];
}

interface InteractionsResponse {
  steps?: InteractionsStep[];
  // Forma vieja (generateContent), por si el endpoint la devuelve.
  candidates?: {
    content?: { parts?: { inlineData?: { data?: string } }[] };
  }[];
}

function extractAudioBase64(data: InteractionsResponse): string | null {
  const steps = Array.isArray(data.steps) ? data.steps : [];
  for (let i = steps.length - 1; i >= 0; i--) {
    const step = steps[i];
    if (step?.type !== "model_output") continue;
    const contents = Array.isArray(step.content) ? step.content : [];
    for (let j = contents.length - 1; j >= 0; j--) {
      const item = contents[j];
      if (item?.type === "audio" && typeof item.data === "string" && item.data) {
        return item.data;
      }
    }
  }
  const candidates = Array.isArray(data.candidates) ? data.candidates : [];
  for (const c of candidates) {
    const parts = c?.content?.parts ?? [];
    for (const p of parts) {
      const b64 = p?.inlineData?.data;
      if (typeof b64 === "string" && b64) return b64;
    }
  }
  return null;
}

// Las llamadas van en serie, como mucho una por segundo: así no se
// golpea el límite por minuto del nivel gratuito con ráfagas (por
// ejemplo, al abrir la pestaña y preguntar a la vez).
let lastCallAt = 0;
let chain: Promise<void> = Promise.resolve();

async function callTtsModel(args: {
  model: string;
  text: string;
  voiceName: string;
  apiKey: string;
}): Promise<Buffer> {
  const url = `${nativeBaseUrl()}/interactions`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TTS_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-goog-api-key": args.apiKey,
      },
      body: JSON.stringify({
        model: args.model,
        input: [
          {
            type: "user_input",
            content: [
              {
                type: "text",
                text: args.text,
                annotations: [
                  {
                    type: "speech_metadata",
                    style: TTS_STYLE,
                  },
                ],
              },
            ],
          },
        ],
        response_format: { type: "audio" },
        generation_config: {
          speech_config: [{ voice: args.voiceName }],
        },
      }),
      signal: controller.signal,
    });
    if (res.status === 429) throw new TtsRateLimitedError();
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      const err = new TtsError(
        `Gemini respondió ${res.status} al generar la voz.${detail ? ` ${detail.slice(0, 200)}` : ""}`,
      );
      (err as TtsError & { status?: number }).status = res.status;
      throw err;
    }
    const data = (await res.json()) as InteractionsResponse;
    const b64 = extractAudioBase64(data);
    if (!b64) {
      throw new TtsError("Gemini no devolvió audio.");
    }
    const bytes = Buffer.from(b64, "base64");
    if (bytes.length === 0) throw new TtsError("Gemini devolvió audio vacío.");
    return isWav(bytes) ? bytes : pcmToWav(bytes);
  } finally {
    clearTimeout(timer);
  }
}

// Genera el audio (WAV) de un texto corto en español, con la voz del
// instructor. Una sola llamada por lectura. Si el modelo principal no
// existe en el proyecto (404), se reintenta con el modelo de respaldo.
// Cualquier fallo (sin clave, 429, error de red) se propaga como error
// y el cliente se queda en texto: jamás se usa la voz del teléfono.
export async function synthesizeSpeech(args: {
  text: string;
  voice: TtsVoice;
}): Promise<Buffer> {
  const apiKey = process.env.INFERENCE_API_KEY ?? "";
  if (!apiKey) throw new TtsNotConfiguredError();
  const text = limitTtsText(args.text);
  if (!text) throw new TtsError("No hay texto para leer.");
  const voiceName = geminiVoiceName(args.voice);
  const model = ttsModel();

  const run = chain.then(async () => {
    const now = Date.now();
    const wait = minIntervalMs() - (now - lastCallAt);
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    lastCallAt = Date.now();
    try {
      return await callTtsModel({ model, text, voiceName, apiKey });
    } catch (err) {
      const status = (err as { status?: number }).status;
      if (status === 404 && model !== FALLBACK_TTS_MODEL) {
        return await callTtsModel({
          model: FALLBACK_TTS_MODEL,
          text,
          voiceName,
          apiKey,
        });
      }
      throw err;
    }
  });
  // La cadena no se rompe si esta llamada falla: la siguiente espera
  // su turno igual.
  chain = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}
