// Prueba del calendario mensual de entrenamiento.
// Uso: npx tsx scripts/test-calendario.ts
// Pruebas puras, sin base de datos. Dos partes:
//   A. La lógica del calendario (client/src/calendar.ts), que se importa
//      directo: no depende del catálogo de medios, así que no necesita
//      empaquetar. Se prueba con una rutina de lunes/miércoles/viernes.
//   B. La rutina real (client/src/catalog.ts): el catálogo no se puede
//      importar directo con tsx (sus imports de mp4/gif solo los
//      resuelve el plugin de medios de vite), así que se empaqueta con
//      esbuild en /tmp y se corre el paquete, como hace test-nivel.ts.
//   C. Chequeo por texto: el calendario se abre desde Hoy y Progreso,
//      sin pestaña nueva.
// El calendario reutiliza lo que ya existe: la rutina semanal de
// buildRoutine() y los entrenamientos marcados en workoutLogs
// (client/src/offline.ts). Sin tablas nuevas ni servidor.
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "esbuild";
import {
  dayStatus,
  doneDatesSet,
  monthCells,
  monthLabelEs,
  monthSummary,
  routineDayForDate,
  shiftMonth,
  weekdayIndex,
} from "../client/src/calendar.ts";
import type { RoutineDay } from "../client/src/catalog.ts";
import type { LocalWorkoutLog } from "../client/src/offline.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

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

// Rutina de prueba: 3 días por semana = lunes, miércoles y viernes,
// igual que la de 3 días de buildRoutine().
const routine3: RoutineDay[] = [
  { weekday: 0, dayLabel: "Lunes", focus: "Empuje: pecho y hombros", exercises: [] },
  { weekday: 2, dayLabel: "Miércoles", focus: "Pierna y glúteo", exercises: [] },
  { weekday: 4, dayLabel: "Viernes", focus: "Tirón: espalda y bíceps", exercises: [] },
];

function logs(dates: string[]): LocalWorkoutLog[] {
  return dates.map((date, i) => ({
    id: i + 1,
    date,
    dayLabel: "Lunes",
    focus: "Cuerpo completo",
  }));
}

/* ----------------- Qué día toca según la rutina semanal ----------------- */

// Diciembre 2026: el 1 es martes, el 7 es lunes, el 6 es domingo.
check("el índice de semana es 0 = lunes", weekdayIndex(new Date(2026, 11, 7)) === 0);
check("el domingo tiene índice 6", weekdayIndex(new Date(2026, 11, 6)) === 6);
const monday = new Date(2026, 11, 7);
const sunday = new Date(2026, 11, 6);
check(
  "lunes 7 dic 2026 sí toca entrenar",
  routineDayForDate(monday, routine3)?.weekday === 0,
);
check(
  "el lunes trae su foco",
  routineDayForDate(monday, routine3)?.focus === "Empuje: pecho y hombros",
);
check(
  "domingo 6 dic 2026 no toca entrenar (descanso)",
  routineDayForDate(sunday, routine3) === null,
);

/* --------------------- La cuadrícula del mes en español --------------------- */

const dec = monthCells(2026, 11);
check("la cuadrícula tiene filas completas de 7", dec.length % 7 === 0);
check(
  "diciembre 2026 tiene 35 casillas (5 semanas)",
  dec.length === 35,
  `dio ${dec.length}`,
);
check(
  "la primera casilla es el lunes 30 nov (relleno del mes anterior)",
  dec[0]?.date === "2026-11-30" && dec[0]?.inMonth === false,
  `dio ${dec[0]?.date}`,
);
check(
  "el 1 de diciembre cae en martes, segunda casilla",
  dec[1]?.date === "2026-12-01" && dec[1]?.inMonth === true && dec[1]?.weekday === 1,
  `dio ${JSON.stringify(dec[1])}`,
);
check(
  "la última casilla es el domingo 3 ene (relleno del mes siguiente)",
  dec[dec.length - 1]?.date === "2027-01-03" &&
    dec[dec.length - 1]?.inMonth === false,
  `dio ${dec[dec.length - 1]?.date}`,
);
check(
  "todos los días de diciembre están en la cuadrícula",
  dec.filter((c) => c.inMonth).length === 31,
);
check(
  "título del mes en español",
  monthLabelEs(2026, 11) === "diciembre de 2026",
  `dio ${monthLabelEs(2026, 11)}`,
);
check(
  "mes siguiente de diciembre es enero del año siguiente",
  JSON.stringify(shiftMonth(2026, 11, 1)) === JSON.stringify({ year: 2027, month: 0 }),
);
check(
  "mes anterior de enero es diciembre del año anterior",
  JSON.stringify(shiftMonth(2026, 0, -1)) === JSON.stringify({ year: 2025, month: 11 }),
);

