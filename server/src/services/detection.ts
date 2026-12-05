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
//     es lo que la app pide poner al pagar. Además el concepto tiene
//     que traer la palabra "ejercicio" o "nutrición": a esta misma
//     cuenta llegan otros SPEI (café, personales) y esa palabra es lo
//     que distingue un pago de la app. Un abono sin seña atribuible
//     o sin la palabra NO se asigna a nadie: podría ser de otra persona.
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

// La palabra que distingue un pago de la app de otros SPEI que llegan
// a la misma cuenta (café, personales): el cliente escribe "ejercicio"
// o "nutrición" en el concepto de la transferencia, junto con su correo
// o usuario. Sin importar mayúsculas ni acentos: "nutricion" también
// vale. Un aviso sin esa palabra en el concepto NO se activa aunque el
// monto y el correo o usuario coincidan.
export function conceptHasAppWord(concept: string): boolean {
  const normalized = concept
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  return normalized.includes("ejercicio") || normalized.includes("nutricion");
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

// Decide a quién le corresponde un aviso de banco, sin tocar la base:
// el monto tiene que cuadrar con $99/$119, el concepto tiene que traer
// la palabra "ejercicio" o "nutrición", y el correo del invitado o el
// usuario del miembro tienen que estar en concepto, remitente o
// referencia. Devuelve el invitado o el miembro, o null si el aviso no
// es un pago de la app o no se le puede atribuir a nadie. La activación
// (meses pagados, vigencia, código de ingreso) la hace
// matchBankNotifications; aquí solo se decide la atribución.
type NoticeLike = {
  amountMxn: number;
  concept: string;
  senderName: string;
  bankReference: string;
};
type GuestLike = {
  email: string;
  accountId: number | null;
  paymentStatus: string;
  activeUntil: Date | null;
};
type AccountLike = { username: string };

export function matchNoticeToPerson<G extends GuestLike, A extends AccountLike>(
  notice: NoticeLike,
  guests: G[],
  accounts: A[],
  now = new Date(),
): { kind: "guest"; guest: G } | { kind: "member"; account: A } | null {
  if (!amountMatchesAny(notice.amountMxn)) return null;
  // Sin la palabra de la app en el concepto, no es un pago de la
  // app: a esta cuenta también llegan SPEI del café y personales.
  if (!conceptHasAppWord(notice.concept)) return null;
  const haystack =
    `${notice.concept} ${notice.senderName} ${notice.bankReference}`.toLowerCase();
  // Invitados: su correo en el concepto/referencia. Si ya pagó y sigue
  // activo, no se le vuelve a activar con el mismo aviso; si su acceso
  // ya venció, sí se le renueva.
  const guest = guests.find(
    (g) =>
      g.accountId == null &&
      (g.paymentStatus !== "confirmado" ||
        !(g.activeUntil && g.activeUntil.getTime() > now.getTime())) &&
      haystack.includes(g.email.toLowerCase()),
  );
  if (guest) return { kind: "guest", guest };
  // Miembros: su nombre de usuario en el concepto/referencia.
  const account = accounts.find((a) => haystack.includes(a.username.toLowerCase()));
  if (account) return { kind: "member", account };
  return null;
}

// Cruza los avisos de banco sin asignar contra miembros e invitados
// que están esperando pago. Solo se activa un aviso si su concepto
// trae la palabra "ejercicio" o "nutrición" (sin acentos vale): sin
// ella, el aviso se ignora aunque monto y correo/usuario coincidan.
// Devuelve cuántos pagos confirmó.
export async function matchBankNotifications(): Promise<number> {
  const pending = await db
    .select()
    .from(schema.bankNotifications)
    .where(eq(schema.bankNotifications.matchedKind, ""));
  const offerOn = await getNewUserOffer();
  let confirmed = 0;
  for (const notice of pending) {
    // Las listas se vuelven a leer por aviso: si un aviso anterior de
    // esta misma corrida activó a alguien, el siguiente ya lo ve activo
    // y no lo vuelve a activar con otro aviso.
    const guests = await db.select().from(schema.accessCodes);
    const accounts = await db.select().from(schema.accounts);
    const match = matchNoticeToPerson(notice, guests, accounts);
    if (!match) continue;
    if (match.kind === "guest") {
      const guest = match.guest;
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
    const member = match.account;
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
  return confirmed;
}
