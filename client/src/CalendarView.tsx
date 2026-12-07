// Vista mensual «Calendario»: el mes en cuadrícula, en español.
// Cada día muestra una de tres cosas, con los datos que ya existen:
// - ✓ verde: entrenamiento marcado como hecho (workoutLogs del teléfono).
// - «Toca»: entrenamiento planeado según la rutina semanal.
// - Sin marca: día de descanso.
// Al tocar un día se ve la rutina de ese día (los ejercicios planeados)
// o lo hecho ese día, si ya se marcó como hecho. Todo sale de los datos
// que ya están en el teléfono, así funciona sin internet. Es sección
// propia del menú, justo debajo de «Hoy»; los botones «Calendario» de
// Hoy y de Progreso también llevan a esta sección.

import { useMemo, useState } from "react";
import {
  WEEKDAY_SHORT_ES,
  dateFromKey,
  dayStatus,
  doneDatesSet,
  monthCells,
  monthLabelEs,
  monthSummary,
  routineDayForDate,
  shiftMonth,
} from "./calendar";
import { buildRoutine, localDateKey } from "./catalog";
import type { LocalProfile, LocalWorkoutLog } from "./offline";

export function CalendarView({
  profile,
  logs,
  onBack,
}: {
  profile: LocalProfile | null;
  logs: LocalWorkoutLog[];
  onBack: () => void;
}) {
  const now = new Date();
  const [view, setView] = useState({ year: now.getFullYear(), month: now.getMonth() });
  const [selected, setSelected] = useState(localDateKey(now));

  const routine = useMemo(
    () => (profile ? buildRoutine(profile) : []),
    [profile],
  );
  const done = useMemo(() => doneDatesSet(logs), [logs]);
  const cells = useMemo(() => monthCells(view.year, view.month), [view]);
  const summary = useMemo(
    () => monthSummary(view.year, view.month, routine, done),
    [view, routine, done],
  );

  if (!profile) {
    return (
      <div className="space-y-4 pt-2">
        <h2 className="font-display text-3xl font-bold tracking-wide uppercase">
          Calendario
        </h2>
        <p className="max-w-prose text-[var(--dim)]">
          Primero haz tu evaluación: así armamos tu rutina y tu calendario.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="rounded-lg bg-[var(--surface-alt)] px-5 py-2.5 font-semibold"
        >
          ← Volver
        </button>
      </div>
    );
  }

  const selectedDate = dateFromKey(selected);
  const selectedLog = logs.find((l) => l.date === selected);
  const selectedRoutine =
    selectedDate != null ? routineDayForDate(selectedDate, routine) : null;
  const selectedStatus = dayStatus(selected, routine, done);
  const todayKey = localDateKey(new Date());
  const isCurrentMonth =
    view.year === now.getFullYear() && view.month === now.getMonth();

  return (
    <div className="space-y-6 pt-2">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="rounded-lg bg-[var(--surface-alt)] px-4 py-2 font-semibold"
        >
          ← Volver
        </button>
        <h2 className="font-display mt-4 text-3xl font-bold tracking-wide uppercase">
          Calendario
        </h2>
        <p className="mt-1 text-[var(--dim)]">
          Toca un día para ver qué toca o qué hiciste. ✓ es lo que ya
          hiciste y «Toca» es lo planeado.
        </p>
      </div>

      <section aria-label="Mes">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            aria-label="Mes anterior"
            onClick={() => setView((v) => shiftMonth(v.year, v.month, -1))}
            className="rounded-lg bg-[var(--surface-alt)] px-4 py-2 text-xl font-bold"
          >
            ‹
          </button>
          <h3 className="font-display text-2xl font-bold tracking-wide capitalize">
            {monthLabelEs(view.year, view.month)}
          </h3>
          <button
            type="button"
            aria-label="Mes siguiente"
            onClick={() => setView((v) => shiftMonth(v.year, v.month, 1))}
            className="rounded-lg bg-[var(--surface-alt)] px-4 py-2 text-xl font-bold"
          >
            ›
          </button>
        </div>
        {!isCurrentMonth && (
          <div className="mt-2 text-center">
            <button
              type="button"
              onClick={() => {
                setView({ year: now.getFullYear(), month: now.getMonth() });
                setSelected(todayKey);
              }}
              className="font-semibold underline"
            >
              Ir a hoy
            </button>
          </div>
        )}
        <p className="mt-2 text-center text-sm text-[var(--dim)]">
          Este mes: {summary.completados} hechos · {summary.planeados} por
          hacer
        </p>

        <div
          className="mt-3 grid grid-cols-7 gap-1 text-center"
          role="grid"
          aria-label={`Calendario de ${monthLabelEs(view.year, view.month)}`}
        >
          {WEEKDAY_SHORT_ES.map((d) => (
            <div
              key={d}
              className="py-1 text-xs font-bold tracking-wide text-[var(--dim)] uppercase"
            >
              {d}
            </div>
          ))}
          {cells.map((cell) => {
            const status = dayStatus(cell.date, routine, done);
            const isSelected = cell.date === selected;
            const isToday = cell.date === todayKey;
            return (
              <button
                key={cell.date}
                type="button"
                onClick={() => setSelected(cell.date)}
                aria-label={`${cell.day} de ${monthLabelEs(view.year, view.month)}: ${status === "completado" ? "entrenamiento hecho" : status === "planeado" ? "entrenamiento planeado" : "descanso"}`}
                aria-pressed={isSelected}
                className={`flex min-h-14 flex-col items-center justify-center rounded-lg px-1 py-1.5 ${
                  status === "completado"
                    ? "bg-[var(--accent)] font-bold text-[#16181d]"
                    : status === "planeado"
                      ? "bg-[var(--surface-alt)] font-semibold"
                      : "bg-transparent text-[var(--dim)]"
                } ${isSelected ? "ring-2 ring-[var(--text)] ring-offset-2 ring-offset-[var(--bg)]" : ""} ${
                  cell.inMonth ? "" : "opacity-40"
                }`}
              >
                <span className={isToday ? "underline underline-offset-2" : ""}>
                  {cell.day}
                </span>
                <span className="text-[11px] leading-tight">
                  {status === "completado"
                    ? "✓ Hecho"
                    : status === "planeado"
                      ? "Toca"
                      : "—"}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section aria-label="Detalle del día" aria-live="polite">
        <h3 className="font-display text-2xl font-semibold tracking-wide uppercase">
          {selectedDate?.toLocaleDateString("es-MX", {
            weekday: "long",
            day: "numeric",
            month: "long",
          })}
        </h3>
        {selectedLog ? (
          <>
            <p className="mt-2 rounded-lg bg-[var(--accent)] px-4 py-3 text-center text-xl font-bold text-[#16181d]">
              ✓ Entrenamiento hecho
            </p>
            <p className="mt-2 font-semibold">
              {selectedLog.dayLabel} · {selectedLog.focus}
            </p>
            {selectedRoutine && (
              <p className="mt-1 text-sm text-[var(--dim)]">
                Estos fueron los ejercicios de ese día:
              </p>
            )}
          </>
        ) : selectedStatus === "planeado" && selectedRoutine ? (
          <>
            <p className="mt-2 font-semibold">
              Toca entrenar: {selectedRoutine.focus}
            </p>
            <p className="mt-1 text-sm text-[var(--dim)]">
              {selectedRoutine.dayLabel} · {selectedRoutine.exercises.length}{" "}
              ejercicios
            </p>
          </>
        ) : (
          <p className="mt-2 text-[var(--dim)]">
            Día de descanso. Descansar también es parte del plan: tu
            cuerpo se recupera.
          </p>
        )}
        {selectedRoutine && (
          <ol className="mt-3 divide-y divide-[var(--border)]">
            {selectedRoutine.exercises.map((re) => (
              <li key={re.exercise.id} className="py-2">
                <p className="font-semibold">{re.exercise.name}</p>
                <p className="text-sm text-[var(--dim)]">
                  {re.prescription}
                </p>
              </li>
            ))}
          </ol>
        )}
        {selectedRoutine == null && selectedLog && (
          <p className="mt-2 text-sm text-[var(--dim)]">
            Ese día ya no está en tu rutina actual, pero quedó guardado como
            hecho.
          </p>
        )}
      </section>

      <p className="text-xs text-[var(--dim)]">
        Tu calendario se guarda en este teléfono y funciona sin internet.
      </p>
    </div>
  );
}
