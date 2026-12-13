// Mejoras tipo Fition (orden de Salvador 2026-12-12, tras ver el
// anuncio de Fition): lo que la app no tenía y ellos presumen.
// 1) SetLogger: peso y repeticiones por serie, serie hecha con
//    un toque, «la vez pasada» y volumen del día.
// 2) BodyMeasuresSection: medidas semanales con meta y gráfica.
// 3) DayMacrosCard: macros del día en grande en Hoy.
// 4) QuickMealLog: registro rápido por desayuno/comida/cena/
//    colación desde la tabla fija o texto con gramos.
// Todo en español simple, con el diseño y los colores de la app.
// Solo se monta dentro de la app con pago activo (el candado de
// membresía ya cubre estas pantallas) y el servidor vuelve a
// comprobar el pago en cada acción.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { api } from "./api";
import { localDateKey } from "./catalog";
import { FOOD_TABLE } from "./foodTable";

const inputCls =
  "w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2";

function todayKey(): string {
  return localDateKey(new Date());
}

function fmtNum(n: number): string {
  return n.toLocaleString("es-MX");
}

/* ---------------- 1) Pesos por serie ---------------- */

interface SetRow {
  setIndex: number;
  weightKg: string;
  reps: string;
  done: boolean;
}

export function SetLogger({
  token,
  exerciseId,
  exerciseName,
  prescription,
}: {
  token: string;
  exerciseId: string;
  exerciseName: string;
  prescription?: string;
}) {
  const plannedSets = useMemo(() => {
    const m = prescription?.match(/^(\d+)\s+series/);
    return m ? Math.min(10, Math.max(1, Number(m[1]))) : 3;
  }, [prescription]);
  const plannedReps = useMemo(() => {
    const m = prescription?.match(/×\s*(\d+)/);
    return m ? m[1] : "";
  }, [prescription]);
  const [rows, setRows] = useState<SetRow[]>([]);
  const [lastTime, setLastTime] = useState<{
    date: string;
    sets: { setIndex: number; weightKg: number; reps: number }[];
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const date = todayKey();

  useEffect(() => {
    let cancelled = false;
    api
      .getSetLogs({ token, date, exerciseIds: [exerciseId] })
      .then((res) => {
        if (cancelled) return;
        const mine = res.sets.filter((s) => s.exerciseId === exerciseId);
        const count = Math.max(plannedSets, mine.length);
        setRows(
          Array.from({ length: count }, (_, i) => {
            const saved = mine.find((s) => s.setIndex === i + 1);
            return {
              setIndex: i + 1,
              weightKg: saved && saved.weightKg > 0 ? String(saved.weightKg) : "",
              reps: saved && saved.reps > 0 ? String(saved.reps) : plannedReps,
              done: saved?.done ?? false,
            };
          }),
        );
        setLastTime(res.lastTime[exerciseId] ?? null);
      })
      .catch(() => {
        if (!cancelled) {
          setRows(
            Array.from({ length: plannedSets }, (_, i) => ({
              setIndex: i + 1,
              weightKg: "",
              reps: plannedReps,
              done: false,
            })),
          );
        }
      });
    return () => {
      cancelled = true;
    };
  }, [token, date, exerciseId, plannedSets, plannedReps]);

  const save = useCallback(
    (row: SetRow) => {
      setError(null);
      api
        .saveSetLog({
          token,
          date,
          exerciseId,
          exerciseName,
          setIndex: row.setIndex,
          weightKg: Number(row.weightKg) || 0,
          reps: Math.round(Number(row.reps) || 0),
          done: row.done,
        })
        .then(() => {
          window.dispatchEvent(new Event("setlog-saved"));
        })
        .catch((err: unknown) =>
          setError(
            err instanceof Error ? err.message : "No se pudo guardar la serie.",
          ),
        );
    },
    [token, date, exerciseId, exerciseName],
  );

  const update = (index: number, patch: Partial<SetRow>, saveNow: boolean) => {
    setRows((prev) => {
      const next = prev.map((r, i) => (i === index ? { ...r, ...patch } : r));
      if (saveNow) save(next[index]);
      return next;
    });
  };

  if (rows.length === 0) return null;
  return (
    <div className="mt-2 rounded-lg bg-[var(--surface-alt)] p-3">
      <p className="text-sm font-semibold">Anota tu peso por serie</p>
      {lastTime && lastTime.sets.length > 0 && (
        <p className="mt-0.5 text-sm text-[var(--dim)]">
          La vez pasada:{" "}
          {lastTime.sets
            .map((s) => `${s.weightKg} kg × ${s.reps}`)
            .join(" · ")}
        </p>
      )}
      <div className="mt-2 space-y-2">
        {rows.map((row, i) => (
          <div key={row.setIndex} className="flex items-center gap-2">
            <span className="w-14 shrink-0 text-sm font-semibold">
              Serie {row.setIndex}
            </span>
            <label className="flex flex-1 items-center gap-1 text-sm">
              <input
                className={inputCls}
                inputMode="decimal"
                placeholder="0"
                aria-label={`Peso en kilos, serie ${row.setIndex} de ${exerciseName}`}
                value={row.weightKg}
                onChange={(e) => update(i, { weightKg: e.target.value }, false)}
                onBlur={() => save(rows[i])}
              />
              kg
            </label>
            <label className="flex flex-1 items-center gap-1 text-sm">
              <input
                className={inputCls}
                inputMode="numeric"
                placeholder="0"
                aria-label={`Repeticiones, serie ${row.setIndex} de ${exerciseName}`}
                value={row.reps}
                onChange={(e) => update(i, { reps: e.target.value }, false)}
                onBlur={() => save(rows[i])}
              />
              reps
            </label>
            <button
              type="button"
              aria-pressed={row.done}
              onClick={() => update(i, { done: !row.done }, true)}
              className={`shrink-0 rounded-lg px-3 py-2 text-sm font-bold ${
                row.done
                  ? "bg-[var(--accent)] text-[#16181d]"
                  : "bg-[var(--surface)] text-[var(--dim)]"
              }`}
            >
              {row.done ? "✓ Hecha" : "Hecha"}
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="mt-2 text-sm font-semibold underline"
        onClick={() =>
          setRows((prev) => [
            ...prev,
            {
              setIndex: prev.length + 1,
              weightKg: prev[prev.length - 1]?.weightKg ?? "",
              reps: plannedReps,
              done: false,
            },
          ])
        }
      >
        + Agregar serie
      </button>
      {error && (
        <p role="alert" className="mt-2 text-sm font-semibold">
          {error}
        </p>
      )}
    </div>
  );
}

// Volumen total del entrenamiento de hoy (kg × reps de las
// series hechas), sumado solo. Se actualiza al marcar series.
export function WorkoutVolumeCard({ token }: { token: string }) {
  const [volumeKg, setVolumeKg] = useState<number | null>(null);
  const date = todayKey();
  const load = useCallback(() => {
    api
      .getSetLogs({ token, date, exerciseIds: [] })
      .then((res) => setVolumeKg(res.volumeKg))
      .catch(() => {});
  }, [token, date]);
  useEffect(() => {
    load();
    window.addEventListener("setlog-saved", load);
    return () => window.removeEventListener("setlog-saved", load);
  }, [load]);
  if (volumeKg == null || volumeKg <= 0) return null;
  return (
    <p className="mt-3 rounded-lg bg-[var(--accent)] px-4 py-3 text-center text-lg font-bold text-[#16181d]">
      Volumen de hoy: {fmtNum(volumeKg)} kg en total
    </p>
  );
}

/* ---------------- 3) Macros del día en grande ---------------- */

interface DayMacros {
  consumed: { calories: number; proteinG: number; carbsG: number; fatG: number };
  target: {
    calories: number | null;
    proteinG: number | null;
    carbsG: number | null;
    fatG: number | null;
  };
}

function MacroBar({
  label,
  consumed,
  target,
  unit,
}: {
  label: string;
  consumed: number;
  target: number | null;
  unit: string;
}) {
  const pct =
    target != null && target > 0
      ? Math.min(100, Math.round((consumed / target) * 100))
      : 0;
  const left = target != null ? target - consumed : null;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-semibold">{label}</span>
        <span className="text-sm text-[var(--dim)]">
          <strong className="text-base text-[var(--text)]">
            {fmtNum(consumed)}
          </strong>
          {target != null ? ` / ${fmtNum(target)} ${unit}` : ` ${unit}`}
          {left != null &&
            (left > 0
              ? ` · te faltan ${fmtNum(left)} ${unit}`
              : " · meta cumplida ✓")}
        </span>
      </div>
      <div
        className="mt-1 h-2.5 overflow-hidden rounded-full bg-[var(--surface-alt)]"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${label}: ${consumed} de ${target ?? "sin meta"} ${unit}`}
      >
        <div
          className="h-full rounded-full bg-[var(--accent)]"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function DayMacrosCard({ token }: { token: string }) {
  const [data, setData] = useState<DayMacros | null>(null);
  const date = todayKey();
  const load = useCallback(() => {
    api
      .getDayMacros({ token, date })
      .then((res) => setData({ consumed: res.consumed, target: res.target }))
      .catch(() => {});
  }, [token, date]);
  useEffect(() => {
    load();
    window.addEventListener("foodlog-saved", load);
    return () => window.removeEventListener("foodlog-saved", load);
  }, [load]);
  if (!data) return null;
  return (
    <section
      aria-label="Tus macros de hoy"
      className="rounded-xl bg-[var(--surface)] p-5"
    >
      <h2 className="font-display text-3xl font-semibold tracking-wide uppercase">
        Tu comida de hoy
      </h2>
      <p className="mt-1 text-[var(--dim)]">
        Lo que llevas comido contra tu meta del día.
      </p>
      <div className="mt-4 space-y-4">
        <MacroBar
          label="Calorías"
          consumed={data.consumed.calories}
          target={data.target.calories}
          unit="kcal"
        />
        <MacroBar
          label="Proteína"
          consumed={data.consumed.proteinG}
          target={data.target.proteinG}
          unit="g"
        />
        <MacroBar
          label="Carbohidratos"
          consumed={data.consumed.carbsG}
          target={data.target.carbsG}
          unit="g"
        />
        <MacroBar
          label="Grasas"
          consumed={data.consumed.fatG}
          target={data.target.fatG}
          unit="g"
        />
      </div>
    </section>
  );
}

/* ---------------- 4) Registro rápido de comidas ---------------- */

const MEALS = [
  { key: "desayuno", label: "Desayuno" },
  { key: "comida", label: "Comida" },
  { key: "cena", label: "Cena" },
  { key: "colacion", label: "Colación" },
] as const;

export function QuickMealLog({
  token,
  onSaved,
}: {
  token: string;
  onSaved?: () => void;
}) {
  const [meal, setMeal] = useState<(typeof MEALS)[number]["key"]>(() => {
    const h = new Date().getHours();
    return h < 11 ? "desayuno" : h < 17 ? "comida" : h < 22 ? "cena" : "colacion";
  });
  const [name, setName] = useState("");
  const [grams, setGrams] = useState("100");
  const [manualCalories, setManualCalories] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const date = todayKey();
  const foods = useMemo(
    () =>
      Object.values(FOOD_TABLE)
        .map((f) => f.label)
        .sort((a, b) => a.localeCompare(b, "es")),
    [],
  );

  const submit = () => {
    if (name.trim() === "" || !(Number(grams) > 0)) {
      setError("Escribe el alimento y cuántos gramos fueron.");
      return;
    }
    setBusy(true);
    setError(null);
    setNote(null);
    api
      .quickAddFood({
        token,
        date,
        meal,
        name: name.trim(),
        grams: Number(grams),
        ...(manualCalories.trim() !== ""
          ? { manualCalories: Math.round(Number(manualCalories)) }
          : {}),
      })
      .then((res) => {
        const entry = res.entry as { calories?: number };
        setNote(
          `Guardado en tu ${MEALS.find((m) => m.key === meal)?.label.toLowerCase()}: ${entry.calories ?? 0} kcal${res.exact ? " exactas" : ""}.`,
        );
        setName("");
        setManualCalories("");
        window.dispatchEvent(new Event("foodlog-saved"));
        onSaved?.();
      })
      .catch((err: unknown) =>
        setError(
          err instanceof Error ? err.message : "No se pudo guardar. Inténtalo de nuevo.",
        ),
      )
      .finally(() => setBusy(false));
  };

  return (
    <section
      aria-label="Registro rápido de comida"
      className="rounded-xl bg-[var(--surface)] p-5"
    >
      <h3 className="font-display text-2xl font-semibold tracking-wide uppercase">
        Registro rápido
      </h3>
      <p className="mt-1 text-[var(--dim)]">
        Agrega un alimento en segundos, sin foto: elige de la lista o
        escríbelo, pon los gramos y listo.
      </p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Comida del día">
        {MEALS.map((m) => (
          <button
            key={m.key}
            type="button"
            aria-pressed={meal === m.key}
            onClick={() => setMeal(m.key)}
            className={`rounded-full px-4 py-1.5 font-semibold ${
              meal === m.key
                ? "bg-[var(--accent)] text-[#16181d]"
                : "bg-[var(--surface-alt)]"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_110px]">
        <label className="block">
          <span className="mb-1 block text-sm font-semibold">Alimento</span>
          <input
            className={inputCls}
            list="quick-foods"
            placeholder="Ej. Pechuga de pollo"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <datalist id="quick-foods">
            {foods.map((f) => (
              <option key={f} value={f} />
            ))}
          </datalist>
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold">Gramos</span>
          <input
            className={inputCls}
            inputMode="numeric"
            value={grams}
            onChange={(e) => setGrams(e.target.value)}
          />
        </label>
      </div>
      <label className="mt-3 block">
        <span className="mb-1 block text-sm font-semibold">
          Calorías (solo si el alimento no está en la lista)
        </span>
        <input
          className={inputCls}
          inputMode="numeric"
          placeholder="Opcional"
          value={manualCalories}
          onChange={(e) => setManualCalories(e.target.value)}
        />
      </label>
      <button
        type="button"
        disabled={busy}
        onClick={submit}
        className="font-display mt-4 w-full rounded-lg bg-[var(--accent)] py-3 text-2xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-50"
      >
        {busy ? "Guardando…" : "Agregar"}
      </button>
      <BarcodeScanner token={token} meal={meal} onSaved={onSaved} />
      <VoiceMealLog token={token} meal={meal} onSaved={onSaved} />
      {note && (
        <p role="status" className="mt-3 font-semibold">
          {note}
        </p>
      )}
      {error && (
        <p role="alert" className="mt-3 font-semibold">
          {error}
        </p>
      )}
    </section>
  );
}

/* ---------------- 2) Medidas del cuerpo ---------------- */

const MEASURES = [
  { key: "brazo", label: "Brazo", unit: "cm" },
  { key: "pecho", label: "Pecho", unit: "cm" },
  { key: "cintura", label: "Cintura", unit: "cm" },
  { key: "cadera", label: "Cadera", unit: "cm" },
  { key: "muslo", label: "Muslo", unit: "cm" },
  { key: "pantorrilla", label: "Pantorrilla", unit: "cm" },
  { key: "cuello", label: "Cuello", unit: "cm" },
  { key: "peso", label: "Peso", unit: "kg" },
] as const;

type MeasureKey = (typeof MEASURES)[number]["key"];

interface MeasureRow {
  date: string;
  measure: string;
  value: number;
}

function MeasureChart({ rows, unit }: { rows: MeasureRow[]; unit: string }) {
  if (rows.length < 2) return null;
  const values = rows.map((r) => r.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const w = 320;
  const h = 90;
  const points = rows
    .map((r, i) => {
      const x = (i / (rows.length - 1)) * (w - 16) + 8;
      const y = h - 10 - ((r.value - min) / span) * (h - 24);
      return `${x},${y}`;
    })
    .join(" ");
  return (
    <figure className="mt-2">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full"
        role="img"
        aria-label={`Gráfica: de ${rows[0].value} ${unit} a ${rows[rows.length - 1].value} ${unit}`}
      >
        <polyline
          points={points}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {rows.map((r, i) => {
          const x = (i / (rows.length - 1)) * (w - 16) + 8;
          const y = h - 10 - ((r.value - min) / span) * (h - 24);
          return <circle key={r.date} cx={x} cy={y} r="3.5" fill="var(--accent)" />;
        })}
      </svg>
      <figcaption className="flex justify-between text-xs text-[var(--dim)]">
        <span>
          {rows[0].date} · {rows[0].value} {unit}
        </span>
        <span>
          {rows[rows.length - 1].date} · {rows[rows.length - 1].value} {unit}
        </span>
      </figcaption>
    </figure>
  );
}

export function BodyMeasuresSection({ token }: { token: string }) {
  const [measures, setMeasures] = useState<MeasureRow[]>([]);
  const [goals, setGoals] = useState<Record<string, number>>({});
  const [selected, setSelected] = useState<MeasureKey>("brazo");
  const [values, setValues] = useState<Record<string, string>>({});
  const [goalValues, setGoalValues] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const date = todayKey();

  const apply = useCallback(
    (res: { measures: MeasureRow[]; goals: Record<string, number> }) => {
      setMeasures(res.measures);
      setGoals(res.goals);
      setGoalValues(
        Object.fromEntries(
          Object.entries(res.goals).map(([k, v]) => [k, String(v)]),
        ),
      );
    },
    [],
  );

  useEffect(() => {
    let cancelled = false;
    api
      .getBodyMeasures({ token })
      .then((res) => {
        if (!cancelled) apply(res);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [token, apply]);

  const latest = useCallback(
    (key: string): MeasureRow | null => {
      const rows = measures.filter((m) => m.measure === key);
      return rows.length > 0 ? rows[rows.length - 1] : null;
    },
    [measures],
  );

  const save = () => {
    const vals: Record<string, number> = {};
    for (const m of MEASURES) {
      const v = values[m.key];
      if (v != null && v.trim() !== "" && Number(v) > 0) vals[m.key] = Number(v);
    }
    const gls: Record<string, number> = {};
    for (const m of MEASURES) {
      const v = goalValues[m.key];
      const current = goals[m.key];
      if (v != null && v.trim() !== "" && Number(v) > 0 && Number(v) !== current) {
        gls[m.key] = Number(v);
      }
    }
    if (Object.keys(vals).length === 0 && Object.keys(gls).length === 0) {
      setError("Escribe al menos una medida o una meta.");
      return;
    }
    setBusy(true);
    setError(null);
    setNote(null);
    api
      .saveBodyMeasures({ token, date, values: vals, goals: gls })
      .then((res) => {
        apply(res);
        setValues({});
        setNote("Medidas guardadas. Mídete cada semana, el mismo día.");
      })
      .catch((err: unknown) =>
        setError(
          err instanceof Error ? err.message : "No se pudo guardar. Inténtalo de nuevo.",
        ),
      )
      .finally(() => setBusy(false));
  };

  const selectedRows = measures.filter((m) => m.measure === selected);
  const selectedInfo = MEASURES.find((m) => m.key === selected);

  return (
    <section aria-label="Medidas de tu cuerpo">
      <h3 className="font-display text-2xl font-semibold tracking-wide uppercase">
        Medidas de tu cuerpo
      </h3>
      <p className="mt-1 text-[var(--dim)]">
        Mídete con cinta cada semana y anótalo aquí. Pon tu meta y la
        app te dice cuánto te falta.
      </p>

      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Medida a ver">
        {MEASURES.map((m) => (
          <button
            key={m.key}
            type="button"
            aria-pressed={selected === m.key}
            onClick={() => setSelected(m.key)}
            className={`rounded-full px-3 py-1.5 text-sm font-semibold ${
              selected === m.key
                ? "bg-[var(--accent)] text-[#16181d]"
                : "bg-[var(--surface-alt)]"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {selectedInfo && (
        <div className="mt-3 rounded-xl bg-[var(--surface)] p-4">
          {(() => {
            const last = latest(selected);
            const goal = goals[selected];
            if (!last) {
              return (
                <p className="text-[var(--dim)]">
                  Aún no registras tu {selectedInfo.label.toLowerCase()}.
                  Anótala abajo y aquí verás cómo cambia.
                </p>
              );
            }
            const diff = goal != null ? Math.round((goal - last.value) * 10) / 10 : null;
            return (
              <>
                <p className="text-xl font-bold">
                  {selectedInfo.label}: {last.value} {selectedInfo.unit}
                  {goal != null && (
                    <span className="text-base font-semibold text-[var(--dim)]">
                      {" "}
                      · meta {goal} {selectedInfo.unit}
                      {diff != null && diff > 0
                        ? ` · te faltan ${diff} ${selectedInfo.unit}`
                        : diff != null && diff < 0
                          ? ` · te pasaste por ${Math.abs(diff)} ${selectedInfo.unit}`
                          : " · meta cumplida ✓"}
                    </span>
                  )}
                </p>
                <MeasureChart rows={selectedRows} unit={selectedInfo.unit} />
              </>
            );
          })()}
        </div>
      )}

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {MEASURES.map((m) => {
          const last = latest(m.key);
          return (
            <div key={m.key} className="rounded-lg bg-[var(--surface)] p-3">
              <p className="font-semibold">
                {m.label}
                {last && (
                  <span className="ml-2 text-sm font-normal text-[var(--dim)]">
                    última: {last.value} {m.unit}
                  </span>
                )}
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <label className="block text-sm">
                  Hoy ({m.unit})
                  <input
                    className={inputCls}
                    inputMode="decimal"
                    placeholder={last ? String(last.value) : "0"}
                    value={values[m.key] ?? ""}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, [m.key]: e.target.value }))
                    }
                  />
                </label>
                <label className="block text-sm">
                  Meta ({m.unit})
                  <input
                    className={inputCls}
                    inputMode="decimal"
                    placeholder="Sin meta"
                    value={goalValues[m.key] ?? ""}
                    onChange={(e) =>
                      setGoalValues((prev) => ({
                        ...prev,
                        [m.key]: e.target.value,
                      }))
                    }
                  />
                </label>
              </div>
            </div>
          );
        })}
      </div>
      <button
        type="button"
        disabled={busy}
        onClick={save}
        className="font-display mt-4 w-full rounded-lg bg-[var(--accent)] py-3 text-2xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-50"
      >
        {busy ? "Guardando…" : "Guardar medidas"}
      </button>
      {note && (
        <p role="status" className="mt-3 font-semibold">
          {note}
        </p>
      )}
      {error && (
        <p role="alert" className="mt-3 font-semibold">
          {error}
        </p>
      )}
    </section>
  );
}

/* ------- 5) Escáner de código de barras (0023) ------- */

interface BarcodeProduct {
  code: string;
  name: string;
  brand: string;
  kcal100: number;
  protein100: number | null;
  carbs100: number | null;
  fat100: number | null;
  servingGrams: number | null;
  source: string;
}

type MealKey = (typeof MEALS)[number]["key"];

export function BarcodeScanner({
  token,
  meal,
  onSaved,
}: {
  token: string;
  meal: MealKey;
  onSaved?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState("");
  const [product, setProduct] = useState<BarcodeProduct | null>(null);
  const [notFound, setNotFound] = useState<string | null>(null);
  const [grams, setGrams] = useState("100");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [manual, setManual] = useState({ name: "", kcal100: "", serving: "" });
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const stopRef = useRef<(() => void) | null>(null);
  const date = todayKey();

  const stopCamera = useCallback(() => {
    stopRef.current?.();
    stopRef.current = null;
    setCameraOn(false);
  }, []);

  useEffect(() => () => stopCamera(), [stopCamera]);

  const lookup = useCallback(
    (rawCode: string) => {
      const clean = rawCode.replace(/\D/g, "");
      if (clean.length < 8 || clean.length > 14) {
        setError("El código debe tener de 8 a 14 números.");
        return;
      }
      setBusy(true);
      setError(null);
      setNote(null);
      setProduct(null);
      setNotFound(null);
      api
        .lookupBarcode({ token, code: clean })
        .then((res) => {
          if (res.found && res.product) {
            setProduct(res.product);
            setGrams(
              res.product.servingGrams
                ? String(Math.round(res.product.servingGrams))
                : "100",
            );
          } else {
            setNotFound(clean);
          }
        })
        .catch((err: unknown) =>
          setError(
            err instanceof Error
              ? err.message
              : "No se pudo buscar el producto. Inténtalo de nuevo.",
          ),
        )
        .finally(() => setBusy(false));
    },
    [token],
  );

  const startCamera = async () => {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false,
      });
      const video = videoRef.current;
      if (!video) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      video.srcObject = stream;
      await video.play();
      setCameraOn(true);
      let stopped = false;
      const stop = () => {
        stopped = true;
        stream.getTracks().forEach((t) => t.stop());
        if (videoRef.current) videoRef.current.srcObject = null;
      };
      stopRef.current = stop;
      const onFound = (found: string) => {
        stopCamera();
        setCode(found);
        lookup(found);
      };
      const Detector = (
        window as unknown as {
          BarcodeDetector?: new (opts?: {
            formats?: string[];
          }) => {
            detect: (
              source: HTMLVideoElement,
            ) => Promise<{ rawValue: string }[]>;
          };
        }
      ).BarcodeDetector;
      if (Detector) {
        const detector = new Detector({
          formats: ["ean_13", "ean_8", "upc_a", "upc_e", "code_128"],
        });
        const tick = async () => {
          if (stopped) return;
          try {
            const codes = await detector.detect(video);
            if (codes.length > 0 && codes[0].rawValue) {
              onFound(codes[0].rawValue);
              return;
            }
          } catch {
            // Un cuadro borroso no detiene el escaneo.
          }
          if (!stopped) window.setTimeout(tick, 250);
        };
        void tick();
      } else {
        // iPhone y navegadores sin lector propio: librería ligera.
        const zxing = (await import(
          // @ts-ignore: módulo remoto sin tipos, se carga en el navegador.
          /* @vite-ignore */ "https://cdn.jsdelivr.net/npm/@zxing/browser@0.1.5/+esm"
        ).catch(() => null)) as {
          BrowserMultiFormatReader?: new () => {
            decodeFromVideoElement: (
              el: HTMLVideoElement,
              cb: (result: { getText: () => string } | undefined) => void,
            ) => Promise<{ stop: () => void }>;
          };
        } | null;
        if (!zxing?.BrowserMultiFormatReader) {
          stopCamera();
          setError(
            "Tu teléfono no pudo abrir el lector. Escribe los números del código aquí abajo.",
          );
          return;
        }
        const reader = new zxing.BrowserMultiFormatReader();
        const controls = await reader.decodeFromVideoElement(
          video,
          (result) => {
            if (result && !stopped) onFound(result.getText());
          },
        );
        const prevStop = stopRef.current;
        stopRef.current = () => {
          controls.stop();
          prevStop?.();
        };
      }
    } catch {
      setCameraOn(false);
      setError(
        "No se pudo abrir la cámara. Revisa el permiso o escribe los números del código aquí abajo.",
      );
    }
  };

  const addToLog = () => {
    if (!product || !(Number(grams) > 0)) return;
    setBusy(true);
    setError(null);
    api
      .addBarcodeFood({
        token,
        date,
        meal,
        code: product.code,
        grams: Number(grams),
      })
      .then((res) => {
        const entry = res.entry as { calories?: number };
        setNote(
          `Guardado en tu ${MEALS.find((m) => m.key === meal)?.label.toLowerCase()}: ${entry.calories ?? 0} kcal exactas de la etiqueta.`,
        );
        setProduct(null);
        setCode("");
        window.dispatchEvent(new Event("foodlog-saved"));
        onSaved?.();
      })
      .catch((err: unknown) =>
        setError(
          err instanceof Error ? err.message : "No se pudo guardar. Inténtalo de nuevo.",
        ),
      )
      .finally(() => setBusy(false));
  };

  const saveManual = () => {
    if (!notFound || manual.name.trim() === "" || !(Number(manual.kcal100) >= 0)) {
      setError("Escribe el nombre del producto y sus kcal por 100 g.");
      return;
    }
    setBusy(true);
    setError(null);
    api
      .saveManualBarcode({
        token,
        code: notFound,
        name: manual.name.trim(),
        kcal100: Number(manual.kcal100),
        ...(manual.serving.trim() !== ""
          ? { servingGrams: Number(manual.serving) }
          : {}),
      })
      .then((res) => {
        const p = res.product as unknown as BarcodeProduct;
        setProduct(p);
        setNotFound(null);
        setGrams(p.servingGrams ? String(Math.round(p.servingGrams)) : "100");
        setNote("Producto guardado: la próxima vez que lo escanees saldrá solo.");
      })
      .catch((err: unknown) =>
        setError(
          err instanceof Error ? err.message : "No se pudo guardar el producto.",
        ),
      )
      .finally(() => setBusy(false));
  };

  const gramsNum = Number(grams) || 0;
  const kcal = product ? Math.round((product.kcal100 * gramsNum) / 100) : 0;

  return (
    <div className="mt-4 rounded-lg bg-[var(--surface-alt)] p-3">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => {
          if (open) stopCamera();
          setOpen(!open);
        }}
        className="font-display w-full rounded-lg bg-[var(--surface)] py-3 text-xl font-bold tracking-wide uppercase"
      >
        {open ? "Cerrar escáner" : "Escanear código de barras"}
      </button>
      {open && (
        <div className="mt-3">
          <p className="text-sm text-[var(--dim)]">
            Apunta la cámara al código del producto y las calorías de la
            etiqueta se suman solas a tu registro.
          </p>
          <video
            ref={videoRef}
            playsInline
            muted
            aria-label="Cámara para escanear el código de barras"
            className={`mt-2 w-full rounded-lg bg-black ${cameraOn ? "" : "hidden"}`}
          />
          {!cameraOn ? (
            <button
              type="button"
              onClick={startCamera}
              className="mt-2 w-full rounded-lg bg-[var(--accent)] py-2.5 font-bold text-[#16181d]"
            >
              Abrir cámara
            </button>
          ) : (
            <button
              type="button"
              onClick={stopCamera}
              className="mt-2 w-full rounded-lg bg-[var(--surface)] py-2.5 font-bold"
            >
              Detener cámara
            </button>
          )}
          <div className="mt-3 grid gap-2 sm:grid-cols-[1fr_auto]">
            <label className="block">
              <span className="mb-1 block text-sm font-semibold">
                O escribe los números del código
              </span>
              <input
                className={inputCls}
                inputMode="numeric"
                placeholder="Ej. 7501055300075"
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
            </label>
            <button
              type="button"
              disabled={busy}
              onClick={() => lookup(code)}
              className="self-end rounded-lg bg-[var(--accent)] px-5 py-2.5 font-bold text-[#16181d] disabled:opacity-50"
            >
              {busy ? "Buscando…" : "Buscar"}
            </button>
          </div>

          {product && (
            <div className="mt-3 rounded-lg bg-[var(--surface)] p-3">
              <p className="text-lg font-bold">
                {product.name}
                {product.brand ? (
                  <span className="font-semibold text-[var(--dim)]">
                    {" "}
                    · {product.brand}
                  </span>
                ) : null}
              </p>
              <p className="text-sm text-[var(--dim)]">
                Etiqueta: {Math.round(product.kcal100)} kcal por 100 g
                {product.protein100 != null
                  ? ` · proteína ${product.protein100} g`
                  : ""}
                {product.carbs100 != null
                  ? ` · carbos ${product.carbs100} g`
                  : ""}
                {product.fat100 != null ? ` · grasas ${product.fat100} g` : ""}
              </p>
              <label className="mt-2 block">
                <span className="mb-1 block text-sm font-semibold">
                  ¿Cuántos gramos vas a comer?
                </span>
                <input
                  className={inputCls}
                  inputMode="numeric"
                  value={grams}
                  onChange={(e) => setGrams(e.target.value)}
                />
              </label>
              <p className="mt-2 text-lg font-bold">{kcal} kcal exactas</p>
              <button
                type="button"
                disabled={busy || gramsNum <= 0}
                onClick={addToLog}
                className="font-display mt-2 w-full rounded-lg bg-[var(--accent)] py-3 text-xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-50"
              >
                Agregar a mi registro
              </button>
            </div>
          )}

          {notFound && (
            <div className="mt-3 rounded-lg bg-[var(--surface)] p-3">
              <p className="font-semibold">
                Ese producto no está en la base todavía. Regístralo una vez
                con los datos de su etiqueta y la próxima vez saldrá solo.
              </p>
              <label className="mt-2 block">
                <span className="mb-1 block text-sm font-semibold">
                  Nombre del producto
                </span>
                <input
                  className={inputCls}
                  placeholder="Ej. Yogur griego natural"
                  value={manual.name}
                  onChange={(e) => setManual({ ...manual, name: e.target.value })}
                />
              </label>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block text-sm font-semibold">
                    Kcal por 100 g (etiqueta)
                  </span>
                  <input
                    className={inputCls}
                    inputMode="numeric"
                    placeholder="Ej. 97"
                    value={manual.kcal100}
                    onChange={(e) =>
                      setManual({ ...manual, kcal100: e.target.value })
                    }
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-sm font-semibold">
                    Porción en gramos (opcional)
                  </span>
                  <input
                    className={inputCls}
                    inputMode="numeric"
                    placeholder="Ej. 150"
                    value={manual.serving}
                    onChange={(e) =>
                      setManual({ ...manual, serving: e.target.value })
                    }
                  />
                </label>
              </div>
              <button
                type="button"
                disabled={busy}
                onClick={saveManual}
                className="mt-3 w-full rounded-lg bg-[var(--accent)] py-2.5 font-bold text-[#16181d] disabled:opacity-50"
              >
                Guardar producto
              </button>
            </div>
          )}
          {note && (
            <p role="status" className="mt-3 font-semibold">
              {note}
            </p>
          )}
          {error && (
            <p role="alert" className="mt-3 font-semibold">
              {error}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

/* ------- 6) Registro por voz en español (0023) ------- */

export function VoiceMealLog({
  token,
  meal,
  onSaved,
}: {
  token: string;
  meal: MealKey;
  onSaved?: () => void;
}) {
  const [text, setText] = useState("");
  const [listening, setListening] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const date = todayKey();
  const supported =
    typeof window !== "undefined" &&
    ("SpeechRecognition" in window || "webkitSpeechRecognition" in window);

  const dictate = () => {
    setError(null);
    setNote(null);
    const Ctor = (
      window as unknown as {
        SpeechRecognition?: new () => {
          lang: string;
          interimResults: boolean;
          onresult: (e: {
            results: { 0: { transcript: string } }[];
          }) => void;
          onerror: () => void;
          onend: () => void;
          start: () => void;
        };
        webkitSpeechRecognition?: new () => {
          lang: string;
          interimResults: boolean;
          onresult: (e: {
            results: { 0: { transcript: string } }[];
          }) => void;
          onerror: () => void;
          onend: () => void;
          start: () => void;
        };
      }
    ).SpeechRecognition ??
      (
        window as unknown as {
          webkitSpeechRecognition?: new () => {
            lang: string;
            interimResults: boolean;
            onresult: (e: {
              results: { 0: { transcript: string } }[];
            }) => void;
            onerror: () => void;
            onend: () => void;
            start: () => void;
          };
        }
      ).webkitSpeechRecognition;
    if (!Ctor) {
      setError(
        "Tu navegador no tiene dictado por voz. Escribe aquí abajo qué comiste.",
      );
      return;
    }
    const rec = new Ctor();
    rec.lang = "es-MX";
    rec.interimResults = false;
    rec.onresult = (e) => {
      const transcript = e.results[0]?.[0]?.transcript ?? "";
      if (transcript) setText(transcript);
    };
    rec.onerror = () => {
      setListening(false);
      setError("No se escuchó bien. Inténtalo de nuevo o escríbelo.");
    };
    rec.onend = () => setListening(false);
    setListening(true);
    rec.start();
  };

  const submit = () => {
    if (text.trim().length < 3) {
      setError("Dicta o escribe qué comiste, por ejemplo: «comí dos huevos con frijoles».");
      return;
    }
    setBusy(true);
    setError(null);
    setNote(null);
    api
      .voiceAddFood({ token, date, meal, text: text.trim() })
      .then((res) => {
        const entry = res.entry as { calories?: number };
        setNote(
          `Guardado en tu ${MEALS.find((m) => m.key === meal)?.label.toLowerCase()}: ${entry.calories ?? 0} kcal.`,
        );
        setText("");
        window.dispatchEvent(new Event("foodlog-saved"));
        onSaved?.();
      })
      .catch((err: unknown) =>
        setError(
          err instanceof Error ? err.message : "No se pudo guardar. Inténtalo de nuevo.",
        ),
      )
      .finally(() => setBusy(false));
  };

  return (
    <div className="mt-4 rounded-lg bg-[var(--surface-alt)] p-3">
      <p className="font-semibold">Registrar hablando</p>
      <p className="mt-0.5 text-sm text-[var(--dim)]">
        {supported
          ? "Toca el micrófono y di qué comiste. La app calcula las calorías y lo suma a tu registro."
          : "Tu navegador no tiene dictado por voz; escribe aquí qué comiste y la app calcula las calorías igual."}
      </p>
      <div className="mt-2 flex gap-2">
        <input
          className={inputCls}
          placeholder="Ej. Comí dos huevos con frijoles"
          aria-label="Qué comiste, dictado o escrito"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        {supported && (
          <button
            type="button"
            onClick={dictate}
            disabled={listening}
            aria-label="Dictar por voz"
            className="shrink-0 rounded-lg bg-[var(--accent)] px-4 font-bold text-[#16181d] disabled:opacity-50"
          >
            {listening ? "Escuchando…" : "🎙 Dictar"}
          </button>
        )}
      </div>
      <button
        type="button"
        disabled={busy}
        onClick={submit}
        className="mt-2 w-full rounded-lg bg-[var(--surface)] py-2.5 font-bold disabled:opacity-50"
      >
        {busy ? "Calculando…" : "Calcular y agregar"}
      </button>
      {note && (
        <p role="status" className="mt-3 font-semibold">
          {note}
        </p>
      )}
      {error && (
        <p role="alert" className="mt-3 font-semibold">
          {error}
        </p>
      )}
    </div>
  );
}

/* ------- 7) Ayuno intermitente (0023) ------- */

const FAST_PLANS = [
  { plan: "12:12", hours: 12, label: "12:12 · suave" },
  { plan: "14:10", hours: 14, label: "14:10" },
  { plan: "16:8", hours: 16, label: "16:8 · el más usado" },
  { plan: "18:6", hours: 18, label: "18:6 · avanzado" },
] as const;

interface FastingSession {
  id: number;
  plan: string;
  targetHours: number;
  startedAt: string;
  endsAt: string;
  endedAt: string | null;
  completed: boolean;
}

function fmtClock(iso: string): string {
  return new Date(iso).toLocaleTimeString("es-MX", {
    hour: "numeric",
    minute: "2-digit",
  });
}

function fmtDuration(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function FastingSection({ token }: { token: string }) {
  const [current, setCurrent] = useState<FastingSession | null>(null);
  const [history, setHistory] = useState<FastingSession[]>([]);
  const [selected, setSelected] = useState<string>("16:8");
  const [customHours, setCustomHours] = useState("20");
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);

  const load = useCallback(() => {
    api
      .getFasting({ token })
      .then((res) => {
        setCurrent(res.current);
        setHistory(res.history);
      })
      .catch(() => {});
  }, [token]);

  useEffect(load, [load]);
  useEffect(() => {
    if (!current) return;
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [current]);

  const start = () => {
    const planInfo = FAST_PLANS.find((p) => p.plan === selected);
    const hours =
      selected === "personalizado" ? Number(customHours) : planInfo?.hours;
    if (!hours || hours < 1 || hours > 72) {
      setError("El ayuno debe ser de 1 a 72 horas.");
      return;
    }
    setBusy(true);
    setError(null);
    setNote(null);
    api
      .startFasting({
        token,
        plan: selected === "personalizado" ? `${hours} h` : selected,
        targetHours: hours,
      })
      .then(() => {
        load();
        setNote(
          "Ayuno iniciado. Si tienes los avisos activos, te avisamos al completar.",
        );
      })
      .catch((err: unknown) =>
        setError(err instanceof Error ? err.message : "No se pudo iniciar."),
      )
      .finally(() => setBusy(false));
  };

  const end = () => {
    setBusy(true);
    setError(null);
    api
      .endFasting({ token })
      .then((res) => {
        load();
        setNote(
          res.completed
            ? `¡Ayuno completado! Fueron ${res.hours} horas. Ya puedes comer.`
            : `Ayuno terminado a las ${res.hours} horas. Cada intento cuenta.`,
        );
      })
      .catch((err: unknown) =>
        setError(err instanceof Error ? err.message : "No se pudo terminar."),
      )
      .finally(() => setBusy(false));
  };

  const elapsed = current ? nowMs - new Date(current.startedAt).getTime() : 0;
  const total = current ? current.targetHours * 3600_000 : 1;
  const pct = Math.min(100, Math.round((elapsed / total) * 100));
  const done = current != null && elapsed >= total;

  return (
    <section
      aria-label="Ayuno intermitente"
      className="rounded-xl bg-[var(--surface)] p-5"
    >
      <h2 className="font-display text-3xl font-semibold tracking-wide uppercase">
        Ayuno intermitente
      </h2>
      {current ? (
        <div className="mt-3">
          <p className="text-center text-5xl font-bold tabular-nums">
            {fmtDuration(elapsed)}
          </p>
          <p className="mt-1 text-center text-[var(--dim)]">
            Plan {current.plan} · empezaste a las {fmtClock(current.startedAt)}{" "}
            · terminas a las {fmtClock(current.endsAt)}
          </p>
          <div
            className="mt-3 h-3 overflow-hidden rounded-full bg-[var(--surface-alt)]"
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Ayuno al ${pct} por ciento`}
          >
            <div
              className="h-full rounded-full bg-[var(--accent)]"
              style={{ width: `${pct}%` }}
            />
          </div>
          <p className="mt-2 text-center font-semibold">
            {done
              ? "¡Ayuno completado! Ya puedes comer."
              : `Te faltan ${fmtDuration(total - elapsed)}`}
          </p>
          <button
            type="button"
            disabled={busy}
            onClick={end}
            className="font-display mt-3 w-full rounded-lg bg-[var(--accent)] py-3 text-2xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-50"
          >
            {done ? "Terminar y guardar" : "Terminar ayuno"}
          </button>
        </div>
      ) : (
        <div className="mt-3">
          <p className="text-[var(--dim)]">
            Elige tu plan: las horas sin comer y las horas para comer. Agua,
            café y té sin azúcar no rompen el ayuno.
          </p>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Plan de ayuno">
            {FAST_PLANS.map((p) => (
              <button
                key={p.plan}
                type="button"
                aria-pressed={selected === p.plan}
                onClick={() => setSelected(p.plan)}
                className={`rounded-full px-4 py-1.5 font-semibold ${
                  selected === p.plan
                    ? "bg-[var(--accent)] text-[#16181d]"
                    : "bg-[var(--surface-alt)]"
                }`}
              >
                {p.label}
              </button>
            ))}
            <button
              type="button"
              aria-pressed={selected === "personalizado"}
              onClick={() => setSelected("personalizado")}
              className={`rounded-full px-4 py-1.5 font-semibold ${
                selected === "personalizado"
                  ? "bg-[var(--accent)] text-[#16181d]"
                  : "bg-[var(--surface-alt)]"
              }`}
            >
              Personalizado
            </button>
          </div>
          {selected === "personalizado" && (
            <label className="mt-3 block max-w-44">
              <span className="mb-1 block text-sm font-semibold">
                Horas de ayuno
              </span>
              <input
                className={inputCls}
                inputMode="numeric"
                value={customHours}
                onChange={(e) => setCustomHours(e.target.value)}
              />
            </label>
          )}
          <button
            type="button"
            disabled={busy}
            onClick={start}
            className="font-display mt-4 w-full rounded-lg bg-[var(--accent)] py-3 text-2xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-50"
          >
            Iniciar ayuno
          </button>
        </div>
      )}
      {note && (
        <p role="status" className="mt-3 font-semibold">
          {note}
        </p>
      )}
      {error && (
        <p role="alert" className="mt-3 font-semibold">
          {error}
        </p>
      )}
      {history.length > 0 && (
        <div className="mt-4">
          <h3 className="font-semibold">Tus ayunos anteriores</h3>
          <ul className="mt-1 divide-y divide-[var(--border)]">
            {history.slice(0, 7).map((h) => {
              const hours = h.endedAt
                ? Math.round(
                    ((new Date(h.endedAt).getTime() -
                      new Date(h.startedAt).getTime()) /
                      3600_000) *
                      10,
                  ) / 10
                : 0;
              return (
                <li key={h.id} className="flex justify-between py-2 text-sm">
                  <span>
                    {new Date(h.startedAt).toLocaleDateString("es-MX")} · plan{" "}
                    {h.plan}
                  </span>
                  <span className="font-semibold">
                    {hours} h {h.completed ? "· completado ✓" : ""}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}

/* ------- 8) Racha de días y retos (0023) ------- */

interface ChallengesData {
  monthKey: string;
  optedIn: boolean;
  my: { trainDays: number; foodDays: number };
  goals: { trainDays: number; foodDays: number };
  board: {
    username: string;
    trainDays: number;
    foodDays: number;
    score: number;
    likes: number;
    likedByMe: boolean;
    isMe: boolean;
  }[];
  streak: {
    current: number;
    best: number;
    activeToday: boolean;
    medals: { days: number; earned: boolean }[];
  };
}

export function StreakCard({ token }: { token: string }) {
  const [data, setData] = useState<ChallengesData | null>(null);
  const date = todayKey();
  const load = useCallback(() => {
    api
      .getChallenges({ token, today: date })
      .then((res) => setData(res))
      .catch(() => {});
  }, [token, date]);
  useEffect(() => {
    load();
    window.addEventListener("foodlog-saved", load);
    window.addEventListener("setlog-saved", load);
    return () => {
      window.removeEventListener("foodlog-saved", load);
      window.removeEventListener("setlog-saved", load);
    };
  }, [load]);
  if (!data) return null;
  const { streak } = data;
  const nextMedal = streak.medals.find((m) => !m.earned);
  return (
    <section
      aria-label="Tu racha de días"
      className="rounded-xl bg-[var(--surface)] p-5"
    >
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="font-display text-3xl font-semibold tracking-wide uppercase">
          Tu racha
        </h2>
        <p className="text-4xl font-bold">
          🔥 {streak.current}{" "}
          <span className="text-lg font-semibold text-[var(--dim)]">
            {streak.current === 1 ? "día" : "días"} seguidos
          </span>
        </p>
      </div>
      <p className="mt-1 text-[var(--dim)]">
        {streak.activeToday
          ? "Hoy ya sumaste. Mañana sigue la racha."
          : streak.current > 0
            ? "Entrena o registra tu comida hoy para no perder la racha."
            : "Entrena o registra tu comida hoy y empieza tu racha."}{" "}
        Tu mejor racha: {streak.best} días.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {streak.medals.map((m) => (
          <span
            key={m.days}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              m.earned
                ? "bg-[var(--accent)] text-[#16181d]"
                : "bg-[var(--surface-alt)] text-[var(--dim)]"
            }`}
          >
            {m.earned ? "★" : "○"} {m.days} días
          </span>
        ))}
      </div>
      {nextMedal && (
        <p className="mt-2 text-sm text-[var(--dim)]">
          Siguiente medalla: {nextMedal.days} días seguidos.
        </p>
      )}
    </section>
  );
}

export function ChallengesSection({ token }: { token: string }) {
  const [data, setData] = useState<ChallengesData | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const date = todayKey();
  const load = useCallback(() => {
    api
      .getChallenges({ token, today: date })
      .then((res) => setData(res))
      .catch(() => {});
  }, [token, date]);
  useEffect(load, [load]);

  if (!data) return null;
  const monthName = new Date(`${data.monthKey}-15T12:00:00`).toLocaleDateString(
    "es-MX",
    { month: "long" },
  );

  const toggleOptIn = () => {
    setBusy(true);
    setError(null);
    api
      .setChallengeOptIn({ token, optedIn: !data.optedIn })
      .then(() => load())
      .catch((err: unknown) =>
        setError(err instanceof Error ? err.message : "No se pudo guardar."),
      )
      .finally(() => setBusy(false));
  };

  const like = (username: string) => {
    api
      .likeChallengeUser({ token, username, today: date })
      .then(() => load())
      .catch((err: unknown) =>
        setError(err instanceof Error ? err.message : "No se pudo dar ánimo."),
      );
  };

  const bar = (label: string, value: number, goal: number) => (
    <div>
      <div className="flex justify-between text-sm">
        <span className="font-semibold">{label}</span>
        <span>
          {value} de {goal} días{value >= goal ? " · ¡reto cumplido! ✓" : ""}
        </span>
      </div>
      <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-[var(--surface-alt)]">
        <div
          className="h-full rounded-full bg-[var(--accent)]"
          style={{ width: `${Math.min(100, (value / goal) * 100)}%` }}
        />
      </div>
    </div>
  );

  return (
    <section aria-label="Retos del mes">
      <h3 className="font-display text-2xl font-semibold tracking-wide uppercase">
        Retos de {monthName}
      </h3>
      <p className="mt-1 text-[var(--dim)]">
        Tu avance se suma solo con tus registros. Sin trampas: cada día
        que entrenas o registras tu comida cuenta.
      </p>
      <div className="mt-3 space-y-3 rounded-xl bg-[var(--surface)] p-4">
        {bar("Entrenar 12 días en el mes", data.my.trainDays, data.goals.trainDays)}
        {bar("Registrar tu comida 20 días", data.my.foodDays, data.goals.foodDays)}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-[var(--surface)] p-4">
        <p className="text-sm">
          <strong>Tabla de posiciones.</strong> Si participas, los demás
          solo ven tu nombre de usuario y tu avance. Nada de tu peso ni
          tu salud. Puedes salir cuando quieras.
        </p>
        <button
          type="button"
          disabled={busy}
          onClick={toggleOptIn}
          aria-pressed={data.optedIn}
          className={`shrink-0 rounded-full px-4 py-2 font-bold disabled:opacity-50 ${
            data.optedIn
              ? "bg-[var(--surface-alt)]"
              : "bg-[var(--accent)] text-[#16181d]"
          }`}
        >
          {data.optedIn ? "Salir" : "Participar"}
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-3 font-semibold">
          {error}
        </p>
      )}
      {data.board.length > 0 ? (
        <ol className="mt-3 divide-y divide-[var(--border)] rounded-xl bg-[var(--surface)] px-4">
          {data.board.map((row, i) => (
            <li key={row.username} className="flex items-center gap-3 py-3">
              <span className="w-8 shrink-0 text-lg font-bold">{i + 1}.</span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">
                  {row.username}
                  {row.isMe ? " (tú)" : ""}
                </p>
                <p className="text-sm text-[var(--dim)]">
                  {row.trainDays} días de entreno · {row.foodDays} de comida
                  · avance {Math.round(row.score)}%
                </p>
              </div>
              {!row.isMe && (
                <button
                  type="button"
                  onClick={() => like(row.username)}
                  aria-pressed={row.likedByMe}
                  aria-label={`Dar ánimo a ${row.username}`}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-sm font-bold ${
                    row.likedByMe
                      ? "bg-[var(--accent)] text-[#16181d]"
                      : "bg-[var(--surface-alt)]"
                  }`}
                >
                  ♥ {row.likes}
                </button>
              )}
              {row.isMe && (
                <span className="shrink-0 text-sm font-semibold text-[var(--dim)]">
                  ♥ {row.likes}
                </span>
              )}
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-3 text-[var(--dim)]">
          Todavía nadie participa este mes. Sé el primero.
        </p>
      )}
    </section>
  );
}
