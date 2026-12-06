// Gráfica de avances en Progreso, dibujada a mano con SVG (sin
// librerías nuevas): una línea con el peso en el tiempo y barras
// con las rutinas terminadas por semana. Se vuelve a dibujar sola
// cada vez que el estado local cambia: al guardar una evaluación
// nueva (peso) o al marcar una rutina como hecha.
//
// Lenguaje sencillo, como para un niño de 12 años. Sin diagnósticos
// ni promesas: solo mostrar lo que la persona ya hizo.

import { todayISO } from "./diet";
import type { LocalEvaluation, LocalWorkoutLog } from "./offline";
import {
  buildWeeklyWorkoutBars,
  buildWeightSeries,
  hasProgressData,
  weightSummary,
  type WeekBar,
  type WeightPoint,
} from "./progressChart";

// El mensaje cuando aún no hay nada que graficar (lo pide la tarea
// con estas palabras).
export const NO_PROGRESS_DATA_TEXT =
  "Aún no hay datos: registra tu peso o termina tu rutina y aquí verás tu avance.";

const W = 560;

function niceKg(n: number): string {
  return `${Math.round(n * 10) / 10} kg`;
}

// Línea del peso en el tiempo: eje de abajo con las fechas en
// español, eje de la izquierda con el peso en kg, y un punto por
// cada pesaje. Con un solo pesaje se ve un solo punto (no una
// línea vacía).
function WeightLineChart({ series }: { series: WeightPoint[] }) {
  const H = 230;
  const padL = 48;
  const padR = 14;
  const padT = 22;
  const padB = 30;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;

  const weights = series.map((p) => p.weightKg);
  let min = Math.min(...weights);
  let max = Math.max(...weights);
  if (min === max) {
    min -= 1;
    max += 1;
  } else {
    const pad = Math.max(1, (max - min) * 0.2);
    min -= pad;
    max += pad;
  }
  const x = (i: number) =>
    series.length === 1 ? padL + innerW / 2 : padL + (i / (series.length - 1)) * innerW;
  const y = (kg: number) => padT + ((max - kg) / (max - min)) * innerH;

  // Fechas debajo del eje: se muestran unas pocas para que no se
  // amontonen (como mucho 6).
  const step = Math.max(1, Math.ceil(series.length / 6));
  const ticks = [min, (min + max) / 2, max];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full"
      role="img"
      aria-label={`Línea de tu peso en el tiempo: de ${niceKg(series[0].weightKg)} a ${niceKg(series[series.length - 1].weightKg)}.`}
    >
      {ticks.map((t) => (
        <g key={t}>
          <line
            x1={padL}
            x2={W - padR}
            y1={y(t)}
            y2={y(t)}
            stroke="var(--border)"
            strokeDasharray="3 3"
          />
          <text x={padL - 6} y={y(t) + 4} textAnchor="end" fontSize="12" fill="var(--dim)">
            {niceKg(t)}
          </text>
        </g>
      ))}
      {series.length > 1 && (
        <polyline
          points={series.map((p, i) => `${x(i)},${y(p.weightKg)}`).join(" ")}
          fill="none"
          stroke="var(--accent-ink)"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      )}
      {series.map((p, i) => (
        <g key={p.date}>
          <circle cx={x(i)} cy={y(p.weightKg)} r="4.5" fill="var(--accent-ink)" />
          <text
            x={x(i)}
            y={y(p.weightKg) - 10}
            textAnchor="middle"
            fontSize="12"
            fontWeight="600"
            fill="var(--text)"
          >
            {niceKg(p.weightKg)}
          </text>
          {i % step === 0 && (
            <text x={x(i)} y={H - 8} textAnchor="middle" fontSize="12" fill="var(--dim)">
              {p.label}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

// Barras de rutinas terminadas por semana: una barra por semana
// (las últimas 8), con el número arriba y la fecha del lunes
// debajo. Las semanas sin rutinas se ven con la barra en cero, así
// se nota el hueco.
function WeeklyBarsChart({ bars }: { bars: WeekBar[] }) {
  const H = 200;
  const padL = 12;
  const padR = 12;
  const padT = 22;
  const padB = 28;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const maxCount = Math.max(1, ...bars.map((b) => b.count));
  const slot = innerW / bars.length;
  const barW = Math.min(44, slot * 0.6);
  const y = (count: number) => padT + ((maxCount - count) / maxCount) * innerH;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full"
      role="img"
      aria-label={`Rutinas terminadas por semana en las últimas 8 semanas: ${bars.map((b) => `${b.count} la semana del ${b.label}`).join(", ")}.`}
    >
      <line
        x1={padL}
        x2={W - padR}
        y1={padT + innerH}
        y2={padT + innerH}
        stroke="var(--border)"
      />
      {bars.map((b, i) => {
        const cx = padL + slot * i + slot / 2;
        const top = y(b.count);
        return (
          <g key={b.weekStart}>
            {b.count > 0 && (
              <rect
                x={cx - barW / 2}
                y={top}
                width={barW}
                height={padT + innerH - top}
                rx="4"
                fill="var(--accent)"
              />
            )}
            <text
              x={cx}
              y={b.count > 0 ? top - 6 : padT + innerH - 6}
              textAnchor="middle"
              fontSize="13"
              fontWeight="600"
              fill="var(--text)"
            >
              {b.count}
            </text>
            <text x={cx} y={H - 8} textAnchor="middle" fontSize="12" fill="var(--dim)">
              {b.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function ProgressChart({
  evaluations,
  logs,
}: {
  evaluations: LocalEvaluation[];
  logs: LocalWorkoutLog[];
}) {
  const series = buildWeightSeries(evaluations);
  const bars = buildWeeklyWorkoutBars(logs, todayISO());
  const summary = weightSummary(series);
  const totalWorkouts = bars.reduce((n, b) => n + b.count, 0);

  if (!hasProgressData(series, bars)) {
    return <p className="mt-3 max-w-prose text-[var(--dim)]">{NO_PROGRESS_DATA_TEXT}</p>;
  }

  return (
    <div className="mt-4 space-y-6">
      {series.length > 0 ? (
        <div>
          <h4 className="text-lg font-semibold">Tu peso en el tiempo</h4>
          <div className="mt-2 rounded-lg bg-[var(--surface)] p-3">
            <WeightLineChart series={series} />
          </div>
          {summary && (
            <p className="mt-2 max-w-prose text-[var(--dim)]">
              Empezaste en {niceKg(summary.firstKg)} y ahora pesas{" "}
              {niceKg(summary.lastKg)}:{" "}
              {summary.deltaKg > 0
                ? `subiste ${niceKg(summary.deltaKg)}.`
                : summary.deltaKg < 0
                  ? `bajaste ${niceKg(-summary.deltaKg)}.`
                  : "tu peso sigue igual."}
            </p>
          )}
        </div>
      ) : (
        <p className="max-w-prose text-[var(--dim)]">
          Aún no registras tu peso: actualiza tu evaluación y aquí verás cómo
          cambia con los días.
        </p>
      )}

      {totalWorkouts > 0 ? (
        <div>
          <h4 className="text-lg font-semibold">
            Tus rutinas por semana
            <span className="ml-2 text-sm font-normal text-[var(--dim)]">
              ({totalWorkouts} en las últimas 8 semanas)
            </span>
          </h4>
          <div className="mt-2 rounded-lg bg-[var(--surface)] p-3">
            <WeeklyBarsChart bars={bars} />
          </div>
          <p className="mt-2 max-w-prose text-[var(--dim)]">
            Cada barra es una semana, del lunes al domingo. El número arriba
            de la barra dice cuántas rutinas terminaste esa semana.
          </p>
        </div>
      ) : (
        <p className="max-w-prose text-[var(--dim)]">
          Aún no terminas rutinas: marca tu rutina del día cuando la
          termines y aquí verás cuántas haces por semana.
        </p>
      )}
    </div>
  );
}
