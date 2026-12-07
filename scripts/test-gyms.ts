// Prueba de punta a punta: paneles de Gimnasios y Usuarios
// individuales, alta automática en el Excel y vencimiento de la
// prueba de 24 h.
// Uso: node scripts/run-with-env.mjs .env.local npx tsx scripts/test-gyms.ts
// Corre contra Neon (la base real) con datos de prueba con prefijo
// "pg-" y los borra al final (try/finally). No manda correos
// reales: los correos de prueba son @example.com y Brevo los rechaza
// (el envío devuelve false y el código vuelve en la respuesta).
import { createHash, randomBytes } from "node:crypto";
import { eq, like } from "drizzle-orm";
import { db, pool, schema } from "../server/src/db.js";
import { actions } from "../server/src/actions.js";
import { matchBankNotifications } from "../server/src/services/detection.js";
import * as core from "../server/src/core.js";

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

const OWNER_TOKEN = `pg-token-${randomBytes(8).toString("hex")}`;
const ids = {
  gym: 0,
  accounts: [] as number[],
  guests: [] as number[],
};
const tag = `pg-${Date.now() % 100000}`;

async function cleanup() {
  // Borra todo lo de prueba (no toca cuentas reales).
  const accs = await db
    .select({ id: schema.accounts.id })
    .from(schema.accounts)
    .where(like(schema.accounts.username, "pg-%"));
  const accIds = accs.map((a) => a.id);
  for (const id of accIds) {
    await db.delete(schema.memberships).where(eq(schema.memberships.accountId, id));
    await db.delete(schema.profiles).where(eq(schema.profiles.accountId, id));
    await db.delete(schema.sessions).where(eq(schema.sessions.accountId, id));
  }
  await db.delete(schema.accounts).where(like(schema.accounts.username, "pg-%"));
  await db.delete(schema.accessCodes).where(like(schema.accessCodes.email, "pg-%"));
  await db.delete(schema.bankNotifications).where(like(schema.bankNotifications.matchedKey, "pg-%"));
  await db.delete(schema.paymentConfirmations).where(like(schema.paymentConfirmations.guestEmail, "pg-%"));
  await db.delete(schema.gyms).where(like(schema.gyms.name, "PG Test%"));
  await db.delete(schema.sessions).where(eq(schema.sessions.token, OWNER_TOKEN));
}

