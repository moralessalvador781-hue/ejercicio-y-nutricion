// Sección de entrenadores (0025, orden de Salvador 2026-12-13, como
// Harbiz): el entrenador arma rutinas en un solo lugar y el cliente
// abre la app y ve su rutina de hoy, siempre la última, sin PDFs
// por chat. Espejo del modelo de nutriólogos: código ENT-XXXXXX,
// aprobación del creador, $119/mes por cliente que el entrenador le
// paga a Salvador (el cliente le paga a su entrenador con la app
// incluida). Aquí va solo la lógica pura, sin base ni red, para
// poder probarla en scripts/test-entrenadores.ts.

export const TRAINER_CLIENT_PRICE_MXN = 119;

// Registro de entrenador pagando (orden de Salvador 2026-12-13):
// para activarse y recibir su código ENT- paga su primer mes,
// $119 MXN por transferencia (concepto «entrenador»). Con tarjeta
// el total es $129, igual que la membresía: la comisión de Stripe
// la paga el cliente y a Salvador le quedan los $119 íntegros.
export const TRAINER_REGISTRATION_PRICE_MXN = 119;
export const TRAINER_REGISTRATION_CARD_TOTAL_MXN = 129;
export const TRAINER_REGISTRATION_CONCEPT = "entrenador";

// ¿Su registro está pagado Y vigente? Gratis de por vida (fundador
// o marcado por el creador) también cuenta: no se le cobra registro.
// Orden de Salvador 2026-12-13: en cuanto vence el periodo pagado y
// no hay pago nuevo, la suscripción se cancela de inmediato y sola,
// sin días de gracia. Por eso aquí manda la fecha: confirmado pero
// vencido = cortado en ese instante. Si paga después, se reactiva
// sola al registrarse el pago.
export function isTrainerRegistrationPaid(
  t:
    | {
        registrationPaymentStatus?: string | null;
        registrationPaidUntil?: Date | null;
        freeForever: number;
      }
    | null
    | undefined,
  now: Date = new Date(),
): boolean {
  if (!t) return false;
  if (t.freeForever === 1) return true;
  // Filas viejas sin el campo (pruebas/legado): no cortar por esto.
  if (t.registrationPaymentStatus === undefined) return true;
  return (
    t.registrationPaymentStatus === "confirmado" &&
    t.registrationPaidUntil != null &&
    t.registrationPaidUntil.getTime() > now.getTime()
  );
}

// Código del entrenador: ENT- + 6 caracteres sin ambigüedad (sin
// 0/O/1/I), igual que el NUT- del nutriólogo.
const TRAINER_CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

export function newTrainerCode(): string {
  let code = "";
  for (let i = 0; i < 6; i++) {
    code +=
      TRAINER_CODE_ALPHABET[
        Math.floor(Math.random() * TRAINER_CODE_ALPHABET.length)
      ];
  }
  return `ENT-${code}`;
}

export function isTrainerCode(code: string | null | undefined): boolean {
  return (
    typeof code === "string" &&
    /^ENT-[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}$/.test(
      code.trim().toUpperCase(),
    )
  );
}

// Un entrenador puede usar su panel y su código solo cuando está
// aprobado Y su registro está pagado y vigente. Al vencer sin pago
// nuevo se corta todo de inmediato (panel, código y rutinas de sus
// clientes), sin gracia; al pagar se reactiva solo.
export function isTrainerApproved(
  t:
    | {
        status: string;
        registrationPaymentStatus?: string | null;
        registrationPaidUntil?: Date | null;
        freeForever?: number;
      }
    | null
    | undefined,
  now: Date = new Date(),
): boolean {
  if (t == null || t.status !== "aprobado") return false;
  return isTrainerRegistrationPaid(
    {
      registrationPaymentStatus: t.registrationPaymentStatus,
      registrationPaidUntil: t.registrationPaidUntil,
      freeForever: t.freeForever ?? 0,
    },
    now,
  );
}

