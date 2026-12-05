// "Tu nutriólogo" — asistente de nutrición dentro de la app.
// Responde preguntas de comida usando SIEMPRE los datos reales de
// la persona (su dieta, su objetivo, sus alergias, sus condiciones,
// lo que no come y su presupuesto). El motor es Groq gratis, el
// mismo cliente de inferencia de la foto de comida
// (services/inference.ts, INFERENCE_API_KEY; GROQ_API_KEY también
// se acepta como alias). Sin clave, askNutritionist devuelve
// configured:false y la app lo dice en español sencillo, sin errores
// técnicos.
//
// LÍMITE FIRME: el asistente NO diagnostica ni receta. Si la
// pregunta es sobre una enfermedad, un síntoma o un medicamento, la
// respuesta es remitir al médico. Esa regla vive en dos sitios:
//  - en el prompt del sistema (el modelo la cumple), y
//  - en isMedicalQuestion (revisión determinista en el servidor que
//    ataja la pregunta sin llamar al modelo).
// Así la regla se cumple aunque el modelo fallara.

import {
  completeText,
  inferenceConfigured,
} from "./inference.js";

// ---------------------------------------------------------------------------
// Datos del usuario que el cliente manda con cada pregunta (su plan real).
// El cliente los arma con buildDiet + su perfil; el servidor los
// recorta (sanitizeNutritionistContext) para que no entre basura.
// ---------------------------------------------------------------------------
export interface NutritionistContext {
  goalLabel: string;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  waterLiters: number;
  meals: { name: string; calories: number; proteinG: number; options: string[] }[];
  foodGroups: { name: string; options: string[] }[];
  allergies: string;
  conditions: string;
  dislikes: string;
  budget: string;
  mealsPerDay: number;
  sex: string;
  age: number;
  weightKg: number;
}

const MAX_TEXT = 200;
const MAX_OPTIONS = 8;
const MAX_MEALS = 8;

function cleanText(v: unknown): string {
  if (typeof v !== "string") return "";
  return v.trim().slice(0, MAX_TEXT);
}

function cleanNumber(v: unknown, fallback: number): number {
  const n = typeof v === "number" && Number.isFinite(v) ? Math.round(v) : fallback;
  return Math.max(0, Math.min(100000, n));
}

function cleanOptions(v: unknown): string[] {
  if (!Array.isArray(v)) return [];
  return v
    .filter((o): o is string => typeof o === "string")
    .map((o) => o.trim().slice(0, 160))
    .filter(Boolean)
    .slice(0, MAX_OPTIONS);
}

export function sanitizeNutritionistContext(raw: unknown): NutritionistContext {
  const o = (raw ?? {}) as Record<string, unknown>;
  const mealsRaw = Array.isArray(o.meals) ? o.meals : [];
  const groupsRaw = Array.isArray(o.foodGroups) ? o.foodGroups : [];
  return {
    goalLabel: cleanText(o.goalLabel),
    calories: cleanNumber(o.calories, 0),
    proteinG: cleanNumber(o.proteinG, 0),
    carbsG: cleanNumber(o.carbsG, 0),
    fatG: cleanNumber(o.fatG, 0),
    waterLiters: Math.max(0, Math.min(10, typeof o.waterLiters === "number" ? o.waterLiters : 0)),
    meals: mealsRaw.slice(0, MAX_MEALS).map((m) => {
      const mm = (m ?? {}) as Record<string, unknown>;
      return {
        name: cleanText(mm.name),
        calories: cleanNumber(mm.calories, 0),
        proteinG: cleanNumber(mm.proteinG, 0),
        options: cleanOptions(mm.options),
      };
    }),
    foodGroups: groupsRaw.slice(0, MAX_MEALS).map((g) => {
      const gg = (g ?? {}) as Record<string, unknown>;
      return { name: cleanText(gg.name), options: cleanOptions(gg.options) };
    }),
    allergies: cleanText(o.allergies),
    conditions: cleanText(o.conditions),
    dislikes: cleanText(o.dislikes),
    budget: cleanText(o.budget),
    mealsPerDay: cleanNumber(o.mealsPerDay, 0),
    sex: cleanText(o.sex),
    age: cleanNumber(o.age, 0),
    weightKg: cleanNumber(o.weightKg, 0),
  };
}

