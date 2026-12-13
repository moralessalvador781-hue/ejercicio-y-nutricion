// Revisión automática de pagos cada 1 minuto DENTRO del proceso —
// sustituye al cron del espacio de Muse (runMembershipChecks).
// server/src/index.ts la programa con setInterval al arrancar; la
// acción runMembershipChecks también la expone para correrla a mano.
// Lo que hace en cada corrida:
//  1. Pregunta a Stripe por las sesiones de tarjeta/Oxxo pendientes
//     y activa las que ya se pagaron (respaldo del webhook).
//  2. Cruza los avisos de banco verificados sin asignar contra
//     miembros e invitados en espera (detección de depósitos y
//     transferencias SPEI).
//  3. Marca "vencido" el pago por paciente del nutriólogo cuya fecha
//     ya pasó (la etiqueta para el panel; el vencimiento real lo
//     decide la fecha en isNutritionistLinkPaid, aunque el barrido
//     no haya corrido todavía).
import { and, eq, lte } from "drizzle-orm";
import { db, schema } from "./db.js";
import {
  cancelExpiredStripeSubscriptions,
  pollPendingStripePayments,
  pollSubscriptionRenewals,
  syncSubscriptionSchedules,
} from "./services/stripe.js";
import { activateStripePayment, matchBankNotifications } from "./services/detection.js";
import { pollBankGmailNotices } from "./services/bankGmail.js";
import { retryPendingCedulaChecks } from "./services/sep.js";

// Pagos por paciente del nutriólogo vencidos: solo cambia la
// etiqueta a "vencido" para que el panel lo muestre así. El acceso
// ya se cerró solo por la fecha (isNutritionistLinkPaid).
export async function markExpiredNutritionistPayments(): Promise<number> {
  const rows = await db
    .update(schema.patientNutritionistLinks)
    .set({ paymentStatus: "vencido", updatedAt: new Date() })
    .where(
      and(
        eq(schema.patientNutritionistLinks.status, "activo"),
        eq(schema.patientNutritionistLinks.paymentStatus, "confirmado"),
        lte(schema.patientNutritionistLinks.paidUntil, new Date()),
      ),
    )
    .returning({ id: schema.patientNutritionistLinks.id });
  return rows.length;
}

// Pagos por cliente del entrenador vencidos (0025): solo cambia la
// etiqueta a "vencido" para el panel. Si la tabla aún no existe
// (primer arranque antes de ensureTrainerTables), no rompe.
export async function markExpiredTrainerPayments(): Promise<number> {
  try {
    const rows = await db
      .update(schema.trainerClients)
      .set({ paymentStatus: "vencido", updatedAt: new Date() })
      .where(
        and(
          eq(schema.trainerClients.status, "activo"),
          eq(schema.trainerClients.paymentStatus, "confirmado"),
          lte(schema.trainerClients.paidUntil, new Date()),
        ),
      )
      .returning({ id: schema.trainerClients.id });
    return rows.length;
  } catch {
    return 0;
  }
}

// Orden de Salvador 2026-12-13: si ya no se registra pago, la
// suscripción se cancela de inmediato y sola al vencer, sin días
// de gracia, para entrenador, nutriólogo, cliente y miembro. El
// corte real ya lo hace la fecha en cada revisión de acceso
// (activeUntil/paidUntil > ahora); este barrido cada 1 minuto deja
// la etiqueta «vencido» en la base y cancela en Stripe lo que haya
// vencido sin cobro nuevo. Si paga después, se reactiva sola al
// registrarse el pago. Gratis de por vida y fundador nunca vencen.
export async function markExpiredSubscriptions(): Promise<{
  members: number;
  guests: number;
  trainerRegistrations: number;
}> {
  const now = new Date();
  let members = 0;
  let guests = 0;
  let trainerRegistrations = 0;
  try {
    const rows = await db
      .update(schema.memberships)
      .set({ paymentStatus: "vencido", updatedAt: now })
      .where(
        and(
          eq(schema.memberships.paymentStatus, "confirmado"),
          eq(schema.memberships.freeForever, 0),
          lte(schema.memberships.activeUntil, now),
        ),
      )
      .returning({ id: schema.memberships.id });
    members = rows.length;
  } catch (err) {
    console.error("[sweep] Membresías vencidas:", err);
  }
  try {
    const rows = await db
      .update(schema.accessCodes)
      .set({ paymentStatus: "vencido" })
      .where(
        and(
          eq(schema.accessCodes.paymentStatus, "confirmado"),
          eq(schema.accessCodes.freeForever, 0),
          lte(schema.accessCodes.activeUntil, now),
        ),
      )
      .returning({ id: schema.accessCodes.id });
    guests = rows.length;
  } catch (err) {
    console.error("[sweep] Invitados vencidos:", err);
  }
  try {
    const rows = await db
      .update(schema.trainers)
      .set({ registrationPaymentStatus: "vencido", updatedAt: now })
      .where(
        and(
          eq(schema.trainers.registrationPaymentStatus, "confirmado"),
          eq(schema.trainers.freeForever, 0),
          lte(schema.trainers.registrationPaidUntil, now),
        ),
      )
      .returning({ id: schema.trainers.id });
    trainerRegistrations = rows.length;
  } catch {
    // Tabla/columnas aún no creadas: ensureTrainerTables las crea
    // al primer uso; el corte por fecha ya aplica en isTrainerApproved.
  }
  return { members, guests, trainerRegistrations };
}

