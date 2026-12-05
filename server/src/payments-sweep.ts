// Revisión automática de pagos cada 10 minutos DENTRO del proceso —
// sustituye al cron del espacio de Muse (runMembershipChecks).
// server/src/index.ts la programa con setInterval al arrancar; la
// acción runMembershipChecks también la expone para correrla a mano.
// Lo que hace en cada corrida:
//  1. Pregunta a Stripe por las sesiones de tarjeta/Oxxo pendientes
//     y activa las que ya se pagaron (respaldo del webhook).
//  2. Cruza los avisos de banco verificados sin asignar contra
//     miembros e invitados en espera (detección de depósitos y
//     transferencias SPEI).
import { pollPendingStripePayments } from "./services/stripe.js";
import { activateStripePayment, matchBankNotifications } from "./services/detection.js";
import { retryPendingCedulaChecks } from "./services/sep.js";

export async function runPaymentSweep(): Promise<{
  stripeActivated: number;
  bankMatched: number;
}> {
  let stripeActivated = 0;
  try {
    const paid = await pollPendingStripePayments();
    for (const row of paid) {
      await activateStripePayment(
        row,
        row.kind === "oxxo"
          ? "Pago en Oxxo confirmado en Stripe."
          : "Pago con tarjeta confirmado en Stripe.",
      );
      stripeActivated++;
    }
  } catch (err) {
    console.error("[sweep] Stripe:", err);
  }
  let bankMatched = 0;
  try {
    bankMatched = await matchBankNotifications();
  } catch (err) {
    console.error("[sweep] Banco:", err);
  }
  // Cédulas de nutriólogos pendientes: el portal de la SEP a veces no
  // responde; cada fila se reintenta como mucho una vez por hora.
  try {
    await retryPendingCedulaChecks();
  } catch (err) {
    console.error("[sweep] Cédulas:", err);
  }
  if (stripeActivated || bankMatched) {
    console.log(
      `[sweep] Pagos activados — Stripe: ${stripeActivated}, banco: ${bankMatched}`,
    );
  }
  return { stripeActivated, bankMatched };
}

export function startPaymentSweep(): void {
  const TEN_MINUTES = 10 * 60 * 1000;
  // Primera corrida al minuto de arrancar y luego cada 10 minutos.
  setTimeout(() => void runPaymentSweep(), 60 * 1000);
  setInterval(() => void runPaymentSweep(), TEN_MINUTES);
  console.log("[sweep] Revisión de pagos cada 10 minutos: activa.");
}
