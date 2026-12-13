// Pagos con Stripe — sustituye a las tareas del agente de Muse que
// creaban el enlace de pago y revisaban el cargo. Aquí es directo:
// el servidor crea una Checkout Session (tarjeta u Oxxo) con la API
// de Stripe, guarda la fila en stripe_payments y la activación llega
// por el webhook firmado (server/src/index.ts) o por la revisión de
// cada 1 minuto (payments-sweep.ts), nunca por la palabra del cliente.
import Stripe from "stripe";
import { and, eq } from "drizzle-orm";
import { db, schema } from "../db.js";

const secret = process.env.STRIPE_SECRET_KEY ?? "";
export const stripe = secret
  ? new Stripe(secret, { apiVersion: "2024-06-20" as Stripe.LatestApiVersion })
  : null;

export const MEMBERSHIP_PRICE_MXN = 119;
// Precio de nuevo usuario: $99 los 2 primeros meses (oferta prendida).
export const NEW_USER_PRICE_MXN = 99;
// Comisión de Oxxo de Stripe (MXN): la paga el cliente por encima,
// para que al dueño le lleguen los $119 íntegros (regla de Salvador).
export const OXXO_FEE_MXN = 12;

// Comisión de Stripe Billing (cobro recurrente): 0.7% del volumen,
// aparte del 3.6% + $3 por pago con tarjeta. Las dos llevan IVA 16%.
// Por eso el total con tarjeta es un poco mayor que antes ($107/$128):
// $108 deja $99.13 netos y $129 deja $119.09 netos al dueño.

// Lo que le queda al dueño de un cobro con tarjeta en MXN (en
// pesos, con 2 decimales): total - (3.6% + $3 + IVA 16%) - (0.7%
// de Billing + IVA 16%). Función pura, sin base ni Stripe.
export function subscriptionNetMxn(totalMajor: number): number {
  const processing =
    (totalMajor * 0.036 + 3) * 1.16;
  const billing = totalMajor * 0.007 * 1.16;
  return Math.round((totalMajor - processing - billing) * 100) / 100;
}

// Totales por país YA con la comisión incluida (los mismos del
// cliente, client/src/i18n.ts COUNTRIES). En México el total con
// tarjeta ya trae la comisión de Stripe (3.6% + $3 + IVA 16%) MÁS
// la de Stripe Billing (0.7% + IVA), porque el cobro es una
// suscripción mensual automática: $129 para que al dueño le lleguen
// $119 netos (la comisión la paga el cliente). Por transferencia el
// precio sigue $119.
export const CARD_TOTALS: Record<string, { currency: string; amount: number; label: string }> = {
  USD: { currency: "usd", amount: 800, label: "US$8" },
  EUR: { currency: "eur", amount: 800, label: "8 €" },
  COP: { currency: "cop", amount: 2930000, label: "$29.300 COP" },
  ARS: { currency: "ars", amount: 670000, label: "$6.700 ARS" },
  CLP: { currency: "clp", amount: 7300, label: "$7.300 CLP" },
  PEN: { currency: "pen", amount: 2900, label: "S/29" },
  BRL: { currency: "brl", amount: 4000, label: "R$40" },
  GBP: { currency: "gbp", amount: 700, label: "£7" },
  MXN: { currency: "mxn", amount: 12900, label: "$129 MXN" },
};

// Totales de NUEVO USUARIO (oferta prendida, primeros 2 meses).
// En México: $108 con tarjeta, para que al dueño le lleguen $99
// netos. En los demás países, el precio regular escalado por
// 99/119, igual que en el cliente (client/src/i18n.ts COUNTRIES,
// newUserPrice).
export const NEW_USER_CARD_TOTALS: Record<string, { currency: string; amount: number; label: string }> = {
  USD: { currency: "usd", amount: 700, label: "US$7" },
  EUR: { currency: "eur", amount: 700, label: "7 €" },
  COP: { currency: "cop", amount: 2440000, label: "$24.400 COP" },
  ARS: { currency: "ars", amount: 555000, label: "$5.550 ARS" },
  CLP: { currency: "clp", amount: 6110, label: "$6.110 CLP" },
  PEN: { currency: "pen", amount: 2400, label: "S/24" },
  BRL: { currency: "brl", amount: 3300, label: "R$33" },
  GBP: { currency: "gbp", amount: 600, label: "£6" },
  MXN: { currency: "mxn", amount: 10800, label: "$108 MXN" },
};

// Fases del cambio de precio a los 2 meses (Subscription Schedule
// de Stripe): fase 1 con el precio de nuevo usuario por 2 cobros
// (mes 1 y mes 2), fase 2 con el precio regular para siempre. El
// cambio lo hace solo Stripe; el cliente no hace nada. Función pura,
// sin base ni Stripe: recibe los ids de precio ya creados.
export function buildSchedulePhases(args: {
  newUserPriceId: string;
  regularPriceId: string;
}): {
  items: { price: string }[];
  iterations?: number;
  proration_behavior: "none";
}[] {
  return [
    {
      items: [{ price: args.newUserPriceId }],
      iterations: 2,
      proration_behavior: "none",
    },
    { items: [{ price: args.regularPriceId }], proration_behavior: "none" },
  ];
}

