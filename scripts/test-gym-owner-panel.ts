// Pruebas del panel del dueño del gimnasio: el creador asigna al
// dueño, el dueño agrega clientes a mano (nombre + apellido) y la
// página les genera usuario y contraseña (la contraseña es el código),
// y cada mes marca quién pagó: al que pagó se le activa el acceso 30
// días; al que no, se le cierra. Privacidad: un gym no ve clientes de
// otro gym. El socio viejo del código compartido sigue entrando
// mientras el gym esté activo.
// Uso: DATABASE_URL=<redacted>
// Corre contra la base local de pruebas con datos con prefijo "go-"
// y los borra al final (try/finally).
import { randomBytes } from "node:crypto";
import { eq, like } from "drizzle-orm";
import { db, pool, schema } from "../server/src/db.js";
import { actions } from "../server/src/actions.js";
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

const OWNER_TOKEN = `go-token-${randomBytes(8).toString("hex")}`;
const tag = `go-${Date.now() % 100000}`;
const ids = {
  gymA: 0,
  gymB: 0,
  accounts: [] as number[],
};
let ownerCreated = false;

async function cleanup() {
  // Borra todo lo de prueba (no toca cuentas reales).
  for (const id of ids.accounts) {
    await db.delete(schema.gymMembers).where(eq(schema.gymMembers.accountId, id));
    await db.delete(schema.memberships).where(eq(schema.memberships.accountId, id));
    await db.delete(schema.profiles).where(eq(schema.profiles.accountId, id));
    await db.delete(schema.sessions).where(eq(schema.sessions.accountId, id));
  }
  await db.delete(schema.accounts).where(like(schema.accounts.username, "go-%"));
  await db
    .delete(schema.accounts)
    .where(like(schema.accounts.username, "maria.garcia%"));
  await db.delete(schema.gyms).where(like(schema.gyms.name, "GO Test%"));
  await db.delete(schema.sessions).where(eq(schema.sessions.token, OWNER_TOKEN));
}

async function makeToken(accountId: number): Promise<string> {
  const token = `go-tok-${accountId}-${Date.now() % 100000}`;
  await db.insert(schema.sessions).values({
    accountId,
    token,
    lastSeenAt: new Date(),
  });
  return token;
}

