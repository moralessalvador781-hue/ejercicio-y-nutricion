// Prueba del cálculo de calorías por foto, por porción.
// Uso: npx tsx scripts/test-food-estimate.ts
// Prueba pura, sin base de datos y sin llamar a Google: el almacén
// del servidor es un doble en memoria y el fetch a Gemini se
// sustituye por un doble que cuenta llamadas y devuelve una
// estimación fija. Verifica:
//   (a) el total es la suma de las porciones;
//   (b) analizar la misma foto dos veces devuelve el mismo
//       resultado y la segunda vez no llama a la IA (caché);
//   (c) la tabla fija da las mismas kcal para los mismos gramos,
//       con valores conocidos (100 g de arroz = 130 kcal);
//   (d) la tabla del cliente es idéntica a la del servidor;
//   (e) exactitud: solo es exacto el alimento de la tabla con los
//       gramos puestos por la persona; con el peso estimado de la
//       foto, o fuera de la tabla, es aproximado;
//   (f) la llamada a la IA va con temperatura 0;
//   (g) los gramos que pone la persona mandan sobre lo que estimó
//       la IA: 250 g de arroz son 325 kcal aunque la IA dijera 200.
//   (h) detalle escrito con gramos de la tabla se calcula directo,
//       sin llamar a la IA (verifica que no se llame al proveedor);
//       si el texto trae algo sin gramos o fuera de la tabla, va a
//       la IA (devuelve null).
//   (i) cuando la IA falla, el motivo real queda registrado en el
//       log (429, timeout, JSON inválido).
//   (j) el JSON envuelto en ```json o con texto extra se parsea bien.
import {
  applyFixedTable,
  estimateFromWrittenDetail,
  foodEstimateCacheKey,
  itemIsExact,
  lookupFood,
  FOOD_TABLE as SERVER_TABLE,
  type FoodEstimate,
  type FoodEstimateStore,
} from "../server/src/services/foodEstimate.ts";
import {
  analyzeFoodImage,
  classifyInferenceError,
  extractJsonModelOutput,
} from "../server/src/services/inference.ts";
import {
  applyFixedTable as applyFixedTableClient,
  FOOD_TABLE as CLIENT_TABLE,
} from "../client/src/foodTable.ts";

process.env.INFERENCE_API_KEY = "test-sin-llamar-a-google";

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

// (c) La tabla fija es determinista y con valores conocidos.
const twice1 = applyFixedTable([
  { name: "Arroz blanco", grams: 100, measure: "1/2 taza", kcal: 999 },
]);
const twice2 = applyFixedTable([
  { name: "Arroz blanco", grams: 100, measure: "1/2 taza", kcal: 999 },
]);
check(
  "la tabla fija da las mismas kcal para los mismos gramos",
  JSON.stringify(twice1) === JSON.stringify(twice2),
);
check(
  "100 g de arroz blanco son 130 kcal (tabla, no la IA)",
  twice1.items[0].kcal === 130 && twice1.items[0].estimated === false,
  `dio ${twice1.items[0].kcal}`,
);
check(
  "100 g de pechuga de pollo son 165 kcal",
  applyFixedTable([{ name: "Pechuga de pollo", grams: 100, measure: "1 pieza", kcal: 999 }])
    .items[0].kcal === 165,
);

// (a) El total es la suma de las porciones.
const plato = applyFixedTable([
  { name: "Arroz blanco", grams: 200, measure: "1 taza", kcal: 999 },
  { name: "Pechuga de pollo", grams: 150, measure: "1 pieza", kcal: 999 },
  { name: "Pizza de pepperoni", grams: 100, measure: "1 rebanada", kcal: 280 },
]);
check(
  "el total es la suma de las porciones (260 + 248 + 280 = 788)",
  plato.calories === 788 &&
    plato.items.reduce((acc, it) => acc + it.kcal, 0) === plato.calories,
  `total ${plato.calories}`,
);
check(
  "la IA no decide las kcal de los alimentos de la tabla",
  plato.items[0].kcal === 260 && plato.items[1].kcal === 248,
  `arroz ${plato.items[0].kcal}, pollo ${plato.items[1].kcal}`,
);
check(
  "lo que no está en la tabla se queda con la kcal de la IA y marcado como estimado",
  plato.items[2].kcal === 280 && plato.items[2].estimated === true,
);

