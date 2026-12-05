// Prueba de precios: $119 regular, $99 de nuevo usuario los 2 primeros
// meses, e interruptor "Oferta para nuevos usuarios" del creador.
// Uso: node scripts/run-with-env.mjs npx tsx scripts/test-pricing.ts
// Corre contra la base de .env.local con datos de prueba con prefijo
// "pg-" y los borra al final (try/finally). No manda correos reales.
import { randomBytes } from "node:crypto";
import { eq, like } from "drizzle-orm";
import { db, pool, schema } from "../server/src/db.js";
import { actions } from "../server/src/actions.js";
import * as core from "../server/src/core.js";
import { amountMatchesForUser, matchBankNotifications } from "../server/src/services/detection.js";

let pass = 0;
let fail = 0;
function check(name: string, ok: boolean, extra = "") {
  if (ok) {
    pass++;
    console.log(`  PASS ${name}`);
  } else {
    fail++;
    console.log(`  FAIL ${name} ${extra}`);
  }
}

const OWNER_TOKEN = "test-pricing-token";
const tag = `pg-${Date.now() % 100000}`;
const guestEmail = `pg-precio-${tag}@example.com`;
const guestEmail2 = `pg-precio2-${tag}@example.com`;
const memberUsername = `pg-precio-${tag}`;

async function cleanup() {
  await db.delete(schema.bankNotifications).where(like(schema.bankNotifications.concept, "pg-%"));
  await db.delete(schema.stripePayments).where(like(schema.stripePayments.guestEmail, "pg-%"));
  await db.delete(schema.paymentConfirmations).where(like(schema.paymentConfirmations.guestEmail, "pg-%"));
  await db.delete(schema.paymentConfirmations).where(like(schema.paymentConfirmations.memberUsername, "pg-%"));
  await db.delete(schema.accessCodes).where(like(schema.accessCodes.email, "pg-%"));
  const accs = await db
    .select({ id: schema.accounts.id })
    .from(schema.accounts)
    .where(like(schema.accounts.username, "pg-%"));
  for (const a of accs) {
    await db.delete(schema.memberships).where(eq(schema.memberships.accountId, a.id));
  }
  await db.delete(schema.accounts).where(like(schema.accounts.username, "pg-%"));
  await db.delete(schema.sessions).where(eq(schema.sessions.token, OWNER_TOKEN));
}

async function expireGuestAccess(email: string) {
  await db
    .update(schema.accessCodes)
    .set({ activeUntil: new Date(Date.now() - 1000) })
    .where(eq(schema.accessCodes.email, email));
}

async function addBankNotice(email: string, amount: number) {
  const rows = await db
    .insert(schema.bankNotifications)
    .values({
      amountMxn: amount,
      concept: `pg-pago ejercicio ${email}`,
      senderName: "Prueba",
      bankReference: `pg-ref-${tag}-${amount}`,
      matchedKind: "",
      matchedKey: "",
      raw: "",
    })
    .returning();
  return rows[0]!;
}

async function guestState(email: string) {
  return await core.loadAccessByEmail(email);
}

