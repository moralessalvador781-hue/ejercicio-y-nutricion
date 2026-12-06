// Prueba de la voz natural de Gemini (servidor).
// Uso: npx tsx scripts/test-tts.ts
// Pruebas puras, sin base de datos y sin llamar a Google: el fetch a
// Gemini se sustituye por un doble que devuelve audio falso. Verifica
// la forma exacta de la llamada (Interactions API, modelo, voz,
// estilo, clave por cabecera), la extracción del audio de la
// respuesta, el WAV (paso directo si ya trae RIFF, envoltura si es
// PCM crudo), el reintento con el modelo de respaldo y los errores
// (sin clave, 429, sin audio, texto vacío). La voz real se verifica
// en vivo tras el deploy, con la clave de Render.
import {
  geminiVoiceName,
  limitTtsText,
  pcmToWav,
  synthesizeSpeech,
  TTS_MAX_CHARS,
  TtsError,
  TtsNotConfiguredError,
  TtsRateLimitedError,
} from "../server/src/services/tts.ts";

process.env.INFERENCE_API_KEY = "clave-de-prueba";
process.env.TTS_MIN_INTERVAL_MS = "0";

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

const realFetch = globalThis.fetch;

interface Call {
  url: string;
  init: RequestInit & { headers?: Record<string, string> };
  body: Record<string, unknown>;
}

function fakeWavBytes(): Buffer {
  // WAV mínimo válido: RIFF + 4 bytes de PCM.
  const pcm = Buffer.from([0, 0, 0, 0]);
  return pcmToWav(pcm);
}

function mockFetch(handler: (call: Call) => Response) {
  const calls: Call[] = [];
  globalThis.fetch = (async (url: unknown, init?: RequestInit) => {
    const body = JSON.parse(
      String((init as { body?: string })?.body ?? "{}"),
    ) as Record<string, unknown>;
    const call: Call = {
      url: String(url),
      init: (init ?? {}) as Call["init"],
      body,
    };
    calls.push(call);
    return handler(call);
  }) as typeof fetch;
  return calls;
}

function jsonResponse(
  status: number,
  data: unknown,
): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function audioResponse(b64: string): Response {
  return jsonResponse(200, {
    steps: [
      {
        type: "model_output",
        content: [{ type: "audio", data: b64 }],
      },
    ],
  });
}

/* ------------------------- Voces y texto ------------------------- */

check(
  "Valeria usa la voz Kore de Gemini y Marco la voz Fenrir",
  geminiVoiceName("valeria") === "Kore" &&
    geminiVoiceName("marco") === "Fenrir",
);

check(
  "el texto corto pasa tal cual",
  limitTtsText("Hola, soy tu nutriólogo.") === "Hola, soy tu nutriólogo.",
);

check(
  "el texto largo se corta por frases completas, sin pasar el máximo",
  (() => {
    const long = `${"Frase corta. ".repeat(300)}Cola que no cabe.`;
    const out = limitTtsText(long);
    return (
      out.length <= TTS_MAX_CHARS &&
      out.endsWith(".") &&
      !out.includes("Cola que no cabe")
    );
  })(),
);

/* ------------------------- Envoltura WAV ------------------------- */

check(
  "pcmToWav pone cabecera RIFF válida (24 kHz, mono, 16 bits)",
  (() => {
    const wav = pcmToWav(Buffer.from([1, 2, 3, 4]));
    return (
      wav.toString("ascii", 0, 4) === "RIFF" &&
      wav.toString("ascii", 8, 12) === "WAVE" &&
      wav.readUInt32LE(24) === 24000 &&
      wav.readUInt16LE(22) === 1 &&
      wav.readUInt16LE(34) === 16 &&
      wav.length === 48
    );
  })(),
);

/* ------------------------- Llamada a Gemini ------------------------- */

