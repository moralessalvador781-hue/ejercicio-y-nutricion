// Núcleo compartido del standalone: constantes, cuentas, membresía y
// acceso de invitado. Es el puerto directo de las funciones del
// actions.ts de Muse (mismas reglas, mismos textos), cambiando
// ctx.db por Drizzle/Postgres y los envíos del agente por Resend.
import { createHash, randomBytes } from "node:crypto";
import { and, eq, ne, or, sql } from "drizzle-orm";
import {
  isTrainerApproved,
  isTrainerLinkPaid,
  isTrainerRegistrationPaid,
  newTrainerCode,
  TRAINER_CLIENT_PRICE_MXN,
  TRAINER_REGISTRATION_CARD_TOTAL_MXN,
  TRAINER_REGISTRATION_CONCEPT,
  TRAINER_REGISTRATION_PRICE_MXN,
} from "./services/trainer.js";

export {
  isTrainerApproved,
  isTrainerLinkPaid,
  isTrainerRegistrationPaid,
  newTrainerCode,
  TRAINER_CLIENT_PRICE_MXN,
  TRAINER_REGISTRATION_CARD_TOTAL_MXN,
  TRAINER_REGISTRATION_CONCEPT,
  TRAINER_REGISTRATION_PRICE_MXN,
};
import { db, schema } from "./db.js";
import {
  sendAccessCodeEmail,
  sendIngresoCodeEmail,
  sendPaymentCodeEmail,
} from "./services/email.js";
import {
  findActiveSubscriptionForGuest,
  findActiveSubscriptionForMember,
} from "./services/stripe.js";

export const MEMBERSHIP_PRICE_MXN = 119;
// Precio de nuevo usuario: $99 los 2 primeros meses de membresía;
// desde el tercer mes paga el precio regular ($119). La oferta la
// prende o apaga el creador con el interruptor de su panel (tabla
// settings, clave "new_user_offer"): apagada, todos pagan $119 desde
// el primer mes.
export const NEW_USER_PRICE_MXN = 99;
export const NEW_USER_MONTHS = 2;
// El único creador es el usuario "salvador" (corrección 2026-11-26):
// NO es la primera cuenta que se registre.
export const OWNER_USERNAME = "salvador";
export const MEMBERSHIP_DAYS = 30;
// Regalo por compra de medio kilo de Café Quetzal (500 g, $290):
// días gratis de la app que el creador regala desde su panel. No es
// un pago (paymentStatus "regalo_cafe", nunca "confirmado") y es
// distinto de la prueba de 24 h, que es una sola vez. La app muestra
// el mismo número (CAFE_GIFT_DAYS en client/src/cafeQuetzal.ts).
export const GIFT_COFFEE_DAYS = 50;
export const GIFT_COFFEE_STATUS = "regalo_cafe";
// Datos de cobro que la app muestra para pagar por depósito o
// transferencia. SOLO como secretos del host (ver .env.example):
// NUNCA van con valores reales en ningún archivo del paquete. Sin
// estas variables, la app muestra los campos vacíos.
export const PAYMENT_CARD_NUMBER = process.env.PAYMENT_CARD_NUMBER ?? "";
export const PAYMENT_CLABE = process.env.PAYMENT_CLABE ?? "";
export const TRIAL_MS = 24 * 60 * 60 * 1000;
export const ACCESS_CODE_MS = 30 * 60_000;
export const SESSION_MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000;

export type AccountRow = typeof schema.accounts.$inferSelect;
export type MembershipRow = typeof schema.memberships.$inferSelect;
export type AccessRow = typeof schema.accessCodes.$inferSelect;
export type GymRow = typeof schema.gyms.$inferSelect;
export type GymMemberRow = typeof schema.gymMembers.$inferSelect;
export type NutritionistRow = typeof schema.nutritionists.$inferSelect;
export type DoctorDietRow = typeof schema.doctorDiets.$inferSelect;
export type TrainerRow = typeof schema.trainers.$inferSelect;
export type TrainerClientLinkRow =
  typeof schema.trainerClients.$inferSelect;

export const GYM_PRICE_MXN = 1990;

/* ----------------- Oferta para nuevos usuarios y meses ----------------- */
// Un "mes pagado" es un pago confirmado: cargo de Stripe pagado, aviso
// de banco asignado a la persona, o confirmación manual del creador.
// Cada pago compra 30 días, así que el conteo de pagos es el conteo de
// meses: con 0 o 1 pagos va en sus primeros 2 meses ($99 con la oferta
// prendida); con 2 o más pagos ya va desde el tercer mes ($119).
// Sin la tabla settings (migración 0010 sin aplicar), la oferta se toma
// como prendida para no romper la página.

export async function getNewUserOffer(): Promise<boolean> {
  try {
    const rows = await db
      .select()
      .from(schema.settings)
      .where(eq(schema.settings.key, "new_user_offer"))
      .limit(1);
    return rows[0]?.value !== "0";
  } catch {
    return true;
  }
}

export async function setNewUserOffer(on: boolean): Promise<void> {
  const value = on ? "1" : "0";
  await db
    .insert(schema.settings)
    .values({ key: "new_user_offer", value })
    .onConflictDoUpdate({
      target: schema.settings.key,
      set: { value },
    });
}

// Precio que le toca pagar a alguien con este conteo de meses pagados.
export function expectedPriceMxnForPaidMonths(
  paidMonths: number,
  offerOn: boolean,
): number {
  return offerOn && paidMonths < NEW_USER_MONTHS
    ? NEW_USER_PRICE_MXN
    : MEMBERSHIP_PRICE_MXN;
}

// En qué mes de membresía va: con 0 pagos está en el mes 1; con 1 pago
// sigue en su mes 1 (el primer mes pagado está corriendo); con 2 pagos
// va en el mes 2, y así.
export function membershipMonthForPaidMonths(paidMonths: number): number {
  return Math.max(1, paidMonths);
}

export async function countPaidMonthsForMember(
  accountId: number,
  username: string,
): Promise<number> {
  const stripe = await db
    .select({ id: schema.stripePayments.id })
    .from(schema.stripePayments)
    .where(
      and(
        eq(schema.stripePayments.status, "pagado"),
        eq(schema.stripePayments.accountId, accountId),
        // El registro de entrenador no es un mes de membresía.
        ne(schema.stripePayments.kind, "entrenador"),
      ),
    );
  const bank = await db
    .select({ id: schema.bankNotifications.id })
    .from(schema.bankNotifications)
    .where(
      and(
        eq(schema.bankNotifications.matchedKind, "member"),
        eq(schema.bankNotifications.matchedKey, username),
      ),
    );
  const manual = await db
    .select({ id: schema.paymentConfirmations.id })
    .from(schema.paymentConfirmations)
    .where(
      and(
        eq(schema.paymentConfirmations.kind, "member"),
        eq(schema.paymentConfirmations.memberUsername, username),
      ),
    );
  return stripe.length + bank.length + manual.length;
}

export async function countPaidMonthsForGuest(
  email: string,
): Promise<number> {
  const stripe = await db
    .select({ id: schema.stripePayments.id })
    .from(schema.stripePayments)
    .where(
      and(
        eq(schema.stripePayments.status, "pagado"),
        eq(schema.stripePayments.guestEmail, email),
      ),
    );
  const bank = await db
    .select({ id: schema.bankNotifications.id })
    .from(schema.bankNotifications)
    .where(
      and(
        eq(schema.bankNotifications.matchedKind, "guest"),
        eq(schema.bankNotifications.matchedKey, email),
      ),
    );
  const manual = await db
    .select({ id: schema.paymentConfirmations.id })
    .from(schema.paymentConfirmations)
    .where(
      and(
        eq(schema.paymentConfirmations.kind, "guest"),
        eq(schema.paymentConfirmations.guestEmail, email),
      ),
    );
  return stripe.length + bank.length + manual.length;
}

