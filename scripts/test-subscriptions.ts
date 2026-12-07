// Prueba del cobro automático con tarjeta (suscripción de Stripe):
// el cliente paga una sola vez y Stripe cobra solo cada mes.
// - El neto que le llega al dueño con $108/$129 cubre los $99/$119
//   después de la comisión de tarjeta (3.6% + $3 + IVA) MÁS la de
//   Stripe Billing (0.7% + IVA). Con los montos viejos ($107/$128)
//   el neto quedaba por debajo.
// - Las fases del schedule: 2 cobros con precio de nuevo usuario y
//   luego el regular para siempre, sin prorrateo.
// - La renovación solo se activa con facturas de ciclo ya pagadas;
//   el primer cobro (subscription_create) y los fallidos no.
// Uso: node scripts/run-with-env.mjs npx tsx scripts/test-subscriptions.ts
// Pruebas puras, sin base de datos ni llamadas a Stripe: la lógica
// vive en funciones puras de server/src/services/stripe.ts.
// (Desde esta VM el puerto 5432 a Neon está bloqueado y solo funciona
// la Data API por HTTPS, por eso este archivo no toca la base.)
import {
  buildSchedulePhases,
  cardTotalFor,
  shouldHandleRenewalInvoice,
  subscriptionNetMxn,
} from "../server/src/services/stripe.js";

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

// 1. Neto al dueño con los montos nuevos (en centavos para el neto).
check(
  "neto $108 >= $99 (Billing 0.7% incluido)",
  subscriptionNetMxn(108) >= 99,
  `neto=${subscriptionNetMxn(108)}`,
);
check(
  "neto $129 >= $119 (Billing 0.7% incluido)",
  subscriptionNetMxn(129) >= 119,
  `neto=${subscriptionNetMxn(129)}`,
);
check(
  "neto $108 es 99.13",
  subscriptionNetMxn(108) === 99.13,
  `neto=${subscriptionNetMxn(108)}`,
);
check(
  "neto $129 es 119.09",
  subscriptionNetMxn(129) === 119.09,
  `neto=${subscriptionNetMxn(129)}`,
);
// Los montos viejos ya NO cubren el neto con la comisión de Billing.
check(
  "neto $107 < $99 (por eso subió a $108)",
  subscriptionNetMxn(107) < 99,
  `neto=${subscriptionNetMxn(107)}`,
);
check(
  "neto $128 < $119 (por eso subió a $129)",
  subscriptionNetMxn(128) < 119,
  `neto=${subscriptionNetMxn(128)}`,
);

// 2. Totales de tarjeta en México.
check(
  "tarjeta nuevo usuario MXN = 10800 ($108)",
  cardTotalFor("MXN", true).amount === 10800,
  JSON.stringify(cardTotalFor("MXN", true)),
);
check(
  "tarjeta regular MXN = 12900 ($129)",
  cardTotalFor("MXN", false).amount === 12900,
  JSON.stringify(cardTotalFor("MXN", false)),
);
check(
  "tarjeta regular USD no cambia (US$8)",
  cardTotalFor("USD", false).amount === 800,
);

// 3. Fases del schedule de cambio de precio.
const phases = buildSchedulePhases({
  newUserPriceId: "price_nuevo",
  regularPriceId: "price_regular",
});
check("schedule tiene 2 fases", phases.length === 2);
check(
  "fase 1: precio nuevo, 2 cobros",
  phases[0]?.items[0]?.price === "price_nuevo" && phases[0]?.iterations === 2,
  JSON.stringify(phases[0]),
);
check(
  "fase 2: precio regular, sin fin",
  phases[1]?.items[0]?.price === "price_regular" &&
    phases[1]?.iterations === undefined,
  JSON.stringify(phases[1]),
);
check(
  "fases sin prorrateo",
  phases.every((p) => p.proration_behavior === "none"),
);

// 4. Renovaciones: solo facturas de ciclo pagadas.
check(
  "renovación de ciclo pagada: sí",
  shouldHandleRenewalInvoice({
    billing_reason: "subscription_cycle",
    status: "paid",
  }) === true,
);
check(
  "primer cobro (subscription_create): no, ya lo activa el checkout",
  shouldHandleRenewalInvoice({
    billing_reason: "subscription_create",
    status: "paid",
  }) === false,
);
check(
  "factura de ciclo sin pagar: no",
  shouldHandleRenewalInvoice({
    billing_reason: "subscription_cycle",
    status: "open",
  }) === false,
);
check(
  "factura de ciclo fallida: no",
  shouldHandleRenewalInvoice({
    billing_reason: "subscription_cycle",
    status: "uncollectible",
  }) === false,
);
check(
  "actualización de suscripción: no",
  shouldHandleRenewalInvoice({
    billing_reason: "subscription_update",
    status: "paid",
  }) === false,
);

console.log(`\nSuscripciones: ${pass} PASS, ${fail} FAIL`);
process.exit(fail === 0 ? 0 : 1);
