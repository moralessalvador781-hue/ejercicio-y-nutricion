// Pruebas del panel para nutriólogos: registro con cédula, código
// único, vínculo solo con código + aceptación del paciente, privacidad
// total, dieta del doctor solo con código, automática activa sin
// código y Excel con los pacientes.
// Uso: DATABASE_URL='postgres://root@/ejercicio_test?host=/var/run/postgresql' npx tsx scripts/test-nutritionists.ts
// Corre contra la base local de pruebas con datos con prefijo "nt-"
// y los borra al final (try/finally). La verificación de la cédula
// contra la SEP no llega desde la VM (el portal no responde), así que
// la prueba usa la verificación a mano por el creador, que es el
// respaldo previsto para ese caso.
import { randomBytes } from "node:crypto";
import { eq, like } from "drizzle-orm";
import { db, pool, schema } from "../server/src/db.js";
import { actions } from "../server/src/actions.js";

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

const OWNER_TOKEN = "nt-owner-token";
const tag = `nt-${Date.now() % 100000}`;
let ownerCreated = false;

async function cleanup() {
  const accs = await db
    .select({ id: schema.accounts.id })
    .from(schema.accounts)
    .where(like(schema.accounts.username, "nt-%"));
  const accIds = accs.map((a) => a.id);
  for (const id of accIds) {
    await db.delete(schema.memberships).where(eq(schema.memberships.accountId, id));
    await db.delete(schema.profiles).where(eq(schema.profiles.accountId, id));
    await db.delete(schema.evaluations).where(eq(schema.evaluations.accountId, id));
    await db.delete(schema.workoutLogs).where(eq(schema.workoutLogs.accountId, id));
    await db.delete(schema.foodLogs).where(eq(schema.foodLogs.accountId, id));
    await db.delete(schema.patientNutritionistLinks).where(eq(schema.patientNutritionistLinks.patientAccountId, id));
    await db.delete(schema.doctorDiets).where(eq(schema.doctorDiets.patientAccountId, id));
    await db.delete(schema.nutritionists).where(eq(schema.nutritionists.accountId, id));
  }
  await db.delete(schema.accounts).where(like(schema.accounts.username, "nt-%"));
  await db.delete(schema.sessions).where(eq(schema.sessions.token, OWNER_TOKEN));
}

