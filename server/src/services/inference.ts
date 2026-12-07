// Inferencia explícita — sustituye a ctx.inference de Muse.
// Proveedor: cualquier API compatible con OpenAI (chat completions),
// configurado con INFERENCE_BASE_URL / INFERENCE_API_KEY /
// INFERENCE_VISION_MODEL / INFERENCE_TEXT_MODEL (ver .env.example).
// Se usa para dos cosas, igual que en Muse:
//  - analyzeFood: foto de comida (+ detalle escrito) -> calorías/macros.
//  - translateTexts: traducir los textos de la app al idioma elegido.
//
// Proveedor por defecto: Gemini gratis de Google AI Studio (plan
// gratuito, sin tarjeta, 1.500 peticiones/día), por su endpoint
// compatible con OpenAI
// (https://generativelanguage.googleapis.com/v1beta/openai, modelo
// gemini-3.8-flash para visión y texto). Groq quedó descartado el
// 2026-12-05: bloquea el registro (signup_blocked) y su soporte
// cerró el caso sin desbloquearlo; ya no es el proveedor de nada
// en esta app. Si la visión devuelve 404 model_not_found, verificar
// el nombre del modelo vigente en AI Studio antes de fijarlo.
//
// Respaldo con Neon AI Gateway: si NO hay INFERENCE_API_KEY pero sí
// NEON_AI_GATEWAY_TOKEN (lo inyecta `neon deploy` cuando neon.ts
// declara aiGateway), la inferencia usa el gateway con base
// `${NEON_AI_GATEWAY_BASE_URL}/v1` (chat completions, skill
// neon-ai-gateway) y los modelos NEON_AI_GATEWAY_VISION_MODEL /
// NEON_AI_GATEWAY_TEXT_MODEL (por defecto gpt-5-mini, multimodal).
// OJO, LÍMITE HONESTO: el gateway NO sirve ningún modelo sin
// créditos prepagos, y comprar créditos exige tarjeta en la página
// de Billing de Neon (ver skill neon-ai-gateway). Sin tarjeta ni
// créditos, el gateway responde 403 y la app degrada igual que sin
// inferencia (ver abajo). Por eso Gemini gratis es el proveedor
// principal: el gateway es solo un respaldo si Salvador decide
// ponerle créditos algún día.
//
// SIN INFERENCE_API_KEY la app NO se rompe:
//  - analyzeFoodImage lanza InferenceNotConfiguredError: la acción
//    analyzeFood lo convierte en un mensaje claro y la persona puede
//    guardar la comida a mano con las calorías que ella calcule
//    (entrada manual, ver actions.ts).
//  - translateArray devuelve los textos originales en español y deja
//    un aviso en el log. La app sigue funcionando en español.

export class InferenceNotConfiguredError extends Error {
  constructor() {
    super("INFERENCE_NOT_CONFIGURED");
    this.name = "InferenceNotConfiguredError";
  }
}

export function inferenceConfigured(): boolean {
  return Boolean(
    process.env.INFERENCE_API_KEY ??
      process.env.GROQ_API_KEY ??
      process.env.NEON_AI_GATEWAY_TOKEN,
  );
}

const DEFAULT_BASE_URL = "https://generativelanguage.googleapis.com/v1beta/openai";
const DEFAULT_VISION_MODEL = "gemini-3.8-flash";
const DEFAULT_TEXT_MODEL = "gemini-3.8-flash";
// Modelos del AI Gateway de Neon (catálogo: gpt-5-mini, claude-sonnet-4-6,
// gemini-3-flash, ...). gpt-5-mini es multimodal, sirve para foto y texto.
const DEFAULT_GATEWAY_VISION_MODEL = "gpt-5-mini";
const DEFAULT_GATEWAY_TEXT_MODEL = "gpt-5-mini";

interface Provider {
  baseUrl: string;
  apiKey: string;
  visionModel: string;
  textModel: string;
}

