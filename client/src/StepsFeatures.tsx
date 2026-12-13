// Pasos, calorías en vivo y reloj conectado (orden de Salvador
// 2026-12-13: «ponle contador de pasos y contador de calorías
// para que mande la notificación al reloj», una sola app con
// todas las apps dentro).
// 1) StepsCard: pedómetro con el sensor de movimiento del
//    teléfono (con la app abierta), meta editable, calorías y
//    distancia estimadas, historial de 7 días. Se guarda en el
//    teléfono y en el servidor para no perder pasos.
// 2) LiveCaloriesCard: consumidas / meta / restantes + quemadas
//    (pasos y actividades del reloj) y neto, en vivo.
// 3) ConnectWatchSection: Strava, Garmin y Fitbit. Si el
//    servicio aún no está activado en el servidor, el botón dice
//    «Próximamente: estamos activando la conexión».
// Honesto: con la app abierta cuenta pasos; no cuenta con la
// pantalla apagada. Los avisos llegan al reloj porque el reloj
// muestra los avisos del teléfono; no hay app de reloj.
import { useCallback, useEffect, useRef, useState } from "react";
import { api } from "./api";
import { localDateKey } from "./catalog";

function todayKey(): string {
  return localDateKey(new Date());
}

function fmt(n: number): string {
  return Math.round(n).toLocaleString("es-MX");
}

interface Connection {
  provider: string;
  label: string;
  configured: boolean;
  connected: boolean;
  athleteName: string;
  lastSyncAt: string | null;
}

interface StepsData {
  steps: number;
  goal: number;
  remindersOn: boolean;
  source: string;
  caloriesBurned: number;
  distanceKm: number;
  history: { date: string; steps: number; goal: number }[];
  connections: Connection[];
}

const LOCAL_KEY = "pasos-dia";

function loadLocalSteps(date: string): number {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (!raw) return 0;
    const parsed = JSON.parse(raw) as { date?: string; steps?: number };
    return parsed.date === date ? (parsed.steps ?? 0) : 0;
  } catch {
    return 0;
  }
}

function saveLocalSteps(date: string, steps: number): void {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify({ date, steps }));
  } catch {
    /* sin almacenamiento: el servidor guarda igual */
  }
}

/* ---------------- Contador de pasos ---------------- */

