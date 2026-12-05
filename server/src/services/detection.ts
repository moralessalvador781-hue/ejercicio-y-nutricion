// Detección automática de pagos SIN reporte manual — el puerto de la
// detección que en Muse hacía el agente del dueño leyendo las
// notificaciones del banco. Fuera de Muse no hay agente: hay dos
// fuentes verificables y solo dos:
//  1. Stripe: cargos completados (webhook firmado o revisión por API).
//  2. Avisos de banco que llegan FIRMADOS al webhook
//     /webhooks/bank-notification y quedan en bank_notifications;
//     aquí se cruzan por monto ($99 o su equivalente con tolerancia
//     de tipo de cambio) y por atribución: el correo (invitado) o el
//     usuario (miembro) en el concepto/referencia, que es lo que la
//     app pide poner al pagar. Un abono sin seña atribuible NO se
//     asigna a nadie: podría ser de otra persona.
// La palabra del cliente nunca confirma un pago.
import { eq } from "drizzle-orm";
import { db, schema } from "../db.js";
import {
  MEMBERSHIP_PRICE_MXN,
  activateGuestAccess,
  activateMembership,
  ensureMembership,
  issueIngresoCode,
  loadAccessByEmail,
} from "../core.js";

// Tolerancia asimétrica: hacia arriba +25% por tipo de cambio (un giro
// internacional puede llegar por más pesos); hacia abajo solo -5%, para
// que nunca se acepte menos del precio. Con el precio en $99, un abono
// del precio anterior ($89) queda fuera (mínimo $94.05) y NO activa
// nada: queda sin asignar en bank_notifications para que el creador
// lo vea en su panel y lo resuelva a mano.
const AMOUNT_TOLERANCE_UP = 0.25;
const AMOUNT_TOLERANCE_DOWN = 0.05;

function amountMatches(amountMxn: number): boolean {
  return (
    amountMxn >= MEMBERSHIP_PRICE_MXN * (1 - AMOUNT_TOLERANCE_DOWN) &&
    amountMxn <= MEMBERSHIP_PRICE_MXN * (1 + AMOUNT_TOLERANCE_UP)
  );
}

// Activa a la persona detrás de una fila de stripe_payments pagada
// (la llaman el webhook de Stripe y la revisión de 10 minutos).
export async function activateStripePayment(
  row: typeof schema.stripePayments.$inferSelect,
  detail: string,
): Promise<void> {
  if (row.accountId != null) {
    const m = await ensureMembership(row.accountId);
    await activateMembership(m, detail);
  } else if (row.guestEmail) {
    const access = await loadAccessByEmail(row.guestEmail);
    if (access && access.accountId == null) {
      const fresh = (await loadAccessByEmail(row.guestEmail)) ?? access;
      await activateGuestAccess(fresh, detail);
      const after = await loadAccessByEmail(row.guestEmail);
      if (after) await issueIngresoCode(after);
    }
  }
}

// Cruza los avisos de banco sin asignar contra miembros e invitados
// que están esperando pago. Devuelve cuántos pagos confirmó.
export async function matchBankNotifications(): Promise<number> {
  const pending = await db
    .select()
    .from(schema.bankNotifications)
    .where(eq(schema.bankNotifications.matchedKind, ""));
  let confirmed = 0;
  for (const notice of pending) {
    if (!amountMatches(notice.amountMxn)) continue;
    const haystack =
      `${notice.concept} ${notice.senderName} ${notice.bankReference}`.toLowerCase();

    // Invitados: su correo en el concepto/referencia.
    const guests = await db.select().from(schema.accessCodes);
    const guest = guests.find(
      (g) =>
        g.accountId == null &&
        g.paymentStatus !== "confirmado" &&
        haystack.includes(g.email.toLowerCase()),
    );
    if (guest) {
      await activateGuestAccess(
        guest,
        `Aviso del banco verificado: abono de $${notice.amountMxn} MXN (${notice.bankReference || "sin referencia"}).`,
      );
      await db
        .update(schema.bankNotifications)
        .set({ matchedKind: "guest", matchedKey: guest.email })
        .where(eq(schema.bankNotifications.id, notice.id));
      const after = await loadAccessByEmail(guest.email);
      if (after) await issueIngresoCode(after);
      confirmed++;
      continue;
    }

    // Miembros: su nombre de usuario en el concepto/referencia.
    const accounts = await db.select().from(schema.accounts);
    const member = accounts.find((a) => haystack.includes(a.username.toLowerCase()));
    if (member) {
      const m = await ensureMembership(member.id);
      if (m.paymentStatus !== "confirmado" || !(m.activeUntil && m.activeUntil.getTime() > Date.now())) {
        await activateMembership(
          m,
          `Aviso del banco verificado: abono de $${notice.amountMxn} MXN (${notice.bankReference || "sin referencia"}).`,
        );
        await db
          .update(schema.bankNotifications)
          .set({ matchedKind: "member", matchedKey: member.username })
          .where(eq(schema.bankNotifications.id, notice.id));
        confirmed++;
      }
    }
  }
  return confirmed;
}
