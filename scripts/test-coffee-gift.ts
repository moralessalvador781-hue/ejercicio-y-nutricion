// Pruebas del regalo por compra de medio kilo de Café Quetzal
// (500 g, $290): 50 días gratis de la app, no un pago.
// Uso: node scripts/run-with-env.mjs npx tsx scripts/test-coffee-gift.ts
// Corre contra la base con datos con prefijo "cg-" y los borra al
// final (try/finally). Necesita la cuenta del creador "salvador".
//
// El regalo: activa 50 días (desde hoy o desde el vencimiento
// vigente) con paymentStatus "regalo_cafe" (nunca "confirmado"); no
// cuenta como suscripción pagada en getUserStats ni sale como
// "pagado" en la pestaña de individuales; es distinto de la prueba
// de 24 h (una sola vez). El código de acceso se manda por correo y,
// si no se pudo enviar, vuelve al panel del creador.
import { randomBytes } from "node:crypto";
import { eq, like } from "drizzle-orm";
import { db, schema } from "../server/src/db.js";
import { actions } from "../server/src/actions.js";
import { GIFT_COFFEE_DAYS, GIFT_COFFEE_STATUS } from "../server/src/core.js";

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
async function throws(name: string, fn: () => Promise<unknown>) {
  try {
    await fn();
    check(name, false, "(no lanzó error)");
  } catch {
    check(name, true);
  }
}

const OWNER_TOKEN = "cg-creador-token-prueba";
const tag = `cg-${Date.now() % 100000}`;
const guestEmail = `${tag}@example.com`;
const memberUsername = `${tag}-m`;
let ownerCreated = false;

async function cleanup() {
  const accs = await db
    .select({ id: schema.accounts.id })
    .from(schema.accounts)
    .where(like(schema.accounts.username, "cg-%"));
  for (const a of accs) {
    await db.delete(schema.memberships).where(eq(schema.memberships.accountId, a.id));
    await db.delete(schema.profiles).where(eq(schema.profiles.accountId, a.id));
    await db.delete(schema.sessions).where(eq(schema.sessions.accountId, a.id));
  }
  await db.delete(schema.accessCodes).where(like(schema.accessCodes.email, "cg-%"));
  await db.delete(schema.accounts).where(like(schema.accounts.username, "cg-%"));
  await db.delete(schema.sessions).where(eq(schema.sessions.token, OWNER_TOKEN));
}

