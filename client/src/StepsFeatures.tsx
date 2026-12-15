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
// 3) ConnectWatchSection: QR primero (orden Salvador 2026-12-14:
//    conectar con QR, no pedir archivos). Escáner cámara del QR del
//    reloj/caja, QR propio de emparejamiento y Bluetooth Web donde
//    el navegador lo permite. Da Fit: su QR solo descarga su app y
//    empareja por Bluetooth dentro de Da Fit; iPhone/Safari bloquea
//    Bluetooth Web, así que ahí el toque abre Da Fit. Archivos solo
//    como respaldo plegado. Strava fuera porque cobra.
// Honesto: en la página cuenta con la app abierta; el modo
// «Conteo todo el día» (stepKeepAlive.ts: audio silencioso en
// bucle + Media Session + Wake Lock con la página visible) hace
// el máximo esfuerzo para seguir contando con la pantalla
// apagada, sin garantía: el sistema puede dormir la página
// igual, sobre todo en iPhone. Con la app de la tienda (Android,
// servicio nativo) contará también cerrada. Los avisos llegan al
// reloj porque el reloj muestra los avisos del teléfono; no hay
// app de reloj. Al volver, si hay reloj conectado
// (Google Health/Polar), se sincroniza solo para completar el día.
import { useCallback, useEffect, useRef, useState } from "react";
import { api } from "./api";
import { qrModules } from "./qr";
import { localDateKey } from "./catalog";
import {
  STEP_ALL_DAY_KEY,
  STEP_COUNTER_KEY,
  startStepKeepAlive,
  type StepKeepAliveHandle,
} from "./stepKeepAlive";

function todayKey(): string {
  return localDateKey(new Date());
}

function fmt(n: number): string {
  return Math.round(n).toLocaleString("es-MX");
}

