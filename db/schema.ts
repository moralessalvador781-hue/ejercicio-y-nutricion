// Esquema Postgres (Neon) de Ejercicio y Nutrición — portado 1:1 del
// esquema SQLite original (docs/schema-sqlite-original.ts, migraciones
// SQLite 0001–0008 en docs/). Mismos nombres de tabla y columna para que
// la migración de datos sea un copiado directo (scripts/import-from-sqlite.ts).
//
// Cambios de tipo al pasar de SQLite a Postgres:
// - integer autoincrement -> serial (identity)
// - integer timestamp_ms  -> timestamptz (el importador convierte epoch ms)
// - real                  -> double precision
// - text con enum         -> text + CHECK (mismos valores)
// El SQL equivalente está en db/migrations/0001_init.sql.

import {
  date,
  doublePrecision,
  index,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export const accounts = pgTable("accounts", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  passwordSalt: text("password_salt").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const sessions = pgTable("sessions", {
  id: serial("id").primaryKey(),
  accountId: integer("account_id").notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  // Última actividad (latido del cliente, cada 60 s con la página
  // visible). NULL en sesiones creadas antes de la migración 0005:
  // no cuentan como conectadas hasta su próximo latido.
  lastSeenAt: timestamp("last_seen_at", { withTimezone: true }),
});

export const memberships = pgTable("memberships", {
  id: serial("id").primaryKey(),
  accountId: integer("account_id").notNull().unique(),
  // Gimnasio al que pertenece el socio (migración 0007): null en
  // usuarios individuales. Su acceso depende del pago del gym.
  gymId: integer("gym_id"),
  paymentStatus: text("payment_status").notNull().default(""),
  paymentMethod: text("payment_method").notNull().default(""),
  paymentReference: text("payment_reference").notNull().default(""),
  payerName: text("payer_name").notNull().default(""),
  paymentDetail: text("payment_detail").notNull().default(""),
  paymentReportedAt: timestamp("payment_reported_at", { withTimezone: true }),
  paymentAmount: integer("payment_amount"),
  activeUntil: timestamp("active_until", { withTimezone: true }),
  codeHash: text("code_hash").notNull().default(""),
  codeEmail: text("code_email").notNull().default(""),
  codeExpiresAt: timestamp("code_expires_at", { withTimezone: true }),
  codeAttempts: integer("code_attempts").notNull().default(0),
  codeSentAt: timestamp("code_sent_at", { withTimezone: true }),
  freeForever: integer("free_forever").notNull().default(0),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const accessCodes = pgTable("access_codes", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  codeHash: text("code_hash").notNull().default(""),
  codeExpiresAt: timestamp("code_expires_at", { withTimezone: true }),
  codeAttempts: integer("code_attempts").notNull().default(0),
  codeSentAt: timestamp("code_sent_at", { withTimezone: true }),
  guestToken: text("guest_token").notNull().default(""),
  trialStartedAt: timestamp("trial_started_at", { withTimezone: true }),
  trialEndsAt: timestamp("trial_ends_at", { withTimezone: true }),
  paymentStatus: text("payment_status").notNull().default(""),
  paymentMethod: text("payment_method").notNull().default(""),
  paymentReference: text("payment_reference").notNull().default(""),
  payerName: text("payer_name").notNull().default(""),
  paymentDetail: text("payment_detail").notNull().default(""),
  paymentReportedAt: timestamp("payment_reported_at", { withTimezone: true }),
  paymentAmount: integer("payment_amount"),
  activeUntil: timestamp("active_until", { withTimezone: true }),
  ingresoCodeHash: text("ingreso_code_hash").notNull().default(""),
  ingresoCodeExpiresAt: timestamp("ingreso_code_expires_at", {
    withTimezone: true,
  }),
  ingresoCodeAttempts: integer("ingreso_code_attempts").notNull().default(0),
  ingresoCodeSentAt: timestamp("ingreso_code_sent_at", { withTimezone: true }),
  ingresoVerified: integer("ingreso_verified").notNull().default(0),
  payCodeHash: text("pay_code_hash").notNull().default(""),
  payCodeExpiresAt: timestamp("pay_code_expires_at", { withTimezone: true }),
  payCodeAttempts: integer("pay_code_attempts").notNull().default(0),
  payCodeSentAt: timestamp("pay_code_sent_at", { withTimezone: true }),
  freeForever: integer("free_forever").notNull().default(0),
  accountId: integer("account_id"),
  // Gimnasio al que pertenece el invitado (migración 0007): pasa a
  // la membresía al crear su usuario.
  gymId: integer("gym_id"),
  // Nutriólogo al que pertenece el invitado (migración 0013): se liga
  // con el código antes de crear su usuario, igual que el socio del
  // gym, y el vínculo se crea al crear la cuenta (pago pendiente).
  nutritionistId: integer("nutritionist_id"),
  // Entrenador al que pertenece el invitado (migración 0025): se
  // liga con el código ENT- antes de crear su usuario, igual que
  // el paciente del nutriólogo, y el vínculo se crea al crear la
  // cuenta (pago pendiente).
  trainerId: integer("trainer_id"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const profiles = pgTable("profiles", {
  id: serial("id").primaryKey(),
  accountId: integer("account_id"),
  name: text("name").notNull(),
  sex: text("sex").notNull(), // "femenino" | "masculino" (CHECK en SQL)
  age: integer("age").notNull(),
  weightKg: doublePrecision("weight_kg").notNull(),
  heightCm: doublePrecision("height_cm").notNull(),
  waistCm: doublePrecision("waist_cm"),
  neckCm: doublePrecision("neck_cm"),
  hipCm: doublePrecision("hip_cm"),
  goal: text("goal").notNull(), // bajar_grasa | subir_peso | ganar_musculo | mantenerse | diabetes | gastrointestinal
  level: text("level").notNull(), // principiante | intermedio | avanzado
  place: text("place").notNull(), // gym | casa | ambos
  homeEquipment: text("home_equipment"), // ninguno | mancuernas | bandas | mancuernas_bandas
  daysPerWeek: integer("days_per_week").notNull(),
  // Datos que completan la dieta (migración 0003): opcionales, los
  // perfiles viejos los tienen en null y la app usa valores por defecto.
  allergies: text("allergies"), // texto libre: "nuez, lactosa"
  conditions: text("conditions"), // claves coma-separadas + "otra: ..." libre
  medications: text("medications"), // texto libre
  dislikes: text("dislikes"), // texto libre: alimentos que no come
  budget: text("budget"), // economico | normal | sin_limite
  mealsPerDay: integer("meals_per_day"), // 3 | 4 | 5
  // ¿Cada cuándo se ajusta su dieta? (migración 0006) semanal es lo
  // de siempre; mensual la ajusta una vez al mes con su progreso.
  dietCycle: text("diet_cycle"), // semanal | mensual
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const evaluations = pgTable("evaluations", {
  id: serial("id").primaryKey(),
  accountId: integer("account_id"),
  profileId: integer("profile_id").notNull(),
  date: text("date").notNull(), // local YYYY-MM-DD
  weightKg: doublePrecision("weight_kg").notNull(),
  bmi: doublePrecision("bmi").notNull(),
  bodyFatPct: doublePrecision("body_fat_pct"),
  bmr: doublePrecision("bmr").notNull(),
  tdee: doublePrecision("tdee").notNull(),
  targetCalories: integer("target_calories").notNull(),
  proteinG: integer("protein_g").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const foodLogs = pgTable("food_logs", {
  id: serial("id").primaryKey(),
  accountId: integer("account_id").notNull(),
  date: text("date").notNull(),
  detail: text("detail").notNull(),
  calories: integer("calories").notNull(),
  proteinG: integer("protein_g"),
  carbsG: integer("carbs_g"),
  fatG: integer("fat_g"),
  source: text("source").notNull().default("foto"),
  // En qué comida se registró (0022): "desayuno" | "comida" |
  // "cena" | "colacion" | "" (registros viejos y foto sin elegir).
  meal: text("meal").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const suggestions = pgTable("suggestions", {
  id: serial("id").primaryKey(),
  accountId: integer("account_id").notNull(),
  text: text("text").notNull(),
  status: text("status").notNull().default("pendiente"),
  reviewNote: text("review_note").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
});

export const workoutLogs = pgTable("workout_logs", {
  id: serial("id").primaryKey(),
  accountId: integer("account_id"),
  profileId: integer("profile_id").notNull(),
  date: text("date").notNull(),
  dayLabel: text("day_label").notNull(),
  focus: text("focus").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// Tabla NUEVA del standalone (no existía en Muse): pagos de Stripe.
// Guarda cada Payment Link / PaymentIntent creado para tarjeta u Oxxo,
// para que el webhook y la revisión de cada 10 minutos activen a la
// persona correcta sin adivinar.
export const stripePayments = pgTable("stripe_payments", {
  id: serial("id").primaryKey(),
  // Exactamente uno de los dos: cuenta existente o correo de invitado.
  accountId: integer("account_id"),
  guestEmail: text("guest_email"),
  kind: text("kind").notNull(), // "tarjeta" | "oxxo"
  stripeSessionId: text("stripe_session_id").notNull().default(""),
  stripePaymentIntentId: text("stripe_payment_intent_id")
    .notNull()
    .default(""),
  // Suscripción de Stripe (solo tarjeta recurrente): id de la
  // suscripción, del cliente y de la factura que pagó esta fila.
  stripeSubscriptionId: text("stripe_subscription_id").notNull().default(""),
  stripeCustomerId: text("stripe_customer_id").notNull().default(""),
  stripeInvoiceId: text("stripe_invoice_id").notNull().default(""),
  status: text("status").notNull().default("pendiente"), // pendiente | pagado | expirado
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  paidAt: timestamp("paid_at", { withTimezone: true }),
});

// Suscripciones de Stripe (cobro automático con tarjeta): una fila
// por suscripción. El cliente paga una sola vez y Stripe cobra solo
// cada mes; la renovación se guarda como fila nueva en
// stripe_payments. status "activa" mientras cobra; "cancelada"
// cuando Stripe confirma que terminó. cancelAtPeriodEnd: el cliente
// o el creador ya pidieron cancelar; el acceso sigue hasta el fin
// del mes pagado y no se vuelve a cobrar.
export const stripeSubscriptions = pgTable("stripe_subscriptions", {
  id: serial("id").primaryKey(),
  accountId: integer("account_id"),
  guestEmail: text("guest_email").notNull().default(""),
  stripeSubscriptionId: text("stripe_subscription_id").notNull(),
  stripeCustomerId: text("stripe_customer_id").notNull().default(""),
  stripeScheduleId: text("stripe_schedule_id").notNull().default(""),
  currencyCode: text("currency_code").notNull().default("MXN"),
  isNewUser: integer("is_new_user").notNull().default(0),
  status: text("status").notNull().default("activa"), // activa | cancelada
  cancelAtPeriodEnd: integer("cancel_at_period_end").notNull().default(0),
  cancelAt: timestamp("cancel_at", { withTimezone: true }),
  currentPeriodEnd: timestamp("current_period_end", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  cancelledAt: timestamp("cancelled_at", { withTimezone: true }),
});

// Tabla NUEVA del standalone: avisos de banco verificados que llegan
// por el webhook firmado /webhooks/bank-notification (ver
// docs/PAGOS-SIN-STRIPE.md). Cada aviso queda guardado tal cual llegó;
// la revisión de 10 minutos lo cruza contra membresías e invitados en
// revisión por monto ($119 o equivalente) y por el concepto/referencia
// (correo o usuario que la app pide poner al pagar).
export const bankNotifications = pgTable("bank_notifications", {
  id: serial("id").primaryKey(),
  amountMxn: doublePrecision("amount_mxn").notNull(),
  concept: text("concept").notNull().default(""),
  senderName: text("sender_name").notNull().default(""),
  bankReference: text("bank_reference").notNull().default(""),
  receivedAt: timestamp("received_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  raw: text("raw").notNull().default(""),
  matchedKind: text("matched_kind").notNull().default(""), // "" | "member" | "guest"
  matchedKey: text("matched_key").notNull().default(""),
});

// Tabla NUEVA del standalone: gimnasios (migración 0007). Un gym
// paga una cuota fija al mes y sus socios entran con su código, sin
// pagar los $119 individuales. El creador confirma el pago (30 días)
// y puede pausar el gym: al pausar, sus socios pierden el acceso.
// ownerAccountId (migración 0012): la cuenta del dueño del gym, que
// entra a su propio panel para agregar a sus clientes a mano y marcar
// cada mes quién pagó. Solo el creador la asigna.
export const gyms = pgTable("gyms", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  code: text("code").notNull().unique(),
  ownerAccountId: integer("owner_account_id"),
  status: text("status").notNull().default("activo"), // activo | pausado
  paymentStatus: text("payment_status").notNull().default(""),
  paymentMethod: text("payment_method").notNull().default(""),
  paymentReference: text("payment_reference").notNull().default(""),
  paymentDetail: text("payment_detail").notNull().default(""),
  paymentAmount: integer("payment_amount"),
  activeUntil: timestamp("active_until", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// Tabla NUEVA del standalone (migración 0010): ajustes del servidor
// en clave/valor, que solo mueve el creador desde su panel. El
// primero: "new_user_offer" — oferta para nuevos usuarios ($99 los 2
// primeros meses, $119 desde el tercer mes). '1' = prendida,
// '0' = apagada. Sin fila, la oferta se toma como prendida.
export const settings = pgTable("settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull().default(""),
});

// Tabla NUEVA del standalone: confirmaciones de pago por depósito /
// transferencia SPEI hechas a mano por el creador desde su panel
// (acción confirmDepositPayment). El cliente NUNCA reporta su pago:
// Salvador revisa su banco en su teléfono y confirma aquí. Cada
// confirmación queda registrada (quién confirmó, a quién, cuándo,
// monto y referencia) y solo entonces se activan los 30 días y se
// genera/envía el código de acceso.
export const paymentConfirmations = pgTable("payment_confirmations", {
  id: serial("id").primaryKey(),
  // Quién confirmó: id de la cuenta del creador.
  confirmedByAccountId: integer("confirmed_by_account_id").notNull(),
  // A quién se le confirmó: exactamente uno de los dos.
  kind: text("kind").notNull(), // "guest" | "member"
  guestEmail: text("guest_email"),
  memberUsername: text("member_username"),
  amountMxn: doublePrecision("amount_mxn").notNull(),
  reference: text("reference").notNull().default(""),
  // Método que el creador vio en su banco: "deposito" | "transferencia".
  method: text("method").notNull().default("transferencia"),
  detail: text("detail").notNull().default(""),
  emailSent: integer("email_sent").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// Tabla NUEVA del standalone: suscripciones Web Push (migración
// 0008). Una fila por dispositivo: el cliente la crea al activar
// "Avisos con la app cerrada" y guarda con qué horarios avisarle
// (agua y ejercicio) y en qué zona horaria vive, para que el
// barrido mande el aviso a su hora local aunque la app esté cerrada.
// Al apagar un recordatorio en la app, el cliente actualiza su fila
// (o la borra al apagar los avisos con la app cerrada).
export const pushSubscriptions = pgTable("push_subscriptions", {
  id: serial("id").primaryKey(),
  accountId: integer("account_id").notNull(),
  endpoint: text("endpoint").notNull().unique(),
  p256dh: text("p256dh").notNull(),
  auth: text("auth").notNull(),
  timezone: text("timezone").notNull().default("America/Cancun"),
  waterOn: integer("water_on").notNull().default(1),
  waterStart: text("water_start").notNull().default("08:00"),
  waterEnd: text("water_end").notNull().default("21:00"),
  waterEveryH: integer("water_every_h").notNull().default(2),
  exerciseOn: integer("exercise_on").notNull().default(1),
  exerciseTime: text("exercise_time").notNull().default("07:00"),
  // Horarios de comida aprendidos de la hora en que registra cada
  // comida; colación de su dieta para cada hueco (ver 0008_push.sql).
  // Por defecto desayuno 9, comida 15, cena 20 (migración 0018):
  // sin ellos no hay aviso de colación hasta registrar comidas.
  breakfastTime: text("breakfast_time").default("09:00"),
  lunchTime: text("lunch_time").default("15:00"),
  dinnerTime: text("dinner_time").default("20:00"),
  snackMorning: text("snack_morning"),
  snackAfternoon: text("snack_afternoon"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// Tabla NUEVA del standalone: avisos push ya enviados (migración
// 0008). Una fila por suscripción, tipo de aviso y día: evita mandar
// dos veces el mismo aviso si el barrido corre dos veces o Render
// despierta tarde.
export const pushSent = pgTable(
  "push_sent",
  {
    id: serial("id").primaryKey(),
    subscriptionId: integer("subscription_id")
      .notNull()
      .references(() => pushSubscriptions.id, { onDelete: "cascade" }),
    kind: text("kind").notNull(), // "agua-<minutos>" | "ejercicio"
    dayKey: text("day_key").notNull(), // "2026-12-05" en la zona del usuario
    sentAt: timestamp("sent_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    // Una sola vez por suscripción, aviso y día.
    uniqueIndex("push_sent_unique").on(t.subscriptionId, t.kind, t.dayKey),
  ],
);

// Tabla NUEVA del standalone (migración 0011): nutriólogos con panel
// propio. Se registra con su cédula profesional, verificada por
// número contra el Registro Nacional de Profesionistas de la SEP;
// el creador aprueba cada registro y el nutriólogo recibe un código
// único (NUT-XXXXXX) para que sus pacientes se liguen con él.
// cedula_status: "pendiente" (el portal no ha respondido o no se ha
// comprobado) | "verificada" (el portal confirmó la cédula) |
// "rechazada" (el portal no la encontró o el nombre no coincide) |
// "manual" (el creador la verificó a mano en el portal).
// status: "pendiente" | "aprobado" | "rechazado" | "pausado".
// Sin cédula verificada (automática o a mano) y sin aprobación del
// creador, el panel no se abre.
export const nutritionists = pgTable("nutritionists", {
  id: serial("id").primaryKey(),
  accountId: integer("account_id").notNull().unique(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  cedula: text("cedula").notNull(),
  cedulaStatus: text("cedula_status").notNull().default("pendiente"),
  cedulaCheckedAt: timestamp("cedula_checked_at", { withTimezone: true }),
  cedulaDetail: text("cedula_detail").notNull().default(""),
  cedulaAttempts: integer("cedula_attempts").notNull().default(0),
  cedulaLastAttemptAt: timestamp("cedula_last_attempt_at", {
    withTimezone: true,
  }),
  status: text("status").notNull().default("pendiente"),
  code: text("code").unique(),
  // Gratis de por vida, marcado a mano por el creador (migración
  // 0013): ningún nutriólogo queda gratis solo. Si está prendido, sus
  // pacientes van pagados sin que pague $119 por cada uno.
  freeForever: integer("free_forever").notNull().default(0),
  // Membrete del consultorio (migración 0013): imagen en JPEG (data
  // URL) que sale en el PDF y en la dieta digital de sus pacientes.
  letterhead: text("letterhead").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// Tabla NUEVA del standalone (migración 0011): vínculo paciente–
// nutriólogo. El paciente pone el código del nutriólogo y acepta
// compartir su avance: solo con el vínculo activo el nutriólogo ve a
// ese paciente. El paciente puede revocarlo cuando quiera.
// diet_source: "automatica" (la dieta de la app, la de siempre) |
// "doctor" (la dieta hecha por su nutriólogo; solo se puede elegir
// si el nutriólogo ya le hizo una).
// Cobro por paciente (migración 0013): el nutriólogo paga $119 al
// mes por cada paciente; el creador confirma el pago y cubre 30 días
// (paid_until). payment_status: "pendiente" | "confirmado" | "vencido".
// Sin pago confirmado (y sin gratis marcado por el creador), el
// paciente pierde la dieta del doctor y el vínculo.
// notes: notas privadas de la cita, solo las ve el nutriólogo.
export const patientNutritionistLinks = pgTable(
  "patient_nutritionist_links",
  {
    id: serial("id").primaryKey(),
    patientAccountId: integer("patient_account_id").notNull(),
    nutritionistId: integer("nutritionist_id").notNull(),
    status: text("status").notNull().default("activo"), // activo | revocado
    dietSource: text("diet_source").notNull().default("automatica"),
    paymentStatus: text("payment_status").notNull().default("pendiente"),
    paidUntil: timestamp("paid_until", { withTimezone: true }),
    notes: text("notes").notNull().default(""),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [uniqueIndex("links_patient_nutritionist").on(t.patientAccountId, t.nutritionistId)],
);

// Tabla NUEVA del standalone (migración 0011): dieta hecha por el
// nutriólogo para su paciente, desde su panel. Se guarda por comida
// (nombre, calorías, proteína y opciones de alimento + cantidad +
// calorías), en el mismo formato de DietMeal de la app, para que el
// paciente la vea en digital con todas sus opciones y en físico, en
// PDF. Solo una dieta activa por paciente: al guardar una nueva, las
// anteriores se desactivan.
export const doctorDiets = pgTable("doctor_diets", {
  id: serial("id").primaryKey(),
  nutritionistId: integer("nutritionist_id").notNull(),
  patientAccountId: integer("patient_account_id").notNull(),
  meals: jsonb("meals").notNull(),
  calories: integer("calories").notNull(),
  proteinG: integer("protein_g").notNull(),
  fatG: integer("fat_g").notNull().default(0),
  carbsG: integer("carbs_g").notNull().default(0),
  waterLiters: doublePrecision("water_liters").notNull().default(2),
  notes: text("notes").notNull().default(""),
  active: integer("active").notNull().default(1),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// Platos armados por el usuario en "Arma tu plato" (migración 0014):
// un plato guardado por cuenta y comida del día (Desayuno, Comida,
// Cena...). Reemplaza esa comida en su dieta automática; solo su dueño
// lo ve, nunca otro usuario. Si el paciente tiene dieta del doctor
// activa y pagada, no puede guardar (lo frena la acción
// saveCustomPlate, no la base).
export const customPlates = pgTable(
  "custom_plates",
  {
    id: serial("id").primaryKey(),
    accountId: integer("account_id").notNull(),
    mealName: text("meal_name").notNull(),
    name: text("name").notNull().default(""),
    items: text("items").notNull().default("[]"),
    calories: integer("calories").notNull().default(0),
    proteinG: doublePrecision("protein_g").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    uniqueIndex("custom_plates_account_meal_unique").on(
      t.accountId,
      t.mealName,
    ),
  ],
);

// Aviso "tu platillo ya está listo" del chef virtual (migración
// 0015): una fila por temporizador que el cliente programa al
// iniciar el reloj. El barrido de push la manda cuando llega su
// hora si la app está cerrada; si la app sigue abierta, el aviso
// de dentro ya salió y el barrido solo la marca como entregada.
// Al pausar o reiniciar, el cliente la cancela (cancelled_at).
export const chefReadyNotices = pgTable(
  "chef_ready_notices",
  {
    id: serial("id").primaryKey(),
    accountId: integer("account_id").notNull(),
    dishName: text("dish_name").notNull().default(""),
    readyAt: timestamp("ready_at", { withTimezone: true }).notNull(),
    sentAt: timestamp("sent_at", { withTimezone: true }),
    cancelledAt: timestamp("cancelled_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    index("idx_chef_ready_notices_due").on(t.readyAt),
    index("idx_chef_ready_notices_account").on(t.accountId),
  ],
);

// Insignias por cada meta diaria cumplida (migración 0016): una
// fila por cuenta, meta y día (entrenamiento, dieta o agua). La clave
// única (cuenta, meta, día) impide ganar dos veces la misma insignia
// el mismo día. La app la gana solo cuando la meta se completó de
// verdad; el teléfono guarda su copia y la manda aquí con el espejo
// (syncOfflineState). Los vasos de agua del día solo viven en el
// teléfono: aquí solo llega la insignia.
export const badges = pgTable(
  "badges",
  {
    id: serial("id").primaryKey(),
    accountId: integer("account_id").notNull(),
    kind: text("kind").notNull(),
    date: date("date").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    uniqueIndex("badges_account_kind_date_unique").on(
      t.accountId,
      t.kind,
      t.date,
    ),
    index("idx_badges_account").on(t.accountId),
  ],
);

// Caché de voces TTS en el servidor (migración 0017): una fila por
// voz generada. La clave es el hash SHA-256 del texto normalizado +
// la voz; el audio WAV vive en el almacenamiento de medios bajo
// assets/tts-cache/<clave>.wav. La segunda vez que se pide la misma
// voz, el servidor devuelve el audio guardado sin llamar a Gemini.
// Solo se guardan generaciones exitosas; el tope (150 MB, 200
// audios, borrado del más viejo primero) lo pone el servicio
// server/src/services/ttsCache.ts.
export const ttsCache = pgTable(
  "tts_cache",
  {
    key: text("key").primaryKey(),
    voice: text("voice").notNull(),
    objectKey: text("object_key").notNull(),
    bytes: integer("bytes").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    lastUsedAt: timestamp("last_used_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [index("idx_tts_cache_last_used").on(t.lastUsedAt)],
);

// Caché de análisis de comida por foto (migración 0019): una fila
// por foto analizada. La clave es el hash SHA-256 de los bytes de
// la imagen + el detalle escrito; el resultado es el desglose por
// porción con el total como suma. Así la misma foto da siempre el
// mismo resultado sin volver a llamar a Gemini. Solo se guardan
// análisis exitosos. Los resultados son JSON pequeños (~1 KB), sin
// tope de borrado por ahora.
export const foodEstimatesCache = pgTable("food_estimates_cache", {
  key: text("key").primaryKey(),
  result: jsonb("result").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// Tabla NUEVA del standalone (migración 0012): clientes agregados a
// mano por el dueño de su gym. El dueño escribe nombre y apellido y
// la página le genera al cliente su usuario y su contraseña (la
// contraseña es el código): el cliente entra a la app con esos datos.
// paid: 1 = el gym marcó que pagó su mes en el gym; paidUntil: hasta
// cuándo cubre ese pago (30 días desde que se marcó). Sin marca
// vigente, el cliente no entra por el gym (puede seguir pagando su
// membresía por su cuenta). Una cuenta es cliente de un solo gym.
export const gymMembers = pgTable("gym_members", {
  id: serial("id").primaryKey(),
  gymId: integer("gym_id").notNull(),
  accountId: integer("account_id").notNull().unique(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  paid: integer("paid").notNull().default(0), // 0 | 1
  paidUntil: timestamp("paid_until", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// Tabla NUEVA del standalone (migración 0013): pagos del nutriólogo
// por paciente. Cada vez que el creador confirma el pago de $119 de
// un nutriólogo por un paciente, queda el registro: quién lo confirmó,
// cuánto, por qué medio y hasta cuándo cubre (30 días). Es el historial
// del cobro; el estado vigente vive en patient_nutritionist_links
// (payment_status + paid_until).
export const nutritionistPatientPayments = pgTable(
  "nutritionist_patient_payments",
  {
    id: serial("id").primaryKey(),
    linkId: integer("link_id").notNull(),
    nutritionistId: integer("nutritionist_id").notNull(),
    patientAccountId: integer("patient_account_id").notNull(),
    amountMxn: integer("amount_mxn").notNull().default(119),
    paymentMethod: text("payment_method").notNull().default(""),
    confirmedBy: integer("confirmed_by"),
    confirmedAt: timestamp("confirmed_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    coversUntil: timestamp("covers_until", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
);

// Tabla NUEVA del standalone (migración 0013): credenciales de
// entrada por QR del paciente. El QR de su dieta codifica su usuario
// y este código: al escanearlo entra directo a la app. El código es
// aleatorio (10 caracteres sin ambigüedad), revocable (se regenera) y
// solo entra si el paciente está activo (membresía propia, gym o pago
// confirmado de su nutriólogo). No es la contraseña principal de la
// cuenta: esa sigue con su hash y no se toca.
export const patientQrCredentials = pgTable("patient_qr_credentials", {
  id: serial("id").primaryKey(),
  accountId: integer("account_id").notNull().unique(),
  code: text("code").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  lastUsedAt: timestamp("last_used_at", { withTimezone: true }),
});

// Correo diario de la rutina (migración 0021): preferencia de baja
// por correo (un clic con token) y registro de envíos para no
// mandar duplicados. optedOut 1 = ya no quiere los correos.
export const routineEmailPrefs = pgTable("routine_email_prefs", {
  email: text("email").primaryKey(),
  optedOut: integer("opted_out").notNull().default(0),
  token: text("token").notNull().unique(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// Tres puntos de recepción (migración 0027, orden de Salvador
// 2026-12-13): el paciente elige dónde recibe su rutina y sus
// recetas — en la app, por correo y/o por WhatsApp — y deja su
// número de WhatsApp. La tabla se crea sola si falta
// (ensureDeliveryPrefsTable en dailyEmail.ts).
export const routineDeliveryPrefs = pgTable("routine_delivery_prefs", {
  accountId: integer("account_id").primaryKey(),
  whatsappNumber: text("whatsapp_number").notNull().default(""),
  receiveApp: integer("receive_app").notNull().default(1),
  receiveEmail: integer("receive_email").notNull().default(1),
  receiveWhatsapp: integer("receive_whatsapp").notNull().default(0),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const routineEmailSends = pgTable(
  "routine_email_sends",
  {
    id: serial("id").primaryKey(),
    email: text("email").notNull(),
    day: text("day").notNull(), // fecha local Cancún "AAAA-MM-DD"
    kind: text("kind").notNull(), // "rutina" | "animo"
    sentAt: timestamp("sent_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [uniqueIndex("routine_email_sends_email_day_kind").on(t.email, t.day, t.kind)],
);

// Mejoras tipo Fition (migración 0022, orden de Salvador
// 2026-12-12): registro de pesos por serie, medidas del cuerpo
// con meta por medida. Las acciones crean las tablas si faltan
// (ensureFitionTables), así el despliegue no depende de correr
// la migración a mano.
export const setLogs = pgTable(
  "set_logs",
  {
    id: serial("id").primaryKey(),
    accountId: integer("account_id").notNull(),
    date: text("date").notNull(), // "AAAA-MM-DD" local del cliente
    exerciseId: text("exercise_id").notNull(),
    exerciseName: text("exercise_name").notNull().default(""),
    setIndex: integer("set_index").notNull(), // 1, 2, 3…
    weightKg: doublePrecision("weight_kg").notNull().default(0),
    reps: integer("reps").notNull().default(0),
    done: integer("done").notNull().default(1),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    uniqueIndex("set_logs_account_date_exercise_set").on(
      t.accountId,
      t.date,
      t.exerciseId,
      t.setIndex,
    ),
    index("idx_set_logs_account_exercise").on(t.accountId, t.exerciseId, t.date),
  ],
);

export const bodyMeasures = pgTable(
  "body_measures",
  {
    id: serial("id").primaryKey(),
    accountId: integer("account_id").notNull(),
    date: text("date").notNull(),
    // brazo | pecho | cintura | cadera | muslo | pantorrilla |
    // cuello | peso (peso en kg, el resto en cm)
    measure: text("measure").notNull(),
    value: doublePrecision("value").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    uniqueIndex("body_measures_account_date_measure").on(
      t.accountId,
      t.date,
      t.measure,
    ),
  ],
);

export const measureGoals = pgTable("measure_goals", {
  accountId: integer("account_id").notNull(),
  measure: text("measure").notNull(),
  target: doublePrecision("target").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

/* ------- Escáner, ayuno y retos (0023, orden 2026-12-12) ------- */

// Productos por código de barras: caché de Open Food Facts y los
// que la gente registra a mano cuando no están en la base. Así la
// segunda vez que alguien escanea el mismo producto sale al
// instante y sin depender de internet.
export const barcodeProducts = pgTable("barcode_products", {
  id: serial("id").primaryKey(),
  code: text("code").notNull().unique(),
  name: text("name").notNull(),
  brand: text("brand").notNull().default(""),
  kcal100: doublePrecision("kcal_100").notNull(),
  protein100: doublePrecision("protein_100"),
  carbs100: doublePrecision("carbs_100"),
  fat100: doublePrecision("fat_100"),
  servingGrams: doublePrecision("serving_grams"),
  // "openfoodfacts" | "manual"
  source: text("source").notNull().default("openfoodfacts"),
  createdByAccountId: integer("created_by_account_id"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// Ayuno intermitente: una fila por ayuno. ended_at null = en curso.
// completed=1 si llegó a su hora meta; notified_at marca el aviso
// push de «ayuno completado» para no mandarlo dos veces.
export const fastingSessions = pgTable("fasting_sessions", {
  id: serial("id").primaryKey(),
  accountId: integer("account_id").notNull(),
  plan: text("plan").notNull().default("16:8"),
  targetHours: doublePrecision("target_hours").notNull(),
  startedAt: timestamp("started_at", { withTimezone: true }).notNull(),
  endsAt: timestamp("ends_at", { withTimezone: true }).notNull(),
  endedAt: timestamp("ended_at", { withTimezone: true }),
  completed: integer("completed").notNull().default(0),
  notifiedAt: timestamp("notified_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// Retos y comunidad: participación voluntaria. Solo se muestra el
// nombre de usuario y el avance del reto, nada de salud.
export const challengeParticipants = pgTable("challenge_participants", {
  accountId: integer("account_id").primaryKey(),
  optedIn: integer("opted_in").notNull().default(0),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// «Me gusta» / ánimo entre participantes, uno por persona y mes.
export const challengeLikes = pgTable(
  "challenge_likes",
  {
    id: serial("id").primaryKey(),
    fromAccountId: integer("from_account_id").notNull(),
    toAccountId: integer("to_account_id").notNull(),
    monthKey: text("month_key").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    uniqueIndex("challenge_likes_from_to_month").on(
      t.fromAccountId,
      t.toAccountId,
      t.monthKey,
    ),
  ],
);

// Pasos del día (0024): pedómetro del teléfono con la app abierta
// o sincronizados del reloj. Una fila por cuenta y día.
export const stepDays = pgTable(
  "step_days",
  {
    accountId: integer("account_id").notNull(),
    date: text("date").notNull(),
    steps: integer("steps").notNull().default(0),
    goal: integer("goal").notNull().default(8000),
    source: text("source").notNull().default("telefono"),
    goalNotifiedAt: timestamp("goal_notified_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [uniqueIndex("step_days_account_date").on(t.accountId, t.date)],
);

export const stepSettings = pgTable("step_settings", {
  accountId: integer("account_id").primaryKey(),
  goal: integer("goal").notNull().default(8000),
  remindersOn: integer("reminders_on").notNull().default(1),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// Reloj conectado (Strava/Garmin/Fitbit): tokens cifrados
// (AES-256-GCM en services/connect.ts), nunca en claro.
export const connectedAccounts = pgTable(
  "connected_accounts",
  {
    accountId: integer("account_id").notNull(),
    provider: text("provider").notNull(),
    accessTokenEnc: text("access_token_enc").notNull().default(""),
    refreshTokenEnc: text("refresh_token_enc").notNull().default(""),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    athleteId: text("athlete_id").notNull().default(""),
    athleteName: text("athlete_name").notNull().default(""),
    scopes: text("scopes").notNull().default(""),
    lastSyncAt: timestamp("last_sync_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    uniqueIndex("connected_accounts_account_provider").on(
      t.accountId,
      t.provider,
    ),
  ],
);

export const syncedActivities = pgTable(
  "synced_activities",
  {
    id: serial("id").primaryKey(),
    accountId: integer("account_id").notNull(),
    provider: text("provider").notNull(),
    externalId: text("external_id").notNull(),
    date: text("date").notNull(),
    type: text("type").notNull().default(""),
    name: text("name").notNull().default(""),
    distanceM: doublePrecision("distance_m").notNull().default(0),
    movingSeconds: integer("moving_seconds").notNull().default(0),
    calories: integer("calories").notNull().default(0),
    steps: integer("steps").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    uniqueIndex("synced_activities_unique").on(
      t.accountId,
      t.provider,
      t.externalId,
    ),
    index("idx_synced_activities_account_date").on(t.accountId, t.date),
  ],
);

// Estados OAuth de un solo uso (anti-CSRF), caducan en 15 minutos.
export const oauthStates = pgTable("oauth_states", {
  state: text("state").primaryKey(),
  accountId: integer("account_id").notNull(),
  provider: text("provider").notNull(),
  codeVerifier: text("code_verifier").notNull().default(""),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

/* ------- Entrenadores (0025, orden de Salvador 2026-12-13) ------- */
// Como Harbiz: el entrenador arma rutinas en un solo lugar y el
// cliente abre la app y ve su rutina de hoy, siempre la última,
// sin PDFs por chat. Espejo del modelo de nutriólogos: registro
// con aprobación del creador, código ENT-XXXXXX, el cliente pone
// el código y comparte su avance, cada entrenador ve solo a sus
// clientes, y el entrenador paga $119/mes por cliente (el cliente
// le paga a su entrenador con la app incluida). Las acciones crean
// estas tablas si faltan (ensureTrainerTables en core.ts), así el
// despliegue no depende de correr la migración a mano.

export const trainers = pgTable("trainers", {
  id: serial("id").primaryKey(),
  accountId: integer("account_id").notNull().unique(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  specialty: text("specialty").notNull().default(""),
  experienceYears: integer("experience_years").notNull().default(0),
  city: text("city").notNull().default(""),
  // pendiente | aprobado | rechazado | pausado
  status: text("status").notNull().default("pendiente"),
  code: text("code").unique(),
  // Gratis de por vida, marcado a mano por el creador: sus clientes
  // van pagados sin que pague $119 por cada uno.
  freeForever: integer("free_forever").notNull().default(0),
  // Registro pagando (0026): $119 su primer mes para activarse y
  // recibir su código ENT-. pendiente | confirmado. Sin pago
  // confirmado no se activa (salvo gratis de por vida/fundador).
  registrationPaymentStatus: text("registration_payment_status")
    .notNull()
    .default("pendiente"),
  registrationPaidAt: timestamp("registration_paid_at", {
    withTimezone: true,
  }),
  // Hasta cuándo cubre su pago de registro (30 días por pago). Al
  // vencer sin pago nuevo se corta todo de inmediato, sin gracia.
  registrationPaidUntil: timestamp("registration_paid_until", {
    withTimezone: true,
  }),
  registrationPaymentMethod: text("registration_payment_method")
    .notNull()
    .default(""),
  registrationAmountMxn: integer("registration_amount_mxn"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// Vínculo cliente–entrenador: el cliente pone el código y acepta
// compartir su avance; solo con el vínculo activo el entrenador ve
// a ese cliente. Cobro por cliente: el entrenador paga $119 al mes
// por cada cliente; el creador confirma el pago y cubre 30 días
// (paid_until). payment_status: pendiente | confirmado | vencido.
// Sin pago confirmado (y sin gratis del creador), el cliente pierde
// la rutina de su entrenador y el acceso por esa vía.
export const trainerClients = pgTable(
  "trainer_clients",
  {
    id: serial("id").primaryKey(),
    clientAccountId: integer("client_account_id").notNull(),
    trainerId: integer("trainer_id").notNull(),
    status: text("status").notNull().default("activo"), // activo | revocado
    paymentStatus: text("payment_status").notNull().default("pendiente"),
    paidUntil: timestamp("paid_until", { withTimezone: true }),
    notes: text("notes").notNull().default(""),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    uniqueIndex("trainer_clients_client_trainer").on(
      t.clientAccountId,
      t.trainerId,
    ),
  ],
);

// Rutina plantilla del entrenador: se arma una vez y se asigna a
// uno o varios clientes. Al editarla, todos sus clientes ven la
// última versión al instante (sin PDFs). exercises: lista JSON de
// {exerciseId (catálogo, con video) o "" si es escrito a mano,
// name, sets, reps, restSeconds, suggestedWeightKg, notes}.
// weekday: 0=lunes … 6=domingo, o null con day_label libre
// («Día 1», «Día 2»).
export const trainerRoutines = pgTable("trainer_routines", {
  id: serial("id").primaryKey(),
  trainerId: integer("trainer_id").notNull(),
  name: text("name").notNull(),
  focus: text("focus").notNull().default(""),
  weekday: integer("weekday"),
  dayLabel: text("day_label").notNull().default(""),
  warmup: text("warmup").notNull().default(""),
  notes: text("notes").notNull().default(""),
  exercises: jsonb("exercises").notNull().default([]),
  active: integer("active").notNull().default(1),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// Asignación de una rutina a un cliente. weekday manda para el
// «Plan de hoy» del cliente; si es null se usa el de la plantilla.
export const trainerAssignments = pgTable(
  "trainer_assignments",
  {
    id: serial("id").primaryKey(),
    routineId: integer("routine_id").notNull(),
    trainerId: integer("trainer_id").notNull(),
    clientAccountId: integer("client_account_id").notNull(),
    weekday: integer("weekday"),
    active: integer("active").notNull().default(1),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    uniqueIndex("trainer_assignments_routine_client").on(
      t.routineId,
      t.clientAccountId,
    ),
    index("idx_trainer_assignments_client").on(t.clientAccountId),
  ],
);

// Mensajes entrenador–cliente dentro de la app (texto simple).
export const trainerMessages = pgTable(
  "trainer_messages",
  {
    id: serial("id").primaryKey(),
    trainerId: integer("trainer_id").notNull(),
    clientAccountId: integer("client_account_id").notNull(),
    senderAccountId: integer("sender_account_id").notNull(),
    senderRole: text("sender_role").notNull(), // entrenador | cliente
    text: text("text").notNull(),
    readAt: timestamp("read_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    index("idx_trainer_messages_thread").on(
      t.trainerId,
      t.clientAccountId,
      t.createdAt,
    ),
  ],
);

// Entrenamiento terminado por el cliente (botón «Terminé» en su
// rutina del entrenador): avisa al entrenador por push y queda en
// su avance. Una fila por cliente, rutina y día.
export const trainerCompletions = pgTable(
  "trainer_completions",
  {
    id: serial("id").primaryKey(),
    trainerId: integer("trainer_id").notNull(),
    clientAccountId: integer("client_account_id").notNull(),
    routineId: integer("routine_id"),
    date: text("date").notNull(), // "AAAA-MM-DD" local del cliente
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    uniqueIndex("trainer_completions_unique").on(
      t.clientAccountId,
      t.routineId,
      t.date,
    ),
    index("idx_trainer_completions_client").on(t.clientAccountId, t.date),
  ],
);

// Pagos del entrenador por cliente: historial de cada confirmación
// de $119 del creador, igual que nutritionist_patient_payments.
export const trainerClientPayments = pgTable("trainer_client_payments", {
  id: serial("id").primaryKey(),
  linkId: integer("link_id").notNull(),
  trainerId: integer("trainer_id").notNull(),
  clientAccountId: integer("client_account_id").notNull(),
  amountMxn: integer("amount_mxn").notNull().default(119),
  paymentMethod: text("payment_method").notNull().default(""),
  confirmedBy: integer("confirmed_by"),
  confirmedAt: timestamp("confirmed_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  coversUntil: timestamp("covers_until", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});