// Precio que le toca pagar ahora a un miembro (por su cuenta, no de gym).
export async function expectedPriceForMember(
  accountId: number,
): Promise<{ paidMonths: number; month: number; expectedPriceMxn: number; offerOn: boolean }> {
  const offerOn = await getNewUserOffer();
  const accounts = await db
    .select({ username: schema.accounts.username })
    .from(schema.accounts)
    .where(eq(schema.accounts.id, accountId))
    .limit(1);
  const paidMonths = await countPaidMonthsForMember(
    accountId,
    accounts[0]?.username ?? "",
  );
  return {
    paidMonths,
    month: membershipMonthForPaidMonths(paidMonths),
    expectedPriceMxn: expectedPriceMxnForPaidMonths(paidMonths, offerOn),
    offerOn,
  };
}

// Precio que le toca pagar ahora a un invitado (por correo).
export async function expectedPriceForGuest(
  email: string,
): Promise<{ paidMonths: number; month: number; expectedPriceMxn: number; offerOn: boolean }> {
  const offerOn = await getNewUserOffer();
  const paidMonths = await countPaidMonthsForGuest(email);
  return {
    paidMonths,
    month: membershipMonthForPaidMonths(paidMonths),
    expectedPriceMxn: expectedPriceMxnForPaidMonths(paidMonths, offerOn),
    offerOn,
  };
}

/* ------------------------------- Gimnasios ------------------------------- */
// Código del gym: GYM- + 6 caracteres sin ambigüedad (sin 0/O/1/I).

const GYM_CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

export function newGymCode(): string {
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += GYM_CODE_ALPHABET[Math.floor(Math.random() * GYM_CODE_ALPHABET.length)];
  }
  return `GYM-${code}`;
}

export async function loadGymById(gymId: number): Promise<GymRow | null> {
  const rows = await db
    .select()
    .from(schema.gyms)
    .where(eq(schema.gyms.id, gymId))
    .limit(1);
  return rows[0] ?? null;
}

export async function loadGymByCode(code: string): Promise<GymRow | null> {
  const rows = await db
    .select()
    .from(schema.gyms)
    .where(eq(schema.gyms.code, code.trim().toUpperCase()))
    .limit(1);
  return rows[0] ?? null;
}

// Un gym está activo cuando el creador lo tiene en "activo" y su pago
// cubre hoy. Al pausar, o al vencerse el pago, sus socios pierden el
// acceso hasta que el creador lo reactive o confirme el pago.
export function isGymActive(gym: GymRow | null): boolean {
  return (
    gym != null &&
    gym.status === "activo" &&
    gym.activeUntil != null &&
    gym.activeUntil.getTime() > Date.now()
  );
}

// El gym del que una cuenta es dueña (migración 0012): el dueño entra
// a su propio panel para agregar a sus clientes y marcar cada mes
// quién pagó. Una cuenta es dueña de un solo gym.
export async function loadGymByOwnerAccountId(
  accountId: number,
): Promise<GymRow | null> {
  const rows = await db
    .select()
    .from(schema.gyms)
    .where(eq(schema.gyms.ownerAccountId, accountId))
    .limit(1);
  return rows[0] ?? null;
}

// Cliente agregado a mano por el dueño de su gym (migración 0012).
export async function loadGymMember(
  gymId: number,
  accountId: number,
): Promise<GymMemberRow | null> {
  const rows = await db
    .select()
    .from(schema.gymMembers)
    .where(
      and(
        eq(schema.gymMembers.gymId, gymId),
        eq(schema.gymMembers.accountId, accountId),
      ),
    )
    .limit(1);
  return rows[0] ?? null;
}

export async function loadGymMemberByAccountId(
  accountId: number,
): Promise<GymMemberRow | null> {
  const rows = await db
    .select()
    .from(schema.gymMembers)
    .where(eq(schema.gymMembers.accountId, accountId))
    .limit(1);
  return rows[0] ?? null;
}

// Acceso por el gym de un cliente agregado a mano: vale hasta donde
// cubran a la vez el pago del gym a Salvador y el pago marcado del
// cliente en su gym (30 días desde que el dueño lo marcó). Devuelve
// el tiempo en ms o 0 si no tiene acceso por el gym. El cliente que
// además pagó su membresía por su cuenta sigue entrando por su propio
// pago (eso lo combina quien llama con Math.max).
export function gymMemberAccessUntilMs(
  gym: GymRow | null,
  member: GymMemberRow | null,
): number {
  if (gym == null || member == null) return 0;
  if (!isGymActive(gym)) return 0;
  if (member.paid !== 1) return 0;
  if (member.paidUntil == null || member.paidUntil.getTime() <= Date.now())
    return 0;
  return Math.min(
    (gym.activeUntil as Date).getTime(),
    member.paidUntil.getTime(),
  );
}

// Usuario del cliente que agrega el gym: nombre.apellido en
// minúsculas, sin acentos, solo letras, números, punto y guion. El
// servidor agrega un número si ya existe (maria.garcia2).
export function memberUsernameBase(firstName: string, lastName: string): string {
  const clean = (s: string) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, ".")
      .replace(/\.+/g, ".")
      .replace(/^\.|\.$/g, "");
  const base = `${clean(firstName)}.${clean(lastName)}`.replace(/^\.|\.$/g, "");
  return base.slice(0, 27);
}

// Contraseña del cliente que agrega el gym: es el código con el que
// entra a la app (8 caracteres sin ambigüedad, sin 0/O/1/I).
const MEMBER_PASSWORD_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

export function newMemberPassword(): string {
  const bytes = randomBytes(8);
  let out = "";
  for (const b of bytes) {
    out += MEMBER_PASSWORD_ALPHABET[b % MEMBER_PASSWORD_ALPHABET.length];
  }
  return out;
}

/* ----------------------------- Nutriólogos ----------------------------- */
// Código del nutriólogo: NUT- + 6 caracteres sin ambigüedad (sin
// 0/O/1/I). El paciente lo pone en la app y acepta compartir su
// avance: solo así el nutriólogo ve a ese paciente.

const NUTRITIONIST_CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

export function newNutritionistCode(): string {
  let code = "";
  for (let i = 0; i < 6; i++) {
    code +=
      NUTRITIONIST_CODE_ALPHABET[
        Math.floor(Math.random() * NUTRITIONIST_CODE_ALPHABET.length)
      ];
  }
  return `NUT-${code}`;
}

export async function loadNutritionistById(
  id: number,
): Promise<NutritionistRow | null> {
  const rows = await db
    .select()
    .from(schema.nutritionists)
    .where(eq(schema.nutritionists.id, id))
    .limit(1);
  return rows[0] ?? null;
}

export async function loadNutritionistByCode(
  code: string,
): Promise<NutritionistRow | null> {
  const rows = await db
    .select()
    .from(schema.nutritionists)
    .where(eq(schema.nutritionists.code, code.trim().toUpperCase()))
    .limit(1);
  return rows[0] ?? null;
}

export async function loadNutritionistByAccountId(
  accountId: number,
): Promise<NutritionistRow | null> {
  const rows = await db
    .select()
    .from(schema.nutritionists)
    .where(eq(schema.nutritionists.accountId, accountId))
    .limit(1);
  return rows[0] ?? null;
}

