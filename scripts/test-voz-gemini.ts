// Prueba de la voz natural de Gemini (cliente).
// Uso: npx tsx scripts/test-voz-gemini.ts
// Pruebas puras, sin base de datos y sin llamar al servidor: el
// fetch a /api/tts se sustituye por un doble que devuelve un WAV
// falso, y el Audio del navegador por uno falso que termina al
// instante. Verifica que se pide el audio con la sesión y la voz
// correctas, que los textos largos se parten en trozos, que al
// cortar la voz la espera no se queda colgada y que sin sesión, sin
// internet o si el servidor falla, no suena nada (solo texto, jamás
// la voz robotizada del teléfono). La voz real se verifica en vivo
// tras el deploy.
import {
  geminiVoiceSupported,
  speakGeminiText,
  splitTtsChunks,
  stopGeminiVoice,
  unlockGeminiAudio,
} from "../client/src/geminiVoice.ts";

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

/* ------------------------- Sin navegador ------------------------- */

check(
  "sin navegador no hay voz de Gemini",
  geminiVoiceSupported() === false,
);

check(
  "sin navegador, leer devuelve false y no llama a la red",
  (await speakGeminiText("Hola.", "marco", "tok")) === false,
);

/* ------------------------- Navegador falso ------------------------- */

class FakeAudio {
  src = "";
  onended: (() => void) | null = null;
  onerror: (() => void) | null = null;
  onpause: (() => void) | null = null;
  played = false;
  constructor(src?: string) {
    if (src) this.src = src;
  }
  play(): Promise<void> {
    this.played = true;
    // El audio falso dura 10 ms: así el test que corta a los 5 ms
    // lo pilla siempre a mitad (con 0 ms era una carrera: 3 trozos
    // podían terminar antes del corte y el test fallaba a veces).
    setTimeout(() => this.onended?.(), 10);
    return Promise.resolve();
  }
  pause(): void {
    this.onpause?.();
  }
}

(globalThis as unknown as { window: unknown }).window = {
  Audio: FakeAudio,
};
(globalThis as unknown as { Audio: unknown }).Audio = FakeAudio;

check(
  "con navegador, la voz de Gemini está disponible",
  geminiVoiceSupported() === true,
);

/* ------------------------- Partir en trozos ------------------------- */

check(
  "el texto corto es un solo trozo",
  splitTtsChunks("Hola, soy tu nutriólogo.").length === 1,
);

check(
  "el texto vacío no da trozos",
  splitTtsChunks("   ").length === 0,
);

check(
  "el texto largo se parte en trozos de 1800 como mucho, sin partir frases",
  (() => {
    const long = `${"Come pollo con arroz. ".repeat(200)}`;
    const chunks = splitTtsChunks(long);
    return (
      chunks.length > 1 &&
      chunks.every((c) => c.length <= 1800 && c.endsWith(".")) &&
      chunks.join(" ") === long.trim()
    );
  })(),
);

/* ------------------------- Pedir y escuchar ------------------------- */

function wavBlob(): Blob {
  // 48 bytes con cabecera RIFF: no es audio real, solo ocupa el lugar.
  const bytes = new Uint8Array(48);
  bytes.set([0x52, 0x49, 0x46, 0x46], 0); // RIFF
  bytes.set([0x57, 0x41, 0x56, 0x45], 8); // WAVE
  return new Blob([bytes], { type: "audio/wav" });
}

interface TtsCall {
  url: string;
  body: Record<string, unknown>;
}

function mockTts(status: number): TtsCall[] {
  const calls: TtsCall[] = [];
  globalThis.fetch = (async (url: unknown, init?: RequestInit) => {
    calls.push({
      url: String(url),
      body: JSON.parse(String((init as { body?: string })?.body ?? "{}")),
    });
    if (status !== 200) {
      return new Response("{}", { status });
    }
    return new Response(wavBlob(), {
      status: 200,
      headers: { "content-type": "audio/wav" },
    });
  }) as typeof fetch;
  return calls;
}

{
  const calls = mockTts(200);
  let ended = false;
  const ok = await speakGeminiText(
    "Hola, soy tu nutriólogo.",
    "valeria",
    "sesion-123",
    () => {
      ended = true;
    },
  );
  // El audio falso termina al instante (setTimeout 0): dar un turno.
  await new Promise((r) => setTimeout(r, 10));
  check(
    "la voz pide el audio al servidor con la sesión y la voz Valeria",
    ok === true &&
      calls.length === 1 &&
      calls[0].url === "/api/tts" &&
      calls[0].body.token === "sesion-123" &&
      calls[0].body.voice === "valeria" &&
      calls[0].body.text === "Hola, soy tu nutriólogo.",
    JSON.stringify(calls[0]?.body),
  );
  check("al terminar el audio se llama a onEnd", ended === true);
  globalThis.fetch = realFetch;
}