// ¿Este aviso de factura de Stripe es una renovación mensual que
// hay que activar? Solo los cobros de ciclo (subscription_cycle) ya
// pagados. El primer cobro (subscription_create) ya lo activa el
// checkout.session.completed; un aviso fallido no activa nada.
// Función pura, sin base ni Stripe.
export function shouldHandleRenewalInvoice(invoice: {
  billing_reason?: string | null;
  status?: string | null;
}): boolean {
  return (
    invoice.billing_reason === "subscription_cycle" &&
    invoice.status === "paid"
  );
}

// Total con tarjeta (o vale de Oxxo) para un país: regular o de nuevo
// usuario. El servidor lo calcula solo; el monto que manda el cliente
// nunca decide el cobro.
export function cardTotalFor(
  currencyCode: string,
  isNewUser: boolean,
): { currency: string; amount: number; label: string } {
  const totals = isNewUser ? NEW_USER_CARD_TOTALS : CARD_TOTALS;
  return (
    totals[(currencyCode ?? "MXN").toUpperCase()] ?? totals["MXN"]!
  );
}

// Lo mismo en unidades mayores (lo que se guarda como paymentAmount
// y lo que ve el creador en su panel): US$8 -> 8, $119 MXN -> 119.
export function cardTotalMajorFor(
  currencyCode: string,
  isNewUser: boolean,
): { major: number; label: string } {
  const total = cardTotalFor(currencyCode, isNewUser);
  const major =
    total.amount / (ZERO_DECIMAL.has(total.currency) ? 1 : 100);
  return { major, label: total.label };
}

// Monedas sin centavos en Stripe: el monto va tal cual, sin ×100.
const ZERO_DECIMAL = new Set(["cop", "clp", "jpy", "krw", "pyg", "vnd"]);

// Precio mensual recurrente de Stripe (Price): lo busca por clave
// única (eyn-sub-<moneda>-<monto>) y lo crea si no existe, para que
// el Checkout de suscripción y el cambio de precio usen el mismo.
export async function getOrCreateRecurringPrice(args: {
  currencyCode: string;
  amountMinor: number;
  nickname: string;
}): Promise<string> {
  if (!stripe) throw new Error("El pago con tarjeta no está configurado todavía.");
  const currency = args.currencyCode.toLowerCase();
  const lookupKey = `eyn-sub-${currency}-${args.amountMinor}`;
  const found = await stripe.prices.list({ lookup_keys: [lookupKey], limit: 1 });
  if (found.data[0]) return found.data[0].id;
  const price = await stripe.prices.create({
    lookup_key: lookupKey,
    currency,
    unit_amount: args.amountMinor,
    recurring: { interval: "month" },
    product_data: { name: "Membresía Ejercicio y Nutrición — 1 mes" },
    nickname: args.nickname,
  });
  return price.id;
}

