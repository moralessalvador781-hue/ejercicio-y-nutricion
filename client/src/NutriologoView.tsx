// "Pregunta al nutriólogo" — chat sencillo dentro de la app.
// Responde preguntas de comida usando los datos reales de la
// persona: su dieta (buildDiet con su perfil), su objetivo, sus
// alergias, sus condiciones, lo que no come y su presupuesto.
// Si el servidor no tiene la clave de Groq, la sección lo dice en
// español sencillo y el chat queda desactivado, sin errores técnicos.
import { useEffect, useRef, useState, type FormEvent } from "react";
import { api } from "./api";
import { buildDiet } from "./diet";
import { uiText, useUi } from "./i18n";
import {
  nutriologoAvatar,
  nutriologoGreeting,
  nutriologoGreetingClip,
  nutriologoVoiceEnabled,
  nutriologoVoiceSupported,
  setNutriologoVoiceEnabled,
  speakNutriologoGreeting,
  speakNutriologoGreetingClip,
  speakNutriologoText,
  stopNutriologoVoice,
  unlockGeminiAudio,
  type GeminiVoiceFailure,
  type InstructorGuia,
} from "./nutriologoVoice";
import type { LocalProfile, Metrics } from "./offline";

const GOAL_LABELS: Record<LocalProfile["goal"], string> = {
  bajar_grasa: "Bajar de peso",
  subir_peso: "Subir de peso",
  ganar_musculo: "Ganar músculo",
  mantenerse: "Mantenerme en forma",
  diabetes: "Controlar mi diabetes",
  gastrointestinal: "Cuidar mi digestión",
};

type ChatMessage = { role: "user" | "assistant"; text: string };

const SUGGESTIONS = [
  "¿Qué colación me toca hoy?",
  "¿Puedo comer tortillas?",
  "¿Qué como antes de entrenar?",
  "¿Con qué sustituyo el pollo?",
];

function buildContext(profile: LocalProfile, metrics: Metrics) {
  const diet = buildDiet(profile, metrics);
  return {
    goalLabel: GOAL_LABELS[profile.goal],
    calories: diet.calories,
    proteinG: diet.proteinG,
    carbsG: diet.carbsG,
    fatG: diet.fatG,
    waterLiters: diet.waterLiters,
    meals: diet.meals.map((m) => ({
      name: m.name,
      calories: m.calories,
      proteinG: m.proteinG,
      options: m.options,
    })),
    foodGroups: diet.foodGroups.map((g) => ({
      name: g.name,
      options: g.options,
    })),
    allergies: profile.allergies ?? "",
    conditions: profile.conditions ?? "",
    dislikes: profile.dislikes ?? "",
    budget: profile.budget ?? "normal",
    mealsPerDay: profile.mealsPerDay ?? diet.meals.length,
    sex: profile.sex,
    age: profile.age,
    weightKg: profile.weightKg,
  };
}

function voiceErrorText(reason: GeminiVoiceFailure): string {
  if (reason === "sin-sesion")
    return "La voz no sonó: tu sesión ya no es válida. Vuelve a entrar.";
  if (reason === "sin-red")
    return "La voz no sonó: revisa tu internet y toca Escuchar para intentarlo de nuevo.";
  if (reason === "cuota")
    return "La voz no sonó: se acabó la voz gratis de hoy. Vuelve mañana.";
  if (reason === "reproduccion")
    return "La voz no sonó: el teléfono bloqueó el audio. Toca Escuchar para intentarlo de nuevo.";
  return "La voz no sonó: el servidor no devolvió audio. Toca Escuchar para intentarlo de nuevo.";
}