// Un nutriólogo puede usar su panel y su código solo cuando el
// creador lo aprobó Y su cédula está verificada (automática contra
// la SEP o a mano por el creador). Sin eso, el panel no se abre.
export function isNutritionistApproved(
  n: NutritionistRow | null,
): boolean {
  return (
    n != null &&
    n.status === "aprobado" &&
    (n.cedulaStatus === "verificada" || n.cedulaStatus === "manual")
  );
}

/* ------------------- Cobro por paciente del nutriólogo ------------------- */
// El nutriólogo paga $119 al mes por cada paciente vinculado: cobra
// la app dentro de su consulta (el paciente le paga a él) y él le paga
// a Salvador $119 por paciente; puede cobrarle al paciente lo que
// quiera en su consulta por encima de esos $119. El creador confirma
// el pago por paciente y cubre 30 días. Sin pago confirmado (y sin
// gratis marcado a mano por el creador), el paciente pierde la dieta
// del doctor y el vínculo, y solo sigue si paga su propia membresía.
export const NUTRITIONIST_PATIENT_PRICE_MXN = MEMBERSHIP_PRICE_MXN;

export type PatientNutritionistLinkRow =
  typeof schema.patientNutritionistLinks.$inferSelect;
export type NutritionistPatientPaymentRow =
  typeof schema.nutritionistPatientPayments.$inferSelect;
export type PatientQrCredentialRow =
  typeof schema.patientQrCredentials.$inferSelect;

// Código de entrada por QR del paciente: 10 caracteres sin
// ambigüedad (sin 0/O/1/I). Es revocable: se regenera y el QR viejo
// deja de entrar.
const PATIENT_QR_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

export function newPatientQrCode(): string {
  const bytes = randomBytes(10);
  let out = "";
  for (const b of bytes) {
    out += PATIENT_QR_ALPHABET[b % PATIENT_QR_ALPHABET.length];
  }
  return out;
}

// Un vínculo paciente–nutriólogo está pagado cuando el nutriólogo
// está aprobado y (el creador lo marcó gratis o tiene un pago
// confirmado vigente). El barrido solo actualiza la etiqueta a
// "vencido"; el vencimiento real lo decide la fecha, aquí mismo.
export function isNutritionistLinkPaid(
  link: PatientNutritionistLinkRow,
  nut: NutritionistRow | null,
): boolean {
  if (!isNutritionistApproved(nut)) return false;
  if (nut?.freeForever === 1) return true;
  return (
    link.paymentStatus === "confirmado" &&
    link.paidUntil != null &&
    link.paidUntil.getTime() > Date.now()
  );
}

// Vínculos activos de un paciente con sus nutriólogos (para el acceso
// y para saber si la dieta del doctor está vigente).
export async function loadNutritionistLinksForPatient(
  accountId: number,
): Promise<{ link: PatientNutritionistLinkRow; nut: NutritionistRow | null }[]> {
  const links = await db
    .select()
    .from(schema.patientNutritionistLinks)
    .where(
      and(
        eq(schema.patientNutritionistLinks.patientAccountId, accountId),
        eq(schema.patientNutritionistLinks.status, "activo"),
      ),
    );
  const out: { link: PatientNutritionistLinkRow; nut: NutritionistRow | null }[] = [];
  for (const link of links) {
    out.push({ link, nut: await loadNutritionistById(link.nutritionistId) });
  }
  return out;
}

// Acceso a la app por nutriólogo: hasta dónde cubre el pago
// confirmado de algún nutriólogo por este paciente (o gratis, si
// algún nutriólogo lo tiene marcado gratis por el creador).
export async function nutritionistAccessFor(
  accountId: number,
): Promise<{
  untilMs: number;
  free: boolean;
  nutritionistName: string | null;
}> {
  const pairs = await loadNutritionistLinksForPatient(accountId);
  let untilMs = 0;
  let free = false;
  let nutritionistName: string | null = null;
  for (const { link, nut } of pairs) {
    if (!nut) continue;
    if (nut.freeForever === 1 && isNutritionistApproved(nut)) {
      free = true;
      nutritionistName = nut.name;
      continue;
    }
    if (isNutritionistLinkPaid(link, nut) && link.paidUntil != null) {
      const ms = link.paidUntil.getTime();
      if (ms > untilMs) {
        untilMs = ms;
        nutritionistName = nut.name;
      }
    }
  }
  return { untilMs, free, nutritionistName };
}

/* ----------------------------- Entrenadores ----------------------------- */
// Como Harbiz (0025): el entrenador arma rutinas en un solo lugar y
// el cliente ve su rutina de hoy, siempre la última. Espejo del
// modelo de nutriólogos: código ENT-XXXXXX, aprobación del creador
// y $119/mes por cliente que el entrenador le paga a Salvador.