export async function createPaymentLink(args: {
  kind: "tarjeta" | "oxxo";
  email: string;
  accountId?: number;
  // Total que cobra Stripe: lo calcula el SERVIDOR con cardTotalFor
  // (regular o de nuevo usuario según le toque a esta persona). El
  // monto que manda el cliente nunca decide el cobro.
  currencyCode?: string;
  newUser?: boolean;
  // Tarjeta: el formulario va INCRUSTADO dentro de la app (Embedded
  // Checkout de Stripe): el cliente escribe su tarjeta sin salir de
  // la app, sin página de Stripe y sin enlace por correo. Por eso la
  // sesión devuelve clientSecret (para montar el formulario) y no
  // url. Oxxo sigue con enlace (vale en efectivo), por eso url
  // existe para ese caso.
}): Promise<{ url?: string; clientSecret?: string; sessionId: string }> {
  if (!stripe) {
    // Sin claves de Stripe el servidor sigue arriba: la creación del
    // enlace responde "pago con tarjeta no configurado" en vez de
    // caerse. Pendiente: las claves live reales de Salvador (solo
    // consta una cuenta de prueba).
    throw new Error(
      "El pago con tarjeta no está configurado todavía.",
    );
  }
  const base = (process.env.PUBLIC_BASE_URL ?? "").replace(/\/$/, "");
  // Oxxo sigue siendo pago único (vale en efectivo): no hay cobro
  // automático que programar.
  if (args.kind === "oxxo") {
    const price = args.newUser ? NEW_USER_PRICE_MXN : MEMBERSHIP_PRICE_MXN;
    const amount = (price + OXXO_FEE_MXN) * 100;
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["oxxo"],
      customer_email: args.email || undefined,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "mxn",
            unit_amount: amount,
            product_data: {
              name: "Membresía Ejercicio y Nutrición — 1 mes",
            },
          },
        },
      ],
      success_url: `${base}/?pago=confirmado`,
      cancel_url: `${base}/?pago=cancelado`,
      metadata: {
        app: "ejercicio-y-nutricion",
        kind: args.kind,
        email: args.email,
        accountId: args.accountId ? String(args.accountId) : "",
      },
    });
    if (!session.url) throw new Error("Stripe no devolvió el enlace de pago.");
    await db.insert(schema.stripePayments).values({
      accountId: args.accountId ?? null,
      guestEmail: args.accountId ? null : args.email || null,
      kind: args.kind,
      stripeSessionId: session.id,
      stripePaymentIntentId:
        typeof session.payment_intent === "string"
          ? session.payment_intent
          : "",
      status: "pendiente",
    });
    return { url: session.url, sessionId: session.id };
  }
  // Tarjeta: SUSCRIPCIÓN mensual automática (mode "subscription").
  // El cliente paga una sola vez con su tarjeta; Stripe guarda el
  // método y cobra solo cada mes. El cambio de precio a los 2 meses
  // (nuevo usuario → regular) lo hace un Subscription Schedule, que
  // se crea al confirmarse el primer pago (ver
  // ensureSubscriptionSchedule); si el cliente ya no es nuevo
  // usuario, cobra el precio regular desde el primer mes y no hace
  // falta schedule.
  const currency = (args.currencyCode ?? "MXN").toLowerCase();
  const total = cardTotalFor(args.currencyCode ?? "MXN", args.newUser ?? false);
  const priceId = await getOrCreateRecurringPrice({
    currencyCode: currency,
    amountMinor: total.amount,
    nickname: args.newUser ? "Nuevo usuario" : "Regular",
  });
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    ui_mode: "embedded",
    payment_method_types: ["card"],
    customer_email: args.email || undefined,
    line_items: [{ price: priceId, quantity: 1 }],
    subscription_data: {
      metadata: {
        app: "ejercicio-y-nutricion",
        kind: "tarjeta",
        email: args.email,
        accountId: args.accountId ? String(args.accountId) : "",
        newUser: args.newUser ? "1" : "0",
        currencyCode: currency,
      },
    },
    // Al terminar, Stripe regresa al cliente a la misma app (misma
    // pestaña): nunca sale a otra página.
    return_url: `${base}/?pago=confirmado`,
    metadata: {
      app: "ejercicio-y-nutricion",
      kind: args.kind,
      email: args.email,
      accountId: args.accountId ? String(args.accountId) : "",
    },
  });
  if (!session.client_secret)
    throw new Error("Stripe no devolvió el formulario de pago.");
  await db.insert(schema.stripePayments).values({
    accountId: args.accountId ?? null,
    guestEmail: args.accountId ? null : args.email || null,
    kind: args.kind,
    stripeSessionId: session.id,
    stripePaymentIntentId: "",
    status: "pendiente",
  });
  return { clientSecret: session.client_secret, sessionId: session.id };
}

// Suscripción con tarjeta con formulario de diseño PROPIO de la
// app (Stripe Elements): el cliente escribe su tarjeta en un
// formulario con el estilo de la app (panel con el monto, campos de
// tarjeta y botón PAGAR), sin salir de la app. La tarjeta nunca
// pasa por nuestro servidor: Stripe la recibe directo y nos devuelve
// el secreto del pago (clientSecret) para montar el formulario.
// El cobro mensual automático y el cambio de precio a los 2 meses
// funcionan igual que con el Checkout: el primer pago lo activa el
// webhook payment_intent.succeeded y el barrido de cada 1 minuto
// crea el schedule si faltara.
export async function createCardSubscription(args: {
  email: string;
  accountId?: number;
  currencyCode?: string;
  newUser?: boolean;
}): Promise<{
  clientSecret: string;
  subscriptionId: string;
  paymentIntentId: string;
}> {
  if (!stripe) {
    throw new Error("El pago con tarjeta no está configurado todavía.");
  }
  const currency = (args.currencyCode ?? "MXN").toLowerCase();
  const total = cardTotalFor(args.currencyCode ?? "MXN", args.newUser ?? false);
  const priceId = await getOrCreateRecurringPrice({
    currencyCode: currency,
    amountMinor: total.amount,
    nickname: args.newUser ? "Nuevo usuario" : "Regular",
  });
  // Reutilizar el cliente de Stripe de este correo si ya existe,
  // para no duplicarlo en cada pago.
  const found = await stripe.customers.list({
    email: args.email,
    limit: 1,
  });
  const customer =
    found.data[0] ??
    (await stripe.customers.create({ email: args.email || undefined }));
  const sub = await stripe.subscriptions.create({
    customer: customer.id,
    items: [{ price: priceId }],
    payment_behavior: "default_incomplete",
    payment_settings: { save_default_payment_method: "on_subscription" },
    expand: ["latest_invoice.payment_intent"],
    metadata: {
      app: "ejercicio-y-nutricion",
      kind: "tarjeta",
      email: args.email,
      accountId: args.accountId ? String(args.accountId) : "",
      newUser: args.newUser ? "1" : "0",
      currencyCode: currency,
    },
  });
  const invoice =
    typeof sub.latest_invoice === "object" ? sub.latest_invoice : null;
  const pi =
    invoice && typeof invoice.payment_intent === "object"
      ? invoice.payment_intent
      : null;
  const clientSecret = pi?.client_secret;
  if (!clientSecret || !pi) {
    throw new Error("Stripe no devolvió el formulario de pago.");
  }
  await db.insert(schema.stripePayments).values({
    accountId: args.accountId ?? null,
    guestEmail: args.accountId ? null : args.email || null,
    kind: "tarjeta",
    stripeSessionId: "",
    stripePaymentIntentId: pi.id,
    stripeSubscriptionId: sub.id,
    stripeCustomerId: customer.id,
    status: "pendiente",
  });
  return { clientSecret, subscriptionId: sub.id, paymentIntentId: pi.id };
}

