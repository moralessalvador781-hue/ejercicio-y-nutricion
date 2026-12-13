// Pruebas locales de la lógica pura de entrenadores (0025).
// Correr: npx tsx scripts/test-entrenadores.ts
import assert from "node:assert/strict";
import {
  TRAINER_CLIENT_PRICE_MXN,
  TRAINER_REGISTRATION_CARD_TOTAL_MXN,
  TRAINER_REGISTRATION_CONCEPT,
  TRAINER_REGISTRATION_PRICE_MXN,
  isTrainerRegistrationPaid,
  isTrainerApproved,
  isTrainerCode,
  isTrainerLinkPaid,
  newTrainerCode,
  prescriptionText,
  routineDayLabel,
  routinesForWeekday,
  trainerMonthlyTotal,
  weekdayIndexMon0,
  workoutStreak,
} from "../server/src/services/trainer";

let passed = 0;
function check(name: string, fn: () => void) {
  fn();
  passed += 1;
  console.log(`ok - ${name}`);
}

check("precio por cliente $119", () => {
  assert.equal(TRAINER_CLIENT_PRICE_MXN, 119);
});

check("código ENT-XXXXXX válido y sin caracteres ambiguos", () => {
  for (let i = 0; i < 200; i += 1) {
    const code = newTrainerCode();
    assert.match(code, /^ENT-[A-HJ-NP-Z2-9]{6}$/);
    assert.equal(isTrainerCode(code), true);
  }
  assert.equal(isTrainerCode("ENT-ABC12"), false);
  assert.equal(isTrainerCode("NUT-ABC123"), false);
  assert.equal(isTrainerCode(""), false);
  assert.equal(isTrainerCode(null), false);
  assert.equal(isTrainerCode(undefined), false);
});

check("solo aprobado abre el panel", () => {
  assert.equal(isTrainerApproved({ status: "aprobado" }), true);
  assert.equal(isTrainerApproved({ status: "pendiente" }), false);
  assert.equal(isTrainerApproved({ status: "rechazado" }), false);
  assert.equal(isTrainerApproved({ status: "pausado" }), false);
  assert.equal(isTrainerApproved(null), false);
});

check("pago del cliente: confirmado vigente sí, vencido no, gratis sí", () => {
  const now = new Date("2026-12-13T12:00:00Z");
  const trainer = { status: "aprobado", freeForever: 0 };
  assert.equal(
    isTrainerLinkPaid(
      { paymentStatus: "confirmado", paidUntil: new Date("2027-01-12T00:00:00Z") },
      trainer,
      now,
    ),
    true,
  );
  assert.equal(
    isTrainerLinkPaid(
      { paymentStatus: "confirmado", paidUntil: new Date("2026-12-01T00:00:00Z") },
      trainer,
      now,
    ),
    false,
  );
  assert.equal(
    isTrainerLinkPaid({ paymentStatus: "pendiente", paidUntil: null }, trainer, now),
    false,
  );
  assert.equal(
    isTrainerLinkPaid({ paymentStatus: "vencido", paidUntil: null }, trainer, now),
    false,
  );
  // Sin aprobación del creador no hay acceso aunque pague.
  assert.equal(
    isTrainerLinkPaid(
      { paymentStatus: "confirmado", paidUntil: new Date("2027-01-12T00:00:00Z") },
      { status: "pausado", freeForever: 0 },
      now,
    ),
    false,
  );
  // Entrenador gratis de por vida (Salvador fundador): sus clientes
  // van pagados sin que pague por cada uno.
  assert.equal(
    isTrainerLinkPaid(
      { paymentStatus: "pendiente", paidUntil: null },
      { status: "aprobado", freeForever: 1 },
      now,
    ),
    true,
  );
});

check("deuda mensual = clientes sin pagar × $119 (gratis = $0)", () => {
  const now = new Date("2026-12-13T12:00:00Z");
  const trainer = { status: "aprobado", freeForever: 0 };
  const unpaid = { paymentStatus: "pendiente", paidUntil: null };
  const paid = {
    paymentStatus: "confirmado",
    paidUntil: new Date("2027-01-12T00:00:00Z"),
  };
  assert.equal(trainerMonthlyTotal([], trainer, now), 0);
  assert.equal(trainerMonthlyTotal([unpaid], trainer, now), 119);
  assert.equal(
    trainerMonthlyTotal(Array.from({ length: 10 }, () => unpaid), trainer, now),
    1190,
  );
  assert.equal(trainerMonthlyTotal([paid, unpaid], trainer, now), 119);
  assert.equal(
    trainerMonthlyTotal([unpaid, unpaid], { status: "aprobado", freeForever: 1 }, now),
    0,
  );
});

