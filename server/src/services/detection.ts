// Detección automática de pagos SIN reporte manual — el puerto de la
// detección que en Muse hacía el agente del dueño leyendo las
// notificaciones del banco. Fuera de Muse no hay agente: hay dos
// fuentes verificables y solo dos:
//  1. Stripe: cargos completados (webhook firmado o revisión por API).
//  2. Avisos de banco que llegan FIRMADOS al webhook
//     /webhooks/bank-notification y quedan en bank_notifications;
//     aquí se cruzan por monto (el precio que le toca a ESA persona,
//     con tolerancia de tipo de cambio) y por atribución: el concepto
//     solo tiene que traer la palabra "ejercicio" o "nutrición" (lo
//     que la app pide poner al pagar); si además trae el correo del
//     invitado o el usuario del miembro, se le atribuye directo. Si
//     el concepto trae solo la palabra, se atribuye solo cuando UNA
//     sola persona esperando pago tiene un monto que cuadra: con cero
//     o con más de una, no se adivina y queda sin asignar. A esta
//     misma cuenta llegan otros SPEI (café, personales) y la palabra
//     es lo que distingue un pago de la app. Un abono sin la palabra
//     NO se asigna a nadie: podría ser de otra persona.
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
  OWNER_USERNAME,
  TRAINER_REGISTRATION_PRICE_MXN,
  activateGuestAccess,
  activateMembership,
  confirmTrainerRegistration,
  countPaidMonthsForGuest,
  countPaidMonthsForMember,
  ensureMembership,
  ensureTrainerTables,
  getNewUserOffer,
  isTrainerRegistrationPaid,
  issueIngresoCode,
  loadAccessByEmail,
  loadMembership,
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
// a la misma cuenta (café, personales): el cliente escribe solo
// "ejercicio" o "nutrición" en el concepto de la transferencia. Sin
// importar mayúsculas ni acentos: "nutricion" también vale. Un aviso
// sin esa palabra en el concepto NO se activa aunque el monto cuadre.
export function conceptHasAppWord(concept: string): boolean {
  const normalized = concept
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  return normalized.includes("ejercicio") || normalized.includes("nutricion");
}

// Registro/renovación de entrenador (orden 2026-12-13): el concepto
// trae solo la palabra «entrenador» y el monto cuadra con $119. Es
// un pago distinto a la membresía: nunca activa membresía ni al
// revés.
export function conceptHasTrainerWord(concept: string): boolean {
  const normalized = concept
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  return normalized.includes("entrenador");
}

export function trainerRegistrationAmountMatches(amountMxn: number): boolean {
  return amountInRange(amountMxn, TRAINER_REGISTRATION_PRICE_MXN);
}

type TrainerLike = {
  id: number;
  email: string;
  status: string;
  freeForever: number;
  registrationPaymentStatus: string;
  registrationPaidUntil: Date | null;
};

// A qué entrenador le corresponde un aviso con concepto
// «entrenador», sin tocar la base: monto $119, palabra en el
// concepto, y correo o usuario en concepto/remitente/referencia; si
// el concepto trae solo la palabra, solo se atribuye cuando UN solo
// entrenador está esperando pagar su registro o renovación (sin
// pago vigente). Con cero o más de uno no se adivina.
export function matchNoticeToTrainer<T extends TrainerLike>(
  notice: NoticeLike,
  trainers: { trainer: T; username: string }[],
  now = new Date(),
): T | null {
  if (!trainerRegistrationAmountMatches(notice.amountMxn)) return null;
  if (!conceptHasTrainerWord(notice.concept)) return null;
  const waiting = trainers.filter(
    ({ trainer }) =>
      trainer.status !== "rechazado" &&
      !isTrainerRegistrationPaid(trainer, now),
  );
  const haystack =
    `${notice.concept} ${notice.senderName} ${notice.bankReference}`.toLowerCase();
  const direct = waiting.find(
    ({ trainer, username }) =>
      haystack.includes(trainer.email.toLowerCase()) ||
      (username !== "" && haystack.includes(username.toLowerCase())),
  );
  if (direct) return direct.trainer;
  if (waiting.length === 1) return waiting[0]!.trainer;
  return null;
}