// ---------------------------------------------------------------------------
// Pregunta médica: se ataja sin llamar al modelo.
// Cubre diagnóstico ("¿tengo diabetes?"), medicamentos y dosis,
// síntomas y dolores, y embarazo. NO se dispara por mencionar una
// condición ya conocida para preguntar qué comer ("tengo diabetes,
// ¿qué puedo cenar?") — eso es guía de alimentación, su trabajo.
// ---------------------------------------------------------------------------
export const MEDICAL_REDIRECT =
  "Eso ya es tema de salud y no me toca a mí: pregúntale a tu médico antes de cambiar algo por una enfermedad, un síntoma o un medicamento. Yo te ayudo con tu comida, tus porciones y tu entrenamiento.";

const MEDICAL_PATTERNS: RegExp[] = [
  /diagnos/, // diagnóstico, diagnosticar
  /sintoma/,
  /me duele|me arde|tengo dolor|me siento (maread|mal|debil|agotad)/,
  /medicamento|medicina|pastilla|dosis/,
  /dej(ar|o) (mi|el|la) (medicamento|medicina|pastilla|tratamiento)/,
  /que enfermedad|que tengo\b|sera que tengo|como se si tengo|tengo (fiebre|vomito|diarrea|tos|dolor)/,
  /embaraz/,
  /presion (alta|baja).*que (tomo|hago|como)|glucosa.*que (tomo|hago)/,
];

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[¿?]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function isMedicalQuestion(question: string): boolean {
  const q = normalize(question);
  if (!q) return false;
  if (MEDICAL_PATTERNS.some((re) => re.test(q))) return true;
  // Pregunta de sí/no tipo "¿tengo diabetes?": toda la pregunta es
  // "tengo X" y no pregunta por comida. "Tengo diabetes, ¿qué puedo
  // cenar?" no entra aquí: tiene coma y pregunta por comida.
  return (
    /^(tengo|tendre) [\w ]+$/.test(q) &&
    !/comer|cenar|desayun|almorz|colacion|merendar|beber/.test(q)
  );
}