/* ------------- Palomita, planeado o descanso según los registros ------------- */

const done = doneDatesSet(logs(["2026-12-07", "2026-12-02"]));
check(
  "lunes 7 dic marcado como hecho lleva palomita",
  dayStatus("2026-12-07", routine3, done) === "completado",
);
check(
  "miércoles 2 dic marcado como hecho lleva palomita",
  dayStatus("2026-12-02", routine3, done) === "completado",
);
check(
  "viernes 4 dic sin marcar es entrenamiento planeado",
  dayStatus("2026-12-04", routine3, done) === "planeado",
);
check(
  "lunes 14 dic sin marcar es entrenamiento planeado",
  dayStatus("2026-12-14", routine3, done) === "planeado",
);
check(
  "domingo 6 dic sin marcar es descanso",
  dayStatus("2026-12-06", routine3, done) === "descanso",
);
check(
  "martes 8 dic sin marcar es descanso",
  dayStatus("2026-12-08", routine3, done) === "descanso",
);
check(
  "un día marcado como hecho manda aunque sea descanso en la rutina",
  dayStatus("2026-12-06", routine3, doneDatesSet(logs(["2026-12-06"]))) ===
    "completado",
);
check(
  "sin registros, ningún día lleva palomita",
  dayStatus("2026-12-07", routine3, new Set()) === "planeado",
);

/* ------------------------- Resumen del mes ------------------------- */

// Diciembre 2026 con rutina de 3 días: 13 días de entreno
// (4 lunes + 5 miércoles + 4 viernes). Con 2 marcados: 11 por hacer.
const summary = monthSummary(2026, 11, routine3, done);
check(
  "resumen: 2 completados en diciembre",
  summary.completados === 2,
  `dio ${summary.completados}`,
);
check(
  "resumen: 11 planeados por hacer en diciembre",
  summary.planeados === 11,
  `dio ${summary.planeados}`,
);
check(
  "resumen: los 2 hechos eran días planeados",
  summary.hechosDeLosPlaneados === 2,
  `dio ${summary.hechosDeLosPlaneados}`,
);

/* ------------- B. La rutina real es la misma que ve Hoy ------------- */

