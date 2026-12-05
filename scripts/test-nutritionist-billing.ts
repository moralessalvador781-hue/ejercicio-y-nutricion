// Pruebas del cobro por paciente, el membrete y el QR de entrada del
// panel de nutriólogos.
// Uso: DATABASE_URL=<redacted>
// Corre contra la base local de pruebas con datos con prefijo "nb-"
// y los borra al final (try/finally).
//
// Cobro: $119 al mes por paciente, confirmado por el creador; sin
// pago confirmado, el paciente pierde la dieta del doctor y el
// vínculo; el QR de entrada tampoco abre la puerta. Nadie queda
// gratis solo: solo el creador marca gratis de por vida, a mano.
// Membrete: el nutriólogo sube su imagen (JPEG); sale en el PDF y en
// la dieta digital de sus pacientes; nadie ve el de otro.
// QR: cada dieta nueva lleva su QR ("Escanea para entrar") con el
// usuario y el código del paciente; el código viejo deja de entrar
// al regenerarse.
import { randomBytes } from "node:crypto";
import { eq, like } from "drizzle-orm";
import { db, pool, schema } from "../server/src/db.js";
import { actions } from "../server/src/actions.js";
import { markExpiredNutritionistPayments } from "../server/src/payments-sweep.js";
import { qrLoginUrl, qrModules } from "../client/src/qr.js";
import {
  buildPdf,
  dataUrlToJpegBytes,
  jpegDimensions,
} from "../client/src/pdf.js";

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

const OWNER_TOKEN = "nb-creador-token-prueba";
const PW = "Prueba-1234";
const tag = `nb-${Date.now() % 100000}`;
let ownerCreated = false;

// JPEG mínimo de 1x1 (blanco) para probar el membrete y el PDF.
const TINY_JPEG =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////2wBDAf//////////////////////////////////////////////////////////////////////////////////////wAARCAABAAEDASIAAhEBAxEB/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/xAAUAQEAAAAAAAAAAAAAAAAAAAAA/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8AvwH/2Q==";

const DIET = {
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
};

