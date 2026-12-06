// Sección "Calentamiento — 5 min": se ve ANTES de los ejercicios en
// MI RUTINA (cada día), en EN CASA, en la BIBLIOTECA (Ejercicios, la
// parte general) y en MUJERES. Cada estiramiento trae su técnica
// escrita paso a paso y su temporizador (el mismo ExerciseTimer de los
// ejercicios: cada lado es una "serie" y no hay descanso entre lados,
// así el reloj marca justo el tiempo del estiramiento).
//
// Aviso claro y honesto, sin promesas médicas: el calentamiento
// prepara los músculos para la rutina. No promete evitar lesiones ni
// curar nada. Sin video: ningún estiramiento lleva video porque no se
// encontró uno corto y exacto (persona real haciendo ESE estiramiento);
// mejor sin video que con uno que no es.
import { useState } from "react";
import { ExerciseTimer } from "./ExerciseTimer";
import {
  buildWarmup,
  warmupItemLabel,
  type MuscleGroup,
  type WarmupItem,
} from "./warmup";
import type { TimerSpec } from "./catalog";

function warmupTimerSpec(item: WarmupItem): TimerSpec {
  const perSide =
    item.stretch.sides === 2 ? item.seconds / 2 : item.seconds;
  return { sets: item.stretch.sides, workSeconds: perSide, restSeconds: 0 };
}

export function WarmupView({ groups }: { groups: MuscleGroup[] }) {
  const [skipped, setSkipped] = useState(false);
  const plan = buildWarmup(groups);
  if (skipped) {
    return (
      <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
        <p className="text-sm text-[var(--dim)]">
          Calentamiento de 5 min saltado.
        </p>
        <button
          type="button"
          onClick={() => setSkipped(false)}
          className="mt-1 text-sm font-semibold text-[var(--accent-ink)] underline underline-offset-2"
        >
          Ver calentamiento
        </button>
      </div>
    );
  }
  return (
    <section
      aria-label="Calentamiento de 5 minutos"
      className="rounded-lg border border-[var(--accent-ink)] bg-[var(--surface)] p-4"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-2xl font-bold tracking-wide uppercase">
          Calentamiento · 5 min
        </h3>
        <button
          type="button"
          onClick={() => setSkipped(true)}
          className="font-display rounded-lg bg-[var(--surface-alt)] px-3 py-1.5 text-sm font-bold tracking-wide uppercase"
        >
          Saltar calentamiento
        </button>
      </div>
      <p className="mt-1 text-sm text-[var(--dim)]">
        El calentamiento prepara tus músculos para la rutina. Hazlo
        despacio, sin dolor: si algo duele, para y sigue con el siguiente
        estiramiento.
      </p>
      <ol className="mt-3 space-y-4">
        {plan.items.map((item, i) => (
          <li
            key={item.stretch.id}
            className="border-t border-[var(--border)] pt-3 first:border-t-0 first:pt-0"
          >
            <p className="font-semibold">
              {i + 1}. {item.stretch.name}{" "}
              <span className="text-sm font-normal text-[var(--dim)]">
                · {warmupItemLabel(item)}
              </span>
            </p>
            <p className="text-sm text-[var(--dim)]">
              <span className="font-semibold text-[var(--text)]">Sirve para:</span>{" "}
              {item.stretch.serves}
            </p>
            <ol className="mt-1 list-decimal space-y-1 pl-5 text-sm">
              {item.stretch.steps.map((step, j) => (
                <li key={j}>{step}</li>
              ))}
            </ol>
            <div className="mt-2">
              <ExerciseTimer spec={warmupTimerSpec(item)} />
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-sm font-semibold">
        Total: 5 minutos ({plan.totalSeconds} segundos)
      </p>
    </section>
  );
}
