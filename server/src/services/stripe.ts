// Pagos con Stripe — sustituye a las tareas del agente de Muse que
// creaban el enlace de pago y revisaban el cargo. Aquí es directo:
// el servidor crea una Checkout Session (tarjeta u Oxxo) con la API
// de Stripe, guarda la fila en stripe_payments y la activación llega
// por el webhook firmado (server/src/index.ts) o por la revisión de
// cada 10 minutos (payments-sweep.ts), nunca por la palabra del cliente.
import Stripe from "stripe";
import { eq } from "drizzle-orm";
import { db, schema } from "../db.js";

const secret = process.env.STRIPE_SECRET_KEY ?? "";
export const stripe = secret
  ? new Stripe(secret, { apiVersion: "2024-06-20" as Stripe.LatestApiVersion })
  : null;

export const MEMBERSHIP_PRICE_MXN = 89;
// Comisión de Oxxo de Stripe (MXN): la paga el cliente por encima,
// para que al dueño le lleguen los $89 íntegros (regla de Salvador).
export const OXXO_FEE_MXN = 12;

// Totales por país YA con la comisión internacional incluida (los
// mismos del cliente, client/src/i18n.ts COUNTRIES).
export const CARD_TOTALS: Record<string, { currency: string; amount: number; label: string }> = {
  USD: { currency: "usd", amount: 600, label: "US$6" },
  EUR: { currency: "eur", amount: 600, label: "6 €" },
  COP: { currency: "cop", amount: 2190000, label: "$21.900 COP" },
  ARS: { currency: "ars", amount: 499000, label: "$4.990 ARS" },
  CLP: { currency: "clp", amount: 5490, label: "$5.490 CLP" },
  PEN: { currency: "pen", amount: 2200, label: "S/22" },
  BRL: { currency: "brl", amount: 3000, label: "R$30" },
  GBP: { currency: "gbp", amount: 500, label: "£5" },
  MXN: { currency: "mxn", amount: 8900, label: "$89 MXN" },
};

// Monedas sin centavos en Stripe: el monto va tal cual, sin ×100.
const ZERO_DECIMAL = new Set(["cop", "clp", "jpy", "krw", "pyg", "vnd"]);

export async function createPaymentLink(args: {
  kind: "tarjeta" | "oxxo";
  email: string;
  accountId?: number;
  // Para tarjeta: el total que la app ya calculó en la moneda del
  // cliente (con la comisión incluida), en unidades mayores (6 = US$6).
  currencyCode?: string;
  amountMajor?: number;
}): Promise<{ url: string; sessionId: string }> {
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
  let amount: number;
  let currency: string;
  let paymentMethodTypes: Stripe.Checkout.SessionCreateParams.PaymentMethodType[];
  if (args.kind === "oxxo") {
    amount = (MEMBERSHIP_PRICE_MXN + OXXO_FEE_MXN) * 100;
    currency = "mxn";
    paymentMethodTypes = ["oxxo"];
  } else {
    currency = (args.currencyCode ?? "MXN").toLowerCase();
    const major =
      args.amountMajor ??
      (CARD_TOTALS[(args.currencyCode ?? "MXN").toUpperCase()]?.amount ?? 8900) /
        (ZERO_DECIMAL.has(currency) ? 1 : 100);
    amount = Math.round(ZERO_DECIMAL.has(currency) ? major : major * 100);
    paymentMethodTypes = ["card"];
  }
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: paymentMethodTypes,
    customer_email: args.email || undefined,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency,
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

// Revisión (sweep): pregunta a Stripe por las sesiones pendientes y
// devuelve las que ya se pagaron, para activarlas. La usan el webhook
// como respaldo y la revisión automática de cada 10 minutos.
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
    if (!row.stripeSessionId) continue;
    try {
      const session = await stripe.checkout.sessions.retrieve(row.stripeSessionId);
      if (session.payment_status === "paid") {
        const marked = await markStripePaymentPaid({ sessionId: row.stripeSessionId });
        if (marked) paid.push(marked);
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