// Registro/renovación de entrenador con tarjeta: pago único de
// $129 MXN (los $119 de su primer mes + comisión de Stripe, igual
// que la membresía con tarjeta: a Salvador le quedan $119 íntegros).
// Formulario incrustado en la app (Elements), sin salir a otra
// página. La activación llega por webhook payment_intent.succeeded
// o por el barrido de 1 minuto, nunca por la palabra del cliente.
export const TRAINER_REGISTRATION_CARD_TOTAL_MXN = 129;

export async function createTrainerRegistrationCardPayment(args: {
  email: string;
  accountId: number;
  trainerId: number;
}): Promise<{ clientSecret: string; paymentIntentId: string }> {
  if (!stripe) {
    throw new Error("El pago con tarjeta no está configurado todavía.");
  }
  const pi = await stripe.paymentIntents.create({
    amount: TRAINER_REGISTRATION_CARD_TOTAL_MXN * 100,
    currency: "mxn",
    payment_method_types: ["card"],
    receipt_email: args.email || undefined,
    description: "Registro de entrenador Ejercicio y Nutrición — 1 mes",
    metadata: {
      app: "ejercicio-y-nutricion",
      kind: "entrenador",
      email: args.email,
      accountId: String(args.accountId),
      trainerId: String(args.trainerId),
    },
  });
  if (!pi.client_secret) {
    throw new Error("Stripe no devolvió el formulario de pago.");
  }
  await db.insert(schema.stripePayments).values({
    accountId: args.accountId,
    guestEmail: null,
    kind: "entrenador",
    stripeSessionId: "",
    stripePaymentIntentId: pi.id,
    status: "pendiente",
  });
  return { clientSecret: pi.client_secret, paymentIntentId: pi.id };
}

// Marca una fila de stripe_payments como pagada por su session id o
// payment intent. Devuelve la fila si era pendiente (para activar una
// sola vez) o null si no aplica / ya estaba pagada.
export async function markStripePaymentPaid(args: {
  sessionId?: string;
  paymentIntentId?: string;
}): Promise<typeof schema.stripePayments.$inferSelect | null> {
  const rows = await db.select().from(schema.stripePayments);
  const row = rows.find(
    (r) =>
      (args.sessionId && r.stripeSessionId === args.sessionId) ||
      (args.paymentIntentId && r.stripePaymentIntentId === args.paymentIntentId),
  );
  if (!row || row.status === "pagado") return null;
  await db
    .update(schema.stripePayments)
    .set({ status: "pagado", paidAt: new Date() })
    .where(eq(schema.stripePayments.id, row.id));
  return row;
}

// ---------- Suscripciones (cobro automático con tarjeta) ----------
// Todo lo de suscripciones vive en la tabla stripe_subscriptions
// (migración 0020). Si la tabla aún no existe (despliegue sin
// migración), estas funciones no rompen nada: devuelven null / 0 y
// lo registran, y el pago único de antes sigue funcionando.

export type LocalSubscription = typeof schema.stripeSubscriptions.$inferSelect;

function tableMissing(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return /does not exist|relation .* does not exist|no such table/i.test(msg);
}

async function findSubscriptionRow(
  subscriptionId: string,
): Promise<LocalSubscription | null> {
  try {
    const rows = await db
      .select()
      .from(schema.stripeSubscriptions)
      .where(
        eq(schema.stripeSubscriptions.stripeSubscriptionId, subscriptionId),
      )
      .limit(1);
    return rows[0] ?? null;
  } catch (err) {
    if (!tableMissing(err)) console.error("[stripe] suscripción:", err);
    return null;
  }
}

// Suscripción activa de un miembro (para mostrar el botón de
// cancelar) o null. Nunca rompe si la tabla no existe.
export async function findActiveSubscriptionForMember(
  accountId: number,
): Promise<LocalSubscription | null> {
  try {
    const rows = await db
      .select()
      .from(schema.stripeSubscriptions)
      .where(
        and(
          eq(schema.stripeSubscriptions.accountId, accountId),
          eq(schema.stripeSubscriptions.status, "activa"),
        ),
      )
      .limit(1);
    return rows[0] ?? null;
  } catch (err) {
    if (!tableMissing(err)) console.error("[stripe] suscripción:", err);
    return null;
  }
}