async function main() {
  check("el regalo es de 50 días", GIFT_COFFEE_DAYS === 50);
  check(
    "el estado del regalo es 'regalo_cafe'",
    GIFT_COFFEE_STATUS === "regalo_cafe",
  );

  let owner = (
    await db
      .select()
      .from(schema.accounts)
      .where(eq(schema.accounts.username, "salvador"))
      .limit(1)
  )[0];
  if (!owner) {
    owner = (
      await db
        .insert(schema.accounts)
        .values({ username: "salvador", passwordHash: "prueba", passwordSalt: "prueba" })
        .returning()
    )[0]!;
    ownerCreated = true;
  }
  check("existe la cuenta del creador", !!owner);
  await db.delete(schema.sessions).where(eq(schema.sessions.token, OWNER_TOKEN));
  await db.insert(schema.sessions).values({
    accountId: owner.id,
    token: OWNER_TOKEN,
    lastSeenAt: new Date(),
  });

  // Invitado y miembro de prueba.
  await db.insert(schema.accessCodes).values({ email: guestEmail });
  const member = (
    await db
      .insert(schema.accounts)
      .values({ username: memberUsername, passwordHash: "prueba", passwordSalt: "prueba" })
      .returning()
  )[0]!;
  await db.insert(schema.profiles).values({
    accountId: member.id,
    name: `Miembro ${memberUsername}`,
    sex: "masculino",
    age: 30,
    weightKg: 80,
    heightCm: 175,
    goal: "bajar_grasa",
    level: "principiante",
    place: "casa",
    daysPerWeek: 3,
  });
  const other = (
    await db
      .insert(schema.accounts)
      .values({ username: `${tag}-otro`, passwordHash: "prueba", passwordSalt: "prueba" })
      .returning()
  )[0]!;
  const otherToken = randomBytes(16).toString("hex");
  await db.insert(schema.sessions).values({
    accountId: other.id,
    token: otherToken,
    lastSeenAt: new Date(),
  });

  const statsBefore = (await actions.getUserStats({
    token: OWNER_TOKEN,
  })) as { activePaid: number };

  // 1. Solo el creador puede regalar.
  await throws(
    "otro usuario no puede regalar los días",
    () =>
      actions.giftCoffeeMonth({
        token: otherToken,
        kind: "guest",
        email: guestEmail,
      }) as Promise<unknown>,
  );
  await throws(
    "correo sin acceso no recibe el regalo",
    () =>
      actions.giftCoffeeMonth({
        token: OWNER_TOKEN,
        kind: "guest",
        email: `${tag}-nadie@example.com`,
      }) as Promise<unknown>,
  );
  await throws(
    "usuario que no existe no recibe el regalo",
    () =>
      actions.giftCoffeeMonth({
        token: OWNER_TOKEN,
        kind: "member",
        username: `${tag}-nadie`,
      }) as Promise<unknown>,
  );

  // 2. Regalo al invitado: 50 días, estado regalo_cafe, código.
  const before = Date.now();
  const giftGuest = (await actions.giftCoffeeMonth({
    token: OWNER_TOKEN,
    kind: "guest",
    email: guestEmail,
  })) as {
    gifted: boolean;
    kind: string;
    who: string;
    days: number;
    activeUntil: string | null;
    emailSent: boolean;
    code?: string;
  };
  check("el regalo al invitado se confirma", giftGuest.gifted === true);
  check("el regalo dice 50 días", giftGuest.days === 50);
  check("el regalo es para el correo", giftGuest.who === guestEmail);
  const guestUntil = giftGuest.activeUntil
    ? new Date(giftGuest.activeUntil).getTime()
    : 0;
  check(
    "el acceso del invitado vence en ~50 días",
    Math.abs(guestUntil - (before + 50 * 24 * 60 * 60 * 1000)) < 10 * 60 * 1000,
    giftGuest.activeUntil ?? "",
  );
  check(
    "si el correo no se envió, el código vuelve al panel (6 dígitos)",
    giftGuest.emailSent || /^\d{6}$/.test(giftGuest.code ?? ""),
    `emailSent=${giftGuest.emailSent} code=${giftGuest.code ?? ""}`,
  );
  const guestRow = (
    await db
      .select()
      .from(schema.accessCodes)
      .where(eq(schema.accessCodes.email, guestEmail))
      .limit(1)
  )[0]!;
  check(
    "el invitado queda con estado 'regalo_cafe', no 'confirmado'",
    guestRow.paymentStatus === "regalo_cafe",
    guestRow.paymentStatus,
  );
  check(
    "el detalle del invitado dice que es regalo por el café",
    guestRow.paymentDetail.includes("Café Quetzal") &&
      guestRow.paymentDetail.includes("50 días"),
    guestRow.paymentDetail,
  );
  await throws(
    "un segundo regalo activo al mismo invitado se rechaza",
    () =>
      actions.giftCoffeeMonth({
        token: OWNER_TOKEN,
        kind: "guest",
        email: guestEmail,
      }) as Promise<unknown>,
  );

  // 3. Regalo al miembro: 50 días, estado regalo_cafe.
  const giftMember = (await actions.giftCoffeeMonth({
    token: OWNER_TOKEN,
    kind: "member",
    username: memberUsername,
  })) as {
    gifted: boolean;
    days: number;
    who: string;
    activeUntil: string | null;
    emailSent: boolean;
    code?: string;
  };
  check("el regalo al miembro se confirma", giftMember.gifted === true);
  check("el regalo al miembro dice 50 días", giftMember.days === 50);
  check("el regalo es para el usuario", giftMember.who === memberUsername);
  const memberRow = (
    await db
      .select()
      .from(schema.memberships)
      .where(eq(schema.memberships.accountId, member.id))
      .limit(1)
  )[0]!;
  check(
    "el miembro queda con estado 'regalo_cafe', no 'confirmado'",
    memberRow.paymentStatus === "regalo_cafe",
    memberRow.paymentStatus,
  );
  const memberUntil = memberRow.activeUntil
    ? memberRow.activeUntil.getTime()
    : 0;
  check(
    "el acceso del miembro vence en ~50 días",
    Math.abs(memberUntil - (before + 50 * 24 * 60 * 60 * 1000)) < 10 * 60 * 1000,
    memberRow.activeUntil?.toISOString() ?? "",
  );

  // 4. El regalo NO cuenta como suscripción pagada.
  const statsAfter = (await actions.getUserStats({
    token: OWNER_TOKEN,
  })) as { activePaid: number };
  check(
    "el conteo de pagados no sube con los regalos",
    statsAfter.activePaid === statsBefore.activePaid,
    `antes ${statsBefore.activePaid} · después ${statsAfter.activePaid}`,
  );
  const individuals = (await actions.listIndividualUsers({
    token: OWNER_TOKEN,
  })) as {
    users: { email: string; username: string; pago: string }[];
  };
  const guestListed = individuals.users.find((u) => u.email === guestEmail);
  const memberListed = individuals.users.find(
    (u) => u.username === memberUsername,
  );
  check(
    "el invitado con regalo sale como 'no pagado' en individuales",
    guestListed?.pago === "no pagado",
    guestListed?.pago ?? "no sale",
  );
  check(
    "el miembro con regalo sale como 'no pagado' en individuales",
    memberListed?.pago === "no pagado",
    memberListed?.pago ?? "no sale",
  );

  console.log(`\n${pass} PASS, ${fail} FAIL`);
}

try {
  await main();
} finally {
  await cleanup();
  if (ownerCreated) {
    await db
      .delete(schema.accounts)
      .where(eq(schema.accounts.username, "salvador"));
  }
}
process.exit(fail > 0 ? 1 : 0);
