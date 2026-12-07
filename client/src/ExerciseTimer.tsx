// El temporizador de los ejercicios (antes vivía en App.tsx): cuenta
// el trabajo de la serie y el descanso entre series según lo
// recomendado para ese ejercicio (su prescripción), serie por serie,
// sin salir de la app. El calentamiento lo reutiliza tal cual: cada
// lado de un estiramiento es una "serie" y el descanso entre lados es
// 0, así el reloj marca justo el tiempo del estiramiento.
//
// Descanso de máximo 3 minutos entre series: al terminar una serie
// arranca solo el descanso; al terminar el descanso, el guía avisa
// con su voz "Terminó el descanso, siguiente ejercicio", lee la
// técnica del ejercicio para hacerla perfecta, y luego suena una
// cuenta regresiva de 5 segundos (número grande en pantalla y un
// pitido por segundo). Al llegar a cero suena una campana tipo box,
// el guía dice "¿Listo? Comenzamos." y empieza sola la siguiente
// serie (además del pitido y la vibración de cada cambio).
import { useEffect, useRef, useState } from "react";
import type { TimerSpec } from "./catalog";
import {
  NORMAL_COMENZAMOS_TEXT,
  NORMAL_DESCANSO_TEXT,
  exigenteComenzamos,
  exigenteDescanso,
  exigenteTecnica,
  isGuiaExigente,
  normalComenzamosClipKey,
  normalDescansoClipKey,
} from "./guiaExigente";
import { guiaFraseClip } from "./guiaFrasesClips";
import {
  speakGuiaPart,
  speakGuiaParts,
  stopGuiaSpeech,
  type GuiaPart,
} from "./guiaClipPlayer";

// Descanso máximo entre series: 3 minutos.
const MAX_REST_SECONDS = 180;
// Cuenta regresiva antes de la siguiente serie: 5 segundos.
const COUNTDOWN_SECONDS = 5;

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

// Pitido corto de cada segundo de la cuenta regresiva.
function tick(): void {
  try {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) return;
    const ctx = new Ctor();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = 1200;
    gain.gain.value = 0.1;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.08);
  } catch {
    // Sin sonido: el número grande en pantalla marca el conteo.
  }
}

