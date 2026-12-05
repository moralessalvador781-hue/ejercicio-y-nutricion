// Presentación visual de la dieta, como el carrusel de referencia:
// portada con el plan, franja de claves, tarjetas por comida con foto
// del platillo y cantidades exactas, "Arma tu plato" con foto por
// grupo y pie motivador. Solo presentación: los datos, las calorías,
// la proteína y los filtros salen de buildDiet (diet.ts) sin cambios.
import { useState } from "react";
import type { DietMeal, FoodGroup } from "./diet";
import {
  formatFechaCorta,
  monthlyAdjustmentChange,
  type DietCycle,
} from "./diet";
import type { DietAdjustment } from "./offline";
import {
  DIET_COVER,
  groupPhoto,
  mealHeroPhoto,
  parseOptionItems,
  type FoodItem,
} from "./foodPhotos";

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
// opciones como chips con foto y cantidad exacta.
export function MealCard({ meal }: { meal: DietMeal }) {
  const hero = mealHeroPhoto(meal.name);
  return (
    <article className="overflow-hidden rounded-xl bg-[var(--surface)] shadow-sm">
      <div className="relative">
        <FoodPhotoImg
          photo={hero.photo}
          alt={"Foto de " + meal.name.toLowerCase()}
          className="h-44 w-full object-cover"
        />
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
              {parseOptionItems(o).map((item, j) => (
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

// La regla del plato en 3 pasos, con foto por paso.
export function PlateRuleSteps({ steps }: { steps: string[] }) {
  const photos = [groupPhoto("Verduras"), groupPhoto("Proteínas"), groupPhoto("Carbohidratos")];
  return (
    <ol className="mt-3 grid gap-3 sm:grid-cols-3">
      {steps.map((step, i) => (
        <li
          key={step}
          className="overflow-hidden rounded-xl bg-[var(--surface)] shadow-sm"
        >
          {photos[i] ? (
            <FoodPhotoImg
              photo={photos[i]!.photo}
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
// chips con foto y cantidad exacta.
export function PlateGroupCard({ group }: { group: FoodGroup }) {
  const photo = groupPhoto(group.name);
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
          {group.options.flatMap((o) => parseOptionItems(o)).map((item, i) => (
            <FoodChip key={i} item={item} />
          ))}
        </div>
      </div>
    </article>
  );
}

// Portada de la vista, como la del carrusel.
export function DietCover({
  goalLabel,
  intro,
}: {
  goalLabel: string;
  intro: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-xl">
      <FoodPhotoImg
        photo={DIET_COVER.photo}
        alt="Plato saludable con verduras, proteína y carbohidratos"
        className="h-56 w-full object-cover sm:h-72"
      />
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