export async function findActiveSubscriptionForGuest(
  email: string,
): Promise<LocalSubscription | null> {
  try {
    const rows = await db
      .select()
      .from(schema.stripeSubscriptions)
      .where(
        and(
          eq(schema.stripeSubscriptions.guestEmail, email.toLowerCase()),
          eq(schema.stripeSubscriptions.status, "activa"),
        ),
      )
      .limit(1);
    return rows[0] ?? null;
  } catch (err) {
    if (!tableMissing(err)) console.error("[stripe] suscripción:", err);
    return null;
  }
}

// Guarda (o actualiza) la fila local de una suscripción. Se llama
// al confirmarse el primer pago y en cada renovación.
export async function upsertSubscriptionRow(args: {
  subscriptionId: string;
  customerId?: string;
  accountId?: number | null;
  guestEmail?: string | null;
  currencyCode?: string;
  isNewUser?: boolean;
  currentPeriodEnd?: Date | null;
}): Promise<LocalSubscription | null> {
  try {
    const existing = await findSubscriptionRow(args.subscriptionId);
    if (existing) {
      const [updated] = await db
        .update(schema.stripeSubscriptions)
        .set({
          stripeCustomerId: args.customerId ?? existing.stripeCustomerId,
          currentPeriodEnd:
            args.currentPeriodEnd ?? existing.currentPeriodEnd,
        })
        .where(eq(schema.stripeSubscriptions.id, existing.id))
        .returning();
      return updated ?? existing;
    }
    const [inserted] = await db
      .insert(schema.stripeSubscriptions)
      .values({
        accountId: args.accountId ?? null,
        guestEmail: (args.guestEmail ?? "").toLowerCase(),
        stripeSubscriptionId: args.subscriptionId,
        stripeCustomerId: args.customerId ?? "",
        stripeScheduleId: "",
        currencyCode: (args.currencyCode ?? "MXN").toUpperCase(),
        isNewUser: args.isNewUser ? 1 : 0,
        status: "activa",
        currentPeriodEnd: args.currentPeriodEnd ?? null,
      })
      .returning();
    return inserted ?? null;
  } catch (err) {
    if (!tableMissing(err)) console.error("[stripe] suscripción:", err);
    return null;
  }
}

// Liga la suscripción y el cliente de Stripe a la fila del primer
// pago (la crea el webhook al confirmarse el Checkout).
export async function attachSubscriptionToPaymentRow(args: {
  rowId: number;
  subscriptionId: string;
  customerId: string;
  accountId?: number | null;
  guestEmail?: string | null;
  currencyCode?: string;
  isNewUser?: boolean;
  currentPeriodEnd?: Date | null;
}): Promise<void> {
  try {
    await db
      .update(schema.stripePayments)
      .set({
        stripeSubscriptionId: args.subscriptionId,
        stripeCustomerId: args.customerId,
      })
      .where(eq(schema.stripePayments.id, args.rowId));
  } catch (err) {
    console.error("[stripe] fila de pago:", err);
  }
  await upsertSubscriptionRow(args);
}

// Crea el Schedule con las fases de precio para un nuevo usuario:
// 2 cobros con el precio de nuevo usuario y luego el regular para
// siempre. Se crea al confirmarse el primer pago, cuando la
// suscripción todavía va en su mes 1, así las fases caen exactas.
// Si no es nuevo usuario, o ya hay schedule, no hace nada. El
// barrido de cada 1 minuto lo reintenta si falló.
export async function ensureSubscriptionSchedule(
  subscriptionId: string,
): Promise<string | null> {
  if (!stripe) return null;
  const row = await findSubscriptionRow(subscriptionId);
  if (!row || row.status !== "activa" || !row.isNewUser) return null;
  if (row.stripeScheduleId) return row.stripeScheduleId;
  try {
    const sub = await stripe.subscriptions.retrieve(subscriptionId);
    const currency = (row.currencyCode || "MXN").toLowerCase();
    const newUserTotal = cardTotalFor(currency, true);
    const regularTotal = cardTotalFor(currency, false);
    const newUserPriceId = await getOrCreateRecurringPrice({
      currencyCode: currency,
      amountMinor: newUserTotal.amount,
      nickname: "Nuevo usuario",
    });
    const regularPriceId = await getOrCreateRecurringPrice({
      currencyCode: currency,
      amountMinor: regularTotal.amount,
      nickname: "Regular",
    });
    const schedule = await stripe.subscriptionSchedules.create({
      from_subscription: subscriptionId,
      end_behavior: "release",
      phases: buildSchedulePhases({ newUserPriceId, regularPriceId }),
    });
    await db
      .update(schema.stripeSubscriptions)
      .set({ stripeScheduleId: schedule.id })
      .where(eq(schema.stripeSubscriptions.id, row.id));
    return schedule.id;
  } catch (err) {
    console.error("[stripe] schedule:", err);
    return null;
  }
}