async function makePatient(username: string) {
  const acc = (
    await db
      .insert(schema.accounts)
      .values({ username, passwordHash: "prueba", passwordSalt: "prueba" })
      .returning()
  )[0]!;
  await db.insert(schema.profiles).values({
    accountId: acc.id,
    name: `Paciente ${username}`,
    sex: "femenino",
    age: 30,
    weightKg: 70,
    heightCm: 165,
    goal: "bajar_grasa",
    level: "principiante",
    place: "casa",
    daysPerWeek: 3,
  });
  const token = randomBytes(16).toString("hex");
  await db.insert(schema.sessions).values({
    accountId: acc.id,
    token,
    lastSeenAt: new Date(),
  });
  return { id: acc.id, username, token };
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

  // 1. Registro con cédula inválida: rechazado.
  await throws(
    "registro con cédula de 6 dígitos rechazado",
    () =>
      actions.registerNutritionist({
        username: `${tag}-a`,
        password: "secreta1",
        name: "Nutrióloga A Prueba",
        email: `${tag}-a@example.com`,
        cedula: "123456",
      }) as Promise<unknown>,
  );
  await throws(
    "registro con cédula con letras rechazado",
    () =>
      actions.registerNutritionist({
        username: `${tag}-a`,
        password: "secreta1",
        name: "Nutrióloga A Prueba",
        email: `${tag}-a@example.com`,
        cedula: "12345A7",
      }) as Promise<unknown>,
  );

  // 2. Registro válido de la nutrióloga A.
  const regA = (await actions.registerNutritionist({
    username: `${tag}-a`,
    password: "secreta1",
    name: "Nutrióloga A Prueba",
    email: `${tag}-a@example.com`,
    cedula: "1234567",
  })) as { token: string; username: string; message: string };
  check("nutrióloga A registrada con token", !!regA.token);
  const accA = (
    await db
      .select()
      .from(schema.accounts)
      .where(eq(schema.accounts.username, `${tag}-a`))
      .limit(1)
  )[0]!;
  const nutA = (
    await db
      .select()
      .from(schema.nutritionists)
      .where(eq(schema.nutritionists.accountId, accA.id))
      .limit(1)
  )[0]!;
  check("nutrióloga A nace pendiente", nutA.status === "pendiente");
  check(
    "nutrióloga A nace sin código",
    nutA.code === null || nutA.code === undefined,
  );

  // 3. Cédula duplicada: rechazada.
  await throws(
    "registro con cédula ya registrada rechazado",
    () =>
      actions.registerNutritionist({
        username: `${tag}-a2`,
        password: "secreta1",
        name: "Otra Nutrióloga",
        email: `${tag}-a2@example.com`,
        cedula: "1234567",
      }) as Promise<unknown>,
  );

  // 4. Aprobar sin cédula verificada: rechazado.
  await throws(
    "aprobar sin cédula verificada rechazado",
    () =>
      actions.approveNutritionist({
        token: OWNER_TOKEN,
        nutritionistId: nutA.id,
      }) as Promise<unknown>,
  );

  // 5. Verificación a mano por el creador y aprobación.
  const verified = (await actions.verifyCedulaManual({
    token: OWNER_TOKEN,
    nutritionistId: nutA.id,
  })) as { cedulaStatus: string };
  check("cédula verificada a mano", verified.cedulaStatus === "manual");
  const approvedA = (await actions.approveNutritionist({
    token: OWNER_TOKEN,
    nutritionistId: nutA.id,
  })) as { ok: boolean; code: string };
  check("nutrióloga A aprobada", approvedA.ok === true);
  check(
    "nutrióloga A recibe código NUT-XXXXXX",
    /^NUT-[A-Z2-9]{6}$/.test(approvedA.code),
  );
  const codeA = approvedA.code;

  // 6. Nutrióloga B, aprobada también (para probar la privacidad).
  await actions.registerNutritionist({
    username: `${tag}-b`,
    password: "secreta1",
    name: "Nutrióloga B Prueba",
    email: `${tag}-b@example.com`,
    cedula: "7654321",
  });
  const accB = (
    await db
      .select()
      .from(schema.accounts)
      .where(eq(schema.accounts.username, `${tag}-b`))
      .limit(1)
  )[0]!;
  const nutB = (
    await db
      .select()
      .from(schema.nutritionists)
      .where(eq(schema.nutritionists.accountId, accB.id))
      .limit(1)
  )[0]!;
  await actions.verifyCedulaManual({
    token: OWNER_TOKEN,
    nutritionistId: nutB.id,
  });
  const approvedB = (await actions.approveNutritionist({
    token: OWNER_TOKEN,
    nutritionistId: nutB.id,
  })) as { code: string };
  const codeB = approvedB.code;
  check("nutrióloga B aprobada con código distinto", codeB !== codeA);

  // 7. Pacientes de prueba.
  const p1 = await makePatient(`${tag}-p1`);
  const p2 = await makePatient(`${tag}-p2`);

  // 8. Vínculo solo con código + aceptación del paciente.
  await throws(
    "ligar sin aceptar compartir rechazado",
    () =>
      actions.linkNutritionistCode({
        token: p1.token,
        code: codeA,
        accept: false,
      }) as Promise<unknown>,
  );
  await throws(
    "ligar con código inexistente rechazado",
    () =>
      actions.linkNutritionistCode({
        token: p1.token,
        code: "NUT-ZZZZZZ",
        accept: true,
      }) as Promise<unknown>,
  );
  const linked = (await actions.linkNutritionistCode({
    token: p1.token,
    code: codeA,
    accept: true,
  })) as { nutritionistName: string };
  check("paciente 1 ligado con código + aceptación", !!linked.nutritionistName);

  // 9. Sin código, la automática está activa.
  const dietP2 = (await actions.getDoctorDiet({ token: p2.token })) as {
    diet: unknown;
    dietSource: string;
    hasDoctorDiet: boolean;
  };
  check("sin código: dieta del doctor nula", dietP2.diet === null);
  check("sin código: fuente automática", dietP2.dietSource === "automatica");
  check("sin código: no hay dieta del doctor", dietP2.hasDoctorDiet === false);
  await throws(
    "sin código no se puede elegir la dieta del doctor",
    () =>
      actions.setDietSource({
        token: p2.token,
        nutritionistId: nutA.id,
        source: "doctor",
      }) as Promise<unknown>,
  );

  // 10. Privacidad: B no ve pacientes de A.
  const listB = (await actions.listMyPatients({ token: regA.token })) as {
    patients: { accountId: number; username: string }[];
  };
  void listB;
  const tokenB = (
    await db
      .select()
      .from(schema.sessions)
      .where(eq(schema.sessions.accountId, nutB.accountId))
      .limit(1)
  )[0]!.token;
  const patientsB = (await actions.listMyPatients({ token: tokenB })) as {
    patients: unknown[];
  };
  check("nutrióloga B no ve pacientes de A", patientsB.patients.length === 0);
  await throws(
    "nutrióloga B no puede ver el seguimiento del paciente de A",
    () =>
      actions.getPatientFollowup({
        token: tokenB,
        patientAccountId: p1.id,
      }) as Promise<unknown>,
  );
  await throws(
    "nutrióloga B no puede hacerle dieta al paciente de A",
    () =>
      actions.saveDoctorDiet({
        token: tokenB,
        patientAccountId: p1.id,
        diet: {
          meals: [
            {
              name: "Desayuno",
              calories: 600,
              proteinG: 30,
              options: ["Huevo — 2 piezas (140 kcal)", "Avena — 1 taza (460 kcal)"],
            },
          ],
          calories: 600,
          proteinG: 30,
        },
      }) as Promise<unknown>,
  );

  // 11. A sí ve a su paciente, con los datos del Excel.
  // Sin pago confirmado, el progreso del paciente se oculta (el
  // cobro por paciente: $119 al mes, confirmado por el creador); con
  // el pago confirmado, los datos del Excel aparecen.
  const patientsAUnpaid = (await actions.listMyPatients({
    token: regA.token,
  })) as {
    patients: {
      accountId: number;
      username: string;
      dietSource: string;
      weightKg: number | null;
      waterLiters: number | null;
    }[];
  };
  check(
    "nutrióloga A ve 1 paciente",
    patientsAUnpaid.patients.length === 1,
  );
  check(
    "nutrióloga A ve al paciente 1, no al 2",
    patientsAUnpaid.patients[0]?.username === p1.username,
  );
  check(
    "sin pago: el peso del paciente se oculta",
    patientsAUnpaid.patients[0]?.weightKg === null,
  );
  check(
    "Excel: la dieta que ve es la automática",
    patientsAUnpaid.patients[0]?.dietSource === "automatica",
  );
  await actions.confirmNutritionistPatientPayment({
    token: OWNER_TOKEN,
    nutritionistId: nutA.id,
    patientAccountId: p1.id,
  });
  const patientsA = (await actions.listMyPatients({ token: regA.token })) as {
    patients: {
      accountId: number;
      username: string;
      name: string;
      dietSource: string;
      weightKg: number;
      waterLiters: number | null;
    }[];
  };
  check(
    "Excel: con pago, el paciente trae usuario, peso y agua",
    !!patientsA.patients[0] &&
      typeof patientsA.patients[0].weightKg === "number" &&
      typeof patientsA.patients[0].waterLiters === "number",
  );

  // 12. La dieta del doctor solo existe con código: A la guarda.
  const saved = (await actions.saveDoctorDiet({
    token: regA.token,
    patientAccountId: p1.id,
    diet: {
      meals: [
        {
          name: "Desayuno",
          calories: 220,
          proteinG: 14,
          options: [
            "Huevo — 2 piezas (140 kcal)",
            "Pan integral — 1 pieza (80 kcal)",
          ],
        },
        {
          name: "Comida",
          calories: 300,
          proteinG: 35,
          options: [
            "Pollo — 150 g (250 kcal)",
            "Tortilla — 1 pieza (50 kcal)",
          ],
        },
      ],
      calories: 520,
      proteinG: 49,
      notes: "Sin sal.",
    },
  })) as { ok: boolean; dietId: number };
  check("nutrióloga A guarda la dieta del doctor", saved.ok === true);
  const docDiet = (await actions.getDoctorDietForPatient({
    token: regA.token,
    patientAccountId: p1.id,
  })) as { diet: { meals: { name: string; options: string[] }[] } | null };
  check("la dieta del doctor quedó guardada", !!docDiet.diet);
  check(
    "la dieta guardada trae las comidas",
    !!docDiet.diet && docDiet.diet.meals.length === 2,
  );

  // 13. El paciente elige ver la dieta del doctor: manda sobre la automática.
  const before = (await actions.getDoctorDiet({ token: p1.token })) as {
    diet: unknown;
    dietSource: string;
    hasDoctorDiet: boolean;
  };
  check(
    "antes de elegir: la automática sigue activa",
    before.dietSource === "automatica" && before.diet === null,
  );
  check("antes de elegir: ya hay dieta del doctor", before.hasDoctorDiet === true);
  await actions.setDietSource({
    token: p1.token,
    nutritionistId: nutA.id,
    source: "doctor",
  });
  const after = (await actions.getDoctorDiet({ token: p1.token })) as {
    diet: { calories: number; meals: unknown[] } | null;
    dietSource: string;
  };
  check("al elegir doctor: la dieta del doctor se activa", after.dietSource === "doctor");
  check(
    "al elegir doctor: se ve la dieta del doctor",
    !!after.diet && after.diet.meals.length === 2,
  );
  const patientsA2 = (await actions.listMyPatients({ token: regA.token })) as {
    patients: { dietSource: string }[];
  };
  check(
    "Excel: la dieta que ve ya es la del doctor",
    patientsA2.patients[0]?.dietSource === "doctor",
  );

  // 14. Quitar el vínculo: el nutriólogo ya no ve nada.
  await actions.unlinkNutritionist({ token: p1.token, nutritionistId: nutA.id });
  const myNut = (await actions.getMyNutritionist({ token: p1.token })) as {
    links: unknown[];
  };
  check("tras quitar el vínculo: sin vínculos", myNut.links.length === 0);
  const patientsA3 = (await actions.listMyPatients({ token: regA.token })) as {
    patients: unknown[];
  };
  check("tras quitar el vínculo: A ya no ve al paciente", patientsA3.patients.length === 0);
  await throws(
    "tras quitar el vínculo: A ya no ve su seguimiento",
    () =>
      actions.getPatientFollowup({
        token: regA.token,
        patientAccountId: p1.id,
      }) as Promise<unknown>,
  );
  const dietAfterUnlink = (await actions.getDoctorDiet({ token: p1.token })) as {
    diet: unknown;
    dietSource: string;
  };
  check(
    "tras quitar el vínculo: vuelve la automática",
    dietAfterUnlink.diet === null && dietAfterUnlink.dietSource === "automatica",
  );

  // 15. Solo el creador aprueba: un paciente no puede.
  await throws(
    "un paciente no puede aprobar nutriólogos",
    () =>
      actions.approveNutritionist({
        token: p2.token,
        nutritionistId: nutB.id,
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
