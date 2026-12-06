// Presentación visual de la dieta, como el carrusel de referencia:
// portada con el plan, franja de claves, tarjetas por comida con foto
// del platillo y cantidades exactas, "Arma tu plato" con foto por
// grupo y pie motivador. Solo presentación: los datos, las calorías,
// la proteína y los filtros salen de buildDiet (diet.ts) sin cambios.
import { useEffect, useMemo, useRef, useState } from "react";
import type {
  DietMeal,
  DietPlan,
  DishRecipe,
  FoodGroup,
  PlateBuilderOption,
  PlateGroup,
  PlateItem,
  SavedPlate,
} from "./diet";
import {
  conditionKeys,
  formatFechaCorta,
  monthlyAdjustmentChange,
  namePlate,
  plateSaveBlockedReason,
  scaleDish,
  searchDishes,
  dishOriginBadge,
  sumPlate,
  todayISO,
  type DietCycle,
} from "./diet";
import { CAFE_QUETZAL_LINE } from "./cafeQuetzal";
import { useUi } from "./i18n";
import type { DietAdjustment, LocalProfile } from "./offline";
import { api } from "./api";
import { currentWatermarkIdentity, watermarkLabel } from "./antiCopy";
import {
  chefCacheKey,
  chefReadyText,
  chefSpeechText,
  chefTotalSeconds,
  chefVoiceEnabled,
  chefVoiceSupported,
  fmtChefClock,
  genericChefGuide,
  loadChefGuide,
  loadChefSeenIds,
  markChefDishSeen,
  mealForHour,
  recommendChefDish,
  saveChefGuide,
  setChefVoiceEnabled,
  speakChefGuide,
  speakChefRecommendation,
  stopChefVoice,
  type ChefCandidateDish,
  type ChefGuide,
  type ChefRecommendation,
} from "./chef";
import type { GeminiVoiceFailure } from "./geminiVoice";
import {
  DIET_COVER,
  UniquePhotoPicker,
  groupPhotoKey,
  mealHeroPhoto,
  parseOptionItems,
  type FoodItem,
} from "./foodPhotos";

// Repartidor de fotos de una tarjeta suelta (sin vista que la
// comparta): sin foto repetida dentro de la tarjeta. Cuando la
// tarjeta recibe `photos` de su vista, manda el de la vista.
function useCardPhotos(photos?: UniquePhotoPicker | null): UniquePhotoPicker {
  const own = useMemo(() => new UniquePhotoPicker(), []);
  const picker = photos ?? own;
  if (!photos) picker.reset();
  return picker;
}