// (e) Exactitud: solo tabla + gramos puestos por la persona.
const exacto = applyFixedTable([
  { name: "Arroz blanco", grams: 250, measure: "1 taza", kcal: 200, gramsByUser: true },
]);
check(
  "con los gramos puestos por la persona, 250 g de arroz son 325 kcal exactas",
  exacto.items[0].kcal === 325 && itemIsExact(exacto.items[0]),
  `dio ${exacto.items[0].kcal}`,
);
const estimadoFoto = applyFixedTable([
  { name: "Arroz blanco", grams: 250, measure: "1 taza", kcal: 325 },
]);
check(
  "con el peso estimado de la foto, aunque esté en la tabla, es aproximado",
  itemIsExact(estimadoFoto.items[0]) === false,
);
const fueraTabla = applyFixedTable([
  { name: "Pizza de pepperoni", grams: 100, measure: "1 rebanada", kcal: 280, gramsByUser: true },
]);
check(
  "fuera de la tabla, aunque la persona ponga los gramos, sigue siendo aproximado",
  itemIsExact(fueraTabla.items[0]) === false && fueraTabla.items[0].estimated === true,
);

// (d) La tabla del cliente es idéntica a la del servidor.
const serverKeys = Object.keys(SERVER_TABLE).sort();
const clientKeys = Object.keys(CLIENT_TABLE).sort();
check(
  "cliente y servidor tienen los mismos alimentos en la tabla",
  JSON.stringify(serverKeys) === JSON.stringify(clientKeys),
);
let tablasIguales = true;
for (const key of serverKeys) {
  const s = SERVER_TABLE[key];
  const c = CLIENT_TABLE[key];
  if (
    !c ||
    s.label !== c.label ||
    s.kcal !== c.kcal ||
    s.protein !== c.protein ||
    s.carbs !== c.carbs ||
    s.fat !== c.fat ||
    JSON.stringify([...s.keywords].sort()) !== JSON.stringify([...c.keywords].sort())
  ) {
    tablasIguales = false;
  }
}
check("cada alimento tiene los mismos valores en cliente y servidor", tablasIguales);
check(
  "el cliente calcula igual que el servidor para el mismo plato",
  JSON.stringify(applyFixedTableClient([
    { name: "Arroz blanco", grams: 200, measure: "1 taza", kcal: 999 },
    { name: "Pechuga de pollo", grams: 150, measure: "1 pieza", kcal: 999 },
  ])) ===
    JSON.stringify(
      applyFixedTable([
        { name: "Arroz blanco", grams: 200, measure: "1 taza", kcal: 999 },
        { name: "Pechuga de pollo", grams: 150, measure: "1 pieza", kcal: 999 },
      ]),
    ),
);

// La clave del caché es determinista: misma foto + mismo detalle.
check(
  "la misma foto con el mismo detalle da la misma clave de caché",
  foodEstimateCacheKey("Zm9v", "Comida") === foodEstimateCacheKey("Zm9v", "comida"),
);
check(
  "otra foto da otra clave de caché",
  foodEstimateCacheKey("Zm9v", "Comida") !== foodEstimateCacheKey("YmFy", "Comida"),
);
check(
  "lookupFood distingue pechuga de pollo del pollo genérico",
  lookupFood("pechuga de pollo")?.label === "Pechuga de pollo" &&
    lookupFood("pollo")?.label === "Pechuga de pollo",
);