export function StepsCard({ token }: { token: string }) {
  const date = todayKey();
  const [data, setData] = useState<StepsData | null>(null);
  const [steps, setSteps] = useState<number>(() => loadLocalSteps(date));
  const [counting, setCounting] = useState(false);
  const [error, setError] = useState("");
  const [goalInput, setGoalInput] = useState("");
  const stepsRef = useRef(steps);
  const lastSyncRef = useRef(0);
  const goalNotifiedRef = useRef(false);

  const syncToServer = useCallback(
    (value: number) => {
      api
        .saveSteps({ token, date, steps: value, source: "telefono" })
        .then((res) => {
          if (res.steps > stepsRef.current) {
            stepsRef.current = res.steps;
            setSteps(res.steps);
            saveLocalSteps(date, res.steps);
          }
          if (res.justReached && !goalNotifiedRef.current) {
            goalNotifiedRef.current = true;
            if (
              "Notification" in window &&
              Notification.permission === "granted"
            ) {
              new Notification("¡Meta de pasos cumplida! 🎉", {
                body: `Llegaste a ${fmt(res.steps)} pasos hoy.`,
              });
            }
          }
          window.dispatchEvent(new Event("steps-saved"));
        })
        .catch(() => {});
    },
    [token, date],
  );

  useEffect(() => {
    api
      .getSteps({ token, date })
      .then((res) => {
        setData(res as StepsData);
        const merged = Math.max(res.steps, loadLocalSteps(date));
        stepsRef.current = merged;
        setSteps(merged);
        saveLocalSteps(date, merged);
        if (merged > res.steps) syncToServer(merged);
        if (merged >= res.goal) goalNotifiedRef.current = true;
      })
      .catch(() => {});
  }, [token, date, syncToServer]);

  // Pedómetro: picos de aceleración al caminar, con pausa mínima
  // entre pasos para no contar el mismo paso dos veces.
  useEffect(() => {
    if (!counting) return;
    let lastPeak = 0;
    let smoothed = 9.8;
    let above = false;
    const onMotion = (ev: DeviceMotionEvent) => {
      const a = ev.accelerationIncludingGravity;
      if (!a || a.x == null || a.y == null || a.z == null) return;
      const mag = Math.sqrt(a.x * a.x + a.y * a.y + a.z * a.z);
      smoothed = smoothed * 0.8 + mag * 0.2;
      const now = Date.now();
      if (smoothed > 11.2 && !above && now - lastPeak > 300) {
        above = true;
        lastPeak = now;
        stepsRef.current += 1;
        setSteps(stepsRef.current);
        saveLocalSteps(date, stepsRef.current);
        if (now - lastSyncRef.current > 15000) {
          lastSyncRef.current = now;
          syncToServer(stepsRef.current);
        }
      } else if (smoothed < 10.2) {
        above = false;
      }
    };
    window.addEventListener("devicemotion", onMotion);
    const onHide = () => {
      if (document.visibilityState === "hidden") {
        syncToServer(stepsRef.current);
      }
    };
    document.addEventListener("visibilitychange", onHide);
    return () => {
      window.removeEventListener("devicemotion", onMotion);
      document.removeEventListener("visibilitychange", onHide);
      syncToServer(stepsRef.current);
    };
  }, [counting, date, syncToServer]);

  const activate = async () => {
    setError("");
    try {
      const DME = window.DeviceMotionEvent as unknown as {
        requestPermission?: () => Promise<string>;
      };
      if (DME && typeof DME.requestPermission === "function") {
        const res = await DME.requestPermission();
        if (res !== "granted") {
          setError(
            "Sin permiso del sensor no puedo contar pasos. Actívalo en los ajustes de tu teléfono.",
          );
          return;
        }
      }
      if ("Notification" in window && Notification.permission === "default") {
        void Notification.requestPermission();
      }
      setCounting(true);
    } catch {
      setError("Tu teléfono no dejó usar el sensor de movimiento.");
    }
  };

  if (!data) return null;
  const goal = data.goal;
  const pct = Math.min(100, Math.round((steps / Math.max(1, goal)) * 100));
  const kcal =
    steps > 0 && data.steps > 0
      ? Math.round((data.caloriesBurned / data.steps) * steps)
      : data.caloriesBurned;
  const distanceKm = Math.round(steps * 0.75) / 1000;

  return (
    <section aria-label="Tus pasos de hoy" className="rounded-xl bg-[var(--surface)] p-5">
      <h2 className="font-display text-3xl font-semibold tracking-wide uppercase">
        Tus pasos de hoy 👟
      </h2>
      <p className="mt-2 text-6xl font-bold">
        {fmt(steps)}
        <span className="ml-2 text-xl font-semibold text-[var(--dim)]">
          de {fmt(goal)}
        </span>
      </p>
      <div className="mt-3 h-4 overflow-hidden rounded-full bg-[var(--surface-alt)]">
        <div
          className="h-full rounded-full bg-[var(--accent)] transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="mt-2 text-[var(--dim)]">
        {steps >= goal
          ? "¡Meta cumplida! 🎉"
          : `Te faltan ${fmt(goal - steps)} pasos.`}{" "}
        Quemaste unas {fmt(kcal)} kcal caminando · {distanceKm.toFixed(2)} km
        (estimado).
      </p>
      <button
        type="button"
        onClick={() => (counting ? setCounting(false) : void activate())}
        className={`font-display mt-4 w-full rounded-lg py-3 text-2xl font-bold tracking-wide uppercase ${
          counting
            ? "bg-[var(--surface-alt)] text-[var(--text)]"
            : "bg-[var(--accent)] text-[#16181d]"
        }`}
      >
        {counting ? "Contando pasos… tocar para parar" : "Activar contador de pasos"}
      </button>
      {error && <p className="mt-2 text-[var(--dim)]">{error}</p>}
      <p className="mt-3 text-sm text-[var(--dim)]">
        Con la app abierta cuenta tus pasos; si tu reloj está conectado, se
        sincroniza solo. Si tu reloj recibe avisos de tu teléfono, estos
        también le llegan.
      </p>
      <div className="mt-4 flex flex-wrap items-end gap-2">
        <label className="text-sm">
          Mi meta diaria
          <input
            inputMode="numeric"
            value={goalInput}
            onChange={(e) => setGoalInput(e.target.value.replace(/\D/g, ""))}
            placeholder={String(goal)}
            className="mt-1 block w-28 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2"
          />
        </label>
        <button
          type="button"
          className="rounded-lg bg-[var(--surface-alt)] px-4 py-2 font-semibold"
          onClick={() => {
            const g = Number(goalInput);
            if (g >= 1000 && g <= 50000) {
              api
                .setStepGoal({ token, goal: g, date })
                .then(() => {
                  setData({ ...data, goal: g });
                  setGoalInput("");
                })
                .catch(() => {});
            }
          }}
        >
          Guardar meta
        </button>
        <label className="ml-auto flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={data.remindersOn}
            onChange={(e) => {
              const on = e.target.checked;
              setData({ ...data, remindersOn: on });
              api.setStepReminders({ token, on }).catch(() => {});
            }}
          />
          Avisos de pasos (meta, 20:00 y resumen)
        </label>
      </div>
      {data.history.length > 1 && (
        <div className="mt-4 flex items-end gap-2" aria-label="Pasos de la semana">
          {data.history.map((h) => (
            <div key={h.date} className="flex-1 text-center">
              <div
                className="mx-auto w-full rounded-t bg-[var(--accent)]"
                style={{
                  height: `${Math.max(4, Math.min(64, (h.steps / Math.max(1, h.goal)) * 64))}px`,
                  opacity: h.date === date ? 1 : 0.45,
                }}
              />
              <p className="mt-1 text-xs text-[var(--dim)]">
                {h.date.slice(8)}/{h.date.slice(5, 7)}
              </p>
              <p className="text-xs font-semibold">{fmt(h.steps)}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

/* ---------------- Calorías en vivo ---------------- */

interface DayCalories {
  consumed: number;
  target: number | null;
  remaining: number | null;
  burned: number;
  burnedSteps: number;
  burnedActivities: number;
  steps: number;
  net: number;
  activities: {
    provider: string;
    type: string;
    name: string;
    distanceKm: number;
    calories: number;
  }[];
}

export function LiveCaloriesCard({ token }: { token: string }) {
  const date = todayKey();
  const [data, setData] = useState<DayCalories | null>(null);
  const load = useCallback(() => {
    api
      .getDayCalories({ token, date })
      .then((res) => setData(res as DayCalories))
      .catch(() => {});
  }, [token, date]);
  useEffect(() => {
    load();
    window.addEventListener("foodlog-saved", load);
    window.addEventListener("steps-saved", load);
    return () => {
      window.removeEventListener("foodlog-saved", load);
      window.removeEventListener("steps-saved", load);
    };
  }, [load]);
  if (!data) return null;
  return (
    <section aria-label="Tus calorías de hoy" className="rounded-xl bg-[var(--surface)] p-5">
      <h2 className="font-display text-3xl font-semibold tracking-wide uppercase">
        Tus calorías de hoy 🔥
      </h2>
      <div className="mt-4 grid grid-cols-2 gap-3 text-center sm:grid-cols-4">
        <div className="rounded-lg bg-[var(--surface-alt)] p-3">
          <p className="text-3xl font-bold">{fmt(data.consumed)}</p>
          <p className="text-sm text-[var(--dim)]">comidas (kcal)</p>
        </div>
        <div className="rounded-lg bg-[var(--surface-alt)] p-3">
          <p className="text-3xl font-bold">
            {data.target != null ? fmt(data.target) : "—"}
          </p>
          <p className="text-sm text-[var(--dim)]">tu meta</p>
        </div>
        <div className="rounded-lg bg-[var(--surface-alt)] p-3">
          <p className="text-3xl font-bold">{fmt(data.burned)}</p>
          <p className="text-sm text-[var(--dim)]">
            quemadas ({fmt(data.burnedSteps)} pasos
            {data.burnedActivities > 0
              ? ` + ${fmt(data.burnedActivities)} reloj`
              : ""}
            )
          </p>
        </div>
        <div className="rounded-lg bg-[var(--surface-alt)] p-3">
          <p className="text-3xl font-bold">
            {data.remaining != null ? fmt(data.remaining) : fmt(data.net)}
          </p>
          <p className="text-sm text-[var(--dim)]">
            {data.remaining != null ? "te quedan hoy" : "neto del día"}
          </p>
        </div>
      </div>
      {data.activities.length > 0 && (
        <ul className="mt-3 space-y-1 text-sm text-[var(--dim)]">
          {data.activities.map((a, i) => (
            <li key={i}>
              ⌚ {a.name || a.type} · {a.distanceKm.toFixed(2)} km ·{" "}
              {fmt(a.calories)} kcal ({a.provider})
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/* ---------------- Conectar mi reloj ---------------- */

export function ConnectWatchSection({ token }: { token: string }) {
  const date = todayKey();
  const [connections, setConnections] = useState<Connection[] | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState("");

  const load = useCallback(() => {
    api
      .getSteps({ token, date })
      .then((res) => setConnections((res as StepsData).connections))
      .catch(() => {});
  }, [token, date]);

  useEffect(() => {
    load();
    const params = new URLSearchParams(window.location.search);
    const reloj = params.get("reloj");
    const servicio = params.get("servicio") ?? "";
    if (reloj === "conectado") {
      setMessage(
        `¡${servicio} conectado! Toca «Sincronizar ahora» para traer tus actividades.`,
      );
    } else if (reloj === "proximamente") {
      setMessage("Próximamente: estamos activando la conexión.");
    } else if (reloj === "cancelado") {
      setMessage("Conexión cancelada. Puedes intentarlo cuando quieras.");
    } else if (reloj === "error") {
      setMessage("Algo salió mal al conectar. Inténtalo de nuevo.");
    }
    if (reloj) {
      params.delete("reloj");
      params.delete("servicio");
      const qs = params.toString();
      window.history.replaceState(
        null,
        "",
        window.location.pathname + (qs ? `?${qs}` : ""),
      );
    }
  }, [load]);

  if (!connections) return null;
  return (
    <section aria-label="Conectar mi reloj" className="rounded-xl bg-[var(--surface)] p-5">
      <h2 className="font-display text-3xl font-semibold tracking-wide uppercase">
        Conectar mi reloj ⌚
      </h2>
      <p className="mt-1 text-[var(--dim)]">
        Conecta la cuenta de tu reloj y tus actividades y calorías llegan
        solas a tu registro. Si tu reloj recibe avisos de tu teléfono, los
        avisos de pasos también le llegan.
      </p>
      {message && <p className="mt-2 font-semibold">{message}</p>}
      <div className="mt-4 space-y-3">
        {connections.map((c) => (
          <div
            key={c.provider}
            className="flex flex-wrap items-center gap-3 rounded-lg bg-[var(--surface-alt)] p-3"
          >
            <div className="min-w-32">
              <p className="text-lg font-bold">{c.label}</p>
              <p className="text-sm text-[var(--dim)]">
                {c.connected
                  ? `Conectado${c.athleteName ? ` · ${c.athleteName}` : ""}`
                  : c.configured
                    ? "Sin conectar"
                    : "Próximamente: estamos activando la conexión"}
              </p>
            </div>
            {c.connected ? (
              <>
                <button
                  type="button"
                  disabled={busy === c.provider}
                  className="rounded-lg bg-[var(--accent)] px-4 py-2 font-semibold text-[#16181d]"
                  onClick={() => {
                    setBusy(c.provider);
                    api
                      .syncConnected({ token, provider: c.provider, date })
                      .then((res) => {
                        setMessage(res.message);
                        setConnections(res.connections as Connection[]);
                        window.dispatchEvent(new Event("steps-saved"));
                      })
                      .catch((err: Error) => setMessage(err.message))
                      .finally(() => setBusy(""));
                  }}
                >
                  {busy === c.provider ? "Sincronizando…" : "Sincronizar ahora"}
                </button>
                <button
                  type="button"
                  className="rounded-lg px-3 py-2 font-semibold text-[var(--dim)]"
                  onClick={() => {
                    api
                      .disconnectProvider({ token, provider: c.provider })
                      .then((res) =>
                        setConnections(res.connections as Connection[]),
                      )
                      .catch(() => {});
                  }}
                >
                  Desconectar
                </button>
              </>
            ) : (
              <a
                href={`/api/connect/${c.provider}?token=${encodeURIComponent(token)}`}
                className="rounded-lg bg-[var(--accent)] px-4 py-2 font-semibold text-[#16181d]"
              >
                Conectar {c.label}
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