// Resolución del proveedor, en orden:
//  1. Variables explícitas INFERENCE_* (Gemini por defecto). GROQ_API_KEY
//     se acepta como alias de INFERENCE_API_KEY por compatibilidad.
//  2. Neon AI Gateway (NEON_AI_GATEWAY_*, inyectadas por `neon deploy`).
//  3. Nada: se lanza InferenceNotConfiguredError y la app degrada.
function resolveProvider(): Provider {
  const explicitKey =
    process.env.INFERENCE_API_KEY ?? process.env.GROQ_API_KEY ?? "";
  if (explicitKey) {
    return {
      baseUrl: process.env.INFERENCE_BASE_URL ?? DEFAULT_BASE_URL,
      apiKey: explicitKey,
      visionModel:
        process.env.INFERENCE_VISION_MODEL ??
        process.env.INFERENCE_TEXT_MODEL ??
        DEFAULT_VISION_MODEL,
      textModel: process.env.INFERENCE_TEXT_MODEL ?? DEFAULT_TEXT_MODEL,
    };
  }
  const gatewayToken = process.env.NEON_AI_GATEWAY_TOKEN ?? "";
  const gatewayBase = process.env.NEON_AI_GATEWAY_BASE_URL ?? "";
  if (gatewayToken && gatewayBase) {
    return {
      // La base del gateway es el host pelado (sin ruta); el dialecto
      // chat-completions vive en /v1 (skill neon-ai-gateway).
      baseUrl: `${gatewayBase.replace(/\/$/, "")}/v1`,
      apiKey: gatewayToken,
      visionModel:
        process.env.NEON_AI_GATEWAY_VISION_MODEL ??
        DEFAULT_GATEWAY_VISION_MODEL,
      textModel:
        process.env.NEON_AI_GATEWAY_TEXT_MODEL ?? DEFAULT_GATEWAY_TEXT_MODEL,
    };
  }
  throw new InferenceNotConfiguredError();
}

interface ChatMessage {
  role: "system" | "user";
  content: unknown;
}