// Un vínculo cliente–entrenador está pagado cuando el entrenador
// está aprobado y (el creador lo marcó gratis o tiene un pago
// confirmado vigente). Sin pago, el cliente pierde la rutina de su
// entrenador y el acceso por esa vía.
export function isTrainerLinkPaid(
  link: { paymentStatus: string; paidUntil: Date | null },
  trainer:
    | { status: string; freeForever: number }
    | null
    | undefined,
  now: Date = new Date(),
): boolean {
  if (!isTrainerApproved(trainer)) return false;
  if (trainer?.freeForever === 1) return true;
  return (
    link.paymentStatus === "confirmado" &&
    link.paidUntil != null &&
    link.paidUntil.getTime() > now.getTime()
  );
}

// Lo que el entrenador le debe a Salvador este mes: $119 por cada
// cliente ligado que no esté pagado; gratis de por vida = $0.
export function trainerMonthlyTotal(
  links: { paymentStatus: string; paidUntil: Date | null }[],
  trainer: { status: string; freeForever: number },
  now: Date = new Date(),
): number {
  if (trainer.freeForever === 1) return 0;
  return (
    links.filter((l) => !isTrainerLinkPaid(l, trainer, now)).length *
    TRAINER_CLIENT_PRICE_MXN
  );
}

/* ---------------- Rutinas: días y plan de hoy ---------------- */

// Día de la semana como lo usa la app: 0 = lunes … 6 = domingo
// (igual que weekdayIndex en client/src/catalog.ts).
export const WEEKDAY_LABELS = [
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
  "Domingo",
] as const;

export function weekdayIndexMon0(d: Date): number {
  return (d.getDay() + 6) % 7;
}

// Etiqueta del día de una rutina: si el entrenador eligió día de la
// semana sale «Lunes»; si no, su etiqueta libre («Día 1», «Día 2»).
export function routineDayLabel(
  weekday: number | null,
  dayLabel: string,
): string {
  if (weekday != null && weekday >= 0 && weekday <= 6) {
    return WEEKDAY_LABELS[weekday];
  }
  return dayLabel.trim() || "Cuando toque";
}

export interface TrainerRoutineExercise {
  // Id del catálogo de la app (con video) o "" si es ejercicio
  // escrito a mano por el entrenador.
  exerciseId: string;
  name: string;
  sets: number;
  reps: string; // "12", "10-12", "30 seg"…
  restSeconds: number;
  suggestedWeightKg: number | null;
  notes: string;
}

// Prescripción en una línea, como la lee el cliente y como la
// entiende el registro de pesos por serie («4 series × 12»).
export function prescriptionText(ex: TrainerRoutineExercise): string {
  const base = `${ex.sets} series × ${ex.reps}`;
  const rest = ex.restSeconds > 0 ? ` · descanso ${ex.restSeconds} seg` : "";
  const weight =
    ex.suggestedWeightKg != null && ex.suggestedWeightKg > 0
      ? ` · ${ex.suggestedWeightKg} kg sugeridos`
      : "";
  return `${base}${rest}${weight}`;
}

// El plan de hoy: de las rutinas asignadas al cliente, las que
// tocan hoy (día de la semana de hoy). Las sin día fijo («Día 1»)
// no son «de hoy»: se ven en la semana completa.
export function routinesForWeekday<T extends { weekday: number | null }>(
  assignments: T[],
  weekday: number,
): T[] {
  return assignments.filter((a) => a.weekday === weekday);
}

/* ---------------- Avance del cliente ---------------- */

// Racha de días seguidos entrenando (contando hoy o ayer como
// último día, para que no se rompa a media mañana). Fechas
// "AAAA-MM-DD" locales.
export function workoutStreak(dates: string[], todayKey: string): number {
  const set = new Set(dates);
  const dayMs = 24 * 60 * 60 * 1000;
  const keyOf = (t: number) => new Date(t).toISOString().slice(0, 10);
  const todayT = Date.parse(`${todayKey}T12:00:00Z`);
  if (Number.isNaN(todayT)) return 0;
  let cursor = set.has(todayKey) ? todayT : todayT - dayMs;
  if (!set.has(keyOf(cursor))) return 0;
  let streak = 0;
  while (set.has(keyOf(cursor))) {
    streak++;
    cursor -= dayMs;
  }
  return streak;
}
