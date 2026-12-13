// Sección de entrenadores (0025, orden de Salvador 2026-12-13,
// como Harbiz): el entrenador arma rutinas en un solo lugar y el
// cliente abre la app y ve su rutina de hoy, siempre la última,
// sin PDFs por chat. Espejo del modelo de nutriólogos: código
// ENT-XXXXXX, aprobación del creador y $119/mes por cliente que el
// entrenador le paga a Salvador (el cliente le paga a su
// entrenador con la app incluida); sin pago, el cliente pierde la
// rutina de su entrenador.
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";
import {
  api,
  type TrainerClientOut,
  type TrainerMessageOut,
  type TrainerRoutineExerciseOut,
  type TrainerRoutineOut,
} from "./api";
import { EXERCISES, EXERCISE_BY_ID, localDateKey } from "./catalog";
import { SetLogger } from "./FitionFeatures";

const inputCls =
  "w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2";

const WEEKDAYS = [
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
  "Domingo",
];

function todayWeekday(): number {
  return (new Date().getDay() + 6) % 7;
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-semibold">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-[var(--dim)]">{hint}</span>}
    </label>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-3xl font-semibold tracking-wide uppercase">
      {children}
    </h2>
  );
}

/* ---------------- Registro en portada («Soy entrenador») ---------------- */