async function main() {
  // --- 1. Rangos puros (sin base): lo que acepta cada mes. ---
  check("$99 aceptado mes 1 con oferta", amountMatchesForUser(99, 0, true) === true);
  check("$99 aceptado mes 2 con oferta", amountMatchesForUser(99, 1, true) === true);
  check("$99 rechazado mes 3 con oferta", amountMatchesForUser(99, 2, true) === false);
  check("$119 aceptado mes 1 con oferta", amountMatchesForUser(119, 0, true) === true);
  check("$119 aceptado mes 3 con oferta", amountMatchesForUser(119, 2, true) === true);
  check("$89 rechazado siempre", amountMatchesForUser(89, 0, true) === false);
  check("$94 rechazado (mínimo $99 es $94.05)", amountMatchesForUser(94, 0, true) === false);
  check("$95 aceptado mes 1", amountMatchesForUser(95, 0, true) === true);
  check("$148 aceptado mes 1", amountMatchesForUser(148, 0, true) === true);
  check("$149 rechazado (máximo $148.75)", amountMatchesForUser(149, 0, true) === false);
  check("$113 rechazado mes 3 (mínimo $119 es $113.05)", amountMatchesForUser(113, 2, true) === false);
  check("$114 aceptado mes 3", amountMatchesForUser(114, 2, true) === true);
  check("$99 rechazado con oferta apagada", amountMatchesForUser(99, 0, false) === false);
  check("$119 aceptado con oferta apagada", amountMatchesForUser(119, 0, false) === true);

  // --- 2. Precio esperado y mes por conteo de pagos. ---
  check("0 pagos + oferta = $99", core.expectedPriceMxnForPaidMonths(0, true) === 99);
  check("1 pago + oferta = $99", core.expectedPriceMxnForPaidMonths(1, true) === 99);
  check("2 pagos + oferta = $119", core.expectedPriceMxnForPaidMonths(2, true) === 119);
  check("0 pagos sin oferta = $119", core.expectedPriceMxnForPaidMonths(0, false) === 119);
  check("mes con 0 pagos = 1", core.membershipMonthForPaidMonths(0) === 1);
  check("mes con 1 pago = 1", core.membershipMonthForPaidMonths(1) === 1);
  check("mes con 2 pagos = 2", core.membershipMonthForPaidMonths(2) === 2);
  check("mes con 3 pagos = 3", core.membershipMonthForPaidMonths(3) === 3);

  // --- 3. Interruptor: persiste y se lee (acción pública y de creador). ---
  const ownerRows = await db
    .select()
    .from(schema.accounts)
    .where(eq(schema.accounts.username, "salvador"))
    .limit(1);
  const owner = ownerRows[0];
  check("existe la cuenta del creador", !!owner);
  if (!owner) return;
  await db.insert(schema.sessions).values({
    accountId: owner.id,
    token: OWNER_TOKEN,
    lastSeenAt: new Date(),
  });
  check("oferta prendida por defecto", (await core.getNewUserOffer()) === true);
  const pub = (await actions.getPublicPricing({})) as {
    newUserOffer: boolean;
    regularPriceMxn: number;
    newUserPriceMxn: number;
  };
  check("precio público: regular $119, nuevo $99", pub.regularPriceMxn === 119 && pub.newUserPriceMxn === 99);
  check("precio público: oferta prendida", pub.newUserOffer === true);
  const off = (await actions.setNewUserOffer({ token: OWNER_TOKEN, on: false })) as {
    newUserOffer: boolean;
  };
  check("interruptor apaga (acción de creador)", off.newUserOffer === false);
  check("oferta apagada se lee apagada", (await core.getNewUserOffer()) === false);
  const on = (await actions.setNewUserOffer({ token: OWNER_TOKEN, on: true })) as {
    newUserOffer: boolean;
  };
  check("interruptor prende de nuevo", on.newUserOffer === true);

  // --- 4. Conteo de meses pagados (invitado y miembro). ---
  const guestRow = (
    await db.insert(schema.accessCodes).values({ email: guestEmail, guestToken: randomBytes(16).toString("hex") }).returning()
  )[0]!;
  check("invitado nuevo: 0 meses pagados", (await core.countPaidMonthsForGuest(guestEmail)) === 0);
  await db.insert(schema.stripePayments).values({
    guestEmail,
    kind: "tarjeta",
    stripeSessionId: `pg-sess-${tag}`,
    status: "pagado",
    paidAt: new Date(),
  });
  check("invitado: 1 mes tras cargo Stripe", (await core.countPaidMonthsForGuest(guestEmail)) === 1);
  await db.insert(schema.bankNotifications).values({
    amountMxn: 99,
    concept: `pg-pago ${guestEmail}`,
    senderName: "Prueba",
    bankReference: `pg-ref-${tag}-banco`,
    matchedKind: "guest",
    matchedKey: guestEmail,
    raw: "",
  });
  check("invitado: 2 meses tras aviso de banco", (await core.countPaidMonthsForGuest(guestEmail)) === 2);
  await db.insert(schema.paymentConfirmations).values({
    confirmedByAccountId: owner.id,
    kind: "guest",
    guestEmail,
    amountMxn: 119,
    method: "transferencia",
    detail: "prueba",
  });
  check("invitado: 3 meses tras confirmación manual", (await core.countPaidMonthsForGuest(guestEmail)) === 3);

  const memberAcc = (
    await db
      .insert(schema.accounts)
      .values({ username: memberUsername, passwordHash: "x", passwordSalt: "y" })
      .returning()
  )[0]!;
  await db.insert(schema.memberships).values({ accountId: memberAcc.id });
  check("miembro nuevo: 0 meses pagados", (await core.countPaidMonthsForMember(memberAcc.id, memberUsername)) === 0);
  await db.insert(schema.stripePayments).values({
    accountId: memberAcc.id,
    kind: "tarjeta",
    stripeSessionId: `pg-sess-m-${tag}`,
    status: "pagado",
    paidAt: new Date(),
  });
  check("miembro: 1 mes tras cargo Stripe", (await core.countPaidMonthsForMember(memberAcc.id, memberUsername)) === 1);
  await db.insert(schema.bankNotifications).values({
    amountMxn: 119,
    concept: `pg-pago ${memberUsername}`,
    senderName: "Prueba",
    bankReference: `pg-ref-${tag}-banco-m`,
    matchedKind: "member",
    matchedKey: memberUsername,
    raw: "",
  });
  check("miembro: 2 meses tras aviso de banco", (await core.countPaidMonthsForMember(memberAcc.id, memberUsername)) === 2);

  // --- 5. Detección de punta a punta (invitado, meses 1→2→3). ---
  const g2 = (
    await db.insert(schema.accessCodes).values({ email: guestEmail2, guestToken: randomBytes(16).toString("hex") }).returning()
  )[0]!;
  void g2;
  await addBankNotice(guestEmail2, 99);
  await matchBankNotifications();
  let st = await guestState(guestEmail2);
  check("mes 1: aviso de $99 activa al invitado", st?.paymentStatus === "confirmado" && st.activeUntil != null && st.activeUntil.getTime() > Date.now());
  await expireGuestAccess(guestEmail2);
  await addBankNotice(guestEmail2, 99);
  await matchBankNotifications();
  st = await guestState(guestEmail2);
  check("mes 2: aviso de $99 renueva al invitado", st?.paymentStatus === "confirmado" && st.activeUntil != null && st.activeUntil.getTime() > Date.now());
  await expireGuestAccess(guestEmail2);
  await addBankNotice(guestEmail2, 99);
  await matchBankNotifications();
  st = await guestState(guestEmail2);
  check("mes 3: aviso de $99 NO activa (ya toca $119)", st?.activeUntil == null || st.activeUntil.getTime() <= Date.now());
  const pending99 = await db
    .select()
    .from(schema.bankNotifications)
    .where(like(schema.bankNotifications.concept, `pg-pago ${guestEmail2}`));
  check(
    "mes 3: el aviso de $99 queda sin asignar",
    pending99.some((n) => n.amountMxn === 99 && n.matchedKind === ""),
  );
  await addBankNotice(guestEmail2, 119);
  await matchBankNotifications();
  st = await guestState(guestEmail2);
  check("mes 3: aviso de $119 sí activa", st?.paymentStatus === "confirmado" && st.activeUntil != null && st.activeUntil.getTime() > Date.now());

  // --- 6. Con la oferta apagada, $99 no activa ni al nuevo. ---
  await core.setNewUserOffer(false);
  const g3Email = `pg-precio3-${tag}@example.com`;
  await db.insert(schema.accessCodes).values({ email: g3Email, guestToken: randomBytes(16).toString("hex") });
  await addBankNotice(g3Email, 99);
  await matchBankNotifications();
  const st3 = await guestState(g3Email);
  check("oferta apagada: aviso de $99 no activa al nuevo", st3?.paymentStatus !== "confirmado");
  await addBankNotice(g3Email, 119);
  await matchBankNotifications();
  const st3b = await guestState(g3Email);
  check("oferta apagada: aviso de $119 sí activa al nuevo", st3b?.paymentStatus === "confirmado");
  await core.setNewUserOffer(true);

  // --- 7. Panel del creador: mes por usuario y estado de la oferta. ---
  const list = (await actions.listIndividualUsers({ token: OWNER_TOKEN })) as {
    users: { email: string; membershipMonth: number | null }[];
    newUserOffer: boolean;
  };
  const listed = list.users.find((u) => u.email === guestEmail2);
  check("panel: trae la oferta prendida", list.newUserOffer === true);
  check("panel: invitado de 3 pagos va en mes 3", listed?.membershipMonth === 3);
}

try {
  await main();
} finally {
  // La oferta siempre vuelve prendida, aunque algo falle arriba; y
  // la limpieza corre igual aunque restaurar la oferta falle (la
  // conexión a Neon a veces se cae al despertar).
  try {
    await core.setNewUserOffer(true);
  } catch (err) {
    console.log("  AVISO no se pudo restaurar la oferta:", err instanceof Error ? err.message : err);
  }
  try {
    await cleanup();
  } catch (err) {
    console.log("  AVISO no se pudo limpiar:", err instanceof Error ? err.message : err);
  }
  await pool.end();
}
console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail === 0 ? 0 : 1);
