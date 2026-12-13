// Prueba de la regla de la palabra en el concepto: un aviso de banco
// solo se le atribuye a alguien si su concepto trae "ejercicio" o
// "nutrición" (sin importar mayúsculas ni acentos), para distinguir los
// pagos de la app de otros SPEI que llegan a la misma cuenta (café,
// personales). Sin la palabra, el aviso se ignora aunque monto y
// correo/usuario coincidan.
// El respaldo (matchNoticeByWordOnly) se prueba en la sección 7: con
// solo la palabra en el concepto, el aviso se atribuye solo cuando UNA
// sola persona esperando pago tiene un monto que cuadra.
// Uso: npx tsx scripts/test-detection.ts
// Pruebas puras, sin base de datos: la atribución vive en
// matchNoticeToPerson (server/src/services/detection.ts), que es la
// misma función que usa matchBankNotifications en el barrido real. El
// recorrido completo hasta activar (meses pagados, vigencia, código de
// ingreso) se prueba en scripts/test-pricing.ts, cuyos avisos ya llevan
// la palabra "ejercicio" en el concepto.
// (Desde esta VM el puerto 5432 a Neon está bloqueado y solo funciona
// la Data API por HTTPS, por eso este archivo no toca la base.)
import {
  conceptHasAppWord,
  conceptHasTrainerWord,
  matchNoticeToTrainer,
  trainerRegistrationAmountMatches,
  matchNoticeByWordOnly,
  matchNoticeToPerson,
} from "../server/src/services/detection.js";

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

const guestEmail = "cliente@example.com";
const memberUsername = "cliente99";
const guestWaiting = {
  email: guestEmail,
  accountId: null,
  paymentStatus: "no_encontrado",
  activeUntil: null,
};
const guestActive = {
  email: guestEmail,
  accountId: null,
  paymentStatus: "confirmado",
  activeUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
};
const guestExpired = {
  email: guestEmail,
  accountId: null,
  paymentStatus: "confirmado",
  activeUntil: new Date(Date.now() - 1000),
};
const member = { username: memberUsername };

function notice(concept: string, amountMxn = 99) {
  return { amountMxn, concept, senderName: "Prueba", bankReference: "ref-1" };
}

