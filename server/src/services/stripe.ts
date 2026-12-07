// Pagos con Stripe — sustituye a las tareas del agente de Muse que
// creaban el enlace de pago y revisaban el cargo. Aquí es directo:
// el servidor crea una Checkout Session (tarjeta u Oxxo) con la API
// de Stripe, guarda la fila en stripe_payments y la activación llega
// por el webhook firmado (server/src/index.ts) o por la revisión de
// cada 1 minuto (payments-sweep.ts), nunca por la palabra del cliente.
import Stripe from "stripe";
import { eq } from "drizzle-orm";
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

// Totales por país YA con la comisión incluida (los mismos del
// cliente, client/src/i18n.ts COUNTRIES). En México el total con
// tarjeta ya trae la comisión de Stripe (3.6% + $3 + IVA 16%):
// $128 para que al dueño le lleguen $119 netos (la comisión la
// paga el cliente). Por transferencia el precio sigue $119.
export const CARD_TOTALS: Record<string, { currency: string; amount: number; label: string }> = {
  USD: { currency: "usd", amount: 800, label: "US$8" },
  EUR: { currency: "eur", amount: 800, label: "8 €" },
  COP: { currency: "cop", amount: 2930000, label: "$29.300 COP" },
  ARS: { currency: "ars", amount: 670000, label: "$6.700 ARS" },
  CLP: { currency: "clp", amount: 7300, label: "$7.300 CLP" },
  PEN: { currency: "pen", amount: 2900, label: "S/29" },
  BRL: { currency: "brl", amount: 4000, label: "R$40" },
  GBP: { currency: "gbp", amount: 700, label: "£7" },
  MXN: { currency: "mxn", amount: 12800, label: "$128 MXN" },
};

// Totales de NUEVO USUARIO (oferta prendida, primeros 2 meses).
// En México: $107 con tarjeta, para que al dueño le lleguen $99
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
  MXN: { currency: "mxn", amount: 10700, label: "$107 MXN" },
};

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

export async function createPaymentLink(args: {
  kind: "tarjeta" | "oxxo";
  email: string;
  accountId?: number;
  // Total que cobra Stripe: lo calcula el SERVIDOR con cardTotalFor
  // (regular o de nuevo usuario según le toque a esta persona). El
  // monto que manda el cliente nunca decide el cobro.
  currencyCode?: string;
  newUser?: boolean;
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
    const price = args.newUser ? NEW_USER_PRICE_MXN : MEMBERSHIP_PRICE_MXN;
    amount = (price + OXXO_FEE_MXN) * 100;
    currency = "mxn";
    paymentMethodTypes = ["oxxo"];
  } else {
    currency = (args.currencyCode ?? "MXN").toLowerCase();
    const total = cardTotalFor(args.currencyCode ?? "MXN", args.newUser ?? false);
    const major = total.amount / (ZERO_DECIMAL.has(currency) ? 1 : 100);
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