let trainerTablesReady: Promise<void> | null = null;
export function ensureTrainerTables(): Promise<void> {
  if (!trainerTablesReady) {
    trainerTablesReady = (async () => {
      await db.execute(sql`
        ALTER TABLE access_codes ADD COLUMN IF NOT EXISTS trainer_id integer`);
      await db.execute(sql`
        CREATE TABLE IF NOT EXISTS trainers (
          id serial PRIMARY KEY,
          account_id integer NOT NULL UNIQUE,
          name text NOT NULL,
          email text NOT NULL,
          specialty text NOT NULL DEFAULT '',
          experience_years integer NOT NULL DEFAULT 0,
          city text NOT NULL DEFAULT '',
          status text NOT NULL DEFAULT 'pendiente',
          code text UNIQUE,
          free_forever integer NOT NULL DEFAULT 0,
          created_at timestamptz NOT NULL DEFAULT now(),
          updated_at timestamptz NOT NULL DEFAULT now()
        )`);
      // Registro pagando (0026): $119 su primer mes para activarse.
      await db.execute(sql`
        ALTER TABLE trainers ADD COLUMN IF NOT EXISTS registration_payment_status text NOT NULL DEFAULT 'pendiente'`);
      await db.execute(sql`
        ALTER TABLE trainers ADD COLUMN IF NOT EXISTS registration_paid_at timestamptz`);
      await db.execute(sql`
        ALTER TABLE trainers ADD COLUMN IF NOT EXISTS registration_paid_until timestamptz`);
      await db.execute(sql`
        ALTER TABLE trainers ADD COLUMN IF NOT EXISTS registration_payment_method text NOT NULL DEFAULT ''`);
      await db.execute(sql`
        ALTER TABLE trainers ADD COLUMN IF NOT EXISTS registration_amount_mxn integer`);
      // Los aprobados antes de esta regla no pagan hacia atrás:
      // quedan confirmados por 30 días y luego renuevan pagando.
      await db.execute(sql`
        UPDATE trainers
        SET registration_payment_status = 'confirmado',
            registration_payment_method = 'anterior',
            registration_paid_until = now() + interval '30 days'
        WHERE status IN ('aprobado', 'pausado')
          AND registration_payment_status <> 'confirmado'`);
      await db.execute(sql`
        CREATE TABLE IF NOT EXISTS trainer_clients (
          id serial PRIMARY KEY,
          client_account_id integer NOT NULL,
          trainer_id integer NOT NULL,
          status text NOT NULL DEFAULT 'activo',
          payment_status text NOT NULL DEFAULT 'pendiente',
          paid_until timestamptz,
          notes text NOT NULL DEFAULT '',
          created_at timestamptz NOT NULL DEFAULT now(),
          updated_at timestamptz NOT NULL DEFAULT now()
        )`);
      await db.execute(sql`
        CREATE UNIQUE INDEX IF NOT EXISTS trainer_clients_client_trainer
          ON trainer_clients (client_account_id, trainer_id)`);
      await db.execute(sql`
        CREATE TABLE IF NOT EXISTS trainer_routines (
          id serial PRIMARY KEY,
          trainer_id integer NOT NULL,
          name text NOT NULL,
          focus text NOT NULL DEFAULT '',
          weekday integer,
          day_label text NOT NULL DEFAULT '',
          warmup text NOT NULL DEFAULT '',
          notes text NOT NULL DEFAULT '',
          exercises jsonb NOT NULL DEFAULT '[]'::jsonb,
          active integer NOT NULL DEFAULT 1,
          created_at timestamptz NOT NULL DEFAULT now(),
          updated_at timestamptz NOT NULL DEFAULT now()
        )`);
      await db.execute(sql`
        CREATE TABLE IF NOT EXISTS trainer_assignments (
          id serial PRIMARY KEY,
          routine_id integer NOT NULL,
          trainer_id integer NOT NULL,
          client_account_id integer NOT NULL,
          weekday integer,
          active integer NOT NULL DEFAULT 1,
          created_at timestamptz NOT NULL DEFAULT now(),
          updated_at timestamptz NOT NULL DEFAULT now()
        )`);
      await db.execute(sql`
        CREATE UNIQUE INDEX IF NOT EXISTS trainer_assignments_routine_client
          ON trainer_assignments (routine_id, client_account_id)`);
      await db.execute(sql`
        CREATE INDEX IF NOT EXISTS idx_trainer_assignments_client
          ON trainer_assignments (client_account_id)`);
      await db.execute(sql`
        CREATE TABLE IF NOT EXISTS trainer_messages (
          id serial PRIMARY KEY,
          trainer_id integer NOT NULL,
          client_account_id integer NOT NULL,
          sender_account_id integer NOT NULL,
          sender_role text NOT NULL,
          text text NOT NULL,
          read_at timestamptz,
          created_at timestamptz NOT NULL DEFAULT now()
        )`);
      await db.execute(sql`
        CREATE INDEX IF NOT EXISTS idx_trainer_messages_thread
          ON trainer_messages (trainer_id, client_account_id, created_at)`);
      await db.execute(sql`
        CREATE TABLE IF NOT EXISTS trainer_completions (
          id serial PRIMARY KEY,
          trainer_id integer NOT NULL,
          client_account_id integer NOT NULL,
          routine_id integer,
          date text NOT NULL,
          created_at timestamptz NOT NULL DEFAULT now()
        )`);
      await db.execute(sql`
        CREATE UNIQUE INDEX IF NOT EXISTS trainer_completions_unique
          ON trainer_completions (client_account_id, routine_id, date)`);
      await db.execute(sql`
        CREATE INDEX IF NOT EXISTS idx_trainer_completions_client
          ON trainer_completions (client_account_id, date)`);
      await db.execute(sql`
        CREATE TABLE IF NOT EXISTS trainer_client_payments (
          id serial PRIMARY KEY,
          link_id integer NOT NULL,
          trainer_id integer NOT NULL,
          client_account_id integer NOT NULL,
          amount_mxn integer NOT NULL DEFAULT 119,
          payment_method text NOT NULL DEFAULT '',
          confirmed_by integer,
          confirmed_at timestamptz NOT NULL DEFAULT now(),
          covers_until timestamptz NOT NULL,
          created_at timestamptz NOT NULL DEFAULT now()
        )`);
    })().catch((err) => {
      trainerTablesReady = null;
      throw err;
    });
  }
  return trainerTablesReady;
}

export async function loadTrainerById(
  id: number,
): Promise<TrainerRow | null> {
  await ensureTrainerTables();
  const rows = await db
    .select()
    .from(schema.trainers)
    .where(eq(schema.trainers.id, id))
    .limit(1);
  return rows[0] ?? null;
}

export async function loadTrainerByCode(
  code: string,
): Promise<TrainerRow | null> {
  await ensureTrainerTables();
  const rows = await db
    .select()
    .from(schema.trainers)
    .where(eq(schema.trainers.code, code.trim().toUpperCase()))
    .limit(1);
  return rows[0] ?? null;
}

export async function loadTrainerByAccountId(
  accountId: number,
): Promise<TrainerRow | null> {
  await ensureTrainerTables();
  const rows = await db
    .select()
    .from(schema.trainers)
    .where(eq(schema.trainers.accountId, accountId))
    .limit(1);
  return rows[0] ?? null;
}

// Código ENT- único (reintenta si choca con uno existente).
export async function newUniqueTrainerCode(): Promise<string> {
  for (let i = 0; i < 5; i++) {
    const code = newTrainerCode();
    if (!(await loadTrainerByCode(code))) return code;
  }
  throw new Error("No se pudo generar un código único: inténtalo de nuevo.");
}

// Pago de registro de entrenador confirmado (transferencia
// concepto «entrenador», tarjeta Stripe o confirmación del
// creador): su cuenta queda activa y recibe su código ENT- en la
// misma pantalla. La aprobación del creador se mantiene como
// control posterior: si lo rechaza, se le devuelve su dinero. Un
// registro rechazado NO se reactiva solo con un pago. Idempotente:
// si ya estaba confirmado, devuelve el entrenador tal cual.
export async function confirmTrainerRegistration(
  trainerId: number,
  method: string,
  amountMxn: number = TRAINER_REGISTRATION_PRICE_MXN,
): Promise<TrainerRow | null> {
  const trainer = await loadTrainerById(trainerId);
  if (!trainer) return null;
  if (trainer.status === "rechazado") return trainer;
  const code = trainer.code ?? (await newUniqueTrainerCode());
  // Cada pago cubre 30 días: si paga antes de vencer, suma desde su
  // vencimiento; si ya venció (cortado), reactiva desde hoy.
  const now = new Date();
  const base =
    trainer.registrationPaidUntil &&
    trainer.registrationPaidUntil.getTime() > now.getTime()
      ? trainer.registrationPaidUntil
      : now;
  const paidUntil = new Date(base.getTime() + 30 * 24 * 60 * 60 * 1000);
  await db
    .update(schema.trainers)
    .set({
      registrationPaymentStatus: "confirmado",
      registrationPaidAt: now,
      registrationPaidUntil: paidUntil,
      registrationPaymentMethod: method,
      registrationAmountMxn: amountMxn,
      // Pausado por el creador se queda pausado; los demás se activan.
      status: trainer.status === "pausado" ? "pausado" : "aprobado",
      code,
      updatedAt: new Date(),
    })
    .where(eq(schema.trainers.id, trainer.id));
  const after = await loadTrainerById(trainer.id);
  // Respaldo por correo con su código (la pantalla es la vía
  // principal; el correo solo es respaldo).
  if (after?.code && after.email) {
    try {
      const { sendEmail } = await import("./services/email.js");
      await sendEmail({
        to: after.email,
        subject: "Tu registro de entrenador quedó activo",
        html: `<div style="font-family:system-ui,sans-serif;max-width:520px;margin:0 auto;color:#16181d"><h1 style="font-size:22px">Tu registro de entrenador quedó activo</h1><p>Hola ${after.name}: tu pago de registro quedó confirmado y tu panel de entrenador ya está activo.</p><p style="font-size:32px;font-weight:700;letter-spacing:4px;text-align:center;margin:24px 0">${after.code}</p><p>Ese es tu código para clientes: dáselo a tu cliente y él lo pone en «Mi entrenador» dentro de la app.</p></div>`,
      });
    } catch {
      // El correo es solo respaldo: si falla, el código ya se ve en
      // la misma pantalla y en su panel.
    }
  }
  return after;
}