// Activa a la persona detrás de una fila de stripe_payments pagada
// (la llaman el webhook de Stripe y la revisión de 1 minuto).
export async function activateStripePayment(
  row: typeof schema.stripePayments.$inferSelect,
  detail: string,
): Promise<void> {
  // Registro/renovación de entrenador con tarjeta: activa su panel
  // y su código ENT-, no una membresía.
  if (row.kind === "entrenador" && row.accountId != null) {
    await ensureTrainerTables();
    const rows = await db
      .select()
      .from(schema.trainers)
      .where(eq(schema.trainers.accountId, row.accountId))
      .limit(1);
    if (rows[0]) {
      await confirmTrainerRegistration(rows[0].id, "tarjeta", 119);
    }
    return;
  }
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

// Respaldo cuando el concepto trae SOLO la palabra, sin correo ni
// usuario: decide a quién le corresponde el aviso por descarte, sin
// tocar la base. Los candidatos ya vienen filtrados (personas que
// pagan por su cuenta y están esperando pago) con sus meses pagados.
// Solo se atribuye si EXACTAMENTE UNA persona tiene un monto que
// cuadra con el aviso; con cero o con más de una no se adivina y se
// devuelve null para que el aviso quede sin asignar y el creador lo
// resuelva a mano. El monto ($99/$119 según mes y oferta) y la palabra
// en el concepto siguen siendo obligatorios, igual que en el flujo
// normal.
export function matchNoticeByWordOnly<G extends GuestLike, A extends AccountLike>(
  notice: NoticeLike,
  guests: { guest: G; paidMonths: number }[],
  members: { account: A; paidMonths: number }[],
  offerOn: boolean,
): { kind: "guest"; guest: G } | { kind: "member"; account: A } | null {
  if (!amountMatchesAny(notice.amountMxn)) return null;
  if (!conceptHasAppWord(notice.concept)) return null;
  const g = guests.filter(({ paidMonths }) =>
    amountMatchesForUser(notice.amountMxn, paidMonths, offerOn),
  );
  const m = members.filter(({ paidMonths }) =>
    amountMatchesForUser(notice.amountMxn, paidMonths, offerOn),
  );
  if (g.length + m.length !== 1) return null;
  const onlyGuest = g[0];
  if (onlyGuest) return { kind: "guest", guest: onlyGuest.guest };
  const onlyMember = m[0];
  if (onlyMember) return { kind: "member", account: onlyMember.account };
  return null;
}

// Busca a quién atribuir un aviso con solo la palabra en el concepto:
// invitados y miembros que pagan por su cuenta y están esperando pago.
// Quedan fuera los que nunca pagan por su cuenta: gratis de por vida,
// el creador, socios de gym y pacientes de nutriólogo (su acceso lo
// paga otro). Sin estos filtros, esas cuentas serían candidatas siempre
// y el respaldo nunca podría atribuir a nadie.
async function findWordOnlyMatch(
  notice: NoticeLike,
  guests: (typeof schema.accessCodes.$inferSelect)[],
  accounts: (typeof schema.accounts.$inferSelect)[],
  offerOn: boolean,
): Promise<
  | { kind: "guest"; guest: typeof schema.accessCodes.$inferSelect }
  | { kind: "member"; account: typeof schema.accounts.$inferSelect }
  | null
> {
  if (!amountMatchesAny(notice.amountMxn)) return null;
  if (!conceptHasAppWord(notice.concept)) return null;
  const now = new Date();
  const guestCandidates: {
    guest: typeof schema.accessCodes.$inferSelect;
    paidMonths: number;
  }[] = [];
  for (const g of guests) {
    if (g.accountId != null) continue;
    if (g.freeForever === 1) continue;
    if (g.gymId != null || g.nutritionistId != null) continue;
    if (
      g.paymentStatus === "confirmado" &&
      g.activeUntil &&
      g.activeUntil.getTime() > now.getTime()
    ) {
      continue;
    }
    guestCandidates.push({
      guest: g,
      paidMonths: await countPaidMonthsForGuest(g.email),
    });
  }
  const memberCandidates: {
    account: typeof schema.accounts.$inferSelect;
    paidMonths: number;
  }[] = [];
  for (const a of accounts) {
    if (a.username === OWNER_USERNAME) continue;
    const m = await loadMembership(a.id);
    if (m) {
      if (m.freeForever === 1) continue;
      if (m.gymId != null) continue;
      if (
        m.paymentStatus === "confirmado" &&
        m.activeUntil &&
        m.activeUntil.getTime() > now.getTime()
      ) {
        continue;
      }
    }
    memberCandidates.push({
      account: a,
      paidMonths: await countPaidMonthsForMember(a.id, a.username),
    });
  }
  return matchNoticeByWordOnly(notice, guestCandidates, memberCandidates, offerOn);
}

// Cruza los avisos de banco sin asignar contra miembros e invitados
// que están esperando pago. Solo se activa un aviso si su concepto
// trae la palabra "ejercicio" o "nutrición" (sin acentos vale): sin
// ella, el aviso se ignora aunque el monto cuadre. Si el concepto
// trae además el correo o el usuario, se atribuye directo; si trae
// solo la palabra, solo se atribuye cuando UNA sola persona esperando
// pago tiene un monto que cuadra. Devuelve cuántos pagos confirmó.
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
    // Registro/renovación de entrenador: concepto «entrenador»,
    // $119. Nunca activa membresía; activa panel y código ENT-.
    if (conceptHasTrainerWord(notice.concept)) {
      await ensureTrainerTables();
      const trainerRows = await db.select().from(schema.trainers);
      const trainer = matchNoticeToTrainer(
        notice,
        trainerRows.map((t) => ({
          trainer: t,
          username:
            accounts.find((a) => a.id === t.accountId)?.username ?? "",
        })),
      );
      if (trainer) {
        await confirmTrainerRegistration(
          trainer.id,
          "transferencia",
          Math.round(notice.amountMxn),
        );
        await db
          .update(schema.bankNotifications)
          .set({ matchedKind: "trainer", matchedKey: trainer.email })
          .where(eq(schema.bankNotifications.id, notice.id));
        confirmed++;
      }
      continue;
    }
    let match = matchNoticeToPerson(notice, guests, accounts);
    // Respaldo: concepto con solo la palabra, sin correo ni usuario.
    if (!match) {
      match = await findWordOnlyMatch(notice, guests, accounts, offerOn);
    }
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