const dir = mkdtempSync(path.join(tmpdir(), "test-calendario-"));
const entryPath = path.join(dir, "entry.ts");
writeFileSync(
  entryPath,
  `import { buildRoutine } from ${JSON.stringify(path.join(root, "client/src/catalog.ts"))};
import { dayStatus, doneDatesSet, routineDayForDate } from ${JSON.stringify(path.join(root, "client/src/calendar.ts"))};
const checks: { name: string; ok: boolean; extra?: string }[] = [];
function check(name: string, ok: boolean, extra?: string) {
  checks.push({ name, ok, extra });
}
const profile3 = {
  goal: "bajar_grasa" as const,
  level: "principiante" as const,
  place: "casa" as const,
  homeEquipment: "ninguno" as const,
  daysPerWeek: 3,
};
const routine = buildRoutine(profile3);
check(
  "rutina real de 3 días: lunes, miércoles y viernes",
  JSON.stringify(routine.map((d) => d.weekday)) === "[0,2,4]",
  JSON.stringify(routine.map((d) => d.weekday)),
);
check(
  "cada día real trae ejercicios con su prescripción",
  routine.every((d) => d.exercises.length > 0 && d.exercises.every((re) => re.prescription.length > 0)),
);
check(
  "la rutina real marca el lunes 7 dic como día de entreno",
  routineDayForDate(new Date(2026, 11, 7), routine)?.weekday === 0,
);
check(
  "la rutina real marca el domingo 6 dic como descanso",
  routineDayForDate(new Date(2026, 11, 6), routine) === null,
);
const doneReal = doneDatesSet([{ id: 1, date: "2026-12-07", dayLabel: "Lunes", focus: "Cuerpo completo" }]);
check(
  "con la rutina real, el lunes 7 dic marcado lleva palomita",
  dayStatus("2026-12-07", routine, doneReal) === "completado",
);
check(
  "con la rutina real, el viernes 4 dic sin marcar es planeado",
  dayStatus("2026-12-04", routine, doneReal) === "planeado",
);
export { checks };
`,
);
const bundlePath = path.join(dir, "bundle.mjs");
await build({
  entryPoints: [entryPath],
  bundle: true,
  platform: "node",
  format: "esm",
  outfile: bundlePath,
  // Los videos y GIFs no están en esta VM (se sirven desde el
  // almacenamiento): se sustituyen por un módulo vacío sin resolver
  // la ruta en disco.
  plugins: [
    {
      name: "media-stub",
      setup(b) {
        b.onResolve(
          { filter: /\.(mp4|gif|jpg|jpeg|png|webp)$/ },
          () => ({ path: "media-stub", namespace: "media-stub" }),
        );
        b.onLoad(
          { filter: /.*/, namespace: "media-stub" },
          () => ({ contents: "export default '';", loader: "js" }),
        );
      },
    },
  ],
  logLevel: "silent",
});
const bundled = (await import(pathToFileURL(bundlePath).href)) as {
  checks: { name: string; ok: boolean; extra?: string }[];
};
for (const c of bundled.checks) check(`catálogo: ${c.name}`, c.ok, c.extra);

/* -------------- C. El calendario es sección propia del menú -------------- */
// Orden de Salvador, 2026-12-07: CALENDARIO vive en el menú, justo
// debajo de HOY. Los botones de Hoy y de Progreso llevan a la sección.

const app = readFileSync(path.join(root, "client", "src", "App.tsx"), "utf8");
const view = readFileSync(
  path.join(root, "client", "src", "CalendarView.tsx"),
  "utf8",
);
const logic = readFileSync(
  path.join(root, "client", "src", "calendar.ts"),
  "utf8",
);
check("App importa la vista del calendario", app.includes('from "./CalendarView"'));
check(
  "Hoy tiene botón Calendario",
  app.includes("goCalendario") && app.includes("Calendario"),
);
check(
  "Progreso también abre el calendario",
  app.includes('goCalendario={() => setTab("calendario")}'),
);
check(
  "el calendario es sección propia en el menú (id calendario)",
  /id:\s*"calendario"/.test(app),
);
const tabsMatch = app.match(
  /const tabs: \{ id: Tab; label: string \}\[\] = \[([\s\S]*?)\n  \];/,
);
const tabsBody = tabsMatch ? tabsMatch[1] : "";
check(
  "el calendario va justo debajo de Hoy y antes de Hombres",
  tabsBody.indexOf('"hoy"') > -1 &&
    tabsBody.indexOf('"hoy"') < tabsBody.indexOf('"calendario"') &&
    tabsBody.indexOf('"calendario"') < tabsBody.indexOf('"hombres"'),
  "no se encontró el orden hoy → calendario → hombres en el arreglo tabs",
);
check(
  "la sección Calendario muestra la vista con los registros",
  app.includes('tab === "calendario"') && app.includes("<CalendarView"),
);
check(
  "la vista usa la rutina real y los registros que ya existen",
  view.includes("buildRoutine") && view.includes("doneDatesSet"),
);
check(
  "la vista explica qué significa cada marca",
  view.includes("entrenamiento hecho") && view.includes("entrenamiento planeado"),
);
check(
  "la lógica no crea tablas ni toca el servidor",
  !logic.includes("sql") && !logic.includes("fetch(") && !logic.includes("drizzle"),
);
check(
  "la vista funciona sin internet (lo dice en pantalla)",
  view.includes("funciona sin internet"),
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
if (fail > 0) process.exit(1);