export function NutriologoView({
  token,
  profile,
  metrics,
  goEval,
}: {
  token: string;
  profile: LocalProfile | null;
  metrics: Metrics | null;
  goEval: () => void;
}) {
  const { lang } = useUi();
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [question, setQuestion] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [voiceOn, setVoiceOn] = useState(nutriologoVoiceEnabled());
  // Qué respuesta se está escuchando (-1 = la presentación). null = ninguna.
  const [speakingIdx, setSpeakingIdx] = useState<number | null>(null);
  // Por qué no sonó la voz, en palabras sencillas: antes fallaba en
  // silencio y nadie sabía si era la sesión, el internet, el
  // servidor o el teléfono bloqueando el audio.
  const [voiceError, setVoiceError] = useState("");
  const greetedRef = useRef(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  // Su instructor: Valeria (voz de mujer) para mujeres, Marco (voz de
  // hombre) para la general. La voz que se escucha es la natural de
  // Gemini del servidor, no la del teléfono.
  const guia: InstructorGuia =
    profile?.sex === "femenino" ? "valeria" : "marco";

  // La presentación: con el clip pregrabado si ya existe (suena
  // también sin internet y sin sesión), o con Gemini en línea si
  // no. Mismo aviso de "hablando" y mismo error en ambos casos.
  function greet() {
    const onEnd = () =>
      setSpeakingIdx((cur) => (cur === -1 ? null : cur));
    const opts = {
      onStart: () => {
        setVoiceError("");
        setSpeakingIdx(-1);
      },
      onError: (reason: GeminiVoiceFailure) => {
        setSpeakingIdx(null);
        setVoiceError(voiceErrorText(reason));
      },
    };
    if (nutriologoGreetingClip(guia)) {
      return speakNutriologoGreetingClip(guia, onEnd, opts);
    }
    return speakNutriologoGreeting(guia, onEnd, token, opts);
  }

  // Al abrir la pestaña el nutriólogo se presenta con voz natural de
  // Gemini: quién es y qué puede hacer. Solo una vez por apertura.
  // La presentación se pide al servidor y tarda segundos: si el
  // navegador bloquea el audio (el toque ya caducó), no falla en
  // silencio — queda el aviso y el botón "Escuchar presentación".
  // El estado "hablando" se marca cuando el audio EMPEZÓ a sonar
  // (onStart), no al terminar: antes se marcaba al final y el botón
  // decía "Parar" cuando ya no sonaba nada.
  useEffect(() => {
    if (configured !== true || greetedRef.current) return;
    greetedRef.current = true;
    if (!voiceOn || !nutriologoVoiceSupported()) return;
    void greet();
    // La guía no cambia mientras la pestaña está abierta.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [configured]);

  // Desbloqueo de audio: al tocar la pestaña, el navegador permite
  // los audios que vienen después (ver geminiVoice.ts). Sin este
  // toque, la presentación que se pide al servidor tarda segundos y
  // el teléfono la bloquea porque el gesto ya caducó.
  useEffect(() => {
    const unlock = () => unlockGeminiAudio();
    window.addEventListener("pointerdown", unlock);
    return () => window.removeEventListener("pointerdown", unlock);
  }, []);

  // Al salir de la pestaña la voz se corta.
  useEffect(() => {
    return () => stopNutriologoVoice();
  }, []);

  function toggleVoice() {
    const next = !voiceOn;
    setVoiceOn(next);
    setNutriologoVoiceEnabled(next);
    if (!next) {
      stopNutriologoVoice();
      setSpeakingIdx(null);
    }
  }

  function listenMessage(idx: number, text: string) {
    if (speakingIdx === idx) {
      stopNutriologoVoice();
      setSpeakingIdx(null);
      return;
    }
    if (!voiceOn) return;
    unlockGeminiAudio();
    void speakNutriologoText(
      text,
      guia,
      () => setSpeakingIdx((cur) => (cur === idx ? null : cur)),
      token,
      {
        onStart: () => {
          setVoiceError("");
          setSpeakingIdx(idx);
        },
        onError: (reason) => {
          setSpeakingIdx(null);
          setVoiceError(voiceErrorText(reason));
        },
      },
    );
  }

  function listenGreeting() {
    if (speakingIdx === -1) {
      stopNutriologoVoice();
      setSpeakingIdx(null);
      return;
    }
    if (!voiceOn) return;
    unlockGeminiAudio();
    void greet();
  }

  useEffect(() => {
    let alive = true;
    api
      .nutritionistStatus({ token })
      .then((res) => {
        if (alive) setConfigured(res.configured);
      })
      .catch(() => {
        if (alive) setConfigured(false);
      });
    return () => {
      alive = false;
    };
  }, [token]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!profile || !metrics) {
    return (
      <div className="space-y-4 pt-6">
        <h2 className="font-display text-3xl font-bold tracking-wide uppercase">
          {uiText(lang, "preguntaNutriologo")}
        </h2>
        <p className="max-w-prose text-[var(--dim)]">
          Tu nutriólogo responde con tu dieta y tus datos. Primero haz tu
          evaluación.
        </p>
        <button
          type="button"
          onClick={goEval}
          className="font-display rounded-lg bg-[var(--accent)] px-6 py-3 text-2xl font-bold tracking-wide text-[#16181d] uppercase"
        >
          Hacer mi evaluación
        </button>
      </div>
    );
  }

  const context = buildContext(profile, metrics);

  async function send(q: string) {
    const text = q.trim();
    if (!text || sending || configured !== true) return;
    setError("");
    setQuestion("");
    setSending(true);
    setMessages((prev) => [...prev, { role: "user", text }]);
    try {
      const res = await api.askNutritionist({
        token,
        question: text,
        context,
      });
      if (!res.configured) {
        setConfigured(false);
        return;
      }
      const answer = res.answer ?? "";
      // La pregunta va en messages.length y la respuesta en +1.
      const assistantIdx = messages.length + 1;
      setMessages((prev) => [...prev, { role: "assistant", text: answer }]);
      // La respuesta también se escucha con la voz natural de Gemini:
      // el toque en "Preguntar" ya es el permiso del navegador para
      // el audio (y el desbloqueo lo asegura). Si no suena, queda el
      // aviso con el motivo y el botón Escuchar de la respuesta.
      if (voiceOn) {
        unlockGeminiAudio();
        void speakNutriologoText(
          answer,
          guia,
          () => setSpeakingIdx((cur) => (cur === assistantIdx ? null : cur)),
          token,
          {
            onStart: () => {
              setVoiceError("");
              setSpeakingIdx(assistantIdx);
            },
            onError: (reason) => {
              setSpeakingIdx(null);
              setVoiceError(voiceErrorText(reason));
            },
          },
        );
      }
    } catch {
      setError(
        "Tu nutriólogo no pudo responder ahora. Inténtalo en un momento.",
      );
    } finally {
      setSending(false);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void send(question);
  }

  return (
    <div className="space-y-4 pt-2">
      <h2 className="font-display text-3xl font-bold tracking-wide uppercase">
        {uiText(lang, "preguntaNutriologo")}
      </h2>
      <p className="max-w-prose text-[var(--dim)]">
        Pregúntale de comida: responde con tu dieta, tu objetivo (
        {GOAL_LABELS[profile.goal]}), tus alergias y tus condiciones. Si
        es tema de salud, te dirá que lo veas con tu médico.
      </p>

      {configured === false && (
        <p
          role="status"
          className="max-w-prose rounded-lg bg-[var(--surface)] p-4"
        >
          <strong>Tu nutriólogo se activa pronto.</strong> Falta conectar la clave en el servidor. Mientras tanto, tu dieta, tus recetas y tu foto de comida siguen igual.
        </p>
      )}

      {configured === true && (
        <>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={toggleVoice}
              className="rounded-lg bg-[var(--surface-alt)] px-4 py-2 text-sm font-semibold"
            >
              {voiceOn
                ? "Voz del nutriólogo: prendida"
                : "Voz del nutriólogo: apagada"}
            </button>
          </div>
          {voiceOn && !nutriologoVoiceSupported() ? (
            <p className="text-xs text-[var(--dim)]">
              La voz necesita internet: sin internet, las respuestas se
              leen en texto.
            </p>
          ) : null}

          {/* La tarjeta del nutriólogo: se ve como los guías Marco y
              Valeria (avatar redondo, nombre y saludo), con la
              versión que corresponde a la voz que suena (mujer si la
              guía es Valeria, hombre si es Marco). El avatar pulsa
              con un aro mientras habla. */}
          <section
            aria-label="Tu nutriólogo"
            className="flex items-center gap-3 rounded-xl bg-[var(--surface)] p-4"
          >
            <img
              src={nutriologoAvatar(guia)}
              alt={`Tu nutriólogo, con voz de ${guia === "valeria" ? "mujer" : "hombre"}`}
              className={`h-16 w-16 shrink-0 rounded-full object-cover ${
                speakingIdx !== null
                  ? "animate-pulse ring-2 ring-[var(--accent)]"
                  : ""
              }`}
            />
            <div className="min-w-0 flex-1">
              <p className="font-display text-2xl leading-none font-bold tracking-wide uppercase">
                Tu nutriólogo
              </p>
              <p className="mt-1 text-sm text-[var(--dim)]">
                {speakingIdx !== null
                  ? "Hablando…"
                  : `${nutriologoGreeting()} Por ejemplo: “¿qué colación me toca hoy?” o “¿qué como antes de entrenar?”.`}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={listenGreeting}
                  disabled={!voiceOn || !nutriologoVoiceSupported()}
                  className="rounded-full bg-[var(--surface-alt)] px-3 py-1.5 text-sm font-semibold disabled:opacity-50"
                >
                  {speakingIdx === -1
                    ? "Parar presentación"
                    : "Escuchar presentación"}
                </button>
              </div>
            </div>
          </section>
          {voiceError && (
            <p role="status" className="text-sm font-semibold text-red-600">
              {voiceError}
            </p>
          )}

          <div
            aria-live="polite"
            className="space-y-3 rounded-xl bg-[var(--surface)] p-4"
          >
            {messages.length === 0 && (
              <p className="text-[var(--dim)]">
                Pregúntale de comida: por ejemplo, “¿qué colación me toca
                hoy?” o “¿qué como antes de entrenar?”.
              </p>
            )}
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-prose rounded-lg px-3 py-2 ${
                  m.role === "user"
                    ? "ml-auto bg-[var(--accent)] text-[#16181d]"
                    : "bg-[var(--surface-alt)]"
                }`}
              >
                <p>{m.text}</p>
                {m.role === "assistant" && (
                  <button
                    type="button"
                    onClick={() => listenMessage(i, m.text)}
                    disabled={!voiceOn || !nutriologoVoiceSupported()}
                    className="mt-1 rounded-full bg-[var(--surface)] px-2 py-0.5 text-xs font-semibold disabled:opacity-50"
                  >
                    {speakingIdx === i ? "Parar" : "Escuchar"}
                  </button>
                )}
              </div>
            ))}
            {sending && (
              <p className="text-[var(--dim)]">Tu nutriólogo está pensando…</p>
            )}
            <div ref={endRef} />
          </div>

          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                disabled={sending}
                onClick={() => void send(s)}
                className="rounded-full bg-[var(--surface-alt)] px-3 py-1.5 text-sm font-semibold disabled:opacity-50"
              >
                {s}
              </button>
            ))}
          </div>

          <form onSubmit={onSubmit} className="flex gap-2">
            <label htmlFor="nutriologo-pregunta" className="sr-only">
              Pregunta a tu nutriólogo
            </label>
            <input
              id="nutriologo-pregunta"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              maxLength={500}
              placeholder="¿Puedo comer esto? Escríbelo aquí…"
              className="min-w-0 flex-1 rounded-lg border border-[var(--text)]/20 bg-[var(--surface)] px-3 py-2.5"
            />
            <button
              type="submit"
              disabled={sending || question.trim() === ""}
              className="font-display shrink-0 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-50"
            >
              Preguntar
            </button>
          </form>
          {error && (
            <p role="alert" className="text-sm font-semibold text-red-600">
              {error}
            </p>
          )}
        </>
      )}
    </div>
  );
}