// Registra una renovación mensual (invoice.payment_succeeded con
// billing_reason subscription_cycle): guarda la fila del cobro y
// devuelve la fila de stripe_payments para que quien llama la
// active (extiende 30 días). Idempotente por id de factura: si ya
// se registró, no se repite. No activa nada por sí sola.
export async function recordSubscriptionRenewal(args: {
  subscriptionId: string;
  invoiceId: string;
  customerId: string;
  amountPaidMinor: number;
  currency: string;
  currentPeriodEnd?: Date | null;
}): Promise<typeof schema.stripePayments.$inferSelect | null> {
  try {
    const dup = await db
      .select({ id: schema.stripePayments.id })
      .from(schema.stripePayments)
      .where(
        and(
          eq(schema.stripePayments.stripeInvoiceId, args.invoiceId),
          eq(schema.stripePayments.status, "pagado"),
        ),
      )
      .limit(1);
    if (dup.length > 0) return null;
    let owner = await findSubscriptionRow(args.subscriptionId);
    let accountId: number | null = owner?.accountId ?? null;
    let guestEmail = owner?.guestEmail ?? "";
    if (!owner && stripe) {
      // El webhook del primer pago se perdió: el dueño sale de los
      // metadatos que el Checkout guardó en la suscripción.
      try {
        const sub = await stripe.subscriptions.retrieve(args.subscriptionId);
        const md = (sub.metadata ?? {}) as Record<string, string>;
        accountId = md.accountId ? Number(md.accountId) : null;
        guestEmail = (md.email ?? "").toLowerCase();
        await upsertSubscriptionRow({
          subscriptionId: args.subscriptionId,
          customerId: args.customerId,
          accountId,
          guestEmail,
          currencyCode: md.currencyCode ?? args.currency,
          isNewUser: md.newUser === "1",
          currentPeriodEnd: args.currentPeriodEnd ?? null,
        });
      } catch (err) {
        console.error("[stripe] renovación:", err);
        return null;
      }
    }
    if (accountId == null && !guestEmail) return null;
    const [row] = await db
      .insert(schema.stripePayments)
      .values({
        accountId,
        guestEmail: accountId == null ? guestEmail : null,
        kind: "tarjeta",
        stripeSessionId: "",
        stripePaymentIntentId: "",
        stripeSubscriptionId: args.subscriptionId,
        stripeCustomerId: args.customerId,
        stripeInvoiceId: args.invoiceId,
        status: "pagado",
        paidAt: new Date(),
      })
      .returning();
    if (args.currentPeriodEnd) {
      try {
        await db
          .update(schema.stripeSubscriptions)
          .set({ currentPeriodEnd: args.currentPeriodEnd })
          .where(
            eq(
              schema.stripeSubscriptions.stripeSubscriptionId,
              args.subscriptionId,
            ),
          );
      } catch {
        // No bloquea la renovación.
      }
    }
    return row ?? null;
  } catch (err) {
    if (!tableMissing(err)) console.error("[stripe] renovación:", err);
    return null;
  }
}

// Respaldo del webhook (barrido de cada 1 minuto): revisa las
// últimas facturas pagadas de Stripe y registra las renovaciones
// que no llegaron por webhook. Devuelve cuántas renovaciones
// registró (quien llama las activa).
export async function pollSubscriptionRenewals(): Promise<
  (typeof schema.stripePayments.$inferSelect)[]
> {
  if (!stripe) return [];
  const renewed: (typeof schema.stripePayments.$inferSelect)[] = [];
  try {
    const invoices = await stripe.invoices.list({ limit: 25, status: "paid" });
    for (const inv of invoices.data) {
      if (
        !shouldHandleRenewalInvoice({
          billing_reason: inv.billing_reason,
          status: inv.status,
        })
      ) {
        continue;
      }
      const subId =
        typeof inv.subscription === "string"
          ? inv.subscription
          : (inv.subscription?.id ?? "");
      if (!subId) continue;
      const customerId =
        typeof inv.customer === "string" ? inv.customer : (inv.customer?.id ?? "");
      const row = await recordSubscriptionRenewal({
        subscriptionId: subId,
        invoiceId: inv.id,
        customerId,
        amountPaidMinor: inv.amount_paid ?? 0,
        currency: inv.currency ?? "mxn",
        currentPeriodEnd: null,
      });
      if (row) renewed.push(row);
    }
  } catch (err) {
    console.error("[stripe] renovación (barrido):", err);
  }
  return renewed;
}

// Reintento del schedule de cambio de precio (barrido de cada 1
// minuto): las suscripciones nuevas sin schedule lo crean aquí si
// el webhook falló. Devuelve cuántos schedules creó.
export async function syncSubscriptionSchedules(): Promise<number> {
  if (!stripe) return 0;
  let created = 0;
  try {
    const rows = await db
      .select()
      .from(schema.stripeSubscriptions)
      .where(
        and(
          eq(schema.stripeSubscriptions.status, "activa"),
          eq(schema.stripeSubscriptions.isNewUser, 1),
        ),
      );
    for (const row of rows) {
      if (row.stripeScheduleId) continue;
      const id = await ensureSubscriptionSchedule(
        row.stripeSubscriptionId,
      );
      if (id) created++;
    }
  } catch (err) {
    if (!tableMissing(err)) console.error("[stripe] schedule:", err);
  }
  return created;
}