// Vínculos activos de un cliente con sus entrenadores.
export async function loadTrainerLinksForClient(
  accountId: number,
): Promise<{ link: TrainerClientLinkRow; trainer: TrainerRow | null }[]> {
  await ensureTrainerTables();
  const links = await db
    .select()
    .from(schema.trainerClients)
    .where(
      and(
        eq(schema.trainerClients.clientAccountId, accountId),
        eq(schema.trainerClients.status, "activo"),
      ),
    );
  const out: { link: TrainerClientLinkRow; trainer: TrainerRow | null }[] =
    [];
  for (const link of links) {
    out.push({ link, trainer: await loadTrainerById(link.trainerId) });
  }
  return out;
}

// Acceso a la app por entrenador: hasta dónde cubre el pago
// confirmado de algún entrenador por este cliente (o gratis, si el
// creador marcó gratis al entrenador). Igual que el nutriólogo.
export async function trainerAccessFor(
  accountId: number,
): Promise<{ untilMs: number; free: boolean; trainerName: string | null }> {
  const pairs = await loadTrainerLinksForClient(accountId);
  let untilMs = 0;
  let free = false;
  let trainerName: string | null = null;
  for (const { link, trainer } of pairs) {
    if (!trainer) continue;
    if (trainer.freeForever === 1 && isTrainerApproved(trainer)) {
      free = true;
      trainerName = trainer.name;
      continue;
    }
    if (isTrainerLinkPaid(link, trainer) && link.paidUntil != null) {
      const ms = link.paidUntil.getTime();
      if (ms > untilMs) {
        untilMs = ms;
        trainerName = trainer.name;
      }
    }
  }
  return { untilMs, free, trainerName };
}

/* ------------------------------- Hashing ------------------------------- */

export function sha256Hex(text: string): string {
  return createHash("sha256").update(text).digest("hex");
}
export function randomHex(bytes: number): string {
  return randomBytes(bytes).toString("hex");
}
export function hashPassword(salt: string, password: string): string {
  return sha256Hex(`ejercicio-y-nutricion:${salt}:${password}`);
}
export function newCode(): string {
  return String(Math.floor(100_000 + Math.random() * 900_000));
}

/* ------------------------------- Cuentas ------------------------------- */

export async function isOwnerAccount(accountId: number): Promise<boolean> {
  const rows = await db
    .select({ username: schema.accounts.username })
    .from(schema.accounts)
    .where(eq(schema.accounts.id, accountId))
    .limit(1);
  return rows[0]?.username === OWNER_USERNAME;
}

export async function creatorAccountExists(): Promise<boolean> {
  const rows = await db
    .select({ id: schema.accounts.id })
    .from(schema.accounts)
    .where(eq(schema.accounts.username, OWNER_USERNAME))
    .limit(1);
  return rows.length > 0;
}

export async function createSession(accountId: number): Promise<string> {
  const token = randomHex(32);
  const now = new Date();
  await db
    .insert(schema.sessions)
    .values({ accountId, token, lastSeenAt: now });
  return token;
}

// A Salvador, el fundador, no se le pide clave para entrar en su
// teléfono: su sesión no vence. Las demás sesiones vencen a los
// 90 días como siempre.
async function sessionExpired(session: { accountId: number; createdAt: Date }): Promise<boolean> {
  if (Date.now() - session.createdAt.getTime() <= SESSION_MAX_AGE_MS) return false;
  return !(await isOwnerAccount(session.accountId));
}

// Latido de presencia: actualiza la última actividad de ESA sesión.
// Devuelve false si la sesión no existe o ya venció (y la borra, como
// hace accountForToken con las vencidas).
export async function touchSession(token: string): Promise<boolean> {
  if (!token) return false;
  const srows = await db
    .select()
    .from(schema.sessions)
    .where(eq(schema.sessions.token, token))
    .limit(1);
  const session = srows[0];
  if (!session) return false;
  if (await sessionExpired(session)) {
    await db.delete(schema.sessions).where(eq(schema.sessions.id, session.id));
    return false;
  }
  await db
    .update(schema.sessions)
    .set({ lastSeenAt: new Date() })
    .where(eq(schema.sessions.id, session.id));
  return true;
}

export async function accountForToken(token: string): Promise<AccountRow | null> {
  if (!token) return null;
  const srows = await db
    .select()
    .from(schema.sessions)
    .where(eq(schema.sessions.token, token))
    .limit(1);
  const session = srows[0];
  if (!session) return null;
  if (await sessionExpired(session)) {
    await db.delete(schema.sessions).where(eq(schema.sessions.id, session.id));
    return null;
  }
  const arows = await db
    .select()
    .from(schema.accounts)
    .where(eq(schema.accounts.id, session.accountId))
    .limit(1);
  return arows[0] ?? null;
}

export async function requireAccount(token: string): Promise<AccountRow> {
  const account = await accountForToken(token);
  if (!account) {
    throw new Error(
      "Tu sesión ya no es válida: vuelve a entrar con tu nombre de usuario y tu contraseña.",
    );
  }
  return account;
}

/* ------------------------------ Membresía ------------------------------ */

export interface MembershipOut {
  priceMxn: number;
  // Oferta para nuevos usuarios, prendida o apagada (interruptor del creador).
  newUserOffer: boolean;
  // Lo que le toca pagar ahora a esta persona: $99 si va en sus
  // primeros 2 meses con la oferta prendida, $119 en lo demás.
  expectedPriceMxn: number;
  // En qué mes de membresía va (null si es gratis de por vida o socio de gym).
  membershipMonth: number | null;
  paymentCardNumber: string;
  paymentClabe: string;
  active: boolean;
  activeUntil: string | null;
  isOwner: boolean;
  freeForever: boolean;
  paymentStatus: "" | "en_revision" | "no_encontrado" | "confirmado";
  paymentMethod: string;
  paymentReference: string;
  payerName: string;
  paymentDetail: string;
  paymentReportedAt: string | null;
  paymentAmount: number | null;
  paymentEmail: string;
  paymentCodeSentAt: string | null;
  // Cobro automático con tarjeta (suscripción de Stripe): si está
  // activo, cada mes se cobra solo con la tarjeta guardada y el
  // cliente no la vuelve a escribir. cancelAtPeriodEnd: ya pidió
  // cancelar; el acceso sigue hasta activeUntil y no se vuelve a
  // cobrar. nextChargeAt: fecha del próximo cobro automático.
  subscriptionActive: boolean;
  subscriptionCancelAtPeriodEnd: boolean;
  subscriptionNextChargeAt: string | null;
  // Gimnasio del socio (null en usuarios individuales): su acceso
  // depende del pago del gym, no de un pago propio de $119.
  gymId: number | null;
  gymName: string | null;
  // Acceso por nutriólogo (null si no tiene vínculo pagado ni gratis):
  // el nutriólogo paga $119 al mes por este paciente y lo cobra dentro
  // de su consulta; mientras el pago esté confirmado, el paciente entra
  // sin pagar su membresía por su cuenta.
  nutritionistAccess: {
    active: boolean;
    paidUntil: string | null;
    free: boolean;
    nutritionistName: string | null;
  } | null;
  // Acceso por entrenador (null si no tiene vínculo pagado ni
  // gratis): el entrenador paga $119 al mes por este cliente y lo
  // cobra dentro de su servicio; mientras el pago esté confirmado,
  // el cliente entra sin pagar su membresía por su cuenta.
  trainerAccess: {
    active: boolean;
    paidUntil: string | null;
    free: boolean;
    trainerName: string | null;
  } | null;
}

