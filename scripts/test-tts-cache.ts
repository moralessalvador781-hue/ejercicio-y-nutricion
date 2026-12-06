// Prueba del caché de voces TTS (servidor + teléfono).
// Uso: npx tsx scripts/test-tts-cache.ts
// Prueba pura, sin base de datos y sin llamar a Google: el almacén
// del servidor es un doble en memoria y el fetch a Gemini se
// sustituye por un doble que cuenta llamadas; el Cache Storage del
// teléfono se sustituye por un doble en memoria. Verifica:
//   - servidor: mismo texto + misma voz dos veces no vuelve a llamar
//     a Gemini; texto distinto o voz distinta genera nuevo; un fallo
//     (429) no se guarda y el siguiente intento reintenta; el
//     desalojo borra la voz menos usada primero; un audio que pasa el
//     tope no se guarda.
//   - teléfono: el audio que se reproduce queda guardado en Cache
//     Storage y la segunda vez no llama al servidor; texto distinto
//     vuelve a llamar; un 429 no deja nada guardado.
// La voz real y el almacenamiento real (Neon/B2) se verifican en vivo
// tras el deploy.
import {
  planEviction,
  speakWithCache,
  ttsCacheKey,
  ttsCacheObjectKey,
  TTS_CACHE_MAX_BYTES,
  type TtsCacheRow,
  type TtsCacheStore,
} from "../server/src/services/ttsCache.ts";
import { limitTtsText, TtsRateLimitedError } from "../server/src/services/tts.ts";
import {
  fetchTtsAudio,
  ttsCacheKey as phoneTtsCacheKey,
  ttsCacheUrl,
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

function fakeWav(): Buffer {
  // WAV mínimo: cabecera de 44 bytes + 4 bytes de PCM.
  const pcm = Buffer.from([0, 0, 0, 0]);
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(24000, 24);
  header.writeUInt32LE(24000 * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

/* ------------------------- Clave del caché ------------------------- */

check(
  "mismo texto y misma voz dan la misma clave",
  ttsCacheKey("Hola, soy tu nutriólogo.", "valeria") ===
    ttsCacheKey("Hola, soy tu nutriólogo.", "valeria"),
);

check(
  "la voz cambia la clave (mismo texto, Marco no es Valeria)",
  ttsCacheKey("Hola.", "valeria") !== ttsCacheKey("Hola.", "marco"),
);

check(
  "el texto cambia la clave",
  ttsCacheKey("Hola.", "valeria") !== ttsCacheKey("Adiós.", "valeria"),
);

check(
  "los espacios de más no cambian la clave (misma voz)",
  ttsCacheKey("Hola   mundo.", "valeria") ===
    ttsCacheKey("Hola mundo.", "valeria"),
);

check(
  "el texto largo se normaliza igual que al generar (límite de caracteres)",
  (() => {
    const long = `${"Frase corta. ".repeat(300)}Cola que no cabe.`;
    return (
      ttsCacheKey(long, "marco") ===
      ttsCacheKey(limitTtsText(long), "marco")
    );
  })(),
);

check(
  "el objeto vive bajo assets/tts-cache/<clave>.wav",
  ttsCacheObjectKey("abc123") === "assets/tts-cache/abc123.wav",
);

/* ------------------------- Desalojo (tope) ------------------------- */

function row(key: string, bytes: number, daysAgo: number): TtsCacheRow {
  return {
    key,
    objectKey: `assets/tts-cache/${key}.wav`,
    bytes,
    lastUsedAt: new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000),
  };
}

check(
  "si cabe, no se borra nada",
  planEviction([row("a", 10, 3), row("b", 10, 2)], 5, 100, 10).length === 0,
);

check(
  "si no cabe por MB, se borra la menos usada primero",
  (() => {
    const victims = planEviction(
      [row("vieja", 10, 5), row("media", 10, 3), row("nueva", 10, 1)],
      10,
      25,
      10,
    );
    return (
      victims.length === 2 &&
      victims[0].key === "vieja" &&
      victims[1].key === "media"
    );
  })(),
);

check(
  "si no cabe por número de audios, se borra la menos usada",
  (() => {
    const victims = planEviction(
      [row("vieja", 10, 5), row("media", 10, 3), row("nueva", 10, 1)],
      5,
      1000,
      3,
    );
    return victims.length === 1 && victims[0].key === "vieja";
  })(),
);

/* ------------------- Orquestador (servidor, doble) ------------------- */

function memoryStore(): TtsCacheStore & { puts: number } {
  const map = new Map<string, Buffer>();
  const store = {
    puts: 0,
    async get(key: string) {
      return map.get(key) ?? null;
    },
    async put(key: string, _voice: "valeria" | "marco", audio: Buffer) {
      store.puts++;
      map.set(key, audio);
    },
  };
  return store;
}

{
  // Misma voz dos veces: Gemini solo se llama una vez.
  const store = memoryStore();
  let calls = 0;
  const synthesize = async () => {
    calls++;
    return fakeWav();
  };
  const a = await speakWithCache({
    text: "Vamos a preparar el alambre.",
    voice: "marco",
    store,
    synthesize,
  });
  const b = await speakWithCache({
    text: "Vamos a preparar el alambre.",
    voice: "marco",
    store,
    synthesize,
  });
  check(
    "mismo texto + misma voz dos veces: Gemini solo se llama una vez",
    calls === 1 && a.equals(b),
    `calls=${calls}`,
  );
}

{
  // Texto distinto: genera nuevo. Voz distinta: genera nuevo.
  const store = memoryStore();
  let calls = 0;
  const synthesize = async () => {
    calls++;
    return fakeWav();
  };
  await speakWithCache({ text: "Texto uno.", voice: "marco", store, synthesize });
  await speakWithCache({ text: "Texto dos.", voice: "marco", store, synthesize });
  await speakWithCache({ text: "Texto uno.", voice: "valeria", store, synthesize });
  check(
    "texto distinto o voz distinta genera nuevo audio",
    calls === 3,
    `calls=${calls}`,
  );
}

{
  // Un fallo no se guarda: el siguiente intento reintenta.
  const store = memoryStore();
  let calls = 0;
  const synthesize = async () => {
    calls++;
    if (calls === 1) throw new TtsRateLimitedError();
    return fakeWav();
  };
  let err: unknown = null;
  try {
    await speakWithCache({ text: "Hola.", voice: "marco", store, synthesize });
  } catch (e) {
    err = e;
  }
  const ok = await speakWithCache({ text: "Hola.", voice: "marco", store, synthesize });
  check(
    "un 429 no se guarda: el primer intento falla y el segundo genera",
    err instanceof TtsRateLimitedError && calls === 2 && ok.length > 0,
    `calls=${calls}`,
  );
}

{
  // Un audio que pasa el tope no se guarda.
  const store = memoryStore();
  let calls = 0;
  const synthesize = async () => {
    calls++;
    return Buffer.alloc(TTS_CACHE_MAX_BYTES + 1);
  };
  await speakWithCache({ text: "Largo.", voice: "marco", store, synthesize });
  await speakWithCache({ text: "Largo.", voice: "marco", store, synthesize });
  check(
    "un audio que pasa el tope de MB no se guarda (se genera cada vez)",
    store.puts === 0 && calls === 2,
    `puts=${store.puts} calls=${calls}`,
  );
}

/* ----------------- Teléfono (Cache Storage, doble) ----------------- */

interface FakeCache {
  match(url: string): Promise<Response | undefined>;
  put(url: string, res: Response): Promise<void>;
}

{
  // Doble de Cache Storage en memoria.
  const saved = new Map<string, Blob>();
  const fakeCache: FakeCache = {
    async match(url: string) {
      const blob = saved.get(url);
      return blob ? new Response(blob) : undefined;
    },
    async put(url: string, res: Response) {
      saved.set(url, await res.blob());
    },
  };
  (globalThis as unknown as { caches: { open: (n: string) => Promise<FakeCache> } }).caches = {
    open: async () => fakeCache,
  };

  let fetchCalls = 0;
  const realFetch = globalThis.fetch;
  const wavBlob = new Blob([fakeWav()], { type: "audio/wav" });
  globalThis.fetch = (async () => {
    fetchCalls++;
    return new Response(wavBlob, { status: 200 });
  }) as typeof fetch;

  const key = await phoneTtsCacheKey("Vamos a preparar el alambre.", "marco");
  check("el teléfono calcula la clave SHA-256 (64 hex)", !!key && /^[0-9a-f]{64}$/.test(key), String(key));

  const first = await fetchTtsAudio("Vamos a preparar el alambre.", "marco", "token");
  const second = await fetchTtsAudio("Vamos a preparar el alambre.", "marco", "token");
  check(
    "el audio reproducido queda guardado en el teléfono: la segunda vez no llama al servidor",
    fetchCalls === 1 && first.size === second.size && first.size > 0,
    `fetchCalls=${fetchCalls}`,
  );
  check(
    "el audio quedó guardado bajo su clave en Cache Storage",
    !!key && saved.has(ttsCacheUrl(key)),
  );

  await fetchTtsAudio("Otro texto distinto.", "marco", "token");
  check(
    "texto distinto vuelve a llamar al servidor",
    fetchCalls === 2,
    `fetchCalls=${fetchCalls}`,
  );

  globalThis.fetch = (async () => {
    fetchCalls++;
    return new Response("{}", { status: 429 });
  }) as typeof fetch;
  let err: unknown = null;
  try {
    await fetchTtsAudio("Texto que falla.", "marco", "token");
  } catch (e) {
    err = e;
  }
  const failedKey = await phoneTtsCacheKey("Texto que falla.", "marco");
  check(
    "un 429 no deja nada guardado en el teléfono",
    (err as { status?: number }).status === 429 &&
      !!failedKey &&
      !saved.has(ttsCacheUrl(failedKey)),
  );

  globalThis.fetch = realFetch;
}

console.log(`\n${pass} PASS, ${fail} FAIL`);
if (fail > 0) process.exit(1);
