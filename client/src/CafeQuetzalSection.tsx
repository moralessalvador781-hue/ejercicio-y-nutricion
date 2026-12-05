// Sección de Café Quetzal — El despertar de un Dios dentro de "Mi
// dieta": publicidad del café con sus datos reales, sus precios, su
// envío, la promoción del medio kilo y los enlaces para pedir y
// seguir. Lenguaje sencillo, en español. Sin descuentos: el café
// siempre va a su precio.
import {
  CAFE_FACTS,
  CAFE_FACEBOOK_URL,
  CAFE_GIFT_DAYS,
  CAFE_GIFT_PROMO,
  CAFE_INSTAGRAM_URL,
  CAFE_PHOTOS,
  CAFE_PRESENTATIONS,
  CAFE_SHIPPING,
  CAFE_QUETZAL_TITLE,
  CAFE_VS_ENERGY_INTRO,
  CAFE_VS_ENERGY_REASONS,
  CAFE_VS_ENERGY_TITLE,
  CAFE_WHATSAPP_NUMBER,
  CAFE_WHATSAPP_URL,
  formatPriceMxn,
} from "./cafeQuetzal";
import { FoodPhotoImg } from "./DietaVisual";

export function CafeQuetzalSection() {
  return (
    <section
      aria-label="Café Quetzal — El despertar de un Dios"
      className="overflow-hidden rounded-xl bg-[var(--surface)] shadow-sm ring-2 ring-[#a9852e]"
    >
      <div className="p-4">
        <p className="text-xs font-semibold tracking-wide text-[#a9852e] uppercase">
          Acompaña tus comidas
        </p>
        <h3 className="font-display mt-1 text-3xl leading-tight font-bold uppercase">
          {CAFE_QUETZAL_TITLE}
        </h3>
        <p className="mt-1 text-sm text-[var(--dim)]">
          Café de especialidad, orgánico, de El Soconusco. El mismo café
          que acompaña cada platillo de tu dieta.
        </p>

        <div className="mt-3 grid grid-cols-2 gap-2">
          {CAFE_PHOTOS.map((p) => (
            <FoodPhotoImg
              key={p.src}
              photo={p.src}
              alt={p.alt}
              className="aspect-square w-full rounded-lg object-cover"
            />
          ))}
        </div>

        <ul className="mt-3 flex flex-wrap gap-2">
          {CAFE_FACTS.map((f) => (
            <li
              key={f}
              className="rounded-full bg-[var(--surface-alt)] px-3 py-1 text-sm font-semibold"
            >
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-4">
          <p className="font-semibold">Presentaciones</p>
          <ul className="mt-2 space-y-1">
            {CAFE_PRESENTATIONS.map((pr) => (
              <li
                key={pr.label}
                className="flex items-center justify-between gap-2 text-sm"
              >
                <span>{pr.label}</span>
                <span className="font-semibold">
                  {formatPriceMxn(pr.priceMxn)}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-[var(--dim)]">
            Envío por tierra {formatPriceMxn(CAFE_SHIPPING.tierraMxn)} · por
            aire {formatPriceMxn(CAFE_SHIPPING.aireMxn)} · gratis desde{" "}
            {CAFE_SHIPPING.gratisDesdeKg} kg.
          </p>
        </div>

        <div className="mt-4 rounded-lg bg-[#a9852e]/15 p-3 ring-1 ring-[#a9852e]">
          <p className="font-display text-xl leading-tight font-bold uppercase">
            {CAFE_GIFT_PROMO}
          </p>
          <p className="mt-1 text-sm">
            Pide tu medio kilo por WhatsApp y te activamos los{" "}
            {CAFE_GIFT_DAYS} días gratis de la app.
          </p>
          <a
            href={CAFE_WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="font-display mt-3 inline-block rounded-lg bg-[#a9852e] px-5 py-2.5 text-xl font-bold tracking-wide text-[#16181d] uppercase"
          >
            Pedir por WhatsApp
          </a>
        </div>

        <div className="mt-4 rounded-lg bg-[var(--surface-alt)]/60 p-3">
          <p className="font-display text-xl leading-tight font-bold uppercase">
            {CAFE_VS_ENERGY_TITLE}
          </p>
          <p className="mt-1 text-sm">{CAFE_VS_ENERGY_INTRO}</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            {CAFE_VS_ENERGY_REASONS.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href={CAFE_WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg bg-[var(--accent)] px-4 py-2.5 font-semibold text-[#16181d]"
          >
            WhatsApp {CAFE_WHATSAPP_NUMBER}
          </a>
          <a
            href={CAFE_INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg bg-[var(--surface-alt)] px-4 py-2.5 font-semibold"
          >
            Instagram
          </a>
          <a
            href={CAFE_FACEBOOK_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg bg-[var(--surface-alt)] px-4 py-2.5 font-semibold"
          >
            Facebook
          </a>
        </div>
      </div>
    </section>
  );
}