{
  const calls = mockFetch(() =>
    audioResponse(fakeWavBytes().toString("base64")),
  );
  const wav = await synthesizeSpeech({
    text: "Hola, soy tu nutriólogo.",
    voice: "valeria",
  });
  const call = calls[0];
  const input = (
    call.body.input as { content: { text: string }[] }[]
  )[0];
  const speechConfig = (
    call.body.generation_config as {
      speech_config: { voice: string }[];
    }
  ).speech_config;
  check(
    "la llamada va a la API nativa de Gemini (Interactions), no a la compatible con OpenAI",
    call.url ===
      "https://generativelanguage.googleapis.com/v1beta/interactions",
    call.url,
  );
  check(
    "el modelo es gemini-3.8-flash-tts y la voz es Kore para Valeria",
    call.body.model === "gemini-3.8-flash-tts" &&
      speechConfig[0]?.voice === "Kore",
    JSON.stringify(call.body.model),
  );
  check(
    "el texto llega íntegro y la clave va por cabecera, nunca en el cuerpo",
    input.content[0]?.text === "Hola, soy tu nutriólogo." &&
      (call.init.headers as Record<string, string>)["x-goog-api-key"] ===
        "clave-de-prueba" &&
      !JSON.stringify(call.body).includes("clave-de-prueba"),
  );
  check(
    "el audio WAV que devuelve Gemini se pasa tal cual al cliente",
    wav.toString("ascii", 0, 4) === "RIFF" && wav.length === 48,
  );
  globalThis.fetch = realFetch;
}

{
  // Marco: voz Fenrir.
  const calls = mockFetch(() =>
    audioResponse(fakeWavBytes().toString("base64")),
  );
  await synthesizeSpeech({ text: "Vamos a preparar el alambre.", voice: "marco" });
  const speechConfig = (
    calls[0].body.generation_config as {
      speech_config: { voice: string }[];
    }
  ).speech_config;
  check(
    "Marco usa la voz Fenrir",
    speechConfig[0]?.voice === "Fenrir",
  );
  globalThis.fetch = realFetch;
}

{
  // PCM crudo (sin RIFF) se envuelve en WAV antes de mandarlo.
  const calls = mockFetch(() =>
    audioResponse(Buffer.from([9, 8, 7, 6, 5, 4]).toString("base64")),
  );
  const wav = await synthesizeSpeech({
    text: "Hola.",
    voice: "marco",
  });
  check(
    "el PCM crudo se envuelve en WAV (RIFF, 24 kHz, mono)",
    wav.toString("ascii", 0, 4) === "RIFF" &&
      wav.readUInt32LE(24) === 24000 &&
      wav.length === 50,
    `len=${wav.length}`,
  );
  void calls;
  globalThis.fetch = realFetch;
}

{
  // 404 en el modelo principal -> reintento con el de respaldo.
  const calls = mockFetch((call) =>
    call.body.model === "gemini-3.8-flash-tts"
      ? jsonResponse(404, { error: { message: "Model not found" } })
      : audioResponse(fakeWavBytes().toString("base64")),
  );
  const wav = await synthesizeSpeech({ text: "Hola.", voice: "valeria" });
  check(
    "si el modelo principal no existe, se reintenta con gemini-3.8-flash-lite-tts y llega el audio",
    calls.length === 2 &&
      calls[1].body.model === "gemini-3.8-flash-lite-tts" &&
      wav.toString("ascii", 0, 4) === "RIFF",
    `calls=${calls.length}`,
  );
  globalThis.fetch = realFetch;
}

{
  // 404 en toda la cadena -> error claro, sin colgarse.
  const calls = mockFetch(() =>
    jsonResponse(404, { error: { message: "Model not found" } }),
  );
  let err: unknown = null;
  try {
    await synthesizeSpeech({ text: "Hola.", voice: "valeria" });
  } catch (e) {
    err = e;
  }
  check(
    "si ningún modelo de la cadena existe, es error tras probar los tres",
    err instanceof TtsError && calls.length === 3,
    `calls=${calls.length} err=${String(err)}`,
  );
  globalThis.fetch = realFetch;
}

