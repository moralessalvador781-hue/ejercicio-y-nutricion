// "Tu nutriólogo" — chat sencillo dentro de la app.
// Responde preguntas de comida usando los datos reales de la
// persona: su dieta (buildDiet con su perfil), su objetivo, sus
// alergias, sus condiciones, lo que no come y su presupuesto.
// Si el servidor no tiene la clave de Groq, la sección lo dice en
// español sencillo y el chat queda desactivado, sin errores técnicos.
import { useEffect, useRef, useState, type FormEvent } from "react";
import { api } from "./api";
import { buildDiet } from "./diet";
import {
  nutriologoGreeting,
  nutriologoVoiceEnabled,
  nutriologoVoiceSupported,
  setNutriologoVoiceEnabled,
  speakNutriologoGreeting,
  speakNutriologoText,
  stopNutriologoVoice,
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
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [question, setQuestion] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [voiceOn, setVoiceOn] = useState(nutriologoVoiceEnabled());
  // Qué respuesta se está escuchando (-1 = la presentación). null = ninguna.
  const [speakingIdx, setSpeakingIdx] = useState<number | null>(null);
  const greetedRef = useRef(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  // Su instructor: Valeria (voz de mujer) para mujeres, Marco (voz de
  // hombre) para la general. La voz que se escucha es la natural de
  // Gemini del servidor, no la del teléfono.
  const guia: InstructorGuia =
    profile?.sex === "femenino" ? "valeria" : "marco";

  // Al abrir la pestaña el nutriólogo se presenta con voz natural de
  // Gemini: quién es y qué puede hacer. Solo una vez por apertura;
  // abrir la pestaña ya es el toque que el navegador exige para el
  // audio.
  useEffect(() => {
    if (configured !== true || greetedRef.current) return;
    greetedRef.current = true;
    if (!voiceOn || !nutriologoVoiceSupported()) return;
    void speakNutriologoGreeting(
      guia,
      () => setSpeakingIdx((cur) => (cur === -1 ? null : cur)),
      token,
    ).then((ok) => {
      if (ok) setSpeakingIdx(-1);
    });
    // La guía no cambia mientras la pestaña está abierta.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [configured]);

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
    void speakNutriologoText(
      text,
      guia,
      () => setSpeakingIdx((cur) => (cur === idx ? null : cur)),
      token,
    ).then((ok) => {
      if (ok) setSpeakingIdx(idx);
    });
  }

  function listenGreeting() {
    if (speakingIdx === -1) {
      stopNutriologoVoice();
      setSpeakingIdx(null);
      return;
    }
    if (!voiceOn) return;
    void speakNutriologoGreeting(
      guia,
      () => setSpeakingIdx((cur) => (cur === -1 ? null : cur)),
      token,
    ).then((ok) => {
      if (ok) setSpeakingIdx(-1);
    });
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
          Tu nutriólogo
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
      // el audio.
      if (voiceOn) {
        void speakNutriologoText(
          answer,
          guia,
          () => setSpeakingIdx((cur) => (cur === assistantIdx ? null : cur)),
          token,
        ).then((ok) => {
          if (ok) setSpeakingIdx(assistantIdx);
        });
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
        Tu nutriólogo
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
          <strong>Tu nutriólogo se activa pronto.</strong> Falta conectar la clave de Groq en el servidor. Mientras tanto, tu dieta, tus recetas y tu foto de comida siguen igual.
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

          <div
            aria-live="polite"
            className="space-y-3 rounded-xl bg-[var(--surface)] p-4"
          >
            {messages.length === 0 && (
              <>
                <p className="text-[var(--dim)]">
                  {nutriologoGreeting()} Por ejemplo: “¿qué colación me toca
                  hoy?” o “¿qué como antes de entrenar?”.
                </p>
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
              </>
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