async function chat(args: {
  model: string;
  messages: ChatMessage[];
  json?: boolean;
  temperature?: number;
  timeoutMs?: number;
}): Promise<string> {
  const provider = resolveProvider();
  const res = await fetch(`${provider.baseUrl.replace(/\/$/, "")}/chat/completions`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${provider.apiKey}`,
    },
    body: JSON.stringify({
      model: args.model,
      messages: args.messages,
      ...(args.json === false
        ? {}
        : { response_format: { type: "json_object" } }),
      temperature: args.temperature ?? 0.2,
    }),
    // Sin timeout, una llamada colgada deja a la persona en
    // CALCULANDO para siempre: el servidor debe cortar a los 2
    // minutos y dejar el motivo en el log.
    signal: AbortSignal.timeout(args.timeoutMs ?? 120_000),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(
      `El proveedor de inferencia respondió ${res.status}${body ? `: ${body.slice(0, 300)}` : ""}`,
    );
  }
  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const text = data.choices?.[0]?.message?.content ?? "";
  if (!text) throw new Error("El proveedor de inferencia no devolvió texto.");
  return text;
}

// Extrae el JSON de la respuesta del modelo: algunos modelos
// envuelven el objeto en ```json ... ``` o le agregan texto
// antes o después, aunque se les pida solo JSON. Sin esto,
// JSON.parse falla y la estimación se pierde aunque el contenido
// sea válido. Función pura para probarla.
export function extractJsonModelOutput(text: string): unknown {
  const trimmed = text.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
  const candidate = fenced ? fenced[1] : trimmed;
  const start = candidate.indexOf("{");
  const end = candidate.lastIndexOf("}");
  if (start === -1 || end === -1 || end < start) {
    throw new SyntaxError("La respuesta del modelo no trae un objeto JSON.");
  }
  return JSON.parse(candidate.slice(start, end + 1));
}

// Clasifica el fallo real de una llamada a la IA para dejarlo en
// el log del servidor: sin esto, el cliente solo ve el mensaje
// genérico y la causa (cuota agotada, timeout, JSON inválido,
// sin configurar) es invisible. Función pura para probarla.
export function classifyInferenceError(err: unknown): string {
  if (err instanceof InferenceNotConfiguredError) return "sin_configurar";
  if (err instanceof Error) {
    if (err.name === "TimeoutError" || /timed out|aborted|abort/i.test(err.message))
      return "timeout";
    if (/429/.test(err.message)) return "rate_limit_429";
    if (err instanceof SyntaxError || /JSON/i.test(err.message)) return "json_invalido";
    if (/respondió \d+/.test(err.message)) return "proveedor_http";
    if (/no devolvió texto/.test(err.message)) return "sin_texto";
    return "desconocido";
  }
  return "desconocido";
}

// Chat de texto libre (sin JSON): lo usa "Tu nutriólogo" para
// responder en español sencillo. El modelo es el de texto del
// proveedor (Gemini gemini-3.8-flash por defecto).
export async function completeText(args: {
  system: string;
  user: string;
  temperature?: number;
}): Promise<string> {
  const model = resolveProvider().textModel;
  return chat({
    model,
    messages: [
      { role: "system", content: args.system },
      { role: "user", content: args.user },
    ],
    json: false,
    temperature: args.temperature ?? 0.3,
  });
}

export type { FoodEstimate, FoodItem, RawFoodItem } from "./foodEstimate.js";
import {
  applyFixedTable,
  estimateFromWrittenDetail,
  foodEstimateCacheKey,
  serverFoodEstimateStore,
  type FoodEstimate,
  type FoodEstimateStore,
  type RawFoodItem,
} from "./foodEstimate.js";

// Misma tarea que hacía ctx.inference.complete con visión en Muse:
// estima el platillo y sus calorías/macros desde la foto y/o el detalle.
//
// El resultado es un desglose por porción, no un total adivinado:
// la IA solo estima QUÉ hay y CUÁNTO (gramos por alimento); el
// servidor calcula las kcal de cada porción con su tabla fija y el
// total es la suma. La llamada va con temperatura 0 y el análisis
// queda guardado por foto (hash de la imagen + detalle): la misma
// foto da siempre el mismo resultado sin volver a llamar a la IA.
export async function analyzeFoodImage(args: {
  imageDataBase64?: string;
  mimeType?: string;
  detail?: string;
  store?: FoodEstimateStore | null;
}): Promise<FoodEstimate> {
  const detail = (args.detail ?? "").trim();
  // Detalle escrito con gramos de la tabla: cálculo directo, sin
  // gastar cuota ni depender de la IA. Va ANTES del caché para
  // que un análisis viejo aproximado no tape este cálculo exacto.
  if (!args.imageDataBase64 && detail !== "") {
    const direct = estimateFromWrittenDetail(detail);
    if (direct) return direct;
  }
  const cacheKey = foodEstimateCacheKey(args.imageDataBase64, detail);
  const store =
    args.store !== undefined
      ? args.store
      : await serverFoodEstimateStore().catch((err) => {
          console.error("[food-estimate] no se pudo crear el almacén del caché:", err);
          return null;
        });
  if (store && (args.imageDataBase64 || detail !== "")) {
    const cached = await store.get(cacheKey).catch((err) => {
      console.error("[food-estimate] no se pudo leer el caché:", err);
      return null;
    });
    if (cached) return { ...cached, cached: true };
  }
  const model = resolveProvider().visionModel;
  const parts: unknown[] = [
    {
      type: "text",
      text: [
        "Eres el estimador de calorías de la app Ejercicio y Nutrición.",
        "Analiza la comida (foto si viene, y/o la descripción escrita con platillo, ingredientes, porciones y preparación) y desglósala por porción: cada alimento que se ve en la foto o que la persona describió, con su cantidad en gramos y su medida casera (ej. 1 taza, 1 pieza, 2 cucharadas).",
        "Responde SOLO un objeto JSON con las claves: dish (nombre del platillo), items (lista de objetos con name, grams, measure, kcal, proteinG, carbsG, fatG — kcal y macros por porción según tu mejor estimación; el servidor los recalcula con su tabla fija cuando conoce el alimento), notes (una frase breve con la base de la estimación).",
        "No des un total aparte: el total es la suma de las porciones. Si algo no se distingue en la foto, no lo inventes: pon solo lo que se ve o lo que la persona describió.",
        detail ? `Descripción de la persona: ${detail}` : "",
      ]
        .filter(Boolean)
        .join(" "),
    },
  ];
  if (args.imageDataBase64) {
    parts.push({
      type: "image_url",
      image_url: {
        url: `data:${args.mimeType ?? "image/jpeg"};base64,${args.imageDataBase64}`,
      },
    });
  }
  const text = await (async () => {
    try {
      return await chat({
        model,
        messages: [{ role: "user", content: parts }],
        temperature: 0,
      });
    } catch (err) {
      // El error real queda en el log del servidor (motivo,
      // estado, timeout): el cliente solo ve el mensaje sencillo,
      // pero la causa ya no es invisible.
      console.error(
        "[food-estimate] falló la llamada a la IA:",
        classifyInferenceError(err),
        err instanceof Error ? err.message : err,
      );
      throw err;
    }
  })();
  let parsed: {
    dish?: unknown;
    items?: RawFoodItem[];
    calories?: unknown;
    proteinG?: unknown;
    carbsG?: unknown;
    fatG?: unknown;
    notes?: unknown;
  };
  try {
    parsed = extractJsonModelOutput(text) as typeof parsed;
  } catch (err) {
    console.error(
      "[food-estimate] la IA no devolvió JSON válido:",
      classifyInferenceError(err),
      "respuesta:",
      text.slice(0, 500),
    );
    throw new Error("La IA devolvió una respuesta que no se pudo leer. Inténtalo de nuevo.");
  }
  // Respaldo: si el modelo devuelve el formato viejo (total sin
  // ítems), se guarda como una sola porción marcada como estimada.
  let rawItems: RawFoodItem[] = Array.isArray(parsed.items)
    ? parsed.items
    : [];
  if (rawItems.length === 0 && parsed.calories != null) {
    rawItems = [
      {
        name: String(parsed.dish ?? detail ?? "Comida"),
        grams: 0,
        measure: "1 porción",
        kcal: Number(parsed.calories) || 0,
        proteinG:
          parsed.proteinG == null ? null : Number(parsed.proteinG),
        carbsG: parsed.carbsG == null ? null : Number(parsed.carbsG),
        fatG: parsed.fatG == null ? null : Number(parsed.fatG),
      },
    ];
  }
  if (rawItems.length === 0) {
    throw new Error(
      "No se distinguió ningún alimento en la foto. Escribe qué comiste para calcularlo.",
    );
  }
  const computed = applyFixedTable(rawItems);
  const result: FoodEstimate = {
    dish: String(parsed.dish ?? detail ?? "Comida"),
    items: computed.items,
    calories: computed.calories,
    proteinG: computed.proteinG,
    carbsG: computed.carbsG,
    fatG: computed.fatG,
    notes: String(parsed.notes ?? ""),
    cached: false,
  };
  if (store && (args.imageDataBase64 || detail !== "")) {
    await store.put(cacheKey, result).catch((err) => {
      console.error("[food-estimate] no se pudo guardar el análisis:", err);
    });
  }
  return result;
}

// Traducción por lotes en el orden pedido: recibe la lista de textos
// en español y devuelve las traducciones en el mismo orden, como
// hacía translateTexts con ctx.inference.
// Sin INFERENCE_API_KEY (o si el proveedor falla): devuelve los
// textos originales en español y deja un aviso en el log. La app
// sigue funcionando; solo no se traduce.
export async function translateArray(args: {
  texts: string[];
  targetLang: string;
}): Promise<string[]> {
  const langNames: Record<string, string> = {
    en: "inglés (English)",
    pt: "portugués (Português)",
    fr: "francés (Français)",
    de: "alemán (Deutsch)",
  };
  const model = resolveProvider().textModel;
  try {
    const text = await chat({
      model,
      messages: [
        {
          role: "user",
          content: [
            `Traduce cada uno de los siguientes textos del español al ${langNames[args.targetLang] ?? "inglés (English)"}.`,
            "Conserva exactamente los números, las unidades (kg, cm, kcal, g, segundos, series, repeticiones) y los nombres de comidas; mantén el tono claro, directo y motivador.",
            'Responde SOLO un objeto JSON con la clave "translations": una lista con una traducción por texto, en el mismo orden.',
            ...args.texts.map((t, i) => `[${i}] ${t}`),
          ].join("\n"),
        },
      ],
    });
    const parsed = JSON.parse(text) as { translations?: unknown };
    const list = Array.isArray(parsed.translations) ? parsed.translations : [];
    return args.texts.map((t, i) =>
      typeof list[i] === "string" ? (list[i] as string) : t,
    );
  } catch (err) {
    if (err instanceof InferenceNotConfiguredError) {
      console.warn(
        "[inference] INFERENCE_API_KEY sin configurar: las traducciones devuelven el texto original en español.",
      );
    } else {
      console.warn(
        "[inference] La traducción falló, se devuelve el texto original en español:",
        err instanceof Error ? err.message : err,
      );
    }
    return [...args.texts];
  }
}
