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
import { useCallback, useEffect, useMemo, useState } from "react";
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