// Marca la suscripción como terminada en la base local (la llama el
// webhook customer.subscription.deleted y la cancelación).
export async function markSubscriptionCancelledLocal(
  subscriptionId: string,
  cancelAt?: Date | null,
): Promise<void> {
  try {
    await db
      .update(schema.stripeSubscriptions)
      .set({
        status: "cancelada",
        cancelledAt: new Date(),
        ...(cancelAt ? { cancelAt } : {}),
      })
      .where(
        eq(schema.stripeSubscriptions.stripeSubscriptionId, subscriptionId),
      );
  } catch (err) {
    if (!tableMissing(err)) console.error("[stripe] cancelar:", err);
  }
}

// Cancela el cobro automático al final del mes pagado: el cliente
// conserva el acceso hasta que se acaba el mes y no se le vuelve a
// cobrar. Si la suscripción la maneja un Schedule, primero se
// libera el schedule (así lo pide Stripe) y luego se programa la
// cancelación. Devuelve si ya estaba cancelada.
export async function cancelStripeSubscriptionById(
  subscriptionId: string,
): Promise<{ alreadyCancelled: boolean; cancelAt: Date | null }> {
  if (!stripe) throw new Error("El pago con tarjeta no está configurado todavía.");
  const sub = await stripe.subscriptions.retrieve(subscriptionId);
  if (sub.status === "canceled") {
    await markSubscriptionCancelledLocal(subscriptionId);
    return { alreadyCancelled: true, cancelAt: null };
  }
  const scheduleId =
    typeof sub.schedule === "string" ? sub.schedule : (sub.schedule?.id ?? "");
  if (scheduleId) {
    try {
      await stripe.subscriptionSchedules.release(scheduleId);
    } catch {
      // Si el schedule ya no existe, se sigue con la cancelación.
    }
  }
  try {
    const updated = await stripe.subscriptions.update(subscriptionId, {
      cancel_at_period_end: true,
    });
    const cancelAt = updated.cancel_at
      ? new Date(updated.cancel_at * 1000)
      : null;
    try {
      await db
        .update(schema.stripeSubscriptions)
        .set({ cancelAtPeriodEnd: 1, cancelAt })
        .where(
          eq(
            schema.stripeSubscriptions.stripeSubscriptionId,
            subscriptionId,
          ),
        );
    } catch (err) {
      if (!tableMissing(err)) console.error("[stripe] cancelar:", err);
    }
    return { alreadyCancelled: false, cancelAt };
  } catch {
    // Si no se puede programar al final del periodo (p. ej. cobro
    // incompleto), se cancela de inmediato: el acceso en la app
    // sigue hasta su fecha de vencimiento, no se corta al momento.
    await stripe.subscriptions.cancel(subscriptionId);
    await markSubscriptionCancelledLocal(subscriptionId);
    return { alreadyCancelled: false, cancelAt: new Date() };
  }
}

// Orden de Salvador 2026-12-13: si ya no se registra pago, la
// suscripción se cancela de inmediato, sin días de gracia ni
// reintentos de Stripe. La llaman el webhook de cobro fallido y el
// barrido de vencimientos. El acceso en la app ya se cortó solo al
// vencer la fecha; esto además cancela el cobro automático en
// Stripe en ese momento. Si paga después, se reactiva sola al
// registrarse el pago (nueva suscripción o transferencia).
export async function cancelStripeSubscriptionImmediately(
  subscriptionId: string,
): Promise<boolean> {
  if (!stripe || !subscriptionId) return false;
  try {
    const sub = await stripe.subscriptions.retrieve(subscriptionId);
    if (sub.status === "canceled") {
      await markSubscriptionCancelledLocal(subscriptionId);
      return true;
    }
    const scheduleId =
      typeof sub.schedule === "string"
        ? sub.schedule
        : (sub.schedule?.id ?? "");
    if (scheduleId) {
      try {
        await stripe.subscriptionSchedules.release(scheduleId);
      } catch {
        // Si el schedule ya no existe, se sigue con la cancelación.
      }
    }
    await stripe.subscriptions.cancel(subscriptionId);
    await markSubscriptionCancelledLocal(subscriptionId);
    return true;
  } catch (err) {
    console.error("[stripe] cancelar de inmediato:", err);
    return false;
  }
}