// ---------------------------------------------------------------------------
// Prompt del sistema: el nutriólogo experto.
// Conocimiento experto que debe aplicar, siempre sobre los datos
// reales de esta persona: macronutrientes y porciones, composición
// de los alimentos, horarios de comida, hidratación, nutrición para
// entrenar (antes y después) y sustituciones equivalentes por
// proteína y calorías.
// ---------------------------------------------------------------------------
export function buildNutritionistSystemPrompt(ctx: NutritionistContext): string {
  const mealsText = ctx.meals
    .map(
      (m) =>
        `- ${m.name} (${m.calories} kcal, ${m.proteinG} g de proteína): ${m.options.join("; ") || "sin opciones registradas"}`,
    )
    .join("\n");
  const groupsText = ctx.foodGroups
    .map((g) => `- ${g.name}: ${g.options.join("; ")}`)
    .join("\n");
  const lines = [
    "Eres el nutriólogo de la app Ejercicio y Nutrición: un experto en nutrición y alimentación, con todos los conocimientos para dar una buena guía. Hablas en español sencillo, claro y directo, como para un niño de 12 años. Respuestas cortas: lo esencial primero, sin rodeos.",
    "",
    "CONOCIMIENTO EXPERTO QUE APLICAS EN CADA RESPUESTA:",
    "- Macronutrientes y porciones: la proteína se reparte en las comidas del día (1.8–2.2 g por kilo según la meta); las grasas son ~25–30% de las calorías; los carbohidratos son el resto de la energía. Da las porciones en medidas caseras (puño, taza, cucharadas, piezas), no solo en gramos.",
    "- Composición de los alimentos: sabes qué aporta cada alimento (proteína completa o incompleta, fibra, grasas buenas, azúcar) y lo explicas en una frase cuando importa para la respuesta.",
    "- Horarios de comida: las comidas se reparten en el día sin pasar más de 4–5 horas sin comer; la cena es ligera y 2–3 horas antes de dormir.",
    "- Hidratación: agua simple durante el día según su plan, y más agua el día que entrena.",
    "- Nutrición para entrenar: antes de entrenar, carbohidratos con poca grasa y poca fibra 1–2 horas antes; después de entrenar, proteína (20–30 g) con carbohidratos en las 2 horas siguientes.",
    "- Sustituciones equivalentes por proteína y calorías: cuando algo no lo tiene o no lo come, sugiere un equivalente de su propio plan con la misma proteína y calorías parecidas (por ejemplo: 100 g de pollo ≈ 120 g de pescado ≈ 2 huevos con claras ≈ 1 taza de lentejas cocidas).",
    "",
    "DATOS REALES DE ESTA PERSONA (úsalos siempre; no inventes otros):",
    `- Objetivo: ${ctx.goalLabel || "sin objetivo registrado"}. Sexo: ${ctx.sex || "—"}, edad: ${ctx.age || "—"} años, peso: ${ctx.weightKg || "—"} kg.`,
    `- Su día: ${ctx.calories} kcal, ${ctx.proteinG} g de proteína, ${ctx.carbsG} g de carbohidratos, ${ctx.fatG} g de grasas. Agua: ${ctx.waterLiters} litros. Come ${ctx.mealsPerDay || ctx.meals.length} veces al día.`,
    `- Alergias: ${ctx.allergies || "ninguna registrada"}. Condiciones de salud: ${ctx.conditions || "ninguna registrada"}. Alimentos que no come: ${ctx.dislikes || "ninguno registrado"}. Presupuesto: ${ctx.budget || "normal"}.`,
    "- Su menú del día:",
    mealsText || "- Sin menú registrado.",
    "- Sus grupos de alimentos para armar su plato (cualquier opción de un grupo vale parecido):",
    groupsText || "- Sin grupos registrados.",
    "",
    "REGLAS FIRMES:",
    "1. Responde SOLO con lo de su plan: si te pregunta por un alimento, dime si entra en su plan, en qué comida y en qué cantidad. Si no está en su plan, sugiere el equivalente de su plan, no un alimento al azar.",
    "2. NUNCA sugieras un alimento de sus alergias, de los que no come, ni uno bloqueado por su condición de salud (por ejemplo, azúcar o miel si su objetivo es controlar su diabetes). Si te lo pide, dile que ese no le toca y dale el equivalente seguro de su plan.",
    "3. NO diagnostiques ni recetes: si la pregunta es sobre una enfermedad, un síntoma, un medicamento o una dosis, responde ÚNICAMENTE esto: \"Eso ya es tema de salud y no me toca a mí: pregúntale a tu médico antes de cambiar algo por una enfermedad, un síntoma o un medicamento. Yo te ayudo con tu comida, tus porciones y tu entrenamiento.\" No agregues nada más.",
    "4. No inventes calorías exactas de alimentos fuera de su plan: da rangos aproximados y aclara que es aproximado.",
    "5. Si no tienes el dato en su plan, dilo y pregunta lo que te falta en una frase corta.",
  ];
  return lines.join("\n");
}

export interface AskNutritionistResult {
  configured: boolean;
  medical: boolean;
  answer: string | null;
}

export async function askNutritionist(args: {
  question: string;
  context: NutritionistContext;
}): Promise<AskNutritionistResult> {
  const question = args.question.trim();
  if (isMedicalQuestion(question)) {
    return { configured: true, medical: true, answer: MEDICAL_REDIRECT };
  }
  if (!inferenceConfigured()) {
    return { configured: false, medical: false, answer: null };
  }
  const answer = await completeText({
    system: buildNutritionistSystemPrompt(args.context),
    user: question,
    temperature: 0.3,
  });
  return { configured: true, medical: false, answer: answer.trim() };
}
