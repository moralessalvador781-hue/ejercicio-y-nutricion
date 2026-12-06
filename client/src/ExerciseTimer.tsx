// El temporizador de los ejercicios (antes vivía en App.tsx): cuenta
// el trabajo de la serie y el descanso entre series según lo
// recomendado para ese ejercicio (su prescripción), serie por serie,
// sin salir de la app. El calentamiento lo reutiliza tal cual: cada
// lado de un estiramiento es una "serie" y el descanso entre lados es
// 0, así el reloj marca justo el tiempo del estiramiento.
import { useEffect, useState } from "react";
import type { TimerSpec } from "./catalog";

function beep(): void {
  try {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (Ctor) {
      const ctx = new Ctor();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = 880;
      gain.gain.value = 0.12;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    }
  } catch {
    // Sin sonido: la vibración y la pantalla avisan igual.
  }
  try {
    navigator.vibrate?.(200);
  } catch {
    // Sin vibración en este dispositivo.
  }
}

function fmtClock(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const sec = totalSeconds % 60;
  return `${m}:${String(sec).padStart(2, "0")}`;
}

// El reloj temporizador de cada ejercicio: cuenta el trabajo de la
// serie y el descanso entre series según lo recomendado para ese
// ejercicio (su prescripción), serie por serie, sin salir de la app.
export function ExerciseTimer({ spec }: { spec: TimerSpec }) {
  const [phase, setPhase] = useState<"listo" | "trabajo" | "descanso" | "hecho">("listo");
  const [set, setSet] = useState(1);
  const [secondsLeft, setSecondsLeft] = useState(spec.workSeconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    setPhase("listo");
    setSet(1);
    setSecondsLeft(spec.workSeconds);
    setRunning(false);
  }, [spec.sets, spec.workSeconds, spec.restSeconds]);

  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => setSecondsLeft((v) => v - 1), 1000);
    return () => window.clearInterval(t);
  }, [running]);

  useEffect(() => {
    if (secondsLeft > 0 || phase === "listo" || phase === "hecho") return;
    beep();
    if (phase === "trabajo") {
      if (set >= spec.sets) {
        setPhase("hecho");
        setRunning(false);
      } else {
        setPhase("descanso");
        setSecondsLeft(spec.restSeconds);
      }
    } else if (phase === "descanso") {
      setSet((v) => v + 1);
      setPhase("trabajo");
      setSecondsLeft(spec.workSeconds);
    }
  }, [secondsLeft, phase, set, spec]);

  const startPause = () => {
    if (phase === "listo" || phase === "hecho") {
      setSet(1);
      setPhase("trabajo");
      setSecondsLeft(spec.workSeconds);
      setRunning(true);
    } else {
      setRunning((v) => !v);
    }
  };
  const reset = () => {
    setPhase("listo");
    setSet(1);
    setSecondsLeft(spec.workSeconds);
    setRunning(false);
  };

  return (
    <div className="rounded-lg bg-[var(--surface-alt)] px-4 py-3">
      <div className="flex flex-wrap items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">
            Temporizador ·{" "}
            {phase === "listo" &&
              `${spec.sets} series · ${fmtClock(spec.workSeconds)} de trabajo · ${fmtClock(spec.restSeconds)} de descanso`}
            {phase === "trabajo" && `Serie ${set} de ${spec.sets} · ¡A entrenar!`}
            {phase === "descanso" &&
              `Descanso · sigue la serie ${set + 1} de ${spec.sets}`}
            {phase === "hecho" && "¡Listo! Completaste todas las series"}
          </p>
          <p
            className="font-display text-5xl leading-none font-bold"
            role="timer"
            aria-label={`Quedan ${fmtClock(Math.max(0, secondsLeft))}`}
          >
            {fmtClock(Math.max(0, secondsLeft))}
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={startPause}
            className="font-display rounded-lg bg-[var(--accent)] px-4 py-2 text-lg font-bold tracking-wide text-[#16181d] uppercase"
          >
            {phase === "listo"
              ? "Iniciar"
              : phase === "hecho"
                ? "Otra vez"
                : running
                  ? "Pausar"
                  : "Seguir"}
          </button>
          <button
            type="button"
            onClick={reset}
            className="font-display rounded-lg bg-[var(--surface)] px-4 py-2 text-lg font-bold tracking-wide uppercase"
          >
            Reiniciar
          </button>
        </div>
      </div>
    </div>
  );
}
