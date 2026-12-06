// Prueba de la gráfica de avances en Progreso.
// Uso: npx tsx scripts/test-progress-chart.ts
// Pruebas puras, sin base de datos: la lógica de la gráfica vive en
// client/src/progressChart.ts y el dibujo en client/src/ProgressChart.tsx
// (SVG propio, sin librerías nuevas). La gráfica se alimenta del estado
// local por cuenta (evaluaciones y entrenamientos), así cada quien ve
// solo su avance. Sin conexión directa a Postgres en esta VM (puerto
// 5432 bloqueado), como hacen los demás tests.
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  WEEKS_SHOWN,
  buildWeeklyWorkoutBars,
  buildWeightSeries,
  hasProgressData,
  shortDateEs,
  weightSummary,
} from "../client/src/progressChart.ts";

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

/* ------------------------- Fechas en español ------------------------- */

check('fecha corta en español: "2026-12-05" es "5 dic"', shortDateEs("2026-12-05") === "5 dic", `dio ${shortDateEs("2026-12-05")}`);
check('fecha corta en español: "2026-01-03" es "3 ene"', shortDateEs("2026-01-03") === "3 ene");
check("fecha inválida se deja como está", shortDateEs("no-es-fecha") === "no-es-fecha");

/* ---------------------- Serie del peso en el tiempo ---------------------- */

const series = buildWeightSeries([
  { id: 3, date: "2026-12-05", weightKg: 78 },
  { id: 1, date: "2026-11-20", weightKg: 80 },
  { id: 2, date: "2026-11-27", weightKg: 79 },
]);
check(
  "la serie del peso se ordena del más viejo al más nuevo",
  series.length === 3 &&
    series[0].date === "2026-11-20" &&
    series[1].date === "2026-11-27" &&
    series[2].date === "2026-12-05",
);
check(
  "cada punto lleva su fecha corta en español",
  series[0].label === "20 nov" && series[2].label === "5 dic",
  `dio ${series.map((p) => p.label).join(", ")}`,
);
const dup = buildWeightSeries([
  { id: 1, date: "2026-12-05", weightKg: 80 },
  { id: 2, date: "2026-12-05", weightKg: 78.5 },
  { id: 3, date: "2026-12-06", weightKg: 78 },
]);
check(
  "dos pesajes el mismo día: se queda solo el último",
  dup.length === 2 && dup[0].weightKg === 78.5 && dup[0].date === "2026-12-05",
  `dio ${JSON.stringify(dup)}`,
);
const bad = buildWeightSeries([
  { id: 1, date: "2026-12-05", weightKg: 78 },
  { id: 2, date: "fecha-mala", weightKg: 79 },
  { id: 3, date: "2026-12-06", weightKg: Number.NaN },
]);
check(
  "fechas malas o pesos que no son número no entran en la serie",
  bad.length === 1 && bad[0].weightKg === 78,
);
check(
  "un solo pesaje ya da un punto (no hace falta esperar al segundo)",
  buildWeightSeries([{ id: 1, date: "2026-12-05", weightKg: 78 }]).length === 1,
);

/* ------------------------- Resumen del peso ------------------------- */

const summary = weightSummary(series);
check(
  "el resumen dice con cuánto empezó y con cuánto va",
  summary?.firstKg === 80 && summary?.lastKg === 78,
  `dio ${JSON.stringify(summary)}`,
);
check(
  "el cambio de peso se redondea a un decimal",
  summary?.deltaKg === -2,
  `dio ${summary?.deltaKg}`,
);
check(
  "con un solo pesaje no hay resumen (no hay cambio que contar)",
  weightSummary([{ date: "2026-12-05", label: "5 dic", weightKg: 78 }]) === null,
);
const gain = weightSummary([
  { date: "2026-11-20", label: "20 nov", weightKg: 70 },
  { date: "2026-12-05", label: "5 dic", weightKg: 71.25 },
]);
check("subir de peso da un cambio positivo", gain?.deltaKg === 1.3, `dio ${gain?.deltaKg}`);

/* ------------------- Barras de rutinas por semana ------------------- */