// (b) y (f) La misma foto dos veces: mismo resultado, una sola
// llamada a la IA, con temperatura 0.
const canned = {
  dish: "Plato de ejemplo",
  items: [
    { name: "Arroz blanco", grams: 200, measure: "1 taza", kcal: 999, proteinG: 5, carbsG: 50, fatG: 1 },
    { name: "Pechuga de pollo", grams: 150, measure: "1 pieza", kcal: 999, proteinG: 40, carbsG: 0, fatG: 5 },
    { name: "Pizza de pepperoni", grams: 100, measure: "1 rebanada", kcal: 280, proteinG: 11, carbsG: 33, fatG: 12 },
  ],
  notes: "Estimado por foto.",
};
const mem = new Map<string, FoodEstimate>();
const store: FoodEstimateStore = {
  get: async (key) => mem.get(key) ?? null,
  put: async (key, value) => {
    mem.set(key, value);
  },
};
let fetchCalls = 0;
let lastBody: { temperature?: number } | null = null;
const realFetch = globalThis.fetch;
globalThis.fetch = (async (_url: unknown, init?: { body?: unknown }) => {
  fetchCalls++;
  try {
    lastBody = JSON.parse(String(init?.body ?? "{}")) as { temperature?: number };
  } catch {
    lastBody = null;
  }
  return {
    ok: true,
    json: async () => ({
      choices: [{ message: { content: JSON.stringify(canned) } }],
    }),
  };
}) as typeof fetch;

const first = await analyzeFoodImage({
  imageDataBase64: "Zm9vYmFy",
  mimeType: "image/jpeg",
  detail: "comida",
  store,
});
const second = await analyzeFoodImage({
  imageDataBase64: "Zm9vYmFy",
  mimeType: "image/jpeg",
  detail: "comida",
  store,
});
globalThis.fetch = realFetch;

check(
  "la segunda vez con la misma foto no vuelve a llamar a la IA",
  fetchCalls === 1,
  `llamadas: ${fetchCalls}`,
);
check(
  "la llamada a la IA va con temperatura 0",
  lastBody?.temperature === 0,
  `temperatura: ${lastBody?.temperature}`,
);
check(
  "la primera vez no viene del caché y la segunda sí",
  first.cached === false && second.cached === true,
);
check(
  "la misma foto dos veces devuelve el mismo resultado",
  JSON.stringify({ ...first, cached: false }) ===
    JSON.stringify({ ...second, cached: false }),
);
check(
  "el análisis guardado suma las porciones (788 kcal) y marca lo estimado",
  second.calories === 788 &&
    second.items[2].estimated === true &&
    second.items.every((it) => it.gramsByUser === false),
  `total ${second.calories}`,
);

// (h) Detalle escrito con gramos: cálculo directo sin IA.
const escrito = estimateFromWrittenDetail(
  "200 gramos de arroz blanco con 150 gramos de pechuga de pollo asada",
);
check(
  "el detalle escrito con gramos calcula directo: 200 g arroz + 150 g pollo = 508 kcal",
  escrito != null && escrito.calories === 508,
  `dio ${escrito?.calories}`,
);
check(
  "las porciones del detalle escrito salen Exactas (tabla + gramos de la persona)",
  escrito != null &&
    escrito.items.length === 2 &&
    escrito.items.every((it) => it.gramsByUser === true && itemIsExact(it)),
);
check(
  "200g de arroz blanco (sin espacio) también calcula directo: 260 kcal",
  estimateFromWrittenDetail("200g de arroz blanco")?.calories === 260,
);
check(
  "el detalle sin gramos va a la IA (devuelve null)",
  estimateFromWrittenDetail("Comí arroz con pollo") === null &&
    estimateFromWrittenDetail("2 huevos") === null,
);
check(
  "el detalle con un alimento sin gramos va a la IA (devuelve null)",
  estimateFromWrittenDetail("200 gramos de arroz blanco y una ensalada") === null,
);
check(
  "el detalle con un alimento fuera de la tabla va a la IA (devuelve null)",
  estimateFromWrittenDetail("200 gramos de pizza") === null,
);

// (h) El detalle escrito con gramos no llama al proveedor.
let fetchCallsDirecto = 0;
globalThis.fetch = (async () => {
  fetchCallsDirecto++;
  throw new Error("no se debe llamar a la IA");
}) as typeof fetch;
const directo = await analyzeFoodImage({
  detail: "200 gramos de arroz blanco con 150 gramos de pechuga de pollo asada",
  store,
});
check(
  "analyzeFoodImage con detalle con gramos no llama a la IA",
  fetchCallsDirecto === 0 && directo.calories === 508 && directo.cached === false,
  `llamadas: ${fetchCallsDirecto}, total: ${directo.calories}`,
);
globalThis.fetch = realFetch;