async function cleanup() {
  const accs = await db
    .select({ id: schema.accounts.id })
    .from(schema.accounts)
    .where(like(schema.accounts.username, "nb-%"));
  const accIds = accs.map((a) => a.id);
  const nuts = await db
    .select({ id: schema.nutritionists.id })
    .from(schema.nutritionists)
    .where(
      like(schema.nutritionists.email, "nb-%@example.com"),
    );
  const nutIds = nuts.map((n) => n.id);
  for (const id of nutIds) {
    await db
      .delete(schema.nutritionistPatientPayments)
      .where(eq(schema.nutritionistPatientPayments.nutritionistId, id));
  }
  for (const id of accIds) {
    await db
      .delete(schema.patientQrCredentials)
      .where(eq(schema.patientQrCredentials.accountId, id));
    await db
      .delete(schema.patientNutritionistLinks)
      .where(eq(schema.patientNutritionistLinks.patientAccountId, id));
    await db
      .delete(schema.doctorDiets)
      .where(eq(schema.doctorDiets.patientAccountId, id));
    await db.delete(schema.memberships).where(eq(schema.memberships.accountId, id));
    await db.delete(schema.profiles).where(eq(schema.profiles.accountId, id));
    await db.delete(schema.evaluations).where(eq(schema.evaluations.accountId, id));
    await db.delete(schema.workoutLogs).where(eq(schema.workoutLogs.accountId, id));
    await db.delete(schema.foodLogs).where(eq(schema.foodLogs.accountId, id));
    await db.delete(schema.sessions).where(eq(schema.sessions.accountId, id));
    await db.delete(schema.nutritionists).where(eq(schema.nutritionists.accountId, id));
  }
  await db.delete(schema.accessCodes).where(like(schema.accessCodes.email, "nb-%"));
  await db.delete(schema.accounts).where(like(schema.accounts.username, "nb-%"));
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

async function makeNutritionist(username: string, cedula: string) {
  const reg = (await actions.registerNutritionist({
    username,
    password: PW,
    name: `Nutrióloga ${username}`,
    email: `${username}@example.com`,
    cedula,
  })) as { token: string };
  const acc = (
    await db
      .select()
      .from(schema.accounts)
      .where(eq(schema.accounts.username, username))
      .limit(1)
  )[0]!;
  const nut = (
    await db
      .select()
      .from(schema.nutritionists)
      .where(eq(schema.nutritionists.accountId, acc.id))
      .limit(1)
  )[0]!;
  await actions.verifyCedulaManual({
    token: OWNER_TOKEN,
    nutritionistId: nut.id,
  });
  const approved = (await actions.approveNutritionist({
    token: OWNER_TOKEN,
    nutritionistId: nut.id,
  })) as { ok: boolean; code: string };
  return { accountId: acc.id, nutId: nut.id, token: reg.token, code: approved.code };
}

type StatusOut = {
  freeForever: boolean;
  monthlyTotal: number;
  priceMxn: number;
  paidCount: number;
  overdueCount: number;
  hasLetterhead: boolean;
  letterhead: string | null;
};
type PatientOut = {
  accountId: number;
  username: string;
  paid: boolean;
  paymentStatus: string;
  paidUntil: string | null;
};

async function main() {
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

  // 1. Dos nutriólogas aprobadas (A y B, para probar la privacidad).
  const nutA = await makeNutritionist(`${tag}-a`, "1234567");
  const nutB = await makeNutritionist(`${tag}-b`, "7654321");
  check("nutrióloga A aprobada con código NUT-", /^NUT-[A-Z2-9]{6}$/.test(nutA.code));
  check("nutrióloga B aprobada con código NUT-", /^NUT-[A-Z2-9]{6}$/.test(nutB.code));

  // 2. Nadie queda gratis solo: A nace sin gratis y debe $0 porque
  // todavía no tiene pacientes.
  const statusA0 = (await actions.getMyNutritionistStatus({
    token: nutA.token,
  })) as StatusOut;
  check("nutrióloga A nace sin gratis de por vida", statusA0.freeForever === false);
  check("precio por paciente $119", statusA0.priceMxn === 119);
  check("sin pacientes debe $0", statusA0.monthlyTotal === 0);

  // 3. Pacientes ligados con código + aceptación.
  const p1 = await makePatient(`${tag}-p1`);
  const p2 = await makePatient(`${tag}-p2`);
  await actions.linkNutritionistCode({
    token: p1.token,
    code: nutA.code,
    accept: true,
  });
  await actions.linkNutritionistCode({
    token: p2.token,
    code: nutA.code,
    accept: true,
  });
  const statusA1 = (await actions.getMyNutritionistStatus({
    token: nutA.token,
  })) as StatusOut;
  check(
    "con 2 pacientes sin pagar debe $238",
    statusA1.monthlyTotal === 238,
    `(dio ${statusA1.monthlyTotal})`,
  );
  check("con 2 sin pagar: 0 pagados", statusA1.paidCount === 0);
  check("con 2 sin pagar: 2 vencidos", statusA1.overdueCount === 2);

  // 4. Sin pago confirmado: el paciente pierde la dieta del doctor.
  const listA0 = (await actions.listMyPatients({ token: nutA.token })) as {
    patients: PatientOut[];
  };
  check(
    "sin pago: el paciente se ve sin pagar",
    listA0.patients.find((p) => p.accountId === p1.id)?.paid === false,
  );
  await throws(
    "sin pago no se puede guardar dieta del doctor",
    () =>
      actions.saveDoctorDiet({
        token: nutA.token,
        patientAccountId: p1.id,
        diet: DIET,
      }) as Promise<unknown>,
  );
  await throws(
    "sin pago no se pueden guardar notas de la cita",
    () =>
      actions.savePatientNotes({
        token: nutA.token,
        patientAccountId: p1.id,
        notes: "Primera cita.",
      }) as Promise<unknown>,
  );
  const dietP1Unpaid = (await actions.getDoctorDiet({ token: p1.token })) as {
    diet: unknown;
    dietSource: string;
  };
  check("sin pago: dieta del doctor nula", dietP1Unpaid.diet === null);
  check(
    "sin pago: fuente automática",
    dietP1Unpaid.dietSource === "automatica",
  );

  // 5. Solo el creador confirma el pago.
  await throws(
    "la nutrióloga no puede confirmar su propio pago",
    () =>
      actions.confirmNutritionistPatientPayment({
        token: nutA.token,
        nutritionistId: nutA.nutId,
        patientAccountId: p1.id,
      }) as Promise<unknown>,
  );
  await throws(
    "el paciente no puede confirmar su propio pago",
    () =>
      actions.confirmNutritionistPatientPayment({
        token: p1.token,
        nutritionistId: nutA.nutId,
        patientAccountId: p1.id,
      }) as Promise<unknown>,
  );

  // 6. El creador confirma el pago de p1: activo 30 días.
  const confirmed = (await actions.confirmNutritionistPatientPayment({
    token: OWNER_TOKEN,
    nutritionistId: nutA.nutId,
    patientAccountId: p1.id,
    method: "Transferencia",
  })) as { ok: boolean; paidUntil: string; amountMxn: number };
  check("pago confirmado por el creador", confirmed.ok === true);
  check("pago confirmado por $119", confirmed.amountMxn === 119);
  const until = new Date(confirmed.paidUntil).getTime() - Date.now();
  check(
    "pago activo unos 30 días",
    until > 29 * 24 * 60 * 60 * 1000 && until <= 30 * 24 * 60 * 60 * 1000 + 60000,
    `(dio ${Math.round(until / 86400000)} días)`,
  );
  const listA1 = (await actions.listMyPatients({ token: nutA.token })) as {
    patients: PatientOut[];
    monthlyTotal: number;
    paidCount: number;
    overdueCount: number;
  };
  check(
    "tras confirmar p1: p1 pagado",
    listA1.patients.find((p) => p.accountId === p1.id)?.paid === true,
  );
  check(
    "tras confirmar p1: p2 sigue sin pagar",
    listA1.patients.find((p) => p.accountId === p2.id)?.paid === false,
  );
  check("tras confirmar p1: debe $119 (solo p2)", listA1.monthlyTotal === 119);
  check("tras confirmar p1: 1 pagado", listA1.paidCount === 1);
  check("tras confirmar p1: 1 sin pagar", listA1.overdueCount === 1);
  const myNutP1 = (await actions.getMyNutritionist({ token: p1.token })) as {
    links: { paymentActive: boolean }[];
  };
  check(
    "el paciente ve su pago activo",
    myNutP1.links[0]?.paymentActive === true,
  );

  // 7. Con pago: dieta del doctor + notas + QR.
  const saved = (await actions.saveDoctorDiet({
    token: nutA.token,
    patientAccountId: p1.id,
    diet: DIET,
  })) as { ok: boolean; qr: { username: string; code: string } };
  check("dieta del doctor guardada con pago", saved.ok === true);
  check(
    "la dieta nueva trae su QR con el usuario del paciente",
    saved.qr.username === p1.username && /^[A-Z2-9]{10}$/.test(saved.qr.code),
    `(dio ${saved.qr.username}/${saved.qr.code})`,
  );
  const dietP1 = (await actions.getDoctorDiet({ token: p1.token })) as {
    diet: { calories: number } | null;
    dietSource: string;
    hasDoctorDiet: boolean;
    letterhead: string | null;
    qr: { username: string; code: string } | null;
  };
  check("con pago: hay dieta del doctor guardada", dietP1.hasDoctorDiet === true);
  check(
    "antes de elegir: sigue la automática",
    dietP1.diet === null && dietP1.dietSource === "automatica",
  );
  // El paciente elige ver la dieta del doctor: manda sobre la automática.
  await actions.setDietSource({
    token: p1.token,
    nutritionistId: nutA.nutId,
    source: "doctor",
  });
  const dietP1b = (await actions.getDoctorDiet({ token: p1.token })) as {
    diet: { calories: number } | null;
    dietSource: string;
    letterhead: string | null;
    qr: { username: string; code: string } | null;
  };
  check("al elegir doctor: el paciente ve la dieta del doctor", dietP1b.diet?.calories === 600);
  check("al elegir doctor: fuente doctor", dietP1b.dietSource === "doctor");
  check(
    "al elegir doctor: la dieta trae el mismo QR",
    dietP1b.qr?.code === saved.qr.code,
  );
  check("sin membrete todavía: letra nula", dietP1b.letterhead === null);
  await actions.savePatientNotes({
    token: nutA.token,
    patientAccountId: p1.id,
    notes: "Bajó 1 kg, sigue igual la dieta.",
  });
  const followup = (await actions.getPatientFollowup({
    token: nutA.token,
    patientAccountId: p1.id,
  })) as { notes: string };
  check("notas de la cita guardadas", followup.notes === "Bajó 1 kg, sigue igual la dieta.");

  // 8. QR: entra cuando el paciente está activo.
  const url = qrLoginUrl(saved.qr.username, saved.qr.code);
  check(
    "la URL del QR abre la app con usuario y código",
    url.includes("/?qr=1&u=") && url.includes(`u=${encodeURIComponent(p1.username)}`),
  );
  const modules = qrModules(url);
  check("el QR es una matriz cuadrada", modules.length > 0 && modules.length === modules[0]?.length);
  check(
    "el QR trae su esquina de búsqueda (finder)",
    modules[0]?.[0] === true && modules[0]?.[6] === true && modules[0]?.[7] === false,
  );
  const qrLogin = (await actions.loginWithQrCode({
    username: p1.username,
    code: saved.qr.code,
  })) as { token: string; username: string; membership: { active: boolean } };
  check("el QR entra con el paciente activo", !!qrLogin.token && qrLogin.username === p1.username);
  check("el QR entra con acceso activo", qrLogin.membership.active === true);
  await throws(
    "QR con código equivocado no entra",
    () =>
      actions.loginWithQrCode({
        username: p1.username,
        code: "ZZZZZZZZZZ",
      }) as Promise<unknown>,
  );

  // 9. Al regenerar el código, el QR viejo ya no entra.
  const regen = (await actions.regeneratePatientQrCode({
    token: nutA.token,
    patientAccountId: p1.id,
  })) as { username: string; code: string };
  check("código nuevo distinto al viejo", regen.code !== saved.qr.code);
  await throws(
    "el QR viejo ya no entra tras regenerar",
    () =>
      actions.loginWithQrCode({
        username: p1.username,
        code: saved.qr.code,
      }) as Promise<unknown>,
  );
  const qrLogin2 = (await actions.loginWithQrCode({
    username: p1.username,
    code: regen.code,
  })) as { token: string };
  check("el QR nuevo sí entra", !!qrLogin2.token);

  // 10. Membrete: se guarda, sale en la dieta digital y en el PDF;
  // nadie ve el de otro.
  const setHead = (await actions.setNutritionistLetterhead({
    token: nutA.token,
    image: TINY_JPEG,
  })) as { ok: boolean; hasLetterhead: boolean };
  check("membrete guardado", setHead.ok === true && setHead.hasLetterhead === true);
  const statusA2 = (await actions.getMyNutritionistStatus({
    token: nutA.token,
  })) as StatusOut;
  check("su panel dice que tiene membrete", statusA2.hasLetterhead === true);
  check("su panel devuelve su membrete", statusA2.letterhead === TINY_JPEG);
  const dietP1Head = (await actions.getDoctorDiet({ token: p1.token })) as {
    letterhead: string | null;
  };
  check(
    "la dieta digital del paciente trae el membrete",
    dietP1Head.letterhead === TINY_JPEG,
  );
  await throws(
    "membrete en PNG rechazado (solo JPEG)",
    () =>
      actions.setNutritionistLetterhead({
        token: nutA.token,
        image: "data:image/png;base64,iVBORw0KGgo=",
      }) as Promise<unknown>,
  );
  // B sube su propio membrete (otro JPEG de 1x1 distinto): A no lo ve.
  const otherJpeg = TINY_JPEG.replace("AvwH", "BvwH");
  await actions.setNutritionistLetterhead({ token: nutB.token, image: otherJpeg });
  const statusB = (await actions.getMyNutritionistStatus({
    token: nutB.token,
  })) as StatusOut;
  check("B tiene su propio membrete", statusB.letterhead === otherJpeg);
  const statusA3 = (await actions.getMyNutritionistStatus({
    token: nutA.token,
  })) as StatusOut;
  check("el membrete de A no cambió por el de B", statusA3.letterhead === TINY_JPEG);
  const dietP1Head2 = (await actions.getDoctorDiet({ token: p1.token })) as {
    letterhead: string | null;
  };
  check(
    "el paciente de A sigue viendo el membrete de A",
    dietP1Head2.letterhead === TINY_JPEG,
  );
  // El PDF con membrete + QR: bytes de PDF, con imagen y rectángulos.
  const jpegBytes = dataUrlToJpegBytes(TINY_JPEG);
  const dims = jpegBytes ? jpegDimensions(jpegBytes) : null;
  check("el membrete es un JPEG válido de 1x1", dims?.width === 1 && dims?.height === 1);
  const pdfBytes = buildPdf(
    [
      { image: { jpeg: jpegBytes!, width: 1, height: 1 }, height: 110, gapBefore: 0 },
      { text: "Escanea para entrar", size: 14, bold: true },
      { qr: { modules: qrModules(url) }, size: 150, gapBefore: 8 },
    ],
    "Ejercicio y Nutrición — Mi dieta del doctor",
  );
  const pdfText = Buffer.from(pdfBytes).toString("latin1");
  check("el PDF empieza como PDF", pdfText.startsWith("%PDF-"));
  check("el PDF trae la imagen del membrete", pdfText.includes("/XObject") && pdfText.includes("/DCTDecode"));
  check("el PDF trae el QR dibujado", pdfText.includes("re f") || pdfText.includes(" re\n"));

  // 11. Privacidad: B no ve pacientes ni pagos de A.
  const listB = (await actions.listMyPatients({ token: nutB.token })) as {
    patients: PatientOut[];
  };
  check("B no ve al paciente de A", listB.patients.length === 0);
  await throws(
    "B no puede guardar dieta al paciente de A",
    () =>
      actions.saveDoctorDiet({
        token: nutB.token,
        patientAccountId: p1.id,
        diet: DIET,
      }) as Promise<unknown>,
  );
  await throws(
    "B no puede ver la bitácora del paciente de A",
    () =>
      actions.getPatientFollowup({
        token: nutB.token,
        patientAccountId: p1.id,
      }) as Promise<unknown>,
  );
  await throws(
    "B no puede confirmar el pago del paciente de A",
    () =>
      actions.confirmNutritionistPatientPayment({
        token: OWNER_TOKEN,
        nutritionistId: nutB.nutId,
        patientAccountId: p1.id,
      }) as Promise<unknown>,
  );

  // 12. El creador ve el cobro por nutriólogo.
  const apps = (await actions.listNutritionistApplications({
    token: OWNER_TOKEN,
  })) as {
    nutritionists: {
      id: number;
      patientsPaid: number;
      patientsOverdue: number;
      monthlyTotal: number;
      freeForever: boolean;
      patients: PatientOut[];
    }[];
  };
  const appA = apps.nutritionists.find((n) => n.id === nutA.nutId);
  check("el creador ve a A con 1 pagado", appA?.patientsPaid === 1);
  check("el creador ve a A con 1 sin pagar", appA?.patientsOverdue === 1);
  check("el creador ve que A debe $119", appA?.monthlyTotal === 119);
  check("el creador ve que A no es gratis", appA?.freeForever === false);
  const appB = apps.nutritionists.find((n) => n.id === nutB.nutId);
  check("el creador ve a B sin pacientes", appB?.patients.length === 0);

  // 13. Pago vencido: el QR no entra y la dieta del doctor se apaga.
  const linkRow = (
    await db
      .select()
      .from(schema.patientNutritionistLinks)
      .where(eq(schema.patientNutritionistLinks.patientAccountId, p1.id))
      .limit(1)
  )[0]!;
  await db
    .update(schema.patientNutritionistLinks)
    .set({ paidUntil: new Date(Date.now() - 24 * 60 * 60 * 1000) })
    .where(eq(schema.patientNutritionistLinks.id, linkRow.id));
  const marked = await markExpiredNutritionistPayments();
  check("el barrido marca el pago vencido", marked >= 1);
  const listA2 = (await actions.listMyPatients({ token: nutA.token })) as {
    patients: PatientOut[];
  };
  const p1Row = listA2.patients.find((p) => p.accountId === p1.id);
  check("vencido: el paciente se ve sin pagar", p1Row?.paid === false);
  check("vencido: etiqueta vencido", p1Row?.paymentStatus === "vencido");
  await throws(
    "vencido: el QR ya no entra",
    () =>
      actions.loginWithQrCode({
        username: p1.username,
        code: regen.code,
      }) as Promise<unknown>,
  );
  const dietP1Expired = (await actions.getDoctorDiet({ token: p1.token })) as {
    diet: unknown;
    dietSource: string;
  };
  check("vencido: dieta del doctor apagada", dietP1Expired.diet === null);
  check("vencido: vuelve la automática", dietP1Expired.dietSource === "automatica");
  const statusA4 = (await actions.getMyNutritionistStatus({
    token: nutA.token,
  })) as StatusOut;
  check("vencido: vuelve a deber $238", statusA4.monthlyTotal === 238);
  // Al volver a confirmar, todo vuelve.
  await actions.confirmNutritionistPatientPayment({
    token: OWNER_TOKEN,
    nutritionistId: nutA.nutId,
    patientAccountId: p1.id,
  });
  const qrLogin3 = (await actions.loginWithQrCode({
    username: p1.username,
    code: regen.code,
  })) as { token: string };
  check("al pagar de nuevo: el QR vuelve a entrar", !!qrLogin3.token);

  // 14. Gratis de por vida solo lo marca el creador, a mano.
  await throws(
    "la nutrióloga no se puede marcar gratis sola",
    () =>
      actions.setNutritionistFreeForever({
        token: nutA.token,
        nutritionistId: nutA.nutId,
        free: true,
      }) as Promise<unknown>,
  );
  const freeSet = (await actions.setNutritionistFreeForever({
    token: OWNER_TOKEN,
    nutritionistId: nutA.nutId,
    free: true,
  })) as { ok: boolean; freeForever: boolean };
  check("el creador marca gratis de por vida", freeSet.freeForever === true);
  const statusA5 = (await actions.getMyNutritionistStatus({
    token: nutA.token,
  })) as StatusOut;
  check("gratis: debe $0 aunque tenga pacientes", statusA5.monthlyTotal === 0);
  const listA3 = (await actions.listMyPatients({ token: nutA.token })) as {
    patients: PatientOut[];
  };
  check(
    "gratis: p2 (sin pagar) se ve pagado",
    listA3.patients.find((p) => p.accountId === p2.id)?.paid === true,
  );
  const savedP2 = (await actions.saveDoctorDiet({
    token: nutA.token,
    patientAccountId: p2.id,
    diet: DIET,
  })) as { ok: boolean };
  check("gratis: se le puede hacer dieta a p2 sin pago", savedP2.ok === true);
  // Y se le puede quitar.
  await actions.setNutritionistFreeForever({
    token: OWNER_TOKEN,
    nutritionistId: nutA.nutId,
    free: false,
  });
  const statusA6 = (await actions.getMyNutritionistStatus({
    token: nutA.token,
  })) as StatusOut;
  check("al quitar gratis: vuelve a deber", statusA6.monthlyTotal === 119);

  // 15. Invitado con el código del nutriólogo: se liga antes de crear
  // su usuario y el vínculo nace con el pago pendiente.
  const guestEmail = `${tag}-invitado@example.com`;
  const guestToken = randomBytes(16).toString("hex");
  await db.insert(schema.accessCodes).values({
    email: guestEmail,
    guestToken,
    codeHash: "",
  });
  const joined = (await actions.joinNutritionist({
    email: guestEmail,
    guestToken,
    code: nutA.code,
  })) as { guest: { nutritionistId: number | null } };
  check(
    "el invitado se liga con el código",
    joined.guest.nutritionistId === nutA.nutId,
  );
  const created = (await actions.createAccountAfterPayment({
    email: guestEmail,
    guestToken,
    username: `${tag}-inv`,
    password: PW,
  })) as { token: string; username: string };
  check("el invitado crea su usuario", !!created.token);
  const listA4 = (await actions.listMyPatients({ token: nutA.token })) as {
    patients: PatientOut[];
  };
  const invRow = listA4.patients.find((p) => p.username === `${tag}-inv`);
  check("el invitado aparece como paciente de A", !!invRow);
  check("el invitado nace con el pago pendiente", invRow?.paid === false);

  console.log(`\n${pass} pasaron, ${fail} fallaron.`);
}

try {
  await main();
} finally {
  await cleanup();
  if (ownerCreated) {
    await db.delete(schema.accounts).where(eq(schema.accounts.username, "salvador"));
  }
  await pool.end();
}
if (fail > 0) process.exit(1);
