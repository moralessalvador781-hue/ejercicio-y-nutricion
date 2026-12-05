// Chef virtual: guía paso a paso para preparar un platillo de
// "Quiero comer…", con los ingredientes y cantidades reales ya
// ajustados a esa persona (los del desglose que está viendo).
//
// El motor es el mismo servicio de inferencia del nutriólogo virtual
// (services/inference.ts, INFERENCE_API_KEY/Gemini, gratis). El
// modelo recibe SOLO los ingredientes que la persona sí puede comer
// (el cliente ya quitó los bloqueados con scaleDish) y la lista de
// lo que quedó fuera, para que nunca los vuelva a meter.
//
// LÍMITE FIRME: la guía nunca sugiere un ingrediente bloqueado. Esa
// regla vive en dos sitios: en el prompt del sistema (el modelo la
// cumple) y en la revisión determinista de parseChefGuideText, que
// descarta la guía si algún paso menciona un ingrediente de la lista
// de fuera. Así la regla se cumple aunque el modelo fallara.
//
// Sin clave de inferencia, askChef devuelve configured:false y el
// cliente muestra la guía básica (client/src/chef.ts), sin errores
// técnicos.
import {
  completeText,
  inferenceConfigured,
} from "./inference.js";

export interface ChefGuide {
  prepMinutes: number;
  cookMinutes: number;
  tip: string;
  steps: string[];
}

export interface ChefIngredientInput {
  label: string;
  qty: string;
}

export interface ChefRequest {
  dishId: string;
  dishName: string;
  ingredients: ChefIngredientInput[];
  removed: string[];
  conditions: string;
}

const MAX_LABEL = 120;
const MAX_QTY = 40;
const MAX_ITEMS = 20;
const MAX_REMOVED = 20;
const MAX_TEXT = 200;

function cleanText(v: unknown, max: number): string {
  if (typeof v !== "string") return "";
  return v.trim().slice(0, max);
}

// Limpia lo que manda el cliente: sin esto, cualquier texto podría
// entrar al prompt. Sin platillo o sin ingredientes, no hay guía.
export function sanitizeChefRequest(raw: unknown): ChefRequest | null {
  const o = (raw ?? {}) as Record<string, unknown>;
  const dishId = cleanText(o.dishId, 80);
  const dishName = cleanText(o.dishName, 120);
  const rawIngredients = Array.isArray(o.ingredients) ? o.ingredients : [];
  const ingredients: ChefIngredientInput[] = [];
  for (const it of rawIngredients.slice(0, MAX_ITEMS)) {
    const item = (it ?? {}) as Record<string, unknown>;
    const label = cleanText(item.label, MAX_LABEL);
    const qty = cleanText(item.qty, MAX_QTY);
    if (label && qty) ingredients.push({ label, qty });
  }
  const removed = (Array.isArray(o.removed) ? o.removed : [])
    .slice(0, MAX_REMOVED)
    .map((r) => cleanText(r, MAX_LABEL))
    .filter(Boolean);
  const conditions = cleanText(o.conditions, MAX_TEXT);
  if (!dishId || !dishName || ingredients.length === 0) return null;
  return { dishId, dishName, ingredients, removed, conditions };
}

function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

// Lee la respuesta del modelo en su formato fijo. Devuelve null si
// no trae los tiempos, el consejo y al menos 3 pasos, o si algún paso
// menciona un ingrediente que la persona no puede comer.
export function parseChefGuideText(
  text: string,
  removed: string[],
): ChefGuide | null {
  const prep = text.match(/tiempo de preparaci[óo]n:\s*(\d+)\s*min/i);
  const cook = text.match(/tiempo de cocci[óo]n:\s*(\d+)\s*min/i);
  const tip = text.match(/consejo del chef:\s*(.+)/i);
  const stepsBlock = text.match(/pasos:\s*([\s\S]*)$/i);
  if (!prep || !cook || !tip || !stepsBlock) return null;
  const prepMinutes = Number(prep[1]);
  const cookMinutes = Number(cook[1]);
  if (
    !Number.isFinite(prepMinutes) ||
    !Number.isFinite(cookMinutes) ||
    prepMinutes < 0 ||
    prepMinutes > 180 ||
    cookMinutes < 0 ||
    cookMinutes > 180
  ) {
    return null;
  }
  const steps = stepsBlock[1]
    .split("\n")
    .map((l) => l.replace(/^\s*\d+[.)]\s*/, "").trim())
    .filter((l) => l.length > 0);
  if (steps.length < 3) return null;
  const tipText = tip[1].trim();
  if (!tipText) return null;
  // Segunda capa del filtro médico: si el modelo metió un ingrediente
  // de fuera, la guía entera se descarta y el cliente usa la básica.
  const blocked = removed.map((r) => norm(r)).filter((r) => r.length > 0);
  const hay = norm([tipText, ...steps].join(" "));
  for (const b of blocked) {
    if (hay.includes(b)) return null;
  }
  return { prepMinutes, cookMinutes, tip: tipText, steps };
}

function buildChefSystemPrompt(req: ChefRequest): string {
  const lines = [
    "Eres el chef virtual de la app Ejercicio y Nutrición.",
    "Explicas recetas en español sencillo, como para alguien que cocina poco, con frases cortas y directas.",
    `El platillo es "${req.dishName}".`,
    "Usa SOLO los ingredientes de la lista, con sus cantidades exactas. No agregues ningún otro ingrediente.",
  ];
  if (req.removed.length > 0) {
    lines.push(
      `NUNCA uses ni menciones estos ingredientes, la persona no los puede comer: ${req.removed.join(", ")}.`,
    );
  }
  if (req.conditions) {
    lines.push(`Ten en cuenta su condición: ${req.conditions}.`);
  }
  lines.push(
    "Responde SOLO en este formato exacto, sin nada antes ni después:",
    "Tiempo de preparación: 10 minutos",
    "Tiempo de cocción: 15 minutos",
    "Consejo del chef: una frase corta con un consejo útil.",
    "Pasos:",
    "1. Primer paso corto.",
    "2. Segundo paso corto.",
    "Escribe entre 4 y 7 pasos, en orden, cada uno en una línea.",
  );
  return lines.join("\n");
}

export async function askChef(req: ChefRequest): Promise<{
  configured: boolean;
  guide: ChefGuide | null;
}> {
  if (!inferenceConfigured()) {
    return { configured: false, guide: null };
  }
  const ingredientsText = req.ingredients
    .map((i) => `- ${i.label}: ${i.qty}`)
    .join("\n");
  const text = await completeText({
    system: buildChefSystemPrompt(req),
    user: `Ingredientes con sus cantidades exactas:\n${ingredientsText}`,
    temperature: 0.3,
  });
  const guide = parseChefGuideText(text, req.removed);
  return { configured: true, guide };
}