// (i) Cuando la IA falla, el motivo real queda en el log.
const logged: string[] = [];
const realConsoleError = console.error;
console.error = (...args: unknown[]) => {
  logged.push(args.map((a) => String(a)).join(" "));
};
globalThis.fetch = (async () => ({
  ok: false,
  status: 429,
  text: async () => "quota exceeded",
})) as typeof fetch;
let tiro429 = false;
try {
  await analyzeFoodImage({ imageDataBase64: "aW1hZ2VuNDI5", mimeType: "image/jpeg", store });
} catch {
  tiro429 = true;
}
check(
  "el error 429 de la IA queda registrado en el log con su motivo",
  tiro429 && logged.some((l) => l.includes("429")),
  `log: ${logged.join(" | ").slice(0, 200)}`,
);
logged.length = 0;
globalThis.fetch = (async () => {
  throw Object.assign(new Error("The operation timed out"), { name: "TimeoutError" });
}) as typeof fetch;
let tiroTimeout = false;
try {
  await analyzeFoodImage({ imageDataBase64: "aW1hZ2VuVGltZW91dA==", mimeType: "image/jpeg", store });
} catch {
  tiroTimeout = true;
}
check(
  "el timeout de la IA queda registrado en el log como timeout",
  tiroTimeout && logged.some((l) => l.includes("timeout")),
  `log: ${logged.join(" | ").slice(0, 200)}`,
);
console.error = realConsoleError;
globalThis.fetch = realFetch;
check(
  "classifyInferenceError distingue 429, timeout y JSON inválido",
  classifyInferenceError(new Error("El proveedor de inferencia respondió 429: quota")) ===
    "rate_limit_429" &&
    classifyInferenceError(Object.assign(new Error("timed out"), { name: "TimeoutError" })) ===
      "timeout" &&
    classifyInferenceError(new SyntaxError("Unexpected token")) === "json_invalido",
);

// (j) El JSON envuelto en fences o con texto extra se parsea bien.
check(
  "extractJsonModelOutput quita las cercas ```json",
  (extractJsonModelOutput("```json\n{\"a\": 1}\n```") as { a: number }).a === 1,
);
check(
  "extractJsonModelOutput ignora el texto antes del JSON",
  (extractJsonModelOutput("Aquí está el análisis:\n{\"a\": 2}") as { a: number }).a === 2,
);
let tiroSinJson = false;
try {
  extractJsonModelOutput("no hay json aquí");
} catch {
  tiroSinJson = true;
}
check("extractJsonModelOutput falla claro cuando no hay JSON", tiroSinJson);
globalThis.fetch = (async () => ({
  ok: true,
  json: async () => ({
    choices: [{ message: { content: "```json\n" + JSON.stringify(canned) + "\n```" } }],
  }),
})) as typeof fetch;
const conCercas = await analyzeFoodImage({
  imageDataBase64: "aW1hZ2VuQ2VyY2Fz",
  mimeType: "image/jpeg",
  store,
});
check(
  "analyzeFoodImage parsea el JSON envuelto en ```json (788 kcal)",
  conCercas.calories === 788,
  `total ${conCercas.calories}`,
);
globalThis.fetch = (async () => ({
  ok: true,
  json: async () => ({
    choices: [{ message: { content: "Claro, aquí tienes el análisis:\n" + JSON.stringify(canned) } }],
  }),
})) as typeof fetch;
const conTexto = await analyzeFoodImage({
  imageDataBase64: "aW1hZ2VuVGV4dG8=",
  mimeType: "image/jpeg",
  store,
});
check(
  "analyzeFoodImage parsea el JSON con texto extra antes (788 kcal)",
  conTexto.calories === 788,
  `total ${conTexto.calories}`,
);
globalThis.fetch = realFetch;

console.log(`\n${pass} PASS, ${fail} FAIL`);
if (fail > 0) process.exit(1);
