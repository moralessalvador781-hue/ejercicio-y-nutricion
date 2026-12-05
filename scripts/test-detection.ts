// Prueba de la regla de la palabra en el concepto: un aviso de banco
// solo se le atribuye a alguien si su concepto trae "ejercicio" o
// "nutrición" (sin importar mayúsculas ni acentos), para distinguir los
// pagos de la app de otros SPEI que llegan a la misma cuenta (café,
// personales). Sin la palabra, el aviso se ignora aunque monto y
// correo/usuario coincidan.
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
}

main();
console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail === 0 ? 0 : 1);