// Hoy es sábado 5 de diciembre de 2026: la semana de hoy empieza el
// lunes 30 de noviembre; la anterior, el lunes 23 de noviembre.
const TODAY = "2026-12-05";
const bars = buildWeeklyWorkoutBars(
  [
    { date: "2026-12-01" }, // semana de hoy (mar)
    { date: "2026-12-05" }, // semana de hoy (sáb)
    { date: "2026-11-24" }, // semana pasada (mar)
    { date: "2026-11-29" }, // semana pasada (dom)
    { date: "2026-11-30" }, // semana de hoy (lun)
    { date: "2026-10-01" }, // hace más de 8 semanas: no entra
    { date: "2026-12-20" }, // fecha futura: no entra
    { date: "fecha-mala" }, // no entra
  ],
  TODAY,
);
check("siempre se muestran 8 semanas", bars.length === WEEKS_SHOWN && WEEKS_SHOWN === 8, `dio ${bars.length}`);
check(
  "las semanas van de la más vieja a la semana de hoy",
  bars[0].weekStart < bars[7].weekStart && bars[7].weekStart === "2026-11-30",
  `dio ${bars.map((b) => b.weekStart).join(", ")}`,
);
check(
  "las rutinas caen en su semana (de lunes a domingo)",
  bars[7].count === 3 && bars[6].count === 2,
  `dio semana de hoy ${bars[7].count}, pasada ${bars[6].count}`,
);
check(
  "las semanas sin rutinas se ven en cero, no se esconden",
  bars.slice(0, 6).every((b) => b.count === 0),
);
check(
  "la etiqueta de la semana es la fecha de su lunes en español",
  bars[7].label === "30 nov" && bars[6].label === "23 nov",
  `dio ${bars[7].label}, ${bars[6].label}`,
);
check(
  "las rutinas de hace más de 8 semanas o futuras no entran",
  bars.reduce((n, b) => n + b.count, 0) === 5,
);
const emptyBars = buildWeeklyWorkoutBars([], TODAY);
check(
  "sin rutinas, las 8 barras están en cero",
  emptyBars.length === 8 && emptyBars.every((b) => b.count === 0),
);

/* ------------------------- ¿Hay algo que graficar? ------------------------- */

check("sin peso ni rutinas no hay datos", !hasProgressData([], emptyBars));
check(
  "con un solo pesaje ya hay datos",
  hasProgressData([{ date: "2026-12-05", label: "5 dic", weightKg: 78 }], emptyBars),
);
check("con una sola rutina ya hay datos", hasProgressData([], bars));

/* ------------- El componente: SVG propio, sin Recharts ------------- */

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const component = readFileSync(path.join(root, "client/src/ProgressChart.tsx"), "utf8");
check(
  "el componente dibuja con SVG propio",
  component.includes("<svg") && component.includes("<polyline") && component.includes("<rect"),
);
check(
  "el componente no usa Recharts ni librerías nuevas",
  !component.includes("recharts") && !component.includes("ResponsiveContainer"),
);
check(
  "sin datos muestra el mensaje sencillo que pide la tarea",
  component.includes(
    "Aún no hay datos: registra tu peso o termina tu rutina y aquí verás tu avance.",
  ),
);
check(
  "la gráfica muestra el peso y las rutinas por semana",
  component.includes("Tu peso en el tiempo") && component.includes("Tus rutinas por semana"),
);
check(
  "el texto es sencillo: explica qué es cada barra",
  component.includes("Cada barra es una semana"),
);
const logic = readFileSync(path.join(root, "client/src/progressChart.ts"), "utf8")
  .split("\n")
  .filter((line) => !line.trim().startsWith("//"))
  .join("\n");
check(
  "la lógica no inventa diagnósticos ni promesas",
  !/diagnóstico|diagnostico|cura|curar|garantiz/i.test(logic),
);

/* ------------- Progreso usa la gráfica y deja Recharts ------------- */

const app = readFileSync(path.join(root, "client/src/App.tsx"), "utf8");
check(
  "Progreso muestra la gráfica nueva",
  app.includes("<ProgressChart evaluations={evaluations} logs={logs} />"),
);
check(
  "App ya no importa Recharts",
  !app.includes("recharts") && !app.includes("LineChart") && !app.includes("ResponsiveContainer"),
);
check(
  "la sección Mis insignias sigue en Progreso",
  app.includes("Mis insignias"),
);
check(
  "el historial de evaluaciones sigue en Progreso",
  app.includes("Historial de evaluaciones"),
);
const pkg = readFileSync(path.join(root, "package.json"), "utf8");
check(
  "no se agregó ninguna dependencia nueva",
  !pkg.includes("chart.js") && !pkg.includes("victory") && !pkg.includes("nivo"),
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
if (fail > 0) process.exit(1);
