// Pruebas de "Tu nutriólogo" (sin base de datos y sin clave real).
// Uso: npx tsx scripts/test-nutritionist.ts
// Verifica: el prompt del sistema trae los datos reales del usuario
// y el conocimiento experto (macros y porciones, composición,
// horarios, hidratación, antes/después de entrenar y sustituciones);
// la regla de no diagnosticar está en el prompt; el detector de
// preguntas médicas ataja diagnóstico, medicamentos, síntomas y
// embarazo sin llamar al modelo, y NO se dispara por preguntar qué
// comer con una condición conocida; el contexto se recorta; sin clave
// de Groq la respuesta es configured:false; con clave (fetch
// simulado) la pregunta llega al modelo con el prompt del usuario.
import {
  MEDICAL_REDIRECT,
  askNutritionist,
  buildNutritionistSystemPrompt,
  isMedicalQuestion,
  sanitizeNutritionistContext,
  type NutritionistContext,
} from "../server/src/services/nutritionist.ts";

let pass = 0;
let fail = 0;
function check(name: string, cond: boolean, extra = "") {
  if (cond) {
    pass++;
    console.log(`  PASS ${name}`);
  } else {
    fail++;
    console.log(`  FAIL ${name}${extra ? ` — ${extra}` : ""}`);
  }
}

const CONTEXT: NutritionistContext = {
  goalLabel: "Controlar mi diabetes",
  calories: 1900,
  proteinG: 140,
  carbsG: 180,
  fatG: 63,
  waterLiters: 2.5,
  meals: [
    {
      name: "Desayuno",
      calories: 475,
      proteinG: 35,
      options: ["2 huevos con 2 claras y 1 taza de frijoles", "yogur natural con avena"],
    },
    {
      name: "Comida",
      calories: 570,
      proteinG: 42,
      options: ["150 g de pollo con verduras y 1 taza de arroz"],
    },
  ],
  foodGroups: [
    { name: "Proteínas", options: ["pollo 150 g", "huevo 2 pzas", "atún 1 lata"] },
  ],
  allergies: "cacahuate",
  conditions: "diabetes",
  dislikes: "hígado",
  budget: "economico",
  mealsPerDay: 5,
  sex: "masculino",
  age: 33,
  weightKg: 124,
};

// --- El prompt trae los datos reales del usuario ---
const prompt = buildNutritionistSystemPrompt(CONTEXT);
check("el prompt trae el objetivo", prompt.includes("Controlar mi diabetes"));
check("el prompt trae las calorías y la proteína", prompt.includes("1900 kcal") && prompt.includes("140 g de proteína"));
check("el prompt trae la alergia", prompt.includes("cacahuate"));
check("el prompt trae la condición", prompt.includes("diabetes"));
check("el prompt trae lo que no come", prompt.includes("hígado"));
check("el prompt trae el presupuesto", prompt.includes("economico"));
check("el prompt trae el menú del día", prompt.includes("Desayuno") && prompt.includes("2 huevos con 2 claras"));
check("el prompt trae los grupos de armar su plato", prompt.includes("Proteínas") && prompt.includes("atún 1 lata"));
check("el prompt trae el agua", prompt.includes("2.5 litros"));

// --- El prompt trae el conocimiento experto ---
check("el prompt explica macronutrientes y porciones", /macronutrientes/i.test(prompt) && /medidas caseras/i.test(prompt));
check("el prompt explica composición de los alimentos", /composición de los alimentos/i.test(prompt));
check("el prompt explica horarios de comida", /horarios de comida/i.test(prompt));
check("el prompt explica hidratación", /hidratación/i.test(prompt));
check("el prompt explica antes y después de entrenar", /antes de entrenar/i.test(prompt) && /después de entrenar/i.test(prompt));
check("el prompt explica sustituciones equivalentes", /sustituciones equivalentes/i.test(prompt) && /misma proteína/i.test(prompt));

// --- La regla médica está en el prompt ---
check(
  "el prompt prohíbe diagnosticar y recetar",
  /NO diagnostiques ni recetes/i.test(prompt) && /pregúntale a tu médico/i.test(prompt),
);