export async function toMembershipOut(
  m: MembershipRow | null,
  isOwner = false,
  gym: GymRow | null = null,
): Promise<MembershipOut> {
  const freeForever = isOwner || (m?.freeForever ?? 0) === 1;
  const gymId = m?.gymId ?? null;
  const gymName = gym?.name ?? null;
  const offerOn = await getNewUserOffer();
  let expectedPriceMxn = MEMBERSHIP_PRICE_MXN;
  let membershipMonth: number | null = null;
  if (!freeForever && gymId == null) {
    if (m != null) {
      const pricing = await expectedPriceForMember(m.accountId);
      expectedPriceMxn = pricing.expectedPriceMxn;
      membershipMonth = pricing.month;
    } else {
      // Sin membresía todavía: va en el mes 1.
      membershipMonth = 1;
      expectedPriceMxn = offerOn
        ? NEW_USER_PRICE_MXN
        : MEMBERSHIP_PRICE_MXN;
    }
  }
  if (freeForever) {
    return {
      priceMxn: MEMBERSHIP_PRICE_MXN,
      newUserOffer: offerOn,
      expectedPriceMxn,
      membershipMonth,
      paymentCardNumber: PAYMENT_CARD_NUMBER,
      paymentClabe: PAYMENT_CLABE,
      active: true,
      activeUntil: null,
      isOwner,
      freeForever: true,
      paymentStatus: "",
      paymentMethod: "",
      paymentReference: "",
      payerName: "",
      paymentDetail: "",
      paymentReportedAt: null,
      paymentAmount: null,
      paymentEmail: "",
      paymentCodeSentAt: null,
      gymId,
      gymName,
      nutritionistAccess: null,
      trainerAccess: null,
      subscriptionActive: false,
      subscriptionCancelAtPeriodEnd: false,
      subscriptionNextChargeAt: null,
    };
  }
  const activeUntil = m?.activeUntil ?? null;
  const status = m?.paymentStatus;
  const sub = m != null ? await findActiveSubscriptionForMember(m.accountId) : null;
  return {
    priceMxn: MEMBERSHIP_PRICE_MXN,
    newUserOffer: offerOn,
    expectedPriceMxn,
    membershipMonth,
    paymentCardNumber: PAYMENT_CARD_NUMBER,
    paymentClabe: PAYMENT_CLABE,
    active: activeUntil != null && activeUntil.getTime() > Date.now(),
    activeUntil: activeUntil ? activeUntil.toISOString() : null,
    isOwner,
    freeForever: false,
    paymentStatus:
      status === "en_revision" || status === "no_encontrado" || status === "confirmado"
        ? status
        : "",
    paymentMethod: m?.paymentMethod ?? "",
    paymentReference: m?.paymentReference ?? "",
    payerName: m?.payerName ?? "",
    paymentDetail: m?.paymentDetail ?? "",
    paymentReportedAt: m?.paymentReportedAt ? m.paymentReportedAt.toISOString() : null,
    paymentAmount: m?.paymentAmount ?? null,
    paymentEmail: m?.codeEmail ?? "",
    paymentCodeSentAt: m?.codeSentAt ? m.codeSentAt.toISOString() : null,
    gymId,
    gymName,
    nutritionistAccess: null,
    trainerAccess: null,
    subscriptionActive: sub != null,
    subscriptionCancelAtPeriodEnd: (sub?.cancelAtPeriodEnd ?? 0) === 1,
    subscriptionNextChargeAt: sub?.currentPeriodEnd
      ? sub.currentPeriodEnd.toISOString()
      : null,
  };
}

export async function loadMembership(accountId: number): Promise<MembershipRow | null> {
  const rows = await db
    .select()
    .from(schema.memberships)
    .where(eq(schema.memberships.accountId, accountId))
    .limit(1);
  return rows[0] ?? null;
}

export async function ensureMembership(accountId: number): Promise<MembershipRow> {
  const existing = await loadMembership(accountId);
  if (existing) return existing;
  const inserted = await db
    .insert(schema.memberships)
    .values({ accountId, updatedAt: new Date() })
    .returning();
  const row = inserted[0];
  if (!row) throw new Error("No se pudo crear la membresía de la cuenta.");
  return row;
}

export async function membershipOutFor(accountId: number): Promise<MembershipOut> {
  const owner = await isOwnerAccount(accountId);
  const m = await loadMembership(accountId);
  // Socio de gimnasio: su acceso depende del pago del gym y, si el
  // dueño lo agregó a mano, de que el dueño haya marcado que pagó su
  // mes en el gym (ver gymMemberAccessUntilMs). Si además pagó su
  // membresía por su cuenta, entra por su propio pago, el que sea más
  // largo. El socio viejo del código compartido (sin fila en
  // gym_members) sigue con la regla anterior: acceso mientras el gym
  // esté activo.
  const gym = m?.gymId != null ? await loadGymById(m.gymId) : null;
  const ownUntil = m?.activeUntil?.getTime() ?? 0;
  let gymUntil = 0;
  if (gym) {
    const member = await loadGymMemberByAccountId(accountId);
    if (member) {
      gymUntil = gymMemberAccessUntilMs(gym, member);
    } else if (isGymActive(gym)) {
      gymUntil = gym.activeUntil?.getTime() ?? 0;
    }
  }
  // Paciente de nutriólogo: su nutriólogo paga $119 al mes por él y lo
  // cobra dentro de su consulta; mientras el pago esté confirmado (o el
  // creador marcó gratis al nutriólogo), el paciente entra sin pagar su
  // membresía por su cuenta. Si el pago vence y no tiene otro acceso,
  // pierde la entrada hasta pagar por su cuenta.
  const nutAcc = await nutritionistAccessFor(accountId);
  // Cliente de entrenador: igual que el paciente del nutriólogo, su
  // entrenador paga $119 al mes por él; sin pago confirmado (y sin
  // otro acceso) pierde la entrada y la rutina de su entrenador.
  const trainerAcc = await trainerAccessFor(accountId);
  const effective =
    Math.max(ownUntil, gymUntil, nutAcc.untilMs, trainerAcc.untilMs) > 0
      ? new Date(
          Math.max(ownUntil, gymUntil, nutAcc.untilMs, trainerAcc.untilMs),
        )
      : null;
  // Sin fila de membresía todavía (el paciente nunca entró por su
  // cuenta: su primera entrada puede ser por el QR de la dieta), el
  // pago del nutriólogo también tiene que abrirle la puerta: sin
  // fila, el effective se perdía y el QR decía "acceso no activo".
  const memberRow =
    m ??
    (effective
      ? ({ accountId, activeUntil: effective } as MembershipRow)
      : null);
  const out = await toMembershipOut(
    memberRow ? { ...memberRow, activeUntil: effective } : null,
    owner,
    gym,
  );
  out.nutritionistAccess = {
    active: nutAcc.free || nutAcc.untilMs > Date.now(),
    paidUntil:
      nutAcc.untilMs > 0 ? new Date(nutAcc.untilMs).toISOString() : null,
    free: nutAcc.free,
    nutritionistName: nutAcc.nutritionistName,
  };
  // Nutriólogo marcado gratis por el creador: acceso sin fecha de vencimiento.
  if (nutAcc.free) out.active = true;
  out.trainerAccess = {
    active: trainerAcc.free || trainerAcc.untilMs > Date.now(),
    paidUntil:
      trainerAcc.untilMs > 0
        ? new Date(trainerAcc.untilMs).toISOString()
        : null,
    free: trainerAcc.free,
    trainerName: trainerAcc.trainerName,
  };
  if (trainerAcc.free) out.active = true;
  return out;
}