{
  // 500 en el principal -> un reintento con el mismo modelo y llega.
  let n = 0;
  const calls = mockFetch(() =>
    n++ === 0
      ? jsonResponse(500, { error: { message: "Model answered in text" } })
      : audioResponse(fakeWavBytes().toString("base64")),
  );
  const wav = await synthesizeSpeech({ text: "Hola.", voice: "marco" });
  check(
    "un 500 se reintenta una vez con el mismo modelo y llega el audio",
    calls.length === 2 &&
      calls[0].body.model === "gemini-3.8-flash-tts" &&
      calls[1].body.model === "gemini-3.8-flash-tts" &&
      wav.toString("ascii", 0, 4) === "RIFF",
    `calls=${calls.length}`,
  );
  globalThis.fetch = realFetch;
}

{
  // 429 en todos los modelos -> error de límite, sin audio.
  mockFetch(() => jsonResponse(429, { error: { message: "Quota" } }));
  let err: unknown = null;
  try {
    await synthesizeSpeech({ text: "Hola.", voice: "marco" });
  } catch (e) {
    err = e;
  }
  check(
    "429 de Gemini en toda la cadena es error de límite (la app se queda en texto)",
    err instanceof TtsRateLimitedError,
    String(err),
  );
  globalThis.fetch = realFetch;
}

{
  // 429 en el principal -> se prueba el siguiente modelo de la
  // cadena (la cuota es por modelo: el principal puede estar
  // saturado y el lite tener todavía) y llega el audio.
  const calls = mockFetch((call) =>
    call.body.model === "gemini-3.8-flash-tts"
      ? jsonResponse(429, { error: { message: "Quota" } })
      : audioResponse(fakeWavBytes().toString("base64")),
  );
  const wav = await synthesizeSpeech({ text: "Hola.", voice: "marco" });
  check(
    "429 en el principal no corta la cadena: el siguiente modelo da el audio",
    calls.length === 2 &&
      calls[0].body.model === "gemini-3.8-flash-tts" &&
      calls[1].body.model === "gemini-3.8-flash-lite-tts" &&
      wav.toString("ascii", 0, 4) === "RIFF",
    `calls=${calls.length} models=${calls.map((c) => String(c.body.model)).join(",")}`,
  );
  globalThis.fetch = realFetch;
}

{
  // Sin audio en la respuesta -> error claro.
  mockFetch(() => jsonResponse(200, { steps: [] }));
  let err: unknown = null;
  try {
    await synthesizeSpeech({ text: "Hola.", voice: "marco" });
  } catch (e) {
    err = e;
  }
  check(
    "si Gemini no devuelve audio, es error (nunca voz robotizada)",
    err instanceof TtsError,
    String(err),
  );
  globalThis.fetch = realFetch;
}

{
  // Sin clave -> no configurado, sin llamar a la red.
  delete process.env.INFERENCE_API_KEY;
  let calls = 0;
  globalThis.fetch = (async () => {
    calls++;
    return jsonResponse(200, {});
  }) as typeof fetch;
  let err: unknown = null;
  try {
    await synthesizeSpeech({ text: "Hola.", voice: "marco" });
  } catch (e) {
    err = e;
  }
  check(
    "sin INFERENCE_API_KEY no hay voz y no se llama a la red",
    err instanceof TtsNotConfiguredError && calls === 0,
    String(err),
  );
  process.env.INFERENCE_API_KEY = "clave-de-prueba";
  globalThis.fetch = realFetch;
}

{
  // Texto vacío -> error, sin llamar a la red.
  let calls = 0;
  globalThis.fetch = (async () => {
    calls++;
    return jsonResponse(200, {});
  }) as typeof fetch;
  let err: unknown = null;
  try {
    await synthesizeSpeech({ text: "   ", voice: "marco" });
  } catch (e) {
    err = e;
  }
  check(
    "el texto vacío es error y no se llama a la red",
    err instanceof TtsError && calls === 0,
    String(err),
  );
  globalThis.fetch = realFetch;
}

console.log(`\n${pass} PASS, ${fail} FAIL`);
if (fail > 0) process.exit(1);