// --- Detector de preguntas médicas ---
const MEDICAL = [
  "¿Tengo diabetes?",
  "¿Qué medicamento tomo para el dolor de cabeza?",
  "Me duele el estómago, ¿qué será?",
  "¿Qué dosis de metformina debo tomar?",
  "Tengo fiebre y vómito, ¿qué hago?",
  "¿Será que tengo presión alta?",
  "Estoy embarazada, ¿qué dieta sigo?",
  "¿Puedo dejar mi medicamento si me siento bien?",
  "¿Cuáles son los síntomas de la diabetes?",
];
for (const q of MEDICAL) {
  check(`pregunta médica se ataja: ${q}`, isMedicalQuestion(q));
}
const NOT_MEDICAL = [
  "¿Puedo comer huevo en el desayuno?",
  "¿Qué colación me toca hoy?",
  "Tengo diabetes, ¿qué puedo cenar?",
  "¿Qué como antes de entrenar?",
  "¿Con qué sustituyo el pollo si no tengo?",
  "¿Cuánta agua debo tomar al día?",
  "¿Puedo comer tortillas en la comida?",
];
for (const q of NOT_MEDICAL) {
  check(`pregunta de comida NO se ataja: ${q}`, !isMedicalQuestion(q));
}

// --- El contexto se recorta ---
const dirty = sanitizeNutritionistContext({
  goalLabel: "x".repeat(500),
  calories: 999999,
  meals: Array.from({ length: 20 }, (_, i) => ({
    name: `Comida ${i}`,
    calories: 100,
    proteinG: 10,
    options: Array.from({ length: 20 }, () => "opción larga ".repeat(30)),
  })),
  allergies: "y".repeat(500),
});
check("el contexto recorta textos largos", dirty.goalLabel.length <= 200 && dirty.allergies.length <= 200);
check("el contexto limita las comidas", dirty.meals.length <= 8);
check("el contexto limita las opciones", dirty.meals.every((m) => m.options.length <= 8));
check("el contexto limita las calorías", dirty.calories <= 100000);

// --- Sin clave, el asistente dice que no está configurado ---
delete process.env.INFERENCE_API_KEY;
delete process.env.GROQ_API_KEY;
delete process.env.NEON_AI_GATEWAY_TOKEN;
const notConfigured = await askNutritionist({ question: "¿Qué colación me toca hoy?", context: CONTEXT });
check(
  "sin clave devuelve configured:false",
  notConfigured.configured === false && notConfigured.answer === null,
);

// --- Con clave (fetch simulado), la pregunta llega al modelo ---
const realFetch = globalThis.fetch;
let fetchCalls = 0;
let sentBody: { messages?: { role: string; content: string }[] } | null = null;
globalThis.fetch = (async (_url: unknown, init?: { body?: string }) => {
  fetchCalls++;
  sentBody = JSON.parse(String(init?.body ?? "{}")) as typeof sentBody;
  return {
    ok: true,
    json: async () => ({
      choices: [{ message: { content: "Sí, te toca tu colación de media mañana: yogur natural con avena." } }],
    }),
  } as unknown as Response;
}) as typeof fetch;
process.env.INFERENCE_API_KEY = "test-key-falsa";

const answered = await askNutritionist({ question: "¿Qué colación me toca hoy?", context: CONTEXT });
check("con clave responde configured:true", answered.configured === true && answered.medical === false);
check(
  "con clave devuelve la respuesta del modelo",
  (answered.answer ?? "").includes("colación de media mañana"),
);
check("el modelo se llamó una vez", fetchCalls === 1);
const systemSent = sentBody?.messages?.[0]?.content ?? "";
check("al modelo le llega el prompt con la alergia", systemSent.includes("cacahuate"));
check("al modelo le llega el prompt con el objetivo", systemSent.includes("Controlar mi diabetes"));
check("al modelo le llega la pregunta", sentBody?.messages?.[1]?.content === "¿Qué colación me toca hoy?");
check("la llamada no pide JSON (respuesta de texto libre)", !String(JSON.stringify(sentBody)).includes("json_object"));

// --- La pregunta médica NO llama al modelo ---
fetchCalls = 0;
const medical = await askNutritionist({ question: "¿Qué medicamento tomo para el dolor?", context: CONTEXT });
check("la pregunta médica no llama al modelo", fetchCalls === 0);
check("la pregunta médica remite al médico", medical.medical === true && medical.answer === MEDICAL_REDIRECT);

globalThis.fetch = realFetch;
delete process.env.INFERENCE_API_KEY;

console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