// Activa o extiende la membresía (desde hoy o desde el vencimiento
// vigente). Por defecto 30 días y estado "confirmado"; el regalo por
// compra de café pasa días y estado propios (50 días, "regalo_cafe").
// Devuelve true si NO estaba activa antes.
export async function activateMembership(
  m: MembershipRow,
  detail: string,
  opts?: { days?: number; status?: string },
): Promise<boolean> {
  const now = new Date();
  const wasActive = m.activeUntil != null && m.activeUntil.getTime() > now.getTime();
  const base = wasActive ? (m.activeUntil as Date) : now;
  const days = opts?.days ?? MEMBERSHIP_DAYS;
  const until = new Date(base.getTime() + days * 24 * 60 * 60 * 1000);
  await db
    .update(schema.memberships)
    .set({
      paymentStatus: opts?.status ?? "confirmado",
      paymentDetail: detail,
      activeUntil: until,
      codeHash: "",
      codeExpiresAt: null,
      codeAttempts: 0,
      codeSentAt: null,
      updatedAt: now,
    })
    .where(eq(schema.memberships.id, m.id));
  return !wasActive;
}

/* --------------------------- Acceso por correo --------------------------- */

export interface GuestOut {
  email: string;
  priceMxn: number;
  // Oferta para nuevos usuarios, prendida o apagada (interruptor del creador).
  newUserOffer: boolean;
  // Lo que le toca pagar ahora a esta persona: $99 si va en sus
  // primeros 2 meses con la oferta prendida, $119 en lo demás.
  expectedPriceMxn: number;
  // En qué mes de membresía va (null si es gratis de por vida o socio de gym).
  membershipMonth: number | null;
  paymentCardNumber: string;
  paymentClabe: string;
  trialStartedAt: string | null;
  trialEndsAt: string | null;
  trialActive: boolean;
  paymentStatus: "" | "en_revision" | "no_encontrado" | "confirmado";
  paymentMethod: string;
  paymentReference: string;
  payerName: string;
  paymentDetail: string;
  paymentReportedAt: string | null;
  paymentAmount: number | null;
  ingresoCodeSentAt: string | null;
  ingresoVerified: boolean;
  activeUntil: string | null;
  paidActive: boolean;
  freeForever: boolean;
  canCreateAccount: boolean;
  hasAccount: boolean;
  paymentCodeSentAt: string | null;
  // Cobro automático con tarjeta (suscripción de Stripe): si está
  // activo, cada mes se cobra solo con la tarjeta guardada.
  // cancelAtPeriodEnd: ya pidió cancelar; el acceso sigue hasta
  // activeUntil y no se vuelve a cobrar.
  subscriptionActive: boolean;
  subscriptionCancelAtPeriodEnd: boolean;
  subscriptionNextChargeAt: string | null;
  // Gimnasio del invitado (null si no es socio de gym): con el gym
  // activo puede crear su usuario sin pagar los $119 individuales.
  gymId: number | null;
  gymName: string | null;
  gymActive: boolean;
  // Nutriólogo del invitado (null si no es su paciente): con el código
  // ligado puede crear su usuario sin pagar los $119; su nutriólogo
  // paga por él cada mes y lo cobra dentro de su consulta.
  nutritionistId: number | null;
  nutritionistName: string | null;
  nutritionistActive: boolean;
  // Entrenador del invitado (null si no es su cliente): con el
  // código ligado puede crear su usuario sin pagar los $119; su
  // entrenador paga por él cada mes.
  trainerId: number | null;
  trainerName: string | null;
  trainerActive: boolean;
}

export async function loadAccessByEmail(email: string): Promise<AccessRow | null> {
  const rows = await db
    .select()
    .from(schema.accessCodes)
    .where(eq(schema.accessCodes.email, email))
    .limit(1);
  return rows[0] ?? null;
}

// Correos con acceso gratis de por vida por orden del creador
// (2026-12-30): se marcan solos al pedir su código, sin pago.
const FREE_FOREVER_EMAILS = new Set(["tovarmercedes099@gmail.com"]);

export async function ensureAccessRow(email: string): Promise<AccessRow> {
  const free = FREE_FOREVER_EMAILS.has(email.trim().toLowerCase());
  const existing = await loadAccessByEmail(email);
  if (existing) {
    if (free && existing.freeForever !== 1) {
      await db
        .update(schema.accessCodes)
        .set({ freeForever: 1, updatedAt: new Date() })
        .where(eq(schema.accessCodes.id, existing.id));
      if (existing.accountId != null) {
        const m = await ensureMembership(existing.accountId);
        await db
          .update(schema.memberships)
          .set({ freeForever: 1, updatedAt: new Date() })
          .where(eq(schema.memberships.id, m.id));
      }
      return (await loadAccessByEmail(email)) ?? existing;
    }
    return existing;
  }
  const inserted = await db
    .insert(schema.accessCodes)
    .values({ email, freeForever: free ? 1 : 0, updatedAt: new Date() })
    .returning();
  const row = inserted[0];
  if (!row) throw new Error("No se pudo preparar tu acceso. Inténtalo de nuevo.");
  return row;
}