interface Connection {
  provider: string;
  label: string;
  note?: string;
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

function loadFlag(key: string): boolean {
  try {
    return localStorage.getItem(key) === "1";
  } catch {
    return false;
  }
}

function saveFlag(key: string, on: boolean): void {
  try {
    localStorage.setItem(key, on ? "1" : "0");
  } catch {
    /* sin almacenamiento: la preferencia no se recuerda */
  }
}

// Cuerpo exacto que espera POST /actions, igual que api.saveSteps.
function saveStepsBody(token: string, date: string, steps: number): string {
  return JSON.stringify({
    action: "saveSteps",
    args: { token, date, steps, source: "telefono" },
  });
}

// Último envío con la página cerrándose: sendBeacon sobrevive a
// pagehide/beforeunload donde un fetch normal se cancela.
function beaconSteps(token: string, date: string, steps: number): void {
  if (steps <= 0) return;
  try {
    const blob = new Blob([saveStepsBody(token, date, steps)], {
      type: "application/json",
    });
    navigator.sendBeacon("/actions", blob);
  } catch {
    /* sin beacon: quedan el guardado local y la próxima apertura */
  }
}

// Pasos pendientes para el service worker: si la página muere sin
// sincronizar, el Periodic Background Sync (public/sw.js) manda
// este mismo cuerpo a /actions cuando el sistema lo despierte.
// Solo sincroniza pasos ya guardados; nunca cuenta pasos. El
// servidor fusiona con max, así que reenviar es inofensivo. El
// nombre del caché debe coincidir con PASOS_CACHE en sw.js.
const PASOS_CACHE = "eyn-pasos-pendientes-v1";
const PASOS_CACHE_KEY = "/__pasos_pendientes__";

function stashPendingSteps(token: string, date: string, steps: number): void {
  if (steps <= 0 || !("caches" in window)) return;
  void caches
    .open(PASOS_CACHE)
    .then((cache) =>
      cache.put(
        PASOS_CACHE_KEY,
        new Response(saveStepsBody(token, date, steps), {
          headers: { "Content-Type": "application/json" },
        }),
      ),
    )
    .catch(() => {});
}

function clearPendingSteps(): void {
  if (!("caches" in window)) return;
  void caches
    .open(PASOS_CACHE)
    .then((cache) => cache.delete(PASOS_CACHE_KEY))
    .catch(() => {});
}

// Registra el Periodic Background Sync si el service worker ya
// existe (public/sw.js, registrado en main.tsx), el navegador lo
// soporta y el permiso está concedido. Si no, no pasa nada: el
// resto de sincronizaciones cubre el día a día.
async function registerPeriodicStepSync(): Promise<void> {
  try {
    if (!("serviceWorker" in navigator)) return;
    const registration = (await navigator.serviceWorker.ready) as
      | ServiceWorkerRegistration
      | undefined;
    const periodicSync = (
      registration as unknown as {
        periodicSync?: {
          register: (
            tag: string,
            options: { minInterval: number },
          ) => Promise<void>;
        };
      }
    )?.periodicSync;
    if (!periodicSync) return;
    const status = await navigator.permissions.query({
      name: "periodic-background-sync" as PermissionName,
    });
    if (status.state !== "granted") return;
    await periodicSync.register("sincronizar-pasos", {
      minInterval: 60 * 60 * 1000,
    });
  } catch {
    /* sin permiso o sin soporte: se sigue sin él */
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
  // «Conteo todo el día»: wanted = preferencia guardada (puede
  // estar esperando un toque para reanudar, porque el audio exige
  // gesto); active = audio/Media Session corriendo ahora.
  const [allDayWanted, setAllDayWanted] = useState<boolean>(() =>
    loadFlag(STEP_ALL_DAY_KEY),
  );
  const [allDayActive, setAllDayActive] = useState(false);
  const stepsRef = useRef(steps);
  const lastSyncRef = useRef(0);
  const goalNotifiedRef = useRef(false);
  const keepAliveRef = useRef<StepKeepAliveHandle | null>(null);
  const connectedWatchRef = useRef<string[]>([]);
  const watchFillDoneRef = useRef(false);
  const watchFillBusyRef = useRef(false);
  const hiddenAtRef = useRef(0);

  const syncToServer = useCallback(
    (value: number) => {
      // Deja el envío pendiente para el service worker por si la
      // página muere antes de que el fetch termine; al confirmar
      // el servidor, se limpia.
      stashPendingSteps(token, date, value);
      api
        .saveSteps({ token, date, steps: value, source: "telefono" })
        .then((res) => {
          if (stepsRef.current <= value) clearPendingSteps();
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

  // Trae los pasos del servidor y fusiona con los locales (max):
  // nunca se pierde lo contado sin conexión ni lo que trajo el
  // reloj o la app Android.
  const loadFromServer = useCallback(async () => {
    try {
      const res = (await api.getSteps({ token, date })) as StepsData;
      setData(res);
      connectedWatchRef.current = res.connections
        .filter(
          (c) =>
            c.connected && (c.provider === "googlehealth" || c.provider === "polar"),
        )
        .map((c) => c.provider);
      const merged = Math.max(
        res.steps,
        loadLocalSteps(date),
        stepsRef.current,
      );
      stepsRef.current = merged;
      setSteps(merged);
      saveLocalSteps(date, merged);
      if (merged > res.steps) syncToServer(merged);
      if (merged >= res.goal) goalNotifiedRef.current = true;
      return res;
    } catch {
      return null;
    }
  }, [token, date, syncToServer]);

  // Relleno al volver: si hay reloj conectado (Google Health/Polar),
  // sincroniza solo para completar el día y refresca los pasos.
  // Sin conexión, nada. Una vez por apertura (y otra si la app
  // estuvo oculta un rato y vuelve).
  const fillFromWatch = useCallback(async () => {
    const providers = connectedWatchRef.current;
    if (providers.length === 0 || watchFillBusyRef.current) return;
    watchFillBusyRef.current = true;
    try {
      for (const provider of providers) {
        try {
          await api.syncConnected({ token, provider, date });
        } catch {
          /* ese servicio falló: se sigue con el resto */
        }
      }
      await loadFromServer();
      window.dispatchEvent(new Event("steps-saved"));
    } finally {
      watchFillBusyRef.current = false;
    }
  }, [token, date, loadFromServer]);

  useEffect(() => {
    void loadFromServer().then(() => {
      if (!watchFillDoneRef.current) {
        watchFillDoneRef.current = true;
        void fillFromWatch();
      }
    });
  }, [loadFromServer, fillFromWatch]);

  // Arranca el pedómetro. En iOS el permiso de movimiento exige
  // gesto: si requestPermission existe, solo se pide desde el
  // toque del usuario (manual); la reactivación automática no lo
  // llama y deja el botón visible, sin romper nada.
  const startCounting = useCallback(
    async (manual: boolean): Promise<boolean> => {
      setError("");
      try {
        const DME = window.DeviceMotionEvent as unknown as
          | { requestPermission?: () => Promise<string> }
          | undefined;
        if (!DME) {
          if (manual) {
            setError("Este aparato no tiene sensor de movimiento para contar pasos.");
          }
          return false;
        }
        if (typeof DME.requestPermission === "function") {
          if (!manual) return false;
          const res = await DME.requestPermission();
          if (res !== "granted") {
            setError(
              "Sin permiso del sensor no puedo contar pasos. Actívalo en los ajustes de tu teléfono.",
            );
            return false;
          }
        }
        if (
          manual &&
          "Notification" in window &&
          Notification.permission === "default"
        ) {
          void Notification.requestPermission();
        }
        saveFlag(STEP_COUNTER_KEY, true);
        setCounting(true);
        return true;
      } catch {
        if (manual) {
          setError("Tu teléfono no dejó usar el sensor de movimiento.");
        }
        return false;
      }
    },
    [],
  );

  // Si el usuario ya activó el contador una vez, se reactiva solo
  // al volver a abrir la app (donde el permiso no exige gesto).
  useEffect(() => {
    if (loadFlag(STEP_COUNTER_KEY)) void startCounting(false);
  }, [startCounting]);

  const stopKeepAlive = useCallback(() => {
    keepAliveRef.current?.stop();
    keepAliveRef.current = null;
    setAllDayActive(false);
  }, []);

  // Referencias estables para los controles play/pause del
  // sistema (Media Session), que se registran una sola vez.
  const allDayActionsRef = useRef<{
    start: () => void;
    pause: () => void;
  }>({ start: () => {}, pause: () => {} });

  const startAllDay = useCallback(() => {
    if (keepAliveRef.current) return;
    // El audio arranca dentro del gesto del usuario (el clic o el
    // play del sistema); si se esperara a un await, el navegador
    // lo bloquearía.
    keepAliveRef.current = startStepKeepAlive({
      onPlay: () => allDayActionsRef.current.start(),
      onPause: () => allDayActionsRef.current.pause(),
    });
    setAllDayWanted(true);
    setAllDayActive(true);
    saveFlag(STEP_ALL_DAY_KEY, true);
    void startCounting(true).then((ok) => {
      if (!ok) {
        // Sin sensor no hay conteo que mantener vivo.
        stopKeepAlive();
        setAllDayWanted(false);
        saveFlag(STEP_ALL_DAY_KEY, false);
      }
    });
  }, [startCounting, stopKeepAlive]);

  // Pausa desde los controles del sistema: para el audio y el
  // conteo, pero la preferencia queda guardada y la tarjeta
  // ofrece «Reanudar conteo todo el día» con un toque.
  const pauseAllDay = useCallback(() => {
    stopKeepAlive();
    setCounting(false);
    saveFlag(STEP_COUNTER_KEY, false);
    syncToServer(stepsRef.current);
  }, [stopKeepAlive, syncToServer]);

  const stopAllDay = useCallback(() => {
    stopKeepAlive();
    setAllDayWanted(false);
    saveFlag(STEP_ALL_DAY_KEY, false);
    setCounting(false);
    saveFlag(STEP_COUNTER_KEY, false);
    syncToServer(stepsRef.current);
  }, [stopKeepAlive, syncToServer]);

  allDayActionsRef.current = { start: startAllDay, pause: pauseAllDay };

  // Al desmontar la tarjeta se apaga el audio silencioso.
  useEffect(
    () => () => {
      keepAliveRef.current?.stop();
      keepAliveRef.current = null;
    },
    [],
  );

  // Que no se pierda nada: al ocultar o cerrarse la página se
  // manda el último conteo con sendBeacon (sobrevive al cierre);
  // al volver visible o recuperar conexión se resincroniza y se
  // fusiona con el servidor (max), con relleno del reloj si la
  // app estuvo oculta más de 5 minutos.
  useEffect(() => {
    const flush = () => {
      stashPendingSteps(token, date, stepsRef.current);
      beaconSteps(token, date, stepsRef.current);
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        hiddenAtRef.current = Date.now();
        flush();
        syncToServer(stepsRef.current);
      } else {
        const hiddenFor = hiddenAtRef.current
          ? Date.now() - hiddenAtRef.current
          : 0;
        hiddenAtRef.current = 0;
        if (hiddenFor > 5 * 60 * 1000) {
          void fillFromWatch().then(() => loadFromServer());
        } else {
          void loadFromServer();
        }
        if (stepsRef.current > 0) syncToServer(stepsRef.current);
      }
    };
    const onOnline = () => {
      void loadFromServer();
      if (stepsRef.current > 0) syncToServer(stepsRef.current);
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", flush);
    window.addEventListener("beforeunload", flush);
    window.addEventListener("online", onOnline);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", flush);
      window.removeEventListener("beforeunload", flush);
      window.removeEventListener("online", onOnline);
    };
  }, [token, date, syncToServer, loadFromServer, fillFromWatch]);

  // Periodic Background Sync (solo sincronizar pasos guardados,
  // no contar): se registra al empezar a contar, protegido; si el
  // navegador no lo soporta o no hay permiso, no pasa nada.
  useEffect(() => {
    if (counting) void registerPeriodicStepSync();
  }, [counting]);

  // En «Conteo todo el día» se sincroniza cada 60 s aunque no se
  // den pasos nuevos (además del guardado local en cada paso y la
  // sincronización cada 15 s caminando).
  useEffect(() => {
    if (!allDayActive) return;
    const id = window.setInterval(() => {
      if (stepsRef.current > 0) syncToServer(stepsRef.current);
    }, 60000);
    return () => window.clearInterval(id);
  }, [allDayActive, syncToServer]);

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
    return () => {
      window.removeEventListener("devicemotion", onMotion);
      syncToServer(stepsRef.current);
    };
  }, [counting, date, syncToServer]);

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
        onClick={() =>
          counting ? stopAllDay() : void startCounting(true)
        }
        className={`font-display mt-4 w-full rounded-lg py-3 text-2xl font-bold tracking-wide uppercase ${
          counting
            ? "bg-[var(--surface-alt)] text-[var(--text)]"
            : "bg-[var(--accent)] text-[#16181d]"
        }`}
      >
        {counting ? "Contando pasos… tocar para parar" : "Activar contador de pasos"}
      </button>
      <button
        type="button"
        onClick={() => (allDayActive ? stopAllDay() : startAllDay())}
        className={`font-display mt-2 w-full rounded-lg py-3 text-2xl font-bold tracking-wide uppercase ${
          allDayActive
            ? "bg-[var(--surface-alt)] text-[var(--text)]"
            : "border-2 border-[var(--accent)] text-[var(--text)]"
        }`}
      >
        {allDayActive
          ? "Conteo todo el día activo… tocar para detener"
          : allDayWanted
            ? "Reanudar conteo todo el día"
            : "Conteo todo el día"}
      </button>
      <p className="mt-1 text-sm text-[var(--dim)]">
        «Conteo todo el día» gasta más batería: deja un audio silencioso
        sonando para que el teléfono no duerma la página y siga contando.
      </p>
      {/Android/i.test(navigator.userAgent) && (
        <a
          href={`intent://pasos#Intent;scheme=ejercicioynutricion;package=com.ejercicioynutricion.app;S.token=${encodeURIComponent(token)};end`}
          className="font-display mt-2 block w-full rounded-lg bg-[var(--surface-alt)] py-3 text-center text-2xl font-bold tracking-wide uppercase"
        >
          Contar pasos aunque cierre la app
        </a>
      )}
      {error && <p className="mt-2 text-[var(--dim)]">{error}</p>}
      <p className="mt-3 text-sm text-[var(--dim)]">
        Activa Conteo todo el día y cuenta aunque cierres la pantalla; en
        iPhone, con tu reloj conectado se completa solo. Con la app de la
        tienda contará también cerrada; en la página cuenta con la app
        abierta. Si tu reloj está conectado, se sincroniza solo, y si
        recibe avisos de tu teléfono, estos también le llegan.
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


/* -------- Importar Apple Health / Health Connect -------- */
// Apple Health y Health Connect no dejan que una página web lea
// el reloj directo: eso solo lo hace una app nativa. La vía
// gratuita real en web es importar el archivo exportado.
function addImported(map: Map<string, number>, date: string, steps: number) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(steps) || steps <= 0) return;
  map.set(date, (map.get(date) ?? 0) + Math.round(steps));
}

function importedDate(raw: unknown): string {
  const value = String(raw ?? "").trim();
  const iso = value.match(/\d{4}-\d{2}-\d{2}/)?.[0];
  if (iso) return iso;
  const compact = value.match(/^(20\d{2})(\d{2})(\d{2})(?:\D|$)/);
  if (compact) return `${compact[1]}-${compact[2]}-${compact[3]}`;
  const slash = value.match(/(\d{1,2})[/-](\d{1,2})[/-](20\d{2})/);
  if (slash) {
    return `${slash[3]}-${slash[2].padStart(2, "0")}-${slash[1].padStart(2, "0")}`;
  }
  const epoch = Number(value);
  if (Number.isFinite(epoch) && epoch > 946684800) {
    const ms = epoch > 100000000000 ? epoch : epoch * 1000;
    const d = new Date(ms);
    if (!Number.isNaN(d.getTime())) return localDateKey(d);
  }
  return "";
}

function importedSteps(o: Record<string, unknown>): number {
  for (const key of [
    "totalSteps",
    "total_steps",
    "dailySteps",
    "daily_steps",
    "stepTotal",
    "stepsTotal",
    "steps",
    "stepCount",
    "step_count",
    "stepNum",
    "step_num",
    "count",
  ]) {
    const value = Number(o[key]);
    if (Number.isFinite(value) && value > 0) return value;
  }
  return 0;
}

export function parseHealthFile(text: string): Map<string, number> {
  const out = new Map<string, number>();
  // Apple Health export.xml
  if (text.includes("HKQuantityTypeIdentifierStepCount")) {
    for (const tag of text.match(/<Record\b[^>]*>/g) ?? []) {
      if (!tag.includes("HKQuantityTypeIdentifierStepCount")) continue;
      const date = tag.match(/\bstartDate="(\d{4}-\d{2}-\d{2})/)?.[1] ?? "";
      const value = Number(tag.match(/\bvalue="([\d.]+)"/)?.[1] ?? 0);
      addImported(out, date, value);
    }
    return out;
  }
  // JSON genérico (Health Connect / Google Fit / otros)
  if (/^\s*[\[{]/.test(text)) {
    const seen = new Set<unknown>();
    const walk = (node: unknown) => {
      if (!node || typeof node !== "object" || seen.has(node)) return;
      seen.add(node);
      if (Array.isArray(node)) return node.forEach(walk);
      const o = node as Record<string, unknown>;
      const date = importedDate(
        o.date ?? o.startDate ?? o.start_time ?? o.day ?? o.timestamp ?? o.time ?? o.createTime ?? "",
      );
      const steps = importedSteps(o);
      const type = String(o.type ?? o.dataType ?? o.metric ?? "").toLowerCase();
      if (date && steps > 0 && (!type || type.includes("step") || type.includes("paso"))) {
        // En JSON diario el valor ya es total del día: se queda el mayor.
        out.set(date, Math.max(out.get(date) ?? 0, Math.round(steps)));
      }
      Object.values(o).forEach(walk);
    };
    walk(JSON.parse(text) as unknown);
    return out;
  }
  // CSV con columnas fecha/date y pasos/steps
  const lines = text.split(/\r?\n/).filter((l) => l.trim());
  if (lines.length < 2) return out;
  const split = (line: string) =>
    line.split(/[;,\t]/).map((v) => v.trim().replace(/^"|"$/g, ""));
  const headers = split(lines[0]).map((h) => h.toLowerCase());
  const dateIdx = headers.findIndex((h) => /fecha|date|day|día|dia/.test(h));
  const stepsIdx = headers.findIndex((h) => /pasos|steps|step count|step_count/.test(h));
  if (dateIdx < 0 || stepsIdx < 0) {
    // Da Fit (.txt): líneas/registros con fecha y pasos. Se toma el
    // mayor por día para no sumar el total diario con sus muestras.
    for (const line of lines) {
      const date = importedDate(line);
      if (!date) continue;
      const match = line.match(
        /(?:total[_ ]?steps|daily[_ ]?steps|step[_ ]?(?:count|total|num)|steps|pasos)\D{0,12}([\d,]+)/i,
      );
      const steps = Number(match?.[1]?.replace(/,/g, "") ?? 0);
      if (steps > 0) out.set(date, Math.max(out.get(date) ?? 0, Math.round(steps)));
    }
    return out;
  }
  for (const line of lines.slice(1)) {
    const cols = split(line);
    let date = cols[dateIdx]?.match(/\d{4}-\d{2}-\d{2}/)?.[0] ?? "";
    if (!date) {
      const m = cols[dateIdx]?.match(/(\d{1,2})[/-](\d{1,2})[/-](\d{4})/);
      if (m) date = `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
    }
    const steps = Number(String(cols[stepsIdx] ?? "").replace(/[^\d.]/g, ""));
    if (date && steps > 0) out.set(date, Math.max(out.get(date) ?? 0, Math.round(steps)));
  }
  return out;
}

async function readHealthFile(file: File): Promise<string> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const isZip =
    bytes.length > 4 && bytes[0] === 0x50 && bytes[1] === 0x4b;
  if (!isZip) return new TextDecoder().decode(bytes);

  // ZIP mínimo (Da Fit): lee el directorio central y descomprime
  // solo .txt/.json/.csv/.xml con DecompressionStream del navegador.
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let eocd = -1;
  for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new Error("Ese ZIP no se pudo leer.");
  const count = view.getUint16(eocd + 10, true);
  let offset = view.getUint32(eocd + 16, true);
  const texts: string[] = [];
  for (let i = 0; i < count; i++) {
    if (view.getUint32(offset, true) !== 0x02014b50) break;
    const method = view.getUint16(offset + 10, true);
    const compressedSize = view.getUint32(offset + 20, true);
    const nameLength = view.getUint16(offset + 28, true);
    const extraLength = view.getUint16(offset + 30, true);
    const commentLength = view.getUint16(offset + 32, true);
    const localOffset = view.getUint32(offset + 42, true);
    const name = new TextDecoder().decode(
      bytes.subarray(offset + 46, offset + 46 + nameLength),
    );
    offset += 46 + nameLength + extraLength + commentLength;
    if (!/\.(txt|json|csv|xml)$/i.test(name)) continue;
    const localNameLength = view.getUint16(localOffset + 26, true);
    const localExtraLength = view.getUint16(localOffset + 28, true);
    const start = localOffset + 30 + localNameLength + localExtraLength;
    const compressed = bytes.subarray(start, start + compressedSize);
    if (method === 0) {
      texts.push(new TextDecoder().decode(compressed));
    } else if (method === 8) {
      const stream = new Blob([compressed as BlobPart])
        .stream()
        .pipeThrough(new DecompressionStream("deflate-raw"));
      texts.push(await new Response(stream).text());
    }
  }
  if (texts.length === 0) throw new Error("El ZIP no trae archivo de salud legible.");
  return texts.join("\n");
}

/* ---------------- Conectar mi reloj ---------------- */


const PAIRED_WATCH_KEY = "reloj-emparejado-qr";
const DA_FIT_APP_STORE = "https://apps.apple.com/mx/app/da-fit/id1316004998";

interface PairedWatch {
  label: string;
  detail: string;
  macLast4: string;
  bluetoothName: string;
  pairedAt: string;
}

function loadPairedWatch(): PairedWatch | null {
  try {
    const raw = localStorage.getItem(PAIRED_WATCH_KEY);
    return raw ? (JSON.parse(raw) as PairedWatch) : null;
  } catch { return null; }
}
function savePairedWatch(w: PairedWatch | null) {
  try {
    if (w) localStorage.setItem(PAIRED_WATCH_KEY, JSON.stringify(w));
    else localStorage.removeItem(PAIRED_WATCH_KEY);
  } catch { /* queda en pantalla */ }
}

// El QR de Da Fit normalmente solo lleva a descargar su app; otros
// relojes traen MAC/modelo. Se reconoce sin inventar conexión.
export function parseWatchQr(raw: string): PairedWatch {
  const text = raw.trim();
  const lower = text.toLowerCase();
  const mac = text.match(/(?:[0-9a-f]{2}[:\-]){5}[0-9a-f]{2}/i)?.[0] ?? "";
  const compactMac = text.match(/\b[0-9a-f]{12}\b/i)?.[0] ?? "";
  const macLast4 = (mac.replace(/[^0-9a-f]/gi, "") || compactMac).slice(-4).toUpperCase();
  let label = "Mi reloj";
  let detail = "QR leído. Toca emparejar por Bluetooth.";
  if (/da[\s_-]?fit|moyoung|1316004998|plus\.crrepa/.test(lower)) {
    label = "Reloj Da Fit";
    detail = "QR de Da Fit reconocido. Ese QR descarga/abre Da Fit; el reloj se empareja por Bluetooth dentro de Da Fit.";
  } else if (/garmin/.test(lower)) label = "Reloj Garmin";
  else if (/polar/.test(lower)) label = "Reloj Polar";
  else if (/fitbit|pixel watch/.test(lower)) label = "Fitbit / Pixel Watch";
  else if (macLast4) detail = `QR leído · termina en ${macLast4}. Elige ese reloj en Bluetooth.`;
  try {
    const url = new URL(text);
    const name = url.searchParams.get("name") || url.searchParams.get("model") || url.searchParams.get("device");
    if (name && label === "Mi reloj") label = name.slice(0, 40);
  } catch { /* texto/MAC, no URL */ }
  return { label, detail, macLast4, bluetoothName: "", pairedAt: new Date().toISOString() };
}

function PairingQr() {
  const url = `${window.location.origin}/?reloj=emparejar`;
  const modules = qrModules(url);
  const n = modules.length, quiet = 2, total = n + quiet * 2, size = 190, m = size / total;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img"
      aria-label="QR para abrir emparejar reloj" className="rounded-lg bg-white p-1">
      <rect width={size} height={size} fill="#fff" />
      {modules.flatMap((row, r) => row.map((dark, c) => dark ? (
        <rect key={`${r}-${c}`} x={(c + quiet) * m} y={(r + quiet) * m}
          width={m + 0.1} height={m + 0.1} fill="#111" />
      ) : null))}
    </svg>
  );
}

export function ConnectWatchSection({ token }: { token: string }) {
  const date = todayKey();
  const [connections, setConnections] = useState<Connection[] | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState("");
  const [importing, setImporting] = useState(false);
  const [paired, setPaired] = useState<PairedWatch | null>(() => loadPairedWatch());
  const [scanning, setScanning] = useState(false);
  const [showMyQr, setShowMyQr] = useState(false);
  const [pairBusy, setPairBusy] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const stopScanRef = useRef<(() => void) | null>(null);
  const bluetoothAvailable = typeof navigator !== "undefined" && "bluetooth" in navigator;
  const isIPhone = typeof navigator !== "undefined" && /iPhone|iPad|iPod/i.test(navigator.userAgent);

  const stopScanning = useCallback(() => {
    stopScanRef.current?.();
    stopScanRef.current = null;
    setScanning(false);
  }, []);
  useEffect(() => () => stopScanRef.current?.(), []);

  function onQrFound(raw: string) {
    stopScanning();
    const watch = parseWatchQr(raw);
    setPaired(watch); savePairedWatch(watch);
    setMessage(bluetoothAvailable
      ? `✅ ${watch.label} reconocido. Ahora toca «Emparejar por Bluetooth».`
      : `✅ ${watch.label} reconocido. En iPhone toca «Abrir Da Fit» y luego «Agregar dispositivo».`);
  }

  async function startQrScan() {
    setMessage("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" }, audio: false,
      });
      setScanning(true);
      // Espera a que React pinte el <video>.
      await new Promise((r) => setTimeout(r, 60));
      const video = videoRef.current;
      if (!video) { stream.getTracks().forEach((t) => t.stop()); setScanning(false); return; }
      video.srcObject = stream;
      await video.play();
      let stopped = false;
      const stop = () => {
        stopped = true;
        stream.getTracks().forEach((t) => t.stop());
        if (videoRef.current) videoRef.current.srcObject = null;
      };
      stopScanRef.current = stop;
      const Detector = (window as unknown as { BarcodeDetector?: new (o?: { formats?: string[] }) => {
        detect: (src: HTMLVideoElement) => Promise<{ rawValue: string }[]>;
      } }).BarcodeDetector;
      if (Detector) {
        const detector = new Detector({ formats: ["qr_code"] });
        const tick = async () => {
          if (stopped) return;
          try {
            const codes = await detector.detect(video);
            if (codes[0]?.rawValue) { onQrFound(codes[0].rawValue); return; }
          } catch { /* cuadro borroso */ }
          if (!stopped) window.setTimeout(tick, 220);
        };
        void tick();
      } else {
        // iPhone: lector QR ligero, igual que el escáner de barras.
        const zxing = (await import(
          // @ts-ignore: módulo remoto sin tipos.
          /* @vite-ignore */ "https://cdn.jsdelivr.net/npm/@zxing/browser@0.1.5/+esm"
        ).catch(() => null)) as { BrowserMultiFormatReader?: new () => {
          decodeFromVideoElement: (el: HTMLVideoElement, cb: (r: { getText: () => string } | undefined) => void) => Promise<{ stop: () => void }>;
        } } | null;
        if (!zxing?.BrowserMultiFormatReader) {
          stopScanning();
          setMessage("No pude abrir el lector QR. Permite la cámara e inténtalo otra vez.");
          return;
        }
        const reader = new zxing.BrowserMultiFormatReader();
        const controls = await reader.decodeFromVideoElement(video, (result) => {
          if (result && !stopped) onQrFound(result.getText());
        });
        const prev = stopScanRef.current;
        stopScanRef.current = () => { controls.stop(); prev?.(); };
      }
    } catch {
      setScanning(false);
      setMessage("No se pudo abrir la cámara. Revisa el permiso de cámara e inténtalo otra vez.");
    }
  }

  async function pairBluetooth() {
    const bt = (navigator as unknown as { bluetooth?: {
      requestDevice: (o: unknown) => Promise<{
        name?: string; id: string;
        gatt?: { connect: () => Promise<{
          getPrimaryService: (s: string) => Promise<{ getCharacteristic: (c: string) => Promise<{ readValue: () => Promise<DataView> }> }>;
        }> };
      }>;
    } }).bluetooth;
    if (!bt) {
      setMessage(isIPhone
        ? "Apple no deja Bluetooth desde páginas web en iPhone. Toca «Abrir Da Fit»: ahí sí empareja en 1 toque."
        : "Este navegador no tiene Bluetooth Web. Usa Chrome en Android o computadora.");
      return;
    }
    setPairBusy(true); setMessage("");
    try {
      const device = await bt.requestDevice({
        acceptAllDevices: true,
        optionalServices: ["battery_service", "heart_rate", "device_information", "running_speed_and_cadence"],
      });
      let extra = "";
      try {
        const server = await device.gatt?.connect();
        if (server) {
          try {
            const svc = await server.getPrimaryService("battery_service");
            const ch = await svc.getCharacteristic("battery_level");
            extra = ` · batería ${(await ch.readValue()).getUint8(0)}%`;
          } catch { /* sin batería estándar */ }
        }
      } catch { /* elegido, pero no abrió GATT */ }
      const watch: PairedWatch = {
        label: paired?.label ?? "Mi reloj",
        detail: `Emparejado por Bluetooth${extra}. Los pasos Da Fit siguen llegando por Da Fit/Apple Salud: Da Fit no abre sus pasos a la web.`,
        macLast4: paired?.macLast4 ?? "",
        bluetoothName: device.name ?? "Reloj Bluetooth",
        pairedAt: new Date().toISOString(),
      };
      setPaired(watch); savePairedWatch(watch);
      setMessage(`✅ ${watch.bluetoothName} emparejado${extra}.`);
    } catch {
      setMessage("No se emparejó. Acerca el reloj, enciende Bluetooth y elige el reloj en la lista.");
    } finally { setPairBusy(false); }
  }

  async function importHealthFile(file: File, label = "archivo") {
    setImporting(true);
    setMessage("");
    try {
      if (file.size > 80 * 1024 * 1024) {
        throw new Error("El archivo pesa más de 80 MB. Exporta solo el export.xml sin comprimir.");
      }
      const byDate = parseHealthFile(await readHealthFile(file));
      const entries = [...byDate.entries()].sort().slice(-31);
      if (entries.length === 0) {
        throw new Error(
          label === "Da Fit"
            ? "No encontré pasos en ese archivo Da Fit. Sube el ZIP o TXT de Health Export sin editar."
            : "No encontré pasos en ese archivo. Usa export.xml de Apple Salud o CSV/JSON de Health Connect.",
        );
      }
      for (const [date, steps] of entries) {
        await api.saveSteps({ token, date, steps, source: "import" });
      }
      const total = entries.reduce((sum, [, steps]) => sum + steps, 0);
      setMessage(
        `Importado gratis desde ${label}: ${entries.length} día(s), ${fmt(total)} pasos. Se guardó el número mayor de cada día.`,
      );
      window.dispatchEvent(new Event("steps-saved"));
      load();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "No se pudo importar el archivo.");
    } finally {
      setImporting(false);
    }
  }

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
    if (reloj === "emparejar") {
      setMessage("Toca «Escanear QR de mi reloj» y apunta al QR del reloj o su caja.");
    } else if (reloj === "conectado") {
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
        Fácil, con QR y sin archivos. Solo opciones gratis.
      </p>
      {message && <p className="mt-2 font-semibold">{message}</p>}
      <div className="mt-4 rounded-xl border-2 border-[var(--accent)] bg-[var(--surface-alt)] p-4 text-center">
        <p className="text-xl font-bold">📷 Emparejar con QR</p>
        <p className="mt-1 text-sm text-[var(--dim)]">
          1. Toca el botón. 2. Apunta al QR del reloj o de su caja. 3. Empareja.
        </p>
        {paired && (
          <p className="mt-2 font-semibold">
            ⌚ {paired.bluetoothName || paired.label}
            {paired.macLast4 ? ` · termina en ${paired.macLast4}` : ""}
            <span className="block text-sm font-normal text-[var(--dim)]">{paired.detail}</span>
          </p>
        )}
        {scanning ? (
          <>
            <video ref={videoRef} playsInline muted
              className="mx-auto mt-3 aspect-square w-full max-w-sm rounded-xl bg-black object-cover" />
            <p className="mt-2 font-semibold">Apunta al código QR…</p>
            <button type="button" onClick={stopScanning}
              className="mt-2 rounded-lg bg-[var(--surface)] px-4 py-2 font-semibold">
              Cancelar
            </button>
          </>
        ) : (
          <button type="button" onClick={() => void startQrScan()}
            className="mt-3 w-full rounded-xl bg-[var(--accent)] px-5 py-4 text-lg font-bold text-[#16181d]">
            📷 Escanear QR de mi reloj
          </button>
        )}
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {bluetoothAvailable ? (
            <button type="button" disabled={pairBusy} onClick={() => void pairBluetooth()}
              className="rounded-lg bg-[var(--surface)] px-4 py-3 font-bold">
              {pairBusy ? "Buscando reloj…" : "🔵 Emparejar por Bluetooth"}
            </button>
          ) : (
            <a href={DA_FIT_APP_STORE} target="_blank" rel="noreferrer"
              className="rounded-lg bg-[var(--surface)] px-4 py-3 font-bold">
              ⌚ Abrir Da Fit
            </a>
          )}
          <button type="button" onClick={() => setShowMyQr((v) => !v)}
            className="rounded-lg bg-[var(--surface)] px-4 py-3 font-bold">
            {showMyQr ? "Ocultar mi QR" : "▦ Mostrar mi QR"}
          </button>
          {paired && (
            <button type="button" onClick={() => { setPaired(null); savePairedWatch(null); setMessage(""); }}
              className="rounded-lg px-3 py-3 font-semibold text-[var(--dim)]">
              Quitar reloj
            </button>
          )}
        </div>
        {showMyQr && (
          <div className="mt-3 flex flex-col items-center gap-2">
            <PairingQr />
            <p className="text-sm text-[var(--dim)]">
              Escanéalo con otro teléfono para abrir aquí «Agregar reloj».
            </p>
          </div>
        )}
        <p className="mt-3 text-sm text-[var(--dim)]">
          {isIPhone
            ? "En iPhone, Apple no deja Bluetooth desde páginas web: el QR reconoce tu Da Fit y «Abrir Da Fit» lo empareja ahí (Agregar dispositivo). Permite que Da Fit comparta con Apple Salud."
            : "En Android/computadora con Chrome, Bluetooth empareja aquí mismo. Da Fit no abre sus pasos a la web; llegan por Da Fit."}
        </p>
      </div>
      <p className="mt-5 font-bold">Otras marcas gratis</p>
      <div className="mt-2 space-y-3">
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
                    : "Falta registrar la app gratis en el servidor"}
              </p>
              {c.note && (
                <p className="text-sm text-[var(--dim)]">{c.note}</p>
              )}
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
              c.configured ? (
                <a
                  href={`/api/connect/${c.provider}?token=${encodeURIComponent(token)}`}
                  className="rounded-lg bg-[var(--accent)] px-4 py-2 font-semibold text-[#16181d]"
                >
                  Conectar {c.label}
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="rounded-lg bg-[var(--surface)] px-4 py-2 font-semibold text-[var(--dim)] opacity-70"
                >
                  Activación gratis pendiente
                </button>
              )
            )}
          </div>
        ))}
        <details className="rounded-lg bg-[var(--surface-alt)] p-3">
          <summary className="cursor-pointer font-bold">Respaldo sin QR: archivo (opcional)</summary>
          <p className="mt-2 text-sm text-[var(--dim)]">Solo si el QR no funciona. No es el camino principal.</p>
        <div className="mt-3 rounded-lg bg-[var(--surface)] p-3">
          <p className="text-lg font-bold">Apple Watch · Health Connect</p>
          <p className="text-sm text-[var(--dim)]">
            Gratis por archivo. En iPhone: app Salud → tu foto → Exportar
            datos de salud, descomprime y sube <strong>export.xml</strong>.
            En Android: exporta Health Connect/Google Fit en CSV o JSON y
            súbelo aquí. No es automático: se repite cuando quieras actualizar.
          </p>
          <label className="mt-3 inline-block cursor-pointer rounded-lg bg-[var(--accent)] px-4 py-2 font-semibold text-[#16181d]">
            {importing ? "Importando…" : "Importar pasos gratis"}
            <input
              type="file"
              accept=".xml,.csv,.json,text/xml,text/csv,application/json"
              className="sr-only"
              disabled={importing}
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (file) void importHealthFile(file);
              }}
            />
          </label>
        </div>
        <div className="mt-3 rounded-lg bg-[var(--surface)] p-3">
          <p className="text-lg font-bold">Da Fit (respaldo)</p>
          <p className="text-sm text-[var(--dim)]">
            Solo respaldo: en Da Fit abre tu perfil → <strong>Health Export</strong>
            y sube el ZIP o TXT. Lo normal es emparejar arriba con QR.
          </p>
          <label className="mt-3 inline-block cursor-pointer rounded-lg bg-[var(--accent)] px-4 py-2 font-semibold text-[#16181d]">
            {importing ? "Importando…" : "Importar Da Fit gratis"}
            <input
              type="file"
              accept=".zip,.txt,.csv,.json,application/zip,text/plain,text/csv,application/json"
              className="sr-only"
              disabled={importing}
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (file) void importHealthFile(file, "Da Fit");
              }}
            />
          </label>
        </div>
        </details>
      </div>
    </section>
  );
}