export function TrainerRegisterForm({
  busy,
  online,
  onRegistered,
  onError,
}: {
  busy: boolean;
  online: boolean;
  onRegistered: (token: string, username: string, message: string) => void;
  onError: (msg: string) => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [years, setYears] = useState("");
  const [city, setCity] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (name.trim().length < 5) {
      onError("Escribe tu nombre completo.");
      return;
    }
    if (username.trim().length < 3 || password.length < 6) {
      onError("Elige un usuario y una contraseña de al menos 6 caracteres.");
      return;
    }
    setSending(true);
    try {
      const res = await api.registerTrainer({
        username: username.trim(),
        password,
        name: name.trim(),
        email: email.trim(),
        specialty: specialty.trim(),
        experienceYears: Math.max(0, Math.round(Number(years) || 0)),
        city: city.trim(),
      });
      onRegistered(res.token, res.username, res.message);
    } catch (err) {
      onError(
        err instanceof Error
          ? err.message
          : "No se pudo registrar tu solicitud. Inténtalo de nuevo.",
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-5 space-y-4">
      <p className="text-sm text-[var(--dim)]">
        ¿Eres entrenador? Arma las rutinas de tus clientes en un solo
        lugar: tu cliente abre la app y ve su rutina de hoy, siempre la
        última, sin PDFs por chat. El creador aprueba tu registro y
        recibes tu código para clientes.
      </p>
      <Field label="Tu nombre completo">
        <input
          className={inputCls}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ejemplo: Carlos Méndez"
          autoComplete="name"
        />
      </Field>
      <Field label="Tu correo electrónico">
        <input
          type="email"
          className={inputCls}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="nombre@correo.com"
          autoComplete="email"
        />
      </Field>
      <Field label="Tu especialidad">
        <input
          className={inputCls}
          value={specialty}
          onChange={(e) => setSpecialty(e.target.value)}
          placeholder="Ejemplo: fuerza, pérdida de peso, funcional"
          autoComplete="off"
        />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Años de experiencia">
          <input
            className={inputCls}
            value={years}
            onChange={(e) => setYears(e.target.value.replace(/\D/g, ""))}
            placeholder="5"
            inputMode="numeric"
            autoComplete="off"
          />
        </Field>
        <Field label="Ciudad">
          <input
            className={inputCls}
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Cancún"
            autoComplete="address-level2"
          />
        </Field>
      </div>
      <Field label="Nombre de usuario para entrar">
        <input
          className={inputCls}
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Ejemplo: carlos.coach"
          autoComplete="username"
          autoCapitalize="none"
        />
      </Field>
      <Field label="Contraseña">
        <input
          type="password"
          className={inputCls}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Al menos 6 caracteres"
          autoComplete="new-password"
        />
      </Field>
      <button
        type="submit"
        disabled={busy || sending || !online}
        className="font-display w-full rounded-lg bg-[var(--accent)] py-3 text-2xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
      >
        {sending ? "Un momento…" : "Registrarme como entrenador"}
      </button>
      <p className="text-sm text-[var(--dim)]">
        El creador aprueba tu registro. Si ya te registraste, entra en
        «Ya tengo usuario» para ver cómo va.
      </p>
    </form>
  );
}

/* ---------------- Ejercicios de una rutina (cliente) ---------------- */

function TrainerExerciseRow({
  token,
  exercise,
}: {
  token: string;
  exercise: TrainerRoutineExerciseOut;
}) {
  const [open, setOpen] = useState(false);
  const catalog = exercise.exerciseId
    ? EXERCISE_BY_ID.get(exercise.exerciseId)
    : undefined;
  return (
    <div className="border-b border-[var(--border)] py-3 last:border-b-0">
      <div className="flex items-center gap-3">
        <span className="min-w-0 flex-1">
          <span className="block font-semibold">{exercise.name}</span>
          <span className="block text-sm text-[var(--dim)]">
            {exercise.prescription}
          </span>
          {exercise.notes && (
            <span className="block text-sm text-[var(--dim)]">
              {exercise.notes}
            </span>
          )}
        </span>
        {catalog && (
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="shrink-0 rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-bold text-[#16181d]"
          >
            {open ? "Cerrar video" : "Ver video"}
          </button>
        )}
      </div>
      <SetLogger
        token={token}
        exerciseId={exercise.exerciseId || `ent-${exercise.name}`}
        exerciseName={exercise.name}
        prescription={exercise.prescription}
      />
      {open && catalog && (
        <div className="pt-3">
          {catalog.youtube ? (
            <div className="aspect-video w-full overflow-hidden rounded-lg bg-black">
              <iframe
                title={`Video: ${catalog.name}`}
                src={`https://www.youtube-nocookie.com/embed/${catalog.youtube.id}${
                  catalog.youtube.start
                    ? `?start=${catalog.youtube.start}`
                    : ""
                }`}
                className="h-full w-full"
                allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : catalog.video ? (
            <video
              src={catalog.video}
              controls
              loop
              playsInline
              preload="metadata"
              className="w-full rounded-lg bg-black"
            />
          ) : catalog.gif ? (
            <img
              src={catalog.gif}
              alt={`Cómo se hace: ${catalog.name}`}
              className="w-full rounded-lg"
              loading="lazy"
              draggable={false}
            />
          ) : null}
          <p className="mt-2 text-sm text-[var(--dim)]">
            <span className="font-semibold text-[var(--text)]">Trabaja:</span>{" "}
            {catalog.muscles}
          </p>
          <ol className="mt-1 list-decimal space-y-1 pl-5 text-sm">
            {catalog.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
          <p className="mt-2 rounded-md bg-[var(--surface-alt)] px-3 py-2 text-sm">
            <span className="font-semibold">Error común: </span>
            {catalog.commonError}
          </p>
          <p className="mt-1 text-xs text-[var(--dim)]">{catalog.videoCredit}</p>
        </div>
      )}
    </div>
  );
}

export function TrainerRoutineCard({
  token,
  routine,
  trainerName,
  showComplete = false,
}: {
  token: string;
  routine: TrainerRoutineOut;
  trainerName?: string | null;
  showComplete?: boolean;
}) {
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function complete() {
    setBusy(true);
    setError(null);
    try {
      await api.completeTrainerWorkout({
        token,
        routineId: routine.id,
        date: localDateKey(new Date()),
      });
      setDone(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "No se pudo marcar como hecho.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <section
      aria-label={`Rutina de mi entrenador: ${routine.name}`}
      className="rounded-xl bg-[var(--surface)] p-4"
    >
      <p className="text-sm font-semibold text-[var(--dim)]">
        Plan de hoy{trainerName ? ` · tu entrenador ${trainerName}` : ""}
      </p>
      <h3 className="font-display text-2xl leading-tight font-bold tracking-wide uppercase">
        {routine.name}
      </h3>
      <p className="text-sm text-[var(--dim)]">
        {routine.dayLabel}
        {routine.focus ? ` · ${routine.focus}` : ""} ·{" "}
        {routine.exerciseCount}{" "}
        {routine.exerciseCount === 1 ? "ejercicio" : "ejercicios"}
      </p>
      {routine.warmup && (
        <p className="mt-2 rounded-lg bg-[var(--surface-alt)] px-3 py-2 text-sm">
          <strong>Calentamiento:</strong> {routine.warmup}
        </p>
      )}
      {routine.notes && <p className="mt-2 text-sm">{routine.notes}</p>}
      <div className="mt-1">
        {routine.exercises.map((ex, i) => (
          <TrainerExerciseRow key={`${ex.exerciseId}-${i}`} token={token} exercise={ex} />
        ))}
      </div>
      {showComplete && (
        <button
          type="button"
          disabled={busy || done}
          onClick={() => void complete()}
          className={`font-display mt-4 w-full rounded-lg py-3 text-2xl font-bold tracking-wide uppercase disabled:opacity-60 ${
            done
              ? "bg-[var(--surface-alt)] text-[var(--text)]"
              : "bg-[var(--accent)] text-[#16181d]"
          }`}
        >
          {done ? "✓ Entrenamiento terminado" : "Terminé mi entrenamiento"}
        </button>
      )}
      {done && (
        <p role="status" className="mt-2 text-sm font-semibold">
          Listo: tu entrenador ya recibió el aviso.
        </p>
      )}
      {error && (
        <p role="alert" className="mt-2 text-sm font-semibold text-red-600">
          {error}
        </p>
      )}
    </section>
  );
}

/* ---------------- Plan de hoy en Hoy ---------------- */

// Solo se ve si el cliente tiene entrenador con pago activo y una
// rutina asignada para hoy: si no, no estorba en Hoy.
export function TrainerTodayCard({ token }: { token: string }) {
  const [data, setData] = useState<Awaited<
    ReturnType<typeof api.getMyTrainerRoutines>
  > | null>(null);
  useEffect(() => {
    let alive = true;
    api
      .getMyTrainerRoutines({ token, weekday: todayWeekday() })
      .then((r) => {
        if (alive) setData(r);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [token]);
  if (!data || !data.paymentActive || data.today.length === 0) return null;
  return (
    <div className="space-y-4">
      <SectionTitle>Rutina de mi entrenador</SectionTitle>
      {data.today.map((r) => (
        <TrainerRoutineCard
          key={r.id}
          token={token}
          routine={r}
          trainerName={data.trainerName}
          showComplete
        />
      ))}
    </div>
  );
}

/* ---------------- Mensajes entrenador–cliente ---------------- */

export function TrainerMessages({
  token,
  trainerId,
  clientAccountId,
  title,
}: {
  token: string;
  trainerId?: number;
  clientAccountId?: number;
  title: string;
}) {
  const [messages, setMessages] = useState<TrainerMessageOut[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const r = await api.getTrainerMessages({
        token,
        trainerId,
        clientAccountId,
      });
      setMessages(r.messages);
    } catch {
      // Sin conexión o sin vínculo pagado: se queda como estaba.
    }
  }, [token, trainerId, clientAccountId]);

  useEffect(() => {
    void load();
  }, [load]);

  async function send(e: FormEvent) {
    e.preventDefault();
    if (!text.trim() || busy) return;
    setBusy(true);
    setError(null);
    try {
      const r = await api.sendTrainerMessage({
        token,
        trainerId,
        clientAccountId,
        text: text.trim(),
      });
      setMessages((prev) => [...prev, r.message]);
      setText("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "No se pudo mandar el mensaje.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-3 rounded-lg bg-[var(--surface-alt)] p-3">
      <p className="font-semibold">{title}</p>
      <div aria-live="polite" className="max-h-64 space-y-2 overflow-y-auto">
        {messages.length === 0 && (
          <p className="text-sm text-[var(--dim)]">
            Todavía no hay mensajes. Escribe el primero.
          </p>
        )}
        {messages.map((m) => (
          <div
            key={m.id}
            className={`max-w-prose rounded-lg px-3 py-2 text-sm ${
              m.mine
                ? "ml-auto bg-[var(--accent)] text-[#16181d]"
                : "bg-[var(--surface)]"
            }`}
          >
            <p>{m.text}</p>
            <p className="mt-0.5 text-xs opacity-70">
              {new Date(m.createdAt).toLocaleString("es-MX", {
                day: "numeric",
                month: "short",
                hour: "numeric",
                minute: "2-digit",
              })}
            </p>
          </div>
        ))}
      </div>
      <form onSubmit={send} className="flex gap-2">
        <input
          className={`${inputCls} min-w-0 flex-1`}
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={1000}
          placeholder="Escribe un mensaje…"
          aria-label={title}
        />
        <button
          type="submit"
          disabled={busy || !text.trim()}
          className="font-display shrink-0 rounded-lg bg-[var(--accent)] px-4 py-2 text-lg font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-50"
        >
          Enviar
        </button>
      </form>
      {error && (
        <p role="alert" className="text-sm font-semibold text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

/* ---------------- Mi entrenador (cliente) ---------------- */

export function MyTrainerPanel({ token }: { token: string }) {
  const [links, setLinks] = useState<
    Awaited<ReturnType<typeof api.getMyTrainer>>["links"]
  >([]);
  const [routines, setRoutines] = useState<Awaited<
    ReturnType<typeof api.getMyTrainerRoutines>
  > | null>(null);
  const [code, setCode] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const r = await api.getMyTrainer({ token });
      setLinks(r.links);
    } catch {
      // Sin conexión: se queda como estaba.
    }
    try {
      const r = await api.getMyTrainerRoutines({
        token,
        weekday: todayWeekday(),
      });
      setRoutines(r);
    } catch {
      // Sin pago activo no hay rutinas que mostrar.
    }
  }, [token]);

  useEffect(() => {
    void load();
  }, [load]);

  async function link() {
    if (!code.trim()) {
      setError("Escribe el código que te dio tu entrenador.");
      return;
    }
    if (!accepted) {
      setError("Para compartir tu avance, marca la casilla de acuerdo.");
      return;
    }
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      const r = await api.linkTrainerCode({
        token,
        code: code.trim(),
        accept: true,
      });
      setNotice(`Listo: ahora ${r.trainerName} puede ver tu avance y dejarte tu rutina aquí.`);
      setCode("");
      setAccepted(false);
      await load();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo ligar el código. Revísalo e inténtalo de nuevo.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function unlink(trainerId: number) {
    setBusy(true);
    setError(null);
    try {
      await api.unlinkTrainer({ token, trainerId });
      setNotice("Se quitó el vínculo con tu entrenador.");
      await load();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "No se pudo quitar el vínculo.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6 pt-2">
      <SectionTitle>Mi entrenador</SectionTitle>
      <p className="max-w-prose text-[var(--dim)]">
        Si tu entrenador usa la app, te da su código y tú decides
        compartir tu avance con él. Él te arma tu rutina en un solo
        lugar y aquí ves tu plan de hoy, siempre la última versión, sin
        PDFs por chat. Puedes quitar el vínculo cuando quieras.
      </p>
      {error && <p className="font-semibold text-red-600">{error}</p>}
      {notice && <p className="font-semibold text-emerald-600">{notice}</p>}

      <div className="space-y-3 rounded-lg bg-[var(--surface)] p-4">
        <h3 className="font-display text-xl font-semibold tracking-wide uppercase">
          Ligar el código de mi entrenador
        </h3>
        <Field label="Código de tu entrenador">
          <input
            className={inputCls}
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="Ejemplo: ENT-ABC123"
            autoComplete="off"
          />
        </Field>
        <label className="flex items-start gap-2 text-sm">
          <input
            type="checkbox"
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
            className="mt-1"
          />
          <span>
            Acepto compartir mi avance (racha, pasos, calorías, medidas y
            entrenamientos) con mi entrenador para que me ayude.
          </span>
        </label>
        <button
          type="button"
          disabled={busy}
          onClick={() => void link()}
          className="font-display rounded-lg bg-[var(--accent)] px-5 py-2.5 text-xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
        >
          {busy ? "Un momento…" : "Compartir mi avance"}
        </button>
      </div>

      {links.length === 0 ? (
        <p className="text-[var(--dim)]">
          Todavía no compartes tu avance con ningún entrenador.
        </p>
      ) : (
        links.map((link) => (
          <div key={link.trainerId} className="space-y-3">
            <div className="space-y-2 rounded-lg bg-[var(--surface)] p-4">
              <p className="font-semibold">
                {link.name}
                {link.specialty ? ` · ${link.specialty}` : ""}
              </p>
              <p className="text-sm text-[var(--dim)]">
                Código {link.code} · Vinculado el{" "}
                {new Date(link.linkedAt).toLocaleDateString("es-MX")} ·{" "}
                {link.routineCount}{" "}
                {link.routineCount === 1 ? "rutina asignada" : "rutinas asignadas"}
              </p>
              {!link.paymentActive && (
                <p className="text-sm font-semibold">
                  La rutina de tu entrenador está en pausa: tu entrenador
                  no tiene tu pago activo. Pídele que lo active.
                </p>
              )}
              <button
                type="button"
                disabled={busy}
                onClick={() => void unlink(link.trainerId)}
                className="font-display rounded-lg bg-[var(--surface-alt)] px-4 py-2 text-lg font-bold tracking-wide uppercase disabled:opacity-60"
              >
                Quitar vínculo
              </button>
            </div>
            {link.paymentActive && (
              <TrainerMessages
                token={token}
                trainerId={link.trainerId}
                title={`Mensajes con ${link.name}`}
              />
            )}
          </div>
        ))
      )}

      {routines && routines.week.length > 0 && (
        <div className="space-y-4">
          <SectionTitle>Mi semana con mi entrenador</SectionTitle>
          {routines.week.map((r) => (
            <TrainerRoutineCard
              key={r.id}
              token={token}
              routine={r}
              trainerName={routines.trainerName}
              showComplete={r.weekday === todayWeekday()}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------- Panel del entrenador ---------------- */

type DraftExercise = {
  exerciseId: string;
  name: string;
  sets: string;
  reps: string;
  restSeconds: string;
  suggestedWeightKg: string;
  notes: string;
};

type DraftRoutine = {
  id: number | null;
  name: string;
  focus: string;
  weekday: string; // "" = sin día fijo, "0".."6"
  dayLabel: string;
  warmup: string;
  notes: string;
  exercises: DraftExercise[];
};

function emptyDraft(): DraftRoutine {
  return {
    id: null,
    name: "",
    focus: "",
    weekday: String(todayWeekday()),
    dayLabel: "",
    warmup: "",
    notes: "",
    exercises: [],
  };
}

function draftFromRoutine(r: TrainerRoutineOut): DraftRoutine {
  return {
    id: r.id,
    name: r.name,
    focus: r.focus,
    weekday: r.weekday == null ? "" : String(r.weekday),
    dayLabel: r.weekday == null ? r.dayLabel : "",
    warmup: r.warmup,
    notes: r.notes,
    exercises: r.exercises.map((ex) => ({
      exerciseId: ex.exerciseId,
      name: ex.name,
      sets: String(ex.sets),
      reps: ex.reps,
      restSeconds: String(ex.restSeconds),
      suggestedWeightKg:
        ex.suggestedWeightKg == null ? "" : String(ex.suggestedWeightKg),
      notes: ex.notes,
    })),
  };
}

const MEASURE_LABELS: Record<string, string> = {
  brazo: "Brazo",
  pecho: "Pecho",
  cintura: "Cintura",
  cadera: "Cadera",
  muslo: "Muslo",
  pantorrilla: "Pantorrilla",
  cuello: "Cuello",
  peso: "Peso",
};

export function TrainerPanel({ token }: { token: string }) {
  const [status, setStatus] = useState<Awaited<
    ReturnType<typeof api.getMyTrainerStatus>
  > | null>(null);
  const [clients, setClients] = useState<TrainerClientOut[]>([]);
  const [routines, setRoutines] = useState<
    (TrainerRoutineOut & { assignedClientIds: number[] })[]
  >([]);
  const [draft, setDraft] = useState<DraftRoutine | null>(null);
  const [catalogSearch, setCatalogSearch] = useState("");
  const [customName, setCustomName] = useState("");
  const [assignSel, setAssignSel] = useState<Record<number, number[]>>({});
  const [openClient, setOpenClient] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const s = await api.getMyTrainerStatus({ token });
      setStatus(s);
      if (s.applied && s.status === "aprobado") {
        const c = await api.listMyTrainerClients({
          token,
          today: localDateKey(new Date()),
        });
        setClients(c.clients);
        const r = await api.listMyTrainerRoutines({ token });
        setRoutines(r.routines);
        setAssignSel(
          Object.fromEntries(
            r.routines.map((x) => [x.id, x.assignedClientIds]),
          ),
        );
      }
    } catch {
      // Sin conexión: se queda como estaba.
    }
  }, [token]);

  useEffect(() => {
    void load();
  }, [load]);

  const catalogMatches = useMemo(() => {
    const q = catalogSearch.trim().toLowerCase();
    if (!q) return [];
    return EXERCISES.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.group.toLowerCase().includes(q),
    ).slice(0, 8);
  }, [catalogSearch]);

  async function becomeOwnerTrainer() {
    setBusy(true);
    setError(null);
    try {
      const r = await api.becomeTrainerAsOwner({ token });
      setNotice(r.message);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo activar.");
    } finally {
      setBusy(false);
    }
  }

  async function saveRoutine() {
    if (!draft) return;
    if (draft.name.trim().length < 2) {
      setError("Ponle nombre a la rutina. Ejemplo: «Pierna y glúteo».");
      return;
    }
    if (draft.exercises.length === 0) {
      setError("Agrega al menos un ejercicio del catálogo o escrito por ti.");
      return;
    }
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      await api.saveTrainerRoutine({
        token,
        routineId: draft.id ?? undefined,
        routine: {
          name: draft.name.trim(),
          focus: draft.focus.trim(),
          weekday: draft.weekday === "" ? null : Number(draft.weekday),
          dayLabel: draft.dayLabel.trim(),
          warmup: draft.warmup.trim(),
          notes: draft.notes.trim(),
          exercises: draft.exercises.map((ex) => ({
            exerciseId: ex.exerciseId,
            name: ex.name,
            sets: Math.min(10, Math.max(1, Math.round(Number(ex.sets) || 3))),
            reps: ex.reps.trim() || "12",
            restSeconds: Math.max(0, Math.round(Number(ex.restSeconds) || 0)),
            suggestedWeightKg:
              ex.suggestedWeightKg.trim() === ""
                ? null
                : Number(ex.suggestedWeightKg) || null,
            notes: ex.notes.trim(),
          })),
        },
      });
      setNotice(
        "Rutina guardada. Tus clientes asignados ya ven la última versión, sin PDFs.",
      );
      setDraft(null);
      await load();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "No se pudo guardar la rutina.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function deleteRoutine(routineId: number) {
    setBusy(true);
    setError(null);
    try {
      await api.deleteTrainerRoutine({ token, routineId });
      setNotice("Rutina borrada.");
      if (draft?.id === routineId) setDraft(null);
      await load();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "No se pudo borrar la rutina.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function saveAssignment(routine: TrainerRoutineOut) {
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      await api.assignTrainerRoutine({
        token,
        routineId: routine.id,
        clientAccountIds: assignSel[routine.id] ?? [],
        weekday: routine.weekday,
      });
      setNotice(`«${routine.name}» asignada. Tu cliente la ve en su app.`);
      await load();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "No se pudo asignar la rutina.",
      );
    } finally {
      setBusy(false);
    }
  }

  if (!status) {
    return (
      <div className="space-y-4 pt-2">
        <SectionTitle>Panel de entrenador</SectionTitle>
        <p className="text-[var(--dim)]">Cargando…</p>
      </div>
    );
  }

  if (!status.applied) {
    return (
      <div className="space-y-4 pt-2">
        <SectionTitle>Panel de entrenador</SectionTitle>
        {error && <p className="font-semibold text-red-600">{error}</p>}
        {notice && <p className="font-semibold text-emerald-600">{notice}</p>}
        {status.isOwner ? (
          <>
            <p className="max-w-prose text-[var(--dim)]">
              Como fundador tienes acceso total: actívate como entrenador
              sin contraseña, gratis de por vida, y recibes tu código
              ENT- para tus clientes.
            </p>
            <button
              type="button"
              disabled={busy}
              onClick={() => void becomeOwnerTrainer()}
              className="font-display rounded-lg bg-[var(--accent)] px-5 py-2.5 text-xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
            >
              {busy ? "Un momento…" : "Activarme como entrenador"}
            </button>
          </>
        ) : (
          <p className="max-w-prose text-[var(--dim)]">
            Todavía no te registras como entrenador. Sal de la app y en la
            portada toca «Soy entrenador».
          </p>
        )}
      </div>
    );
  }

  if (status.status !== "aprobado") {
    return (
      <div className="space-y-4 pt-2">
        <SectionTitle>Panel de entrenador</SectionTitle>
        <p className="max-w-prose text-[var(--dim)]">
          {status.status === "rechazado"
            ? "Tu registro de entrenador fue rechazado."
            : status.status === "pausado"
              ? "Tu panel de entrenador está pausado por el creador."
              : "Tu solicitud está registrada. Cuando el creador apruebe tu registro, aquí se abre tu panel y recibes tu código para clientes."}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pt-2">
      <SectionTitle>Panel de entrenador</SectionTitle>
      <div className="rounded-lg bg-[var(--surface)] p-4">
        <p className="font-semibold">{status.name}</p>
        <p className="text-sm text-[var(--dim)]">
          Tu código para clientes:{" "}
          <strong className="text-[var(--text)]">{status.code}</strong> ·
          Dáselo a tu cliente y él lo pone en «Mi entrenador».
        </p>
        <p className="mt-1 text-sm text-[var(--dim)]">
          {status.freeForever
            ? "Gratis de por vida: tus clientes van pagados sin que pagues por cada uno."
            : `Pagas $${status.priceMxn ?? 119} al mes por cada cliente ligado (lo cobras dentro de tu servicio). ${status.paidCount ?? 0} pagados · ${status.overdueCount ?? 0} sin pagar · Debes este mes: $${status.monthlyTotal ?? 0}.`}
        </p>
      </div>
      {error && <p className="font-semibold text-red-600">{error}</p>}
      {notice && <p className="font-semibold text-emerald-600">{notice}</p>}

      {/* Constructor de rutinas */}
      <div className="space-y-3 rounded-lg bg-[var(--surface)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-xl font-semibold tracking-wide uppercase">
            Mis rutinas
          </h3>
          <button
            type="button"
            onClick={() => setDraft(emptyDraft())}
            className="font-display rounded-lg bg-[var(--accent)] px-4 py-2 text-lg font-bold tracking-wide text-[#16181d] uppercase"
          >
            + Nueva rutina
          </button>
        </div>
        <p className="text-sm text-[var(--dim)]">
          Arma la rutina una vez y asígnala a uno o varios clientes. Al
          editarla, todos ven la última versión al instante: nada de
          «rutina_5-final» por chat.
        </p>
        {routines.length === 0 && !draft && (
          <p className="text-[var(--dim)]">
            Todavía no tienes rutinas. Crea la primera.
          </p>
        )}
        {routines.map((r) => (
          <div key={r.id} className="space-y-2 rounded-lg bg-[var(--surface-alt)] p-3">
            <p className="font-semibold">
              {r.dayLabel} · {r.name}
              {r.focus ? ` · ${r.focus}` : ""}
            </p>
            <p className="text-sm text-[var(--dim)]">
              {r.exerciseCount}{" "}
              {r.exerciseCount === 1 ? "ejercicio" : "ejercicios"}:{" "}
              {r.exercises.map((e) => e.name).join(", ")}
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setDraft(draftFromRoutine(r))}
                className="rounded-lg bg-[var(--surface)] px-3 py-1.5 text-sm font-semibold"
              >
                Editar
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => void deleteRoutine(r.id)}
                className="rounded-lg bg-[var(--surface)] px-3 py-1.5 text-sm font-semibold disabled:opacity-60"
              >
                Borrar
              </button>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold">Asignar a:</p>
              {clients.length === 0 && (
                <p className="text-sm text-[var(--dim)]">
                  Todavía no tienes clientes ligados con tu código.
                </p>
              )}
              {clients.map((c) => {
                const sel = assignSel[r.id] ?? [];
                const checked = sel.includes(c.accountId);
                return (
                  <label
                    key={c.accountId}
                    className="flex items-center gap-2 text-sm"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={!c.paid}
                      onChange={(e) =>
                        setAssignSel((prev) => ({
                          ...prev,
                          [r.id]: e.target.checked
                            ? [...sel, c.accountId]
                            : sel.filter((id) => id !== c.accountId),
                        }))
                      }
                    />
                    <span>
                      {c.name}
                      {!c.paid && (
                        <span className="text-[var(--dim)]">
                          {" "}
                          (sin pago activo)
                        </span>
                      )}
                    </span>
                  </label>
                );
              })}
              {clients.length > 0 && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void saveAssignment(r)}
                  className="font-display mt-1 rounded-lg bg-[var(--accent)] px-4 py-2 text-lg font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
                >
                  Guardar asignación
                </button>
              )}
            </div>
          </div>
        ))}

        {draft && (
          <div className="space-y-3 rounded-lg border border-[var(--border)] p-3">
            <p className="font-display text-lg font-bold tracking-wide uppercase">
              {draft.id ? "Editar rutina" : "Nueva rutina"}
            </p>
            <Field label="Nombre de la rutina">
              <input
                className={inputCls}
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                placeholder="Ejemplo: Pierna y glúteo"
              />
            </Field>
            <Field label="Enfoque (opcional)">
              <input
                className={inputCls}
                value={draft.focus}
                onChange={(e) => setDraft({ ...draft, focus: e.target.value })}
                placeholder="Ejemplo: fuerza, fullbody, cardio"
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Día">
                <select
                  className={inputCls}
                  value={draft.weekday}
                  onChange={(e) =>
                    setDraft({ ...draft, weekday: e.target.value })
                  }
                >
                  <option value="">Sin día fijo</option>
                  {WEEKDAYS.map((d, i) => (
                    <option key={d} value={String(i)}>
                      {d}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Etiqueta si no hay día">
                <input
                  className={inputCls}
                  value={draft.dayLabel}
                  onChange={(e) =>
                    setDraft({ ...draft, dayLabel: e.target.value })
                  }
                  placeholder="Día 1"
                />
              </Field>
            </div>
            <Field label="Calentamiento (opcional)">
              <input
                className={inputCls}
                value={draft.warmup}
                onChange={(e) => setDraft({ ...draft, warmup: e.target.value })}
                placeholder="Ejemplo: Elíptica 10 min"
              />
            </Field>
            <Field label="Notas para tu cliente (opcional)">
              <input
                className={inputCls}
                value={draft.notes}
                onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
                placeholder="Ejemplo: sube el peso si te queda fácil"
              />
            </Field>

            <div className="space-y-2">
              <p className="text-sm font-semibold">
                Ejercicios ({draft.exercises.length})
              </p>
              {draft.exercises.map((ex, i) => (
                <div
                  key={i}
                  className="space-y-2 rounded-lg bg-[var(--surface-alt)] p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold">
                      {i + 1}. {ex.name}
                      {ex.exerciseId && (
                        <span className="text-sm font-normal text-[var(--dim)]">
                          {" "}
                          (con video)
                        </span>
                      )}
                    </p>
                    <button
                      type="button"
                      className="text-sm font-semibold underline"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          exercises: draft.exercises.filter(
                            (_, j) => j !== i,
                          ),
                        })
                      }
                    >
                      Quitar
                    </button>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    <Field label="Series">
                      <input
                        className={inputCls}
                        inputMode="numeric"
                        value={ex.sets}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            exercises: draft.exercises.map((x, j) =>
                              j === i ? { ...x, sets: e.target.value } : x,
                            ),
                          })
                        }
                      />
                    </Field>
                    <Field label="Reps">
                      <input
                        className={inputCls}
                        value={ex.reps}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            exercises: draft.exercises.map((x, j) =>
                              j === i ? { ...x, reps: e.target.value } : x,
                            ),
                          })
                        }
                      />
                    </Field>
                    <Field label="Descanso seg">
                      <input
                        className={inputCls}
                        inputMode="numeric"
                        value={ex.restSeconds}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            exercises: draft.exercises.map((x, j) =>
                              j === i
                                ? { ...x, restSeconds: e.target.value }
                                : x,
                            ),
                          })
                        }
                      />
                    </Field>
                    <Field label="Peso kg">
                      <input
                        className={inputCls}
                        inputMode="decimal"
                        value={ex.suggestedWeightKg}
                        placeholder="—"
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            exercises: draft.exercises.map((x, j) =>
                              j === i
                                ? { ...x, suggestedWeightKg: e.target.value }
                                : x,
                            ),
                          })
                        }
                      />
                    </Field>
                  </div>
                  <Field label="Nota del ejercicio (opcional)">
                    <input
                      className={inputCls}
                      value={ex.notes}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          exercises: draft.exercises.map((x, j) =>
                            j === i ? { ...x, notes: e.target.value } : x,
                          ),
                        })
                      }
                      placeholder="Ejemplo: baja lento, 3 segundos"
                    />
                  </Field>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <Field label="Agregar del catálogo (con video)">
                <input
                  className={inputCls}
                  value={catalogSearch}
                  onChange={(e) => setCatalogSearch(e.target.value)}
                  placeholder="Busca: sentadilla, pecho, remo…"
                />
              </Field>
              {catalogMatches.map((e) => (
                <button
                  key={e.id}
                  type="button"
                  className="block w-full rounded-lg bg-[var(--surface-alt)] px-3 py-2 text-left text-sm font-semibold"
                  onClick={() => {
                    setDraft({
                      ...draft,
                      exercises: [
                        ...draft.exercises,
                        {
                          exerciseId: e.id,
                          name: e.name,
                          sets: "3",
                          reps: "12",
                          restSeconds: "60",
                          suggestedWeightKg: "",
                          notes: "",
                        },
                      ],
                    });
                    setCatalogSearch("");
                  }}
                >
                  + {e.name} · {e.group}
                </button>
              ))}
              <div className="flex gap-2">
                <input
                  className={`${inputCls} min-w-0 flex-1`}
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="O escribe un ejercicio tuyo"
                  aria-label="Ejercicio escrito por ti"
                />
                <button
                  type="button"
                  disabled={customName.trim().length < 2}
                  className="shrink-0 rounded-lg bg-[var(--surface-alt)] px-3 py-2 text-sm font-semibold disabled:opacity-50"
                  onClick={() => {
                    setDraft({
                      ...draft,
                      exercises: [
                        ...draft.exercises,
                        {
                          exerciseId: "",
                          name: customName.trim(),
                          sets: "3",
                          reps: "12",
                          restSeconds: "60",
                          suggestedWeightKg: "",
                          notes: "",
                        },
                      ],
                    });
                    setCustomName("");
                  }}
                >
                  Agregar
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={busy}
                onClick={() => void saveRoutine()}
                className="font-display rounded-lg bg-[var(--accent)] px-5 py-2.5 text-xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
              >
                {busy ? "Un momento…" : "Guardar rutina"}
              </button>
              <button
                type="button"
                onClick={() => setDraft(null)}
                className="font-display rounded-lg bg-[var(--surface-alt)] px-5 py-2.5 text-xl font-bold tracking-wide uppercase"
              >
                Cancelar
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Clientes y su avance */}
      <div className="space-y-3">
        <h3 className="font-display text-xl font-semibold tracking-wide uppercase">
          Mis clientes ({clients.length})
        </h3>
        {clients.length === 0 && (
          <p className="text-[var(--dim)]">
            Todavía no tienes clientes ligados. Dales tu código{" "}
            {status.code} y que lo pongan en «Mi entrenador».
          </p>
        )}
        {clients.map((c) => (
          <div key={c.accountId} className="space-y-2 rounded-lg bg-[var(--surface)] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-semibold">
                {c.name} · @{c.username}
                {c.unreadMessages > 0 && (
                  <span className="ml-2 rounded-full bg-[var(--accent)] px-2 py-0.5 text-xs font-bold text-[#16181d]">
                    {c.unreadMessages} mensaje
                    {c.unreadMessages === 1 ? "" : "s"}
                  </span>
                )}
              </p>
              <button
                type="button"
                aria-expanded={openClient === c.accountId}
                onClick={() =>
                  setOpenClient(
                    openClient === c.accountId ? null : c.accountId,
                  )
                }
                className="rounded-lg bg-[var(--surface-alt)] px-3 py-1.5 text-sm font-semibold"
              >
                {openClient === c.accountId ? "Cerrar" : "Ver avance"}
              </button>
            </div>
            <p className="text-sm text-[var(--dim)]">
              {c.paid
                ? `Pago activo${c.paidUntil ? ` hasta el ${new Date(c.paidUntil).toLocaleDateString("es-MX")}` : ""}`
                : "Sin pago activo: no ve tu rutina hasta que se confirme su pago."}{" "}
              · {c.assignedRoutineIds.length}{" "}
              {c.assignedRoutineIds.length === 1
                ? "rutina asignada"
                : "rutinas asignadas"}
            </p>
            {openClient === c.accountId && c.progress && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
                  <p className="rounded-lg bg-[var(--surface-alt)] p-2">
                    Racha: <strong>{c.progress.streak} días</strong>
                  </p>
                  <p className="rounded-lg bg-[var(--surface-alt)] p-2">
                    Entrenamientos 30 días:{" "}
                    <strong>{c.progress.workoutsLast30}</strong>
                  </p>
                  <p className="rounded-lg bg-[var(--surface-alt)] p-2">
                    Pasos hoy:{" "}
                    <strong>{c.progress.stepsToday.toLocaleString("es-MX")}</strong>
                  </p>
                  <p className="rounded-lg bg-[var(--surface-alt)] p-2">
                    Calorías hoy: <strong>{c.progress.caloriesToday} kcal</strong>
                  </p>
                </div>
                <p className="text-sm text-[var(--dim)]">
                  {c.progress.weightKg != null &&
                    `Peso: ${c.progress.weightKg} kg · `}
                  {c.progress.lastWorkoutDate &&
                    `Último entrenamiento: ${c.progress.lastWorkoutDate} · `}
                  {c.progress.completions.length > 0 &&
                    `Rutinas terminadas: ${c.progress.completions.length}`}
                </p>
                {Object.keys(c.progress.latestMeasures).length > 0 && (
                  <p className="text-sm text-[var(--dim)]">
                    Medidas:{" "}
                    {Object.entries(c.progress.latestMeasures)
                      .map(
                        ([k, v]) =>
                          `${MEASURE_LABELS[k] ?? k} ${v.value}${k === "peso" ? " kg" : " cm"}`,
                      )
                      .join(" · ")}
                  </p>
                )}
                {c.progress.weightHistory.length > 1 && (
                  <p className="text-sm text-[var(--dim)]">
                    Peso:{" "}
                    {c.progress.weightHistory
                      .map((w) => `${w.date} ${w.weightKg} kg`)
                      .join(" → ")}
                  </p>
                )}
                <TrainerMessages
                  token={token}
                  clientAccountId={c.accountId}
                  title={`Mensajes con ${c.name}`}
                />
              </div>
            )}
            {openClient === c.accountId && !c.progress && (
              <p className="text-sm font-semibold">
                Sin pago activo no se ve su avance: confirma su pago para
                seguir atendiéndolo.
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Panel del creador: entrenadores ---------------- */

export function OwnerTrainerPanel({ token }: { token: string }) {
  const [apps, setApps] = useState<
    Awaited<ReturnType<typeof api.listTrainerApplications>>["trainers"]
  >([]);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const r = await api.listTrainerApplications({ token });
      setApps(r.trainers);
    } catch {
      // Sin conexión: se queda como estaba.
    }
  }, [token]);

  useEffect(() => {
    void load();
  }, [load]);

  async function run(
    key: string,
    fn: () => Promise<unknown>,
    doneMsg?: string,
  ) {
    setError(null);
    setNotice(null);
    setBusyId(key);
    try {
      await fn();
      if (doneMsg) setNotice(doneMsg);
      await load();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "No se pudo hacer esa acción.",
      );
    } finally {
      setBusyId(null);
    }
  }

  const btn =
    "rounded-lg bg-[var(--surface)] px-3 py-1.5 text-sm font-semibold disabled:opacity-60";
  const btnAccent =
    "rounded-lg bg-[var(--accent)] px-3 py-1.5 text-sm font-semibold text-[#16181d] disabled:opacity-60";

  return (
    <div className="space-y-4 rounded-lg bg-[var(--surface)] p-4">
      <h3 className="font-display text-2xl font-semibold tracking-wide uppercase">
        Entrenadores
      </h3>
      <p className="text-sm text-[var(--dim)]">
        Aprueba cada registro y el entrenador recibe su código ENT- para
        clientes. El entrenador paga $119 al mes por cada cliente: cobra
        la app dentro de su servicio y te paga a ti $119 por cliente.
        Tú confirmas el pago por cliente y se activa por 30 días. Nadie
        queda gratis solo: si quieres darle gratis a alguno, márcalo tú
        a mano.
      </p>
      {error && <p className="font-semibold text-red-600">{error}</p>}
      {notice && <p className="font-semibold text-emerald-600">{notice}</p>}
      {apps.length === 0 ? (
        <p className="text-[var(--dim)]">
          No hay solicitudes de entrenadores.
        </p>
      ) : (
        <div className="space-y-3">
          {apps.map((a) => (
            <div
              key={a.id}
              className="space-y-2 rounded-lg bg-[var(--surface-alt)] p-3"
            >
              <p className="font-semibold">
                {a.name} · @{a.username}
              </p>
              <p className="text-sm text-[var(--dim)]">
                {a.email}
                {a.specialty ? ` · ${a.specialty}` : ""}
                {a.experienceYears > 0
                  ? ` · ${a.experienceYears} años de experiencia`
                  : ""}
                {a.city ? ` · ${a.city}` : ""}
              </p>
              <p className="text-sm">
                Estado:{" "}
                <strong>
                  {a.status === "aprobado"
                    ? "Aprobado"
                    : a.status === "rechazado"
                      ? "Rechazado"
                      : a.status === "pausado"
                        ? "Pausado"
                        : "Pendiente"}
                </strong>
                {a.code ? ` · Código ${a.code}` : ""}
                {a.freeForever ? " · Gratis de por vida" : ""}
              </p>
              {a.status === "aprobado" && (
                <div className="space-y-2 rounded-lg bg-[var(--surface)] p-3 text-sm">
                  <p className="font-semibold">
                    Cobro por cliente: {a.clientsPaid} pagado
                    {a.clientsPaid === 1 ? "" : "s"} · {a.clientsOverdue}{" "}
                    sin pagar · Te debe este mes: ${a.monthlyTotal}
                  </p>
                  {a.clients.length === 0 ? (
                    <p className="text-[var(--dim)]">
                      Todavía no tiene clientes ligados.
                    </p>
                  ) : (
                    <ul className="space-y-2">
                      {a.clients.map((c) => (
                        <li
                          key={c.accountId}
                          className="flex flex-wrap items-center gap-2"
                        >
                          <span className="font-semibold">
                            {c.name || c.username}
                          </span>
                          <span className="text-[var(--dim)]">
                            {c.paid
                              ? `Pagado hasta ${c.paidUntil ? new Date(c.paidUntil).toLocaleDateString("es-MX") : "—"}`
                              : c.paymentStatus === "vencido"
                                ? "Vencido"
                                : "Pendiente"}
                          </span>
                          {!c.paid && (
                            <button
                              type="button"
                              disabled={busyId != null}
                              onClick={() =>
                                void run(
                                  `pay-${a.id}-${c.accountId}`,
                                  () =>
                                    api.confirmTrainerClientPayment({
                                      token,
                                      trainerId: a.id,
                                      clientAccountId: c.accountId,
                                      method: "Transferencia",
                                    }),
                                  `Pago confirmado para ${c.name || c.username}: activo por 30 días.`,
                                )
                              }
                              className={btnAccent}
                            >
                              Confirmar pago $119
                            </button>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
              <div className="flex flex-wrap gap-2">
                {a.status !== "aprobado" && (
                  <button
                    type="button"
                    disabled={busyId != null}
                    onClick={() =>
                      void run(
                        `approve-${a.id}`,
                        () => api.approveTrainer({ token, trainerId: a.id }),
                        "Entrenador aprobado: ya tiene su código.",
                      )
                    }
                    className={btnAccent}
                  >
                    Aprobar
                  </button>
                )}
                {a.status === "pendiente" && (
                  <button
                    type="button"
                    disabled={busyId != null}
                    onClick={() =>
                      void run(`reject-${a.id}`, () =>
                        api.rejectTrainer({ token, trainerId: a.id }),
                      )
                    }
                    className={btn}
                  >
                    Rechazar
                  </button>
                )}
                {a.status === "aprobado" && (
                  <button
                    type="button"
                    disabled={busyId != null}
                    onClick={() =>
                      void run(`pause-${a.id}`, () =>
                        api.setTrainerStatus({
                          token,
                          trainerId: a.id,
                          status: "pausado",
                        }),
                      )
                    }
                    className={btn}
                  >
                    Pausar
                  </button>
                )}
                {a.status === "pausado" && (
                  <button
                    type="button"
                    disabled={busyId != null}
                    onClick={() =>
                      void run(`resume-${a.id}`, () =>
                        api.setTrainerStatus({
                          token,
                          trainerId: a.id,
                          status: "aprobado",
                        }),
                      )
                    }
                    className={btn}
                  >
                    Reanudar
                  </button>
                )}
                {a.status === "aprobado" && (
                  <button
                    type="button"
                    disabled={busyId != null}
                    onClick={() =>
                      void run(
                        `regen-${a.id}`,
                        () =>
                          api.regenerateTrainerCode({
                            token,
                            trainerId: a.id,
                          }),
                        "Código nuevo generado.",
                      )
                    }
                    className={btn}
                  >
                    Nuevo código
                  </button>
                )}
                {a.status === "aprobado" && (
                  <button
                    type="button"
                    disabled={busyId != null}
                    onClick={() =>
                      void run(
                        `free-${a.id}`,
                        () =>
                          api.setTrainerFreeForever({
                            token,
                            trainerId: a.id,
                            free: !a.freeForever,
                          }),
                        a.freeForever
                          ? "Ya no es gratis de por vida."
                          : "Marcado gratis de por vida.",
                      )
                    }
                    className={btn}
                  >
                    {a.freeForever ? "Quitar gratis" : "Gratis de por vida"}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