async function main() {
  // Creador: se usa la cuenta 'salvador' si existe; si no, se crea
  // solo para la prueba y se borra al final.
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

  // 1. El creador crea dos gyms.
  const gymA = (
    (await actions.createGym({
      token: OWNER_TOKEN,
      name: `GO Test Gym A ${tag}`,
    })) as { gym: { id: number; name: string; code: string } }
  ).gym;
  const gymB = (
    (await actions.createGym({
      token: OWNER_TOKEN,
      name: `GO Test Gym B ${tag}`,
    })) as { gym: { id: number; name: string; code: string } }
  ).gym;
  ids.gymA = gymA.id;
  ids.gymB = gymB.id;
  check("creador crea dos gyms", gymA.id > 0 && gymB.id > 0);

  // 2. El creador asigna dueño al gym A; el dueño no existía antes.
  const setOwner = (await actions.setGymOwner({
    token: OWNER_TOKEN,
    gymId: gymA.id,
    username: `${tag}-dueno`,
    password: "dueno123",
  })) as { gymId: number; ownerUsername: string };
  check("creador asigna dueño al gym A", setOwner.ownerUsername === `${tag}-dueno`);
  const ownerA = (
    await db
      .select()
      .from(schema.accounts)
      .where(eq(schema.accounts.username, `${tag}-dueno`))
      .limit(1)
  )[0]!;
  ids.accounts.push(ownerA.id);
  const tokenA = await makeToken(ownerA.id);

  // 3. Solo el creador asigna dueños: un dueño no puede.
  await throws(
    "un dueño no puede asignar dueños",
    () =>
      actions.setGymOwner({
        token: tokenA,
        gymId: gymB.id,
        username: `${tag}-intruso`,
        password: "intruso123",
      }) as Promise<unknown>,
  );

  // 4. El dueño ve su gym en su estado; una cuenta normal no es dueña.
  const statusA = (await actions.getMyGymOwnerStatus({ token: tokenA })) as {
    isGymOwner: boolean;
    gym: { id: number; name: string } | null;
  };
  check(
    "el dueño ve su gym en su estado",
    statusA.isGymOwner === true && statusA.gym?.id === gymA.id,
  );
  const other = (
    await db
      .insert(schema.accounts)
      .values({ username: `${tag}-normal`, passwordHash: "prueba", passwordSalt: "prueba" })
      .returning()
  )[0]!;
  ids.accounts.push(other.id);
  const tokenNormal = await makeToken(other.id);
  const statusNormal = (await actions.getMyGymOwnerStatus({
    token: tokenNormal,
  })) as { isGymOwner: boolean; gym: unknown };
  check(
    "una cuenta normal no es dueña de ningún gym",
    statusNormal.isGymOwner === false && statusNormal.gym === null,
  );

  // 5. El gym paga a Salvador (30 días) para que sus clientes puedan entrar.
  const confirmed = (await actions.confirmGymPayment({
    token: OWNER_TOKEN,
    gymId: gymA.id,
    amount: 1990,
    reference: "",
    method: "transferencia",
  })) as { confirmed: boolean; activeUntil: string };
  check("pago del gym confirmado por el creador", confirmed.confirmed === true);

  // 6. El dueño agrega a María García: se le genera usuario y
  // contraseña (la contraseña es el código).
  const maria = (await actions.addGymMember({
    token: tokenA,
    firstName: "María",
    lastName: "García",
  })) as {
    accountId: number;
    userCode: string;
    firstName: string;
    lastName: string;
    username: string;
    password: string;
  };
  ids.accounts.push(maria.accountId);
  check(
    "al agregar a María se genera su usuario",
    maria.username === "maria.garcia",
  );
  check(
    "al agregar a María se genera su contraseña (código de 8)",
    /^[A-Z2-9]{8}$/.test(maria.password),
  );
  check(
    "la contraseña no es el usuario ni el nombre",
    maria.password !== maria.username && maria.password !== "maria.garcia",
  );

  // 7. María entra a la app con ese usuario y esa contraseña.
  const loginMaria = (await actions.login({
    username: maria.username,
    password: maria.password,
  })) as { token: string; username: string; membership: { active: boolean } };
  check(
    "María entra con su usuario y su contraseña",
    loginMaria.username === "maria.garcia",
  );

  // 8. Antes de marcar su pago, María no tiene acceso aunque el gym pagó.
  check(
    "sin marca de pago, María no tiene acceso",
    loginMaria.membership.active === false,
  );

  // 9. El dueño marca que María pagó: entra 30 días.
  const marked = (await actions.setGymMemberPaid({
    token: tokenA,
    memberAccountId: maria.accountId,
    paid: true,
  })) as { ok: boolean; paid: boolean; paidUntil: string | null };
  check("el dueño marca a María como pagada", marked.ok && marked.paid === true);
  const afterMark = (await actions.login({
    username: maria.username,
    password: maria.password,
  })) as {
    membership: { active: boolean; activeUntil: string | null };
  };
  const untilMs = afterMark.membership.activeUntil
    ? new Date(afterMark.membership.activeUntil).getTime() - Date.now()
    : 0;
  check(
    "al marcar pagado, María tiene acceso",
    afterMark.membership.active === true,
  );
  check(
    "el acceso marcado cubre unos 30 días",
    untilMs > 29 * 24 * 60 * 60 * 1000 && untilMs <= 30 * 24 * 60 * 60 * 1000,
  );

  // 10. El dueño le quita el acceso (no pagó): ya no entra por el gym.
  await actions.setGymMemberPaid({
    token: tokenA,
    memberAccountId: maria.accountId,
    paid: false,
  });
  const afterUnmark = (await actions.login({
    username: maria.username,
    password: maria.password,
  })) as { membership: { active: boolean } };
  check(
    "al quitar la marca, María pierde el acceso",
    afterUnmark.membership.active === false,
  );

  // 11. Si María paga su membresía por su cuenta, sigue entrando sin marca.
  await db
    .update(schema.memberships)
    .set({
      paymentStatus: "confirmado",
      activeUntil: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
    })
    .where(eq(schema.memberships.accountId, maria.accountId));
  const ownPaid = (await actions.login({
    username: maria.username,
    password: maria.password,
  })) as { membership: { active: boolean } };
  check(
    "con su propio pago, María entra aunque el gym no la marque",
    ownPaid.membership.active === true,
  );
  await db
    .update(schema.memberships)
    .set({ paymentStatus: "", activeUntil: null })
    .where(eq(schema.memberships.accountId, maria.accountId));

  // 12. Segunda María García: el usuario no se repite.
  const maria2 = (await actions.addGymMember({
    token: tokenA,
    firstName: "María",
    lastName: "García",
  })) as { accountId: number; username: string; password: string };
  ids.accounts.push(maria2.accountId);
  check(
    "segunda María García recibe usuario distinto",
    maria2.username === "maria.garcia2" && maria2.username !== maria.username,
  );

  // 13. Nombre corto: rechazado.
  await throws(
    "agregar cliente con nombre de 1 letra es rechazado",
    () =>
      actions.addGymMember({
        token: tokenA,
        firstName: "A",
        lastName: "García",
      }) as Promise<unknown>,
  );

  // 14. El dueño del gym B no ve ni mueve clientes del gym A.
  const setOwnerB = (await actions.setGymOwner({
    token: OWNER_TOKEN,
    gymId: gymB.id,
    username: `${tag}-dueno-b`,
    password: "dueno123",
  })) as { ownerUsername: string };
  check("creador asigna dueño al gym B", setOwnerB.ownerUsername === `${tag}-dueno-b`);
  const ownerB = (
    await db
      .select()
      .from(schema.accounts)
      .where(eq(schema.accounts.username, `${tag}-dueno-b`))
      .limit(1)
  )[0]!;
  ids.accounts.push(ownerB.id);
  const tokenB = await makeToken(ownerB.id);
  const listB = (await actions.listMyGymMembers({ token: tokenB })) as {
    gym: { id: number };
    members: { accountId: number }[];
  };
  check(
    "el dueño del gym B ve su gym vacío, no los clientes del A",
    listB.gym.id === gymB.id &&
      listB.members.every((m) => m.accountId !== maria.accountId),
  );
  await throws(
    "el dueño del gym B no puede marcar pago de un cliente del A",
    () =>
      actions.setGymMemberPaid({
        token: tokenB,
        memberAccountId: maria.accountId,
        paid: true,
      }) as Promise<unknown>,
  );
  await throws(
    "el dueño del gym B no puede cambiar la contraseña de un cliente del A",
    () =>
      actions.resetGymMemberPassword({
        token: tokenB,
        memberAccountId: maria.accountId,
      }) as Promise<unknown>,
  );

  // 15. La lista del dueño A muestra a sus clientes con su estado.
  const listA = (await actions.listMyGymMembers({ token: tokenA })) as {
    gym: { id: number; name: string };
    members: {
      accountId: number;
      firstName: string;
      lastName: string;
      username: string;
      paid: boolean;
      accessActive: boolean;
    }[];
  };
  const rowMaria = listA.members.find((m) => m.accountId === maria.accountId);
  check(
    "la lista del dueño A muestra a María sin acceso (marca quitada)",
    listA.gym.id === gymA.id &&
      rowMaria?.firstName === "María" &&
      rowMaria?.username === "maria.garcia" &&
      rowMaria?.paid === false &&
      rowMaria?.accessActive === false,
  );

  // 16. Nueva contraseña: la vieja ya no entra, la nueva sí.
  const reset = (await actions.resetGymMemberPassword({
    token: tokenA,
    memberAccountId: maria.accountId,
  })) as { username: string; password: string };
  check(
    "la contraseña nueva es distinta a la anterior",
    reset.password !== maria.password && /^[A-Z2-9]{8}$/.test(reset.password),
  );
  await throws(
    "con la contraseña vieja María ya no entra",
    () =>
      actions.login({
        username: maria.username,
        password: maria.password,
      }) as Promise<unknown>,
  );
  const loginNew = (await actions.login({
    username: maria.username,
    password: reset.password,
  })) as { username: string };
  check("con la contraseña nueva María sí entra", loginNew.username === "maria.garcia");

  // 17. El creador ve al dueño y a los clientes en su panel de gyms.
  const gyms = (await actions.listGyms({ token: OWNER_TOKEN })) as {
    gyms: {
      id: number;
      ownerUsername: string;
      members: { username: string; firstName: string; paid: boolean }[];
    }[];
  };
  const gA = gyms.gyms.find((g) => g.id === gymA.id);
  check(
    "el creador ve al dueño del gym A en su panel",
    gA?.ownerUsername === `${tag}-dueno`,
  );
  check(
    "el creador ve a María con su nombre en su panel",
    gA?.members.some(
      (m) => m.username === "maria.garcia" && m.firstName === "María",
    ) === true,
  );

  // 18. Socio viejo del código compartido (sin fila en gym_members):
  // sigue entrando mientras el gym esté activo.
  const legacy = (
    await db
      .insert(schema.accounts)
      .values({ username: `${tag}-viejo`, passwordHash: "prueba", passwordSalt: "prueba" })
      .returning()
  )[0]!;
  ids.accounts.push(legacy.id);
  await core.ensureMembership(legacy.id);
  await db
    .update(schema.memberships)
    .set({ gymId: gymA.id })
    .where(eq(schema.memberships.accountId, legacy.id));
  const legacyOut = await core.membershipOutFor(legacy.id);
  check(
    "el socio viejo del código compartido sigue con acceso",
    legacyOut.active === true,
  );

  // 19. Una cuenta normal no puede listar clientes de ningún gym.
  await throws(
    "una cuenta normal no puede listar clientes de gym",
    () => actions.listMyGymMembers({ token: tokenNormal }) as Promise<unknown>,
  );
  await throws(
    "una cuenta normal no puede agregar clientes de gym",
    () =>
      actions.addGymMember({
        token: tokenNormal,
        firstName: "Juan",
        lastName: "Pérez",
      }) as Promise<unknown>,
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
  if (ownerCreated) {
    await db.delete(schema.accounts).where(eq(schema.accounts.username, "salvador"));
  }
  await pool.end().catch(() => {});
}
process.exit(process.exitCode ?? 0);
