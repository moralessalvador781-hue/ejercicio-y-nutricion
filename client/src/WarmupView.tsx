// Sección "Calentamiento — 5 min": se ve ANTES de los ejercicios en
// MI RUTINA (cada día), en EN CASA, en la BIBLIOTECA (Ejercicios, la
// parte general) y en MUJERES.
//
// Un SOLO recuadro, un estiramiento a la vez: no se desglosa todo
// junto. Al terminar el temporizador de un estiramiento, cambia solo
// al siguiente, y el guía (Marco o Valeria) lee las indicaciones en
// automático, con su voz. También se puede pasar de uno a otro a mano
// con Anterior / Siguiente, y volver a escuchar con Escuchar.
//
// Aviso claro y honesto, sin promesas médicas: el calentamiento
// prepara los músculos para la rutina. No promete evitar lesiones ni
// curar nada. Sin video: ningún estiramiento lleva video porque no se
// encontró uno corto y exacto (persona real haciendo ESE estiramiento);
// mejor sin video que con uno que no es.
import { useEffect, useRef, useState } from "react";
import { ExerciseTimer } from "./ExerciseTimer";
import {
  buildWarmup,
  warmupItemLabel,
  type MuscleGroup,
  type WarmupItem,
} from "./warmup";
import type { TimerSpec } from "./catalog";
import { guiaFraseClip } from "./guiaFrasesClips";
import {
  speakGuiaParts,
  stopGuiaSpeech,
  type GuiaPart,
} from "./guiaClipPlayer";
import { exigenteCalentamiento, isGuiaExigente } from "./guiaExigente";

function warmupTimerSpec(item: WarmupItem): TimerSpec {
  const perSide =
    item.stretch.sides === 2 ? item.seconds / 2 : item.seconds;
  return { sets: item.stretch.sides, workSeconds: perSide, restSeconds: 0 };
}

// Lo que el guía lee en voz alta para un estiramiento, por partes:
// en modo exigente abre con una frase grosera y burlona para
// motivar (con su clip grabado si existe), y luego el nombre y los
// pasos del estiramiento (con su clip grabado si existe). En modo
// normal, solo el nombre y los pasos. Cada parte suena de su clip
// si existe (sin internet) o se lee en línea si no.
function warmupSpeechParts(item: WarmupItem, guia: "marco" | "valeria"): GuiaPart[] {
  const parts: GuiaPart[] = [];
  if (isGuiaExigente()) {
    const frase = exigenteCalentamiento(guia);
    parts.push({ text: frase.text, clip: guiaFraseClip(frase.clipKey) });
  }
  parts.push({
    text: [item.stretch.name, ...item.stretch.steps].join("\n"),
    clip: guiaFraseClip(
      `calentamiento-item|${guia}|0|${item.stretch.id}`,
    ),
  });
  return parts;
}

export function WarmupView({
  groups,
  token,
  guia = "marco",
}: {
  groups: MuscleGroup[];
  token?: string;
  guia?: "marco" | "valeria";
}) {
  const [skipped, setSkipped] = useState(false);
  const [index, setIndex] = useState(0);
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const speakRequest = useRef(0);
  const plan = buildWarmup(groups);
  const item = plan.items[index] ?? plan.items[0]!;

  const speak = (it: WarmupItem) => {
    const myRequest = ++speakRequest.current;
    stopGuiaSpeech();
    setSpeaking(true);
    const isCurrent = () => speakRequest.current === myRequest;
    void speakGuiaParts(warmupSpeechParts(it, guia), guia, token, isCurrent).then(() => {
      if (isCurrent()) setSpeaking(false);
    });
  };
  const stopSpeaking = () => {
    speakRequest.current++;
    stopGuiaSpeech();
    setSpeaking(false);
  };

  // Al salir del calentamiento, la voz se calla.
  useEffect(() => () => {
    stopGuiaSpeech();
  }, []);

  const goTo = (next: number) => {
    stopSpeaking();
    setIndex(next);
    setDone(false);
    if (started) speak(plan.items[next]!);
  };

  // Al terminar el temporizador: cambiar solo al siguiente
  // estiramiento y que el guía lea sus indicaciones en automático.
  const handleComplete = () => {
    stopSpeaking();
    if (index + 1 < plan.items.length) {
      const next = index + 1;
      setIndex(next);
      speak(plan.items[next]!);
    } else {
      setDone(true);
    }
  };

  const start = () => {
    setStarted(true);
    speak(item);
  };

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
          onClick={() => {
            stopSpeaking();
            setSkipped(true);
          }}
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
      {done ? (
        <div className="mt-3 rounded-xl bg-[var(--surface-alt)] px-4 py-3">
          <p className="font-display text-xl font-bold tracking-wide uppercase">
            ¡Calentamiento listo!
          </p>
          <p className="mt-1 text-sm">
            Ya puedes empezar tu rutina.
          </p>
          <button
            type="button"
            onClick={() => {
              setIndex(0);
              setDone(false);
              setStarted(false);
            }}
            className="font-display mt-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-base font-bold tracking-wide text-[#16181d] uppercase"
          >
            Repetir calentamiento
          </button>
        </div>
      ) : (
        <div className="mt-3 rounded-xl border border-[var(--border)] px-4 py-3">
          <p className="text-sm font-semibold text-[var(--dim)]">
            {index + 1} de {plan.items.length} · {warmupItemLabel(item)}
          </p>
          <p className="mt-1 font-semibold">
            {index + 1}. {item.stretch.name}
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
            {started ? (
              <ExerciseTimer
                spec={warmupTimerSpec(item)}
                onComplete={handleComplete}
                autoStart
              />
            ) : (
              <button
                type="button"
                onClick={start}
                className="font-display w-full rounded-lg bg-[var(--accent)] py-2.5 text-xl font-bold tracking-wide text-[#16181d] uppercase"
              >
                Iniciar calentamiento
              </button>
            )}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => goTo(index - 1)}
              className="font-display rounded-lg bg-[var(--surface-alt)] px-3 py-1.5 text-sm font-bold tracking-wide uppercase disabled:opacity-50"
            >
              ← Anterior
            </button>
            <button
              type="button"
              disabled={index + 1 >= plan.items.length}
              onClick={() => goTo(index + 1)}
              className="font-display rounded-lg bg-[var(--surface-alt)] px-3 py-1.5 text-sm font-bold tracking-wide uppercase disabled:opacity-50"
            >
              Siguiente →
            </button>
            {/* Escuchar: con sesión lee en línea; sin sesión suena
                si el estiramiento ya está grabado en clip. */}
            {(token ||
              guiaFraseClip(
                `calentamiento-item|${guia}|0|${item.stretch.id}`,
              )) && (
              <button
                type="button"
                onClick={() => (speaking ? stopSpeaking() : speak(item))}
                aria-pressed={speaking}
                className="font-display rounded-full bg-[var(--surface-alt)] px-3 py-1.5 text-sm font-bold tracking-wide uppercase"
              >
                {speaking ? "❚❚ Parar voz" : "▶ Escuchar"}
              </button>
            )}
          </div>
        </div>
      )}
      <p className="mt-3 text-sm font-semibold">
        Total: 5 minutos ({plan.totalSeconds} segundos)
      </p>
    </section>
  );
}