check("día de semana lunes=0 … domingo=6", () => {
  // 2026-12-14 es lunes; 2026-12-20 es domingo.
  assert.equal(weekdayIndexMon0(new Date(2026, 11, 14)), 0);
  assert.equal(weekdayIndexMon0(new Date(2026, 11, 20)), 6);
  assert.equal(weekdayIndexMon0(new Date(2026, 11, 13)), 6); // domingo
});

check("etiqueta del día: weekday o «Día 1» libre", () => {
  assert.equal(routineDayLabel(0, ""), "Lunes");
  assert.equal(routineDayLabel(6, ""), "Domingo");
  assert.equal(routineDayLabel(null, "Día 1"), "Día 1");
  assert.equal(routineDayLabel(null, ""), "Cuando toque");
});

check("prescripción legible y compatible con el registro de pesos", () => {
  assert.equal(
    prescriptionText({
      exerciseId: "sentadilla",
      name: "Sentadilla",
      sets: 4,
      reps: "12",
      restSeconds: 60,
      suggestedWeightKg: 40,
      notes: "",
    }),
    "4 series × 12 · descanso 60 seg · 40 kg sugeridos",
  );
  assert.equal(
    prescriptionText({
      exerciseId: "",
      name: "Elíptica",
      sets: 1,
      reps: "20 min",
      restSeconds: 0,
      suggestedWeightKg: null,
      notes: "",
    }),
    "1 series × 20 min",
  );
});

check("rutinas de hoy: solo las del día (sin día fijo no sale en Hoy)", () => {
  const routines = [
    { id: 1, weekday: 0 },
    { id: 2, weekday: 2 },
    { id: 3, weekday: null },
    { id: 4, weekday: 0 },
  ];
  assert.deepEqual(
    routinesForWeekday(routines, 0).map((r) => r.id),
    [1, 4],
  );
  assert.deepEqual(routinesForWeekday(routines, 5), []);
});

check("racha de entrenamientos", () => {
  const today = "2026-12-13";
  assert.equal(workoutStreak([], today), 0);
  assert.equal(
    workoutStreak(["2026-12-13", "2026-12-12", "2026-12-11"], today),
    3,
  );
  // Sin entrenar hoy pero sí ayer: la racha sigue viva.
  assert.equal(workoutStreak(["2026-12-12", "2026-12-11"], today), 2);
  // Hueco antes de hoy: solo cuenta hoy.
  assert.equal(
    workoutStreak(["2026-12-13", "2026-12-10", "2026-12-09"], today),
    1,
  );
  // Ni hoy ni ayer: racha rota.
  assert.equal(workoutStreak(["2026-12-10", "2026-12-09"], today), 0);
});


check("registro pagando: $119 transferencia, $129 tarjeta, concepto entrenador", () => {
  assert.equal(TRAINER_REGISTRATION_PRICE_MXN, 119);
  assert.equal(TRAINER_REGISTRATION_CARD_TOTAL_MXN, 129);
  assert.equal(TRAINER_REGISTRATION_CONCEPT, "entrenador");
});

check("sin pago de registro no se activa; al vencer se corta de inmediato", () => {
  const now = new Date("2026-12-13T12:00:00Z");
  const future = new Date("2027-01-12T12:00:00Z");
  const past = new Date("2026-12-13T11:59:59Z");
  assert.equal(isTrainerRegistrationPaid({registrationPaymentStatus:"pendiente",registrationPaidUntil:null,freeForever:0},now),false);
  assert.equal(isTrainerRegistrationPaid({registrationPaymentStatus:"confirmado",registrationPaidUntil:future,freeForever:0},now),true);
  assert.equal(isTrainerRegistrationPaid({registrationPaymentStatus:"confirmado",registrationPaidUntil:past,freeForever:0},now),false);
  assert.equal(isTrainerRegistrationPaid({registrationPaymentStatus:"vencido",registrationPaidUntil:past,freeForever:0},now),false);
  assert.equal(isTrainerRegistrationPaid({registrationPaymentStatus:"pendiente",registrationPaidUntil:null,freeForever:1},now),true);
  assert.equal(isTrainerApproved({status:"aprobado",registrationPaymentStatus:"confirmado",registrationPaidUntil:past,freeForever:0},now),false);
  assert.equal(isTrainerApproved({status:"aprobado",registrationPaymentStatus:"confirmado",registrationPaidUntil:future,freeForever:0},now),true);
  assert.equal(isTrainerApproved({status:"aprobado",registrationPaymentStatus:"pendiente",registrationPaidUntil:null,freeForever:1},now),true);
});

console.log(`\n${passed} pruebas de entrenadores: todas pasan.`);