// Foto con respaldo: si no carga (sin internet o enlace caído), se
// muestra el bloque de color sin romper la tarjeta.
export function FoodPhotoImg({
  photo,
  alt,
  className,
}: {
  photo: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <div aria-hidden className={"bg-[var(--surface-alt)] " + (className ?? "")} />;
  }
  return (
    <img
      src={photo}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

// Un alimento con su foto y su cantidad exacta: "Pollo · 115 g".
function FoodChip({ item }: { item: FoodItem }) {
  return (
    <span className="flex items-center gap-2 rounded-full bg-[var(--surface-alt)] py-1 pr-3 pl-1 text-sm">
      {item.photo ? (
        <FoodPhotoImg
          photo={item.photo.photo}
          alt={item.label}
          className="h-9 w-9 shrink-0 rounded-full object-cover"
        />
      ) : null}
      <span>
        <strong>{item.label}</strong>
        {item.qty ? " · " + item.qty : ""}
      </span>
    </span>
  );
}

// Una comida del día: foto del platillo, kcal y proteína, y sus
// opciones como chips con foto y cantidad exacta. `photos` es el
// repartidor de la vista: cada foto sale una sola vez en toda la
// vista de dieta; sin él, la tarjeta reparte solo dentro de sí misma.
export function MealCard({
  meal,
  photos,
}: {
  meal: DietMeal;
  photos?: UniquePhotoPicker | null;
}) {
  const picker = useCardPhotos(photos);
  const hero = picker.claim(mealHeroPhoto(meal.name));
  return (
    <article className="overflow-hidden rounded-xl bg-[var(--surface)] shadow-sm">
      <div className="relative">
        {hero ? (
          <FoodPhotoImg
            photo={hero.photo}
            alt={"Foto de " + meal.name.toLowerCase()}
            className="h-44 w-full object-cover"
          />
        ) : (
          <div aria-hidden className="h-44 w-full bg-[var(--surface-alt)]" />
        )}
        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/20 to-transparent p-4">
          <h4 className="font-display text-3xl leading-none font-bold text-white uppercase">
            {meal.name}
          </h4>
          <span className="mt-1 text-sm font-semibold text-white/90">
            ≈ {meal.calories} kcal · {meal.proteinG} g de proteína
          </span>
        </div>
      </div>
      <div className="space-y-3 p-4">
        {meal.options.map((o, i) => (
          <div key={i} className="rounded-lg bg-[var(--surface-alt)]/60 p-3">
            <p className="mb-2 text-xs font-semibold tracking-wide text-[var(--dim)] uppercase">
              Opción {i + 1}
            </p>
            <div className="flex flex-wrap gap-2">
              {parseOptionItems(o, picker).map((item, j) => (
                <FoodChip key={j} item={item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

// Franja de claves del plan, como en el carrusel: se repite lo que
// hace que funcione. El agua es la del plan (unos 35 ml por kilo).
export function KeysStrip({ waterLiters }: { waterLiters: number }) {
  const keys = [
    "Más proteína en cada comida",
    "Más energía para entrenar",
    "Hidratación: " + waterLiters + " L de agua al día",
    "Fuerza + progresión + descanso",
    "Duerme 7–9 horas",
  ];
  return (
    <div className="rounded-xl bg-[var(--accent)] p-4">
      <p className="font-display text-xl font-bold tracking-wide text-[#16181d] uppercase">
        Las claves de tu plan
      </p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {keys.map((k) => (
          <li
            key={k}
            className="rounded-full bg-white/85 px-3 py-1 text-sm font-semibold text-[#16181d]"
          >
            ✓ {k}
          </li>
        ))}
      </ul>
    </div>
  );
}

// La regla del plato en 3 pasos, con foto por paso. Las fotos salen
// del repartidor de la vista, sin repetir las de las comidas ni las
// de los grupos.
export function PlateRuleSteps({
  steps,
  photos,
}: {
  steps: string[];
  photos?: UniquePhotoPicker | null;
}) {
  const picker = useCardPhotos(photos);
  const stepPhotos = ["Verduras", "Proteínas", "Carbohidratos"].map((g) => {
    const key = groupPhotoKey(g);
    return key ? picker.pickKey(key) : null;
  });
  return (
    <ol className="mt-3 grid gap-3 sm:grid-cols-3">
      {steps.map((step, i) => (
        <li
          key={step}
          className="overflow-hidden rounded-xl bg-[var(--surface)] shadow-sm"
        >
          {stepPhotos[i] ? (
            <FoodPhotoImg
              photo={stepPhotos[i]!.photo}
              alt={step}
              className="h-24 w-full object-cover"
            />
          ) : null}
          <p className="p-3 font-semibold">
            <span className="mr-1 text-[var(--accent-ink)]">{i + 1}.</span>
            {step}
          </p>
        </li>
      ))}
    </ol>
  );
}

// Un grupo de "Arma tu plato": foto, descripción y sus opciones como
// chips con foto y cantidad exacta. La foto del encabezado y las de
// los chips salen del repartidor de la vista, sin repetir.
export function PlateGroupCard({
  group,
  photos,
}: {
  group: FoodGroup;
  photos?: UniquePhotoPicker | null;
}) {
  const picker = useCardPhotos(photos);
  const key = groupPhotoKey(group.name);
  const photo = key ? picker.pickKey(key) : null;
  return (
    <article className="overflow-hidden rounded-xl bg-[var(--surface)] shadow-sm">
      {photo ? (
        <FoodPhotoImg
          photo={photo.photo}
          alt={"Foto de " + group.name.toLowerCase()}
          className="h-36 w-full object-cover"
        />
      ) : null}
      <div className="p-4">
        <h4 className="font-display text-2xl font-semibold tracking-wide uppercase">
          {group.name}
        </h4>
        <p className="mt-1 text-[var(--dim)]">{group.blurb}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {group.options.flatMap((o) => parseOptionItems(o, picker)).map((item, i) => (
            <FoodChip key={i} item={item} />
          ))}
        </div>
      </div>
    </article>
  );
}

// -------------------- Constructor de platos --------------------
// "Arma tu plato" interactivo: cada opción se toca para agregarla a
// "Tu plato". Cada ingrediente suma sus kcal y su proteína en vivo y
// el nombre del platillo se arma solo (proteína + carbohidrato +
// verdura). "Agregar a mi dieta" guarda el plato como la comida
// elegida del día; si la dieta del doctor está activa, no se puede
// guardar (el aviso lo dice y el botón no se activa).

// Una comida reemplazada por el plato del usuario: nombre del platillo,
// sus totales y sus ingredientes, con el botón para volver al menú.
export function CustomPlateCard({
  plate,
  onRemove,
}: {
  plate: SavedPlate;
  onRemove: () => void;
}) {
  return (
    <article className="overflow-hidden rounded-xl bg-[var(--surface)] shadow-sm ring-2 ring-[var(--accent)]">
      <div className="p-4">
        <p className="text-xs font-semibold tracking-wide text-[var(--accent-ink)] uppercase">
          Tu plato · reemplaza el menú de ejemplo
        </p>
        <h4 className="font-display mt-1 text-3xl leading-none font-bold uppercase">
          {plate.name}
        </h4>
        <p className="mt-1 text-sm font-semibold">
          ≈ {plate.calories} kcal · {plate.proteinG} g de proteína
        </p>
        {plate.items.some((it) => it.optionId.startsWith("plato-")) ? (
          <p className="mt-2 rounded-lg bg-[#a9852e]/15 px-3 py-2 text-sm font-semibold ring-1 ring-[#a9852e]">
            {CAFE_QUETZAL_LINE}
          </p>
        ) : null}
        <ul className="mt-3 space-y-1">
          {plate.items.map((it) => (
            <li key={it.optionId} className="text-sm">
              {it.label} · {it.qty}
              {it.portions > 1 ? ` × ${it.portions}` : ""} —{" "}
              {it.kcal * it.portions} kcal ·{" "}
              {Math.round(it.proteinG * it.portions * 10) / 10} g de
              proteína
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={onRemove}
          className="mt-4 font-semibold text-[var(--dim)] underline"
        >
          Quitar mi plato y volver al menú
        </button>
      </div>
    </article>
  );
}

// Una opción del constructor: se toca para agregar una porción a "Tu
// plato". Muestra su foto, su cantidad y sus kcal y proteína por
// porción; si ya está en el plato, muestra cuántas porciones lleva.
function PlateOptionChip({
  option,
  portions,
  onAdd,
  onRemove,
  photos,
}: {
  option: PlateBuilderOption;
  portions: number;
  onAdd: () => void;
  onRemove: () => void;
  photos?: UniquePhotoPicker | null;
}) {
  const picker = useCardPhotos(photos);
  const photo = picker.pick(`${option.label} ${option.qty}`);
  const disabled = option.maxPortions <= 0;
  return (
    <span
      className={
        "flex items-center gap-2 rounded-full py-1 pr-2 pl-1 text-sm " +
        (disabled
          ? "bg-[var(--surface-alt)] opacity-60"
          : portions > 0
            ? "bg-[var(--surface-alt)] ring-2 ring-[var(--accent)]"
            : "bg-[var(--surface-alt)]")
      }
    >
      <button
        type="button"
        onClick={onAdd}
        disabled={disabled}
        aria-pressed={portions > 0}
        className="flex min-w-0 flex-1 items-center gap-2 text-left disabled:cursor-default"
      >
        {photo ? (
          <FoodPhotoImg
            photo={photo.photo}
            alt={option.label}
            className="h-9 w-9 shrink-0 rounded-full object-cover"
          />
        ) : null}
        <span className="min-w-0">
          <strong>{option.label}</strong>
          {option.qty ? " · " + option.qty : ""}
          <span className="block text-xs text-[var(--dim)]">
            {option.kcal} kcal · {option.proteinG} g de proteína por porción
          </span>
        </span>
        {portions > 0 ? (
          <span className="font-display shrink-0 rounded-full bg-[var(--accent)] px-2 py-0.5 text-sm font-bold text-[#16181d]">
            ×{portions}
          </span>
        ) : null}
      </button>
      {portions > 0 ? (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Quitar una porción de ${option.label}`}
          className="shrink-0 rounded-full bg-[var(--surface)] px-2 py-0.5 font-bold"
        >
          −
        </button>
      ) : null}
    </span>
  );
}

export function PlateBuilder({
  groups,
  meals,
  savedPlates,
  doctorActive,
  onSave,
  onRemove,
  photos,
}: {
  groups: PlateGroup[];
  meals: { name: string; calories: number; proteinG: number }[];
  savedPlates: SavedPlate[];
  doctorActive: boolean;
  onSave: (mealName: string, plate: SavedPlate) => Promise<void>;
  onRemove: (mealName: string) => Promise<void>;
  photos?: UniquePhotoPicker | null;
}) {
  // Las fotos de los encabezados de grupo y de cada opción salen del
  // repartidor de la vista, sin repetir las de las comidas ni entre sí.
  const picker = useCardPhotos(photos);
  const [mealName, setMealName] = useState(() =>
    meals.some((m) => m.name === "Comida")
      ? "Comida"
      : (meals[0]?.name ?? ""),
  );
  const [items, setItems] = useState<PlateItem[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const target = meals.find((m) => m.name === mealName) ?? null;
  const totals = sumPlate(items);
  const dishName = namePlate(items);
  const saved = savedPlates.find((p) => p.mealName === mealName) ?? null;
  const blockedReason = plateSaveBlockedReason(doctorActive);

  // Al cambiar de comida, si ya hay un plato guardado para esa comida,
  // se carga en el constructor para editarlo; si no, se empieza vacío.
  useEffect(() => {
    const p = savedPlates.find((x) => x.mealName === mealName);
    setItems(p ? p.items.map((it) => ({ ...it })) : []);
    setError(null);
    setNotice(null);
    // Solo al cambiar de comida: no recargar mientras se arma el plato.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mealName]);

  const addPortion = (option: PlateBuilderOption) => {
    if (option.maxPortions <= 0) return;
    setItems((prev) => {
      const i = prev.findIndex((it) => it.optionId === option.id);
      if (i >= 0) {
        const cur = prev[i];
        if (cur.portions >= option.maxPortions) return prev;
        const next = [...prev];
        next[i] = { ...cur, portions: cur.portions + 1 };
        return next;
      }
      return [
        ...prev,
        {
          optionId: option.id,
          group: option.group,
          label: option.label,
          qty: option.qty,
          dish: option.dish,
          short: option.short,
          kcal: option.kcal,
          proteinG: option.proteinG,
          portions: 1,
        },
      ];
    });
    setNotice(null);
    setError(null);
  };

  const removePortion = (optionId: string) => {
    setItems((prev) => {
      const i = prev.findIndex((it) => it.optionId === optionId);
      if (i < 0) return prev;
      const cur = prev[i];
      if (cur.portions > 1) {
        const next = [...prev];
        next[i] = { ...cur, portions: cur.portions - 1 };
        return next;
      }
      return prev.filter((_, j) => j !== i);
    });
    setNotice(null);
    setError(null);
  };

  // ¿Cómo va el plato contra la meta de esta comida? Lenguaje sencillo.
  const compareText =
    items.length === 0
      ? "Toca los ingredientes de abajo para armar tu plato."
      : !target
        ? null
        : totals.calories >= target.calories * 0.85 &&
            totals.calories <= target.calories * 1.15 &&
            totals.proteinG >= target.proteinG * 0.8
          ? "Vas muy bien: tu plato está cerca de la meta."
          : totals.calories < target.calories * 0.85 ||
              totals.proteinG < target.proteinG * 0.8
            ? "Tu plato está por debajo de la meta: agrega una porción más de proteína o carbohidratos."
            : "Tu plato se pasa de la meta: quita una porción.";

  const handleSave = async () => {
    if (items.length === 0 || blockedReason || !mealName) return;
    setBusy(true);
    setError(null);
    try {
      await onSave(mealName, {
        mealName,
        name: dishName,
        items,
        calories: totals.calories,
        proteinG: totals.proteinG,
      });
      setNotice(
        `Tu plato "${dishName}" quedó guardado como tu ${mealName.toLowerCase()}.`,
      );
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "No se pudo guardar tu plato. Inténtalo de nuevo.",
      );
    } finally {
      setBusy(false);
    }
  };

  const handleRemove = async () => {
    if (!mealName) return;
    setBusy(true);
    setError(null);
    try {
      await onRemove(mealName);
      setItems([]);
      setNotice("Tu plato se quitó y volvió el menú de ejemplo.");
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "No se pudo quitar tu plato. Inténtalo de nuevo.",
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <p className="font-semibold">¿Para qué comida es tu plato?</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {meals.map((m) => (
            <button
              key={m.name}
              type="button"
              aria-pressed={mealName === m.name}
              onClick={() => setMealName(m.name)}
              className={
                "rounded-lg px-4 py-2 font-semibold " +
                (mealName === m.name
                  ? "bg-[var(--accent)] text-[#16181d]"
                  : "bg-[var(--surface-alt)]")
              }
            >
              {m.name}
            </button>
          ))}
        </div>
      </div>

      <section
        aria-label="Tu plato"
        className="rounded-xl bg-[var(--surface)] p-4 shadow-sm"
      >
        <h4 className="font-display text-2xl font-semibold tracking-wide uppercase">
          Tu plato
        </h4>
        {items.length === 0 ? (
          <p className="mt-2 text-[var(--dim)]">
            Todavía no tiene ingredientes.
          </p>
        ) : (
          <>
            <p className="font-display mt-2 text-3xl leading-tight font-bold">
              {dishName}
            </p>
            <ul className="mt-2 space-y-1">
              {items.map((it) => (
                <li
                  key={it.optionId}
                  className="flex items-center justify-between gap-2 text-sm"
                >
                  <span>
                    {it.label} · {it.qty}
                    {it.portions > 1 ? ` × ${it.portions}` : ""}
                  </span>
                  <span className="shrink-0 font-semibold">
                    {it.kcal * it.portions} kcal ·{" "}
                    {Math.round(it.proteinG * it.portions * 10) / 10} g de
                    proteína
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
        <div className="mt-3 rounded-lg bg-[var(--surface-alt)]/60 p-3">
          <p className="text-lg">
            Total de tu plato:{" "}
            <strong>
              {totals.calories} kcal · {totals.proteinG} g de proteína
            </strong>
          </p>
          {target ? (
            <p className="text-sm text-[var(--dim)]">
              Meta de {target.name.toLowerCase()}: {target.calories} kcal ·{" "}
              {target.proteinG} g de proteína
            </p>
          ) : null}
          {compareText ? (
            <p className="mt-1 text-sm font-semibold">{compareText}</p>
          ) : null}
        </div>
        {blockedReason ? (
          <p className="mt-3 rounded-lg bg-[var(--surface-alt)] p-3 text-sm">
            {blockedReason}
          </p>
        ) : null}
        {saved ? (
          <p className="mt-3 text-sm text-[var(--dim)]">
            Ya tienes un plato guardado para {mealName.toLowerCase()}: "
            {saved.name}". Si lo cambias y lo guardas, se reemplaza.
          </p>
        ) : null}
        {error ? (
          <p className="mt-3 font-semibold text-red-600">{error}</p>
        ) : null}
        {notice ? (
          <p className="mt-3 font-semibold text-[var(--accent-ink)]">
            {notice}
          </p>
        ) : null}
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleSave}
            disabled={busy || items.length === 0 || !!blockedReason}
            className="font-display rounded-lg bg-[var(--accent)] px-5 py-2.5 text-xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-50"
          >
            {busy ? "Guardando…" : "Agregar a mi dieta"}
          </button>
          {saved ? (
            <button
              type="button"
              onClick={handleRemove}
              disabled={busy}
              className="rounded-lg bg-[var(--surface-alt)] px-4 py-2.5 font-semibold disabled:opacity-50"
            >
              Quitar mi plato
            </button>
          ) : null}
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        {groups.map((group) => (
          <article
            key={group.name}
            className="overflow-hidden rounded-xl bg-[var(--surface)] shadow-sm"
          >
            {(() => {
              const key = groupPhotoKey(group.name);
              const photo = key ? picker.pickKey(key) : null;
              return photo ? (
                <FoodPhotoImg
                  photo={photo.photo}
                  alt={"Foto de " + group.name.toLowerCase()}
                  className="h-36 w-full object-cover"
                />
              ) : null;
            })()}
            <div className="p-4">
              <h4 className="font-display text-2xl font-semibold tracking-wide uppercase">
                {group.name}
              </h4>
              <p className="mt-1 text-[var(--dim)]">{group.blurb}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.options.map((o) => {
                  const portions =
                    items.find((it) => it.optionId === o.id)?.portions ?? 0;
                  return (
                    <PlateOptionChip
                      key={o.id}
                      option={o}
                      portions={portions}
                      onAdd={() => addPortion(o)}
                      onRemove={() => removePortion(o.id)}
                      photos={picker}
                    />
                  );
                })}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

// -------------------- "Quiero comer…" --------------------
// Desglose de un platillo por ingredientes: la persona escribe lo
// que se le antoja (por ejemplo "alambre") o toca una sugerencia, y
// la app le muestra qué lleva el platillo, con la cantidad de cada
// ingrediente ajustada a su meta de esa comida y sus kcal y proteína
// exactas. "Agregar a mi dieta" lo guarda como su comida, igual que
// en "Arma tu plato"; si la dieta del doctor está activa, no se
// puede guardar (el aviso lo dice y el botón no se activa).
// Aviso sonoro del chef cuando el platillo ya está listo: igual que
// el del temporizador de ejercicios (tono + vibración).
function chefBeep(): void {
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

export function DishBreakdown({
  profile,
  meals,
  savedPlates,
  doctorActive,
  doctorDiet = null,
  onSave,
  onRemove,
  token = "",
}: {
  profile: LocalProfile;
  meals: { name: string; calories: number; proteinG: number }[];
  savedPlates: SavedPlate[];
  doctorActive: boolean;
  // La dieta que le hizo su nutriólogo, si la tiene: la recomendación
  // del chef solo ofrece platillos cuya proteína dejó el doctor.
  doctorDiet?: DietPlan | null;
  onSave: (mealName: string, plate: SavedPlate) => Promise<void>;
  onRemove: (mealName: string) => Promise<void>;
  token?: string;
}) {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  // La comida que toca según la hora: en la mañana el desayuno, al
  // mediodía la comida y en la noche la cena.
  const [mealName, setMealName] = useState(() => {
    const now = mealForHour(new Date().getHours());
    return meals.some((m) => m.name === now)
      ? now
      : meals.some((m) => m.name === "Comida")
        ? "Comida"
        : (meals[0]?.name ?? "");
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  // Chef virtual: guía paso a paso del platillo elegido.
  const [chefOpen, setChefOpen] = useState(false);
  const [chefLoading, setChefLoading] = useState(false);
  const [chefGuide, setChefGuide] = useState<ChefGuide | null>(null);
  const [chefBasic, setChefBasic] = useState(false);
  // Voz del chef: lee los pasos en voz alta; la persona la apaga y
  // sigue leyendo los pasos en texto. Este mismo interruptor apaga
  // también la voz de la recomendación del chef.
  const [chefVoiceOn, setChefVoiceOn] = useState(chefVoiceEnabled());
  // Si la voz del chef no sonó, se avisa EL MOTIVO en palabras
  // sencillas, igual que el nutriólogo: sin sesión, sin internet,
  // cuota del día agotada, servidor o teléfono bloqueando el audio.
  // Antes decía siempre "revisa tu internet" aunque el internet
  // estuviera bien y lo que se había acabado era la cuota de voz.
  const [chefVoiceError, setChefVoiceError] = useState<string | null>(null);
  // Por qué no sonó la voz del chef, en palabras sencillas (mismo
  // texto que el nutriólogo): la cuota es cuando se acabó la voz
  // gratis del día; se libera a medianoche, hora del Pacífico.
  const chefVoiceErrorText = (reason: GeminiVoiceFailure): string => {
    if (reason === "sin-sesion")
      return "La voz no sonó: tu sesión ya no es válida. Vuelve a entrar.";
    if (reason === "sin-red")
      return "La voz no sonó: revisa tu internet y toca Escuchar para intentarlo de nuevo.";
    if (reason === "cuota")
      return "La voz no sonó: se acabó la voz gratis de hoy. Vuelve mañana; los pasos se siguen leyendo en texto.";
    if (reason === "reproduccion")
      return "La voz no sonó: el teléfono bloqueó el audio. Toca Escuchar para intentarlo de nuevo.";
    return "La voz no sonó: el servidor no devolvió audio. Toca Escuchar para intentarlo de nuevo.";
  };
  // Platillos que la persona ya vio en esta sección: la recomendación
  // les baja puntos para variar y no repetir siempre el mismo.
  const [chefSeenIds, setChefSeenIds] = useState<string[]>(() =>
    loadChefSeenIds(),
  );
  // Temporizador del chef: cuenta preparación + cocción, como el de
  // ejercicios (iniciar, pausar, reiniciar). Al terminar avisa dentro
  // de la app y, si la persona tiene los avisos prendidos, el
  // servidor también le avisa con la app cerrada.
  const [chefSecondsLeft, setChefSecondsLeft] = useState(0);
  const [chefRunning, setChefRunning] = useState(false);
  const [chefDone, setChefDone] = useState(false);
  const [chefReadyMsg, setChefReadyMsg] = useState<string | null>(null);
  // El país que la persona eligió en la app: los platillos mexicanos
  // van primero y, si es de otro país, también destacan los suyos.
  const { country } = useUi();
  const countryCode = country.code;
  // Marca de agua personal sobre los videos, igual que en los
  // ejercicios: una grabación queda marcada con su origen.
  const watermark = watermarkLabel(currentWatermarkIdentity());

  const results = searchDishes(query, profile, countryCode);
  const selected = results.find((d) => d.id === selectedId) ?? null;
  const target = meals.find((m) => m.name === mealName) ?? null;
  const scaled =
    selected && target
      ? scaleDish(selected, target.calories, target.proteinG, profile)
      : null;
  const saved = savedPlates.find((p) => p.mealName === mealName) ?? null;
  const blockedReason = plateSaveBlockedReason(doctorActive);
  // Sin texto muestra unas sugerencias; al escribir, los que coinciden.
  const shown = query.trim() ? results : results.slice(0, 8);

  // Recomendación del chef: un platillo para la comida que toca,
  // según la meta, la hora, los filtros médicos y lo ya visto. Los
  // candidatos ya vienen filtrados por alergias y condiciones
  // (searchDishes) y ajustados a la meta de esta comida (scaleDish).
  const chefCandidates = useMemo<ChefCandidateDish[]>(() => {
    if (!target) return [];
    const out: ChefCandidateDish[] = [];
    for (const d of results) {
      const s = scaleDish(d, target.calories, target.proteinG, profile);
      if (s.noProtein || s.items.length === 0) continue;
      out.push({
        id: d.id,
        name: d.name,
        blurb: d.blurb,
        proteinLabel:
          s.items.find((it) => it.group === "Proteínas")?.label ??
          s.items[0].label,
        labels: s.items.map((it) => it.label),
        calories: s.totals.calories,
        proteinG: s.totals.proteinG,
        removed: s.removed,
        hasVegetables: s.items.some((it) => it.group === "Verduras"),
      });
    }
    return out;
    // searchDishes devuelve una lista nueva en cada render: se
    // recalcula solo cuando cambia lo que la arma (la búsqueda, la
    // comida o el perfil).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, profile, countryCode, target]);

  // Lo que el doctor dejó para esta comida (sus opciones juntas):
  // solo eso puede recomendar el chef con la dieta del doctor activa.
  const doctorMealText = useMemo(() => {
    if (!doctorActive || !doctorDiet) return null;
    const meal = doctorDiet.meals.find((m) => m.name === mealName);
    const options = meal
      ? meal.options
      : doctorDiet.meals.flatMap((m) => m.options);
    return options.join(" ");
  }, [doctorActive, doctorDiet, mealName]);

  const chefRecommendation = useMemo<ChefRecommendation | null>(() => {
    if (!target || chefCandidates.length === 0) return null;
    return recommendChefDish(chefCandidates, {
      goal: profile.goal,
      mealName,
      hour: new Date().getHours(),
      dateISO: todayISO(),
      targetCalories: target.calories,
      targetProteinG: target.proteinG,
      conditionKeys: conditionKeys(profile),
      seenIds: chefSeenIds,
      doctorMealText,
    });
  }, [
    chefCandidates,
    profile,
    mealName,
    target,
    chefSeenIds,
    doctorMealText,
  ]);

  const markSeen = (dishId: string) => {
    setChefSeenIds(markChefDishSeen(dishId));
  };

  // Escucha la recomendación del chef con la voz natural de Gemini
  // de su instructor (Valeria para mujeres, Marco para la general).
  const chefGuia = profile.sex === "femenino" ? "valeria" : "marco";
  const listenChefRecommendation = () => {
    if (!chefRecommendation || !chefVoiceOn) return;
    setChefVoiceError(null);
    void speakChefRecommendation(
      chefRecommendation.text,
      token,
      chefGuia,
      undefined,
      {
        onError: (reason) => setChefVoiceError(chefVoiceErrorText(reason)),
      },
    );
  };

  const totals = scaled ? scaled.totals : { calories: 0, proteinG: 0 };
  // ¿Cómo va el platillo contra la meta de esta comida? Lenguaje sencillo.
  const compareText =
    !scaled || scaled.items.length === 0
      ? null
      : !target
        ? null
        : totals.calories >= target.calories * 0.85 &&
            totals.calories <= target.calories * 1.15 &&
            totals.proteinG >= target.proteinG * 0.8
          ? "Vas muy bien: este platillo está cerca de la meta."
          : totals.calories < target.calories * 0.85 ||
              totals.proteinG < target.proteinG * 0.8
            ? "Este platillo está por debajo de la meta: acompáñalo con algo más de proteína o carbohidratos."
            : "Este platillo se pasa de la meta: come una porción menor.";

  const pick = (dish: DishRecipe) => {
    setSelectedId(dish.id);
    markSeen(dish.id);
    setError(null);
    setNotice(null);
    setChefOpen(false);
    setChefGuide(null);
    setChefBasic(false);
    stopChefVoice();
    setChefRunning(false);
    setChefDone(false);
    setChefReadyMsg(null);
    void api.cancelChefReady({ token }).catch(() => undefined);
  };

  const chooseMeal = (name: string) => {
    setMealName(name);
    setChefOpen(false);
    setChefGuide(null);
    setChefBasic(false);
    stopChefVoice();
    setChefRunning(false);
    setChefDone(false);
    setChefReadyMsg(null);
    void api.cancelChefReady({ token }).catch(() => undefined);
  };

  // Muestra la guía y deja el temporizador listo con sus tiempos.
  const showChefGuide = (guide: ChefGuide, basic: boolean) => {
    setChefGuide(guide);
    setChefBasic(basic);
    setChefSecondsLeft(chefTotalSeconds(guide));
    setChefRunning(false);
    setChefDone(false);
    setChefReadyMsg(null);
  };

  // Chef virtual: primero la guía guardada en el teléfono (si ya se
  // pidió para este platillo con estas cantidades, no se vuelve a
  // pedir y se ve sin internet); si no, se pide al servidor, y si no
  // hay internet o la inferencia no responde, sale la guía básica
  // con los ingredientes reales del desglose.
  const openChef = async () => {
    if (!selected || !scaled || scaled.items.length === 0 || chefLoading)
      return;
    setChefOpen(true);
    const items = scaled.items.map((it) => ({
      label: it.label,
      qty: it.qty,
      group: it.group,
    }));
    const key = chefCacheKey(selected.id, items, scaled.removed);
    const cached = loadChefGuide(key);
    if (cached) {
      showChefGuide(cached.guide, cached.basic);
      return;
    }
    setChefLoading(true);
    try {
      const res = await api.askChef({
        token,
        dishId: selected.id,
        dishName: selected.name,
        ingredients: items.map((it) => ({ label: it.label, qty: it.qty })),
        removed: scaled.removed,
        conditions: profile.conditions ?? "",
      });
      if (res.configured && res.guide) {
        saveChefGuide(key, res.guide, false);
        showChefGuide(res.guide, false);
        return;
      }
    } catch {
      // Sin internet o sin respuesta: cae a la guía básica.
    } finally {
      setChefLoading(false);
    }
    const basic = genericChefGuide(selected.name, items, scaled.removed);
    saveChefGuide(key, basic, true);
    showChefGuide(basic, true);
  };

  // Temporizador del chef: cuenta un segundo a la vez, como el de
  // ejercicios.
  useEffect(() => {
    if (!chefRunning) return;
    const t = window.setInterval(
      () => setChefSecondsLeft((v) => Math.max(0, v - 1)),
      1000,
    );
    return () => window.clearInterval(t);
  }, [chefRunning]);

  // El temporizador llegó a cero: suena, avisa dentro de la app y
  // con el aviso del sistema si está permitido. El aviso con la app
  // cerrada ya no hace falta: se cancela en el servidor.
  useEffect(() => {
    if (!chefRunning || chefSecondsLeft > 0 || !chefGuide || !selected)
      return;
    setChefRunning(false);
    setChefDone(true);
    chefBeep();
    const msg = chefReadyText(selected.name);
    setChefReadyMsg(msg);
    if ("Notification" in window && Notification.permission === "granted") {
      try {
        new Notification("Ejercicio y Nutrición", { body: msg });
      } catch {
        // Sin aviso del sistema: la franja dentro de la app avisa igual.
      }
    }
    void api.cancelChefReady({ token }).catch(() => undefined);
  }, [chefSecondsLeft, chefRunning, chefGuide, selected, token]);

  // Si la persona tiene los avisos prendidos (suscripción push), el
  // servidor le avisa aunque cierre la app. Sin suscripción no se
  // programa nada: el temporizador local avisa igual.
  const scheduleChefPush = async (seconds: number) => {
    if (!selected || seconds <= 0) return;
    try {
      if (!("serviceWorker" in navigator) || !("PushManager" in window))
        return;
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.getSubscription();
      if (!sub) return;
      const readyAt = new Date(Date.now() + seconds * 1000).toISOString();
      await api.scheduleChefReady({
        token,
        dishName: selected.name,
        readyAt,
      });
    } catch {
      // Sin avisos con la app cerrada: el aviso de dentro avisa igual.
    }
  };

  const chefTimerTotal = chefGuide ? chefTotalSeconds(chefGuide) : 0;

  const startPauseChefTimer = async () => {
    if (!chefGuide || chefTimerTotal <= 0) return;
    if (chefDone) {
      setChefSecondsLeft(chefTimerTotal);
      setChefDone(false);
      setChefReadyMsg(null);
      setChefRunning(true);
      await scheduleChefPush(chefTimerTotal);
      return;
    }
    if (chefRunning) {
      setChefRunning(false);
      await api.cancelChefReady({ token }).catch(() => undefined);
    } else {
      const left = chefSecondsLeft > 0 ? chefSecondsLeft : chefTimerTotal;
      if (chefSecondsLeft <= 0) setChefSecondsLeft(left);
      setChefRunning(true);
      await scheduleChefPush(left);
    }
  };

  const resetChefTimer = async () => {
    setChefRunning(false);
    setChefDone(false);
    setChefReadyMsg(null);
    setChefSecondsLeft(chefTimerTotal);
    await api.cancelChefReady({ token }).catch(() => undefined);
  };

  const toggleChefVoice = () => {
    const next = !chefVoiceOn;
    setChefVoiceOn(next);
    setChefVoiceEnabled(next);
    setChefVoiceError(null);
    if (!next) stopChefVoice();
  };

  const listenChefSteps = () => {
    if (!chefGuide || !selected || !chefVoiceOn) return;
    setChefVoiceError(null);
    void speakChefGuide(chefGuide, selected.name, token, chefGuia, undefined, {
      onError: (reason) => setChefVoiceError(chefVoiceErrorText(reason)),
    });
  };

  const handleSave = async () => {
    if (!selected || !scaled || scaled.items.length === 0 || blockedReason || !mealName)
      return;
    setBusy(true);
    setError(null);
    try {
      await onSave(mealName, {
        mealName,
        name: selected.name,
        items: scaled.items,
        calories: totals.calories,
        proteinG: totals.proteinG,
      });
      setNotice(
        `"${selected.name}" quedó guardado como tu ${mealName.toLowerCase()}.`,
      );
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "No se pudo guardar tu platillo. Inténtalo de nuevo.",
      );
    } finally {
      setBusy(false);
    }
  };

  const handleRemove = async () => {
    if (!mealName) return;
    setBusy(true);
    setError(null);
    try {
      await onRemove(mealName);
      setNotice("Tu plato se quitó y volvió el menú de ejemplo.");
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "No se pudo quitar tu plato. Inténtalo de nuevo.",
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Recomendación del chef: al entrar, el chef dice qué platillo
          le conviene para la comida que toca, según su meta, la hora
          y sus filtros médicos. Solo vive en esta sección. */}
      {chefRecommendation ? (
        <section
          aria-label="Recomendación del chef"
          className="rounded-xl bg-[var(--surface)] p-4 shadow-sm"
        >
          <p className="text-xs font-semibold tracking-wide text-[var(--accent-ink)] uppercase">
            Recomendación del chef
          </p>
          <p className="mt-1">{chefRecommendation.text}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={listenChefRecommendation}
              disabled={!chefVoiceOn || !chefVoiceSupported()}
              className="font-display rounded-lg bg-[var(--accent)] px-4 py-2 text-lg font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-50"
            >
              Escuchar recomendación
            </button>
            <span className="self-center text-xs text-[var(--dim)]">
              Necesita internet
            </span>
            <button
              type="button"
              onClick={toggleChefVoice}
              className="rounded-lg bg-[var(--surface-alt)] px-4 py-2 text-sm font-semibold"
            >
              {chefVoiceOn
                ? "Voz del chef: prendida"
                : "Voz del chef: apagada"}
            </button>
            <button
              type="button"
              onClick={() => {
                const dish = results.find(
                  (d) => d.id === chefRecommendation.dish.id,
                );
                if (dish) pick(dish);
              }}
              className="rounded-lg bg-[var(--surface-alt)] px-4 py-2 text-sm font-semibold"
            >
              Ver este platillo
            </button>
          </div>
          {chefVoiceOn && !chefVoiceSupported() ? (
            <p className="mt-2 text-xs text-[var(--dim)]">
              La voz necesita internet: sin internet, la recomendación se lee en texto.
            </p>
          ) : null}
          {chefVoiceError && (
            <p role="status" className="mt-2 text-sm font-semibold">
              {chefVoiceError}
            </p>
          )}
          {doctorActive && !chefRecommendation.doctorRespected ? (
            <p className="mt-2 text-xs text-[var(--dim)]">
              Tu nutriólogo te hizo una dieta y ningún platillo coincidió con esta comida: te muestro uno que sí puedes comer por tus alergias y tu condición.
            </p>
          ) : null}
        </section>
      ) : null}
      <div>
        <label htmlFor="quiero-comer" className="font-semibold">
          ¿Qué se te antoja comer?
        </label>
        <input
          id="quiero-comer"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Escribe un platillo, por ejemplo: alambre"
          autoComplete="off"
          className="mt-2 w-full rounded-lg bg-[var(--surface)] px-4 py-3 shadow-sm outline-none focus:ring-2 focus:ring-[var(--accent)]"
        />
        <div className="mt-2 flex flex-wrap gap-2">
          {shown.map((d) => {
            const badge = dishOriginBadge(d, countryCode);
            return (
              <button
                key={d.id}
                type="button"
                aria-pressed={selectedId === d.id}
                onClick={() => pick(d)}
                className={
                  "rounded-full px-4 py-2 font-semibold " +
                  (selectedId === d.id
                    ? "bg-[var(--accent)] text-[#16181d]"
                    : "bg-[var(--surface-alt)]")
                }
              >
                {d.name}
                {badge ? (
                  <span className="ml-2 rounded-full bg-[var(--accent)] px-2 py-0.5 text-xs font-bold text-[#16181d]">
                    {badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
        {query.trim() && results.length === 0 ? (
          <p className="mt-2 text-[var(--dim)]">
            No encontré ese platillo. Prueba otro nombre o ármalo en "Arma tu plato" con los ingredientes que quieras.
          </p>
        ) : null}
        {!query.trim() && results.length > shown.length ? (
          <p className="mt-2 text-sm text-[var(--dim)]">
            Hay {results.length} platillos: escribe para buscar entre
            todos.
          </p>
        ) : null}
      </div>

      {selected && scaled ? (
        <section
          aria-label="Desglose del platillo"
          className="rounded-xl bg-[var(--surface)] p-4 shadow-sm"
        >
          <p className="text-xs font-semibold tracking-wide text-[var(--accent-ink)] uppercase">
            Así se arma tu platillo
          </p>
          <h4 className="font-display mt-1 text-3xl leading-tight font-bold uppercase">
            {selected.name}
          </h4>
          {dishOriginBadge(selected, countryCode) ? (
            <p className="mt-2 inline-block rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-bold text-[#16181d]">
              {dishOriginBadge(selected, countryCode)}
            </p>
          ) : null}
          <p className="mt-1 text-[var(--dim)]">{selected.blurb}</p>
          <p className="mt-2 rounded-lg bg-[#a9852e]/15 px-3 py-2 text-sm font-semibold ring-1 ring-[#a9852e]">
            {CAFE_QUETZAL_LINE}
          </p>
          {scaled.noProtein ? (
            <p className="mt-3 rounded-lg bg-[var(--surface-alt)] p-3 text-sm">
              Este platillo lleva {scaled.removed.join(", ")} como
              proteína principal y no lo puedes comer por tus alergias
              o tu condición. Elige otro platillo o ármalo en "Arma tu
              plato".
            </p>
          ) : (
            <>
              <ul className="mt-3 space-y-1">
                {scaled.items.map((it) => (
                  <li
                    key={it.optionId}
                    className="flex items-center justify-between gap-2 text-sm"
                  >
                    <span>
                      {it.label} · {it.qty}
                    </span>
                    <span className="shrink-0 font-semibold">
                      {it.kcal} kcal · {it.proteinG} g de proteína
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 rounded-lg bg-[var(--surface-alt)]/60 p-3">
                <p className="text-lg">
                  Total del platillo:{" "}
                  <strong>
                    {totals.calories} kcal · {totals.proteinG} g de
                    proteína
                  </strong>
                </p>
                {target ? (
                  <p className="text-sm text-[var(--dim)]">
                    Meta de {target.name.toLowerCase()}:{" "}
                    {target.calories} kcal · {target.proteinG} g de
                    proteína
                  </p>
                ) : null}
                {compareText ? (
                  <p className="mt-1 text-sm font-semibold">
                    {compareText}
                  </p>
                ) : null}
              </div>
              {scaled.removed.length > 0 ? (
                <p className="mt-3 rounded-lg bg-[var(--surface-alt)] p-3 text-sm">
                  Por tus alergias o tu condición, este platillo no
                  lleva: {scaled.removed.join(", ")}.
                </p>
              ) : null}
            </>
          )}
          {/* Video de preparación: el video real descargado en la app
              se ve sin internet; el de YouTube necesita internet; si
              el platillo todavía no tiene video, el chef virtual
              cubre la preparación paso a paso. */}
          {selected.video ? (
            <div className="mt-4">
              <p className="font-semibold">Mira cómo se prepara</p>
              <div className="relative mt-2 aspect-video w-full overflow-hidden rounded-lg bg-black">
                <video
                  className="h-full w-full"
                  src={selected.video}
                  controls
                  controlsList="nodownload"
                  disablePictureInPicture
                  playsInline
                  loop
                  preload="auto"
                  onContextMenu={(e) => e.preventDefault()}
                  aria-label={`Video de preparación: ${selected.name}`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2 bottom-8 rounded bg-black/35 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-white/85 select-none"
                >
                  {watermark}
                </div>
              </div>
              {selected.videoCredit ? (
                <p className="mt-1.5 text-xs text-[var(--dim)]">
                  {selected.videoCredit}
                </p>
              ) : null}
              <p className="mt-0.5 text-xs font-semibold text-[var(--accent-ink)]">
                Este video se ve sin internet.
              </p>
            </div>
          ) : selected.youtube ? (
            <div className="mt-4">
              <p className="font-semibold">Mira cómo se prepara</p>
              <div className="relative mt-2 aspect-video w-full overflow-hidden rounded-lg bg-black">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${selected.youtube.id}?rel=0&playsinline=1`}
                  title={`Video de YouTube: ${selected.youtube.title}`}
                  loading="lazy"
                  allow="accelerometer; encrypted-media; picture-in-picture"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2 bottom-8 rounded bg-black/35 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-white/85 select-none"
                >
                  {watermark}
                </div>
              </div>
              <p className="mt-1.5 text-xs text-[var(--dim)]">
                {selected.youtube.credit}
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[var(--accent-ink)]">
                Este video necesita internet.
              </p>
              <a
                href={`https://www.youtube.com/watch?v=${selected.youtube.id}`}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-block text-xs font-semibold text-[var(--accent-ink)] underline"
              >
                Ver en YouTube
              </a>
            </div>
          ) : (
            <p className="mt-4 rounded-lg bg-[var(--surface-alt)] p-3 text-sm">
              El video de este platillo viene en camino. Mientras, el chef te guía paso a paso.
            </p>
          )}
          {/* Chef virtual: guía paso a paso con los ingredientes y
              cantidades reales del desglose que está viendo. */}
          {scaled && !scaled.noProtein && scaled.items.length > 0 ? (
            <div className="mt-4">
              <button
                type="button"
                onClick={() => void openChef()}
                disabled={chefLoading}
                className="font-display rounded-lg bg-[var(--accent)] px-5 py-2.5 text-xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-50"
              >
                {chefLoading
                  ? "El chef está preparando tu guía…"
                  : "Chef virtual: prepáralo paso a paso"}
              </button>
              {chefOpen && chefGuide ? (
                <div className="mt-3 rounded-xl bg-[var(--surface-alt)]/60 p-4">
                  <p className="font-display text-2xl font-semibold tracking-wide uppercase">
                    Chef virtual
                  </p>
                  <p className="mt-1 text-sm">
                    Preparación: {chefGuide.prepMinutes} min · Cocción:{" "}
                    {chefGuide.cookMinutes} min
                  </p>
                  <ol className="mt-2 list-decimal space-y-1 pl-5">
                    {chefGuide.steps.map((s, i) => (
                      <li key={i} className="text-sm">
                        {s}
                      </li>
                    ))}
                  </ol>
                  <p className="mt-2 text-sm">
                    <strong>Consejo del chef:</strong> {chefGuide.tip}
                  </p>
                  {/* Voz: el chef lee los pasos en voz alta; se apaga
                      y los pasos se siguen leyendo en texto. */}
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={toggleChefVoice}
                      className="rounded-lg bg-[var(--surface-alt)] px-4 py-2 text-sm font-semibold"
                    >
                      {chefVoiceOn
                        ? "Voz del chef: prendida"
                        : "Voz del chef: apagada"}
                    </button>
                    {chefVoiceOn ? (
                      <button
                        type="button"
                        onClick={listenChefSteps}
                        className="rounded-lg bg-[var(--surface-alt)] px-4 py-2 text-sm font-semibold"
                      >
                        Escuchar los pasos
                      </button>
                    ) : null}
                    {chefVoiceOn ? (
                      <span className="self-center text-xs text-[var(--dim)]">
                        Necesita internet
                      </span>
                    ) : null}
                  </div>
                  {chefVoiceOn && !chefVoiceSupported() ? (
                    <p className="mt-2 text-xs text-[var(--dim)]">
                      La voz necesita internet: sin internet, los pasos se
                      siguen leyendo en texto.
                    </p>
                  ) : null}
                  {chefVoiceError && (
                    <p role="status" className="mt-2 text-sm font-semibold">
                      {chefVoiceError}
                    </p>
                  )}
                  {/* Temporizador con los tiempos de la receta:
                      iniciar, pausar y reiniciar, como el de
                      ejercicios. Al terminar avisa que el platillo
                      ya está listo. */}
                  <div className="mt-3 rounded-lg bg-[var(--surface-alt)] px-4 py-3">
                    <p className="text-sm font-semibold">
                      Temporizador · Preparación{" "}
                      {chefGuide.prepMinutes} min · Cocción{" "}
                      {chefGuide.cookMinutes} min
                    </p>
                    <p
                      className="font-display text-5xl leading-none font-bold"
                      role="timer"
                      aria-label={`Quedan ${fmtChefClock(Math.max(0, chefSecondsLeft))}`}
                    >
                      {fmtChefClock(Math.max(0, chefSecondsLeft))}
                    </p>
                    <p className="mt-1 text-sm">
                      {chefDone
                        ? "¡Tu platillo ya está listo!"
                        : chefRunning
                          ? "Cocinando…"
                          : "Listo para empezar"}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => void startPauseChefTimer()}
                        className="font-display rounded-lg bg-[var(--accent)] px-4 py-2 text-lg font-bold tracking-wide text-[#16181d] uppercase"
                      >
                        {chefDone
                          ? "Empezar de nuevo"
                          : chefRunning
                            ? "Pausar"
                            : "Iniciar"}
                      </button>
                      <button
                        type="button"
                        onClick={() => void resetChefTimer()}
                        className="rounded-lg bg-[var(--surface-alt)] px-4 py-2 font-semibold"
                      >
                        Reiniciar
                      </button>
                    </div>
                  </div>
                  {chefReadyMsg ? (
                    <p className="mt-2 font-semibold text-[var(--accent-ink)]">
                      ¡{chefReadyMsg}
                    </p>
                  ) : null}
                  {chefBasic ? (
                    <p className="mt-2 text-xs text-[var(--dim)]">
                      Guía básica, sin internet: usa tus ingredientes tal como están en el desglose. Con internet, el chef te la prepara con más detalle.
                    </p>
                  ) : null}
                </div>
              ) : null}
            </div>
          ) : null}
          <div className="mt-4">
            <p className="font-semibold">¿Para qué comida es?</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {meals.map((m) => (
                <button
                  key={m.name}
                  type="button"
                  aria-pressed={mealName === m.name}
                  onClick={() => chooseMeal(m.name)}
                  className={
                    "rounded-lg px-4 py-2 font-semibold " +
                    (mealName === m.name
                      ? "bg-[var(--accent)] text-[#16181d]"
                      : "bg-[var(--surface-alt)]")
                  }
                >
                  {m.name}
                </button>
              ))}
            </div>
          </div>
          {blockedReason ? (
            <p className="mt-3 rounded-lg bg-[var(--surface-alt)] p-3 text-sm">
              {blockedReason}
            </p>
          ) : null}
          {saved ? (
            <p className="mt-3 text-sm text-[var(--dim)]">
              Ya tienes un plato guardado para {mealName.toLowerCase()}:
              "{saved.name}". Si guardas este platillo, se reemplaza.
            </p>
          ) : null}
          {error ? (
            <p className="mt-3 font-semibold text-red-600">{error}</p>
          ) : null}
          {notice ? (
            <p className="mt-3 font-semibold text-[var(--accent-ink)]">
              {notice}
            </p>
          ) : null}
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleSave}
              disabled={
                busy ||
                scaled.items.length === 0 ||
                !!blockedReason
              }
              className="font-display rounded-lg bg-[var(--accent)] px-5 py-2.5 text-xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-50"
            >
              {busy ? "Guardando…" : "Agregar a mi dieta"}
            </button>
            {saved ? (
              <button
                type="button"
                onClick={handleRemove}
                disabled={busy}
                className="rounded-lg bg-[var(--surface-alt)] px-4 py-2.5 font-semibold disabled:opacity-50"
              >
                Quitar mi plato
              </button>
            ) : null}
          </div>
        </section>
      ) : null}
    </div>
  );
}

// Portada de la vista, como la del carrusel.
export function DietCover({
  goalLabel,
  intro,
  photos,
}: {
  goalLabel: string;
  intro: string;
  photos?: UniquePhotoPicker | null;
}) {
  const picker = useCardPhotos(photos);
  const cover = picker.claim(DIET_COVER);
  return (
    <div className="relative overflow-hidden rounded-xl">
      {cover ? (
        <FoodPhotoImg
          photo={cover.photo}
          alt="Plato saludable con verduras, proteína y carbohidratos"
          className="h-56 w-full object-cover sm:h-72"
        />
      ) : (
        <div aria-hidden className="h-56 w-full bg-[var(--surface-alt)] sm:h-72" />
      )}
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5">
        <p className="text-sm font-bold tracking-widest text-white/85 uppercase">
          Tu plan de alimentación
        </p>
        <h1 className="font-display text-4xl leading-none font-bold text-white uppercase sm:text-5xl">
          Mi dieta
        </h1>
        <p className="mt-2 max-w-prose text-white/90">
          {goalLabel} · {intro}
        </p>
      </div>
    </div>
  );
}

// ¿Cada cuándo se ajusta tu dieta? Semanal (lo de siempre) o mensual
// (una sola vez al mes, con tu progreso). En mensual muestra cuándo
// fue el último ajuste, cuándo toca el siguiente y el botón para
// actualizar cuando ya pasó el mes, con el resumen de qué cambió.
export function DietCyclePanel({
  cycle,
  lastDate,
  nextDate,
  due,
  latestWeightKg,
  lastAdjustment,
  onSetCycle,
  onUpdate,
}: {
  cycle: DietCycle;
  lastDate: string | null;
  nextDate: string | null;
  due: boolean;
  latestWeightKg: number;
  lastAdjustment: DietAdjustment | null;
  onSetCycle: (cycle: DietCycle) => void;
  onUpdate: () => void;
}) {
  const change = lastAdjustment
    ? monthlyAdjustmentChange(lastAdjustment)
    : null;
  const showChange =
    change != null &&
    (change.weightDeltaKg !== 0 || change.caloriesDelta !== 0);
  return (
    <section
      aria-label="Ajuste de tu dieta"
      className="rounded-xl bg-[var(--surface)] p-4 shadow-sm"
    >
      <h3 className="font-display text-2xl font-semibold tracking-wide uppercase">
        ¿Cada cuándo se ajusta tu dieta?
      </h3>
      <div className="mt-3 flex gap-2">
        {(["semanal", "mensual"] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cycle === c}
            onClick={() => onSetCycle(c)}
            className={
              "rounded-lg px-4 py-2 font-semibold " +
              (cycle === c
                ? "bg-[var(--accent)] text-[#16181d]"
                : "bg-[var(--surface-alt)]")
            }
          >
            {c === "semanal" ? "Cada semana" : "Cada mes"}
          </button>
        ))}
      </div>
      {cycle === "semanal" ? (
        <p className="mt-3 max-w-prose text-[var(--dim)]">
          Tu dieta se recalcula cada vez que actualizas tu evaluación con
          tu peso nuevo.
        </p>
      ) : (
        <div className="mt-3 space-y-2">
          {lastDate ? (
            <p>
              Último ajuste: <strong>{formatFechaCorta(lastDate)}</strong>
              {nextDate ? (
                <>
                  {" · "}Próximo ajuste:{" "}
                  <strong>{formatFechaCorta(nextDate)}</strong>
                </>
              ) : null}
            </p>
          ) : (
            <p>Tu dieta está al día con tus datos actuales.</p>
          )}
          {showChange && lastAdjustment ? (
            <p>
              Último cambio:{" "}
              <strong>
                {change.weightDeltaKg > 0 ? "+" : ""}
                {change.weightDeltaKg} kg
              </strong>
              {change.caloriesDelta !== 0 ? (
                <>
                  {" · "}ahora{" "}
                  <strong>{lastAdjustment.calories} kcal</strong> al día
                </>
              ) : null}
            </p>
          ) : null}
          {due ? (
            <div className="space-y-2">
              <p className="max-w-prose text-[var(--dim)]">
                Ya pasó un mes. Tu peso más reciente registrado:{" "}
                <strong>{latestWeightKg} kg</strong>.
              </p>
              <button
                type="button"
                onClick={onUpdate}
                className="font-display rounded-lg bg-[var(--accent)] px-5 py-2.5 text-xl font-bold tracking-wide text-[#16181d] uppercase"
              >
                Actualizar mi dieta con mi progreso de este mes
              </button>
            </div>
          ) : nextDate ? (
            <p className="max-w-prose text-[var(--dim)]">
              Tu dieta se actualiza el {formatFechaCorta(nextDate)} con tu
              progreso de este mes.
            </p>
          ) : null}
        </div>
      )}
    </section>
  );
}

// Pie motivador, como el del carrusel, con el botón para bajar el PDF.
export function MotivationalFooter({
  onDownloadPdf,
}: {
  onDownloadPdf: () => void;
}) {
  return (
    <div className="rounded-xl bg-[var(--surface)] p-6 text-center shadow-sm">
      <p className="font-display text-3xl leading-tight font-bold tracking-wide uppercase">
        La constancia es el camino = Resultados
      </p>
      <p className="font-display mt-1 text-2xl font-bold tracking-wide text-[var(--accent-ink)] uppercase">
        ¡Tú puedes lograrlo!
      </p>
      <button
        type="button"
        onClick={onDownloadPdf}
        className="font-display mt-4 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-xl font-bold tracking-wide text-[#16181d] uppercase"
      >
        Descargar mi dieta en PDF
      </button>
      <p className="mt-4 text-xs text-[var(--dim)]">
        Fotos: Wikimedia Commons y Openverse (Flickr), licencias libres CC
        BY / CC BY-SA / CC0 o dominio público.
      </p>
    </div>
  );
}
