// Calendario de entrenamiento (vista mensual).
// Reutiliza lo que ya existe, sin inventar datos ni tablas nuevas:
// - La rutina semanal sale de buildRoutine() (client/src/catalog.ts):
//   qué días toca entrenar y qué toca cada día.
// - Los entrenamientos marcados salen de workoutLogs
//   (client/src/offline.ts): un registro por día marcado como hecho,
//   guardado en el teléfono, así el calendario funciona sin internet.
// Sin servidor ni dependencias nuevas: todo se calcula en el dispositivo.

import type { RoutineDay } from "./catalog";
import type { LocalWorkoutLog } from "./offline";

// Qué muestra un día del calendario: entrenado (palomita ✓),
// entrenamiento planeado según la rutina, o descanso.
export type CalendarDayStatus = "completado" | "planeado" | "descanso";

export const MONTH_NAMES_ES = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

// Encabezados de la cuadrícula. La semana empieza en lunes, igual
// que la rutina (0 = lunes).
export const WEEKDAY_SHORT_ES = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

// Una casilla de la cuadrícula del mes.
export interface CalendarCell {
  date: string; // YYYY-MM-DD local
  day: number; // día del mes
  inMonth: boolean; // false en los huecos de antes/después del mes
  weekday: number; // 0 = lunes ... 6 = domingo
}

export function dateKeyOf(year: number, month: number, day: number): string {
  const m = String(month + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

// Índice del día de la semana: 0 = lunes ... 6 = domingo. Es la misma
// cuenta que weekdayIndex() en client/src/catalog.ts (JS getDay():
// 0 = domingo); se repite aquí para que este módulo no dependa del
// catálogo de medios y se pueda probar sin empaquetar.
export function weekdayIndex(d: Date): number {
  return (d.getDay() + 6) % 7;
}

// Convierte "YYYY-MM-DD" en fecha local (sin zona horaria).
export function dateFromKey(key: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key);
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return Number.isNaN(d.getTime()) ? null : d;
}

// Todas las casillas del mes en cuadrícula de 7 columnas, empezando
// en lunes. Incluye los días del mes anterior/siguiente que rellenan
// la primera y última semana, para que la cuadrícula quede completa.
export function monthCells(year: number, month: number): CalendarCell[] {
  const first = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();
  // Cuántos huecos antes del día 1 (0 si el mes empieza en lunes).
  const leading = weekdayIndex(first);
  const cells: CalendarCell[] = [];
  for (let i = 0; i < leading; i++) {
    const day = daysInPrevMonth - leading + 1 + i;
    const prev = new Date(year, month - 1, day);
    cells.push({
      date: dateKeyOf(prev.getFullYear(), prev.getMonth(), day),
      day,
      inMonth: false,
      weekday: i,
    });
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const d = new Date(year, month, day);
    cells.push({
      date: dateKeyOf(year, month, day),
      day,
      inMonth: true,
      weekday: weekdayIndex(d),
    });
  }
  // Rellena la última semana hasta completar filas de 7.
  let weekday = cells.length % 7 === 0 ? 0 : cells.length % 7;
  let day = 1;
  while (cells.length % 7 !== 0) {
    const next = new Date(year, month + 1, day);
    cells.push({
      date: dateKeyOf(next.getFullYear(), next.getMonth(), day),
      day,
      inMonth: false,
      weekday: weekday % 7,
    });
    day++;
    weekday++;
  }
  return cells;
}

// Título del mes, en español: "diciembre de 2026".
export function monthLabelEs(year: number, month: number): string {
  return `${MONTH_NAMES_ES[month] ?? ""} de ${year}`;
}

// Mueve el mes que se está viendo: -1 es el mes anterior, +1 el siguiente.
export function shiftMonth(
  year: number,
  month: number,
  delta: number,
): { year: number; month: number } {
  const d = new Date(year, month + delta, 1);
  return { year: d.getFullYear(), month: d.getMonth() };
}

// Qué rutina toca una fecha, según la rutina semanal. null = descanso.
export function routineDayForDate(
  date: Date,
  routine: RoutineDay[],
): RoutineDay | null {
  const idx = weekdayIndex(date);
  return routine.find((d) => d.weekday === idx) ?? null;
}

// Las fechas marcadas como hechas, para buscar rápido por fecha.
export function doneDatesSet(logs: LocalWorkoutLog[]): Set<string> {
  return new Set(logs.map((l) => l.date));
}

// Qué muestra un día: primero manda lo marcado como hecho (palomita),
// luego lo planeado según la rutina, y si no toca entrenar, descanso.
export function dayStatus(
  dateKey: string,
  routine: RoutineDay[],
  done: Set<string>,
): CalendarDayStatus {
  if (done.has(dateKey)) return "completado";
  const date = dateFromKey(dateKey);
  if (!date) return "descanso";
  return routineDayForDate(date, routine) ? "planeado" : "descanso";
}

// Resumen del mes: cuántos días se entrenaron, cuántos tocan y cuántos
// de los que tocan ya se hicieron.
export function monthSummary(
  year: number,
  month: number,
  routine: RoutineDay[],
  done: Set<string>,
): { completados: number; planeados: number; hechosDeLosPlaneados: number } {
  let completados = 0;
  let planeados = 0;
  let hechosDeLosPlaneados = 0;
  for (const cell of monthCells(year, month)) {
    if (!cell.inMonth) continue;
    const status = dayStatus(cell.date, routine, done);
    if (status === "completado") {
      completados++;
      const date = dateFromKey(cell.date);
      if (date && routineDayForDate(date, routine)) hechosDeLosPlaneados++;
    } else if (status === "planeado") {
      planeados++;
    }
  }
  return { completados, planeados, hechosDeLosPlaneados };
}
