// Pruebas de los tres puntos de recepción (app / correo /
// WhatsApp), sin base de datos ni envíos reales.
// Uso: npx tsx scripts/test-tres-puntos-recepcion.ts
process.env.DATABASE_URL ??=
  "postgres://prueba:prueba@localhost:5432/prueba";
delete process.env.ZAPCLAW_API_KEY;

let pass = 0;
let fail = 0;
function check(name: string, cond: boolean, extra = "") {
  if (cond) {
    pass++;
    console.log(`  ✓ ${name}`);
  } else {
    fail++;
    console.log(`  ✗ ${name} ${extra}`);
  }
}

const mail = await import("../server/src/services/dailyEmail.js");
const {
  normalizeWhatsAppNumber,
  buildRoutineWhatsAppText,
  buildRoutineEmail,
  routineDayFor,
  DEFAULT_ROUTINE_PROFILE,
  DEFAULT_DELIVERY_PREFS,
  whatsappConfigured,
  sendWhatsAppText,
} = mail;

console.log("Número de WhatsApp");
check("10 dígitos de México -> 521 + 10", normalizeWhatsAppNumber("998 123 4567") === "5219981234567");
check("+52 con espacios -> 521 + 10", normalizeWhatsAppNumber("+52 998 123 4567") === "5219981234567");
check("521 ya completo se queda", normalizeWhatsAppNumber("5219981234567") === "5219981234567");
check("Otro país con código se queda", normalizeWhatsAppNumber("+1 305 555 1234") === "13055551234");
check("Vacío borra el número", normalizeWhatsAppNumber("  ") === "");
check("Corto no vale", normalizeWhatsAppNumber("998123") === null);

console.log("Valores de siempre");
check("App sí", DEFAULT_DELIVERY_PREFS.receiveApp === true);
check("Correo sí", DEFAULT_DELIVERY_PREFS.receiveEmail === true);
check("WhatsApp no hasta dejar número", DEFAULT_DELIVERY_PREFS.receiveWhatsapp === false);

console.log("Mensaje de WhatsApp");
const day = routineDayFor({ ...DEFAULT_ROUTINE_PROFILE, daysPerWeek: 3 }, 0);
check("Hay rutina el lunes", day !== null);
if (day) {
  const text = buildRoutineWhatsAppText({
    name: "María",
    day,
    appUrl: "https://ejercicio-y-nutricion.onrender.com",
  });
  check("Saluda por su nombre", text.includes("Hola María,"));
  check("Trae el enfoque del día", text.includes(day.focus));
  check("Trae el primer ejercicio", text.includes(day.exercises[0].name));
  check("Menciona sus recetas", text.includes("Tus recetas y tu dieta"));
  check("Trae el enlace a la app", text.includes("https://ejercicio-y-nutricion.onrender.com"));
  const email = buildRoutineEmail({
    name: "María",
    day,
    appUrl: "https://ejercicio-y-nutricion.onrender.com",
    unsubscribeUrl: "https://ejercicio-y-nutricion.onrender.com/baja",
  });
  check("El correo también menciona sus recetas", email.html.includes("tus recetas y tu dieta"));
}

console.log("Sin llave no se finge el envío");
check("Sin ZAPCLAW_API_KEY no está configurado", whatsappConfigured() === false);
check(
  "Enviar sin llave devuelve false",
  (await sendWhatsAppText({ to: "5219981234567", text: "hola" })) === false,
);

console.log(`\n${pass} ok, ${fail} fallos`);
if (fail > 0) process.exit(1);