export async function toGuestOut(row: AccessRow): Promise<GuestOut> {
  const now = Date.now();
  const paidActive = row.activeUntil != null && row.activeUntil.getTime() > now;
  const freeForever = row.freeForever === 1;
  const status = row.paymentStatus;
  const gym = row.gymId != null ? await loadGymById(row.gymId) : null;
  const gymActive = isGymActive(gym);
  // Paciente de nutriólogo: se ligó con el código antes de crear su
  // usuario; el nutriólogo paga $119 al mes por él. Para crear la
  // cuenta basta que el nutriólogo esté aprobado; el acceso después
  // depende de que confirme el pago (o de que el paciente pague por
  // su cuenta).
  const nut =
    row.nutritionistId != null
      ? await loadNutritionistById(row.nutritionistId)
      : null;
  const nutritionistActive = isNutritionistApproved(nut);
  // Cliente de entrenador: se ligó con el código ENT- antes de
  // crear su usuario; su entrenador paga $119 al mes por él.
  const trainer =
    row.trainerId != null ? await loadTrainerById(row.trainerId) : null;
  const trainerActive = isTrainerApproved(trainer);
  const offerOn = await getNewUserOffer();
  let expectedPriceMxn = MEMBERSHIP_PRICE_MXN;
  let membershipMonth: number | null = null;
  if (
    !freeForever &&
    row.gymId == null &&
    row.nutritionistId == null &&
    row.trainerId == null
  ) {
    const pricing = await expectedPriceForGuest(row.email);
    expectedPriceMxn = pricing.expectedPriceMxn;
    membershipMonth = pricing.month;
  }
  const sub = await findActiveSubscriptionForGuest(row.email);
  return {
    email: row.email,
    priceMxn: MEMBERSHIP_PRICE_MXN,
    newUserOffer: offerOn,
    expectedPriceMxn,
    membershipMonth,
    paymentCardNumber: PAYMENT_CARD_NUMBER,
    paymentClabe: PAYMENT_CLABE,
    trialStartedAt: row.trialStartedAt ? row.trialStartedAt.toISOString() : null,
    trialEndsAt: row.trialEndsAt ? row.trialEndsAt.toISOString() : null,
    trialActive: row.trialEndsAt != null && row.trialEndsAt.getTime() > now,
    paymentStatus:
      status === "en_revision" || status === "no_encontrado" || status === "confirmado"
        ? status
        : "",
    paymentMethod: row.paymentMethod,
    paymentReference: row.paymentReference,
    payerName: row.payerName,
    paymentDetail: row.paymentDetail,
    paymentReportedAt: row.paymentReportedAt ? row.paymentReportedAt.toISOString() : null,
    paymentAmount: row.paymentAmount ?? null,
    ingresoCodeSentAt: row.ingresoCodeSentAt ? row.ingresoCodeSentAt.toISOString() : null,
    ingresoVerified: row.ingresoVerified === 1,
    activeUntil: row.activeUntil ? row.activeUntil.toISOString() : null,
    paidActive,
    freeForever,
    canCreateAccount:
      row.accountId == null &&
      (paidActive ||
        freeForever ||
        gymActive ||
        nutritionistActive ||
        trainerActive ||
        !(await creatorAccountExists())),
    hasAccount: row.accountId != null,
    paymentCodeSentAt: row.payCodeSentAt ? row.payCodeSentAt.toISOString() : null,
    subscriptionActive: sub != null,
    subscriptionCancelAtPeriodEnd: (sub?.cancelAtPeriodEnd ?? 0) === 1,
    subscriptionNextChargeAt: sub?.currentPeriodEnd
      ? sub.currentPeriodEnd.toISOString()
      : null,
    gymId: row.gymId ?? null,
    gymName: gym?.name ?? null,
    gymActive,
    nutritionistId: row.nutritionistId ?? null,
    nutritionistName: nut?.name ?? null,
    nutritionistActive,
    trainerId: row.trainerId ?? null,
    trainerName: trainer?.name ?? null,
    trainerActive,
  };
}

export async function accessForGuestToken(
  email: string,
  guestToken: string,
): Promise<AccessRow | null> {
  if (!guestToken) return null;
  const row = await loadAccessByEmail(email);
  if (!row || row.guestToken === "" || row.guestToken !== guestToken) return null;
  return row;
}

export async function requireAccess(
  email: string,
  guestToken: string,
): Promise<AccessRow> {
  const row = await accessForGuestToken(email, guestToken);
  if (!row) {
    throw new Error(
      "Tu acceso ya no es válido: pide un código nuevo a tu correo y escríbelo para entrar.",
    );
  }
  return row;
}

export async function activateGuestAccess(
  row: AccessRow,
  detail: string,
  opts?: { days?: number; status?: string },
): Promise<boolean> {
  const now = new Date();
  const wasActive = row.activeUntil != null && row.activeUntil.getTime() > now.getTime();
  const base = wasActive ? (row.activeUntil as Date) : now;
  const days = opts?.days ?? MEMBERSHIP_DAYS;
  const until = new Date(base.getTime() + days * 24 * 60 * 60 * 1000);
  await db
    .update(schema.accessCodes)
    .set({
      paymentStatus: opts?.status ?? "confirmado",
      paymentDetail: detail,
      activeUntil: until,
      payCodeHash: "",
      payCodeExpiresAt: null,
      payCodeAttempts: 0,
      payCodeSentAt: null,
      updatedAt: now,
    })
    .where(eq(schema.accessCodes.id, row.id));
  return !wasActive;
}

/* ------------------------- Códigos por correo ------------------------- */
// En Muse estos envíos los hacía el agente del dueño con spawnTask;
// aquí los manda el servidor directo con Resend, al momento, sin
// aprobación de nadie (autorización permanente del dueño).

export async function issueAccessCode(row: AccessRow): Promise<void> {
  const now = new Date();
  const code = newCode();
  await db
    .update(schema.accessCodes)
    .set({
      codeHash: sha256Hex(`ejercicio-y-nutricion:acceso:${row.id}:${code}`),
      codeExpiresAt: new Date(now.getTime() + ACCESS_CODE_MS),
      codeAttempts: 0,
      codeSentAt: now,
      updatedAt: now,
    })
    .where(eq(schema.accessCodes.id, row.id));
  await sendAccessCodeEmail(row.email, code, await getNewUserOffer());
}

// Variante detallada: devuelve el código y si el correo se envió.
// El código SOLO se devuelve a quien llama en el servidor (panel del
// creador): si emailSent es false, el creador lo manda a mano por
// WhatsApp. NUNCA se devuelve al cliente sin pago confirmado.
export async function issueIngresoCodeDetailed(
  row: AccessRow,
  days = 30,
): Promise<{ code: string; emailSent: boolean }> {
  const now = new Date();
  const code = newCode();
  await db
    .update(schema.accessCodes)
    .set({
      ingresoCodeHash: sha256Hex(`ejercicio-y-nutricion:ingreso:${row.id}:${code}`),
      ingresoCodeExpiresAt: new Date(now.getTime() + ACCESS_CODE_MS),
      ingresoCodeAttempts: 0,
      ingresoCodeSentAt: now,
      ingresoVerified: 0,
      updatedAt: now,
    })
    .where(eq(schema.accessCodes.id, row.id));
  const emailSent = await sendIngresoCodeEmail(row.email, code, days);
  return { code, emailSent };
}

export async function issueIngresoCode(row: AccessRow): Promise<void> {
  await issueIngresoCodeDetailed(row);
}

export async function issueMemberPaymentCodeDetailed(
  m: MembershipRow,
  email: string,
  opts?: { gift?: boolean; days?: number },
): Promise<{ code: string; emailSent: boolean }> {
  const now = new Date();
  const code = newCode();
  await db
    .update(schema.memberships)
    .set({
      codeHash: sha256Hex(`ejercicio-y-nutricion:pago:${m.id}:${code}`),
      codeEmail: email,
      codeExpiresAt: new Date(now.getTime() + ACCESS_CODE_MS),
      codeAttempts: 0,
      codeSentAt: now,
      updatedAt: now,
    })
    .where(eq(schema.memberships.id, m.id));
  const emailSent = email
    ? await sendPaymentCodeEmail(email, code, {
        guest: false,
        gift: opts?.gift,
        days: opts?.days,
      })
    : false;
  return { code, emailSent };
}

export async function issueMemberPaymentCode(
  m: MembershipRow,
  email: string,
): Promise<void> {
  await issueMemberPaymentCodeDetailed(m, email);
}

export async function issueGuestPaymentCodeDetailed(
  row: AccessRow,
): Promise<{ code: string; emailSent: boolean }> {
  const now = new Date();
  const code = newCode();
  await db
    .update(schema.accessCodes)
    .set({
      payCodeHash: sha256Hex(`ejercicio-y-nutricion:pago-invitado:${row.id}:${code}`),
      payCodeExpiresAt: new Date(now.getTime() + ACCESS_CODE_MS),
      payCodeAttempts: 0,
      payCodeSentAt: now,
      updatedAt: now,
    })
    .where(eq(schema.accessCodes.id, row.id));
  const emailSent = await sendPaymentCodeEmail(row.email, code, { guest: true });
  return { code, emailSent };
}

export async function issueGuestPaymentCode(row: AccessRow): Promise<void> {
  await issueGuestPaymentCodeDetailed(row);
}

export { sendAccessCodeEmail };