export async function runPaymentSweep(): Promise<{
  stripeActivated: number;
  bankMatched: number;
  gmailDirect: number;
}> {
  let stripeActivated = 0;
  try {
    const paid = await pollPendingStripePayments();
    for (const row of paid) {
      await activateStripePayment(
        row,
        row.kind === "oxxo"
          ? "Pago en Oxxo confirmado en Stripe."
          : "Pago con tarjeta confirmado en Stripe.",
      );
      stripeActivated++;
    }
  } catch (err) {
    console.error("[sweep] Stripe:", err);
  }
  // Renovaciones mensuales automáticas: si el webhook de la factura
  // no llegó (o el evento no está prendido en Stripe), el barrido
  // las recoge de Stripe y extiende 30 días cada una.
  try {
    const renewed = await pollSubscriptionRenewals();
    for (const row of renewed) {
      await activateStripePayment(
        row,
        "Cobro mensual automático con tarjeta (Stripe).",
      );
      stripeActivated++;
    }
  } catch (err) {
    console.error("[sweep] Renovaciones:", err);
  }
  // Schedules de cambio de precio que el webhook no creó: se crean
  // aquí para que el cobro suba solo a los 2 meses.
  try {
    await syncSubscriptionSchedules();
  } catch (err) {
    console.error("[sweep] Schedules:", err);
  }
  let bankMatched = 0;
  let gmailDirect = 0;
  // Revisión DIRECTA de Gmail (sin esperar a Make): los avisos SPEI
  // de Spin llegan al correo en segundos; este paso los lee y los
  // guarda para que el cruce de abajo los active en la misma
  // corrida (~1 minuto). Sin credenciales GMAIL_* se apaga solo y
  // Make sigue siendo la fuente, como hoy.
  try {
    gmailDirect = await pollBankGmailNotices();
    if (gmailDirect > 0) {
      console.log(`[sweep] Avisos SPEI directos de Gmail: ${gmailDirect}`);
    }
  } catch (err) {
    console.error("[sweep] Gmail directo:", err);
  }
  try {
    bankMatched = await matchBankNotifications();
  } catch (err) {
    console.error("[sweep] Banco:", err);
  }
  // Cédulas de nutriólogos pendientes: el portal de la SEP a veces no
  // responde; cada fila se reintenta como mucho una vez por hora.
  try {
    await retryPendingCedulaChecks();
  } catch (err) {
    console.error("[sweep] Cédulas:", err);
  }
  // Pagos por paciente del nutriólogo vencidos: se marca la etiqueta.
  try {
    const expired = await markExpiredNutritionistPayments();
    if (expired > 0) {
      console.log(`[sweep] Pagos de nutriólogo vencidos: ${expired}`);
    }
  } catch (err) {
    console.error("[sweep] Pagos de nutriólogo:", err);
  }
  // Pagos por cliente del entrenador vencidos: misma etiqueta; el
  // acceso ya se cerró solo por la fecha (isTrainerLinkPaid).
  try {
    const expired = await markExpiredTrainerPayments();
    if (expired > 0) {
      console.log(`[sweep] Pagos de entrenador vencidos: ${expired}`);
    }
  } catch (err) {
    console.error("[sweep] Pagos de entrenador:", err);
  }
  // Corte inmediato al vencer sin pago nuevo (miembro, invitado y
  // registro de entrenador): etiqueta «vencido» y, en Stripe,
  // cancelación inmediata de la suscripción vencida sin cobro.
  try {
    const expired = await markExpiredSubscriptions();
    const total =
      expired.members + expired.guests + expired.trainerRegistrations;
    if (total > 0) {
      console.log(
        `[sweep] Suscripciones vencidas y cortadas — miembros: ${expired.members}, invitados: ${expired.guests}, entrenadores: ${expired.trainerRegistrations}`,
      );
    }
  } catch (err) {
    console.error("[sweep] Vencimientos:", err);
  }
  try {
    const cancelled = await cancelExpiredStripeSubscriptions();
    if (cancelled > 0) {
      console.log(
        `[sweep] Suscripciones Stripe canceladas de inmediato por vencimiento sin pago: ${cancelled}`,
      );
    }
  } catch (err) {
    console.error("[sweep] Cancelar Stripe vencidas:", err);
  }
  if (stripeActivated || bankMatched || gmailDirect) {
    console.log(
      `[sweep] Pagos activados — Stripe: ${stripeActivated}, banco: ${bankMatched}, Gmail directo: ${gmailDirect}`,
    );
  }
  return { stripeActivated, bankMatched, gmailDirect };
}

export function startPaymentSweep(): void {
  const ONE_MINUTE = 60 * 1000;
  // Primera corrida al minuto de arrancar y luego cada 1 minuto: el
  // pago por transferencia se detecta y se activa en segundos, sin
  // que nadie tenga que confirmarlo a mano.
  setTimeout(() => void runPaymentSweep(), 60 * 1000);
  setInterval(() => void runPaymentSweep(), ONE_MINUTE);
  console.log("[sweep] Revisión de pagos cada 1 minuto: activa.");
}