{
  // Sin sesión no se pide nada: sin voz, solo texto.
  const calls = mockTts(200);
  let reason: string | null = null;
  const ok = await speakGeminiText("Hola.", "marco", "", undefined, {
    onError: (r) => {
      reason = r;
    },
  });
  check(
    "sin sesión no se pide audio ni suena nada, y se avisa el motivo",
    ok === false && calls.length === 0 && reason === "sin-sesion",
    `reason=${reason}`,
  );
  globalThis.fetch = realFetch;
}

{
  // El servidor falla (500): sin voz, solo texto, y se avisa el motivo.
  mockTts(500);
  let reason: string | null = null;
  const ok = await speakGeminiText("Hola.", "marco", "sesion-123", undefined, {
    onError: (r) => {
      reason = r;
    },
  });
  check(
    "si el servidor falla, no suena nada y se avisa que fue el servidor",
    ok === false && reason === "servidor",
    `reason=${reason}`,
  );
  globalThis.fetch = realFetch;
}

{
  // El servidor responde 429 (cuota del día agotada): sin voz, solo
  // texto, y se avisa que se acabó la voz de hoy, no que falta internet.
  mockTts(429);
  let reason: string | null = null;
  const ok = await speakGeminiText("Hola.", "marco", "sesion-123", undefined, {
    onError: (r) => {
      reason = r;
    },
  });
  check(
    "si el servidor responde 429, no suena nada y se avisa que se acabó la voz de hoy",
    ok === false && reason === "cuota",
    `reason=${reason}`,
  );
  globalThis.fetch = realFetch;
}

{
  // onStart avisa cuando el audio empezó a sonar de verdad.
  const calls = mockTts(200);
  let started = false;
  let ended = false;
  const ok = await speakGeminiText(
    "Hola, soy tu nutriólogo.",
    "valeria",
    "sesion-123",
    () => {
      ended = true;
    },
    {
      onStart: () => {
        started = true;
      },
    },
  );
  await new Promise((r) => setTimeout(r, 10));
  check(
    "onStart se llama cuando el audio empieza y onEnd cuando termina",
    ok === true && started === true && ended === true,
    `started=${started} ended=${ended}`,
  );
  void calls;
  globalThis.fetch = realFetch;
}

{
  // El desbloqueo de audio no rompe nada y la voz sigue sonando.
  unlockGeminiAudio();
  const calls = mockTts(200);
  const ok = await speakGeminiText("Hola.", "marco", "sesion-123");
  await new Promise((r) => setTimeout(r, 10));
  check(
    "tras desbloquear el audio, la voz suena igual",
    ok === true && calls.length === 1,
  );
  globalThis.fetch = realFetch;
}

{
  // Texto largo: una llamada por trozo, en orden.
  const calls = mockTts(200);
  const long = `${"Come pollo con arroz. ".repeat(200)}`;
  const chunks = splitTtsChunks(long);
  const ok = await speakGeminiText(long, "marco", "sesion-123");
  await new Promise((r) => setTimeout(r, 10));
  check(
    "el texto largo pide un audio por trozo, con el mismo texto en orden",
    ok === true &&
      calls.length === chunks.length &&
      calls.every((c, i) => c.body.text === chunks[i]),
    `calls=${calls.length} chunks=${chunks.length}`,
  );
  globalThis.fetch = realFetch;
}

{
  // Cortar la voz a mitad: la espera termina y onEnd no se llama.
  const calls = mockTts(200);
  let ended = false;
  const speaking = speakGeminiText(
    `${"Come pollo con arroz. ".repeat(200)}`,
    "marco",
    "sesion-123",
    () => {
      ended = true;
    },
  );
  // Cortar antes de que terminen los trozos.
  await new Promise((r) => setTimeout(r, 5));
  stopGeminiVoice();
  const ok = await speaking;
  await new Promise((r) => setTimeout(r, 10));
  check(
    "al cortar la voz, la lectura termina sin colgarse y sin onEnd",
    ok === false && ended === false,
    `ok=${ok} ended=${ended} calls=${calls.length}`,
  );
  globalThis.fetch = realFetch;
}

console.log(`\n${pass} PASS, ${fail} FAIL`);
if (fail > 0) process.exit(1);
