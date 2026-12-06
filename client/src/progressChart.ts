// Gráfica de avances en Progreso: el peso en el tiempo y las
// rutinas terminadas por semana.
//
// Lógica pura, sin React y sin librerías nuevas: la gráfica se
// dibuja con SVG propio (ProgressChart.tsx) y se alimenta de los
// datos que la persona ya registra: las evaluaciones (peso) y los
// entrenamientos marcados como hechos. Cada vez que se guarda una
// evaluación nueva o se marca una rutina, el estado local cambia y
// la gráfica se vuelve a dibujar sola con el dato nuevo.
//
// Los datos son por usuario: ProgresoView recibe solo las
// evaluaciones y los entrenamientos de la cuenta que entró, así
// que cada quien ve solo su avance.
//
// Lenguaje sencillo, como para un niño de 12 años. Sin diagnósticos
// ni promesas: solo mostrar lo que la persona ya hizo.

export interface WeightPoint {
  date: string; // YYYY-MM-DD local
  label: string; // fecha corta en español, p. ej. "5 dic"
  weightKg: number;
}

export interface WeekBar {
  weekStart: string; // YYYY-MM-DD local del lunes de la semana
  label: string; // fecha corta en español del lunes, p. ej. "24 nov"
  count: number; // rutinas terminadas esa semana
}

// Cuántas semanas se muestran en las barras (la semana de hoy y
// las 7 anteriores).
export const WEEKS_SHOWN = 8;

const MESES_CORTOS = [
  "ene",
  "feb",
  "mar",
  "abr",
  "may",
  "jun",
  "jul",
  "ago",
  "sep",
  "oct",
  "nov",
  "dic",
];

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function parseLocalDate(iso: string): Date | null {
  if (!ISO_DATE.test(iso)) return null;
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  if (
    date.getFullYear() !== y ||
    date.getMonth() !== m - 1 ||
    date.getDate() !== d
  ) {
    return null;
  }
  return date;
}

function toISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

// Fecha corta en español para los ejes: "5 dic" (sin año, para
// que quepa debajo de la gráfica).
export function shortDateEs(iso: string): string {
  const date = parseLocalDate(iso);
  if (!date) return iso;
  return `${date.getDate()} ${MESES_CORTOS[date.getMonth()]}`;
}

// Lunes de la semana a la que pertenece una fecha.
function mondayOf(date: Date): Date {
  const day = (date.getDay() + 6) % 7; // lunes = 0
  const monday = new Date(date);
  monday.setDate(date.getDate() - day);
  return monday;
}

function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(date.getDate() + days);
  return next;
}

// El peso en el tiempo, del más viejo al más nuevo. Si hay dos
// evaluaciones el mismo día, se queda solo la última (la más
// reciente), para que la línea no se doble sobre sí misma.
export function buildWeightSeries(
  evaluations: { id: number; date: string; weightKg: number }[],
): WeightPoint[] {
  const byDate = new Map<string, { id: number; weightKg: number }>();
  for (const e of evaluations) {
    if (!parseLocalDate(e.date)) continue;
    if (typeof e.weightKg !== "number" || !Number.isFinite(e.weightKg)) continue;
    const prev = byDate.get(e.date);
    if (!prev || e.id >= prev.id) byDate.set(e.date, { id: e.id, weightKg: e.weightKg });
  }
  return [...byDate.entries()]
    .sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
    .map(([date, e]) => ({ date, label: shortDateEs(date), weightKg: e.weightKg }));
}

// Rutinas terminadas por semana, de la más vieja a la semana de
// hoy: una barra por semana, siempre las últimas 8, aunque una
// semana tenga cero (así se ve el hueco y no se esconde). Los
// entrenamientos de fechas futuras o de hace más de 8 semanas no
// entran en estas barras.
export function buildWeeklyWorkoutBars(
  logs: { date: string }[],
  todayISO: string,
  weeks: number = WEEKS_SHOWN,
): WeekBar[] {
  const today = parseLocalDate(todayISO) ?? new Date();
  const thisMonday = mondayOf(today);
  const bars: WeekBar[] = [];
  for (let i = weeks - 1; i >= 0; i--) {
    const start = addDays(thisMonday, -7 * i);
    const weekStart = toISO(start);
    bars.push({ weekStart, label: shortDateEs(weekStart), count: 0 });
  }
  const byWeek = new Map<string, number>();
  for (const bar of bars) byWeek.set(bar.weekStart, 0);
  for (const log of logs) {
    const date = parseLocalDate(log.date);
    if (!date) continue;
    const weekStart = toISO(mondayOf(date));
    if (byWeek.has(weekStart)) byWeek.set(weekStart, (byWeek.get(weekStart) ?? 0) + 1);
  }
  for (const bar of bars) bar.count = byWeek.get(bar.weekStart) ?? 0;
  return bars;
}

// Resumen del peso en palabras simples: con cuánto empezó, con
// cuánto va ahora y cuánto cambió. Null si hay menos de dos
// pesajes (con uno solo no hay cambio que contar).
export function weightSummary(series: WeightPoint[]): {
  firstKg: number;
  lastKg: number;
  deltaKg: number;
} | null {
  if (series.length < 2) return null;
  const firstKg = series[0].weightKg;
  const lastKg = series[series.length - 1].weightKg;
  return { firstKg, lastKg, deltaKg: Math.round((lastKg - firstKg) * 10) / 10 };
}

// ¿Hay algo que graficar? Con un solo pesaje ya hay un punto, y
// con una sola rutina ya hay una barra.
export function hasProgressData(series: WeightPoint[], bars: WeekBar[]): boolean {
  return series.length > 0 || bars.some((b) => b.count > 0);
}