// Campana tipo box: tres campanadas al empezar la siguiente serie.
function ringBell(): void {
  try {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) return;
    const ctx = new Ctor();
    [0, 0.4, 0.8].forEach((delay, i) => {
      const t0 = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = i === 2 ? 2093 : 1568;
      gain.gain.setValueAtTime(0.25, t0);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.55);
    });
  } catch {
    // Sin sonido: la vibración avisa igual.
  }
  try {
    navigator.vibrate?.([100, 50, 100, 50, 200]);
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
// onComplete avisa cuando termina todo (para que el calentamiento
// cambie solo al siguiente estiramiento); autoStart arranca el reloj
// solo al aparecer (para que el calentamiento siga sin tocar nada).
// guia y token son para que el guía avise con su voz cuando se acaba
// el descanso y cuando empieza la siguiente serie; sin sesión no hay
// voz, solo los pitidos, la campana y la vibración. techniqueText es
// la técnica del ejercicio que el guía lee antes de la cuenta
// regresiva, para hacer la siguiente serie perfecta; techniqueClip
// es su clip grabado (si existe, suena sin internet).
export function ExerciseTimer({
  spec,
  onComplete,
  autoStart,
  guia = "marco",
  token,
  techniqueText,
  techniqueClip,
}: {
  spec: TimerSpec;
  onComplete?: () => void;
  autoStart?: boolean;
  guia?: "marco" | "valeria";
  token?: string;
  techniqueText?: string;
  techniqueClip?: string | null;
}) {
  // El descanso nunca pasa de 3 minutos, aunque la prescripción diga
  // más: lo que recomienda el ejercicio, con tope de 3 min.
  const restSeconds = Math.min(spec.restSeconds, MAX_REST_SECONDS);
  const [phase, setPhase] = useState<
    "listo" | "trabajo" | "descanso" | "cuenta" | "hecho"
  >("listo");
  const [set, setSet] = useState(1);
  const [secondsLeft, setSecondsLeft] = useState(spec.workSeconds);
  const [running, setRunning] = useState(false);
  const [countdownLeft, setCountdownLeft] = useState(COUNTDOWN_SECONDS);
  const [countdownReady, setCountdownReady] = useState(false);
  const completedRef = useRef(false);
  const speechRequest = useRef(0);

  useEffect(() => {
    setPhase(autoStart ? "trabajo" : "listo");
    setSet(1);
    setSecondsLeft(spec.workSeconds);
    setRunning(autoStart === true);
    setCountdownLeft(COUNTDOWN_SECONDS);
    setCountdownReady(false);
    completedRef.current = false;
    speechRequest.current++;
  }, [spec.sets, spec.workSeconds, restSeconds, autoStart]);

  // Reloj de trabajo y descanso (en la cuenta regresiva no corre).
  useEffect(() => {
    if (!running || phase === "cuenta") return;
    const t = window.setInterval(() => setSecondsLeft((v) => v - 1), 1000);
    return () => window.clearInterval(t);
  }, [running, phase]);

  // Cuenta regresiva de 5 segundos: un pitido por segundo.
  useEffect(() => {
    if (phase !== "cuenta" || !running || !countdownReady) return;
    const t = window.setInterval(() => {
      tick();
      setCountdownLeft((v) => v - 1);
    }, 1000);
    return () => window.clearInterval(t);
  }, [phase, running, countdownReady]);

  // Al terminar todo: avisar una sola vez a quien lo pidió.
  useEffect(() => {
    if (phase === "hecho" && !completedRef.current) {
      completedRef.current = true;
      onComplete?.();
    }
  }, [phase, onComplete]);

  useEffect(() => {
    if (secondsLeft > 0 || phase === "listo" || phase === "hecho") return;
    beep();
    if (phase === "trabajo") {
      if (set >= spec.sets) {
        setPhase("hecho");
        setRunning(false);
      } else {
        setPhase("descanso");
        setSecondsLeft(restSeconds);
      }
    } else if (phase === "descanso") {
      if (restSeconds === 0) {
        // Sin descanso (como en el calentamiento): sigue directo la
        // siguiente serie, sin voz ni cuenta regresiva; ahí manda el
        // cambio de estiramiento.
        setSet((v) => v + 1);
        setPhase("trabajo");
        setSecondsLeft(spec.workSeconds);
        return;
      }
      // Se acabó el descanso: el guía avisa y lee la técnica del
      // ejercicio; cuando termina de hablar, empieza la cuenta
      // regresiva de 5 segundos. En modo exigente, el aviso es
      // grosero y burlón, para motivar, y los insultos suben de
      // nivel. Cada parte suena de su clip grabado si existe (sin
      // internet) o se lee en línea si no.
      setCountdownLeft(COUNTDOWN_SECONDS);
      setCountdownReady(false);
      setPhase("cuenta");
      const exigente = isGuiaExigente();
      const parts: GuiaPart[] = [];
      if (exigente) {
        const frase = exigenteDescanso(guia);
        parts.push({ text: frase.text, clip: guiaFraseClip(frase.clipKey) });
        if (techniqueText) {
          const tecnica = exigenteTecnica(guia);
          parts.push({
            text: tecnica.text,
            clip: guiaFraseClip(tecnica.clipKey),
          });
          parts.push({ text: techniqueText, clip: techniqueClip ?? null });
        }
      } else {
        parts.push({
          text: NORMAL_DESCANSO_TEXT,
          clip: guiaFraseClip(normalDescansoClipKey(guia)),
        });
        if (techniqueText) {
          parts.push({ text: techniqueText, clip: techniqueClip ?? null });
        }
      }
      {
        const myRequest = ++speechRequest.current;
        const isCurrent = () => speechRequest.current === myRequest;
        void speakGuiaParts(parts, guia, token, isCurrent).then(() => {
          if (isCurrent()) setCountdownReady(true);
        });
      }
    }
  }, [secondsLeft, phase, set, spec, restSeconds, guia, token, techniqueText, techniqueClip]);

  // Al llegar a cero la cuenta regresiva: campana tipo box, el guía
  // dice "¿Listo? Comenzamos." (grosero y burlón en modo exigente,
  // con los insultos subiendo de nivel) y empieza sola la siguiente
  // serie. La frase suena de su clip grabado si existe (sin
  // internet) o se lee en línea si no.
  useEffect(() => {
    if (phase !== "cuenta" || countdownLeft > 0) return;
    ringBell();
    const part: GuiaPart = isGuiaExigente()
      ? (() => {
          const frase = exigenteComenzamos(guia);
          return { text: frase.text, clip: guiaFraseClip(frase.clipKey) };
        })()
      : {
          text: NORMAL_COMENZAMOS_TEXT,
          clip: guiaFraseClip(normalComenzamosClipKey(guia)),
        };
    void speakGuiaPart(part, guia, token, () => true);
    setSet((v) => v + 1);
    setPhase("trabajo");
    setSecondsLeft(spec.workSeconds);
    setRunning(true);
  }, [phase, countdownLeft, guia, token]);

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
    speechRequest.current++;
    stopGuiaSpeech();
    setPhase("listo");
    setSet(1);
    setSecondsLeft(spec.workSeconds);
    setRunning(false);
    setCountdownLeft(COUNTDOWN_SECONDS);
    setCountdownReady(false);
  };

  return (
    <div className="rounded-lg bg-[var(--surface-alt)] px-4 py-3">
      <div className="flex flex-wrap items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">
            Temporizador ·{" "}
            {phase === "listo" &&
              `${spec.sets} series · ${fmtClock(spec.workSeconds)} de trabajo · ${fmtClock(restSeconds)} de descanso`}
            {phase === "trabajo" && `Serie ${set} de ${spec.sets} · ¡A entrenar!`}
            {phase === "descanso" &&
              `Descanso · sigue la serie ${set + 1} de ${spec.sets}`}
            {phase === "cuenta" &&
              `Cuenta regresiva · sigue la serie ${set + 1} de ${spec.sets}`}
            {phase === "hecho" && "¡Listo! Completaste todas las series"}
          </p>
          <p
            className="font-display text-5xl leading-none font-bold"
            role="timer"
            aria-label={
              phase === "cuenta"
                ? `Cuenta regresiva: ${countdownLeft}`
                : `Quedan ${fmtClock(Math.max(0, secondsLeft))}`
            }
          >
            {phase === "cuenta"
              ? countdownLeft
              : fmtClock(Math.max(0, secondsLeft))}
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