function main() {
  // --- 1. La palabra, pura: mayúsculas y acentos no importan. ---
  check('concepto "ejercicio" vale', conceptHasAppWord("ejercicio") === true);
  check('concepto "nutrición" vale', conceptHasAppWord("nutrición") === true);
  check('concepto "nutricion" sin acento vale', conceptHasAppWord("nutricion") === true);
  check('concepto "EJERCICIO" en mayúsculas vale', conceptHasAppWord("EJERCICIO") === true);
  check('concepto "NUTRICIÓN" en mayúsculas vale', conceptHasAppWord("NUTRICIÓN") === true);
  check(
    'concepto "pago ejercicio mensual" vale (palabra dentro del texto)',
    conceptHasAppWord("pago ejercicio mensual") === true,
  );
  check(
    'concepto "nutricion cliente@example.com" vale',
    conceptHasAppWord(`nutricion ${guestEmail}`) === true,
  );
  check('concepto "MERCADO*PAGO" no vale', conceptHasAppWord("MERCADO*PAGO") === false);
  check('concepto "pago mensual" no vale', conceptHasAppWord("pago mensual") === false);
  check("concepto vacío no vale", conceptHasAppWord("") === false);

  // --- 2. Aviso con "ejercicio" + correo: se atribuye al invitado (activa). ---
  const m1 = matchNoticeToPerson(notice(`ejercicio ${guestEmail}`), [guestWaiting], [member]);
  check(
    'aviso con "ejercicio" + correo se atribuye al invitado',
    m1?.kind === "guest" && m1.guest.email === guestEmail,
  );

  // --- 3. Aviso con "nutrición" + usuario: se atribuye al miembro (activa). ---
  const m2 = matchNoticeToPerson(notice(`nutrición ${memberUsername}`), [], [member]);
  check(
    'aviso con "nutrición" + usuario se atribuye al miembro',
    m2?.kind === "member" && m2.account.username === memberUsername,
  );

  // --- 4. Monto y correo correctos pero concepto sin la palabra: a nadie (NO activa). ---
  const m3 = matchNoticeToPerson(notice(`MERCADO*PAGO ${guestEmail}`), [guestWaiting], [member]);
  check(
    'aviso con "MERCADO*PAGO" y correo correcto no se atribuye a nadie',
    m3 === null,
  );

  // --- 5. "nutricion" sin acento: se atribuye al invitado (activa). ---
  const m4 = matchNoticeToPerson(notice(`nutricion ${guestEmail}`), [guestWaiting], [member]);
  check(
    'aviso con "nutricion" sin acento se atribuye al invitado',
    m4?.kind === "guest" && m4.guest.email === guestEmail,
  );

  // --- 6. Casos borde que no deben cambiar. ---
  const m5 = matchNoticeToPerson(notice(`ejercicio ${guestEmail}`, 50), [guestWaiting], [member]);
  check("aviso con monto $50 no se atribuye aunque traiga la palabra", m5 === null);
  const m6 = matchNoticeToPerson(notice(`ejercicio ${guestEmail}`), [guestActive], [member]);
  check("aviso a invitado ya activo no se le vuelve a atribuir", m6 === null);
  const m7 = matchNoticeToPerson(notice(`ejercicio ${guestEmail}`), [guestExpired], [member]);
  check(
    "aviso a invitado con acceso vencido sí se le atribuye (renueva)",
    m7?.kind === "guest",
  );
  const m8 = matchNoticeToPerson(notice("ejercicio pago"), [guestWaiting], [member]);
  check("aviso con la palabra pero sin correo ni usuario no se atribuye", m8 === null);
  const m9 = matchNoticeToPerson(notice(`EJERCICIO ${guestEmail.toUpperCase()}`), [guestWaiting], [member]);
  check("aviso en mayúsculas se atribuye igual", m9?.kind === "guest");

  // --- 7. Respaldo: concepto con SOLO la palabra, sin correo ni usuario. ---
  // Se atribuye solo cuando UNA sola persona esperando pago tiene un
  // monto que cuadra; con cero o con más de una, no se adivina.
  const w1 = matchNoticeByWordOnly(notice("ejercicio"), [{ guest: guestWaiting, paidMonths: 0 }], [], true);
  check(
    'respaldo: palabra sola + un invitado esperando con $99 se atribuye',
    w1?.kind === "guest" && w1.guest.email === guestEmail,
  );
  const w2 = matchNoticeByWordOnly(notice("nutrición", 119), [], [{ account: member, paidMonths: 0 }], true);
  check(
    'respaldo: palabra sola + un miembro esperando con $119 se atribuye',
    w2?.kind === "member" && w2.account.username === memberUsername,
  );
  const guestWaiting2 = { ...guestWaiting, email: "otro@example.com" };
  const w3 = matchNoticeByWordOnly(
    notice("ejercicio"),
    [
      { guest: guestWaiting, paidMonths: 0 },
      { guest: guestWaiting2, paidMonths: 0 },
    ],
    [],
    true,
  );
  check("respaldo: palabra sola + dos invitados esperando no se atribuye", w3 === null);
  const w4 = matchNoticeByWordOnly(
    notice("ejercicio"),
    [{ guest: guestWaiting, paidMonths: 0 }],
    [{ account: member, paidMonths: 0 }],
    true,
  );
  check("respaldo: palabra sola + invitado y miembro esperando no se atribuye", w4 === null);
  const w5 = matchNoticeByWordOnly(notice("ejercicio"), [], [], true);
  check("respaldo: palabra sola + nadie esperando no se atribuye", w5 === null);
  const w6 = matchNoticeByWordOnly(notice("ejercicio", 50), [{ guest: guestWaiting, paidMonths: 0 }], [], true);
  check("respaldo: palabra sola + monto $50 no se atribuye", w6 === null);
  const w7 = matchNoticeByWordOnly(notice("pago mensual"), [{ guest: guestWaiting, paidMonths: 0 }], [], true);
  check("respaldo: sin la palabra no se atribuye aunque haya un solo esperando", w7 === null);
  const w8 = matchNoticeByWordOnly(notice("ejercicio", 99), [{ guest: guestWaiting, paidMonths: 2 }], [], true);
  check("respaldo: $99 no se atribuye al que ya va en mes 3", w8 === null);
  const w9 = matchNoticeByWordOnly(notice("ejercicio", 119), [{ guest: guestWaiting, paidMonths: 2 }], [], true);
  check(
    "respaldo: $119 sí se atribuye al que ya va en mes 3",
    w9?.kind === "guest" && w9.guest.email === guestEmail,
  );
  const w10 = matchNoticeByWordOnly(notice("ejercicio", 119), [{ guest: guestWaiting, paidMonths: 0 }], [], true);
  check(
    "respaldo: $119 se atribuye al nuevo (puede pagar el precio regular directo)",
    w10?.kind === "guest",
  );

  // --- Registro de entrenador: concepto «entrenador», $119. ---
  check('concepto "entrenador" vale', conceptHasTrainerWord("entrenador") === true);
  check('concepto "ENTRENADOR" vale', conceptHasTrainerWord("ENTRENADOR") === true);
  check('concepto "ejercicio" no es entrenador', conceptHasTrainerWord("ejercicio") === false);
  check("monto registro $119 cuadra", trainerRegistrationAmountMatches(119) === true);
  check("monto registro $99 no cuadra", trainerRegistrationAmountMatches(99) === false);
  const trainerWaiting = { trainer: { id: 1, email: "coach@example.com", status: "pendiente", freeForever: 0, registrationPaymentStatus: "pendiente", registrationPaidUntil: null }, username: "coach1" };
  const trainerWaiting2 = { trainer: { id: 2, email: "coach2@example.com", status: "pendiente", freeForever: 0, registrationPaymentStatus: "pendiente", registrationPaidUntil: null }, username: "coach2" };
  const trainerPaid = { trainer: { id: 3, email: "coach3@example.com", status: "aprobado", freeForever: 0, registrationPaymentStatus: "confirmado", registrationPaidUntil: new Date(Date.now()+86400000) }, username: "coach3" };
  check("entrenador: palabra sola + uno esperando se atribuye", matchNoticeToTrainer(notice("entrenador",119),[trainerWaiting])?.id===1);
  check("entrenador: palabra sola + dos esperando no se adivina", matchNoticeToTrainer(notice("entrenador",119),[trainerWaiting,trainerWaiting2])===null);
  check("entrenador: correo en concepto atribuye directo", matchNoticeToTrainer(notice("entrenador coach2@example.com",119),[trainerWaiting,trainerWaiting2])?.id===2);
  check("entrenador: ya pagado vigente no se reactiva con otro aviso", matchNoticeToTrainer(notice("entrenador",119),[trainerPaid])===null);
  check("entrenador: $99 no activa registro", matchNoticeToTrainer(notice("entrenador",99),[trainerWaiting])===null);
  check("entrenador: concepto ejercicio no activa registro", matchNoticeToTrainer(notice("ejercicio",119),[trainerWaiting])===null);
}

main();
console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail === 0 ? 0 : 1);
