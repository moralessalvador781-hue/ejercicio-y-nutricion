// Inferencia explícita — sustituye a ctx.inference de Muse.
// Proveedor: cualquier API compatible con OpenAI (chat completions),
// configurado con INFERENCE_BASE_URL / INFERENCE_API_KEY /
// INFERENCE_VISION_MODEL / INFERENCE_TEXT_MODEL (ver .env.example).
// Se usa para dos cosas, igual que en Muse:
//  - analyzeFood: foto de comida (+ detalle escrito) -> calorías/macros.
//  - translateTexts: traducir los textos de la app al idioma elegido.
//
// Proveedor por defecto: Groq (plan gratis, sin tarjeta ni teléfono,
// solo correo). Verificado 2026-11-26 contra los docs de Groq:
//  - Visión (foto de comida): meta-llama/llama-4-scout-17b-16e-instruct
//    (Preview: 30 RPM, 1.000 req/día, acepta imágenes hasta 20 MB).
//  - Texto (traducciones): llama-3.3-70b-versatile (30 RPM,
//    1.000 req/día). Alternativa con más cuota: llama-3.1-8b-instant
//    (14.400 req/día).
//  OJO: los modelos de Groq cambian con frecuencia y los Preview se
//  retiran con poco aviso. Si la visión devuelve 404 model_not_found,
//  la alternativa vigente documentada es qwen/qwen3.8-27b (también
//  multimodal en Groq) — cambiar solo INFERENCE_VISION_MODEL.
//  Respaldo opcional (no automático): Gemini Flash por su endpoint
//  compatible con OpenAI
//  (https://generativelanguage.googleapis.com/v1beta/openai/ con una
//  clave de Google AI Studio; verificar el nombre del modelo vigente
//  en AI Studio antes de fijarlo).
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
// inferencia (ver abajo). Por eso Groq gratis sigue siendo el
// proveedor principal: el gateway es solo un respaldo si Salvador
// decide ponerle créditos algún día.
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

const DEFAULT_BASE_URL = "https://api.groq.com/openai/v1";
const DEFAULT_VISION_MODEL = "meta-llama/llama-4-scout-17b-16e-instruct";
const DEFAULT_TEXT_MODEL = "llama-3.3-70b-versatile";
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
//  1. Variables explícitas INFERENCE_* (Groq por defecto). GROQ_API_KEY
//     se acepta como alias de INFERENCE_API_KEY (misma clave de Groq).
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
  });
  if (!res.ok) {
    throw new Error(`El proveedor de inferencia respondió ${res.status}.`);
  }
  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const text = data.choices?.[0]?.message?.content ?? "";
  if (!text) throw new Error("El proveedor de inferencia no devolvió texto.");
  return text;
}

// Chat de texto libre (sin JSON): lo usa "Tu nutriólogo" para
// responder en español sencillo. El modelo es el de texto del
// proveedor (Groq llama-3.3-70b-versatile por defecto).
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

export interface FoodEstimate {
  dish: string;
  calories: number;
  proteinG: number | null;
  carbsG: number | null;
  fatG: number | null;
  notes: string;
}

// Misma tarea que hacía ctx.inference.complete con visión en Muse:
// estima el platillo y sus calorías/macros desde la foto y/o el detalle.
export async function analyzeFoodImage(args: {
  imageDataBase64?: string;
  mimeType?: string;
  detail?: string;
}): Promise<FoodEstimate> {
  const model = resolveProvider().visionModel;
  const parts: unknown[] = [
    {
      type: "text",
      text: [
        "Eres el estimador de calorías de la app Ejercicio y Nutrición.",
        "Analiza la comida (foto si viene, y/o la descripción escrita con platillo, ingredientes, porciones y preparación) y estima el total.",
        "Responde SOLO un objeto JSON con las claves: dish (nombre del platillo), calories (entero, kcal totales), proteinG, carbsG, fatG (gramos, enteros o null si no se puede estimar), notes (una frase breve con la base de la estimación).",
        args.detail ? `Descripción de la persona: ${args.detail}` : "",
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
  const text = await chat({
    model,
    messages: [{ role: "user", content: parts }],
  });
  const parsed = JSON.parse(text) as Partial<FoodEstimate>;
  return {
    dish: String(parsed.dish ?? args.detail ?? "Comida"),
    calories: Math.max(0, Math.round(Number(parsed.calories ?? 0))),
    proteinG: parsed.proteinG == null ? null : Math.round(Number(parsed.proteinG)),
    carbsG: parsed.carbsG == null ? null : Math.round(Number(parsed.carbsG)),
    fatG: parsed.fatG == null ? null : Math.round(Number(parsed.fatG)),
    notes: String(parsed.notes ?? ""),
  };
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