async function main() {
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

  // 1. Crear gym.
  const created = (await actions.createGym({
    token: OWNER_TOKEN,
    name: `PG Test ${tag}`,
  })) as { gym: { id: number; code: string; status: string } };
  ids.gym = created.gym.id;
  check("gym creado con código GYM-XXXXXX", /^GYM-[A-Z2-9]{6}$/.test(created.gym.code));
  check("gym nace activo", created.gym.status === "activo");

  // Socio: fila de invitado con guestToken propio.
  const socioEmail = `pg-socio-${tag}@example.com`;
  const socioToken = randomBytes(16).toString("hex");
  const socioRow = (
    await db
      .insert(schema.accessCodes)
      .values({ email: socioEmail, guestToken: socioToken })
      .returning()
  )[0]!;
  ids.guests.push(socioRow.id);

  // 2. Código inexistente y gym sin pago no entran.
  await throws(
    "joinGym rechaza código inexistente",
    () =>
      actions.joinGym({
        email: socioEmail,
        guestToken: socioToken,
        gymCode: "GYM-ZZZZZZ",
      }) as Promise<unknown>,
  );
  await throws(
    "joinGym rechaza gym sin pago activo",
    () =>
      actions.joinGym({
        email: socioEmail,
        guestToken: socioToken,
        gymCode: created.gym.code,
      }) as Promise<unknown>,
  );

  // 3. Confirmar pago del gym ($1,990, 30 días).
  const paid = (await actions.confirmGymPayment({
    token: OWNER_TOKEN,
    gymId: ids.gym,
    amount: 1990,
    reference: "prueba",
    method: "transferencia",
  })) as { confirmed: boolean; activeUntil: string };
  check("pago del gym confirmado", paid.confirmed === true);
  const until = new Date(paid.activeUntil).getTime() - Date.now();
  check("pago del gym activa ~30 días", until > 29 * 86400000 && until < 31 * 86400000);

  // 3b. Un monto menor a la mensualidad ($1,990) no activa nada.
  await throws(
    "pago del gym con $1 es rechazado",
    () =>
      actions.confirmGymPayment({
        token: OWNER_TOKEN,
        gymId: ids.gym,
        amount: 1,
        reference: "prueba-monto-bajo",
        method: "transferencia",
      }) as Promise<unknown>,
  );

  // 4. El socio entra con el código y crea su usuario.
  const joined = (await actions.joinGym({
    email: socioEmail,
    guestToken: socioToken,
    gymCode: created.gym.code,
  })) as { guest: { gymActive: boolean; canCreateAccount: boolean } };
  check("socio ligado: gym activo", joined.guest.gymActive === true);
  check("socio puede crear su usuario sin pagar", joined.guest.canCreateAccount === true);
  const createdAcc = (await actions.createAccountAfterPayment({
    email: socioEmail,
    guestToken: socioToken,
    username: `pg-socio-${tag}`,
    password: "prueba123",
  })) as { token: string; membership: { active: boolean; gymName: string | null } };
  check("socio crea su usuario", !!createdAcc.token);
  check("socio activo por el gym", createdAcc.membership.active === true);
  check("socio ve el nombre de su gym", createdAcc.membership.gymName === `PG Test ${tag}`);

  const socioAcc = (
    await db
      .select()
      .from(schema.accounts)
      .where(eq(schema.accounts.username, `pg-socio-${tag}`))
      .limit(1)
  )[0]!;
  ids.accounts = [socioAcc.id];

  // 5. Paneles: el socio sale en el gym, no en individuales.
  const gyms = (await actions.listGyms({ token: OWNER_TOKEN })) as {
    gyms: { members: { userCode: string; email: string }[]; memberCount: number }[];
  };
  const g = gyms.gyms.find((x) => x.memberCount === 1);
  check("panel gym: 1 socio", !!g);
  check(
    "panel gym: socio con código USR-",
    !!g && /^USR-\d{5}$/.test(g.members[0]!.userCode),
  );
  check("panel gym: correo del socio", !!g && g.members[0]!.email === socioEmail);
  const indiv = (await actions.listIndividualUsers({ token: OWNER_TOKEN })) as {
    users: { username: string }[];
  };
  check(
    "panel individuales: el socio de gym NO sale",
    !indiv.users.some((u) => u.username === `pg-socio-${tag}`),
  );

  // 6. Pausar el gym corta el acceso; reanudar lo devuelve.
  await actions.setGymStatus({ token: OWNER_TOKEN, gymId: ids.gym, status: "pausado" });
  const loginPausado = (await actions.login({
    username: `pg-socio-${tag}`,
    password: "prueba123",
  })) as { membership: { active: boolean } };
  check("gym pausado: socio sin acceso", loginPausado.membership.active === false);
  await actions.setGymStatus({ token: OWNER_TOKEN, gymId: ids.gym, status: "activo" });
  const loginActivo = (await actions.login({
    username: `pg-socio-${tag}`,
    password: "prueba123",
  })) as { membership: { active: boolean } };
  check("gym reanudado: socio con acceso", loginActivo.membership.active === true);

  // 7. Regenerar código: el viejo ya no sirve, el nuevo sí.
  const regen = (await actions.regenerateGymCode({ token: OWNER_TOKEN, gymId: ids.gym })) as {
    code: string;
  };
  check("código regenerado distinto", regen.code !== created.gym.code);
  const socio2Email = `pg-socio2-${tag}@example.com`;
  const socio2Token = randomBytes(16).toString("hex");
  const socio2Row = (
    await db
      .insert(schema.accessCodes)
      .values({ email: socio2Email, guestToken: socio2Token })
      .returning()
  )[0]!;
  ids.guests.push(socio2Row.id);
  await throws(
    "código viejo ya no funciona",
    () =>
      actions.joinGym({
        email: socio2Email,
        guestToken: socio2Token,
        gymCode: created.gym.code,
      }) as Promise<unknown>,
  );
  const joined2 = (await actions.joinGym({
    email: socio2Email,
    guestToken: socio2Token,
    gymCode: regen.code,
  })) as { guest: { canCreateAccount: boolean } };
  check("código nuevo sí funciona", joined2.guest.canCreateAccount === true);

  // 8. Prueba de 24 h vencida: el código ya no da acceso.
  const trialEmail = `pg-trial-${tag}@example.com`;
  const trialToken = randomBytes(16).toString("hex");
  const past = new Date(Date.now() - 25 * 60 * 60 * 1000);
  const trialEnd = new Date(Date.now() - 60 * 60 * 1000);
  const trialRow = (
    await db
      .insert(schema.accessCodes)
      .values({
        email: trialEmail,
        guestToken: trialToken,
        trialStartedAt: past,
        trialEndsAt: trialEnd,
      })
      .returning()
  )[0]!;
  ids.guests.push(trialRow.id);
  const trialCode = "123456";
  await db
    .update(schema.accessCodes)
    .set({
      codeHash: createHash("sha256")
        .update(`ejercicio-y-nutricion:acceso:${trialRow.id}:${trialCode}`)
        .digest("hex"),
      codeExpiresAt: new Date(Date.now() + 30 * 60 * 1000),
      codeAttempts: 0,
    })
    .where(eq(schema.accessCodes.id, trialRow.id));
  const redeemed = (await actions.redeemAccessCode({
    email: trialEmail,
    code: trialCode,
  })) as { guest: { trialActive: boolean; canCreateAccount: boolean } };
  check("prueba vencida: trial inactivo", redeemed.guest.trialActive === false);
  check("prueba vencida: no puede crear usuario", redeemed.guest.canCreateAccount === false);
  const indiv2 = (await actions.listIndividualUsers({ token: OWNER_TOKEN })) as {
    users: { email: string; pago: string; activeUntil: string | null }[];
  };
  const trialUser = indiv2.users.find((u) => u.email === trialEmail);
  check("panel: prueba vencida se ve no pagada", trialUser?.pago === "no pagado");
  check(
    "panel: prueba vencida muestra acceso hasta (fecha pasada)",
    !!trialUser?.activeUntil && new Date(trialUser.activeUntil).getTime() < Date.now(),
  );

  // 9. Alta automática en el Excel: paga un invitado y ya sale pagado.
  const pagoEmail = `pg-pago-${tag}@example.com`;
  const pagoToken = randomBytes(16).toString("hex");
  const pagoRow = (
    await db
      .insert(schema.accessCodes)
      .values({ email: pagoEmail, guestToken: pagoToken })
      .returning()
  )[0]!;
  ids.guests.push(pagoRow.id);
  // Detección automática (sin confirmación manual): el aviso del
  // banco llega solo — concepto con la palabra y remitente con el
  // correo — y el barrido lo activa sin que nadie lo confirme a mano.
  const expected = await core.expectedPriceForGuest(pagoEmail);
  await db.insert(schema.bankNotifications).values({
    amountMxn: expected.expectedPriceMxn,
    concept: "ejercicio",
    senderName: pagoEmail,
    bankReference: "prueba",
    matchedKind: "",
    matchedKey: "",
  });
  const matched = await matchBankNotifications();
  check("pago de invitado detectado solo", matched >= 1);
  const pagoAfter = (
    await db
      .select()
      .from(schema.accessCodes)
      .where(eq(schema.accessCodes.id, pagoRow.id))
  )[0];
  check("pago de invitado confirmado", pagoAfter?.paymentStatus === "confirmado");
  // Flujo real: el pago confirmado emite el código de ingreso por
  // correo; como el correo de prueba no llega, se fija un código
  // conocido (igual que en la prueba vencida) y el usuario lo escribe
  // antes de crear su cuenta.
  const pagoCode = "123456";
  await db
    .update(schema.accessCodes)
    .set({
      ingresoCodeHash: createHash("sha256")
        .update(`ejercicio-y-nutricion:ingreso:${pagoRow.id}:${pagoCode}`)
        .digest("hex"),
      ingresoCodeExpiresAt: new Date(Date.now() + 30 * 60 * 1000),
      ingresoCodeAttempts: 0,
    })
    .where(eq(schema.accessCodes.id, pagoRow.id));
  await actions.confirmIngresoCode({
    email: pagoEmail,
    guestToken: pagoToken,
    code: pagoCode,
  });
  const indiv3 = (await actions.listIndividualUsers({ token: OWNER_TOKEN })) as {
    users: { email: string; pago: string; activeUntil: string | null; userCode: string }[];
  };
  const pagoUser = indiv3.users.find((u) => u.email === pagoEmail);
  check("Excel (datos): invitado que pagó ya sale pagado", pagoUser?.pago === "pagado");
  check(
    "Excel (datos): invitado que pagó trae código y acceso hasta",
    !!pagoUser && /^INV-\d{5}$/.test(pagoUser.userCode) && !!pagoUser.activeUntil,
  );
  const pagoAcc = (await actions.createAccountAfterPayment({
    email: pagoEmail,
    guestToken: pagoToken,
    username: `pg-pago-${tag}`,
    password: "prueba123",
  })) as { token: string };
  const pagoAccRow = (
    await db
      .select()
      .from(schema.accounts)
      .where(eq(schema.accounts.username, `pg-pago-${tag}`))
      .limit(1)
  )[0]!;
  ids.accounts.push(pagoAccRow.id);
  check("invitado que pagó crea su usuario", !!pagoAcc.token);
  const indiv4 = (await actions.listIndividualUsers({ token: OWNER_TOKEN })) as {
    users: { username: string; pago: string }[];
  };
  const pagoMember = indiv4.users.find((u) => u.username === `pg-pago-${tag}`);
  check("Excel (datos): miembro que pagó sale pagado", pagoMember?.pago === "pagado");
  check(
    "Excel (datos): invitado ya no se duplica como invitado",
    !indiv4.users.some((u) => u.email === pagoEmail && u.username === ""),
  );

  // 10. linkGymCode para un miembro que ya tenía cuenta.
  const linked = (await actions.linkGymCode({
    token: pagoAcc.token,
    gymCode: regen.code,
  })) as { membership: { active: boolean; gymName: string | null } };
  check("miembro ligado al gym por código", linked.membership.active === true);
  check(
    "miembro ligado ve su gym",
    linked.membership.gymName === `PG Test ${tag}`,
  );
  const indiv5 = (await actions.listIndividualUsers({ token: OWNER_TOKEN })) as {
    users: { username: string }[];
  };
  check(
    "panel individuales: miembro ligado al gym ya no sale",
    !indiv5.users.some((u) => u.username === `pg-pago-${tag}`),
  );

  console.log(`\n${pass} PASS, ${fail} FAIL`);
  if (fail > 0) process.exitCode = 1;
}

try {
  await main();
} catch (e) {
  console.error("ERROR en la prueba:", e instanceof Error ? e.message : e);
  process.exitCode = 1;
} finally {
  await cleanup();
  await pool.end().catch(() => {});
}
process.exit(process.exitCode ?? 0);
