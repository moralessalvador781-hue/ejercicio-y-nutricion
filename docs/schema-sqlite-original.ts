// Drizzle schema for Ejercicio y Nutrición.
//
// - accounts: one row per registered username. Access is by username +
//   password (only the salted SHA-256 hash of the password is stored).
// - sessions: login sessions; the client keeps the token on the device and
//   sends it with every action, so each account only ever sees its own data.
// - memberships: one row per account with its $89/month membership
//   state (payment report, verification status, active period). The
//   membership charge was restored on 2026-11-26 (after a few hours of
//   free use): access is active while active_until is in the future,
//   except the creator — ONLY the account with username "salvador"
//   (correction 2026-11-26: the creator is NOT the first account that
//   registers) — and any account the creator marks free_forever (for
//   Chaparrita), who enter free for life.
// - profiles: the person's current evaluation data (one per account).
// - evaluations: one snapshot per saved evaluation (weight / BMI / body-fat
//   history for the progress chart). A snapshot is only added when the
//   body measurements actually change.
// - workout_logs: one row per completed training day (date + routine focus).
//
// profiles/evaluations/workout_logs carry account_id; rows written before
// accounts existed have account_id NULL and are claimed by the creator's
// account (username "salvador") when it registers (the owner's own data,
// from the single-user era).

// - access_codes: one row per email that asked for the payment code /
//   folio (Salvador, 2026-11-26). To pay, a new subscriber first gives
//   their email and receives a 6-digit code there; without that code
//   there is no access. Redeeming the code starts a free 24-hour trial
//   (trial_started_at / trial_ends_at, started only once per email).
//   The payment (deposit or transfer, same verification as memberships)
//   lives on this row until it is confirmed; only then may the person
//   create their username account (account_id links the row to it and
//   the paid period moves to their membership). The owner can also mark
//   an email free_forever here (for Chaparrita, before she registers).
//   The owner account and free-forever accounts never use this gate:
//   they enter with their username, no code.

import { integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const accounts = sqliteTable("accounts", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  username: text("username").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  passwordSalt: text("password_salt").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const sessions = sqliteTable("sessions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  accountId: integer("account_id").notNull(),
  token: text("token").notNull().unique(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const memberships = sqliteTable("memberships", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  accountId: integer("account_id").notNull().unique(),
  // "" = no payment reported yet; "en_revision" = reported, waiting for the
  // real bank notification check; "no_encontrado" = checked, not found.
  // An active membership is not a status: it is activeUntil in the future.
  paymentStatus: text("payment_status").notNull().default(""),
  paymentMethod: text("payment_method").notNull().default(""),
  paymentReference: text("payment_reference").notNull().default(""),
  payerName: text("payer_name").notNull().default(""),
  paymentDetail: text("payment_detail").notNull().default(""),
  paymentReportedAt: integer("payment_reported_at", { mode: "timestamp_ms" }),
  // Monto que la persona capturó al reportar (se valida contra los $89).
  paymentAmount: integer("payment_amount"),
  activeUntil: integer("active_until", { mode: "timestamp_ms" }),
  codeHash: text("code_hash").notNull().default(""),
  codeEmail: text("code_email").notNull().default(""),
  codeExpiresAt: integer("code_expires_at", { mode: "timestamp_ms" }),
  codeAttempts: integer("code_attempts").notNull().default(0),
  codeSentAt: integer("code_sent_at", { mode: "timestamp_ms" }),
  // 1 when the owner marked this account as free for life (Chaparrita).
  freeForever: integer("free_forever").notNull().default(0),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const accessCodes = sqliteTable("access_codes", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull().unique(),
  // Código de pago / folio enviado al correo: sin él no hay acceso.
  codeHash: text("code_hash").notNull().default(""),
  codeExpiresAt: integer("code_expires_at", { mode: "timestamp_ms" }),
  codeAttempts: integer("code_attempts").notNull().default(0),
  codeSentAt: integer("code_sent_at", { mode: "timestamp_ms" }),
  // Token de invitado que la página guarda tras canjear el código.
  guestToken: text("guest_token").notNull().default(""),
  // Prueba gratuita de 24 horas: empieza una sola vez por correo, al
  // canjear el código por primera vez.
  trialStartedAt: integer("trial_started_at", { mode: "timestamp_ms" }),
  trialEndsAt: integer("trial_ends_at", { mode: "timestamp_ms" }),
  // Pago reportado antes de tener cuenta (mismo flujo que memberships):
  // "" = sin reportar; "en_revision"; "no_encontrado"; "confirmado".
  paymentStatus: text("payment_status").notNull().default(""),
  paymentMethod: text("payment_method").notNull().default(""),
  paymentReference: text("payment_reference").notNull().default(""),
  payerName: text("payer_name").notNull().default(""),
  paymentDetail: text("payment_detail").notNull().default(""),
  paymentReportedAt: integer("payment_reported_at", { mode: "timestamp_ms" }),
  paymentAmount: integer("payment_amount"),
  activeUntil: integer("active_until", { mode: "timestamp_ms" }),
  // Código de confirmación de ingreso: se genera y se envía SOLO cuando
  // el pago ya quedó detectado (confirmado). Con ese código la persona
  // realiza su ingreso y crea su usuario (flujo exacto pedido por
  // Salvador, 2026-11-26: correo → pago → detección → código → ingreso).
  ingresoCodeHash: text("ingreso_code_hash").notNull().default(""),
  ingresoCodeExpiresAt: integer("ingreso_code_expires_at", {
    mode: "timestamp_ms",
  }),
  ingresoCodeAttempts: integer("ingreso_code_attempts").notNull().default(0),
  ingresoCodeSentAt: integer("ingreso_code_sent_at", {
    mode: "timestamp_ms",
  }),
  ingresoVerified: integer("ingreso_verified").notNull().default(0),
  // Código de respaldo para confirmar el pago por correo (tras un pago
  // real reportado), igual que en memberships.
  payCodeHash: text("pay_code_hash").notNull().default(""),
  payCodeExpiresAt: integer("pay_code_expires_at", { mode: "timestamp_ms" }),
  payCodeAttempts: integer("pay_code_attempts").notNull().default(0),
  payCodeSentAt: integer("pay_code_sent_at", { mode: "timestamp_ms" }),
  // 1 cuando el dueño marcó este correo gratis de por vida (Chaparrita,
  // antes de que cree su usuario).
  freeForever: integer("free_forever").notNull().default(0),
  // La cuenta creada tras confirmar el pago (o la marca gratis).
  accountId: integer("account_id"),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const profiles = sqliteTable("profiles", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  accountId: integer("account_id"),
  name: text("name").notNull(),
  sex: text("sex", { enum: ["femenino", "masculino"] }).notNull(),
  age: integer("age").notNull(),
  weightKg: real("weight_kg").notNull(),
  heightCm: real("height_cm").notNull(),
  waistCm: real("waist_cm"),
  neckCm: real("neck_cm"),
  hipCm: real("hip_cm"),
  goal: text("goal", {
    enum: ["bajar_grasa", "ganar_musculo", "mantenerse"],
  }).notNull(),
  level: text("level", {
    enum: ["principiante", "intermedio", "avanzado"],
  }).notNull(),
  place: text("place", { enum: ["gym", "casa", "ambos"] }).notNull(),
  homeEquipment: text("home_equipment", {
    enum: ["ninguno", "mancuernas", "bandas", "mancuernas_bandas"],
  }),
  daysPerWeek: integer("days_per_week").notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const evaluations = sqliteTable("evaluations", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  accountId: integer("account_id"),
  profileId: integer("profile_id").notNull(),
  date: text("date").notNull(), // local YYYY-MM-DD
  weightKg: real("weight_kg").notNull(),
  bmi: real("bmi").notNull(),
  bodyFatPct: real("body_fat_pct"),
  bmr: real("bmr").notNull(),
  tdee: real("tdee").notNull(),
  targetCalories: integer("target_calories").notNull(),
  proteinG: integer("protein_g").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// Registro diario de comidas: cada comida que la persona analiza con la
// foto de su comida (y/o su descripción escrita con platillo,
// ingredientes, porciones y preparación) y su cálculo de calorías y
// macros. Alimenta el conteo de calorías del día frente a su meta.
export const foodLogs = sqliteTable("food_logs", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  accountId: integer("account_id").notNull(),
  date: text("date").notNull(), // local YYYY-MM-DD
  detail: text("detail").notNull(),
  calories: integer("calories").notNull(),
  proteinG: integer("protein_g"),
  carbsG: integer("carbs_g"),
  fatG: integer("fat_g"),
  // "foto" | "escrito" | "foto_detalle"
  source: text("source").notNull().default("foto"),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

// Sugerencias de los clientes (Salvador, 2026-11-26): cada cuenta puede
// pedir cambios para SU app — por ejemplo «agregar más ejercicios» —
// desde la sección «Sugerencias». La sugerencia queda guardada SOLO
// bajo la cuenta que la escribió (account_id): la revisión periódica
// del agente del dueño la lee, la aplica únicamente para esa cuenta y
// guarda el resultado aquí (status + review_note), para que la persona
// vea en su propia sección qué pasó con lo que pidió. Ninguna
// sugerencia toca las cuentas de los demás.
// status: "pendiente" (recién enviada, en espera de la revisión),
// "aplicada" (ya se hizo, solo para esa cuenta), "no_aplica" (no se
// pudo o no corresponde; review_note explica por qué).
export const suggestions = sqliteTable("suggestions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  accountId: integer("account_id").notNull(),
  text: text("text").notNull(),
  status: text("status").notNull().default("pendiente"),
  reviewNote: text("review_note").notNull().default(""),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
  reviewedAt: integer("reviewed_at", { mode: "timestamp_ms" }),
});

export const workoutLogs = sqliteTable("workout_logs", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  accountId: integer("account_id"),
  profileId: integer("profile_id").notNull(),
  date: text("date").notNull(), // local YYYY-MM-DD
  dayLabel: text("day_label").notNull(),
  focus: text("focus").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});
