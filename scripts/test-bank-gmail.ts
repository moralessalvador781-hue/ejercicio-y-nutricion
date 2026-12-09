// Prueba del chequeo directo de Gmail (avisos SPEI en ~1 minuto,
// sin esperar a Make): parsea el correo "Recibiste un SPEI ✅" de
// Spin by OXXO y extrae monto, concepto, remitente, referencia,
// clave de rastreo e ID de movimiento. Las muestras son inventadas
// y modelan el formato real del correo (tabla de detalle); no usan
// datos reales de nadie.
// Uso: node scripts/run-with-env.mjs npx tsx scripts/test-bank-gmail.ts
// Pruebas puras salvo pollBankGmailNotices sin credenciales, que
// devuelve 0 sin tocar la base ni la red.
import {
  parseSpinSpeiEmail,
  pollBankGmailNotices,
} from "../server/src/services/bankGmail.js";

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

// Muestra inventada con la misma estructura del correo real de Spin:
// tabla con Fecha, Hora, "Quién lo envía", "Número de referencia",
// "ID de movimiento", "Clave de rastreo", "Concepto" y
// "Cantidad total", dentro de un text/plain que trae HTML.
function speiHtml(overrides: Record<string, string> = {}): string {
  const f = {
    sender: "MARIA LOPEZ GARCIA",
    amount: "$99.00",
    reference: "7654321",
    movement: "#6b14d92539d8869ae03233fc",
    tracking: "MBAN01002612090011112222",
    concept: "ejercicio",
    ...overrides,
  };
  return `<html><body>
<p>Recibiste un SPEI ✅</p>
<p>Detalle de Movimiento</p>
<p>Hola, <strong>${f.sender} </strong>. Consulta el detalle de tu movimiento:</p>
<h1>Recibiste un SPEI por ${f.amount} desde tu cuenta Spin by OXXO.</h1>
<table>
<tr><td>Fecha</td><td>2026-12-09</td></tr>
<tr><td>Hora</td><td>10:15:30</td></tr>
<tr><td>Quién lo envía</td><td>${f.sender}</td></tr>
<tr><td>Cuenta que lo envía</td><td>BBVA MEXICO **** 1234</td></tr>
<tr><td>Número de cuenta Spin</td><td>**** 2846</td></tr>
<tr><td>Número de referencia</td><td>${f.reference}</td></tr>
<tr><td>ID de movimiento</td><td>${f.movement}</td></tr>
<tr><td>Clave de rastreo</td><td>${f.tracking}</td></tr>
<tr><td>Concepto</td><td>${f.concept}</td></tr>
<tr><td>Cantidad total</td><td>${f.amount}</td></tr>
<tr><td>CEP (Comprobante electrónico de pago)</td><td>www.banxico.org.mx/cep/</td></tr>
</table>
<p>¡Que tengas un gran día!</p>
<p><strong>Equipo Spin by OXXO.</strong></p>
</body></html>`;
}

const full = parseSpinSpeiEmail(speiHtml());
check("SPEI completo: parsea", full !== null);
check("SPEI completo: monto $99", full?.amountMxn === 99, String(full?.amountMxn));
check(
  "SPEI completo: concepto ejercicio",
  full?.concept === "ejercicio",
  String(full?.concept),
);
check(
  "SPEI completo: remitente",
  full?.senderName === "MARIA LOPEZ GARCIA",
  String(full?.senderName),
);
check(
  "SPEI completo: referencia",
  full?.bankReference === "7654321",
  String(full?.bankReference),
);
check(
  "SPEI completo: clave de rastreo",
  full?.trackingKey === "MBAN01002612090011112222",
  String(full?.trackingKey),
);
check(
  "SPEI completo: ID de movimiento sin #",
  full?.movementId === "6b14d92539d8869ae03233fc",
  String(full?.movementId),
);

const withComma = parseSpinSpeiEmail(
  speiHtml({ amount: "$1,199.00", concept: "nutrición" }),
);
check("Monto con coma: $1,199.00 → 1199", withComma?.amountMxn === 1199);
check(
  "Concepto con acento se conserva",
  withComma?.concept === "nutrición",
  String(withComma?.concept),
);

const noTotal = parseSpinSpeiEmail(
  speiHtml().replace(/<tr><td>Cantidad total<\/td><td>\$99\.00<\/td><\/tr>/, ""),
);
check(
  "Sin 'Cantidad total': monto sale del titular",
  noTotal?.amountMxn === 99,
  String(noTotal?.amountMxn),
);

const noConcept = parseSpinSpeiEmail(
  speiHtml().replace(/<tr><td>Concepto<\/td><td>ejercicio<\/td><\/tr>/, ""),
);
check("Sin etiqueta Concepto: no es aviso útil", noConcept === null);

const internalTransfer = `<html><body>
<p>Recibiste una transferencia</p>
<p>¡Buenas noticias, Salvador!</p>
<p>Norma Andrea te acaba de enviar $99.00 y ya está disponible en tu saldo.</p>
<p>El número de la transferencia es 6b164ae30f9700b54b692e7a. Consulta todos los detalles en la sección "Mis movimientos" de tu app.</p>
<p>Equipo Spin by OXXO</p>
</body></html>`;
check(
  "Transferencia interna Spin (sin concepto ni remitente completo): se ignora",
  parseSpinSpeiEmail(internalTransfer) === null,
);

check(
  "Correo cualquiera: se ignora",
  parseSpinSpeiEmail("<html><body><p>Hola, tu estado de cuenta.</p></body></html>") === null,
);

// Sin credenciales GMAIL_* la revisión directa se apaga sola y no
// toca ni la red ni la base.
delete process.env.GMAIL_CLIENT_ID;
delete process.env.GMAIL_CLIENT_SECRET;
delete process.env.GMAIL_REFRESH_TOKEN;
const withoutCreds = await pollBankGmailNotices();
check("Sin credenciales: devuelve 0 sin romper nada", withoutCreds === 0);

console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail === 0 ? 0 : 1);