// Barrido de vencimientos de suscripciones Stripe: si el periodo
// pagado ya venció y Stripe no registró un cobro nuevo (estado
// distinto de activa), se cancela de inmediato. Si Stripe sí cobró
// y el periodo se extendió, solo se actualiza la fecha local (la
// renovación pagada la activa pollSubscriptionRenewals).
export async function cancelExpiredStripeSubscriptions(): Promise<number> {
  if (!stripe) return 0;
  let rows: (typeof schema.stripeSubscriptions.$inferSelect)[] = [];
  try {
    rows = await db
      .select()
      .from(schema.stripeSubscriptions)
      .where(eq(schema.stripeSubscriptions.status, "activa"));
  } catch (err) {
    if (!tableMissing(err)) console.error("[stripe] vencimientos:", err);
    return 0;
  }
  let cancelled = 0;
  const now = Date.now();
  for (const row of rows) {
    if (!row.currentPeriodEnd || row.currentPeriodEnd.getTime() > now) {
      continue;
    }
    try {
      const sub = await stripe.subscriptions.retrieve(
        row.stripeSubscriptionId,
      );
      const periodEnd = sub.current_period_end
        ? new Date(sub.current_period_end * 1000)
        : null;
      if (
        (sub.status === "active" || sub.status === "trialing") &&
        periodEnd &&
        periodEnd.getTime() > now
      ) {
        await db
          .update(schema.stripeSubscriptions)
          .set({ currentPeriodEnd: periodEnd })
          .where(eq(schema.stripeSubscriptions.id, row.id));
        continue;
      }
      // Venció y no hay pago nuevo registrado: cancelación inmediata.
      if (await cancelStripeSubscriptionImmediately(row.stripeSubscriptionId)) {
        cancelled++;
      }
    } catch {
      // Queda para el siguiente barrido (1 minuto).
    }
  }
  return cancelled;
}

// Suscripciones activas para el panel del creador (solo lectura).
export async function listActiveSubscriptions(): Promise<
  (typeof schema.stripeSubscriptions.$inferSelect)[]
> {
  try {
    return await db
      .select()
      .from(schema.stripeSubscriptions)
      .where(eq(schema.stripeSubscriptions.status, "activa"));
  } catch (err) {
    if (!tableMissing(err)) console.error("[stripe] suscripciones:", err);
    return [];
  }
}

// Revisión (sweep): pregunta a Stripe por las sesiones pendientes y
// devuelve las que ya se pagaron, para activarlas. La usan el webhook
// como respaldo y la revisión automática de cada 1 minuto.
export async function pollPendingStripePayments(): Promise<
  (typeof schema.stripePayments.$inferSelect)[]
> {
  if (!stripe) return [];
  const pending = await db
    .select()
    .from(schema.stripePayments)
    .where(eq(schema.stripePayments.status, "pendiente"));
  const paid: (typeof schema.stripePayments.$inferSelect)[] = [];
  for (const row of pending) {
    // Filas sin sesión pero con payment intent (tarjeta con
    // formulario propio y registro de entrenador): se pregunta a
    // Stripe por el intent. Así la activación no depende solo del
    // webhook.
    if (!row.stripeSessionId) {
      if (!row.stripePaymentIntentId) continue;
      try {
        const pi = await stripe.paymentIntents.retrieve(
          row.stripePaymentIntentId,
        );
        if (pi.status === "succeeded") {
          const marked = await markStripePaymentPaid({
            paymentIntentId: row.stripePaymentIntentId,
          });
          if (marked) paid.push(marked);
        } else if (pi.status === "canceled") {
          await db
            .update(schema.stripePayments)
            .set({ status: "expirado" })
            .where(eq(schema.stripePayments.id, row.id));
        }
      } catch {
        // Queda pendiente para el siguiente barrido.
      }
      continue;
    }
    try {
      const session = await stripe.checkout.sessions.retrieve(row.stripeSessionId);
      if (session.payment_status === "paid") {
        const marked = await markStripePaymentPaid({ sessionId: row.stripeSessionId });
        if (marked) {
          // Suscripción: guardar sus ids y crear el schedule de cambio
          // de precio (nuevo usuario → regular a los 2 meses). Los
          // datos (nuevo usuario, moneda) salen de los metadatos que
          // el Checkout guardó en la suscripción.
          const subId =
            typeof session.subscription === "string"
              ? session.subscription
              : (session.subscription?.id ?? "");
          const customerId =
            typeof session.customer === "string"
              ? session.customer
              : (session.customer?.id ?? "");
          if (subId) {
            let isNewUser = false;
            let currencyCode = "MXN";
            let periodEnd: Date | null = null;
            try {
              const sub = await stripe.subscriptions.retrieve(subId);
              const md = (sub.metadata ?? {}) as Record<string, string>;
              isNewUser = md.newUser === "1";
              currencyCode = md.currencyCode ?? "MXN";
              periodEnd = sub.current_period_end
                ? new Date(sub.current_period_end * 1000)
                : null;
            } catch {
              // Si no se puede leer la suscripción, la fila queda
              // sin schedule y el barrido lo reintenta.
            }
            await attachSubscriptionToPaymentRow({
              rowId: marked.id,
              subscriptionId: subId,
              customerId,
              accountId: marked.accountId,
              guestEmail: marked.guestEmail,
              currencyCode,
              isNewUser,
              currentPeriodEnd: periodEnd,
            });
            await ensureSubscriptionSchedule(subId);
          }
          paid.push(marked);
        }
      } else if (session.status === "expired") {
        await db
          .update(schema.stripePayments)
          .set({ status: "expirado" })
          .where(eq(schema.stripePayments.id, row.id));
      }
    } catch {
      // Una sesión que no se pudo leer queda pendiente para el
      // siguiente barrido; no bloquea a las demás.
    }
  }
  return paid;
}
