// Núcleo compartido del standalone: constantes, cuentas, membresía y
// acceso de invitado. Es el puerto directo de las funciones del
// actions.ts de Muse (mismas reglas, mismos textos), cambiando
// ctx.db por Drizzle/Postgres y los envíos del agente por Resend.
import { createHash, randomBytes } from "node:crypto";
import { and, eq } from "drizzle-orm";
import { db, schema } from "./db.js";
import { sendAccessCodeEmail, sendIngresoCodeEmail, sendPaymentCodeEmail, } from "./services/email.js";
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
export const GYM_PRICE_MXN = 1990;
/* ----------------- Oferta para nuevos usuarios y meses ----------------- */
// Un "mes pagado" es un pago confirmado: cargo de Stripe pagado, aviso
// de banco asignado a la persona, o confirmación manual del creador.
// Cada pago compra 30 días, así que el conteo de pagos es el conteo de
// meses: con 0 o 1 pagos va en sus primeros 2 meses ($99 con la oferta
// prendida); con 2 o más pagos ya va desde el tercer mes ($119).
// Sin la tabla settings (migración 0010 sin aplicar), la oferta se toma
// como prendida para no romper la página.
export async function getNewUserOffer() {
    try {
        const rows = await db
            .select()
            .from(schema.settings)
            .where(eq(schema.settings.key, "new_user_offer"))
            .limit(1);
        return rows[0]?.value !== "0";
    }
    catch {
        return true;
    }
}
export async function setNewUserOffer(on) {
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
export function expectedPriceMxnForPaidMonths(paidMonths, offerOn) {
    return offerOn && paidMonths < NEW_USER_MONTHS
        ? NEW_USER_PRICE_MXN
        : MEMBERSHIP_PRICE_MXN;
}
// En qué mes de membresía va: con 0 pagos está en el mes 1; con 1 pago
// sigue en su mes 1 (el primer mes pagado está corriendo); con 2 pagos
// va en el mes 2, y así.
export function membershipMonthForPaidMonths(paidMonths) {
    return Math.max(1, paidMonths);
}
export async function countPaidMonthsForMember(accountId, username) {
    const stripe = await db
        .select({ id: schema.stripePayments.id })
        .from(schema.stripePayments)
        .where(and(eq(schema.stripePayments.status, "pagado"), eq(schema.stripePayments.accountId, accountId)));
    const bank = await db
        .select({ id: schema.bankNotifications.id })
        .from(schema.bankNotifications)
        .where(and(eq(schema.bankNotifications.matchedKind, "member"), eq(schema.bankNotifications.matchedKey, username)));
    const manual = await db
        .select({ id: schema.paymentConfirmations.id })
        .from(schema.paymentConfirmations)
        .where(and(eq(schema.paymentConfirmations.kind, "member"), eq(schema.paymentConfirmations.memberUsername, username)));
    return stripe.length + bank.length + manual.length;
}
export async function countPaidMonthsForGuest(email) {
    const stripe = await db
        .select({ id: schema.stripePayments.id })
        .from(schema.stripePayments)
        .where(and(eq(schema.stripePayments.status, "pagado"), eq(schema.stripePayments.guestEmail, email)));
    const bank = await db
        .select({ id: schema.bankNotifications.id })
        .from(schema.bankNotifications)
        .where(and(eq(schema.bankNotifications.matchedKind, "guest"), eq(schema.bankNotifications.matchedKey, email)));
    const manual = await db
        .select({ id: schema.paymentConfirmations.id })
        .from(schema.paymentConfirmations)
        .where(and(eq(schema.paymentConfirmations.kind, "guest"), eq(schema.paymentConfirmations.guestEmail, email)));
    return stripe.length + bank.length + manual.length;
}
// Precio que le toca pagar ahora a un miembro (por su cuenta, no de gym).
export async function expectedPriceForMember(accountId) {
    const offerOn = await getNewUserOffer();
    const accounts = await db
        .select({ username: schema.accounts.username })
        .from(schema.accounts)
        .where(eq(schema.accounts.id, accountId))
        .limit(1);
    const paidMonths = await countPaidMonthsForMember(accountId, accounts[0]?.username ?? "");
    return {
        paidMonths,
        month: membershipMonthForPaidMonths(paidMonths),
        expectedPriceMxn: expectedPriceMxnForPaidMonths(paidMonths, offerOn),
        offerOn,
    };
}
// Precio que le toca pagar ahora a un invitado (por correo).
export async function expectedPriceForGuest(email) {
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
export function newGymCode() {
    let code = "";
    for (let i = 0; i < 6; i++) {
        code += GYM_CODE_ALPHABET[Math.floor(Math.random() * GYM_CODE_ALPHABET.length)];
    }
    return `GYM-${code}`;
}
export async function loadGymById(gymId) {
    const rows = await db
        .select()
        .from(schema.gyms)
        .where(eq(schema.gyms.id, gymId))
        .limit(1);
    return rows[0] ?? null;
}
export async function loadGymByCode(code) {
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
export function isGymActive(gym) {
    return (gym != null &&
        gym.status === "activo" &&
        gym.activeUntil != null &&
        gym.activeUntil.getTime() > Date.now());
}
// El gym del que una cuenta es dueña (migración 0012): el dueño entra
// a su propio panel para agregar a sus clientes y marcar cada mes
// quién pagó. Una cuenta es dueña de un solo gym.
export async function loadGymByOwnerAccountId(accountId) {
    const rows = await db
        .select()
        .from(schema.gyms)
        .where(eq(schema.gyms.ownerAccountId, accountId))
        .limit(1);
    return rows[0] ?? null;
}
// Cliente agregado a mano por el dueño de su gym (migración 0012).
export async function loadGymMember(gymId, accountId) {
    const rows = await db
        .select()
        .from(schema.gymMembers)
        .where(and(eq(schema.gymMembers.gymId, gymId), eq(schema.gymMembers.accountId, accountId)))
        .limit(1);
    return rows[0] ?? null;
}
export async function loadGymMemberByAccountId(accountId) {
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
export function gymMemberAccessUntilMs(gym, member) {
    if (gym == null || member == null)
        return 0;
    if (!isGymActive(gym))
        return 0;
    if (member.paid !== 1)
        return 0;
    if (member.paidUntil == null || member.paidUntil.getTime() <= Date.now())
        return 0;
    return Math.min(gym.activeUntil.getTime(), member.paidUntil.getTime());
}
// Usuario del cliente que agrega el gym: nombre.apellido en
// minúsculas, sin acentos, solo letras, números, punto y guion. El
// servidor agrega un número si ya existe (maria.garcia2).
export function memberUsernameBase(firstName, lastName) {
    const clean = (s) => s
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
export function newMemberPassword() {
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
export function newNutritionistCode() {
    let code = "";
    for (let i = 0; i < 6; i++) {
        code +=
            NUTRITIONIST_CODE_ALPHABET[Math.floor(Math.random() * NUTRITIONIST_CODE_ALPHABET.length)];
    }
    return `NUT-${code}`;
}
export async function loadNutritionistById(id) {
    const rows = await db
        .select()
        .from(schema.nutritionists)
        .where(eq(schema.nutritionists.id, id))
        .limit(1);
    return rows[0] ?? null;
}
export async function loadNutritionistByCode(code) {
    const rows = await db
        .select()
        .from(schema.nutritionists)
        .where(eq(schema.nutritionists.code, code.trim().toUpperCase()))
        .limit(1);
    return rows[0] ?? null;
}
export async function loadNutritionistByAccountId(accountId) {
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
export function isNutritionistApproved(n) {
    return (n != null &&
        n.status === "aprobado" &&
        (n.cedulaStatus === "verificada" || n.cedulaStatus === "manual"));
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
// Código de entrada por QR del paciente: 10 caracteres sin
// ambigüedad (sin 0/O/1/I). Es revocable: se regenera y el QR viejo
// deja de entrar.
const PATIENT_QR_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
export function newPatientQrCode() {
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
export function isNutritionistLinkPaid(link, nut) {
    if (!isNutritionistApproved(nut))
        return false;
    if (nut?.freeForever === 1)
        return true;
    return (link.paymentStatus === "confirmado" &&
        link.paidUntil != null &&
        link.paidUntil.getTime() > Date.now());
}
// Vínculos activos de un paciente con sus nutriólogos (para el acceso
// y para saber si la dieta del doctor está vigente).
export async function loadNutritionistLinksForPatient(accountId) {
    const links = await db
        .select()
        .from(schema.patientNutritionistLinks)
        .where(and(eq(schema.patientNutritionistLinks.patientAccountId, accountId), eq(schema.patientNutritionistLinks.status, "activo")));
    const out = [];
    for (const link of links) {
        out.push({ link, nut: await loadNutritionistById(link.nutritionistId) });
    }
    return out;
}
// Acceso a la app por nutriólogo: hasta dónde cubre el pago
// confirmado de algún nutriólogo por este paciente (o gratis, si
// algún nutriólogo lo tiene marcado gratis por el creador).
export async function nutritionistAccessFor(accountId) {
    const pairs = await loadNutritionistLinksForPatient(accountId);
    let untilMs = 0;
    let free = false;
    let nutritionistName = null;
    for (const { link, nut } of pairs) {
        if (!nut)
            continue;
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
/* ------------------------------- Hashing ------------------------------- */
export function sha256Hex(text) {
    return createHash("sha256").update(text).digest("hex");
}
export function randomHex(bytes) {
    return randomBytes(bytes).toString("hex");
}
export function hashPassword(salt, password) {
    return sha256Hex(`ejercicio-y-nutricion:${salt}:${password}`);
}
export function newCode() {
    return String(Math.floor(100_000 + Math.random() * 900_000));
}
/* ------------------------------- Cuentas ------------------------------- */
export async function isOwnerAccount(accountId) {
    const rows = await db
        .select({ username: schema.accounts.username })
        .from(schema.accounts)
        .where(eq(schema.accounts.id, accountId))
        .limit(1);
    return rows[0]?.username === OWNER_USERNAME;
}
export async function creatorAccountExists() {
    const rows = await db
        .select({ id: schema.accounts.id })
        .from(schema.accounts)
        .where(eq(schema.accounts.username, OWNER_USERNAME))
        .limit(1);
    return rows.length > 0;
}
export async function createSession(accountId) {
    const token = randomHex(32);
    const now = new Date();
    await db
        .insert(schema.sessions)
        .values({ accountId, token, lastSeenAt: now });
    return token;
}
// Latido de presencia: actualiza la última actividad de ESA sesión.
// Devuelve false si la sesión no existe o ya venció (y la borra, como
// hace accountForToken con las vencidas).
export async function touchSession(token) {
    if (!token)
        return false;
    const srows = await db
        .select()
        .from(schema.sessions)
        .where(eq(schema.sessions.token, token))
        .limit(1);
    const session = srows[0];
    if (!session)
        return false;
    if (Date.now() - session.createdAt.getTime() > SESSION_MAX_AGE_MS) {
        await db.delete(schema.sessions).where(eq(schema.sessions.id, session.id));
        return false;
    }
    await db
        .update(schema.sessions)
        .set({ lastSeenAt: new Date() })
        .where(eq(schema.sessions.id, session.id));
    return true;
}
export async function accountForToken(token) {
    if (!token)
        return null;
    const srows = await db
        .select()
        .from(schema.sessions)
        .where(eq(schema.sessions.token, token))
        .limit(1);
    const session = srows[0];
    if (!session)
        return null;
    if (Date.now() - session.createdAt.getTime() > SESSION_MAX_AGE_MS) {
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
export async function requireAccount(token) {
    const account = await accountForToken(token);
    if (!account) {
        throw new Error("Tu sesión ya no es válida: vuelve a entrar con tu nombre de usuario y tu contraseña.");
    }
    return account;
}
export async function toMembershipOut(m, isOwner = false, gym = null) {
    const freeForever = isOwner || (m?.freeForever ?? 0) === 1;
    const gymId = m?.gymId ?? null;
    const gymName = gym?.name ?? null;
    const offerOn = await getNewUserOffer();
    let expectedPriceMxn = MEMBERSHIP_PRICE_MXN;
    let membershipMonth = null;
    if (!freeForever && gymId == null) {
        if (m != null) {
            const pricing = await expectedPriceForMember(m.accountId);
            expectedPriceMxn = pricing.expectedPriceMxn;
            membershipMonth = pricing.month;
        }
        else {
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
        };
    }
    const activeUntil = m?.activeUntil ?? null;
    const status = m?.paymentStatus;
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
        paymentStatus: status === "en_revision" || status === "no_encontrado" || status === "confirmado"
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
    };
}
export async function loadMembership(accountId) {
    const rows = await db
        .select()
        .from(schema.memberships)
        .where(eq(schema.memberships.accountId, accountId))
        .limit(1);
    return rows[0] ?? null;
}
export async function ensureMembership(accountId) {
    const existing = await loadMembership(accountId);
    if (existing)
        return existing;
    const inserted = await db
        .insert(schema.memberships)
        .values({ accountId, updatedAt: new Date() })
        .returning();
    const row = inserted[0];
    if (!row)
        throw new Error("No se pudo crear la membresía de la cuenta.");
    return row;
}
export async function membershipOutFor(accountId) {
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
        }
        else if (isGymActive(gym)) {
            gymUntil = gym.activeUntil?.getTime() ?? 0;
        }
    }
    // Paciente de nutriólogo: su nutriólogo paga $119 al mes por él y lo
    // cobra dentro de su consulta; mientras el pago esté confirmado (o el
    // creador marcó gratis al nutriólogo), el paciente entra sin pagar su
    // membresía por su cuenta. Si el pago vence y no tiene otro acceso,
    // pierde la entrada hasta pagar por su cuenta.
    const nutAcc = await nutritionistAccessFor(accountId);
    const effective = Math.max(ownUntil, gymUntil, nutAcc.untilMs) > 0
        ? new Date(Math.max(ownUntil, gymUntil, nutAcc.untilMs))
        : null;
    // Sin fila de membresía todavía (el paciente nunca entró por su
    // cuenta: su primera entrada puede ser por el QR de la dieta), el
    // pago del nutriólogo también tiene que abrirle la puerta: sin
    // fila, el effective se perdía y el QR decía "acceso no activo".
    const memberRow = m ??
        (effective
            ? { accountId, activeUntil: effective }
            : null);
    const out = await toMembershipOut(memberRow ? { ...memberRow, activeUntil: effective } : null, owner, gym);
    out.nutritionistAccess = {
        active: nutAcc.free || nutAcc.untilMs > Date.now(),
        paidUntil: nutAcc.untilMs > 0 ? new Date(nutAcc.untilMs).toISOString() : null,
        free: nutAcc.free,
        nutritionistName: nutAcc.nutritionistName,
    };
    // Nutriólogo marcado gratis por el creador: acceso sin fecha de vencimiento.
    if (nutAcc.free)
        out.active = true;
    return out;
}
// Activa o extiende la membresía (desde hoy o desde el vencimiento
// vigente). Por defecto 30 días y estado "confirmado"; el regalo por
// compra de café pasa días y estado propios (50 días, "regalo_cafe").
// Devuelve true si NO estaba activa antes.
export async function activateMembership(m, detail, opts) {
    const now = new Date();
    const wasActive = m.activeUntil != null && m.activeUntil.getTime() > now.getTime();
    const base = wasActive ? m.activeUntil : now;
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
export async function loadAccessByEmail(email) {
    const rows = await db
        .select()
        .from(schema.accessCodes)
        .where(eq(schema.accessCodes.email, email))
        .limit(1);
    return rows[0] ?? null;
}
export async function ensureAccessRow(email) {
    const existing = await loadAccessByEmail(email);
    if (existing)
        return existing;
    const inserted = await db
        .insert(schema.accessCodes)
        .values({ email, updatedAt: new Date() })
        .returning();
    const row = inserted[0];
    if (!row)
        throw new Error("No se pudo preparar tu acceso. Inténtalo de nuevo.");
    return row;
}
export async function toGuestOut(row) {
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
    const nut = row.nutritionistId != null
        ? await loadNutritionistById(row.nutritionistId)
        : null;
    const nutritionistActive = isNutritionistApproved(nut);
    const offerOn = await getNewUserOffer();
    let expectedPriceMxn = MEMBERSHIP_PRICE_MXN;
    let membershipMonth = null;
    if (!freeForever && row.gymId == null && row.nutritionistId == null) {
        const pricing = await expectedPriceForGuest(row.email);
        expectedPriceMxn = pricing.expectedPriceMxn;
        membershipMonth = pricing.month;
    }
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
        paymentStatus: status === "en_revision" || status === "no_encontrado" || status === "confirmado"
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
        canCreateAccount: row.accountId == null &&
            (paidActive ||
                freeForever ||
                gymActive ||
                nutritionistActive ||
                !(await creatorAccountExists())),
        hasAccount: row.accountId != null,
        paymentCodeSentAt: row.payCodeSentAt ? row.payCodeSentAt.toISOString() : null,
        gymId: row.gymId ?? null,
        gymName: gym?.name ?? null,
        gymActive,
        nutritionistId: row.nutritionistId ?? null,
        nutritionistName: nut?.name ?? null,
        nutritionistActive,
    };
}
export async function accessForGuestToken(email, guestToken) {
    if (!guestToken)
        return null;
    const row = await loadAccessByEmail(email);
    if (!row || row.guestToken === "" || row.guestToken !== guestToken)
        return null;
    return row;
}
export async function requireAccess(email, guestToken) {
    const row = await accessForGuestToken(email, guestToken);
    if (!row) {
        throw new Error("Tu acceso ya no es válido: pide un código nuevo a tu correo y escríbelo para entrar.");
    }
    return row;
}
export async function activateGuestAccess(row, detail, opts) {
    const now = new Date();
    const wasActive = row.activeUntil != null && row.activeUntil.getTime() > now.getTime();
    const base = wasActive ? row.activeUntil : now;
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
export async function issueAccessCode(row) {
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
export async function issueIngresoCodeDetailed(row, days = 30) {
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
export async function issueIngresoCode(row) {
    await issueIngresoCodeDetailed(row);
}
export async function issueMemberPaymentCodeDetailed(m, email, opts) {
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
export async function issueMemberPaymentCode(m, email) {
    await issueMemberPaymentCodeDetailed(m, email);
}
export async function issueGuestPaymentCodeDetailed(row) {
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
export async function issueGuestPaymentCode(row) {
    await issueGuestPaymentCodeDetailed(row);
}
export { sendAccessCodeEmail };
