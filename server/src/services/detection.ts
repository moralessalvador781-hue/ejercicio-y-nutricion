// Detección automática de pagos SIN reporte manual — el puerto de la
// detección que en Muse hacía el agente del dueño leyendo las
// notificaciones del banco. Fuera de Muse no hay agente: hay dos
// fuentes verificables y solo dos:
//  1. Stripe: cargos completados (webhook firmado o revisión por API).
//  2. Avisos de banco que llegan FIRMADOS al webhook
//     /webhooks/bank-notification y quedan en bank_notifications;
//     aquí se cruzan por monto (el precio que le toca a ESA persona,
//     con tolerancia de tipo de cambio) y por atribución: el correo
//     (invitado) o el usuario (miembro) en el concepto/referencia, que
//     es lo que la app pide poner al pagar. Un abono sin seña
//     atribuible NO se asigna a nadie: podría ser de otra persona.
// La palabra del cliente nunca confirma un pago.
//
// Precio que se espera: $119 al mes, pero con la oferta para nuevos
// usuarios prendida, los primeros 2 meses de membresía se acepta $99
// (y también $119 si el usuario nuevo paga el precio regular directo).
// Desde el tercer mes solo se acepta $119. Con la oferta apagada,
// todos pagan $119 desde el primer mes.
import { eq } from "drizzle-orm";
import { db, schema } from "../db.js";
import {
  MEMBERSHIP_PRICE_MXN,
  NEW_USER_MONTHS,
  NEW_USER_PRICE_MXN,
  activateGuestAccess,
  activateMembership,
  countPaidMonthsForGuest,
  countPaidMonthsForMember,
  ensureMembership,
  getNewUserOffer,
  issueIngresoCode,
  loadAccessByEmail,
} from "../core.js";

// Tolerancia asimétrica: hacia arriba +25% por tipo de cambio (un giro
// internacional puede llegar por más pesos); hacia abajo solo -5%, para
// que nunca se acepte menos del precio. Con el precio en $119, un abono
// del precio anterior ($99) queda fuera (mínimo $113.05) y NO activa
// nada: queda sin asignar en bank_notifications para que el creador
// lo vea en su panel y lo resuelva a mano.
export const AMOUNT_TOLERANCE_UP = 0.25;
export const AMOUNT_TOLERANCE_DOWN = 0.05;

function amountInRange(amountMxn: number, basePrice: number): boolean {
  return (
    amountMxn >= basePrice * (1 - AMOUNT_TOLERANCE_DOWN) &&
    amountMxn <= basePrice * (1 + AMOUNT_TOLERANCE_UP)
  );
}

// ¿Este monto cuadra con el precio que le toca pagar a alguien con
// este conteo de meses pagados? Meses 1 y 2 con la oferta prendida:
// se acepta $99 o $119 (los rangos se traslapan: $94.05–$148.75).
// Desde el mes 3, o con la oferta apagada: solo $119 ($113.05–$148.75).
export function amountMatchesForUser(
  amountMxn: number,
  paidMonths: number,
  offerOn: boolean,
): boolean {
  if (offerOn && paidMonths < NEW_USER_MONTHS) {
    return (
      amountInRange(amountMxn, NEW_USER_PRICE_MXN) ||
      amountInRange(amountMxn, MEMBERSHIP_PRICE_MXN)
    );
  }
  return amountInRange(amountMxn, MEMBERSHIP_PRICE_MXN);
}

// Prefiltro barato antes de atribuir el aviso a una persona: si el
// monto no cuadra ni con $99 ni con $119, no es un pago de membresía.
function amountMatchesAny(amountMxn: number): boolean {
  return (
    amountInRange(amountMxn, NEW_USER_PRICE_MXN) ||
    amountInRange(amountMxn, MEMBERSHIP_PRICE_MXN)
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
  const offerOn = await getNewUserOffer();
  let confirmed = 0;
  for (const notice of pending) {
    if (!amountMatchesAny(notice.amountMxn)) continue;
    const haystack =
      `${notice.concept} ${notice.senderName} ${notice.bankReference}`.toLowerCase();

    // Invitados: su correo en el concepto/referencia. Igual que los
    // miembros: si ya pagó y sigue activo, no se vuelve a activar con
    // el mismo aviso; si su acceso ya venció, sí se le renueva.
    const guests = await db.select().from(schema.accessCodes);
    const guest = guests.find(
      (g) =>
        g.accountId == null &&
        (g.paymentStatus !== "confirmado" ||
          !(g.activeUntil && g.activeUntil.getTime() > Date.now())) &&
        haystack.includes(g.email.toLowerCase()),
    );
    if (guest) {
      const paidMonths = await countPaidMonthsForGuest(guest.email);
      if (!amountMatchesForUser(notice.amountMxn, paidMonths, offerOn)) {
        continue;
      }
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
        const paidMonths = await countPaidMonthsForMember(
          member.id,
          member.username,
        );
        if (!amountMatchesForUser(notice.amountMxn, paidMonths, offerOn)) {
          continue;
        }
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
