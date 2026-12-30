// Acciones del standalone — puerto 1:1 de las 45 acciones del
// actions.ts de Muse (mismos nombres, mismas reglas, mismas formas
// de respuesta que el cliente ya usa), sin el SDK de Muse:
//  - ctx.db                 -> Drizzle sobre Postgres (Neon)
//  - ctx.agent.spawnTask    -> servicios directos: Resend (correos),
//                              Stripe (enlaces y comprobación) y la
//                              detección contra avisos de banco
//                              verificados (services/detection.ts)
//  - ctx.inference.complete -> services/inference.ts (proveedor
//                              compatible con OpenAI, explícito)
//  - cron de Muse         -> payments-sweep.ts (setInterval 1 min)
// Las acciones que en Muse solo llamaba el agente del dueño
// (savePaymentVerification / saveGuestPaymentVerification) aquí exigen
// el encabezado interno x-internal-key = INTERNAL_ACTION_SECRET.
import { and, asc, desc, eq, gt, isNull, lt, sql } from "drizzle-orm";
import { z } from "zod";
import { db, schema } from "./db.js";
import * as core from "./core.js";
import {
  ACCESS_CODE_MS,
  MEMBERSHIP_PRICE_MXN,
  NEW_USER_PRICE_MXN,
  OWNER_USERNAME,
  SESSION_MAX_AGE_MS,
  TRIAL_MS,
  activateGuestAccess,
  activateMembership,
  countPaidMonthsForGuest,
  countPaidMonthsForMember,
  ensureAccessRow,
  ensureMembership,
  expectedPriceForGuest,
  expectedPriceForMember,
  getNewUserOffer,
  issueAccessCode,
  issueGuestPaymentCode,
  issueGuestPaymentCodeDetailed,
  issueIngresoCode,
  issueIngresoCodeDetailed,
  issueMemberPaymentCode,
  issueMemberPaymentCodeDetailed,
  loadAccessByEmail,
  loadMembership,
  membershipMonthForPaidMonths,
  membershipOutFor,
  requireAccess,
  requireAccount,
  setNewUserOffer,
  toGuestOut,
} from "./core.js";
import {
  analyzeFoodImage,
  inferenceConfigured,
  translateArray,
  InferenceNotConfiguredError,
  type FoodItem,
} from "./services/inference.js";
import {
  applyFixedTable,
  estimateFromWrittenDetail,
  FOOD_TABLE,
  normalizeFoodName,
} from "./services/foodEstimate.js";
import {
  askNutritionist as askNutritionistService,
  sanitizeNutritionistContext,
} from "./services/nutritionist.js";
import {
  askChef as askChefService,
  sanitizeChefRequest,
} from "./services/chef.js";
import {
  cancelStripeSubscriptionById,
  cardTotalMajorFor,
  createCardSubscription,
  createPaymentLink,
  createTrainerRegistrationCardPayment,
  findActiveSubscriptionForGuest,
  findActiveSubscriptionForMember,
  listActiveSubscriptions,
} from "./services/stripe.js";
import { sendPaymentLinkEmail } from "./services/email.js";
import {
  getDeliveryPrefs,
  normalizeWhatsAppNumber,
  setDeliveryPrefs,
  setRoutineEmailOptedOut,
  whatsappConfigured,
} from "./services/dailyEmail.js";
import { runPaymentSweep } from "./payments-sweep.js";
import { runPushSweep } from "./push-sweep.js";
import {
  DEFAULT_MEAL_TIMES,
  getVapidPublicKey,
  sendPushToSubscription,
} from "./services/push.js";
import {
  CONNECT_PROVIDERS,
  PROVIDERS,
  connectStatus,
  isConnectProvider,
  stepsCalories,
  stepsDistanceKm,
  syncProvider,
  type ConnectProvider,
} from "./services/connect.js";
import { attemptCedulaVerification } from "./services/sep.js";
import {
  prescriptionText,
  routineDayLabel,
  trainerMonthlyTotal,
} from "./services/trainer.js";

export interface ActionMeta {
  internal: boolean; // true si llegó x-internal-key válido
}
export type Handler = (args: unknown, meta: ActionMeta) => Promise<unknown>;

/* ------------------------- Métricas (idénticas) ------------------------- */

export interface Metrics {
  bmi: number;
  bmiCategory: "bajo_peso" | "normal" | "sobrepeso" | "obesidad";
  bodyFatPct: number | null;
  fatMassKg: number | null;
  leanMassKg: number | null;
  bmr: number;
  tdee: number;
  targetCalories: number;
  proteinG: number;
  healthyWeightMinKg: number;
  healthyWeightMaxKg: number;
}

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

export function computeMetrics(p: {
  sex: "femenino" | "masculino";
  age: number;
  weightKg: number;
  heightCm: number;
  waistCm: number | null;
  neckCm: number | null;
  hipCm: number | null;
  goal:
    | "bajar_grasa"
    | "subir_peso"
    | "ganar_musculo"
    | "mantenerse"
    | "diabetes"
    | "gastrointestinal";
  daysPerWeek: number;
}): Metrics {
  const heightM = p.heightCm / 100;
  const bmi = p.weightKg / (heightM * heightM);
  const bmiCategory: Metrics["bmiCategory"] =
    bmi < 18.5 ? "bajo_peso" : bmi < 25 ? "normal" : bmi < 30 ? "sobrepeso" : "obesidad";
  let bodyFatPct: number | null = null;
  if (p.waistCm != null && p.neckCm != null && p.waistCm > p.neckCm) {
    const log10 = (n: number) => Math.log10(n);
    if (p.sex === "masculino") {
      const denom =
        1.0324 - 0.19077 * log10(p.waistCm - p.neckCm) + 0.15456 * log10(p.heightCm);
      bodyFatPct = 495 / denom - 450;
    } else if (p.hipCm != null && p.waistCm + p.hipCm > p.neckCm) {
      const denom =
        1.29579 -
        0.35004 * log10(p.waistCm + p.hipCm - p.neckCm) +
        0.221 * log10(p.heightCm);
      bodyFatPct = 495 / denom - 450;
    }
    if (bodyFatPct != null && (bodyFatPct < 2 || bodyFatPct > 60)) bodyFatPct = null;
  }
  const fatMassKg = bodyFatPct != null ? round1((p.weightKg * bodyFatPct) / 100) : null;
  const leanMassKg = fatMassKg != null ? round1(p.weightKg - fatMassKg) : null;
  const bmr =
    10 * p.weightKg + 6.25 * p.heightCm - 5 * p.age + (p.sex === "masculino" ? 5 : -161);
  const factor = p.daysPerWeek <= 2 ? 1.375 : p.daysPerWeek <= 4 ? 1.55 : 1.725;
  const tdee = bmr * factor;
  // Plan de la nutrióloga (Fernanda) para quien quiere bajar de peso:
  // la referencia es un estimado de 1600 kcal en mujeres y 1900 kcal
  // en hombres, pero se ajusta a cada paciente: nunca por arriba de su
  // gasto menos el déficit (TDEE − 400), con piso de 1200 kcal. El TMB
  // y el TDEE reales se siguen mostrando.
  // Idéntico al cálculo del cliente (client/src/offline.ts).
  const targetCalories =
    p.goal === "bajar_grasa"
      ? Math.max(
          1200,
          Math.min(
            p.sex === "femenino" ? 1600 : 1900,
            Math.round(tdee - 400),
          ),
        )
      : p.goal === "ganar_musculo" || p.goal === "subir_peso"
        ? Math.round(tdee + 300)
        : Math.round(tdee);
  const proteinPerKg =
    p.goal === "bajar_grasa" || p.goal === "subir_peso"
      ? 2.0
      : p.goal === "ganar_musculo"
        ? 2.2
        : 1.8;
  return {
    bmi: round1(bmi),
    bmiCategory,
    bodyFatPct: bodyFatPct != null ? round1(bodyFatPct) : null,
    fatMassKg,
    leanMassKg,
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    targetCalories,
    proteinG: Math.round(p.weightKg * proteinPerKg),
    healthyWeightMinKg: round1(18.5 * heightM * heightM),
    healthyWeightMaxKg: round1(24.9 * heightM * heightM),
  };
}

/* ------------------------------ Validación ------------------------------ */

const usernameField = z
  .string()
  .trim()
  .toLowerCase()
  .min(3, "El nombre de usuario debe tener al menos 3 caracteres.")
  .max(30)
  .regex(/^[a-z0-9_.-]+$/, "Usa solo letras, números, punto, guion o guion bajo.");
const passwordField = z.string().min(6, "La contraseña debe tener al menos 6 caracteres.").max(200);
const emailField = z
  .string()
  .trim()
  .toLowerCase()
  .max(120)
  .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Escribe un correo válido.");
const tokenField = z.string().max(200);
const codeField = z.string().trim().regex(/^\d{6}$/, "El código son 6 dígitos.");

// Horarios de recordatorios que el cliente manda al suscribirse a los
// avisos push (los mismos que guarda en el dispositivo).
const pushSettingsField = z.object({
  waterOn: z.boolean(),
  waterStart: z.string().regex(/^\d{2}:\d{2}$/),
  waterEnd: z.string().regex(/^\d{2}:\d{2}$/),
  waterEveryH: z.number().int().min(1).max(6),
  exerciseOn: z.boolean(),
  exerciseTime: z.string().regex(/^\d{2}:\d{2}$/),
});

function parse<S extends z.ZodType>(schemaArg: S, args: unknown): z.infer<S> {
  const r = schemaArg.safeParse(args);
  if (!r.success) {
    throw new Error(r.error.issues[0]?.message ?? "Datos no válidos.");
  }
  return r.data;
}

const ok = { ok: true as const };

async function accountByUsername(username: string) {
  const rows = await db
    .select()
    .from(schema.accounts)
    .where(eq(schema.accounts.username, username))
    .limit(1);
  return rows[0] ?? null;
}

// Código de usuario estable para el panel y el Excel: USR-00007 para
// cuentas, INV-00007 para invitados por correo. No es el código de
// acceso de 6 dígitos (ese vence en 30 minutos y nunca se guarda en
// claro): es el identificador del usuario en los reportes.
function userCodeFor(id: number, prefix = "USR"): string {
  return `${prefix}-${String(id).padStart(5, "0")}`;
}

// Reclamo de las filas sin cuenta (época de un solo usuario): SOLO la
// cuenta "salvador" al registrarse, igual que en Muse.
async function claimLegacyRows(accountId: number): Promise<void> {
  await db
    .update(schema.profiles)
    .set({ accountId })
    .where(isNull(schema.profiles.accountId));
  await db
    .update(schema.evaluations)
    .set({ accountId })
    .where(isNull(schema.evaluations.accountId));
  await db
    .update(schema.workoutLogs)
    .set({ accountId })
    .where(isNull(schema.workoutLogs.accountId));
}

/* ----------------------------- Nutriólogos ------------------------------ */
// Ayudas del panel de nutriólogos: la dieta del doctor se guarda en el
// mismo formato de DietMeal de la app (nombre, calorías, proteína y
// opciones de alimento + cantidad + calorías), para que el paciente la
// vea en digital con todas sus opciones y en físico, en PDF.

const cedulaField = z
  .string()
  .trim()
  .regex(
    /^\d{6,8}$/,
    "La cédula son 7 u 8 dígitos, sin letras ni guiones. Si el creador te autorizó, escribe tu código de acceso de 6 dígitos.",
  );

const doctorMealField = z.object({
  name: z.string().trim().min(2).max(60),
  calories: z.number().int().min(0).max(3000),
  proteinG: z.number().int().min(0).max(300),
  options: z
    .array(z.string().trim().min(2).max(200))
    .min(1)
    .max(10),
});

const doctorDietField = z.object({
  meals: z.array(doctorMealField).min(1).max(8),
  calories: z.number().int().min(500).max(6000),
  proteinG: z.number().int().min(0).max(500),
  fatG: z.number().int().min(0).max(300).default(0),
  carbsG: z.number().int().min(0).max(800).default(0),
  waterLiters: z.number().min(0).max(6).default(2),
  notes: z.string().trim().max(1000).default(""),
});

type DoctorMealInput = z.infer<typeof doctorMealField>;

// La dieta del doctor, en el formato DietPlan que la app ya sabe
// mostrar (pantalla y PDF): mismas comidas, mismo resumen. Lo que no
// trae la dieta del doctor (Arma tu plato, consejos automáticos) va
// vacío y la pantalla no muestra esas secciones.
function doctorDietToPlan(
  meals: DoctorMealInput[],
  totals: {
    calories: number;
    proteinG: number;
    fatG: number;
    carbsG: number;
    waterLiters: number;
    notes: string;
  },
  nutritionistName: string,
) {
  const totalMealCalories =
    meals.reduce((sum, m) => sum + m.calories, 0) || totals.calories;
  return {
    calories: totals.calories,
    proteinG: totals.proteinG,
    fatG: totals.fatG,
    carbsG: totals.carbsG,
    waterLiters: totals.waterLiters,
    bmiNote: `Dieta hecha para ti por ${nutritionistName}.`,
    meals: meals.map((m) => ({
      name: m.name,
      pct:
        totalMealCalories > 0
          ? Math.round((m.calories / totalMealCalories) * 100)
          : 0,
      calories: m.calories,
      proteinG: m.proteinG,
      options: m.options,
    })),
    tips:
      totals.notes.trim() !== ""
        ? [totals.notes.trim()]
        : [
            "Sigue tu dieta como te la dejó tu nutriólogo: las porciones ya están ajustadas a ti.",
          ],
    conditionNotes: [],
    foodGroups: [],
    plateRule: [],
    plateExtra: "",
  };
}

// El nutriólogo de una cuenta, solo si su panel está activo (aprobado
// por el creador y con cédula verificada). Sin eso, el panel no se abre.
async function requireApprovedNutritionist(accountId: number) {
  const nut = await core.loadNutritionistByAccountId(accountId);
  if (!core.isNutritionistApproved(nut)) {
    throw new Error(
      "Tu panel de nutriólogo no está activo: falta que tu cédula se verifique en la SEP. En cuanto se verifique se activa solo, sin aprobación de nadie.",
    );
  }
  return nut as NonNullable<typeof nut>;
}

// El gym del que una cuenta es dueña (migración 0012): solo el dueño
// de ese gym ve y mueve a sus clientes. Sin gym propio, el panel del
// dueño no se abre.
async function requireGymOwner(accountId: number) {
  const gym = await core.loadGymByOwnerAccountId(accountId);
  if (!gym) {
    throw new Error(
      "Esta opción es solo para la cuenta del dueño de un gimnasio.",
    );
  }
  return gym;
}

// Vínculo activo entre un paciente y un nutriólogo (o null si no hay).
async function loadActiveLink(
  patientAccountId: number,
  nutritionistId: number,
) {
  const rows = await db
    .select()
    .from(schema.patientNutritionistLinks)
    .where(
      and(
        eq(schema.patientNutritionistLinks.patientAccountId, patientAccountId),
        eq(schema.patientNutritionistLinks.nutritionistId, nutritionistId),
        eq(schema.patientNutritionistLinks.status, "activo"),
      ),
    )
    .limit(1);
  return rows[0] ?? null;
}

// Vínculo PAGADO entre un paciente y su nutriólogo (o null): el
// nutriólogo tiene un pago confirmado vigente por este paciente, o el
// creador lo marcó gratis. Sin pago, el paciente pierde la dieta del
// doctor y el vínculo: el nutriólogo no ve su seguimiento ni le hace
// dieta hasta que se confirme el pago.
async function loadPaidLink(
  patientAccountId: number,
  nutritionistId: number,
) {
  const link = await loadActiveLink(patientAccountId, nutritionistId);
  if (!link) return null;
  const nut = await core.loadNutritionistById(nutritionistId);
  if (!core.isNutritionistLinkPaid(link, nut)) return null;
  return link;
}

// Credenciales de entrada por QR de un paciente (o null si no tiene):
// su usuario y su código aleatorio, que el QR de su dieta codifica
// para entrar directo a la app. Si no tiene, se le crean al guardar
// su primera dieta.
async function loadQrCredentials(accountId: number) {
  const rows = await db
    .select()
    .from(schema.patientQrCredentials)
    .where(eq(schema.patientQrCredentials.accountId, accountId))
    .limit(1);
  return rows[0] ?? null;
}

async function ensureQrCredentials(accountId: number) {
  const existing = await loadQrCredentials(accountId);
  if (existing) return existing;
  const inserted = await db
    .insert(schema.patientQrCredentials)
    .values({ accountId, code: core.newPatientQrCode() })
    .returning();
  const row = inserted[0];
  if (!row) throw new Error("No se pudieron crear las credenciales QR.");
  return row;
}

// Una lista guardada como texto ("maní, gluten") a arreglo, como lo
// espera el panel del nutriólogo.
function splitList(text: string | null | undefined): string[] {
  if (!text) return [];
  return text
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

// La dieta activa del doctor para un paciente (o null si no tiene).
async function loadActiveDoctorDiet(patientAccountId: number) {
  const rows = await db
    .select()
    .from(schema.doctorDiets)
    .where(
      and(
        eq(schema.doctorDiets.patientAccountId, patientAccountId),
        eq(schema.doctorDiets.active, 1),
      ),
    )
    .orderBy(desc(schema.doctorDiets.updatedAt))
    .limit(1);
  return rows[0] ?? null;
}

// ¿El paciente tiene una dieta del doctor activa y pagada? Si la
// tiene, esa dieta manda sobre la automática: no puede guardar un
// plato armado como su comida (saveCustomPlate lo frena).
async function hasPaidDoctorDiet(patientAccountId: number): Promise<boolean> {
  const diet = await loadActiveDoctorDiet(patientAccountId);
  if (!diet) return false;
  const nut = await core.loadNutritionistById(diet.nutritionistId);
  if (!nut || !core.isNutritionistApproved(nut)) return false;
  const link = await loadActiveLink(patientAccountId, nut.id);
  return !!link && core.isNutritionistLinkPaid(link, nut);
}

// Un ingrediente de un plato guardado, como viene del cliente.
// Se valida cada campo antes de guardarlo.
const plateItemSchema = z.object({
  optionId: z.string().min(1).max(80),
  group: z.string().min(1).max(40),
  label: z.string().min(1).max(120),
  qty: z.string().max(40),
  dish: z.string().max(120),
  short: z.string().max(60),
  kcal: z.number().int().min(0).max(1500),
  proteinG: z.number().min(0).max(150),
  portions: z.number().int().min(1).max(10),
});

// Lee los ingredientes guardados de un plato: si el texto no es una
// lista válida, se devuelve la lista vacía en vez de romper la dieta.
function parsePlateItems(raw: string): z.infer<typeof plateItemSchema>[] {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (it): it is z.infer<typeof plateItemSchema> =>
        !!it &&
        typeof it === "object" &&
        typeof (it as Record<string, unknown>).optionId === "string" &&
        typeof (it as Record<string, unknown>).label === "string" &&
        typeof (it as Record<string, unknown>).kcal === "number" &&
        typeof (it as Record<string, unknown>).proteinG === "number" &&
        typeof (it as Record<string, unknown>).portions === "number",
    );
  } catch {
    return [];
  }
}

/* ----------------- Mejoras tipo Fition (0022) ----------------- */
// Registro de pesos por serie, medidas del cuerpo con meta,
// macros del día y registro rápido de comidas. Solo con pago
// activo (o gratis de por vida / fundador / gym / nutriólogo,
// igual que el resto de la app: membershipOutFor ya junta todo
// eso en `active`). Las tablas se crean solas si faltan, para
// que el despliegue no dependa de correr la migración a mano
// (la migración 0022 queda como registro y es idempotente).

let fitionTablesReady: Promise<void> | null = null;
function ensureFitionTables(): Promise<void> {
  if (!fitionTablesReady) {
    fitionTablesReady = (async () => {
      await db.execute(sql`
        CREATE TABLE IF NOT EXISTS set_logs (
          id serial PRIMARY KEY,
          account_id integer NOT NULL,
          date text NOT NULL,
          exercise_id text NOT NULL,
          exercise_name text NOT NULL DEFAULT '',
          set_index integer NOT NULL,
          weight_kg double precision NOT NULL DEFAULT 0,
          reps integer NOT NULL DEFAULT 0,
          done integer NOT NULL DEFAULT 1,
          created_at timestamptz NOT NULL DEFAULT now(),
          updated_at timestamptz NOT NULL DEFAULT now()
        )`);
      await db.execute(sql`
        CREATE UNIQUE INDEX IF NOT EXISTS set_logs_account_date_exercise_set
          ON set_logs (account_id, date, exercise_id, set_index)`);
      await db.execute(sql`
        CREATE INDEX IF NOT EXISTS idx_set_logs_account_exercise
          ON set_logs (account_id, exercise_id, date)`);
      await db.execute(sql`
        CREATE TABLE IF NOT EXISTS body_measures (
          id serial PRIMARY KEY,
          account_id integer NOT NULL,
          date text NOT NULL,
          measure text NOT NULL,
          value double precision NOT NULL,
          created_at timestamptz NOT NULL DEFAULT now(),
          updated_at timestamptz NOT NULL DEFAULT now()
        )`);
      await db.execute(sql`
        CREATE UNIQUE INDEX IF NOT EXISTS body_measures_account_date_measure
          ON body_measures (account_id, date, measure)`);
      await db.execute(sql`
        CREATE TABLE IF NOT EXISTS measure_goals (
          account_id integer NOT NULL,
          measure text NOT NULL,
          target double precision NOT NULL,
          updated_at timestamptz NOT NULL DEFAULT now(),
          PRIMARY KEY (account_id, measure)
        )`);
      await db.execute(sql`
        ALTER TABLE food_logs ADD COLUMN IF NOT EXISTS meal text NOT NULL DEFAULT ''`);
      // Escáner de código de barras, ayuno y retos (0023).
      await db.execute(sql`
        CREATE TABLE IF NOT EXISTS barcode_products (
          id serial PRIMARY KEY,
          code text NOT NULL UNIQUE,
          name text NOT NULL,
          brand text NOT NULL DEFAULT '',
          kcal_100 double precision NOT NULL,
          protein_100 double precision,
          carbs_100 double precision,
          fat_100 double precision,
          serving_grams double precision,
          source text NOT NULL DEFAULT 'openfoodfacts',
          created_by_account_id integer,
          created_at timestamptz NOT NULL DEFAULT now(),
          updated_at timestamptz NOT NULL DEFAULT now()
        )`);
      await db.execute(sql`
        CREATE TABLE IF NOT EXISTS fasting_sessions (
          id serial PRIMARY KEY,
          account_id integer NOT NULL,
          plan text NOT NULL DEFAULT '16:8',
          target_hours double precision NOT NULL,
          started_at timestamptz NOT NULL,
          ends_at timestamptz NOT NULL,
          ended_at timestamptz,
          completed integer NOT NULL DEFAULT 0,
          notified_at timestamptz,
          created_at timestamptz NOT NULL DEFAULT now()
        )`);
      await db.execute(sql`
        CREATE INDEX IF NOT EXISTS idx_fasting_account
          ON fasting_sessions (account_id, started_at)`);
      await db.execute(sql`
        CREATE TABLE IF NOT EXISTS challenge_participants (
          account_id integer PRIMARY KEY,
          opted_in integer NOT NULL DEFAULT 0,
          updated_at timestamptz NOT NULL DEFAULT now()
        )`);
      await db.execute(sql`
        CREATE TABLE IF NOT EXISTS challenge_likes (
          id serial PRIMARY KEY,
          from_account_id integer NOT NULL,
          to_account_id integer NOT NULL,
          month_key text NOT NULL,
          created_at timestamptz NOT NULL DEFAULT now()
        )`);
      await db.execute(sql`
        CREATE UNIQUE INDEX IF NOT EXISTS challenge_likes_from_to_month
          ON challenge_likes (from_account_id, to_account_id, month_key)`);
      // Pasos, calorías en vivo y reloj conectado (0024).
      await db.execute(sql`
        CREATE TABLE IF NOT EXISTS step_days (
          account_id integer NOT NULL,
          date text NOT NULL,
          steps integer NOT NULL DEFAULT 0,
          goal integer NOT NULL DEFAULT 8000,
          source text NOT NULL DEFAULT 'telefono',
          goal_notified_at timestamptz,
          created_at timestamptz NOT NULL DEFAULT now(),
          updated_at timestamptz NOT NULL DEFAULT now(),
          PRIMARY KEY (account_id, date)
        )`);
      await db.execute(sql`
        CREATE TABLE IF NOT EXISTS step_settings (
          account_id integer PRIMARY KEY,
          goal integer NOT NULL DEFAULT 8000,
          reminders_on integer NOT NULL DEFAULT 1,
          updated_at timestamptz NOT NULL DEFAULT now()
        )`);
      await db.execute(sql`
        CREATE TABLE IF NOT EXISTS connected_accounts (
          account_id integer NOT NULL,
          provider text NOT NULL,
          access_token_enc text NOT NULL DEFAULT '',
          refresh_token_enc text NOT NULL DEFAULT '',
          expires_at timestamptz,
          athlete_id text NOT NULL DEFAULT '',
          athlete_name text NOT NULL DEFAULT '',
          scopes text NOT NULL DEFAULT '',
          last_sync_at timestamptz,
          created_at timestamptz NOT NULL DEFAULT now(),
          updated_at timestamptz NOT NULL DEFAULT now(),
          PRIMARY KEY (account_id, provider)
        )`);
      await db.execute(sql`
        CREATE TABLE IF NOT EXISTS synced_activities (
          id serial PRIMARY KEY,
          account_id integer NOT NULL,
          provider text NOT NULL,
          external_id text NOT NULL,
          date text NOT NULL,
          type text NOT NULL DEFAULT '',
          name text NOT NULL DEFAULT '',
          distance_m double precision NOT NULL DEFAULT 0,
          moving_seconds integer NOT NULL DEFAULT 0,
          calories integer NOT NULL DEFAULT 0,
          steps integer NOT NULL DEFAULT 0,
          created_at timestamptz NOT NULL DEFAULT now()
        )`);
      await db.execute(sql`
        CREATE UNIQUE INDEX IF NOT EXISTS synced_activities_unique
          ON synced_activities (account_id, provider, external_id)`);
      await db.execute(sql`
        CREATE INDEX IF NOT EXISTS idx_synced_activities_account_date
          ON synced_activities (account_id, date)`);
      await db.execute(sql`
        CREATE TABLE IF NOT EXISTS oauth_states (
          state text PRIMARY KEY,
          account_id integer NOT NULL,
          provider text NOT NULL,
          code_verifier text NOT NULL DEFAULT '',
          expires_at timestamptz NOT NULL,
          created_at timestamptz NOT NULL DEFAULT now()
        )`);
    })().catch((err) => {
      fitionTablesReady = null;
      throw err;
    });
  }
  return fitionTablesReady;
}

async function requirePaidAccount(token: string) {
  const account = await requireAccount(token);
  const m = await membershipOutFor(account.id);
  if (!m.active && !m.freeForever && !m.isOwner) {
    throw new Error(
      "Esta parte es para miembros con pago activo. Activa tu membresía para usarla.",
    );
  }
  await ensureFitionTables();
  return account;
}

/* ------- Pasos, calorías en vivo y reloj (0024) ------- */

const DEFAULT_STEP_GOAL = 8000;

async function weightKgFor(accountId: number): Promise<number> {
  const rows = await db
    .select({ weightKg: schema.profiles.weightKg })
    .from(schema.profiles)
    .where(eq(schema.profiles.accountId, accountId))
    .limit(1);
  return rows[0]?.weightKg ?? 70;
}

async function stepSettingsFor(accountId: number) {
  const rows = await db
    .select()
    .from(schema.stepSettings)
    .where(eq(schema.stepSettings.accountId, accountId))
    .limit(1);
  return {
    goal: rows[0]?.goal ?? DEFAULT_STEP_GOAL,
    remindersOn: (rows[0]?.remindersOn ?? 1) === 1,
  };
}

// Aviso push a todos los dispositivos de la cuenta. Si el reloj
// recibe los avisos del teléfono, también le llega a él.
async function pushToAccount(
  accountId: number,
  title: string,
  body: string,
): Promise<void> {
  try {
    const subs = await db
      .select()
      .from(schema.pushSubscriptions)
      .where(eq(schema.pushSubscriptions.accountId, accountId));
    for (const sub of subs) {
      const status = await sendPushToSubscription(sub, {
        title,
        body,
        url: "/",
      });
      if (status === "gone") {
        await db
          .delete(schema.pushSubscriptions)
          .where(eq(schema.pushSubscriptions.id, sub.id));
      }
    }
  } catch (err) {
    console.error("[pasos] No se pudo mandar el aviso:", err);
  }
}

async function connectionsOut(accountId: number) {
  const rows = await db
    .select()
    .from(schema.connectedAccounts)
    .where(eq(schema.connectedAccounts.accountId, accountId));
  const status = connectStatus();
  return CONNECT_PROVIDERS.map((p) => {
    const row = rows.find((r) => r.provider === p);
    return {
      provider: p,
      label: PROVIDERS[p].label,
      note: PROVIDERS[p].note,
      configured: status[p].configured,
      connected: Boolean(row),
      athleteName: row?.athleteName ?? "",
      lastSyncAt: row?.lastSyncAt?.toISOString() ?? null,
    };
  });
}

const dateField = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const MEASURE_KEYS = [
  "brazo",
  "pecho",
  "cintura",
  "cadera",
  "muslo",
  "pantorrilla",
  "cuello",
  "peso",
] as const;
const MEAL_KEYS = ["desayuno", "comida", "cena", "colacion"] as const;

/* ------- Escáner, voz, ayuno, retos y racha (0023) ------- */

const barcodeField = z
  .string()
  .trim()
  .regex(/^\d{8,14}$/, "El código debe tener de 8 a 14 números.");

interface BarcodeProductOut {
  code: string;
  name: string;
  brand: string;
  kcal100: number;
  protein100: number | null;
  carbs100: number | null;
  fat100: number | null;
  servingGrams: number | null;
  source: string;
}

function barcodeOut(row: {
  code: string;
  name: string;
  brand: string;
  kcal100: number;
  protein100: number | null;
  carbs100: number | null;
  fat100: number | null;
  servingGrams: number | null;
  source: string;
}): BarcodeProductOut {
  return {
    code: row.code,
    name: row.name,
    brand: row.brand,
    kcal100: row.kcal100,
    protein100: row.protein100,
    carbs100: row.carbs100,
    fat100: row.fat100,
    servingGrams: row.servingGrams,
    source: row.source,
  };
}

// Busca el producto en Open Food Facts (base pública y gratis).
// Devuelve null si no está o si no trae calorías de etiqueta.
async function fetchOpenFoodFacts(
  code: string,
): Promise<Omit<BarcodeProductOut, "code" | "source"> | null> {
  const url =
    `https://world.openfoodfacts.org/api/v2/product/${code}.json` +
    "?fields=product_name,product_name_es,brands,nutriments,serving_quantity";
  const res = await fetch(url, {
    headers: {
      "user-agent":
        "EjercicioYNutricion/1.0 (contacto: moralessalvador781@gmail.com)",
    },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) return null;
  const data = (await res.json()) as {
    status?: number;
    product?: {
      product_name?: string;
      product_name_es?: string;
      brands?: string;
      serving_quantity?: number | string;
      nutriments?: Record<string, number | string | undefined>;
    };
  };
  const p = data.product;
  if (data.status !== 1 || !p) return null;
  const n = p.nutriments ?? {};
  const num = (v: number | string | undefined): number | null => {
    const x = typeof v === "string" ? Number(v) : v;
    return typeof x === "number" && Number.isFinite(x) && x >= 0 ? x : null;
  };
  let kcal100 = num(n["energy-kcal_100g"]);
  if (kcal100 == null) {
    const kj = num(n["energy-kj_100g"]) ?? num(n["energy_100g"]);
    if (kj != null) kcal100 = Math.round((kj / 4.184) * 10) / 10;
  }
  const name = (p.product_name_es || p.product_name || "").trim();
  if (kcal100 == null || name === "") return null;
  const serving = num(p.serving_quantity);
  return {
    name: name.slice(0, 120),
    brand: (p.brands ?? "").split(",")[0].trim().slice(0, 80),
    kcal100,
    protein100: num(n["proteins_100g"]),
    carbs100: num(n["carbohydrates_100g"]),
    fat100: num(n["fat_100g"]),
    servingGrams: serving != null && serving > 0 ? serving : null,
  };
}

// Días con actividad (entrenamiento o registro de comida) de una
// cuenta, como conjunto de fechas "AAAA-MM-DD". De aquí salen la
// racha y el progreso de los retos, sin tablas nuevas.
async function activityDays(accountId: number): Promise<{
  foodDays: Set<string>;
  trainDays: Set<string>;
}> {
  const food = await db
    .select({ date: schema.foodLogs.date })
    .from(schema.foodLogs)
    .where(eq(schema.foodLogs.accountId, accountId));
  const sets = await db
    .select({ date: schema.setLogs.date })
    .from(schema.setLogs)
    .where(eq(schema.setLogs.accountId, accountId));
  const workouts = await db
    .select({ date: schema.workoutLogs.date })
    .from(schema.workoutLogs)
    .where(eq(schema.workoutLogs.accountId, accountId));
  return {
    foodDays: new Set(food.map((r) => r.date)),
    trainDays: new Set([
      ...sets.map((r) => r.date),
      ...workouts.map((r) => r.date),
    ]),
  };
}

function shiftDayKey(dayKey: string, deltaDays: number): string {
  const d = new Date(`${dayKey}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + deltaDays);
  return d.toISOString().slice(0, 10);
}

function computeStreak(
  days: Set<string>,
  todayKey: string,
): { current: number; best: number; activeToday: boolean } {
  const sorted = [...days].sort();
  let best = 0;
  let run = 0;
  let prev: string | null = null;
  for (const day of sorted) {
    run = prev != null && shiftDayKey(prev, 1) === day ? run + 1 : 1;
    if (run > best) best = run;
    prev = day;
  }
  // La racha sigue viva si hoy ya registró o si ayer registró y
  // hoy aún puede hacerlo.
  let cursor: string | null = days.has(todayKey)
    ? todayKey
    : days.has(shiftDayKey(todayKey, -1))
      ? shiftDayKey(todayKey, -1)
      : null;
  let current = 0;
  while (cursor != null && days.has(cursor)) {
    current++;
    cursor = shiftDayKey(cursor, -1);
  }
  return { current, best, activeToday: days.has(todayKey) };
}


/* ------- Entrenadores (0025): rutinas como Harbiz ------- */
// El entrenador arma rutinas en un solo lugar; el cliente ve su
// rutina de hoy, siempre la última. Espejo de nutriólogos.

const trainerExerciseField = z.object({
  exerciseId: z.string().trim().max(80).default(""),
  name: z.string().trim().min(2).max(120),
  sets: z.number().int().min(1).max(10).default(3),
  reps: z.string().trim().min(1).max(30).default("12"),
  restSeconds: z.number().int().min(0).max(600).default(60),
  suggestedWeightKg: z.number().min(0).max(500).nullable().default(null),
  notes: z.string().trim().max(300).default(""),
});

const trainerRoutineField = z.object({
  name: z.string().trim().min(2).max(120),
  focus: z.string().trim().max(120).default(""),
  weekday: z.number().int().min(0).max(6).nullable().default(null),
  dayLabel: z.string().trim().max(40).default(""),
  warmup: z.string().trim().max(300).default(""),
  notes: z.string().trim().max(1000).default(""),
  exercises: z.array(trainerExerciseField).min(1).max(30),
});

type TrainerExerciseInput = z.infer<typeof trainerExerciseField>;

// El entrenador de una cuenta, solo si su panel está activo
// (aprobado por el creador). Sin eso, el panel no se abre.
async function requireApprovedTrainer(accountId: number) {
  const trainer = await core.loadTrainerByAccountId(accountId);
  if (!core.isTrainerApproved(trainer)) {
    throw new Error(
      "Tu panel de entrenador no está activo: paga tu registro y se activa solo en cuanto se detecte el pago, sin aprobación de nadie. Si tu periodo venció sin pago, quedó cancelado de inmediato; al pagar se reactiva solo.",
    );
  }
  return trainer as NonNullable<typeof trainer>;
}

// Vínculo activo entre un cliente y un entrenador (o null).
async function loadActiveTrainerLink(
  clientAccountId: number,
  trainerId: number,
) {
  await core.ensureTrainerTables();
  const rows = await db
    .select()
    .from(schema.trainerClients)
    .where(
      and(
        eq(schema.trainerClients.clientAccountId, clientAccountId),
        eq(schema.trainerClients.trainerId, trainerId),
        eq(schema.trainerClients.status, "activo"),
      ),
    )
    .limit(1);
  return rows[0] ?? null;
}

// Vínculo PAGADO (o null): sin pago confirmado el cliente pierde
// la rutina de su entrenador y el entrenador no ve su avance.
async function loadPaidTrainerLink(
  clientAccountId: number,
  trainerId: number,
) {
  const link = await loadActiveTrainerLink(clientAccountId, trainerId);
  if (!link) return null;
  const trainer = await core.loadTrainerById(trainerId);
  if (!core.isTrainerLinkPaid(link, trainer)) return null;
  return link;
}

function trainerRoutineOut(
  routine: typeof schema.trainerRoutines.$inferSelect,
  assignment?: typeof schema.trainerAssignments.$inferSelect | null,
) {
  const exercises = (
    Array.isArray(routine.exercises) ? routine.exercises : []
  ) as TrainerExerciseInput[];
  const weekday = assignment?.weekday ?? routine.weekday;
  return {
    id: routine.id,
    assignmentId: assignment?.id ?? null,
    trainerId: routine.trainerId,
    name: routine.name,
    focus: routine.focus,
    weekday,
    dayLabel: routineDayLabel(weekday, routine.dayLabel),
    warmup: routine.warmup,
    notes: routine.notes,
    exercises: exercises.map((ex) => ({
      ...ex,
      prescription: prescriptionText(ex),
    })),
    exerciseCount: exercises.length,
    updatedAt: routine.updatedAt.toISOString(),
  };
}

// Avance de un cliente para su entrenador: racha, pasos y calorías
// de hoy, medidas recientes y entrenamientos hechos. Solo se llama
// con el vínculo pagado (sin pago no se atiende, como nutriólogos).
async function trainerClientProgress(
  clientAccountId: number,
  todayKey: string,
) {
  const profileRows = await db
    .select()
    .from(schema.profiles)
    .where(eq(schema.profiles.accountId, clientAccountId))
    .limit(1);
  const profile = profileRows[0] ?? null;
  const days = await activityDays(clientAccountId);
  const allDays = new Set([...days.foodDays, ...days.trainDays]);
  const streak = computeStreak(allDays, todayKey);
  const monthAgo = shiftDayKey(todayKey, -29);
  const workoutsLast30 = [...days.trainDays].filter(
    (d) => d >= monthAgo && d <= todayKey,
  ).length;
  const stepRows = await db
    .select()
    .from(schema.stepDays)
    .where(eq(schema.stepDays.accountId, clientAccountId))
    .orderBy(desc(schema.stepDays.date))
    .limit(7);
  const stepsToday = stepRows.find((r) => r.date === todayKey)?.steps ?? 0;
  const foodToday = await db
    .select({ calories: schema.foodLogs.calories })
    .from(schema.foodLogs)
    .where(
      and(
        eq(schema.foodLogs.accountId, clientAccountId),
        eq(schema.foodLogs.date, todayKey),
      ),
    );
  const caloriesToday = foodToday.reduce((s, f) => s + f.calories, 0);
  const measures = await db
    .select()
    .from(schema.bodyMeasures)
    .where(eq(schema.bodyMeasures.accountId, clientAccountId))
    .orderBy(desc(schema.bodyMeasures.date))
    .limit(30);
  const latestMeasures: Record<string, { value: number; date: string }> = {};
  for (const m of measures) {
    if (!latestMeasures[m.measure]) {
      latestMeasures[m.measure] = { value: m.value, date: m.date };
    }
  }
  const evals = profile
    ? await db
        .select()
        .from(schema.evaluations)
        .where(eq(schema.evaluations.profileId, profile.id))
        .orderBy(desc(schema.evaluations.date))
        .limit(5)
    : [];
  const completions = await db
    .select()
    .from(schema.trainerCompletions)
    .where(eq(schema.trainerCompletions.clientAccountId, clientAccountId))
    .orderBy(desc(schema.trainerCompletions.date))
    .limit(30);
  return {
    name: profile?.name ?? "",
    age: profile?.age ?? null,
    sex: profile?.sex ?? null,
    goal: profile?.goal ?? "",
    weightKg: profile?.weightKg ?? null,
    heightCm: profile?.heightCm ?? null,
    streak: streak.current,
    bestStreak: streak.best,
    workoutsLast30,
    lastWorkoutDate:
      [...days.trainDays].sort().slice(-1)[0] ?? null,
    stepsToday,
    stepsHistory: stepRows.map((r) => ({ date: r.date, steps: r.steps })),
    caloriesToday,
    latestMeasures,
    weightHistory: evals
      .map((e) => ({ date: e.date, weightKg: e.weightKg }))
      .reverse(),
    completions: completions.map((c) => ({
      date: c.date,
      routineId: c.routineId,
    })),
  };
}


/* -------------------------------- Acciones ------------------------------- */

export const actions: Record<string, Handler> = {
  /* ------------------------------- Cuentas ------------------------------- */

  register: async (raw) => {
    const args = parse(
      z.object({
        username: usernameField,
        password: passwordField,
        gymCode: z.string().trim().max(20).optional(),
      }),
      raw,
    );
    // MIGRATION_MODE=1: registro cerrado hasta importar las cuentas
    // (nadie puede quedarse con el usuario "salvador" en base vacía).
    if (process.env.MIGRATION_MODE === "1") {
      throw new Error(
        "El registro está cerrado mientras se migran las cuentas. Inténtalo más tarde.",
      );
    }
    if (await accountByUsername(args.username)) {
      throw new Error("Ese nombre de usuario ya existe: elige otro o entra con tu cuenta.");
    }
    const salt = core.randomHex(16);
    const inserted = await db
      .insert(schema.accounts)
      .values({
        username: args.username,
        passwordHash: core.hashPassword(salt, args.password),
        passwordSalt: salt,
      })
      .returning();
    const account = inserted[0];
    if (!account) throw new Error("No se pudo crear la cuenta.");
    await ensureMembership(account.id);
    // Registro con código de gym: el socio entra por el pago del gym.
    if (args.gymCode) {
      const gym = await core.loadGymByCode(args.gymCode);
      if (!gym) {
        throw new Error("Ese código de gimnasio no existe: pídelo de nuevo en tu gimnasio.");
      }
      if (!core.isGymActive(gym)) {
        throw new Error(
          "Ese gimnasio no tiene el pago activo en este momento: pregúntale a tu gimnasio.",
        );
      }
      const m = await ensureMembership(account.id);
      await db
        .update(schema.memberships)
        .set({ gymId: gym.id, updatedAt: new Date() })
        .where(eq(schema.memberships.id, m.id));
    }
    if (args.username === OWNER_USERNAME) await claimLegacyRows(account.id);
    const token = await core.createSession(account.id);
    return { token, username: account.username, membership: await membershipOutFor(account.id) };
  },

  // Crear usuario y contraseña DURANTE la prueba de 24 horas: el
  // cliente entra con su correo, pone su apodo y su contraseña, y
  // desde ahí entra siempre con esos datos, sin código. Si paga,
  // sigue entrando con el mismo apodo y contraseña. Si no paga, al
  // terminar la prueba ya no entra hasta que pague: la membresía
  // nueva vence justo cuando vence la prueba (activeUntil =
  // trialEndsAt) y el pago la extiende 30 días.
  createAccountInTrial: async (raw) => {
    const args = parse(
      z.object({
        email: emailField,
        guestToken: z.string().max(200),
        username: usernameField,
        password: passwordField,
      }),
      raw,
    );
    const row = await requireAccess(args.email, args.guestToken);
    const out = await toGuestOut(row);
    if (row.accountId != null) {
      throw new Error(
        "Ya tienes usuario creado: entra con tu apodo y tu contraseña.",
      );
    }
    if (!out.trialActive) {
      throw new Error(
        "Tu prueba de 24 horas ya terminó: paga primero y luego crea tu usuario.",
      );
    }
    if (await accountByUsername(args.username)) {
      throw new Error("Ese nombre de usuario ya existe: elige otro.");
    }
    const salt = core.randomHex(16);
    const inserted = await db
      .insert(schema.accounts)
      .values({
        username: args.username,
        passwordHash: core.hashPassword(salt, args.password),
        passwordSalt: salt,
      })
      .returning();
    const account = inserted[0];
    if (!account) throw new Error("No se pudo crear tu usuario.");
    const m = await ensureMembership(account.id);
    // La prueba pasa a la membresía: vence cuando vence la prueba.
    await db
      .update(schema.memberships)
      .set({
        activeUntil: row.trialEndsAt,
        paymentStatus: row.paymentStatus,
        paymentMethod: row.paymentMethod,
        paymentReference: row.paymentReference,
        payerName: row.payerName,
        paymentDetail: row.paymentDetail,
        paymentReportedAt: row.paymentReportedAt,
        paymentAmount: row.paymentAmount,
        freeForever: row.freeForever,
        gymId: row.gymId,
        codeEmail: row.email,
        updatedAt: new Date(),
      })
      .where(eq(schema.memberships.id, m.id));
    await db
      .update(schema.accessCodes)
      .set({ accountId: account.id, updatedAt: new Date() })
      .where(eq(schema.accessCodes.id, row.id));
    // Paciente de nutriólogo (se ligó con el código antes de crear su
    // usuario): el vínculo nace con el pago pendiente; el nutriólogo
    // lo ve en su panel y confirma los $119 para activarlo 30 días.
    if (row.nutritionistId != null) {
      const nut = await core.loadNutritionistById(row.nutritionistId);
      if (nut && core.isNutritionistApproved(nut)) {
        await db
          .insert(schema.patientNutritionistLinks)
          .values({
            patientAccountId: account.id,
            nutritionistId: nut.id,
            status: "activo",
            dietSource: "automatica",
            paymentStatus: "pendiente",
          })
          .onConflictDoNothing();
      }
    }
    // Cliente de entrenador (se ligó con el código ENT- antes de
    // crear su usuario): el vínculo nace con el pago pendiente.
    if (row.trainerId != null) {
      const trainer = await core.loadTrainerById(row.trainerId);
      if (trainer && core.isTrainerApproved(trainer)) {
        await db
          .insert(schema.trainerClients)
          .values({
            clientAccountId: account.id,
            trainerId: trainer.id,
            status: "activo",
            paymentStatus: "pendiente",
          })
          .onConflictDoNothing();
      }
    }
    if (args.username === OWNER_USERNAME) await claimLegacyRows(account.id);
    const token = await core.createSession(account.id);
    return { token, username: account.username, membership: await membershipOutFor(account.id) };
  },

  login: async (raw) => {
    const args = parse(
      z.object({ username: usernameField, password: z.string().max(200) }),
      raw,
    );
    const account = await accountByUsername(args.username);
    if (
      !account ||
      account.passwordHash !== core.hashPassword(account.passwordSalt, args.password)
    ) {
      throw new Error(
        "Nombre de usuario o contraseña incorrectos: revisa los datos e inténtalo de nuevo.",
      );
    }
    const token = await core.createSession(account.id);
    return { token, username: account.username, membership: await membershipOutFor(account.id) };
  },

  // Entrar escaneando el QR de la dieta: el QR codifica el usuario y
  // el código de acceso del paciente. El código es aleatorio y
  // revocable (se regenera) y solo entra si el paciente está activo:
  // membresía propia, gym o pago confirmado de su nutriólogo. Si el
  // nutriólogo dejó de pagar por él, el QR ya no abre la puerta.
  loginWithQrCode: async (raw) => {
    const args = parse(
      z.object({
        username: usernameField,
        code: z.string().trim().min(6).max(20),
      }),
      raw,
    );
    const account = await accountByUsername(args.username);
    const cred = account ? await loadQrCredentials(account.id) : null;
    if (!account || !cred || cred.code !== args.code.trim().toUpperCase()) {
      throw new Error(
        "Ese código QR ya no es válido: pide una dieta nueva a tu nutriólogo o entra con tu usuario y tu contraseña.",
      );
    }
    const membership = await membershipOutFor(account.id);
    if (!membership.active) {
      throw new Error(
        "Tu acceso no está activo: pídele a tu nutriólogo que confirme tu pago, o paga tu membresía para entrar.",
      );
    }
    await db
      .update(schema.patientQrCredentials)
      .set({ lastUsedAt: new Date(), updatedAt: new Date() })
      .where(eq(schema.patientQrCredentials.id, cred.id));
    const token = await core.createSession(account.id);
    return { token, username: account.username, membership };
  },

  logout: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    await db.delete(schema.sessions).where(eq(schema.sessions.token, args.token));
    return ok;
  },

  getSession: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await core.accountForToken(args.token);
    if (!account) return { username: null, membership: null };
    await ensureMembership(account.id);
    // Al abrir sesión se corre la detección en ese momento (sin
    // esperar al barrido): Stripe y avisos de banco verificados.
    void runPaymentSweep();
    return {
      username: account.username,
      membership: await membershipOutFor(account.id),
      newUserOffer: await getNewUserOffer(),
    };
  },

  // Precio público (sin sesión): solo dice si la oferta para nuevos
  // usuarios está prendida. La página pública muestra $119 al mes y,
  // con la oferta prendida, que el nuevo usuario paga $99 los
  // primeros 2 meses.
  getPublicPricing: async () => {
    return {
      newUserOffer: await getNewUserOffer(),
      regularPriceMxn: MEMBERSHIP_PRICE_MXN,
      newUserPriceMxn: NEW_USER_PRICE_MXN,
    };
  },

  // Interruptor "Oferta para nuevos usuarios" (solo el creador): qué
  // dice y cómo se mueve. Prendido: los nuevos pagan $99 los primeros
  // 2 meses y $119 desde el tercer mes. Apagado: todos pagan $119
  // desde el primer mes.
  getNewUserOffer: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    return { newUserOffer: await getNewUserOffer() };
  },

  setNewUserOffer: async (raw) => {
    const args = parse(
      z.object({ token: tokenField, on: z.boolean() }),
      raw,
    );
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    await setNewUserOffer(args.on);
    return { newUserOffer: args.on };
  },

  /* ------------------------------ Membresía ------------------------------ */
  // Sin reporte manual (regla vigente): reportPayment y
  // reportGuestPayment quedan desactivadas, igual que en Muse.

  reportPayment: async () => {
    throw new Error(
      "Ya no se reporta el pago a mano: paga por depósito o transferencia poniendo solo la palabra ejercicio o nutrición en el concepto y pulsa «Comprobar mi pago»; el servidor detecta tu pago solo.",
    );
  },

  reportGuestPayment: async () => {
    throw new Error(
      "Ya no se reporta el pago a mano: paga por depósito o transferencia poniendo solo la palabra ejercicio o nutrición en el concepto y pulsa «Comprobar mi pago»; el servidor detecta tu pago solo.",
    );
  },

  recheckPayment: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    // «Comprobar mi pago»: corre la detección EN ESE MOMENTO.
    await runPaymentSweep();
    return { membership: await membershipOutFor(account.id) };
  },

  recheckGuestPayment: async (raw) => {
    const args = parse(
      z.object({ email: emailField, guestToken: z.string().max(200) }),
      raw,
    );
    await requireAccess(args.email, args.guestToken);
    await runPaymentSweep();
    const row = await loadAccessByEmail(args.email);
    if (!row) throw new Error("Tu acceso ya no es válido.");
    return { guest: await toGuestOut(row) };
  },

  // Solo servidor (x-internal-key): guarda el veredicto de una
  // comprobación externa verificable (p. ej. el reenviador de avisos
  // del banco). En Muse la llamaba el agente del dueño.
  savePaymentVerification: async (raw, meta) => {
    if (!meta.internal) throw new Error("Acción interna del servidor.");
    const args = parse(
      z.object({
        username: usernameField,
        result: z.enum(["confirmado", "no_encontrado", "sin_comprobar"]),
        detail: z.string().max(500).default(""),
      }),
      raw,
    );
    const account = await accountByUsername(args.username);
    if (!account) return ok;
    const m = await ensureMembership(account.id);
    if (args.result === "confirmado") {
      await activateMembership(m, args.detail);
    } else if (args.result === "no_encontrado") {
      await db
        .update(schema.memberships)
        .set({ paymentStatus: "no_encontrado", paymentDetail: args.detail, updatedAt: new Date() })
        .where(eq(schema.memberships.id, m.id));
    }
    return ok;
  },

  saveGuestPaymentVerification: async (raw, meta) => {
    if (!meta.internal) throw new Error("Acción interna del servidor.");
    const args = parse(
      z.object({
        email: emailField,
        result: z.enum(["confirmado", "no_encontrado", "sin_comprobar"]),
        detail: z.string().max(500).default(""),
      }),
      raw,
    );
    const row = await loadAccessByEmail(args.email);
    if (!row) return ok;
    if (args.result === "confirmado") {
      await activateGuestAccess(row, args.detail);
      const after = await loadAccessByEmail(args.email);
      if (after) await issueIngresoCode(after);
    } else if (args.result === "no_encontrado") {
      await db
        .update(schema.accessCodes)
        .set({ paymentStatus: "no_encontrado", paymentDetail: args.detail, updatedAt: new Date() })
        .where(eq(schema.accessCodes.id, row.id));
    }
    return ok;
  },

  // Código de respaldo: SOLO con el pago ya confirmado (regla vigente:
  // nunca se genera ni se envía sin un pago confirmado).
  requestPaymentCode: async (raw) => {
    const args = parse(
      z.object({ token: tokenField, email: emailField }),
      raw,
    );
    const account = await requireAccount(args.token);
    const m = await ensureMembership(account.id);
    if (m.paymentStatus !== "confirmado") {
      throw new Error(
        "El código de respaldo solo se envía cuando tu pago ya está confirmado.",
      );
    }
    await issueMemberPaymentCode(m, args.email);
    return { membership: await membershipOutFor(account.id) };
  },

  confirmPaymentCode: async (raw) => {
    const args = parse(
      z.object({ token: tokenField, code: codeField }),
      raw,
    );
    const account = await requireAccount(args.token);
    const m = await ensureMembership(account.id);
    if (!m.codeHash || !m.codeExpiresAt) {
      throw new Error("No hay ningún código pendiente: pide uno primero.");
    }
    if (m.codeExpiresAt.getTime() < Date.now()) {
      throw new Error("El código ya venció: pide uno nuevo.");
    }
    if (m.codeAttempts >= 5) {
      throw new Error("Demasiados intentos: pide un código nuevo.");
    }
    const expected = core.sha256Hex(`ejercicio-y-nutricion:pago:${m.id}:${args.code}`);
    if (expected !== m.codeHash) {
      await db
        .update(schema.memberships)
        .set({ codeAttempts: m.codeAttempts + 1, updatedAt: new Date() })
        .where(eq(schema.memberships.id, m.id));
      throw new Error("El código no coincide: revísalo e inténtalo de nuevo.");
    }
    if (m.paymentStatus !== "confirmado") {
      throw new Error("Tu pago todavía no está confirmado.");
    }
    await activateMembership(m, m.paymentDetail || "Pago confirmado con código de correo.");
    return { membership: await membershipOutFor(account.id) };
  },

  requestGuestPaymentCode: async (raw) => {
    const args = parse(
      z.object({ email: emailField, guestToken: z.string().max(200) }),
      raw,
    );
    const row = await requireAccess(args.email, args.guestToken);
    if (row.paymentStatus !== "confirmado") {
      throw new Error(
        "El código de respaldo solo se envía cuando tu pago ya está confirmado.",
      );
    }
    await issueGuestPaymentCode(row);
    const after = await loadAccessByEmail(args.email);
    return { guest: await toGuestOut(after ?? row) };
  },

  confirmGuestPaymentCode: async (raw) => {
    const args = parse(
      z.object({ email: emailField, guestToken: z.string().max(200), code: codeField }),
      raw,
    );
    const row = await requireAccess(args.email, args.guestToken);
    if (!row.payCodeHash || !row.payCodeExpiresAt) {
      throw new Error("No hay ningún código pendiente: pide uno primero.");
    }
    if (row.payCodeExpiresAt.getTime() < Date.now()) {
      throw new Error("El código ya venció: pide uno nuevo.");
    }
    if (row.payCodeAttempts >= 5) {
      throw new Error("Demasiados intentos: pide un código nuevo.");
    }
    const expected = core.sha256Hex(
      `ejercicio-y-nutricion:pago-invitado:${row.id}:${args.code}`,
    );
    if (expected !== row.payCodeHash) {
      await db
        .update(schema.accessCodes)
        .set({ payCodeAttempts: row.payCodeAttempts + 1, updatedAt: new Date() })
        .where(eq(schema.accessCodes.id, row.id));
      throw new Error("El código no coincide: revísalo e inténtalo de nuevo.");
    }
    if (row.paymentStatus !== "confirmado") {
      throw new Error("Tu pago todavía no está confirmado.");
    }
    await activateGuestAccess(row, row.paymentDetail || "Pago confirmado con código de correo.");
    const after = await loadAccessByEmail(args.email);
    if (after && after.ingresoVerified !== 1) {
      // Confirmar con el código de respaldo también prueba que el
      // correo es suyo: el ingreso queda verificado (igual que Muse).
      await db
        .update(schema.accessCodes)
        .set({ ingresoVerified: 1, updatedAt: new Date() })
        .where(eq(schema.accessCodes.id, after.id));
    }
    const finalRow = await loadAccessByEmail(args.email);
    return { guest: await toGuestOut(finalRow ?? row) };
  },

  /* ------------------------- Acceso por correo ------------------------- */

  requestAccessCode: async (raw) => {
    const args = parse(z.object({ email: emailField }), raw);
    const row = await ensureAccessRow(args.email);
    await issueAccessCode(row);
    return { sent: true as const, email: args.email };
  },

  redeemAccessCode: async (raw) => {
    const args = parse(z.object({ email: emailField, code: codeField }), raw);
    const row = await ensureAccessRow(args.email);
    if (!row.codeHash || !row.codeExpiresAt) {
      throw new Error("No hay ningún código pendiente: pide uno a tu correo primero.");
    }
    if (row.codeExpiresAt.getTime() < Date.now()) {
      throw new Error("El código ya venció: pide uno nuevo.");
    }
    if (row.codeAttempts >= 5) {
      throw new Error("Demasiados intentos: pide un código nuevo.");
    }
    const expected = core.sha256Hex(`ejercicio-y-nutricion:acceso:${row.id}:${args.code}`);
    if (expected !== row.codeHash) {
      await db
        .update(schema.accessCodes)
        .set({ codeAttempts: row.codeAttempts + 1, updatedAt: new Date() })
        .where(eq(schema.accessCodes.id, row.id));
      throw new Error("El código no coincide: revísalo e inténtalo de nuevo.");
    }
    const now = new Date();
    const guestToken = row.guestToken || core.randomHex(32);
    // La prueba de 24 horas empieza UNA sola vez por correo.
    const trialStartedAt = row.trialStartedAt ?? now;
    const trialEndsAt = row.trialEndsAt ?? new Date(now.getTime() + TRIAL_MS);
    await db
      .update(schema.accessCodes)
      .set({
        codeHash: "",
        codeExpiresAt: null,
        codeAttempts: 0,
        guestToken,
        trialStartedAt,
        trialEndsAt,
        updatedAt: now,
      })
      .where(eq(schema.accessCodes.id, row.id));
    // Al entrar el invitado se corre la detección de su pago.
    void runPaymentSweep();
    const after = await loadAccessByEmail(args.email);
    return { guestToken, guest: await toGuestOut(after ?? row) };
  },

  getGuestState: async (raw) => {
    const args = parse(
      z.object({ email: emailField, guestToken: z.string().max(200) }),
      raw,
    );
    const row = await requireAccess(args.email, args.guestToken);
    void runPaymentSweep();
    const fresh = await loadAccessByEmail(args.email);
    return { guest: await toGuestOut(fresh ?? row) };
  },

  confirmIngresoCode: async (raw) => {
    const args = parse(
      z.object({ email: emailField, guestToken: z.string().max(200), code: codeField }),
      raw,
    );
    const row = await requireAccess(args.email, args.guestToken);
    if (!row.ingresoCodeHash || !row.ingresoCodeExpiresAt) {
      throw new Error("No hay ningún código de ingreso pendiente.");
    }
    if (row.ingresoCodeExpiresAt.getTime() < Date.now()) {
      throw new Error("El código ya venció: pulsa «Comprobar mi pago» para recibir uno nuevo.");
    }
    if (row.ingresoCodeAttempts >= 5) {
      throw new Error("Demasiados intentos: pulsa «Comprobar mi pago» para recibir un código nuevo.");
    }
    const expected = core.sha256Hex(`ejercicio-y-nutricion:ingreso:${row.id}:${args.code}`);
    if (expected !== row.ingresoCodeHash) {
      await db
        .update(schema.accessCodes)
        .set({ ingresoCodeAttempts: row.ingresoCodeAttempts + 1, updatedAt: new Date() })
        .where(eq(schema.accessCodes.id, row.id));
      throw new Error("El código no coincide: revísalo e inténtalo de nuevo.");
    }
    await db
      .update(schema.accessCodes)
      .set({
        ingresoVerified: 1,
        ingresoCodeHash: "",
        ingresoCodeExpiresAt: null,
        ingresoCodeAttempts: 0,
        updatedAt: new Date(),
      })
      .where(eq(schema.accessCodes.id, row.id));
    const after = await loadAccessByEmail(args.email);
    return { guest: await toGuestOut(after ?? row) };
  },

  // Ingreso en pantalla (orden de Salvador 2026-12-11): si el pago ya
  // se detectó y la sesión del invitado sigue abierta en su teléfono,
  // entra con un toque, sin ir a buscar el código al correo. El
  // código que se mandó por correo queda de respaldo: si cerró la
  // página, lo escribe con confirmIngresoCode.
  confirmIngresoOnScreen: async (raw) => {
    const args = parse(
      z.object({ email: emailField, guestToken: z.string().max(200) }),
      raw,
    );
    const row = await requireAccess(args.email, args.guestToken);
    void runPaymentSweep();
    const fresh = (await loadAccessByEmail(args.email)) ?? row;
    const out = await toGuestOut(fresh);
    if (!out.paidActive) {
      throw new Error(
        "Tu pago todavía no se detecta: espera unos minutos y pulsa «Comprobar mi pago».",
      );
    }
    await db
      .update(schema.accessCodes)
      .set({
        ingresoVerified: 1,
        ingresoCodeHash: "",
        ingresoCodeExpiresAt: null,
        ingresoCodeAttempts: 0,
        updatedAt: new Date(),
      })
      .where(eq(schema.accessCodes.id, fresh.id));
    const after = await loadAccessByEmail(args.email);
    return { guest: await toGuestOut(after ?? fresh) };
  },

  createAccountAfterPayment: async (raw) => {
    const args = parse(
      z.object({
        email: emailField,
        guestToken: z.string().max(200),
        username: usernameField,
        password: passwordField,
      }),
      raw,
    );
    const row = await requireAccess(args.email, args.guestToken);
    const out = await toGuestOut(row);
    if (!out.canCreateAccount) {
      throw new Error(
        "Todavía no puedes crear tu usuario: primero debe confirmarse tu pago (o que el creador marque tu correo como gratis de por vida).",
      );
    }
    // Si el servidor emitió el código de ingreso, hay que escribirlo
    // antes de crear el usuario (flujo exacto de Salvador).
    if (row.ingresoCodeSentAt && row.ingresoVerified !== 1 && out.paidActive) {
      throw new Error(
        "Toca primero «Entrar ahora» en la pantalla de tu pago (o escribe el código de respaldo que te llegó a tu correo) y luego crea tu usuario.",
      );
    }
    if (await accountByUsername(args.username)) {
      throw new Error("Ese nombre de usuario ya existe: elige otro.");
    }
    const salt = core.randomHex(16);
    const inserted = await db
      .insert(schema.accounts)
      .values({
        username: args.username,
        passwordHash: core.hashPassword(salt, args.password),
        passwordSalt: salt,
      })
      .returning();
    const account = inserted[0];
    if (!account) throw new Error("No se pudo crear tu usuario.");
    const m = await ensureMembership(account.id);
    // El periodo pagado, las marcas y el gym pasan a la membresía nueva.
    // El correo del invitado queda como correo de la cuenta: es el que
    // se ve en los paneles del creador y en el Excel.
    await db
      .update(schema.memberships)
      .set({
        activeUntil: row.activeUntil,
        paymentStatus: row.paymentStatus,
        paymentMethod: row.paymentMethod,
        paymentReference: row.paymentReference,
        payerName: row.payerName,
        paymentDetail: row.paymentDetail,
        paymentReportedAt: row.paymentReportedAt,
        paymentAmount: row.paymentAmount,
        freeForever: row.freeForever,
        gymId: row.gymId,
        codeEmail: row.email,
        updatedAt: new Date(),
      })
      .where(eq(schema.memberships.id, m.id));
    await db
      .update(schema.accessCodes)
      .set({ accountId: account.id, updatedAt: new Date() })
      .where(eq(schema.accessCodes.id, row.id));
    // Paciente de nutriólogo (se ligó con el código antes de crear su
    // usuario): el vínculo nace con el pago pendiente; el nutriólogo
    // lo ve en su panel y confirma los $119 para activarlo 30 días.
    if (row.nutritionistId != null) {
      const nut = await core.loadNutritionistById(row.nutritionistId);
      if (nut && core.isNutritionistApproved(nut)) {
        await db
          .insert(schema.patientNutritionistLinks)
          .values({
            patientAccountId: account.id,
            nutritionistId: nut.id,
            status: "activo",
            dietSource: "automatica",
            paymentStatus: "pendiente",
          })
          .onConflictDoNothing();
      }
    }
    // Cliente de entrenador (se ligó con el código ENT- antes de
    // crear su usuario): el vínculo nace con el pago pendiente.
    if (row.trainerId != null) {
      const trainer = await core.loadTrainerById(row.trainerId);
      if (trainer && core.isTrainerApproved(trainer)) {
        await db
          .insert(schema.trainerClients)
          .values({
            clientAccountId: account.id,
            trainerId: trainer.id,
            status: "activo",
            paymentStatus: "pendiente",
          })
          .onConflictDoNothing();
      }
    }
    if (args.username === OWNER_USERNAME) await claimLegacyRows(account.id);
    const token = await core.createSession(account.id);
    return { token, username: account.username, membership: await membershipOutFor(account.id) };
  },

  /* --------------------- Tarjeta (Stripe) y Oxxo --------------------- */

  requestCardPayment: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        email: emailField,
        country: z.string().trim().min(1).max(60),
        currency: z.string().trim().min(1).max(10),
        amount: z.number().int().min(1).max(1000000),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    const before = await membershipOutFor(account.id);
    if (before.freeForever) return { membership: before };
    // El total lo calcula el servidor según lo que le toca pagar a
    // esta persona (nuevo usuario con la oferta prendida: $99 los
    // primeros 2 meses; en lo demás: $119). El monto que manda el
    // cliente nunca decide el cobro.
    const pricing = await expectedPriceForMember(account.id);
    const isNewUser = pricing.expectedPriceMxn === NEW_USER_PRICE_MXN;
    const total = cardTotalMajorFor(args.currency, isNewUser);
    const sub = await createCardSubscription({
      email: args.email,
      accountId: account.id,
      currencyCode: args.currency,
      newUser: isNewUser,
    });
    // Sin correo con enlace: el formulario de tarjeta va incrustado
    // DENTRO de la app, con el diseño propio de la app (Stripe
    // Elements). El cliente escribe su tarjeta ahí mismo, sin salir
    // a otra página ni al correo.
    const m = await ensureMembership(account.id);
    await db
      .update(schema.memberships)
      .set({
        paymentStatus: "en_revision",
        paymentMethod: "tarjeta",
        paymentReference: `Stripe ${args.currency} · ${args.country}`,
        paymentAmount: total.major,
        codeEmail: args.email,
        paymentReportedAt: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(schema.memberships.id, m.id));
    return {
      membership: await membershipOutFor(account.id),
      clientSecret: sub.clientSecret,
    };
  },

  requestGuestCardPayment: async (raw) => {
    const args = parse(
      z.object({
        email: emailField,
        guestToken: z.string().max(200),
        country: z.string().trim().min(1).max(60),
        currency: z.string().trim().min(1).max(10),
        amount: z.number().int().min(1).max(1000000),
      }),
      raw,
    );
    const row = await requireAccess(args.email, args.guestToken);
    const out0 = await toGuestOut(row);
    if (out0.paidActive || out0.freeForever || out0.hasAccount) return { guest: out0 };
    const pricing = await expectedPriceForGuest(args.email);
    const isNewUser = pricing.expectedPriceMxn === NEW_USER_PRICE_MXN;
    const total = cardTotalMajorFor(args.currency, isNewUser);
    const sub = await createCardSubscription({
      email: args.email,
      currencyCode: args.currency,
      newUser: isNewUser,
    });
    // Sin correo con enlace: el formulario de tarjeta va incrustado
    // DENTRO de la app, con el diseño propio de la app (Stripe
    // Elements). El cliente escribe su tarjeta ahí mismo, sin salir
    // a otra página ni al correo.
    await db
      .update(schema.accessCodes)
      .set({
        paymentStatus: "en_revision",
        paymentMethod: "tarjeta",
        paymentReference: `Stripe ${args.currency} · ${args.country}`,
        paymentAmount: total.major,
        paymentReportedAt: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(schema.accessCodes.id, row.id));
    const after = await loadAccessByEmail(args.email);
    return {
      guest: await toGuestOut(after ?? row),
      clientSecret: sub.clientSecret,
    };
  },

  requestPublicCardPayment: async (raw) => {
    const args = parse(
      z.object({
        email: emailField,
        country: z.string().trim().min(1).max(60),
        currency: z.string().trim().min(1).max(10),
      }),
      raw,
    );
    const row = await ensureAccessRow(args.email);
    const out0 = await toGuestOut(row);
    if (out0.freeForever) return { message: "Tu correo es gratis de por vida: entra con el código de tu correo, sin pagar." };
    if (out0.paidActive) return { message: "Tu pago ya está activo: entra con el código de tu correo." };
    if (out0.hasAccount) return { message: "Este correo ya tiene usuario: entra en «Ya tengo usuario» y paga con tarjeta dentro de la app." };
    const pricing = await expectedPriceForGuest(args.email);
    const isNewUser = pricing.expectedPriceMxn === NEW_USER_PRICE_MXN;
    const total = cardTotalMajorFor(args.currency, isNewUser);
    const sub = await createCardSubscription({
      email: args.email,
      currencyCode: args.currency,
      newUser: isNewUser,
    });
    await db
      .update(schema.accessCodes)
      .set({
        paymentStatus: "en_revision",
        paymentMethod: "tarjeta",
        paymentReference: `Stripe ${args.currency} · ${args.country}`,
        paymentAmount: total.major,
        paymentReportedAt: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(schema.accessCodes.id, row.id));
    return { clientSecret: sub.clientSecret };
  },

  requestOxxoPayment: async (raw) => {
    const args = parse(z.object({ token: tokenField, email: emailField }), raw);
    const account = await requireAccount(args.token);
    const before = await membershipOutFor(account.id);
    if (before.freeForever) return { membership: before };
    const pricing = await expectedPriceForMember(account.id);
    const isNewUser = pricing.expectedPriceMxn === NEW_USER_PRICE_MXN;
    const link = await createPaymentLink({ kind: "oxxo", email: args.email, accountId: account.id, newUser: isNewUser });
    if (!link.url) throw new Error("Stripe no devolvió el vale de Oxxo.");
    await sendPaymentLinkEmail({ email: args.email, url: link.url, kind: "oxxo", totalLabel: "" });
    const m = await ensureMembership(account.id);
    await db
      .update(schema.memberships)
      .set({
        paymentStatus: "en_revision",
        paymentMethod: "oxxo",
        paymentReference: "Vale de Oxxo (Stripe)",
        paymentAmount: pricing.expectedPriceMxn,
        codeEmail: args.email,
        paymentReportedAt: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(schema.memberships.id, m.id));
    return { membership: await membershipOutFor(account.id) };
  },

  requestGuestOxxoPayment: async (raw) => {
    const args = parse(
      z.object({ email: emailField, guestToken: z.string().max(200) }),
      raw,
    );
    const row = await requireAccess(args.email, args.guestToken);
    const out0 = await toGuestOut(row);
    if (out0.paidActive || out0.freeForever || out0.hasAccount) return { guest: out0 };
    const pricing = await expectedPriceForGuest(args.email);
    const isNewUser = pricing.expectedPriceMxn === NEW_USER_PRICE_MXN;
    const link = await createPaymentLink({ kind: "oxxo", email: args.email, newUser: isNewUser });
    if (!link.url) throw new Error("Stripe no devolvió el vale de Oxxo.");
    await sendPaymentLinkEmail({ email: args.email, url: link.url, kind: "oxxo", totalLabel: "" });
    await db
      .update(schema.accessCodes)
      .set({
        paymentStatus: "en_revision",
        paymentMethod: "oxxo",
        paymentReference: "Vale de Oxxo (Stripe)",
        paymentAmount: pricing.expectedPriceMxn,
        paymentReportedAt: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(schema.accessCodes.id, row.id));
    const after = await loadAccessByEmail(args.email);
    return { guest: await toGuestOut(after ?? row) };
  },

  /* ------------- Cobro automático con tarjeta (suscripción) ------------- */
  // Cancelar el cobro automático: el acceso sigue hasta el fin del
  // mes pagado y no se vuelve a cobrar. El cliente lo cancela solo
  // con su sesión (miembro) o su código de invitado (correo); el
  // creador puede cancelar el de un miembro (username) o un invitado
  // (email). Si ya estaba cancelado, no se cobra nada más y se dice.
  cancelStripeSubscription: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField.optional(),
        guestToken: z.string().max(200).optional(),
        email: emailField.optional(),
        username: z.string().trim().min(1).max(60).optional(),
      }),
      raw,
    );
    let accountId: number | null = null;
    let guestEmail: string | null = null;
    let isOwner = false;
    if (args.token) {
      const account = await requireAccount(args.token);
      isOwner = await core.isOwnerAccount(account.id);
      accountId = account.id;
    } else if (args.guestToken && args.email) {
      await requireAccess(args.email, args.guestToken);
      guestEmail = args.email.toLowerCase();
    } else {
      throw new Error("Falta tu sesión para cancelar el cobro automático.");
    }
    // El creador cancela el de otra persona: username = miembro,
    // email = invitado. Cualquier otro solo puede cancelar el suyo.
    if ((args.username || (args.email && accountId != null)) && !isOwner) {
      throw new Error("Solo el creador puede cancelar el cobro de otra persona.");
    }
    if (args.username && isOwner) {
      const accs = await db
        .select({ id: schema.accounts.id })
        .from(schema.accounts)
        .where(eq(schema.accounts.username, args.username))
        .limit(1);
      if (!accs[0]) throw new Error("No hay un miembro con ese usuario.");
      accountId = accs[0].id;
      guestEmail = null;
    } else if (args.email && isOwner && accountId != null) {
      guestEmail = args.email.toLowerCase();
      accountId = null;
    }
    const sub =
      accountId != null
        ? await findActiveSubscriptionForMember(accountId)
        : guestEmail
          ? await findActiveSubscriptionForGuest(guestEmail)
          : null;
    if (!sub) {
      throw new Error("No hay un cobro automático activo para cancelar.");
    }
    const res = await cancelStripeSubscriptionById(
      sub.stripeSubscriptionId,
    );
    if (accountId != null) {
      return {
        cancelled: true,
        alreadyCancelled: res.alreadyCancelled,
        membership: await membershipOutFor(accountId),
      };
    }
    const after = await loadAccessByEmail(guestEmail ?? "");
    return {
      cancelled: true,
      alreadyCancelled: res.alreadyCancelled,
      guest: await toGuestOut(after ?? (await ensureAccessRow(guestEmail ?? ""))),
    };
  },

  // Suscripciones con tarjeta activas, solo para el panel del
  // creador: quién tiene el cobro automático prendido, cuándo es su
  // próximo cobro y si ya pidió cancelarlo.
  listActiveSubscriptions: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const subs = await listActiveSubscriptions();
    const accounts = await db.select().from(schema.accounts);
    const out = await Promise.all(
      subs.map(async (s) => {
        const username =
          s.accountId != null
            ? (accounts.find((a) => a.id === s.accountId)?.username ?? "")
            : "";
        const m =
          s.accountId != null
            ? await loadMembership(s.accountId)
            : null;
        return {
          kind: s.accountId != null ? ("member" as const) : ("guest" as const),
          email: s.guestEmail,
          username,
          currencyCode: s.currencyCode,
          isNewUser: s.isNewUser === 1,
          cancelAtPeriodEnd: s.cancelAtPeriodEnd === 1,
          cancelAt: s.cancelAt ? s.cancelAt.toISOString() : null,
          nextChargeAt: s.currentPeriodEnd
            ? s.currentPeriodEnd.toISOString()
            : null,
          activeUntil: m?.activeUntil ? m.activeUntil.toISOString() : null,
        };
      }),
    );
    return { subscriptions: out };
  },

  /* ------------------------- Panel del creador ------------------------- */

  setFreeAccessEmail: async (raw) => {
    const args = parse(
      z.object({ token: tokenField, email: emailField, free: z.boolean() }),
      raw,
    );
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const row = await ensureAccessRow(args.email);
    await db
      .update(schema.accessCodes)
      .set({ freeForever: args.free ? 1 : 0, updatedAt: new Date() })
      .where(eq(schema.accessCodes.id, row.id));
    // Si ese correo ya creó su cuenta, la marca va también a su membresía.
    if (row.accountId != null) {
      const m = await ensureMembership(row.accountId);
      await db
        .update(schema.memberships)
        .set({ freeForever: args.free ? 1 : 0, updatedAt: new Date() })
        .where(eq(schema.memberships.id, m.id));
    }
    const all = await db.select().from(schema.accessCodes);
    return {
      emails: all
        .filter((r) => r.freeForever === 1)
        .map((r) => ({ email: r.email, freeForever: true })),
    };
  },

  getFreeAccessEmails: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const all = await db.select().from(schema.accessCodes);
    return {
      emails: all
        .filter((r) => r.freeForever === 1)
        .map((r) => ({ email: r.email, freeForever: true })),
    };
  },

  getFreeAccessAccounts: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const all = await db.select().from(schema.accounts).orderBy(asc(schema.accounts.id));
    const list: { username: string; freeForever: boolean }[] = [];
    for (const a of all) {
      if (a.id === account.id) continue;
      const m = await loadMembership(a.id);
      list.push({ username: a.username, freeForever: (m?.freeForever ?? 0) === 1 });
    }
    return { accounts: list };
  },

  setFreeForever: async (raw) => {
    const args = parse(
      z.object({ token: tokenField, username: usernameField, free: z.boolean() }),
      raw,
    );
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const target = await accountByUsername(args.username);
    if (!target) {
      throw new Error(
        "Esa cuenta todavía no existe: primero tiene que registrarse con ese nombre de usuario.",
      );
    }
    if (target.id === account.id) {
      throw new Error("Tu propia cuenta ya es gratis de por vida: eres el creador de la página.");
    }
    const m = await ensureMembership(target.id);
    await db
      .update(schema.memberships)
      .set({ freeForever: args.free ? 1 : 0, updatedAt: new Date() })
      .where(eq(schema.memberships.id, m.id));
    return actions.getFreeAccessAccounts
      ? await (actions.getFreeAccessAccounts as Handler)({ token: args.token }, { internal: false })
      : { accounts: [] };
  },

  getUserStats: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const now = Date.now();
    const accounts = await db.select().from(schema.accounts);
    const memberships = await db.select().from(schema.memberships);
    const guests = await db.select().from(schema.accessCodes);
    const paidActive = memberships.filter(
      (m) =>
        m.activeUntil != null &&
        m.activeUntil.getTime() > now &&
        m.freeForever !== 1 &&
        // El regalo por compra de café no es un pago: no cuenta aquí.
        m.paymentStatus !== core.GIFT_COFFEE_STATUS,
    ).length;
    const freeForever =
      memberships.filter((m) => m.freeForever === 1).length + 1; // + el creador
    const inTrial = guests.filter(
      (g) => g.accountId == null && g.trialEndsAt != null && g.trialEndsAt.getTime() > now,
    ).length;
    return {
      totalUsers: accounts.length,
      activePaid: paidActive,
      inTrial,
      freeForever,
    };
  },

  /* ---------------- Gimnasios (solo el creador) ---------------- */
  // Un gym paga una cuota fija al mes y sus socios entran con el
  // código del gym, sin pagar los $119 individuales. El creador crea
  // el gym, confirma su pago (30 días) y puede pausarlo: al pausar,
  // sus socios pierden el acceso. Los socios se ligan con gym_id en
  // su membresía (o en su acceso por correo, que pasa a la membresía
  // al crear su usuario). Código de usuario estable: USR-00007 para
  // cuentas, INV-00007 para invitados por correo.

  listGyms: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const gyms = await db
      .select()
      .from(schema.gyms)
      .orderBy(desc(schema.gyms.createdAt));
    const accounts = await db.select().from(schema.accounts);
    const memberships = await db.select().from(schema.memberships);
    const guests = await db.select().from(schema.accessCodes);
    const gymMembers = await db.select().from(schema.gymMembers);
    const now = Date.now();
    return {
      gyms: gyms.map((g) => {
        const members = memberships
          .filter((m) => m.gymId === g.id)
          .map((m) => {
            const a = accounts.find((x) => x.id === m.accountId);
            const ownUntil = m.activeUntil?.getTime() ?? 0;
            // Cliente agregado a mano por el dueño (migración 0012):
            // su acceso depende de la marca de pago del dueño; el
            // socio viejo del código compartido sigue con la regla
            // anterior (acceso mientras el gym esté activo).
            const row = gymMembers.find(
              (x) => x.gymId === g.id && x.accountId === m.accountId,
            );
            const gymUntil =
              row != null
                ? core.gymMemberAccessUntilMs(g, row)
                : core.isGymActive(g)
                  ? (g.activeUntil?.getTime() ?? 0)
                  : 0;
            const until = Math.max(ownUntil, gymUntil);
            return {
              userCode: userCodeFor(m.accountId),
              username: a?.username ?? "",
              // El correo: el de la membresía, o el del acceso por
              // correo que creó la cuenta (cuentas viejas sin correo).
              email:
                m.codeEmail ||
                guests.find((x) => x.accountId === m.accountId)?.email ||
                "",
              // Nombre que el dueño le puso al agregar al cliente
              // (los clientes de gym no tienen correo).
              firstName: row?.firstName ?? "",
              lastName: row?.lastName ?? "",
              activeUntil:
                until > 0 ? new Date(until).toISOString() : null,
              paid: gymUntil > 0 || ownUntil > now,
            };
          });
        return {
          id: g.id,
          name: g.name,
          code: g.code,
          ownerUsername:
            accounts.find((x) => x.id === g.ownerAccountId)?.username ?? "",
          status: g.status,
          paymentStatus: g.paymentStatus,
          paymentMethod: g.paymentMethod,
          paymentReference: g.paymentReference,
          paymentDetail: g.paymentDetail,
          paymentAmount: g.paymentAmount,
          activeUntil: g.activeUntil ? g.activeUntil.toISOString() : null,
          createdAt: g.createdAt.toISOString(),
          memberCount: members.length,
          members,
        };
      }),
    };
  },

  createGym: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        name: z.string().trim().min(2).max(100),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    let code = "";
    for (let i = 0; i < 5; i++) {
      code = core.newGymCode();
      if (!(await core.loadGymByCode(code))) break;
      if (i === 4) throw new Error("No se pudo generar un código único: inténtalo de nuevo.");
    }
    const inserted = await db
      .insert(schema.gyms)
      .values({ name: args.name, code })
      .returning();
    const gym = inserted[0];
    if (!gym) throw new Error("No se pudo crear el gimnasio.");
    return {
      gym: {
        id: gym.id,
        name: gym.name,
        code: gym.code,
        status: gym.status,
        paymentStatus: gym.paymentStatus,
        activeUntil: null,
        createdAt: gym.createdAt.toISOString(),
        memberCount: 0,
        members: [],
      },
    };
  },

  setGymStatus: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        gymId: z.number().int().positive(),
        status: z.enum(["activo", "pausado"]),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const gym = await core.loadGymById(args.gymId);
    if (!gym) throw new Error("Ese gimnasio no existe.");
    await db
      .update(schema.gyms)
      .set({ status: args.status, updatedAt: new Date() })
      .where(eq(schema.gyms.id, gym.id));
    return { ok: true, status: args.status };
  },

  confirmGymPayment: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        gymId: z.number().int().positive(),
        amount: z
          .number()
          .int()
          .min(
            core.GYM_PRICE_MXN,
            `El monto es menor a la mensualidad del gimnasio ($${core.GYM_PRICE_MXN}).`,
          )
          .max(100000)
          .default(core.GYM_PRICE_MXN),
        reference: z.string().trim().max(200).default(""),
        method: z.enum(["deposito", "transferencia"]).default("transferencia"),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const gym = await core.loadGymById(args.gymId);
    if (!gym) throw new Error("Ese gimnasio no existe.");
    const now = new Date();
    const wasActive =
      gym.activeUntil != null && gym.activeUntil.getTime() > now.getTime();
    const base = wasActive ? (gym.activeUntil as Date) : now;
    const until = new Date(base.getTime() + 30 * 24 * 60 * 60 * 1000);
    const detail =
      `Pago del gimnasio confirmado por el creador: $${args.amount} MXN` +
      (args.reference ? ` (ref. ${args.reference})` : "") +
      ".";
    await db
      .update(schema.gyms)
      .set({
        status: "activo",
        paymentStatus: "confirmado",
        paymentMethod: args.method,
        paymentReference: args.reference,
        paymentDetail: detail,
        paymentAmount: args.amount,
        activeUntil: until,
        updatedAt: now,
      })
      .where(eq(schema.gyms.id, gym.id));
    return {
      confirmed: true,
      gymId: gym.id,
      name: gym.name,
      activeUntil: until.toISOString(),
    };
  },

  regenerateGymCode: async (raw) => {
    const args = parse(
      z.object({ token: tokenField, gymId: z.number().int().positive() }),
      raw,
    );
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const gym = await core.loadGymById(args.gymId);
    if (!gym) throw new Error("Ese gimnasio no existe.");
    let code = "";
    for (let i = 0; i < 5; i++) {
      code = core.newGymCode();
      if (!(await core.loadGymByCode(code))) break;
      if (i === 4) throw new Error("No se pudo generar un código único: inténtalo de nuevo.");
    }
    await db
      .update(schema.gyms)
      .set({ code, updatedAt: new Date() })
      .where(eq(schema.gyms.id, gym.id));
    return { ok: true, code };
  },

  // Usuarios individuales (sin gym): cuentas y correos invitados, con
  // su código de usuario y si pagó o no, desde los datos reales de
  // pago (payment_status y active_until). Los socios de gym NO salen
  // aquí: están en el panel de Gimnasios.
  listIndividualUsers: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const now = Date.now();
    const offerOn = await getNewUserOffer();
    const accounts = await db.select().from(schema.accounts);
    const memberships = await db.select().from(schema.memberships);
    const guests = await db.select().from(schema.accessCodes);
    const users: {
      userCode: string;
      username: string;
      email: string;
      kind: "miembro" | "invitado";
      pago: "pagado" | "no pagado" | "gratis";
      activeUntil: string | null;
      createdAt: string;
      gymName: string | null;
      // En qué mes de membresía va (null si es gratis de por vida).
      membershipMonth: number | null;
    }[] = [];
    for (const a of accounts) {
      if (a.username === OWNER_USERNAME) continue;
      const m = memberships.find((x) => x.accountId === a.id);
      if (m?.gymId != null) continue; // socio de gym: va en su panel
      const paid =
        m?.freeForever === 1
          ? "gratis"
          : m?.paymentStatus === "confirmado" &&
              m.activeUntil != null &&
              m.activeUntil.getTime() > now
            ? "pagado"
            : "no pagado";
      users.push({
        userCode: userCodeFor(a.id),
        username: a.username,
        email: m?.codeEmail ?? "",
        kind: "miembro",
        pago: paid,
        activeUntil: m?.activeUntil ? m.activeUntil.toISOString() : null,
        createdAt: a.createdAt.toISOString(),
        gymName: null,
        membershipMonth:
          paid === "gratis"
            ? null
            : membershipMonthForPaidMonths(
                await countPaidMonthsForMember(a.id, a.username),
              ),
      });
    }
    for (const g of guests) {
      if (g.accountId != null) continue; // ya es miembro: sale arriba
      if (g.gymId != null) continue; // invitado de gym: va en su panel
      const paid =
        g.freeForever === 1
          ? "gratis"
          : g.paymentStatus === "confirmado" &&
              g.activeUntil != null &&
              g.activeUntil.getTime() > now
            ? "pagado"
            : "no pagado";
      users.push({
        userCode: userCodeFor(g.id, "INV"),
        username: "",
        email: g.email,
        kind: "invitado",
        pago: paid,
        // "Acceso hasta": si pagó, hasta donde pagó; si solo probó, hasta
        // donde llegó su prueba (vencida se ve con fecha pasada).
        activeUntil: g.activeUntil
          ? g.activeUntil.toISOString()
          : g.trialEndsAt
            ? g.trialEndsAt.toISOString()
            : null,
        createdAt: g.createdAt.toISOString(),
        gymName: null,
        membershipMonth:
          paid === "gratis"
            ? null
            : membershipMonthForPaidMonths(
                await countPaidMonthsForGuest(g.email),
              ),
      });
    }
    users.sort((x, y) => y.createdAt.localeCompare(x.createdAt));
    return { users, newUserOffer: offerOn };
  },

  // El socio de un gym entra con el código del gym: liga su correo
  // al gym para que, al crear su usuario, su acceso dependa del pago
  // del gym y no de un pago propio de $119.
  joinGym: async (raw) => {
    const args = parse(
      z.object({
        email: emailField,
        guestToken: z.string().max(200),
        gymCode: z.string().trim().min(4).max(20),
      }),
      raw,
    );
    const row = await requireAccess(args.email, args.guestToken);
    const gym = await core.loadGymByCode(args.gymCode);
    if (!gym) {
      throw new Error("Ese código de gimnasio no existe: pídelo de nuevo en tu gimnasio.");
    }
    if (!core.isGymActive(gym)) {
      throw new Error(
        "Ese gimnasio no tiene el pago activo en este momento: pregúntale a tu gimnasio.",
      );
    }
    await db
      .update(schema.accessCodes)
      .set({ gymId: gym.id, updatedAt: new Date() })
      .where(eq(schema.accessCodes.id, row.id));
    const fresh = await loadAccessByEmail(args.email);
    return { guest: await toGuestOut(fresh ?? row) };
  },

  // El paciente de un nutriólogo entra con el código de su doctor:
  // liga su correo al nutriólogo para que, al crear su usuario, no
  // tenga que pagar los $119 individuales: su nutriólogo paga por él
  // cada mes y lo cobra dentro de su consulta.
  joinNutritionist: async (raw) => {
    const args = parse(
      z.object({
        email: emailField,
        guestToken: z.string().max(200),
        code: z.string().trim().min(4).max(20),
      }),
      raw,
    );
    const row = await requireAccess(args.email, args.guestToken);
    const nut = await core.loadNutritionistByCode(args.code);
    if (!nut || !core.isNutritionistApproved(nut)) {
      throw new Error(
        "Ese código no es de un nutriólogo activo: pídelo de nuevo a tu nutriólogo.",
      );
    }
    await db
      .update(schema.accessCodes)
      .set({ nutritionistId: nut.id, updatedAt: new Date() })
      .where(eq(schema.accessCodes.id, row.id));
    const fresh = await loadAccessByEmail(args.email);
    return { guest: await toGuestOut(fresh ?? row) };
  },

  // Un usuario que ya tiene cuenta puede ligarse a su gym con el
  // código: desde ahí su acceso depende del pago del gym.
  linkGymCode: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        gymCode: z.string().trim().min(4).max(20),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    const gym = await core.loadGymByCode(args.gymCode);
    if (!gym) {
      throw new Error("Ese código de gimnasio no existe: pídelo de nuevo en tu gimnasio.");
    }
    if (!core.isGymActive(gym)) {
      throw new Error(
        "Ese gimnasio no tiene el pago activo en este momento: pregúntale a tu gimnasio.",
      );
    }
    const m = await ensureMembership(account.id);
    await db
      .update(schema.memberships)
      .set({ gymId: gym.id, updatedAt: new Date() })
      .where(eq(schema.memberships.id, m.id));
    return { membership: await membershipOutFor(account.id) };
  },

  /* -------- Panel del dueño del gimnasio (migración 0012) -------- */
  // El creador crea la cuenta del dueño de cada gym (setGymOwner) y
  // el dueño entra con su propia cuenta a su propio panel: solo ve a
  // sus clientes, nunca a los de otros gyms, ni pagos de la app, ni el
  // panel de creador. El dueño agrega a cada cliente a mano (nombre +
  // apellido) y la página le genera su usuario y su contraseña (la
  // contraseña es el código): el cliente entra a la app con esos
  // datos. Cada mes el dueño marca quién pagó su mes en el gym: al
  // que pagó se le activa el acceso 30 días; al que no, se le cierra.
  // El socio paga en el gym; el gym paga a Salvador ($1,990 al mes).
  // El usuario normal sin gym no cambia: paga su membresía y usa la
  // app normal, sin ver nada de gyms.

  // Si la cuenta que entró es dueña de un gym, su gym; si no, no es
  // dueña de ninguno (la pestaña "Panel del gym" solo sale con gym).
  getMyGymOwnerStatus: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    const gym = await core.loadGymByOwnerAccountId(account.id);
    if (!gym) return { isGymOwner: false, gym: null };
    return {
      isGymOwner: true,
      gym: {
        id: gym.id,
        name: gym.name,
        code: gym.code,
        status: gym.status,
        paymentStatus: gym.paymentStatus,
        activeUntil: gym.activeUntil
          ? gym.activeUntil.toISOString()
          : null,
      },
    };
  },

  // El creador asigna (o cambia) al dueño de un gym: crea su cuenta
  // con el usuario y la contraseña que le pasa, o le cambia la
  // contraseña si ese usuario ya es el dueño de este gym.
  setGymOwner: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        gymId: z.number().int().positive(),
        username: usernameField,
        password: passwordField,
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const gym = await core.loadGymById(args.gymId);
    if (!gym) throw new Error("Ese gimnasio no existe.");
    const existing = await accountByUsername(args.username);
    if (existing) {
      if (existing.id === account.id) {
        throw new Error("El dueño no puede ser tu propia cuenta de creador.");
      }
      const otherGym = await core.loadGymByOwnerAccountId(existing.id);
      if (otherGym && otherGym.id !== gym.id) {
        throw new Error(
          `Ese usuario ya es dueño de ${otherGym.name}: usa otro usuario.`,
        );
      }
      if (otherGym && otherGym.id === gym.id) {
        // Ya es el dueño: solo se le cambia la contraseña.
        const salt = core.randomHex(16);
        await db
          .update(schema.accounts)
          .set({
            passwordHash: core.hashPassword(salt, args.password),
            passwordSalt: salt,
          })
          .where(eq(schema.accounts.id, existing.id));
        return { gymId: gym.id, ownerUsername: existing.username };
      }
      throw new Error(
        "Ese usuario ya existe: usa otro nombre de usuario para el dueño.",
      );
    }
    const salt = core.randomHex(16);
    const inserted = await db
      .insert(schema.accounts)
      .values({
        username: args.username,
        passwordHash: core.hashPassword(salt, args.password),
        passwordSalt: salt,
      })
      .returning();
    const owner = inserted[0];
    if (!owner) throw new Error("No se pudo crear la cuenta del dueño.");
    await ensureMembership(owner.id);
    await db
      .update(schema.gyms)
      .set({ ownerAccountId: owner.id, updatedAt: new Date() })
      .where(eq(schema.gyms.id, gym.id));
    return { gymId: gym.id, ownerUsername: owner.username };
  },

  // Clientes del gym del dueño que entró (solo los suyos).
  listMyGymMembers: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    const gym = await requireGymOwner(account.id);
    const rows = await db
      .select()
      .from(schema.gymMembers)
      .where(eq(schema.gymMembers.gymId, gym.id))
      .orderBy(desc(schema.gymMembers.createdAt));
    const accounts = await db.select().from(schema.accounts);
    const memberships = await db.select().from(schema.memberships);
    const now = Date.now();
    return {
      gym: {
        id: gym.id,
        name: gym.name,
        code: gym.code,
        status: gym.status,
        paymentStatus: gym.paymentStatus,
        activeUntil: gym.activeUntil ? gym.activeUntil.toISOString() : null,
      },
      members: rows.map((r) => {
        const a = accounts.find((x) => x.id === r.accountId);
        const m = memberships.find((x) => x.accountId === r.accountId);
        const ownUntil = m?.activeUntil?.getTime() ?? 0;
        const gymUntil = core.gymMemberAccessUntilMs(gym, r);
        const until = Math.max(ownUntil, gymUntil);
        return {
          accountId: r.accountId,
          userCode: userCodeFor(r.accountId),
          firstName: r.firstName,
          lastName: r.lastName,
          username: a?.username ?? "",
          paid: r.paid === 1,
          paidUntil: r.paidUntil ? r.paidUntil.toISOString() : null,
          accessActive: until > now,
          accessUntil: until > 0 ? new Date(until).toISOString() : null,
          createdAt: r.createdAt.toISOString(),
        };
      }),
    };
  },

  // El dueño agrega a un cliente a mano: escribe nombre y apellido y
  // la página le genera su usuario y su contraseña (la contraseña es
  // el código). El cliente entra a la app con esos datos. El acceso
  // nace apagado: se prende cuando el dueño marca que pagó su mes.
  addGymMember: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        firstName: z.string().trim().min(2).max(60),
        lastName: z.string().trim().min(2).max(60),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    const gym = await requireGymOwner(account.id);
    let base = core.memberUsernameBase(args.firstName, args.lastName);
    if (base.length < 3) base = "cliente";
    let username = base;
    for (let i = 2; i <= 50; i++) {
      if (!(await accountByUsername(username))) break;
      username = `${base}${i}`.slice(0, 30);
      if (i === 50) {
        throw new Error("No se pudo generar un usuario único: inténtalo de nuevo.");
      }
    }
    const password = core.newMemberPassword();
    const salt = core.randomHex(16);
    const inserted = await db
      .insert(schema.accounts)
      .values({
        username,
        passwordHash: core.hashPassword(salt, password),
        passwordSalt: salt,
      })
      .returning();
    const member = inserted[0];
    if (!member) throw new Error("No se pudo crear la cuenta del cliente.");
    const m = await ensureMembership(member.id);
    await db
      .update(schema.memberships)
      .set({ gymId: gym.id, updatedAt: new Date() })
      .where(eq(schema.memberships.id, m.id));
    await db.insert(schema.gymMembers).values({
      gymId: gym.id,
      accountId: member.id,
      firstName: args.firstName,
      lastName: args.lastName,
      paid: 0,
      paidUntil: null,
    });
    return {
      accountId: member.id,
      userCode: userCodeFor(member.id),
      firstName: args.firstName,
      lastName: args.lastName,
      username,
      password,
    };
  },

  // El dueño marca cada mes quién pagó su mes en el gym: pagó = acceso
  // 30 días desde hoy; no pagó = se le cierra el acceso (si quiere
  // seguir, paga su membresía por su cuenta).
  setGymMemberPaid: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        memberAccountId: z.number().int().positive(),
        paid: z.boolean(),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    const gym = await requireGymOwner(account.id);
    const row = await core.loadGymMember(gym.id, args.memberAccountId);
    if (!row) {
      throw new Error("Ese cliente no es de tu gimnasio.");
    }
    const now = new Date();
    const paidUntil = args.paid
      ? new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000)
      : null;
    await db
      .update(schema.gymMembers)
      .set({ paid: args.paid ? 1 : 0, paidUntil, updatedAt: now })
      .where(eq(schema.gymMembers.id, row.id));
    return {
      ok: true,
      accountId: row.accountId,
      paid: args.paid,
      paidUntil: paidUntil ? paidUntil.toISOString() : null,
    };
  },

  // El dueño le genera una contraseña nueva a un cliente suyo (si se
  // le olvidó): se le entrega una sola vez en la respuesta.
  resetGymMemberPassword: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        memberAccountId: z.number().int().positive(),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    const gym = await requireGymOwner(account.id);
    const row = await core.loadGymMember(gym.id, args.memberAccountId);
    if (!row) {
      throw new Error("Ese cliente no es de tu gimnasio.");
    }
    const memberAccount = await db
      .select()
      .from(schema.accounts)
      .where(eq(schema.accounts.id, row.accountId))
      .limit(1);
    if (!memberAccount[0]) {
      throw new Error("La cuenta de ese cliente ya no existe.");
    }
    const password = core.newMemberPassword();
    const salt = core.randomHex(16);
    await db
      .update(schema.accounts)
      .set({
        passwordHash: core.hashPassword(salt, password),
        passwordSalt: salt,
      })
      .where(eq(schema.accounts.id, row.accountId));
    return {
      accountId: row.accountId,
      username: memberAccount[0].username,
      password,
    };
  },

  /* ---------------- Nutriólogos (panel por nutriólogo) ---------------- */
  // Un nutriólogo se registra con su cédula profesional, verificada
  // por número contra el Registro Nacional de Profesionistas de la
  // SEP; el creador aprueba cada registro y el nutriólogo recibe un
  // código único (NUT-XXXXXX). El paciente pone el código y acepta
  // compartir su avance: solo así el nutriólogo ve a ese paciente.
  // Cada nutriólogo ve SOLO a sus pacientes; ningún paciente ve a
  // otro; ningún nutriólogo ve pagos ni el panel de creador.
  // El nutriólogo hace la dieta de su paciente desde su panel y queda
  // guardada; la dieta automática de la app NO se quita: el paciente
  // elige cuál ver, y la del doctor solo se activa con el código y
  // manda sobre la automática cuando está activa. El panel es gratis
  // para el nutriólogo: él trae pacientes que pagan su membresía.

  registerNutritionist: async (raw) => {
    const args = parse(
      z.object({
        username: usernameField,
        password: passwordField,
        name: z.string().trim().min(5).max(120),
        email: emailField,
        cedula: cedulaField,
      }),
      raw,
    );
    if (await accountByUsername(args.username)) {
      throw new Error(
        "Ese nombre de usuario ya existe: elige otro o entra con tu cuenta.",
      );
    }
    // Autorización especial del creador (2026-12-11): solo Fernanda
    // entra como nutrióloga poniendo su código de acceso de 6 dígitos
    // en lugar de su cédula. Nadie más: para los demás sigue la
    // cédula verificada en la SEP y la aprobación del creador.
    const byAccessCode =
      ["tovargfernanda@gmail.com", "tovarmercedes099@gmail.com"].includes(
        args.email.trim().toLowerCase(),
      ) &&
      /^\d{6}$/.test(args.cedula);
    let accessRow: Awaited<ReturnType<typeof loadAccessByEmail>> = null;
    if (byAccessCode) {
      accessRow = await loadAccessByEmail(args.email);
      if (!accessRow?.codeHash || !accessRow.codeExpiresAt) {
        throw new Error(
          "Pide primero tu código de acceso a tu correo y luego regístrate con ese código.",
        );
      }
      if (accessRow.codeExpiresAt.getTime() < Date.now()) {
        throw new Error("Tu código ya venció: pide uno nuevo a tu correo.");
      }
      if (accessRow.codeAttempts >= 5) {
        throw new Error("Demasiados intentos: pide un código nuevo a tu correo.");
      }
      const expected = core.sha256Hex(
        `ejercicio-y-nutricion:acceso:${accessRow.id}:${args.cedula}`,
      );
      if (expected !== accessRow.codeHash) {
        await db
          .update(schema.accessCodes)
          .set({ codeAttempts: accessRow.codeAttempts + 1, updatedAt: new Date() })
          .where(eq(schema.accessCodes.id, accessRow.id));
        throw new Error("El código no coincide: revísalo e inténtalo de nuevo.");
      }
    } else {
      const sameCedula = await db
        .select()
        .from(schema.nutritionists)
        .where(eq(schema.nutritionists.cedula, args.cedula))
        .limit(1);
      if (sameCedula[0]) {
        throw new Error(
          "Esa cédula ya está registrada: si es tuya, entra con tu usuario y revisa el estado de tu registro.",
        );
      }
    }
    // Registro profesional: NO pasa por el bloqueo de MIGRATION_MODE
    // del registro de miembros (ese es solo para que nadie se quede
    // con el usuario "salvador" en base vacía). La cuenta del
    // nutriólogo se crea aquí, pero su panel solo se abre cuando el
    // creador apruebe su registro y su cédula esté verificada.
    const salt = core.randomHex(16);
    const inserted = await db
      .insert(schema.accounts)
      .values({
        username: args.username,
        passwordHash: core.hashPassword(salt, args.password),
        passwordSalt: salt,
      })
      .returning();
    const account = inserted[0];
    if (!account) throw new Error("No se pudo crear la cuenta.");
    await ensureMembership(account.id);
    if (byAccessCode && accessRow) {
      let code = "";
      for (let i = 0; i < 5; i++) {
        code = core.newNutritionistCode();
        if (!(await core.loadNutritionistByCode(code))) break;
        if (i === 4) throw new Error("No se pudo generar un código único: inténtalo de nuevo.");
      }
      const now = new Date();
      await db.insert(schema.nutritionists).values({
        accountId: account.id,
        name: args.name,
        email: args.email,
        cedula: "ACCESO",
        cedulaStatus: "manual",
        cedulaCheckedAt: now,
        cedulaDetail:
          "Entró con su código de acceso en lugar de cédula, por autorización del creador (2026-12-11). Solo ella.",
        status: "aprobado",
        code,
      });
      await db
        .update(schema.accessCodes)
        .set({ codeHash: "", codeExpiresAt: null, codeAttempts: 0, updatedAt: now })
        .where(eq(schema.accessCodes.id, accessRow.id));
      const token = await core.createSession(account.id);
      return {
        token,
        username: account.username,
        message: `Listo: tu panel de nutrióloga ya está abierto. Tu código para pacientes es ${code}.`,
      };
    }
    const nutRows = await db
      .insert(schema.nutritionists)
      .values({
        accountId: account.id,
        name: args.name,
        email: args.email,
        cedula: args.cedula,
        cedulaStatus: "pendiente",
        status: "pendiente",
      })
      .returning();
    const nut = nutRows[0];
    if (!nut) throw new Error("No se pudo registrar tu solicitud.");
    // Verificación automática de la cédula en la SEP en el mismo
    // registro (orden de Salvador 2026-12-13: todo automático, él
    // no aprueba nada): si se verifica, el panel se abre solo y
    // recibe su código NUT- al instante. Si el portal no responde,
    // queda pendiente, el barrido lo reintenta cada hora y se
    // activa solo en cuanto se verifique.
    let cedulaResult: "verificada" | "rechazada" | "pendiente" = "pendiente";
    try {
      cedulaResult = await attemptCedulaVerification(nut);
    } catch (err) {
      console.error("[sep] verificación inicial:", err);
    }
    const token = await core.createSession(account.id);
    if (cedulaResult === "verificada") {
      const fresh = await core.loadNutritionistById(nut.id);
      return {
        token,
        username: account.username,
        message: `Listo: tu cédula se verificó en la SEP y tu panel ya está abierto. Tu código para pacientes es ${fresh?.code ?? ""}.`,
      };
    }
    return {
      token,
      username: account.username,
      message:
        cedulaResult === "rechazada"
          ? "Tu registro quedó guardado, pero la SEP no encontró esa cédula con tu nombre. Revisa el número y el nombre tal como están en tu cédula."
          : "Tu registro quedó guardado. Estamos verificando tu cédula en la SEP; en cuanto se verifique, tu panel se abre solo y recibes tu código, sin aprobación de nadie.",
    };
  },

  // Estado del registro de nutriólogo de la cuenta que entró (o que
  // no se ha registrado como nutriólogo).
  // Acceso de Fernanda como nutrióloga SIN contraseña ni código
  // (orden del creador 2026-12-13): entra directo solo con su
  // nombre y su correo, con acceso total gratis de por vida.
  // Solo ella; nadie más entra así. Salvador conserva su código.
  nutritionistAccessByCode: async (raw) => {
    const parsed = parse(
      z.object({
        username: z.string().trim().min(3).max(60),
        email: emailField,
        code: codeField.optional(),
      }),
      raw,
    );
    // Su nombre tal cual («Fernanda Tovar») vale como usuario:
    // se normaliza a fernanda.tovar.
    const args = {
      ...parsed,
      username: parsed.username
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\s+/g, ".")
        .replace(/[^a-z0-9._-]/g, "")
        .slice(0, 30),
    };
    const normalizedEmail = args.email.trim().toLowerCase();
    // Correos autorizados de Fernanda (2026-12-30: entra con
    // tovarmercedes099@gmail.com, no solo con el anterior).
    const fernandaEmails = [
      "tovargfernanda@gmail.com",
      "tovarmercedes099@gmail.com",
    ];
    const isFernanda = fernandaEmails.includes(normalizedEmail);
    const allowedEmail =
      isFernanda || normalizedEmail === "moralessalvador781@gmail.com";
    if (!allowedEmail) {
      throw new Error(
        "Este acceso sin contraseña es solo para la nutrióloga autorizada por el creador. Regístrate con tu cédula.",
      );
    }
    // Fernanda ya no necesita otro código: nombre + correo y entra.
    let accessRow: Awaited<ReturnType<typeof loadAccessByEmail>> = null;
    if (!isFernanda) {
      if (!args.code) {
        throw new Error("Pide primero tu código de acceso a tu correo.");
      }
      accessRow = await loadAccessByEmail(args.email);
      if (!accessRow?.codeHash || !accessRow.codeExpiresAt) {
        throw new Error("Pide primero tu código de acceso a tu correo.");
      }
      if (accessRow.codeExpiresAt.getTime() < Date.now()) {
        throw new Error("Tu código ya venció: pide uno nuevo a tu correo.");
      }
      if (accessRow.codeAttempts >= 5) {
        throw new Error("Demasiados intentos: pide un código nuevo a tu correo.");
      }
      const expected = core.sha256Hex(
        `ejercicio-y-nutricion:acceso:${accessRow.id}:${args.code}`,
      );
      if (expected !== accessRow.codeHash) {
        await db
          .update(schema.accessCodes)
          .set({ codeAttempts: accessRow.codeAttempts + 1, updatedAt: new Date() })
          .where(eq(schema.accessCodes.id, accessRow.id));
        throw new Error("El código no coincide: revísalo e inténtalo de nuevo.");
      }
    }
    // Su cuenta ya existe: se reconoce por su correo aunque escriba
    // su nombre tal cual, sin crear otra cuenta duplicada.
    let account: Awaited<ReturnType<typeof accountByUsername>> | null = null;
    if (isFernanda) {
      const nutRows = await db
        .select()
        .from(schema.nutritionists)
        .where(
          sql`lower(${schema.nutritionists.email}) in ('tovargfernanda@gmail.com', 'tovarmercedes099@gmail.com')`,
        )
        .limit(1);
      if (nutRows[0]) {
        const rows = await db
          .select()
          .from(schema.accounts)
          .where(eq(schema.accounts.id, nutRows[0].accountId))
          .limit(1);
        account = rows[0] ?? null;
      }
    }
    if (!account) account = await accountByUsername(args.username);
    if (account) {
      const existing = await core.loadNutritionistByAccountId(account.id);
      if (
        !existing ||
        (existing.email.trim().toLowerCase() !== normalizedEmail &&
          !(isFernanda && fernandaEmails.includes(existing.email.trim().toLowerCase())))
      ) {
        throw new Error("Ese nombre de usuario ya existe: elige otro.");
      }
    } else {
      const salt = core.randomHex(16);
      const inserted = await db
        .insert(schema.accounts)
        .values({
          username: args.username,
          // Sin contraseña: entra con su código de acceso.
          passwordHash: core.hashPassword(salt, core.randomHex(32)),
          passwordSalt: salt,
        })
        .returning();
      account = inserted[0];
      if (!account) throw new Error("No se pudo crear tu cuenta.");
    }
    await ensureMembership(account.id);
    const now = new Date();
    if (isFernanda) {
      // Acceso total gratis de por vida: membresía y panel.
      await db
        .update(schema.memberships)
        .set({ freeForever: 1, codeEmail: normalizedEmail, updatedAt: now })
        .where(eq(schema.memberships.accountId, account.id));
    }
    let nut = await core.loadNutritionistByAccountId(account.id);
    if (!nut) {
      let code = "";
      for (let i = 0; i < 5; i++) {
        code = core.newNutritionistCode();
        if (!(await core.loadNutritionistByCode(code))) break;
        if (i === 4) throw new Error("No se pudo generar un código único: inténtalo de nuevo.");
      }
      const rows = await db
        .insert(schema.nutritionists)
        .values({
          accountId: account.id,
          name: args.email.trim().toLowerCase() === "moralessalvador781@gmail.com" ? "Salvador Morales" : "Fernanda Tovar",
          email: args.email,
          cedula: "ACCESO",
          cedulaStatus: "manual",
          cedulaCheckedAt: now,
          cedulaDetail: isFernanda
            ? "Acceso total gratis de por vida, directo con nombre y correo, sin código, por orden del creador (2026-12-13). Solo ella."
            : "Entró sin contraseña, solo con usuario y código de acceso, por autorización del creador (2026-12-11). Solo ella.",
          status: "aprobado",
          code,
          freeForever: isFernanda ? 1 : 0,
        })
        .returning();
      nut = rows[0] ?? null;
    } else {
      let code = nut.code ?? "";
      if (!code) {
        for (let i = 0; i < 5; i++) {
          code = core.newNutritionistCode();
          if (!(await core.loadNutritionistByCode(code))) break;
        }
      }
      await db
        .update(schema.nutritionists)
        .set({
          status: "aprobado",
          code,
          ...(isFernanda
            ? { name: "Fernanda Tovar", email: normalizedEmail }
            : {}),
          freeForever: isFernanda ? 1 : nut.freeForever,
          updatedAt: now,
        })
        .where(eq(schema.nutritionists.id, nut.id));
      nut = await core.loadNutritionistById(nut.id);
    }
    if (accessRow) {
      await db
        .update(schema.accessCodes)
        .set({ codeHash: "", codeExpiresAt: null, codeAttempts: 0, updatedAt: now })
        .where(eq(schema.accessCodes.id, accessRow.id));
    }
    if (isFernanda) {
      const row = await loadAccessByEmail(normalizedEmail);
      if (row) {
        await db
          .update(schema.accessCodes)
          .set({ freeForever: 1, accountId: account.id, updatedAt: now })
          .where(eq(schema.accessCodes.id, row.id));
      } else {
        await db.insert(schema.accessCodes).values({
          email: normalizedEmail,
          freeForever: 1,
          accountId: account.id,
          updatedAt: now,
        });
      }
    }
    const token = await core.createSession(account.id);
    return {
      token,
      username: account.username,
      message: `Listo: tu panel de nutrióloga ya está abierto. Tu código para pacientes es ${nut?.code ?? ""}.`,
    };
  },

  getMyNutritionistStatus: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    const nut = await core.loadNutritionistByAccountId(account.id);
    if (!nut) return { applied: false };
    // Su cobro de este mes: $119 por cada paciente ligado que no esté
    // pagado; gratis de por vida = $0. Lo ve él en su panel y el
    // creador lo ve igual en el suyo.
    const myLinks = await db
      .select()
      .from(schema.patientNutritionistLinks)
      .where(
        and(
          eq(schema.patientNutritionistLinks.nutritionistId, nut.id),
          eq(schema.patientNutritionistLinks.status, "activo"),
        ),
      );
    const paidFlags = myLinks.map((l) => core.isNutritionistLinkPaid(l, nut));
    const monthlyTotal =
      nut.freeForever === 1
        ? 0
        : paidFlags.filter((p) => !p).length *
          core.NUTRITIONIST_PATIENT_PRICE_MXN;
    return {
      applied: true,
      name: nut.name,
      email: nut.email,
      cedula: nut.cedula,
      cedulaStatus: nut.cedulaStatus,
      cedulaDetail: nut.cedulaDetail,
      status: nut.status,
      code: nut.code,
      createdAt: nut.createdAt.toISOString(),
      freeForever: nut.freeForever === 1,
      hasLetterhead: nut.letterhead !== "",
      letterhead: nut.letterhead || null,
      priceMxn: core.NUTRITIONIST_PATIENT_PRICE_MXN,
      monthlyTotal,
      paidCount: paidFlags.filter((p) => p).length,
      overdueCount: paidFlags.filter((p) => !p).length,
    };
  },

  // Solicitudes de nutriólogos (solo el creador): todas, con su
  // cédula, su estado de verificación y su estado de aprobación, y
  // con su cobro por paciente: quiénes tiene ligados, quiénes van
  // pagados y quiénes vencidos, y cuánto debe este mes ($119 por
  // paciente ligado que no esté pagado ni gratis).
  listNutritionistApplications: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const nuts = await db
      .select()
      .from(schema.nutritionists)
      .orderBy(desc(schema.nutritionists.createdAt));
    const accounts = await db.select().from(schema.accounts);
    const profiles = await db.select().from(schema.profiles);
    const links = await db
      .select()
      .from(schema.patientNutritionistLinks)
      .where(eq(schema.patientNutritionistLinks.status, "activo"));
    return {
      nutritionists: nuts.map((n) => {
        const myLinks = links.filter((l) => l.nutritionistId === n.id);
        const patients = myLinks.map((l) => {
          const a = accounts.find((x) => x.id === l.patientAccountId);
          const p = profiles.find((x) => x.accountId === l.patientAccountId);
          const paid = core.isNutritionistLinkPaid(l, n);
          return {
            accountId: l.patientAccountId,
            username: a?.username ?? "",
            name: p?.name ?? a?.username ?? "",
            paymentStatus: l.paymentStatus,
            paidUntil: l.paidUntil ? l.paidUntil.toISOString() : null,
            paid,
            amountDue:
              n.freeForever === 1 || paid
                ? 0
                : core.NUTRITIONIST_PATIENT_PRICE_MXN,
            linkedAt: l.createdAt.toISOString(),
          };
        });
        const monthlyTotal = patients.reduce((s, p) => s + p.amountDue, 0);
        return {
          id: n.id,
          username: accounts.find((a) => a.id === n.accountId)?.username ?? "",
          name: n.name,
          email: n.email,
          cedula: n.cedula,
          cedulaStatus: n.cedulaStatus,
          cedulaDetail: n.cedulaDetail,
          cedulaAttempts: n.cedulaAttempts,
          cedulaCheckedAt: n.cedulaCheckedAt
            ? n.cedulaCheckedAt.toISOString()
            : null,
          status: n.status,
          code: n.code,
          createdAt: n.createdAt.toISOString(),
          freeForever: n.freeForever === 1,
          hasLetterhead: n.letterhead !== "",
          patients,
          patientsPaid: patients.filter((p) => p.paid).length,
          patientsOverdue: patients.filter((p) => !p.paid).length,
          monthlyTotal,
        };
      }),
    };
  },

  // Reintento manual de la verificación de una cédula (solo el
  // creador): vuelve a preguntar al portal de la SEP ahora mismo.
  retryCedulaCheck: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        nutritionistId: z.number().int().positive(),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const nut = await core.loadNutritionistById(args.nutritionistId);
    if (!nut) throw new Error("Ese nutriólogo no existe.");
    const status = await attemptCedulaVerification(nut);
    const fresh = await core.loadNutritionistById(nut.id);
    return {
      cedulaStatus: status,
      cedulaDetail: fresh?.cedulaDetail ?? "",
    };
  },

  // El creador verifica la cédula a mano (la revisó él mismo en el
  // portal de la SEP desde su teléfono): queda como verificada, con
  // el detalle de quién la verificó. Sin esto o sin la verificación
  // automática, el panel no se abre.
  verifyCedulaManual: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        nutritionistId: z.number().int().positive(),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const nut = await core.loadNutritionistById(args.nutritionistId);
    if (!nut) throw new Error("Ese nutriólogo no existe.");
    const now = new Date();
    let code = nut.code ?? "";
    if (!code && nut.status === "pendiente") {
      for (let i = 0; i < 5; i++) {
        code = core.newNutritionistCode();
        if (!(await core.loadNutritionistByCode(code))) break;
        if (i === 4) code = "";
      }
    }
    await db
      .update(schema.nutritionists)
      .set({
        cedulaStatus: "manual",
        cedulaCheckedAt: now,
        cedulaDetail:
          "Verificada a mano por el creador: revisó la cédula en el Registro Nacional de Profesionistas.",
        ...(nut.status === "pendiente"
          ? { status: "aprobado", ...(code ? { code } : {}) }
          : {}),
        updatedAt: now,
      })
      .where(eq(schema.nutritionists.id, nut.id));
    return { cedulaStatus: "manual" };
  },

  // Aprobar a un nutriólogo (solo el creador): exige cédula
  // verificada (automática o a mano) y genera su código único.
  approveNutritionist: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        nutritionistId: z.number().int().positive(),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const nut = await core.loadNutritionistById(args.nutritionistId);
    if (!nut) throw new Error("Ese nutriólogo no existe.");
    if (nut.cedulaStatus !== "verificada" && nut.cedulaStatus !== "manual") {
      throw new Error(
        "Primero verifica su cédula en el Registro Nacional de Profesionistas: sin cédula verificada no se abre su panel.",
      );
    }
    let code = nut.code ?? "";
    if (!code) {
      for (let i = 0; i < 5; i++) {
        code = core.newNutritionistCode();
        if (!(await core.loadNutritionistByCode(code))) break;
        if (i === 4) throw new Error("No se pudo generar un código único: inténtalo de nuevo.");
      }
    }
    await db
      .update(schema.nutritionists)
      .set({ status: "aprobado", code, updatedAt: new Date() })
      .where(eq(schema.nutritionists.id, nut.id));
    return { ok: true, code };
  },

  rejectNutritionist: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        nutritionistId: z.number().int().positive(),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const nut = await core.loadNutritionistById(args.nutritionistId);
    if (!nut) throw new Error("Ese nutriólogo no existe.");
    await db
      .update(schema.nutritionists)
      .set({ status: "rechazado", updatedAt: new Date() })
      .where(eq(schema.nutritionists.id, nut.id));
    return { ok: true };
  },

  // Pausar o reanudar a un nutriólogo aprobado (solo el creador): al
  // pausar, su código deja de funcionar y sus pacientes vuelven a la
  // dieta automática.
  setNutritionistStatus: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        nutritionistId: z.number().int().positive(),
        status: z.enum(["aprobado", "pausado"]),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const nut = await core.loadNutritionistById(args.nutritionistId);
    if (!nut) throw new Error("Ese nutriólogo no existe.");
    if (nut.status !== "aprobado" && nut.status !== "pausado") {
      throw new Error("Primero aprueba a este nutriólogo.");
    }
    await db
      .update(schema.nutritionists)
      .set({ status: args.status, updatedAt: new Date() })
      .where(eq(schema.nutritionists.id, nut.id));
    return { ok: true, status: args.status };
  },

  regenerateNutritionistCode: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        nutritionistId: z.number().int().positive(),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const nut = await core.loadNutritionistById(args.nutritionistId);
    if (!nut) throw new Error("Ese nutriólogo no existe.");
    let code = "";
    for (let i = 0; i < 5; i++) {
      code = core.newNutritionistCode();
      if (!(await core.loadNutritionistByCode(code))) break;
      if (i === 4) throw new Error("No se pudo generar un código único: inténtalo de nuevo.");
    }
    await db
      .update(schema.nutritionists)
      .set({ code, updatedAt: new Date() })
      .where(eq(schema.nutritionists.id, nut.id));
    return { ok: true, code };
  },

  // El creador confirma el pago de $119 de un nutriólogo por un
  // paciente: activa 30 días (desde hoy o desde el vencimiento
  // vigente) y queda registrado quién lo confirmó, por qué medio y
  // hasta cuándo cubre. El nutriólogo cobra la app dentro de su
  // consulta y le paga a Salvador $119 por paciente al mes.
  confirmNutritionistPatientPayment: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        nutritionistId: z.number().int().positive(),
        patientAccountId: z.number().int().positive(),
        method: z.string().trim().max(60).default(""),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const nut = await core.loadNutritionistById(args.nutritionistId);
    if (!nut) throw new Error("Ese nutriólogo no existe.");
    const link = await loadActiveLink(args.patientAccountId, nut.id);
    if (!link) {
      throw new Error("Ese paciente no está ligado con ese nutriólogo.");
    }
    const now = new Date();
    const base =
      link.paidUntil != null && link.paidUntil.getTime() > now.getTime()
        ? link.paidUntil
        : now;
    const until = new Date(
      base.getTime() + core.MEMBERSHIP_DAYS * 24 * 60 * 60 * 1000,
    );
    await db
      .update(schema.patientNutritionistLinks)
      .set({
        paymentStatus: "confirmado",
        paidUntil: until,
        updatedAt: now,
      })
      .where(eq(schema.patientNutritionistLinks.id, link.id));
    await db.insert(schema.nutritionistPatientPayments).values({
      linkId: link.id,
      nutritionistId: nut.id,
      patientAccountId: args.patientAccountId,
      amountMxn: core.NUTRITIONIST_PATIENT_PRICE_MXN,
      paymentMethod: args.method,
      confirmedBy: account.id,
      confirmedAt: now,
      coversUntil: until,
    });
    return {
      ok: true,
      paidUntil: until.toISOString(),
      amountMxn: core.NUTRITIONIST_PATIENT_PRICE_MXN,
    };
  },

  // El creador marca gratis de por vida a un nutriólogo (o se lo
  // quita): con la marca, sus pacientes van pagados sin que pague
  // $119 por cada uno. Ningún nutriólogo queda gratis solo: la marca
  // solo la pone el creador, a mano, desde su panel.
  setNutritionistFreeForever: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        nutritionistId: z.number().int().positive(),
        free: z.boolean(),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const nut = await core.loadNutritionistById(args.nutritionistId);
    if (!nut) throw new Error("Ese nutriólogo no existe.");
    await db
      .update(schema.nutritionists)
      .set({ freeForever: args.free ? 1 : 0, updatedAt: new Date() })
      .where(eq(schema.nutritionists.id, nut.id));
    return { ok: true, freeForever: args.free };
  },

  // El nutriólogo sube el membrete de su consultorio (foto o logo):
  // sale en el PDF y en la dieta digital de sus pacientes. Siempre
  // en JPEG (la app lo convierte al subir); vacío lo quita. Solo su
  // propio membrete: nadie ve el de otro nutriólogo.
  setNutritionistLetterhead: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        image: z.string().max(700000),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    const nut = await requireApprovedNutritionist(account.id);
    const image = args.image.trim();
    if (
      image !== "" &&
      !/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(image)
    ) {
      throw new Error(
        "Esa imagen no se pudo usar como membrete: súbela de nuevo como foto (JPG).",
      );
    }
    await db
      .update(schema.nutritionists)
      .set({ letterhead: image, updatedAt: new Date() })
      .where(eq(schema.nutritionists.id, nut.id));
    return { ok: true, hasLetterhead: image !== "" };
  },

  // Notas de la cita (nutriólogo): notas privadas por paciente, solo
  // las ve el nutriólogo que las escribió. El paciente nunca las ve.
  // Exige el pago activo del paciente: sin pago, no se atiende.
  savePatientNotes: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        patientAccountId: z.number().int().positive(),
        notes: z.string().max(2000),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    const nut = await requireApprovedNutritionist(account.id);
    const link = await loadPaidLink(args.patientAccountId, nut.id);
    if (!link) {
      throw new Error(
        "Ese paciente no tiene el pago activo: confirma el pago para seguir atendiéndolo.",
      );
    }
    await db
      .update(schema.patientNutritionistLinks)
      .set({ notes: args.notes.trim(), updatedAt: new Date() })
      .where(eq(schema.patientNutritionistLinks.id, link.id));
    return { ok: true };
  },

  // Regenerar el código QR de entrada de un paciente: el QR viejo
  // deja de entrar y el nuevo sale en su próxima dieta. Lo puede
  // hacer el paciente (su propio código) o su nutriólogo.
  regeneratePatientQrCode: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        patientAccountId: z.number().int().positive().optional(),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    let targetId = account.id;
    if (args.patientAccountId != null) {
      const nut = await requireApprovedNutritionist(account.id);
      const link = await loadActiveLink(args.patientAccountId, nut.id);
      if (!link) {
        throw new Error("Ese paciente no está ligado contigo.");
      }
      targetId = args.patientAccountId;
    }
    const target = await db
      .select()
      .from(schema.accounts)
      .where(eq(schema.accounts.id, targetId))
      .limit(1);
    if (!target[0]) throw new Error("Ese paciente no existe.");
    const code = core.newPatientQrCode();
    const existing = await loadQrCredentials(targetId);
    if (existing) {
      await db
        .update(schema.patientQrCredentials)
        .set({ code, updatedAt: new Date() })
        .where(eq(schema.patientQrCredentials.id, existing.id));
    } else {
      await db
        .insert(schema.patientQrCredentials)
        .values({ accountId: targetId, code });
    }
    return { username: target[0].username, code };
  },

  // El paciente se liga a su nutriólogo con el código: tiene que
  // aceptar compartir su avance (accept=true). Sin ese sí, no hay
  // vínculo y el nutriólogo no ve nada.
  linkNutritionistCode: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        code: z.string().trim().min(4).max(20),
        accept: z
          .boolean()
          .refine((v) => v === true, {
            message:
              "Acepta compartir tu avance con tu nutriólogo para ligarte con él.",
          }),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    const nut = await core.loadNutritionistByCode(args.code);
    if (!nut || !core.isNutritionistApproved(nut)) {
      throw new Error(
        "Ese código no es de un nutriólogo activo: pídelo de nuevo a tu nutriólogo.",
      );
    }
    const existing = await db
      .select()
      .from(schema.patientNutritionistLinks)
      .where(
        and(
          eq(schema.patientNutritionistLinks.patientAccountId, account.id),
          eq(schema.patientNutritionistLinks.nutritionistId, nut.id),
        ),
      )
      .limit(1);
    if (existing[0]) {
      await db
        .update(schema.patientNutritionistLinks)
        .set({ status: "activo", updatedAt: new Date() })
        .where(eq(schema.patientNutritionistLinks.id, existing[0].id));
    } else {
      await db.insert(schema.patientNutritionistLinks).values({
        patientAccountId: account.id,
        nutritionistId: nut.id,
        status: "activo",
        dietSource: "automatica",
      });
    }
    return { nutritionistName: nut.name, code: nut.code };
  },

  // El paciente quita el vínculo cuando quiera: su nutriólogo deja
  // de verlo y su dieta vuelve a la automática.
  unlinkNutritionist: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        nutritionistId: z.number().int().positive(),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    await db
      .update(schema.patientNutritionistLinks)
      .set({ status: "revocado", updatedAt: new Date() })
      .where(
        and(
          eq(schema.patientNutritionistLinks.patientAccountId, account.id),
          eq(schema.patientNutritionistLinks.nutritionistId, args.nutritionistId),
        ),
      );
    return { ok: true };
  },

  // Mis nutriólogos ligados (paciente): con qué dieta ve cada uno y
  // si ya le hizo una dieta. La dieta del doctor solo se ve si el
  // pago está al corriente; si está en pausa, el paciente solo ve la
  // automática. El paciente nunca ve montos ni pagos: solo si su
  // dieta del doctor está activa o en pausa.
  getMyNutritionist: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    const links = await db
      .select()
      .from(schema.patientNutritionistLinks)
      .where(
        and(
          eq(schema.patientNutritionistLinks.patientAccountId, account.id),
          eq(schema.patientNutritionistLinks.status, "activo"),
        ),
      )
      .orderBy(desc(schema.patientNutritionistLinks.updatedAt));
    const out: {
      nutritionistId: number;
      name: string;
      code: string;
      dietSource: string;
      hasDoctorDiet: boolean;
      paymentActive: boolean;
      linkedAt: string;
    }[] = [];
    for (const link of links) {
      const nut = await core.loadNutritionistById(link.nutritionistId);
      if (!nut || !core.isNutritionistApproved(nut)) continue;
      const paid = core.isNutritionistLinkPaid(link, nut);
      const diet = paid
        ? await db
            .select({ id: schema.doctorDiets.id })
            .from(schema.doctorDiets)
            .where(
              and(
                eq(schema.doctorDiets.nutritionistId, nut.id),
                eq(schema.doctorDiets.patientAccountId, account.id),
                eq(schema.doctorDiets.active, 1),
              ),
            )
            .limit(1)
        : [];
      out.push({
        nutritionistId: nut.id,
        name: nut.name,
        code: nut.code ?? "",
        dietSource: paid ? link.dietSource : "automatica",
        hasDoctorDiet: paid && diet.length > 0,
        paymentActive: paid,
        linkedAt: link.createdAt.toISOString(),
      });
    }
    return { links: out };
  },

  // El paciente elige qué dieta ver: la automática de la app o la de
  // su doctor. La del doctor solo se puede elegir si su nutriólogo
  // ya le hizo una, el vínculo sigue activo Y el pago está al
  // corriente: sin pago confirmado, solo se ve la automática.
  setDietSource: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        nutritionistId: z.number().int().positive(),
        source: z.enum(["automatica", "doctor"]),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    const link = await loadActiveLink(account.id, args.nutritionistId);
    if (!link) {
      throw new Error("No estás ligado con ese nutriólogo.");
    }
    if (args.source === "doctor") {
      const paidLink = await loadPaidLink(account.id, args.nutritionistId);
      if (!paidLink) {
        throw new Error(
          "La dieta de tu doctor está en pausa: tu nutriólogo no tiene tu pago activo. Pídele que lo active, o sigue con la automática.",
        );
      }
      const diet = await loadActiveDoctorDiet(account.id);
      if (!diet || diet.nutritionistId !== args.nutritionistId) {
        throw new Error(
          "Tu nutriólogo todavía no te ha hecho una dieta: pídesela en tu próxima cita.",
        );
      }
    }
    await db
      .update(schema.patientNutritionistLinks)
      .set({ dietSource: args.source, updatedAt: new Date() })
      .where(eq(schema.patientNutritionistLinks.id, link.id));
    return { ok: true, dietSource: args.source };
  },

  // La dieta del doctor para el paciente (o null): solo si tiene un
  // vínculo activo con dieta "doctor", una dieta activa de ese
  // nutriólogo Y el pago al corriente. Sin código del doctor o sin
  // pago, se activa la automática. Con la dieta del doctor vienen su
  // membrete y su QR de entrada ("Escanea para entrar").
  getDoctorDiet: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    const links = await db
      .select()
      .from(schema.patientNutritionistLinks)
      .where(
        and(
          eq(schema.patientNutritionistLinks.patientAccountId, account.id),
          eq(schema.patientNutritionistLinks.status, "activo"),
          eq(schema.patientNutritionistLinks.dietSource, "doctor"),
        ),
      )
      .orderBy(desc(schema.patientNutritionistLinks.updatedAt));
    for (const link of links) {
      const nut = await core.loadNutritionistById(link.nutritionistId);
      if (!nut || !core.isNutritionistApproved(nut)) continue;
      if (!core.isNutritionistLinkPaid(link, nut)) continue;
      const diet = await loadActiveDoctorDiet(account.id);
      if (!diet || diet.nutritionistId !== nut.id) continue;
      const qr = await ensureQrCredentials(account.id);
      return {
        diet: doctorDietToPlan(
          diet.meals as DoctorMealInput[],
          {
            calories: diet.calories,
            proteinG: diet.proteinG,
            fatG: diet.fatG,
            carbsG: diet.carbsG,
            waterLiters: diet.waterLiters,
            notes: diet.notes,
          },
          nut.name,
        ),
        nutritionistName: nut.name,
        dietSource: "doctor" as const,
        hasDoctorDiet: true,
        letterhead: nut.letterhead || null,
        qr: { username: account.username, code: qr.code },
      };
    }
    // ¿Tiene dieta del doctor aunque esté viendo la automática? Para
    // mostrarle el cambio en "Mi dieta". Solo si el pago está al corriente.
    const anyDiet = await loadActiveDoctorDiet(account.id);
    let hasDoctorDiet = false;
    let nutritionistName: string | null = null;
    if (anyDiet) {
      const nut = await core.loadNutritionistById(anyDiet.nutritionistId);
      if (nut && core.isNutritionistApproved(nut)) {
        const link = await loadActiveLink(account.id, nut.id);
        if (link && core.isNutritionistLinkPaid(link, nut)) {
          hasDoctorDiet = true;
          nutritionistName = nut.name;
        }
      }
    }
    return {
      diet: null,
      nutritionistName,
      dietSource: "automatica" as const,
      hasDoctorDiet,
      letterhead: null,
      qr: null,
    };
  },

  // Platos armados en "Arma tu plato": cada usuario guarda un plato
  // por comida del día, que reemplaza esa comida en su dieta
  // automática. Solo su dueño lo ve (todo se filtra por su cuenta).
  // Si tiene dieta del doctor activa y pagada, esa manda y no puede
  // guardar: el plato solo se arma para practicar.
  getCustomPlates: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    const rows = await db
      .select()
      .from(schema.customPlates)
      .where(eq(schema.customPlates.accountId, account.id))
      .orderBy(schema.customPlates.mealName);
    return {
      plates: rows.map((r) => ({
        mealName: r.mealName,
        name: r.name,
        items: parsePlateItems(r.items),
        calories: r.calories,
        proteinG: r.proteinG,
        updatedAt: r.updatedAt.toISOString(),
      })),
    };
  },

  saveCustomPlate: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        mealName: z.string().min(1).max(60),
        name: z.string().min(1).max(120),
        items: z.array(plateItemSchema).min(1).max(20),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    if (await hasPaidDoctorDiet(account.id)) {
      throw new Error(
        "Tu nutriólogo te hizo una dieta y esa manda sobre la automática: puedes armar tu plato para practicar, pero no se puede guardar como tu comida.",
      );
    }
    // Los totales se recalculan en el servidor, no se confía en los
    // del cliente: cada ingrediente aporta sus kcal y proteína por
    // porción, multiplicadas por sus porciones.
    const calories = args.items.reduce(
      (s, it) => s + it.kcal * it.portions,
      0,
    );
    const proteinG =
      Math.round(
        args.items.reduce((s, it) => s + it.proteinG * it.portions, 0) * 10,
      ) / 10;
    const itemsJson = JSON.stringify(args.items);
    const existing = await db
      .select()
      .from(schema.customPlates)
      .where(
        and(
          eq(schema.customPlates.accountId, account.id),
          eq(schema.customPlates.mealName, args.mealName),
        ),
      )
      .limit(1);
    if (existing[0]) {
      await db
        .update(schema.customPlates)
        .set({
          name: args.name,
          items: itemsJson,
          calories,
          proteinG,
          updatedAt: new Date(),
        })
        .where(eq(schema.customPlates.id, existing[0].id));
    } else {
      await db.insert(schema.customPlates).values({
        accountId: account.id,
        mealName: args.mealName,
        name: args.name,
        items: itemsJson,
        calories,
        proteinG,
      });
    }
    return {
      ok: true,
      plate: {
        mealName: args.mealName,
        name: args.name,
        items: args.items,
        calories,
        proteinG,
      },
    };
  },

  deleteCustomPlate: async (raw) => {
    const args = parse(
      z.object({ token: tokenField, mealName: z.string().min(1).max(60) }),
      raw,
    );
    const account = await requireAccount(args.token);
    await db
      .delete(schema.customPlates)
      .where(
        and(
          eq(schema.customPlates.accountId, account.id),
          eq(schema.customPlates.mealName, args.mealName),
        ),
      );
    return { ok: true };
  },

  // Mis pacientes (nutriólogo): solo los ligados conmigo, con su
  // avance para la cita y con su estado de pago ($119 al mes por
  // paciente). Nunca veo pacientes de otros nutriólogos ni pagos de
  // nadie. El paciente sin pago confirmado aparece en la lista con su
  // estado (para cobrarle), pero sin su avance: sin pago, no se le
  // atiende. Los campos del panel (correo, edad, sexo, último peso,
  // entrenamientos y comidas de 30 días) van con los nombres que el
  // panel espera.
  listMyPatients: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    const nut = await requireApprovedNutritionist(account.id);
    const links = await db
      .select()
      .from(schema.patientNutritionistLinks)
      .where(
        and(
          eq(schema.patientNutritionistLinks.nutritionistId, nut.id),
          eq(schema.patientNutritionistLinks.status, "activo"),
        ),
      )
      .orderBy(desc(schema.patientNutritionistLinks.updatedAt));
    const accounts = await db.select().from(schema.accounts);
    const profiles = await db.select().from(schema.profiles);
    const memberships = await db.select().from(schema.memberships);
    const evals = await db.select().from(schema.evaluations);
    const workouts = await db.select().from(schema.workoutLogs);
    const foods = await db.select().from(schema.foodLogs);
    const diets = await db
      .select()
      .from(schema.doctorDiets)
      .where(eq(schema.doctorDiets.active, 1));
    const now = Date.now();
    const today = new Date().toISOString().slice(0, 10);
    const monthAgo = new Date(now - 30 * 24 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 10);
    const patients = [];
    for (const link of links) {
      const a = accounts.find((x) => x.id === link.patientAccountId);
      if (!a) continue;
      const profile = profiles.find((p) => p.accountId === a.id) ?? null;
      const paid = core.isNutritionistLinkPaid(link, nut);
      const myEvals = evals
        .filter((e) => e.profileId === profile?.id)
        .sort((x, y) => (x.date < y.date ? -1 : 1))
        .slice(-90);
      const latestEval = myEvals[myEvals.length - 1] ?? null;
      const myWorkouts = workouts.filter(
        (w) => w.profileId === profile?.id && w.date >= monthAgo,
      );
      const lastWorkout = workouts
        .filter((w) => w.profileId === profile?.id)
        .sort((x, y) => (x.date < y.date ? 1 : -1))[0];
      const myFoods = foods.filter(
        (f) => f.accountId === a.id && f.date >= monthAgo,
      );
      const m = memberships.find((x) => x.accountId === a.id);
      const gym =
        m?.gymId != null ? await core.loadGymById(m.gymId) : null;
      const accesoActivo =
        m?.freeForever === 1 ||
        (m?.activeUntil != null && m.activeUntil.getTime() > now) ||
        core.isGymActive(gym) ||
        paid;
      const myDiet = diets.find(
        (d) => d.patientAccountId === a.id && d.nutritionistId === nut.id,
      );
      const metrics = profile
        ? computeMetrics({
            sex: profile.sex as "femenino" | "masculino",
            age: profile.age,
            weightKg: profile.weightKg,
            heightCm: profile.heightCm,
            waistCm: profile.waistCm,
            neckCm: profile.neckCm,
            hipCm: profile.hipCm,
            goal: profile.goal as
              | "bajar_grasa"
              | "subir_peso"
              | "ganar_musculo"
              | "mantenerse"
              | "diabetes"
              | "gastrointestinal",
            daysPerWeek: profile.daysPerWeek,
          })
        : null;
      patients.push({
        accountId: a.id,
        userCode: userCodeFor(a.id),
        username: a.username,
        name: profile?.name ?? a.username,
        email: m?.codeEmail ?? "",
        age: profile?.age ?? null,
        sex: profile?.sex ?? null,
        goal: profile?.goal ?? "",
        weightKg: paid ? (profile?.weightKg ?? null) : null,
        waistCm: paid ? (profile?.waistCm ?? null) : null,
        hipCm: paid ? (profile?.hipCm ?? null) : null,
        neckCm: paid ? (profile?.neckCm ?? null) : null,
        heightCm: profile?.heightCm ?? null,
        allergies: splitList(profile?.allergies),
        conditions: splitList(profile?.conditions),
        notEating: splitList(profile?.dislikes),
        dietSource: paid ? link.dietSource : "automatica",
        hasDoctorDiet: paid && !!myDiet,
        doctorCalories: paid ? (myDiet?.calories ?? null) : null,
        autoCalories: metrics?.targetCalories ?? null,
        autoProteinG: metrics?.proteinG ?? null,
        waterLiters: profile
          ? Math.round(profile.weightKg * 0.035 * 10) / 10
          : null,
        weightHistory: paid
          ? myEvals.map((e) => ({
              date: e.date,
              weightKg: e.weightKg,
            }))
          : [],
        latestWeightKg: paid ? (latestEval?.weightKg ?? null) : null,
        latestEvalDate: paid ? (latestEval?.date ?? null) : null,
        workoutsLast30: paid ? myWorkouts.length : 0,
        workouts30d: paid ? myWorkouts.length : 0,
        lastWorkoutDate: paid ? (lastWorkout?.date ?? null) : null,
        foodLogsLast30: paid ? myFoods.length : 0,
        foodLogs30d: paid ? myFoods.length : 0,
        accesoActivo,
        linkedAt: link.createdAt.toISOString(),
        paymentStatus: link.paymentStatus,
        paidUntil: link.paidUntil ? link.paidUntil.toISOString() : null,
        paid,
        amountDue:
          nut.freeForever === 1 || paid
            ? 0
            : core.NUTRITIONIST_PATIENT_PRICE_MXN,
        notes: link.notes,
      });
    }
    const monthlyTotal = patients.reduce((s, p) => s + p.amountDue, 0);
    return {
      nutritionist: {
        id: nut.id,
        name: nut.name,
        code: nut.code,
        freeForever: nut.freeForever === 1,
        hasLetterhead: nut.letterhead !== "",
      },
      patients,
      monthlyTotal,
      priceMxn: core.NUTRITIONIST_PATIENT_PRICE_MXN,
      paidCount: patients.filter((p) => p.paid).length,
      overdueCount: patients.filter((p) => !p.paid).length,
    };
  },

  // Bitácora de seguimiento de un paciente (nutriólogo): línea de
  // tiempo con su peso, entrenamientos y comidas, para llegar a la
  // cita con la base lista. Solo si el paciente está ligado conmigo
  // Y tiene el pago activo: sin pago, no se le atiende. Incluye mis
  // notas privadas de la cita, que solo yo veo.
  getPatientFollowup: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        patientAccountId: z.number().int().positive(),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    const nut = await requireApprovedNutritionist(account.id);
    const link = await loadPaidLink(args.patientAccountId, nut.id);
    if (!link) {
      throw new Error(
        "Ese paciente no tiene el pago activo: confirma el pago para seguir atendiéndolo.",
      );
    }
    const aRows = await db
      .select()
      .from(schema.accounts)
      .where(eq(schema.accounts.id, args.patientAccountId))
      .limit(1);
    const patient = aRows[0];
    if (!patient) throw new Error("Ese paciente no existe.");
    const pRows = await db
      .select()
      .from(schema.profiles)
      .where(eq(schema.profiles.accountId, patient.id))
      .limit(1);
    const profile = pRows[0] ?? null;
    const evals = profile
      ? await db
          .select()
          .from(schema.evaluations)
          .where(eq(schema.evaluations.profileId, profile.id))
          .orderBy(asc(schema.evaluations.date))
      : [];
    const workouts = profile
      ? await db
          .select()
          .from(schema.workoutLogs)
          .where(eq(schema.workoutLogs.profileId, profile.id))
          .orderBy(desc(schema.workoutLogs.date))
          .limit(90)
      : [];
    const foods = await db
      .select()
      .from(schema.foodLogs)
      .where(eq(schema.foodLogs.accountId, patient.id))
      .orderBy(desc(schema.foodLogs.date))
      .limit(100);
    const diet = await loadActiveDoctorDiet(patient.id);
    return {
      patient: {
        accountId: patient.id,
        userCode: userCodeFor(patient.id),
        username: patient.username,
        name: profile?.name ?? patient.username,
        goal: profile?.goal ?? "",
        age: profile?.age ?? null,
        weightKg: profile?.weightKg ?? null,
        heightCm: profile?.heightCm ?? null,
        waistCm: profile?.waistCm ?? null,
        neckCm: profile?.neckCm ?? null,
        hipCm: profile?.hipCm ?? null,
        allergies: profile?.allergies ?? null,
        conditions: profile?.conditions ?? null,
        medications: profile?.medications ?? null,
        dislikes: profile?.dislikes ?? null,
        budget: profile?.budget ?? null,
        mealsPerDay: profile?.mealsPerDay ?? null,
      },
      dietSource: link.dietSource,
      linkedAt: link.createdAt.toISOString(),
      paymentStatus: link.paymentStatus,
      paidUntil: link.paidUntil ? link.paidUntil.toISOString() : null,
      notes: link.notes,
      evaluations: evals.map((e) => ({
        date: e.date,
        weightKg: e.weightKg,
        bmi: e.bmi,
        targetCalories: e.targetCalories,
        proteinG: e.proteinG,
      })),
      workouts: workouts.map((w) => ({
        date: w.date,
        dayLabel: w.dayLabel,
        focus: w.focus,
      })),
      foodLogs: foods.map((f) => ({
        date: f.date,
        detail: f.detail,
        calories: f.calories,
        proteinG: f.proteinG,
      })),
      doctorDiet: diet
        ? {
            id: diet.id,
            ...doctorDietToPlan(
              diet.meals as DoctorMealInput[],
              {
                calories: diet.calories,
                proteinG: diet.proteinG,
                fatG: diet.fatG,
                carbsG: diet.carbsG,
                waterLiters: diet.waterLiters,
                notes: diet.notes,
              },
              nut.name,
            ),
            notes: diet.notes,
            updatedAt: diet.updatedAt.toISOString(),
          }
        : null,
    };
  },

  // La dieta del doctor para un paciente (nutriólogo, para editarla):
  // solo si el paciente está ligado conmigo Y tiene el pago activo.
  // Con la dieta vienen mi membrete y el QR de entrada del paciente.
  getDoctorDietForPatient: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        patientAccountId: z.number().int().positive(),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    const nut = await requireApprovedNutritionist(account.id);
    const link = await loadPaidLink(args.patientAccountId, nut.id);
    if (!link) {
      throw new Error(
        "Ese paciente no tiene el pago activo: confirma el pago para seguir atendiéndolo.",
      );
    }
    const diet = await loadActiveDoctorDiet(args.patientAccountId);
    if (!diet || diet.nutritionistId !== nut.id) {
      return { diet: null, letterhead: nut.letterhead || null, qr: null };
    }
    const qr = await ensureQrCredentials(args.patientAccountId);
    const patientRows = await db
      .select({ username: schema.accounts.username })
      .from(schema.accounts)
      .where(eq(schema.accounts.id, args.patientAccountId))
      .limit(1);
    return {
      diet: {
        id: diet.id,
        ...doctorDietToPlan(
          diet.meals as DoctorMealInput[],
          {
            calories: diet.calories,
            proteinG: diet.proteinG,
            fatG: diet.fatG,
            carbsG: diet.carbsG,
            waterLiters: diet.waterLiters,
            notes: diet.notes,
          },
          nut.name,
        ),
        notes: diet.notes,
        updatedAt: diet.updatedAt.toISOString(),
      },
      letterhead: nut.letterhead || null,
      qr: { username: patientRows[0]?.username ?? "", code: qr.code },
    };
  },

  // El nutriólogo hace la dieta de su paciente desde su panel: por
  // comida, con alimento + cantidad + calorías. Se guarda y queda
  // activa para ese paciente (las anteriores se desactivan); el
  // paciente la ve cuando elige "la de mi doctor" en su app. Exige el
  // pago activo del paciente: sin pago, no se le hace dieta. Cada
  // dieta nueva lleva su QR de entrada ("Escanea para entrar"): al
  // guardarla se crean las credenciales QR del paciente si no las
  // tenía y se devuelven para mostrar el QR.
  saveDoctorDiet: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        patientAccountId: z.number().int().positive(),
        diet: doctorDietField,
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    const nut = await requireApprovedNutritionist(account.id);
    const link = await loadPaidLink(args.patientAccountId, nut.id);
    if (!link) {
      throw new Error(
        "Ese paciente no tiene el pago activo: confirma el pago para seguir atendiéndolo.",
      );
    }
    const patient = await db
      .select()
      .from(schema.accounts)
      .where(eq(schema.accounts.id, args.patientAccountId))
      .limit(1);
    if (!patient[0]) throw new Error("Ese paciente no existe.");
    await db
      .update(schema.doctorDiets)
      .set({ active: 0, updatedAt: new Date() })
      .where(
        and(
          eq(schema.doctorDiets.patientAccountId, args.patientAccountId),
          eq(schema.doctorDiets.active, 1),
        ),
      );
    const inserted = await db
      .insert(schema.doctorDiets)
      .values({
        nutritionistId: nut.id,
        patientAccountId: args.patientAccountId,
        meals: args.diet.meals,
        calories: args.diet.calories,
        proteinG: args.diet.proteinG,
        fatG: args.diet.fatG,
        carbsG: args.diet.carbsG,
        waterLiters: args.diet.waterLiters,
        notes: args.diet.notes,
        active: 1,
      })
      .returning();
    const diet = inserted[0];
    if (!diet) throw new Error("No se pudo guardar la dieta.");
    const qr = await ensureQrCredentials(args.patientAccountId);
    return {
      ok: true,
      dietId: diet.id,
      qr: { username: patient[0].username, code: qr.code },
    };
  },

  /* ------------- Entrenadores (0025): rutinas como Harbiz ------------- */
  // El entrenador arma rutinas en un solo lugar y su cliente ve el
  // plan de hoy, siempre la última versión, sin PDFs por chat.
  // Espejo de nutriólogos: aprobación del creador, código
  // ENT-XXXXXX, $119/mes por cliente que el entrenador le paga a
  // Salvador (el cliente le paga a su entrenador con la app
  // incluida); sin pago, el cliente pierde la rutina y el acceso
  // por esa vía.

  registerTrainer: async (raw) => {
    const args = parse(
      z.object({
        username: usernameField,
        password: passwordField,
        name: z.string().trim().min(5).max(120),
        email: emailField,
        specialty: z.string().trim().max(120).default(""),
        experienceYears: z.number().int().min(0).max(60).default(0),
        city: z.string().trim().max(80).default(""),
      }),
      raw,
    );
    await core.ensureTrainerTables();
    if (await accountByUsername(args.username)) {
      throw new Error(
        "Ese nombre de usuario ya existe: elige otro o entra con tu cuenta.",
      );
    }
    const salt = core.randomHex(16);
    const inserted = await db
      .insert(schema.accounts)
      .values({
        username: args.username,
        passwordHash: core.hashPassword(salt, args.password),
        passwordSalt: salt,
      })
      .returning();
    const account = inserted[0];
    if (!account) throw new Error("No se pudo crear la cuenta.");
    await ensureMembership(account.id);
    const rows = await db
      .insert(schema.trainers)
      .values({
        accountId: account.id,
        name: args.name,
        email: args.email,
        specialty: args.specialty,
        experienceYears: args.experienceYears,
        city: args.city,
        status: "pendiente",
      })
      .returning();
    if (!rows[0]) throw new Error("No se pudo registrar tu solicitud.");
    const token = await core.createSession(account.id);
    return {
      token,
      username: account.username,
      // Registro pagando: paga su primer mes en esta misma pantalla
      // y al detectarse el pago queda activo con su código ENT-.
      registrationPriceMxn: core.TRAINER_REGISTRATION_PRICE_MXN,
      registrationCardTotalMxn: core.TRAINER_REGISTRATION_CARD_TOTAL_MXN,
      registrationConcept: core.TRAINER_REGISTRATION_CONCEPT,
      paymentClabe: core.PAYMENT_CLABE,
      message:
        "Tu registro quedó guardado. Paga tu primer mes aquí mismo y en cuanto se detecte tu pago se activa tu panel y recibes tu código para clientes.",
    };
  },

  // Pago de registro/renovación de entrenador con tarjeta: pago
  // único incrustado en la app ($129 con comisión incluida, neto
  // $119). La activación llega por webhook/barrido.
  requestTrainerRegistrationCardPayment: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    const trainer = await core.loadTrainerByAccountId(account.id);
    if (!trainer) throw new Error("Primero regístrate como entrenador.");
    if (trainer.status === "rechazado") {
      throw new Error("Tu registro de entrenador fue rechazado.");
    }
    if (core.isTrainerRegistrationPaid(trainer)) {
      return { alreadyPaid: true, code: trainer.code };
    }
    const pay = await createTrainerRegistrationCardPayment({
      email: trainer.email,
      accountId: account.id,
      trainerId: trainer.id,
    });
    return {
      alreadyPaid: false,
      clientSecret: pay.clientSecret,
      amountLabel: `$${core.TRAINER_REGISTRATION_CARD_TOTAL_MXN} MXN`,
    };
  },

  // «Comprobar mi pago» del entrenador: corre la detección en ese
  // momento (Gmail/SPEI concepto «entrenador» y Stripe) y devuelve
  // su estado ya actualizado, con su código si ya se activó.
  recheckTrainerRegistrationPayment: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    await runPaymentSweep();
    const trainer = await core.loadTrainerByAccountId(account.id);
    if (!trainer) throw new Error("Primero regístrate como entrenador.");
    return {
      status: trainer.status,
      code: core.isTrainerApproved(trainer) ? trainer.code : null,
      registrationPaid: core.isTrainerRegistrationPaid(trainer),
      registrationPaymentStatus: trainer.registrationPaymentStatus,
      registrationPaidUntil: trainer.registrationPaidUntil
        ? trainer.registrationPaidUntil.toISOString()
        : null,
    };
  },

  // Salvador como entrenador sin contraseña (fundador, acceso total
  // siempre): con su sesión de creador se crea/aprueba su propio
  // registro de entrenador, gratis de por vida, con su código ENT-.
  // No se le piden claves: entra con la sesión que ya tiene.
  becomeTrainerAsOwner: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    await core.ensureTrainerTables();
    let trainer = await core.loadTrainerByAccountId(account.id);
    if (!trainer) {
      const code = await core.newUniqueTrainerCode();
      const rows = await db
        .insert(schema.trainers)
        .values({
          accountId: account.id,
          name: "Salvador Morales",
          email: "moralessalvador781@gmail.com",
          specialty: "Entrenador y fundador",
          experienceYears: 0,
          city: "Cancún",
          status: "aprobado",
          code,
          freeForever: 1,
          registrationPaymentStatus: "confirmado",
          registrationPaymentMethod: "fundador",
        })
        .returning();
      trainer = rows[0] ?? null;
    } else if (
      trainer.status !== "aprobado" ||
      !trainer.code ||
      trainer.freeForever !== 1
    ) {
      const code = trainer.code ?? (await core.newUniqueTrainerCode());
      await db
        .update(schema.trainers)
        .set({
          status: "aprobado",
          code,
          freeForever: 1,
          registrationPaymentStatus: "confirmado",
          registrationPaymentMethod: "fundador",
          updatedAt: new Date(),
        })
        .where(eq(schema.trainers.id, trainer.id));
      trainer = await core.loadTrainerById(trainer.id);
    }
    return {
      ok: true,
      code: trainer?.code ?? "",
      message: `Listo: ya eres entrenador. Tu código para clientes es ${trainer?.code ?? ""}.`,
    };
  },

  getMyTrainerStatus: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    const trainer = await core.loadTrainerByAccountId(account.id);
    if (!trainer) {
      return {
        applied: false,
        isOwner: await core.isOwnerAccount(account.id),
      };
    }
    const myLinks = await db
      .select()
      .from(schema.trainerClients)
      .where(
        and(
          eq(schema.trainerClients.trainerId, trainer.id),
          eq(schema.trainerClients.status, "activo"),
        ),
      );
    const paidFlags = myLinks.map((l) => core.isTrainerLinkPaid(l, trainer));
    return {
      applied: true,
      isOwner: await core.isOwnerAccount(account.id),
      name: trainer.name,
      email: trainer.email,
      specialty: trainer.specialty,
      experienceYears: trainer.experienceYears,
      city: trainer.city,
      status: trainer.status,
      // El código solo se entrega con registro pagado y vigente:
      // al vencer sin pago nuevo se corta de inmediato.
      code: core.isTrainerApproved(trainer) ? trainer.code : null,
      createdAt: trainer.createdAt.toISOString(),
      freeForever: trainer.freeForever === 1,
      registrationPaid: core.isTrainerRegistrationPaid(trainer),
      registrationPaymentStatus: trainer.registrationPaymentStatus,
      registrationPaidUntil: trainer.registrationPaidUntil
        ? trainer.registrationPaidUntil.toISOString()
        : null,
      registrationPriceMxn: core.TRAINER_REGISTRATION_PRICE_MXN,
      registrationCardTotalMxn: core.TRAINER_REGISTRATION_CARD_TOTAL_MXN,
      registrationConcept: core.TRAINER_REGISTRATION_CONCEPT,
      paymentClabe: core.PAYMENT_CLABE,
      priceMxn: core.TRAINER_CLIENT_PRICE_MXN,
      monthlyTotal: trainerMonthlyTotal(myLinks, trainer),
      paidCount: paidFlags.filter((p) => p).length,
      overdueCount: paidFlags.filter((p) => !p).length,
    };
  },

  // Solicitudes de entrenadores (solo el creador): todas, con sus
  // clientes, pagados/sin pagar y cuánto debe cada uno este mes.
  listTrainerApplications: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    await core.ensureTrainerTables();
    const trainers = await db
      .select()
      .from(schema.trainers)
      .orderBy(desc(schema.trainers.createdAt));
    const accounts = await db.select().from(schema.accounts);
    const profiles = await db.select().from(schema.profiles);
    const links = await db
      .select()
      .from(schema.trainerClients)
      .where(eq(schema.trainerClients.status, "activo"));
    return {
      trainers: trainers.map((t) => {
        const myLinks = links.filter((l) => l.trainerId === t.id);
        const clients = myLinks.map((l) => {
          const a = accounts.find((x) => x.id === l.clientAccountId);
          const p = profiles.find((x) => x.accountId === l.clientAccountId);
          const paid = core.isTrainerLinkPaid(l, t);
          return {
            accountId: l.clientAccountId,
            username: a?.username ?? "",
            name: p?.name ?? a?.username ?? "",
            paymentStatus: l.paymentStatus,
            paidUntil: l.paidUntil ? l.paidUntil.toISOString() : null,
            paid,
            amountDue:
              t.freeForever === 1 || paid
                ? 0
                : core.TRAINER_CLIENT_PRICE_MXN,
            linkedAt: l.createdAt.toISOString(),
          };
        });
        return {
          id: t.id,
          username: accounts.find((a) => a.id === t.accountId)?.username ?? "",
          name: t.name,
          email: t.email,
          specialty: t.specialty,
          experienceYears: t.experienceYears,
          city: t.city,
          status: t.status,
          code: t.code,
          createdAt: t.createdAt.toISOString(),
          freeForever: t.freeForever === 1,
          registrationPaid: core.isTrainerRegistrationPaid(t),
          registrationPaymentStatus: t.registrationPaymentStatus,
          registrationPaidUntil: t.registrationPaidUntil
            ? t.registrationPaidUntil.toISOString()
            : null,
          registrationPaymentMethod: t.registrationPaymentMethod,
          clients,
          clientsPaid: clients.filter((c) => c.paid).length,
          clientsOverdue: clients.filter((c) => !c.paid).length,
          monthlyTotal: clients.reduce((s, c) => s + c.amountDue, 0),
        };
      }),
    };
  },

  approveTrainer: async (raw) => {
    const args = parse(
      z.object({ token: tokenField, trainerId: z.number().int().positive() }),
      raw,
    );
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const trainer = await core.loadTrainerById(args.trainerId);
    if (!trainer) throw new Error("Ese entrenador no existe.");
    // Registro pagando: sin pago confirmado no se activa ni recibe
    // código, ni siquiera aprobándolo a mano. Primero confirma su
    // pago de registro o márcalo gratis de por vida.
    if (!core.isTrainerRegistrationPaid(trainer)) {
      throw new Error(
        "Este entrenador todavía no paga su registro ($119). Sin pago confirmado no se activa: confirma su pago de registro o márcalo gratis de por vida.",
      );
    }
    const code = trainer.code ?? (await core.newUniqueTrainerCode());
    await db
      .update(schema.trainers)
      .set({ status: "aprobado", code, updatedAt: new Date() })
      .where(eq(schema.trainers.id, trainer.id));
    return { ok: true, code };
  },

  // El creador confirma a mano el pago de registro de un entrenador
  // (p. ej. pagó y la detección no lo cruzó): se activa y recibe su
  // código, con 30 días desde hoy.
  confirmTrainerRegistrationPayment: async (raw) => {
    const args = parse(
      z.object({ token: tokenField, trainerId: z.number().int().positive() }),
      raw,
    );
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const trainer = await core.confirmTrainerRegistration(
      args.trainerId,
      "confirmado por el creador",
    );
    if (!trainer) throw new Error("Ese entrenador no existe.");
    return { ok: true, code: trainer.code };
  },

  rejectTrainer: async (raw) => {
    const args = parse(
      z.object({ token: tokenField, trainerId: z.number().int().positive() }),
      raw,
    );
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const trainer = await core.loadTrainerById(args.trainerId);
    if (!trainer) throw new Error("Ese entrenador no existe.");
    await db
      .update(schema.trainers)
      .set({ status: "rechazado", updatedAt: new Date() })
      .where(eq(schema.trainers.id, trainer.id));
    return { ok: true };
  },

  setTrainerStatus: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        trainerId: z.number().int().positive(),
        status: z.enum(["aprobado", "pausado"]),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const trainer = await core.loadTrainerById(args.trainerId);
    if (!trainer) throw new Error("Ese entrenador no existe.");
    if (trainer.status !== "aprobado" && trainer.status !== "pausado") {
      throw new Error("Primero aprueba a este entrenador.");
    }
    await db
      .update(schema.trainers)
      .set({ status: args.status, updatedAt: new Date() })
      .where(eq(schema.trainers.id, trainer.id));
    return { ok: true, status: args.status };
  },

  regenerateTrainerCode: async (raw) => {
    const args = parse(
      z.object({ token: tokenField, trainerId: z.number().int().positive() }),
      raw,
    );
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const trainer = await core.loadTrainerById(args.trainerId);
    if (!trainer) throw new Error("Ese entrenador no existe.");
    const code = await core.newUniqueTrainerCode();
    await db
      .update(schema.trainers)
      .set({ code, updatedAt: new Date() })
      .where(eq(schema.trainers.id, trainer.id));
    return { ok: true, code };
  },

  // El creador confirma el pago de $119 de un entrenador por un
  // cliente: activa 30 días y queda el historial.
  confirmTrainerClientPayment: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        trainerId: z.number().int().positive(),
        clientAccountId: z.number().int().positive(),
        method: z.string().trim().max(60).default(""),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const trainer = await core.loadTrainerById(args.trainerId);
    if (!trainer) throw new Error("Ese entrenador no existe.");
    const link = await loadActiveTrainerLink(args.clientAccountId, trainer.id);
    if (!link) throw new Error("Ese cliente no está ligado con ese entrenador.");
    const now = new Date();
    const base =
      link.paidUntil != null && link.paidUntil.getTime() > now.getTime()
        ? link.paidUntil
        : now;
    const until = new Date(
      base.getTime() + core.MEMBERSHIP_DAYS * 24 * 60 * 60 * 1000,
    );
    await db
      .update(schema.trainerClients)
      .set({ paymentStatus: "confirmado", paidUntil: until, updatedAt: now })
      .where(eq(schema.trainerClients.id, link.id));
    await db.insert(schema.trainerClientPayments).values({
      linkId: link.id,
      trainerId: trainer.id,
      clientAccountId: args.clientAccountId,
      amountMxn: core.TRAINER_CLIENT_PRICE_MXN,
      paymentMethod: args.method,
      confirmedBy: account.id,
      confirmedAt: now,
      coversUntil: until,
    });
    return {
      ok: true,
      paidUntil: until.toISOString(),
      amountMxn: core.TRAINER_CLIENT_PRICE_MXN,
    };
  },

  setTrainerFreeForever: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        trainerId: z.number().int().positive(),
        free: z.boolean(),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const trainer = await core.loadTrainerById(args.trainerId);
    if (!trainer) throw new Error("Ese entrenador no existe.");
    await db
      .update(schema.trainers)
      .set({ freeForever: args.free ? 1 : 0, updatedAt: new Date() })
      .where(eq(schema.trainers.id, trainer.id));
    return { ok: true, freeForever: args.free };
  },

  // El cliente de un entrenador entra con el código ENT-: liga su
  // correo al entrenador para crear su usuario sin pagar los $119
  // individuales (su entrenador paga por él cada mes).
  joinTrainer: async (raw) => {
    const args = parse(
      z.object({
        email: emailField,
        guestToken: z.string().max(200),
        code: z.string().trim().min(4).max(20),
      }),
      raw,
    );
    const row = await requireAccess(args.email, args.guestToken);
    const trainer = await core.loadTrainerByCode(args.code);
    if (!trainer || !core.isTrainerApproved(trainer)) {
      throw new Error(
        "Ese código no es de un entrenador activo: pídelo de nuevo a tu entrenador.",
      );
    }
    await db
      .update(schema.accessCodes)
      .set({ trainerId: trainer.id, updatedAt: new Date() })
      .where(eq(schema.accessCodes.id, row.id));
    const fresh = await loadAccessByEmail(args.email);
    return { guest: await toGuestOut(fresh ?? row) };
  },

  // El cliente se liga a su entrenador con el código: acepta
  // compartir su avance. Sin ese sí, no hay vínculo.
  linkTrainerCode: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        code: z.string().trim().min(4).max(20),
        accept: z.boolean().refine((v) => v === true, {
          message:
            "Acepta compartir tu avance con tu entrenador para ligarte con él.",
        }),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    const trainer = await core.loadTrainerByCode(args.code);
    if (!trainer || !core.isTrainerApproved(trainer)) {
      throw new Error(
        "Ese código no es de un entrenador activo: pídelo de nuevo a tu entrenador.",
      );
    }
    if (trainer.accountId === account.id) {
      throw new Error("Ese es tu propio código de entrenador.");
    }
    const existing = await db
      .select()
      .from(schema.trainerClients)
      .where(
        and(
          eq(schema.trainerClients.clientAccountId, account.id),
          eq(schema.trainerClients.trainerId, trainer.id),
        ),
      )
      .limit(1);
    if (existing[0]) {
      await db
        .update(schema.trainerClients)
        .set({ status: "activo", updatedAt: new Date() })
        .where(eq(schema.trainerClients.id, existing[0].id));
    } else {
      await db.insert(schema.trainerClients).values({
        clientAccountId: account.id,
        trainerId: trainer.id,
        status: "activo",
        paymentStatus: "pendiente",
      });
    }
    return { trainerName: trainer.name, code: trainer.code };
  },

  unlinkTrainer: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        trainerId: z.number().int().positive(),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    await core.ensureTrainerTables();
    await db
      .update(schema.trainerClients)
      .set({ status: "revocado", updatedAt: new Date() })
      .where(
        and(
          eq(schema.trainerClients.clientAccountId, account.id),
          eq(schema.trainerClients.trainerId, args.trainerId),
        ),
      );
    return { ok: true };
  },

  // Mis entrenadores ligados (cliente): la rutina solo se ve si el
  // pago está al corriente; el cliente nunca ve montos.
  getMyTrainer: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    const pairs = await core.loadTrainerLinksForClient(account.id);
    const out = [];
    for (const { link, trainer } of pairs) {
      if (!trainer || !core.isTrainerApproved(trainer)) continue;
      const paid = core.isTrainerLinkPaid(link, trainer);
      const assignments = paid
        ? await db
            .select()
            .from(schema.trainerAssignments)
            .where(
              and(
                eq(schema.trainerAssignments.clientAccountId, account.id),
                eq(schema.trainerAssignments.trainerId, trainer.id),
                eq(schema.trainerAssignments.active, 1),
              ),
            )
        : [];
      out.push({
        trainerId: trainer.id,
        name: trainer.name,
        code: trainer.code ?? "",
        specialty: trainer.specialty,
        paymentActive: paid,
        routineCount: assignments.length,
        linkedAt: link.createdAt.toISOString(),
      });
    }
    return { links: out };
  },

  // El plan de hoy y la semana completa del cliente: rutinas
  // asignadas por sus entrenadores con pago activo. Siempre la
  // última versión de la plantilla (sin PDFs).
  getMyTrainerRoutines: async (raw) => {
    const args = parse(
      z.object({ token: tokenField, weekday: z.number().int().min(0).max(6) }),
      raw,
    );
    const account = await requirePaidAccount(args.token);
    const pairs = await core.loadTrainerLinksForClient(account.id);
    const week: ReturnType<typeof trainerRoutineOut>[] = [];
    let trainerName: string | null = null;
    let paymentActive = false;
    for (const { link, trainer } of pairs) {
      if (!trainer || !core.isTrainerApproved(trainer)) continue;
      if (!core.isTrainerLinkPaid(link, trainer)) continue;
      paymentActive = true;
      trainerName = trainer.name;
      const assignments = await db
        .select()
        .from(schema.trainerAssignments)
        .where(
          and(
            eq(schema.trainerAssignments.clientAccountId, account.id),
            eq(schema.trainerAssignments.trainerId, trainer.id),
            eq(schema.trainerAssignments.active, 1),
          ),
        );
      for (const assignment of assignments) {
        const rows = await db
          .select()
          .from(schema.trainerRoutines)
          .where(
            and(
              eq(schema.trainerRoutines.id, assignment.routineId),
              eq(schema.trainerRoutines.active, 1),
            ),
          )
          .limit(1);
        if (rows[0]) week.push(trainerRoutineOut(rows[0], assignment));
      }
    }
    week.sort(
      (a, b) => (a.weekday ?? 9) - (b.weekday ?? 9) || a.id - b.id,
    );
    return {
      trainerName,
      paymentActive,
      today: week.filter((r) => r.weekday === args.weekday),
      week,
    };
  },

  // «Terminé mi entrenamiento»: queda registrado y avisa al
  // entrenador por push si tiene avisos activados.
  completeTrainerWorkout: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        routineId: z.number().int().positive(),
        date: dateField,
      }),
      raw,
    );
    const account = await requirePaidAccount(args.token);
    const assignmentRows = await db
      .select()
      .from(schema.trainerAssignments)
      .where(
        and(
          eq(schema.trainerAssignments.routineId, args.routineId),
          eq(schema.trainerAssignments.clientAccountId, account.id),
          eq(schema.trainerAssignments.active, 1),
        ),
      )
      .limit(1);
    const assignment = assignmentRows[0];
    if (!assignment) {
      throw new Error("Esa rutina no está asignada a ti.");
    }
    const paidLink = await loadPaidTrainerLink(
      account.id,
      assignment.trainerId,
    );
    if (!paidLink) {
      throw new Error(
        "La rutina de tu entrenador está en pausa: tu entrenador no tiene tu pago activo.",
      );
    }
    const inserted = await db
      .insert(schema.trainerCompletions)
      .values({
        trainerId: assignment.trainerId,
        clientAccountId: account.id,
        routineId: args.routineId,
        date: args.date,
      })
      .onConflictDoNothing()
      .returning({ id: schema.trainerCompletions.id });
    const trainer = await core.loadTrainerById(assignment.trainerId);
    if (inserted.length > 0 && trainer) {
      const profileRows = await db
        .select({ name: schema.profiles.name })
        .from(schema.profiles)
        .where(eq(schema.profiles.accountId, account.id))
        .limit(1);
      const routineRows = await db
        .select({ name: schema.trainerRoutines.name })
        .from(schema.trainerRoutines)
        .where(eq(schema.trainerRoutines.id, args.routineId))
        .limit(1);
      void pushToAccount(
        trainer.accountId,
        "Entrenamiento terminado 💪",
        `${profileRows[0]?.name ?? account.username} terminó «${routineRows[0]?.name ?? "su rutina"}».`,
      );
    }
    return { ok: true, alreadyDone: inserted.length === 0 };
  },

  /* ----- Panel del entrenador: clientes, rutinas y mensajes ----- */

  listMyTrainerClients: async (raw) => {
    const args = parse(
      z.object({ token: tokenField, today: dateField }),
      raw,
    );
    const account = await requireAccount(args.token);
    const trainer = await requireApprovedTrainer(account.id);
    const links = await db
      .select()
      .from(schema.trainerClients)
      .where(
        and(
          eq(schema.trainerClients.trainerId, trainer.id),
          eq(schema.trainerClients.status, "activo"),
        ),
      )
      .orderBy(desc(schema.trainerClients.updatedAt));
    const clients = [];
    for (const link of links) {
      const accRows = await db
        .select()
        .from(schema.accounts)
        .where(eq(schema.accounts.id, link.clientAccountId))
        .limit(1);
      const acc = accRows[0];
      if (!acc) continue;
      const paid = core.isTrainerLinkPaid(link, trainer);
      const progress = paid
        ? await trainerClientProgress(acc.id, args.today)
        : null;
      const assignments = await db
        .select()
        .from(schema.trainerAssignments)
        .where(
          and(
            eq(schema.trainerAssignments.trainerId, trainer.id),
            eq(schema.trainerAssignments.clientAccountId, acc.id),
            eq(schema.trainerAssignments.active, 1),
          ),
        );
      const unread = await db
        .select({ id: schema.trainerMessages.id })
        .from(schema.trainerMessages)
        .where(
          and(
            eq(schema.trainerMessages.trainerId, trainer.id),
            eq(schema.trainerMessages.clientAccountId, acc.id),
            eq(schema.trainerMessages.senderRole, "cliente"),
            isNull(schema.trainerMessages.readAt),
          ),
        );
      clients.push({
        accountId: acc.id,
        userCode: userCodeFor(acc.id),
        username: acc.username,
        name: progress?.name || acc.username,
        paid,
        paymentStatus: link.paymentStatus,
        paidUntil: link.paidUntil ? link.paidUntil.toISOString() : null,
        amountDue:
          trainer.freeForever === 1 || paid
            ? 0
            : core.TRAINER_CLIENT_PRICE_MXN,
        linkedAt: link.createdAt.toISOString(),
        assignedRoutineIds: assignments.map((a) => a.routineId),
        unreadMessages: unread.length,
        progress,
      });
    }
    return {
      trainer: {
        id: trainer.id,
        name: trainer.name,
        code: trainer.code,
        freeForever: trainer.freeForever === 1,
      },
      clients,
      monthlyTotal: trainerMonthlyTotal(links, trainer),
      priceMxn: core.TRAINER_CLIENT_PRICE_MXN,
      paidCount: clients.filter((c) => c.paid).length,
      overdueCount: clients.filter((c) => !c.paid).length,
    };
  },

  // Mis rutinas plantilla, con a qué clientes está asignada cada una.
  listMyTrainerRoutines: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    const trainer = await requireApprovedTrainer(account.id);
    const routines = await db
      .select()
      .from(schema.trainerRoutines)
      .where(
        and(
          eq(schema.trainerRoutines.trainerId, trainer.id),
          eq(schema.trainerRoutines.active, 1),
        ),
      )
      .orderBy(asc(schema.trainerRoutines.weekday), asc(schema.trainerRoutines.id));
    const assignments = await db
      .select()
      .from(schema.trainerAssignments)
      .where(
        and(
          eq(schema.trainerAssignments.trainerId, trainer.id),
          eq(schema.trainerAssignments.active, 1),
        ),
      );
    return {
      routines: routines.map((r) => ({
        ...trainerRoutineOut(r),
        assignedClientIds: assignments
          .filter((a) => a.routineId === r.id)
          .map((a) => a.clientAccountId),
      })),
    };
  },

  // Crear o editar una rutina plantilla. Al guardarla, todos los
  // clientes asignados ven la última versión al instante.
  saveTrainerRoutine: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        routineId: z.number().int().positive().optional(),
        routine: trainerRoutineField,
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    const trainer = await requireApprovedTrainer(account.id);
    const values = {
      trainerId: trainer.id,
      name: args.routine.name,
      focus: args.routine.focus,
      weekday: args.routine.weekday,
      dayLabel: args.routine.dayLabel,
      warmup: args.routine.warmup,
      notes: args.routine.notes,
      exercises: args.routine.exercises,
      active: 1,
      updatedAt: new Date(),
    };
    if (args.routineId != null) {
      const rows = await db
        .select()
        .from(schema.trainerRoutines)
        .where(
          and(
            eq(schema.trainerRoutines.id, args.routineId),
            eq(schema.trainerRoutines.trainerId, trainer.id),
          ),
        )
        .limit(1);
      if (!rows[0]) throw new Error("Esa rutina no es tuya.");
      await db
        .update(schema.trainerRoutines)
        .set(values)
        .where(eq(schema.trainerRoutines.id, args.routineId));
      const fresh = await db
        .select()
        .from(schema.trainerRoutines)
        .where(eq(schema.trainerRoutines.id, args.routineId))
        .limit(1);
      return { routine: trainerRoutineOut(fresh[0]) };
    }
    const inserted = await db
      .insert(schema.trainerRoutines)
      .values(values)
      .returning();
    if (!inserted[0]) throw new Error("No se pudo guardar la rutina.");
    return { routine: trainerRoutineOut(inserted[0]) };
  },

  deleteTrainerRoutine: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        routineId: z.number().int().positive(),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    const trainer = await requireApprovedTrainer(account.id);
    await db
      .update(schema.trainerRoutines)
      .set({ active: 0, updatedAt: new Date() })
      .where(
        and(
          eq(schema.trainerRoutines.id, args.routineId),
          eq(schema.trainerRoutines.trainerId, trainer.id),
        ),
      );
    await db
      .update(schema.trainerAssignments)
      .set({ active: 0, updatedAt: new Date() })
      .where(
        and(
          eq(schema.trainerAssignments.routineId, args.routineId),
          eq(schema.trainerAssignments.trainerId, trainer.id),
        ),
      );
    return { ok: true };
  },

  // Asignar una rutina a uno o varios clientes (solo clientes
  // ligados y con pago activo, como el nutriólogo atiende solo a
  // pacientes pagados). clientAccountIds vacío = quitarla a todos.
  assignTrainerRoutine: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        routineId: z.number().int().positive(),
        clientAccountIds: z.array(z.number().int().positive()).max(200),
        weekday: z.number().int().min(0).max(6).nullable().optional(),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    const trainer = await requireApprovedTrainer(account.id);
    const routineRows = await db
      .select()
      .from(schema.trainerRoutines)
      .where(
        and(
          eq(schema.trainerRoutines.id, args.routineId),
          eq(schema.trainerRoutines.trainerId, trainer.id),
          eq(schema.trainerRoutines.active, 1),
        ),
      )
      .limit(1);
    const routine = routineRows[0];
    if (!routine) throw new Error("Esa rutina no es tuya.");
    const wanted = [...new Set(args.clientAccountIds)];
    for (const clientAccountId of wanted) {
      const paidLink = await loadPaidTrainerLink(clientAccountId, trainer.id);
      if (!paidLink) {
        throw new Error(
          "Uno de esos clientes no tiene el pago activo: confirma el pago para asignarle rutinas.",
        );
      }
    }
    const current = await db
      .select()
      .from(schema.trainerAssignments)
      .where(
        and(
          eq(schema.trainerAssignments.routineId, routine.id),
          eq(schema.trainerAssignments.trainerId, trainer.id),
        ),
      );
    const now = new Date();
    for (const row of current) {
      const keep = wanted.includes(row.clientAccountId);
      await db
        .update(schema.trainerAssignments)
        .set({
          active: keep ? 1 : 0,
          weekday: keep ? (args.weekday ?? row.weekday) : row.weekday,
          updatedAt: now,
        })
        .where(eq(schema.trainerAssignments.id, row.id));
    }
    for (const clientAccountId of wanted) {
      if (current.some((r) => r.clientAccountId === clientAccountId)) continue;
      await db.insert(schema.trainerAssignments).values({
        routineId: routine.id,
        trainerId: trainer.id,
        clientAccountId,
        weekday: args.weekday ?? routine.weekday,
        active: 1,
      });
    }
    return { ok: true, assignedClientIds: wanted };
  },

  /* ----- Mensajes entrenador–cliente ----- */

  // Hilo de mensajes: el entrenador pasa clientAccountId; el
  // cliente pasa trainerId. Marca como leídos los del otro.
  getTrainerMessages: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        trainerId: z.number().int().positive().optional(),
        clientAccountId: z.number().int().positive().optional(),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    await core.ensureTrainerTables();
    let trainerId: number;
    let clientAccountId: number;
    let myRole: "entrenador" | "cliente";
    const myTrainer = await core.loadTrainerByAccountId(account.id);
    if (
      myTrainer &&
      core.isTrainerApproved(myTrainer) &&
      args.clientAccountId != null
    ) {
      trainerId = myTrainer.id;
      clientAccountId = args.clientAccountId;
      myRole = "entrenador";
      if (!(await loadActiveTrainerLink(clientAccountId, trainerId))) {
        throw new Error("Ese cliente no está ligado contigo.");
      }
    } else if (args.trainerId != null) {
      trainerId = args.trainerId;
      clientAccountId = account.id;
      myRole = "cliente";
      if (!(await loadActiveTrainerLink(clientAccountId, trainerId))) {
        throw new Error("No estás ligado con ese entrenador.");
      }
    } else {
      throw new Error("Elige con quién quieres ver los mensajes.");
    }
    const rows = await db
      .select()
      .from(schema.trainerMessages)
      .where(
        and(
          eq(schema.trainerMessages.trainerId, trainerId),
          eq(schema.trainerMessages.clientAccountId, clientAccountId),
        ),
      )
      .orderBy(asc(schema.trainerMessages.createdAt))
      .limit(200);
    await db
      .update(schema.trainerMessages)
      .set({ readAt: new Date() })
      .where(
        and(
          eq(schema.trainerMessages.trainerId, trainerId),
          eq(schema.trainerMessages.clientAccountId, clientAccountId),
          eq(
            schema.trainerMessages.senderRole,
            myRole === "entrenador" ? "cliente" : "entrenador",
          ),
          isNull(schema.trainerMessages.readAt),
        ),
      );
    return {
      messages: rows.map((m) => ({
        id: m.id,
        senderRole: m.senderRole,
        mine: m.senderAccountId === account.id,
        text: m.text,
        createdAt: m.createdAt.toISOString(),
      })),
    };
  },

  sendTrainerMessage: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        trainerId: z.number().int().positive().optional(),
        clientAccountId: z.number().int().positive().optional(),
        text: z.string().trim().min(1).max(1000),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    await core.ensureTrainerTables();
    let trainerId: number;
    let clientAccountId: number;
    let senderRole: "entrenador" | "cliente";
    let notifyAccountId: number;
    let notifyTitle: string;
    const myTrainer = await core.loadTrainerByAccountId(account.id);
    if (
      myTrainer &&
      core.isTrainerApproved(myTrainer) &&
      args.clientAccountId != null
    ) {
      trainerId = myTrainer.id;
      clientAccountId = args.clientAccountId;
      senderRole = "entrenador";
      notifyAccountId = clientAccountId;
      notifyTitle = `Mensaje de tu entrenador ${myTrainer.name}`;
      if (!(await loadPaidTrainerLink(clientAccountId, trainerId))) {
        throw new Error(
          "Ese cliente no tiene el pago activo: confirma el pago para seguir atendiéndolo.",
        );
      }
    } else if (args.trainerId != null) {
      trainerId = args.trainerId;
      clientAccountId = account.id;
      senderRole = "cliente";
      const trainer = await core.loadTrainerById(trainerId);
      if (!trainer) throw new Error("Ese entrenador no existe.");
      notifyAccountId = trainer.accountId;
      notifyTitle = "Mensaje de tu cliente";
      if (!(await loadPaidTrainerLink(clientAccountId, trainerId))) {
        throw new Error(
          "Tu entrenador no tiene tu pago activo: pídele que lo active para mandarle mensajes.",
        );
      }
    } else {
      throw new Error("Elige a quién le quieres escribir.");
    }
    const inserted = await db
      .insert(schema.trainerMessages)
      .values({
        trainerId,
        clientAccountId,
        senderAccountId: account.id,
        senderRole,
        text: args.text,
      })
      .returning();
    const row = inserted[0];
    if (!row) throw new Error("No se pudo mandar el mensaje.");
    void pushToAccount(notifyAccountId, notifyTitle, args.text.slice(0, 120));
    return {
      message: {
        id: row.id,
        senderRole: row.senderRole,
        mine: true,
        text: row.text,
        createdAt: row.createdAt.toISOString(),
      },
    };
  },

  /* ------------- Presencia: latido y conectados (solo el creador) ------------- */
  // "Conectado ahora" = sesión con actividad en los últimos 5 minutos
  // y no vencida (SESSION_MAX_AGE_MS). Solo cuentas registradas: las
  // sesiones son por cuenta, los invitados por correo no aparecen.

  heartbeat: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    return { ok: await core.touchSession(args.token) };
  },

  listConnectedUsers: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const now = Date.now();
    const recentCutoff = new Date(now - 5 * 60_000);
    const expiryCutoff = new Date(now - SESSION_MAX_AGE_MS);
    const rows = await db
      .select({
        username: schema.accounts.username,
        connectedSince: schema.sessions.createdAt,
        lastSeen: schema.sessions.lastSeenAt,
      })
      .from(schema.sessions)
      .innerJoin(schema.accounts, eq(schema.accounts.id, schema.sessions.accountId))
      .where(
        and(
          gt(schema.sessions.lastSeenAt, recentCutoff),
          gt(schema.sessions.createdAt, expiryCutoff),
        ),
      )
      .orderBy(desc(schema.sessions.lastSeenAt));
    // Una fila por cuenta: la sesión con actividad más reciente.
    const seen = new Set<string>();
    const connected: {
      username: string;
      connectedSince: string;
      lastSeen: string | null;
    }[] = [];
    for (const r of rows) {
      if (seen.has(r.username)) continue;
      seen.add(r.username);
      connected.push({
        username: r.username,
        connectedSince: r.connectedSince.toISOString(),
        lastSeen: r.lastSeen ? r.lastSeen.toISOString() : null,
      });
    }
    return { connected };
  },

  runMembershipChecks: async (_raw, meta) => {
    // En Muse la disparaba el cron del espacio; aquí la corre el
    // propio proceso cada 1 minuto y también puede llamarse a mano
    // con la clave interna (p. ej. desde un monitor externo).
    if (!meta.internal) throw new Error("Acción interna del servidor.");
    const r = await runPaymentSweep();
    return { rechecked: r.stripeActivated + r.bankMatched, ...r };
  },

  /* ------- Pagos por depósito / transferencia (solo el creador) ------- */
  // Detección 100% automática, sin confirmación manual: el cliente
  // NUNCA reporta su pago (esa opción sigue prohibida: da margen a
  // reclamos falsos) y el creador NUNCA confirma a mano. El flujo es:
  // la persona deja su correo, ve los datos de pago y paga poniendo
  // solo la palabra ejercicio o nutrición en el concepto. El aviso
  // real del banco llega por el lector (Make) y el webhook lo guarda;
  // el barrido de cada 1 minuto cruza el aviso y activa 30 días solo,
  // y el código de acceso se envía por correo. Este panel es solo un
  // monitor de lectura: quién está esperando pago y cuánto le toca.
  // El código NUNCA se muestra al cliente sin pago confirmado.

  listPendingDepositPayments: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const now = Date.now();
    const guests = await db.select().from(schema.accessCodes);
    const waitingGuests = await Promise.all(
      guests
        .filter(
          (g) =>
            g.accountId == null &&
            g.freeForever !== 1 &&
            g.paymentStatus !== "confirmado" &&
            (g.paymentStatus === "en_revision" || g.trialStartedAt != null),
        )
        .map(async (g) => ({
          kind: "guest" as const,
          email: g.email,
          username: "",
          paymentStatus: g.paymentStatus,
          paymentMethod: g.paymentMethod,
          paymentReference: g.paymentReference,
          paymentAmount: g.paymentAmount,
          payerName: g.payerName,
          paymentReportedAt: g.paymentReportedAt
            ? g.paymentReportedAt.toISOString()
            : null,
          trialEndsAt: g.trialEndsAt ? g.trialEndsAt.toISOString() : null,
          activeUntil: g.activeUntil ? g.activeUntil.toISOString() : null,
          // Lo que le toca pagar ahora ($99 si va en sus primeros 2
          // meses con la oferta prendida, $119 en lo demás): el monto
          // que el creador ve ya puesto al confirmar a mano.
          expectedPriceMxn: (await expectedPriceForGuest(g.email))
            .expectedPriceMxn,
        })),
    );
    const accounts = await db.select().from(schema.accounts);
    const memberships = await db.select().from(schema.memberships);
    const waitingMembers: {
      kind: "member";
      email: string;
      username: string;
      paymentStatus: string;
      paymentMethod: string;
      paymentReference: string;
      paymentAmount: number | null;
      payerName: string;
      paymentReportedAt: string | null;
      trialEndsAt: string | null;
      activeUntil: string | null;
      expectedPriceMxn: number;
    }[] = [];
    for (const a of accounts) {
      if (a.username === OWNER_USERNAME) continue;
      const m = memberships.find((x) => x.accountId === a.id);
      if (!m || m.freeForever === 1) continue;
      if (m.gymId != null) continue; // socio de gym: paga el gym, no él
      const expired = m.activeUntil == null || m.activeUntil.getTime() <= now;
      if (m.paymentStatus === "en_revision" || (expired && m.paymentStatus !== "confirmado")) {
        waitingMembers.push({
          kind: "member",
          email: m.codeEmail,
          username: a.username,
          paymentStatus: m.paymentStatus,
          paymentMethod: m.paymentMethod,
          paymentReference: m.paymentReference,
          paymentAmount: m.paymentAmount,
          payerName: m.payerName,
          paymentReportedAt: m.paymentReportedAt
            ? m.paymentReportedAt.toISOString()
            : null,
          trialEndsAt: null,
          activeUntil: m.activeUntil ? m.activeUntil.toISOString() : null,
          expectedPriceMxn: (await expectedPriceForMember(a.id))
            .expectedPriceMxn,
        });
      }
    }
    return { pending: [...waitingGuests, ...waitingMembers] };
  },

  // Regalo por compra de medio kilo de Café Quetzal (500 g, $290):
  // el creador regala 50 días gratis de la app a un usuario o
  // invitado. NO es un pago: queda registrado con paymentStatus
  // "regalo_cafe" (nunca "confirmado"), así que no cuenta como
  // suscripción pagada en el conteo del creador ni sale como "pagado"
  // en la pestaña de individuales. Es distinto de la prueba de 24 h,
  // que es una sola vez. El cliente pide el café por WhatsApp y el
  // creador le regala los días desde este panel; el código de acceso
  // se manda por correo y, si no se pudo enviar, vuelve al panel para
  // pasarlo por WhatsApp. El café sigue a su precio: no es descuento.
  giftCoffeeMonth: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        kind: z.enum(["guest", "member"]),
        email: emailField.optional(),
        username: usernameField.optional(),
      }),
      raw,
    );
    const caller = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(caller.id))) {
      throw new Error("Esta opción es solo de la cuenta del creador de la página.");
    }
    const detail =
      `Regalo por compra de medio kilo de Café Quetzal (500 g): ` +
      `${core.GIFT_COFFEE_DAYS} días gratis de Ejercicio y Nutrición, ` +
      `confirmado por el creador.`;
    let emailSent = false;
    let code: string | undefined;
    let activeUntil: string | null = null;
    let who = "";
    if (args.kind === "guest") {
      if (!args.email) throw new Error("Falta el correo del invitado.");
      const row = await loadAccessByEmail(args.email);
      if (!row) {
        throw new Error("Ese correo no tiene acceso registrado en la app.");
      }
      if (
        row.paymentStatus === core.GIFT_COFFEE_STATUS &&
        row.activeUntil != null &&
        row.activeUntil.getTime() > Date.now()
      ) {
        throw new Error("Ese regalo ya está activo.");
      }
      await activateGuestAccess(row, detail, {
        days: core.GIFT_COFFEE_DAYS,
        status: core.GIFT_COFFEE_STATUS,
      });
      const issued = await issueIngresoCodeDetailed(row, core.GIFT_COFFEE_DAYS);
      emailSent = issued.emailSent;
      if (!emailSent) code = issued.code;
      const after = await loadAccessByEmail(args.email);
      activeUntil = after?.activeUntil ? after.activeUntil.toISOString() : null;
      who = args.email;
    } else {
      if (!args.username) throw new Error("Falta el usuario del miembro.");
      const target = await accountByUsername(args.username);
      if (!target) {
        throw new Error("Esa cuenta no existe.");
      }
      const m = await ensureMembership(target.id);
      if (
        m.paymentStatus === core.GIFT_COFFEE_STATUS &&
        m.activeUntil != null &&
        m.activeUntil.getTime() > Date.now()
      ) {
        throw new Error("Ese regalo ya está activo.");
      }
      await activateMembership(m, detail, {
        days: core.GIFT_COFFEE_DAYS,
        status: core.GIFT_COFFEE_STATUS,
      });
      // El miembro ya está dentro de la app: el código es su
      // confirmación de respaldo. Se manda al correo que tenga
      // registrado; si no hay correo, vuelve al panel del creador.
      if (m.codeEmail) {
        const issued = await issueMemberPaymentCodeDetailed(m, m.codeEmail, {
          gift: true,
          days: core.GIFT_COFFEE_DAYS,
        });
        emailSent = issued.emailSent;
        if (!emailSent) code = issued.code;
      } else {
        const issued = await issueMemberPaymentCodeDetailed(
          m,
          args.email ?? "",
          { gift: true, days: core.GIFT_COFFEE_DAYS },
        );
        // Sin correo registrado no se pudo enviar: el código queda
        // para que el creador lo pase por WhatsApp si hace falta.
        code = issued.code;
        emailSent = false;
      }
      const after = await loadMembership(target.id);
      activeUntil = after?.activeUntil ? after.activeUntil.toISOString() : null;
      who = args.username;
    }
    return {
      gifted: true as const,
      kind: args.kind,
      who,
      days: core.GIFT_COFFEE_DAYS,
      activeUntil,
      emailSent,
      ...(code ? { code } : {}),
    };
  },

  /* ------------------------------ Comida ------------------------------ */

  // Estima las calorías de una comida por porción SIN guardarla:
  // la persona revisa el desglose, escribe los gramos exactos de
  // cada porción si los sabe y luego guarda con analyzeFood. La
  // misma foto da siempre el mismo resultado (caché por foto en
  // analyzeFoodImage), así que estimar dos veces no cambia nada.
  estimateFood: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        detail: z.string().trim().max(1200).default(""),
        image: z
          .object({ dataBase64: z.string().min(1).max(9_000_000), mimeType: z.string().max(60) })
          .optional(),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    if (!args.image && args.detail.trim() === "") {
      throw new Error(
        "Tómale foto a tu comida o escribe qué comiste (platillo, ingredientes y porciones) para calcular las calorías por porción.",
      );
    }
    if (
      args.image &&
      args.image.mimeType !== "image/jpeg" &&
      args.image.mimeType !== "image/png"
    ) {
      throw new Error("La foto debe ser una imagen JPG o PNG.");
    }
    try {
      const est = await analyzeFoodImage({
        imageDataBase64: args.image?.dataBase64,
        mimeType: args.image?.mimeType,
        detail: args.detail || undefined,
      });
      return { estimate: est, cached: est.cached };
    } catch (err) {
      // El motivo real queda en el log del servidor: sin esto, el
      // cliente solo ve el mensaje genérico y la causa es invisible.
      console.error(
        "[food-estimate] estimateFood falló:",
        err instanceof Error ? err.message : String(err),
      );
      if (err instanceof InferenceNotConfiguredError) {
        throw new Error(
          "La estimación automática de calorías todavía no está configurada en el servidor. Escribe qué comiste y anota las calorías a mano (las ves en la etiqueta del producto o en una tabla de calorías) para guardarla.",
        );
      }
      throw new Error(
        "No se pudo calcular las calorías automáticamente. Anota las calorías a mano o inténtalo de nuevo en un momento.",
      );
    }
  },

  analyzeFood: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
        detail: z.string().trim().max(1200).default(""),
        image: z
          .object({ dataBase64: z.string().min(1).max(9_000_000), mimeType: z.string().max(60) })
          .optional(),
        // Entrada manual: la persona ya sabe las calorías (etiqueta
        // del producto, tabla de calorías) y las anota. Se usa cuando
        // no hay inferencia configurada en el servidor, o cuando la
        // persona prefiere anotarlas ella misma.
        manualCalories: z.number().int().min(1).max(6000).optional(),
        manualProteinG: z.number().int().min(0).max(2000).optional(),
        manualCarbsG: z.number().int().min(0).max(2000).optional(),
        manualFatG: z.number().int().min(0).max(2000).optional(),
        // Porciones ya revisadas por la persona (vienen de
        // estimateFood): cada una con su nombre, sus gramos y su
        // medida. Las kcal NO se creen tal cual: el servidor las
        // vuelve a calcular con la tabla fija (gramos × kcal por
        // 100 g), así que si la persona escribió los gramos
        // exactos, las kcal guardadas son exactas. Solo los
        // alimentos fuera de la tabla guardan las kcal que trae
        // el ítem (estimadas o corregidas por la persona).
        dish: z.string().trim().max(200).optional(),
        items: z
          .array(
            z.object({
              name: z.string().trim().min(1).max(120),
              grams: z.number().min(0).max(2000),
              measure: z.string().trim().max(60).default(""),
              kcal: z.number().int().min(0).max(6000),
              proteinG: z.number().int().min(0).max(2000).nullable().optional(),
              carbsG: z.number().int().min(0).max(2000).nullable().optional(),
              fatG: z.number().int().min(0).max(2000).nullable().optional(),
              estimated: z.boolean().optional().default(false),
              gramsByUser: z.boolean().optional().default(false),
            }),
          )
          .max(30)
          .optional(),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    if (
      !args.image &&
      args.detail.trim() === "" &&
      args.manualCalories == null &&
      (args.items == null || args.items.length === 0)
    ) {
      throw new Error(
        "Toma una foto de tu comida o escribe qué comiste (platillo, ingredientes y porciones) para calcular las calorías, o anota las calorías a mano si ya las sabes.",
      );
    }
    if (
      args.image &&
      args.image.mimeType !== "image/jpeg" &&
      args.image.mimeType !== "image/png"
    ) {
      throw new Error("La foto debe ser una imagen JPG o PNG.");
    }
    let est: {
      dish: string;
      calories: number;
      proteinG: number | null;
      carbsG: number | null;
      fatG: number | null;
      notes: string;
      items: FoodItem[];
    };
    let source: string;
    if (args.items != null && args.items.length > 0) {
      // Porciones revisadas por la persona: no se vuelve a llamar
      // a la IA y el total es la suma de lo que la persona dejó.
      // Las kcal se recalculan con la tabla fija, así que lo que
      // se guarda es exacto cuando la persona puso los gramos.
      const computed = applyFixedTable(args.items);
      est = {
        dish: args.dish ?? args.detail.trim() ?? "Comida",
        calories: computed.calories,
        proteinG: computed.proteinG,
        carbsG: computed.carbsG,
        fatG: computed.fatG,
        notes: "Guardada con las porciones que revisaste.",
        items: computed.items,
      };
      source = "foto_corregida";
    } else if (args.manualCalories != null) {
      // Entrada manual: no se llama a la inferencia.
      est = {
        dish: args.detail.trim() || "Comida registrada a mano",
        calories: args.manualCalories,
        proteinG: args.manualProteinG ?? null,
        carbsG: args.manualCarbsG ?? null,
        fatG: args.manualFatG ?? null,
        notes: "Guardada con las calorías que anotaste.",
        items: [],
      };
      source = "manual";
    } else {
      try {
        est = await analyzeFoodImage({
          imageDataBase64: args.image?.dataBase64,
          mimeType: args.image?.mimeType,
          detail: args.detail || undefined,
        });
      } catch (err) {
        console.error(
          "[food-estimate] analyzeFood falló:",
          err instanceof Error ? err.message : String(err),
        );
        if (err instanceof InferenceNotConfiguredError) {
          throw new Error(
            "La estimación automática de calorías todavía no está configurada en el servidor. Escribe qué comiste y anota las calorías a mano (las ves en la etiqueta del producto o en una tabla de calorías) para guardarla.",
          );
        }
        throw new Error(
          "No se pudo calcular las calorías automáticamente. Anota las calorías a mano o inténtalo de nuevo en un momento.",
        );
      }
      source = args.image ? (args.detail.trim() ? "foto_detalle" : "foto") : "escrito";
    }
    const calories = Math.max(0, Math.min(6000, Math.round(est.calories)));
    const macro = (n: number | null) =>
      n == null ? 0 : Math.max(0, Math.min(2000, Math.round(n)));
    const detailText = args.detail.trim() !== "" ? args.detail.trim() : est.dish;
    const inserted = await db
      .insert(schema.foodLogs)
      .values({
        accountId: account.id,
        date: args.date,
        detail: detailText,
        calories,
        proteinG: macro(est.proteinG),
        carbsG: macro(est.carbsG),
        fatG: macro(est.fatG),
        source,
      })
      .returning();
    const row = inserted[0];
    if (!row) throw new Error("No se pudo guardar tu comida. Inténtalo de nuevo.");
    const dayRows = await db
      .select()
      .from(schema.foodLogs)
      .where(eq(schema.foodLogs.accountId, account.id));
    const dayCalories = dayRows
      .filter((r) => r.date === args.date)
      .reduce((sum, r) => sum + r.calories, 0);
    // Proteína del día: se suma lo que lleva registrado en cada
    // comida y colación; el máximo del día es 500 g y no hay que
    // llegar a él (ver ComidaView).
    const dayProteinG = dayRows
      .filter((r) => r.date === args.date)
      .reduce((sum, r) => sum + (r.proteinG ?? 0), 0);
    return {
      entry: {
        id: row.id,
        date: row.date,
        detail: row.detail,
        calories: row.calories,
        proteinG: row.proteinG,
        carbsG: row.carbsG,
        fatG: row.fatG,
        source: row.source,
        createdAt: row.createdAt.toISOString(),
      },
      note: est.notes,
      dayCalories,
      dayProteinG,
      items: est.items,
    };
  },

  // "Tu nutriólogo": el asistente responde con los datos reales de
  // la persona (su dieta, su objetivo, sus alergias, sus condiciones
  // y su presupuesto), que el cliente manda con cada pregunta.
  // Sin clave de Groq en el servidor, la acción NO lanza error: le
  // dice al cliente configured:false y la app muestra que el
  // asistente se activa cuando se conecte la clave.
  nutritionistStatus: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    await requireAccount(args.token);
    return { configured: inferenceConfigured() };
  },

  askNutritionist: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        question: z.string().trim().min(1).max(500),
        context: z.unknown(),
      }),
      raw,
    );
    await requireAccount(args.token);
    const context = sanitizeNutritionistContext(args.context);
    try {
      return await askNutritionistService({
        question: args.question,
        context,
      });
    } catch (err) {
      if (err instanceof InferenceNotConfiguredError) {
        return { configured: false, medical: false, answer: null };
      }
      throw new Error(
        "Tu nutriólogo no pudo responder ahora. Inténtalo de nuevo en un momento.",
      );
    }
  },

  // "Chef virtual": guía paso a paso para preparar un platillo de
  // "Quiero comer…", con los ingredientes y cantidades reales ya
  // ajustados a esa persona (los del desglose que está viendo). El
  // cliente manda solo los ingredientes que sí puede comer; el
  // servicio descarta la guía si el modelo mete uno de fuera. Sin
  // clave de inferencia, la acción NO lanza error: le dice al cliente
  // configured:false y la app muestra la guía básica.
  askChef: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        dishId: z.string().trim().min(1).max(80),
        dishName: z.string().trim().min(1).max(120),
        ingredients: z
          .array(
            z.object({
              label: z.string().trim().min(1).max(120),
              qty: z.string().trim().min(1).max(40),
            }),
          )
          .min(1)
          .max(20),
        removed: z.array(z.string().trim().max(120)).max(20).default([]),
        conditions: z.string().trim().max(200).default(""),
      }),
      raw,
    );
    await requireAccount(args.token);
    const req = sanitizeChefRequest(args);
    if (!req) {
      throw new Error("Faltan los ingredientes del platillo.");
    }
    try {
      return await askChefService(req);
    } catch (err) {
      if (err instanceof InferenceNotConfiguredError) {
        return { configured: false, guide: null };
      }
      throw new Error(
        "El chef virtual no pudo responder ahora. Inténtalo de nuevo en un momento.",
      );
    }
  },

  // Temporizador del chef: programa el aviso "tu platillo ya está
  // listo" para cuando termine el reloj. Solo se guarda si la hora
  // es futura; si la persona ya tenía otro temporizador corriendo,
  // ese se cancela (solo uno a la vez por cuenta). El barrido de
  // push lo manda con la app cerrada; con la app abierta, el aviso
  // de dentro ya salió y el barrido solo lo marca como entregado.
  scheduleChefReady: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        dishName: z.string().trim().min(1).max(120),
        readyAt: z.string().trim().min(1).max(40),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    const readyAt = new Date(args.readyAt);
    if (Number.isNaN(readyAt.getTime())) {
      throw new Error("La hora del aviso no es válida.");
    }
    if (readyAt.getTime() <= Date.now()) {
      throw new Error("El temporizador ya terminó.");
    }
    const now = new Date();
    await db
      .update(schema.chefReadyNotices)
      .set({ cancelledAt: now })
      .where(
        and(
          eq(schema.chefReadyNotices.accountId, account.id),
          isNull(schema.chefReadyNotices.sentAt),
          isNull(schema.chefReadyNotices.cancelledAt),
        ),
      );
    const rows = await db
      .insert(schema.chefReadyNotices)
      .values({
        accountId: account.id,
        dishName: args.dishName,
        readyAt,
      })
      .returning({ id: schema.chefReadyNotices.id });
    return { ok: true, id: rows[0]?.id ?? null };
  },

  // Cancela el aviso del temporizador del chef (al pausar, al
  // reiniciar o al cambiar de platillo): el barrido ya no lo manda.
  cancelChefReady: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    const rows = await db
      .update(schema.chefReadyNotices)
      .set({ cancelledAt: new Date() })
      .where(
        and(
          eq(schema.chefReadyNotices.accountId, account.id),
          isNull(schema.chefReadyNotices.sentAt),
          isNull(schema.chefReadyNotices.cancelledAt),
        ),
      )
      .returning({ id: schema.chefReadyNotices.id });
    return { ok: true, cancelled: rows.length };
  },

  getFoodLog: async (raw) => {
    const args = parse(
      z.object({ token: tokenField, date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/) }),
      raw,
    );
    const account = await requireAccount(args.token);
    const rows = await db
      .select()
      .from(schema.foodLogs)
      .where(eq(schema.foodLogs.accountId, account.id))
      .orderBy(asc(schema.foodLogs.id));
    const day = rows.filter((r) => r.date === args.date);
    const evals = await db
      .select()
      .from(schema.evaluations)
      .where(eq(schema.evaluations.accountId, account.id))
      .orderBy(desc(schema.evaluations.id))
      .limit(1);
    return {
      entries: day.map((r) => ({
        id: r.id,
        date: r.date,
        detail: r.detail,
        calories: r.calories,
        proteinG: r.proteinG,
        carbsG: r.carbsG,
        fatG: r.fatG,
        source: r.source,
      })),
      dayCalories: day.reduce((sum, r) => sum + r.calories, 0),
      // Proteína del día (0 a 500 g como máximo, sin obligación de
      // llegar) y lo que su nutriólogo le sugiere al día, de su
      // última evaluación.
      dayProteinG: day.reduce((sum, r) => sum + (r.proteinG ?? 0), 0),
      targetProteinG: evals[0]?.proteinG ?? null,
      targetCalories: evals[0]?.targetCalories ?? null,
    };
  },

  deleteFoodLog: async (raw) => {
    const args = parse(
      z.object({ token: tokenField, id: z.number().int().positive() }),
      raw,
    );
    const account = await requireAccount(args.token);
    const rows = await db
      .select()
      .from(schema.foodLogs)
      .where(eq(schema.foodLogs.id, args.id))
      .limit(1);
    if (rows[0] && rows[0].accountId === account.id) {
      await db.delete(schema.foodLogs).where(eq(schema.foodLogs.id, args.id));
    }
    return ok;
  },

  /* ---------------------------- Sugerencias ---------------------------- */

  submitSuggestion: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        text: z
          .string()
          .trim()
          .min(3, "Escribe tu sugerencia con un poco más de detalle.")
          .max(500),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    const inserted = await db
      .insert(schema.suggestions)
      .values({ accountId: account.id, text: args.text })
      .returning();
    const row = inserted[0];
    if (!row) throw new Error("No se pudo guardar tu sugerencia. Inténtalo de nuevo.");
    // En Muse se avisaba al dueño con spawnTask; aquí queda en el
    // panel de revisión del creador (listPendingSuggestions).
    return {
      suggestion: {
        id: row.id,
        text: row.text,
        status:
          row.status === "aplicada" || row.status === "no_aplica"
            ? row.status
            : "pendiente",
        reviewNote: row.reviewNote,
        createdAt: row.createdAt.toISOString(),
        reviewedAt: row.reviewedAt ? row.reviewedAt.toISOString() : null,
      },
    };
  },

  getMySuggestions: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    const rows = await db
      .select()
      .from(schema.suggestions)
      .where(eq(schema.suggestions.accountId, account.id))
      .orderBy(desc(schema.suggestions.id));
    return {
      suggestions: rows.map((r) => ({
        id: r.id,
        text: r.text,
        status:
          r.status === "aplicada" || r.status === "no_aplica" ? r.status : "pendiente",
        reviewNote: r.reviewNote,
        createdAt: r.createdAt.toISOString(),
        reviewedAt: r.reviewedAt ? r.reviewedAt.toISOString() : null,
      })),
    };
  },

  listPendingSuggestions: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(account.id))) {
      throw new Error("Solo la cuenta del creador puede ver la revisión de sugerencias.");
    }
    const rows = await db
      .select()
      .from(schema.suggestions)
      .where(eq(schema.suggestions.status, "pendiente"))
      .orderBy(asc(schema.suggestions.id));
    const accounts = await db.select().from(schema.accounts);
    const nameOf = new Map(accounts.map((a) => [a.id, a.username]));
    return {
      pending: rows
        .filter((r) => nameOf.has(r.accountId))
        .map((r) => ({
          id: r.id,
          username: nameOf.get(r.accountId) ?? "",
          text: r.text,
          createdAt: r.createdAt.toISOString(),
        })),
    };
  },

  saveSuggestionReview: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        username: usernameField,
        suggestionId: z.number().int().positive(),
        result: z.enum(["aplicada", "no_aplica"]),
        note: z.string().trim().max(500).default(""),
      }),
      raw,
    );
    const caller = await requireAccount(args.token);
    if (!(await core.isOwnerAccount(caller.id))) {
      throw new Error(
        "Solo la cuenta del creador puede anotar el resultado de una revisión de sugerencias.",
      );
    }
    const target = await accountByUsername(args.username);
    if (!target) {
      throw new Error("Esa cuenta no existe: no se anotó ningún resultado.");
    }
    const rows = await db
      .select()
      .from(schema.suggestions)
      .where(eq(schema.suggestions.id, args.suggestionId))
      .limit(1);
    const row = rows[0];
    if (!row || row.accountId !== target.id) {
      throw new Error("Esa sugerencia no es de esa cuenta: no se anotó ningún resultado.");
    }
    await db
      .update(schema.suggestions)
      .set({ status: args.result, reviewNote: args.note, reviewedAt: new Date() })
      .where(eq(schema.suggestions.id, row.id));
    return ok;
  },

  /* ---------------------------- Traducciones ---------------------------- */

  translateTexts: async (raw) => {
    const args = parse(
      z.object({
        targetLang: z.enum(["en", "pt", "fr", "de"]),
        texts: z.array(z.string().max(1500)).min(1).max(40),
      }),
      raw,
    );
    const translations = await translateArray({
      texts: args.texts,
      targetLang: args.targetLang,
    });
    return { translations };
  },

  /* --------------------- Estado, perfil y entrenamientos --------------------- */

  getState: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    const rows = await db
      .select()
      .from(schema.profiles)
      .where(eq(schema.profiles.accountId, account.id))
      .limit(1);
    const profile = rows[0];
    if (!profile) {
      return { profile: null, metrics: null, evaluations: [], workoutLogs: [], badges: [] };
    }
    const evals = await db
      .select()
      .from(schema.evaluations)
      .where(eq(schema.evaluations.profileId, profile.id))
      .orderBy(asc(schema.evaluations.id));
    const logs = await db
      .select()
      .from(schema.workoutLogs)
      .where(eq(schema.workoutLogs.profileId, profile.id))
      .orderBy(desc(schema.workoutLogs.date))
      .limit(90);
    // Insignias ganadas por la cuenta (una por meta y por día).
    const badgeRows = await db
      .select()
      .from(schema.badges)
      .where(eq(schema.badges.accountId, account.id))
      .orderBy(desc(schema.badges.date))
      .limit(365);
    const badges = badgeRows.map((b) => ({ kind: b.kind, date: b.date }));
    return {
      profile: {
        id: profile.id,
        name: profile.name,
        sex: profile.sex,
        age: profile.age,
        weightKg: profile.weightKg,
        heightCm: profile.heightCm,
        waistCm: profile.waistCm,
        neckCm: profile.neckCm,
        hipCm: profile.hipCm,
        goal: profile.goal,
        level: profile.level,
        place: profile.place,
        homeEquipment: profile.homeEquipment,
        daysPerWeek: profile.daysPerWeek,
        allergies: profile.allergies ?? null,
        conditions: profile.conditions ?? null,
        medications: profile.medications ?? null,
        dislikes: profile.dislikes ?? null,
        budget: profile.budget ?? "normal",
        mealsPerDay: profile.mealsPerDay ?? 5,
        dietCycle: profile.dietCycle ?? "semanal",
        updatedAt: profile.updatedAt.toISOString(),
      },
      metrics: computeMetrics({
        sex: profile.sex as "femenino" | "masculino",
        age: profile.age,
        weightKg: profile.weightKg,
        heightCm: profile.heightCm,
        waistCm: profile.waistCm,
        neckCm: profile.neckCm,
        hipCm: profile.hipCm,
        goal: profile.goal as
          | "bajar_grasa"
          | "subir_peso"
          | "ganar_musculo"
          | "mantenerse"
          | "diabetes"
          | "gastrointestinal",
        daysPerWeek: profile.daysPerWeek,
      }),
      evaluations: evals.map((e) => ({
        id: e.id,
        date: e.date,
        weightKg: e.weightKg,
        bmi: e.bmi,
        bodyFatPct: e.bodyFatPct,
        bmr: e.bmr,
        tdee: e.tdee,
        targetCalories: e.targetCalories,
        proteinG: e.proteinG,
      })),
      workoutLogs: logs.map((l) => ({
        id: l.id,
        date: l.date,
        dayLabel: l.dayLabel,
        focus: l.focus,
      })),
      badges,
    };
  },

  saveProfile: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        name: z.string().trim().min(1).max(60),
        sex: z.enum(["femenino", "masculino"]),
        age: z.number().int().min(10).max(100),
        weightKg: z.number().min(25).max(350),
        heightCm: z.number().min(100).max(250),
        waistCm: z.number().min(40).max(250).nullable(),
        neckCm: z.number().min(20).max(80).nullable(),
        hipCm: z.number().min(50).max(250).nullable(),
        goal: z.enum([
          "bajar_grasa",
          "subir_peso",
          "ganar_musculo",
          "mantenerse",
          "diabetes",
          "gastrointestinal",
        ]),
        level: z.enum(["principiante", "intermedio", "avanzado"]),
        place: z.enum(["gym", "casa", "ambos"]),
        homeEquipment: z
          .enum(["ninguno", "mancuernas", "bandas", "mancuernas_bandas", "pesa_rusa"])
          .nullable(),
        daysPerWeek: z.number().int().min(1).max(6),
        today: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
        // Datos que completan la dieta (opcionales; perfiles viejos no los tienen).
        allergies: z.string().trim().max(200).nullable().optional(),
        conditions: z.string().trim().max(300).nullable().optional(),
        medications: z.string().trim().max(200).nullable().optional(),
        dislikes: z.string().trim().max(200).nullable().optional(),
        budget: z.enum(["economico", "normal", "sin_limite"]).nullable().optional(),
        mealsPerDay: z.number().int().min(3).max(5).nullable().optional(),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    const values = {
      accountId: account.id,
      name: args.name,
      sex: args.sex,
      age: args.age,
      weightKg: args.weightKg,
      heightCm: args.heightCm,
      waistCm: args.waistCm,
      neckCm: args.neckCm,
      hipCm: args.hipCm,
      goal: args.goal,
      level: args.level,
      place: args.place,
      homeEquipment: args.place === "gym" ? null : args.homeEquipment,
      daysPerWeek: args.daysPerWeek,
      allergies: args.allergies ?? null,
      conditions: args.conditions ?? null,
      medications: args.medications ?? null,
      dislikes: args.dislikes ?? null,
      budget: args.budget ?? "normal",
      mealsPerDay: args.mealsPerDay ?? 5,
      updatedAt: new Date(),
    };
    const existing = (
      await db
        .select()
        .from(schema.profiles)
        .where(eq(schema.profiles.accountId, account.id))
        .limit(1)
    )[0];
    let profileId: number;
    if (existing) {
      await db.update(schema.profiles).set(values).where(eq(schema.profiles.id, existing.id));
      profileId = existing.id;
    } else {
      const inserted = await db
        .insert(schema.profiles)
        .values(values)
        .returning({ id: schema.profiles.id });
      const row = inserted[0];
      if (!row) throw new Error("saveProfile: insert returned no rows");
      profileId = row.id;
    }
    // Snapshot solo cuando cambian las medidas del cuerpo.
    const measurementsChanged =
      !existing ||
      existing.weightKg !== args.weightKg ||
      existing.heightCm !== args.heightCm ||
      existing.waistCm !== args.waistCm ||
      existing.neckCm !== args.neckCm ||
      existing.hipCm !== args.hipCm;
    if (measurementsChanged) {
      const m = computeMetrics(values);
      await db.insert(schema.evaluations).values({
        accountId: account.id,
        profileId,
        date: args.today,
        weightKg: args.weightKg,
        bmi: m.bmi,
        bodyFatPct: m.bodyFatPct,
        bmr: m.bmr,
        tdee: m.tdee,
        targetCalories: m.targetCalories,
        proteinG: m.proteinG,
      });
    }
    return ok;
  },

  deleteProfile: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    const existing = (
      await db
        .select()
        .from(schema.profiles)
        .where(eq(schema.profiles.accountId, account.id))
        .limit(1)
    )[0];
    if (existing) {
      await db.delete(schema.evaluations).where(eq(schema.evaluations.profileId, existing.id));
      await db.delete(schema.workoutLogs).where(eq(schema.workoutLogs.profileId, existing.id));
      await db.delete(schema.profiles).where(eq(schema.profiles.id, existing.id));
    }
    return ok;
  },

  toggleWorkout: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
        dayLabel: z.string().min(1).max(20),
        focus: z.string().min(1).max(60),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    const profile = (
      await db
        .select()
        .from(schema.profiles)
        .where(eq(schema.profiles.accountId, account.id))
        .limit(1)
    )[0];
    if (!profile) return { done: false };
    const rows = await db
      .select()
      .from(schema.workoutLogs)
      .where(eq(schema.workoutLogs.profileId, profile.id));
    const found = rows.find((r) => r.date === args.date);
    if (found) {
      await db.delete(schema.workoutLogs).where(eq(schema.workoutLogs.id, found.id));
      return { done: false };
    }
    await db.insert(schema.workoutLogs).values({
      accountId: account.id,
      profileId: profile.id,
      date: args.date,
      dayLabel: args.dayLabel,
      focus: args.focus,
    });
    return { done: true };
  },

  deleteEvaluation: async (raw) => {
    const args = parse(
      z.object({ token: tokenField, id: z.number().int().positive() }),
      raw,
    );
    const account = await requireAccount(args.token);
    const rows = await db
      .select()
      .from(schema.evaluations)
      .where(eq(schema.evaluations.id, args.id))
      .limit(1);
    if (rows[0] && rows[0].accountId === account.id) {
      await db.delete(schema.evaluations).where(eq(schema.evaluations.id, args.id));
    }
    return ok;
  },

  // Espejo del estado sin internet del dispositivo (la copia del
  // dispositivo siempre gana; esto es solo respaldo en la cuenta).
  syncOfflineState: async (raw) => {
    const args = parse(
      z.object({ token: tokenField, state: z.string().min(2).max(2_000_000) }),
      raw,
    );
    const account = await core.accountForToken(args.token);
    if (!account) return ok;
    let parsed: unknown;
    try {
      parsed = JSON.parse(args.state);
    } catch {
      return ok;
    }
    const syncProfile = z.object({
      name: z.string().max(60),
      sex: z.enum(["femenino", "masculino"]),
      age: z.number().int().min(10).max(100),
      weightKg: z.number().min(25).max(350),
      heightCm: z.number().min(100).max(250),
      waistCm: z.number().nullable(),
      neckCm: z.number().nullable(),
      hipCm: z.number().nullable(),
      goal: z.enum([
        "bajar_grasa",
        "subir_peso",
        "ganar_musculo",
        "mantenerse",
        "diabetes",
        "gastrointestinal",
      ]),
      level: z.enum(["principiante", "intermedio", "avanzado"]),
      place: z.enum(["gym", "casa", "ambos"]),
      homeEquipment: z
        .enum(["ninguno", "mancuernas", "bandas", "mancuernas_bandas", "pesa_rusa"])
        .nullable(),
      daysPerWeek: z.number().int().min(1).max(6),
      // Datos que completan la dieta: si el cliente no los manda, Zod los
      // quita del objeto y el insert usa los valores por defecto de abajo.
      // Sin esto, el espejo borraría estos datos del servidor en cada sync.
      allergies: z.string().trim().max(200).nullable().optional(),
      conditions: z.string().trim().max(300).nullable().optional(),
      medications: z.string().trim().max(200).nullable().optional(),
      dislikes: z.string().trim().max(200).nullable().optional(),
      budget: z.enum(["economico", "normal", "sin_limite"]).nullable().optional(),
      mealsPerDay: z.number().int().min(3).max(5).nullable().optional(),
      // Ajuste de dieta: semanal (lo de siempre) o mensual. Opcional:
      // los clientes viejos no lo mandan y el insert usa "semanal".
      dietCycle: z.enum(["semanal", "mensual"]).optional(),
      updatedAt: z.string(),
    });
    const checked = z
      .object({
        profile: syncProfile.nullable(),
        evaluations: z.array(
          z.object({
            id: z.number(),
            date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
            weightKg: z.number(),
            bmi: z.number(),
            bodyFatPct: z.number().nullable(),
            bmr: z.number(),
            tdee: z.number(),
            targetCalories: z.number().int(),
            proteinG: z.number().int(),
          }),
        ),
        workoutLogs: z.array(
          z.object({
            id: z.number(),
            date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
            dayLabel: z.string().max(20),
            focus: z.string().max(60),
          }),
        ),
        // Insignias ganadas en el teléfono (una por meta y por día).
        // Opcional: los clientes viejos no las mandan. Solo se
        // agregan: la clave única impide duplicados y nunca se borra
        // una insignia ya ganada.
        badges: z
          .array(
            z.object({
              kind: z.enum(["entrenamiento", "dieta", "agua"]),
              date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
            }),
          )
          .max(2000)
          .optional(),
      })
      .safeParse(parsed);
    if (!checked.success) return ok;
    const s = checked.data;
    const existingProfile = (
      await db
        .select()
        .from(schema.profiles)
        .where(eq(schema.profiles.accountId, account.id))
        .limit(1)
    )[0];
    if (existingProfile) {
      await db.delete(schema.evaluations).where(eq(schema.evaluations.profileId, existingProfile.id));
      await db.delete(schema.workoutLogs).where(eq(schema.workoutLogs.profileId, existingProfile.id));
      await db.delete(schema.profiles).where(eq(schema.profiles.id, existingProfile.id));
    }
    if (s.profile) {
      const updated = new Date(s.profile.updatedAt);
      const inserted = await db
        .insert(schema.profiles)
        .values({
          accountId: account.id,
          name: s.profile.name,
          sex: s.profile.sex,
          age: s.profile.age,
          weightKg: s.profile.weightKg,
          heightCm: s.profile.heightCm,
          waistCm: s.profile.waistCm,
          neckCm: s.profile.neckCm,
          hipCm: s.profile.hipCm,
          goal: s.profile.goal,
          level: s.profile.level,
          place: s.profile.place,
          homeEquipment: s.profile.homeEquipment,
          daysPerWeek: s.profile.daysPerWeek,
          allergies: s.profile.allergies ?? null,
          conditions: s.profile.conditions ?? null,
          medications: s.profile.medications ?? null,
          dislikes: s.profile.dislikes ?? null,
          budget: s.profile.budget ?? "normal",
          mealsPerDay: s.profile.mealsPerDay ?? 5,
          dietCycle: s.profile.dietCycle ?? "semanal",
          updatedAt: Number.isNaN(updated.getTime()) ? new Date() : updated,
        })
        .returning({ id: schema.profiles.id });
      const profileRow = inserted[0];
      if (profileRow) {
        for (const e of s.evaluations) {
          await db.insert(schema.evaluations).values({
            accountId: account.id,
            profileId: profileRow.id,
            date: e.date,
            weightKg: e.weightKg,
            bmi: e.bmi,
            bodyFatPct: e.bodyFatPct,
            bmr: e.bmr,
            tdee: e.tdee,
            targetCalories: e.targetCalories,
            proteinG: e.proteinG,
          });
        }
        for (const l of s.workoutLogs) {
          await db.insert(schema.workoutLogs).values({
            accountId: account.id,
            profileId: profileRow.id,
            date: l.date,
            dayLabel: l.dayLabel,
            focus: l.focus,
          });
        }
      }
    }
    // Insignias del teléfono: solo se agregan (nunca se borran ni se
    // duplican: la clave única de la tabla frena el duplicado). Van
    // por cuenta, no por perfil, para que no se pierdan si el perfil
    // se vuelve a guardar.
    for (const b of s.badges ?? []) {
      await db
        .insert(schema.badges)
        .values({ accountId: account.id, kind: b.kind, date: b.date })
        .onConflictDoNothing();
    }
    return ok;
  },

  /* ------- Avisos push con la app cerrada (Web Push / VAPID) ------- */
  // El cliente suscribe el dispositivo al activar "Avisos con la app
  // cerrada" y guarda aquí sus horarios y su zona horaria. El
  // barrido de cada minuto manda el aviso aunque la app esté cerrada
  // y el service worker lo muestra. La clave pública VAPID sale de
  // las variables de entorno o, si no están, del par que el servidor
  // genera una sola vez y guarda en la base (ver services/push.ts):
  // sin claves no hay suscripción posible. Solo recordatorios de
  // agua, ejercicio y colación: nada de pagos ni códigos por push.

  getVapidPublicKey: async () => {
    return { publicKey: await getVapidPublicKey() };
  },

  // Clave PÚBLICA de Stripe (pk_live_...): no es secreta, va en el
  // navegador del cliente para montar el formulario de tarjeta
  // DENTRO de la app (Embedded Checkout). El cliente nunca sale de
  // la app para pagar. La clave secreta nunca sale del servidor.
  getStripePublishableKey: async () => {
    return {
      publishableKey: process.env.STRIPE_PUBLISHABLE_KEY ?? null,
    };
  },

  // Horas de comida para el vigilante dentro de la app: con ellas
  // muestra la colación aunque la app esté abierta (el push del
  // servidor no sale con la app abierta). Sin suscripción, las de
  // por defecto.
  getPushMealTimes: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    const rows = await db
      .select({
        breakfastTime: schema.pushSubscriptions.breakfastTime,
        lunchTime: schema.pushSubscriptions.lunchTime,
        dinnerTime: schema.pushSubscriptions.dinnerTime,
      })
      .from(schema.pushSubscriptions)
      .where(eq(schema.pushSubscriptions.accountId, account.id))
      .limit(1);
    const row = rows[0];
    return {
      breakfastTime: row?.breakfastTime ?? DEFAULT_MEAL_TIMES.breakfast,
      lunchTime: row?.lunchTime ?? DEFAULT_MEAL_TIMES.lunch,
      dinnerTime: row?.dinnerTime ?? DEFAULT_MEAL_TIMES.dinner,
    };
  },

  savePushSubscription: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        subscription: z.object({
          endpoint: z.string().url().max(1000),
          keys: z.object({
            p256dh: z.string().max(300),
            auth: z.string().max(100),
          }),
        }),
        timezone: z.string().max(80).default("America/Cancun"),
        settings: pushSettingsField,
        snacks: z
          .object({
            snackMorning: z.string().max(200).nullable(),
            snackAfternoon: z.string().max(200).nullable(),
          })
          .optional(),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    const values = {
      accountId: account.id,
      endpoint: args.subscription.endpoint,
      p256dh: args.subscription.keys.p256dh,
      auth: args.subscription.keys.auth,
      timezone: args.timezone,
      waterOn: args.settings.waterOn ? 1 : 0,
      waterStart: args.settings.waterStart,
      waterEnd: args.settings.waterEnd,
      waterEveryH: args.settings.waterEveryH,
      exerciseOn: args.settings.exerciseOn ? 1 : 0,
      exerciseTime: args.settings.exerciseTime,
      snackMorning: args.snacks?.snackMorning ?? null,
      snackAfternoon: args.snacks?.snackAfternoon ?? null,
      updatedAt: new Date(),
    };
    await db
      .insert(schema.pushSubscriptions)
      .values(values)
      .onConflictDoUpdate({
        target: schema.pushSubscriptions.endpoint,
        set: values,
      });
    // Horas de comida por defecto (desayuno 9, comida 15, cena 20):
    // sin ellas no hay aviso de colación hasta registrar comidas 14
    // días. No toca las que ya se saben o se aprendieron, ni las que
    // trae la base por defecto (migración 0018).
    const [existing] = await db
      .select({
        breakfastTime: schema.pushSubscriptions.breakfastTime,
        lunchTime: schema.pushSubscriptions.lunchTime,
        dinnerTime: schema.pushSubscriptions.dinnerTime,
      })
      .from(schema.pushSubscriptions)
      .where(eq(schema.pushSubscriptions.endpoint, args.subscription.endpoint))
      .limit(1);
    const mealSet: {
      breakfastTime?: string | null;
      lunchTime?: string | null;
      dinnerTime?: string | null;
    } = {};
    if (existing) {
      if (existing.breakfastTime == null) mealSet.breakfastTime = DEFAULT_MEAL_TIMES.breakfast;
      if (existing.lunchTime == null) mealSet.lunchTime = DEFAULT_MEAL_TIMES.lunch;
      if (existing.dinnerTime == null) mealSet.dinnerTime = DEFAULT_MEAL_TIMES.dinner;
      if (Object.keys(mealSet).length > 0) {
        await db
          .update(schema.pushSubscriptions)
          .set(mealSet)
          .where(eq(schema.pushSubscriptions.endpoint, args.subscription.endpoint));
      }
    }
    return ok;
  },

  // El cliente vuelve a mandar sus horarios cuando los cambia en la
  // app, y sus colaciones cuando cambia su dieta: el servidor avisa
  // con los datos nuevos, sin crear otra suscripción. `settings` y
  // `snacks` son opcionales: basta con mandar lo que cambió. Si no
  // existe la suscripción, no pasa nada.
  syncPushSubscription: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        endpoint: z.string().url().max(1000),
        settings: pushSettingsField.optional(),
        snacks: z
          .object({
            snackMorning: z.string().max(200).nullable(),
            snackAfternoon: z.string().max(200).nullable(),
          })
          .optional(),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    const set: Record<string, unknown> = { updatedAt: new Date() };
    if (args.settings) {
      set.waterOn = args.settings.waterOn ? 1 : 0;
      set.waterStart = args.settings.waterStart;
      set.waterEnd = args.settings.waterEnd;
      set.waterEveryH = args.settings.waterEveryH;
      set.exerciseOn = args.settings.exerciseOn ? 1 : 0;
      set.exerciseTime = args.settings.exerciseTime;
    }
    if (args.snacks) {
      set.snackMorning = args.snacks.snackMorning;
      set.snackAfternoon = args.snacks.snackAfternoon;
    }
    await db
      .update(schema.pushSubscriptions)
      .set(set)
      .where(
        and(
          eq(schema.pushSubscriptions.accountId, account.id),
          eq(schema.pushSubscriptions.endpoint, args.endpoint),
        ),
      );
    return ok;
  },

  // La franja dentro de la app marca el aviso como entregado: si el
  // push del servidor ya salió hoy, la franja no se muestra; y si la
  // franja se mostró, el push ya no sale tarde. Así hay un solo aviso
  // por evento. Sin conexión no se puede preguntar: el cliente
  // muestra la franja igual (es el respaldo local).
  markReminderShown: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        kind: z.string().max(40),
        dayKey: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    const subs = await db
      .select({ id: schema.pushSubscriptions.id })
      .from(schema.pushSubscriptions)
      .where(eq(schema.pushSubscriptions.accountId, account.id));
    if (subs.length === 0) return { claimed: true };
    let claimed = false;
    for (const sub of subs) {
      const inserted = await db
        .insert(schema.pushSent)
        .values({ subscriptionId: sub.id, kind: args.kind, dayKey: args.dayKey })
        .onConflictDoNothing()
        .returning({ id: schema.pushSent.id });
      if (inserted.length > 0) claimed = true;
    }
    return { claimed };
  },

  deletePushSubscription: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        endpoint: z.string().url().max(1000),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    // Primero las marcas de avisos de esa suscripción (por si la
    // base aún no tiene la cascada de la migración 0009) y luego la
    // suscripción misma.
    const doomed = await db
      .select({ id: schema.pushSubscriptions.id })
      .from(schema.pushSubscriptions)
      .where(
        and(
          eq(schema.pushSubscriptions.accountId, account.id),
          eq(schema.pushSubscriptions.endpoint, args.endpoint),
        ),
      );
    for (const s of doomed) {
      await db
        .delete(schema.pushSent)
        .where(eq(schema.pushSent.subscriptionId, s.id));
    }
    await db
      .delete(schema.pushSubscriptions)
      .where(
        and(
          eq(schema.pushSubscriptions.accountId, account.id),
          eq(schema.pushSubscriptions.endpoint, args.endpoint),
        ),
      );
    return ok;
  },

  // Correo diario de la rutina: leer y cambiar la preferencia de
  // cada mañana (Personalizar). El correo que se usa es el de su
  // código de acceso (memberships.code_email); sin correo no hay
  // nada que mandar y la opción no aparece.
  getRoutineEmailOpt: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    const m = await loadMembership(account.id);
    const email = (m?.codeEmail ?? "").trim().toLowerCase();
    if (!email) return { hasEmail: false, optedOut: false };
    const row = (
      await db
        .select()
        .from(schema.routineEmailPrefs)
        .where(eq(schema.routineEmailPrefs.email, email))
        .limit(1)
    )[0];
    return { hasEmail: true, optedOut: (row?.optedOut ?? 0) === 1 };
  },

  setRoutineEmailOpt: async (raw) => {
    const args = parse(
      z.object({ token: tokenField, optedOut: z.boolean() }),
      raw,
    );
    const account = await requireAccount(args.token);
    const m = await loadMembership(account.id);
    const email = (m?.codeEmail ?? "").trim().toLowerCase();
    if (!email) throw new Error("Tu cuenta no tiene correo registrado.");
    await setRoutineEmailOptedOut(email, args.optedOut);
    return ok;
  },

  // Tres puntos de recepción (2026-12-13): el paciente deja su
  // número y elige app / correo / WhatsApp para su rutina y sus
  // recetas. El correo sigue siendo el de su cuenta.
  getDeliveryPrefs: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requireAccount(args.token);
    const m = await loadMembership(account.id);
    const email = (m?.codeEmail ?? "").trim().toLowerCase();
    const prefs = await getDeliveryPrefs(account.id);
    return {
      hasEmail: email !== "",
      email,
      whatsappReady: whatsappConfigured(),
      ...prefs,
    };
  },

  setDeliveryPrefs: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        whatsappNumber: z.string().max(30).default(""),
        receiveApp: z.boolean(),
        receiveEmail: z.boolean(),
        receiveWhatsapp: z.boolean(),
      }),
      raw,
    );
    const account = await requireAccount(args.token);
    const number = normalizeWhatsAppNumber(args.whatsappNumber);
    if (number === null) {
      throw new Error(
        "Ese número no se ve completo. Escríbelo con lada, por ejemplo 998 123 4567.",
      );
    }
    if (args.receiveWhatsapp && number === "") {
      throw new Error("Escribe tu número de WhatsApp para recibir ahí tu rutina.");
    }
    if (!args.receiveApp && !args.receiveEmail && !args.receiveWhatsapp) {
      throw new Error("Elige al menos un lugar: la app, tu correo o tu WhatsApp.");
    }
    const prefs = await setDeliveryPrefs(account.id, {
      whatsappNumber: number,
      receiveApp: args.receiveApp,
      receiveEmail: args.receiveEmail,
      receiveWhatsapp: args.receiveWhatsapp,
    });
    // La preferencia de correo y la baja de un clic quedan iguales.
    const m = await loadMembership(account.id);
    const email = (m?.codeEmail ?? "").trim().toLowerCase();
    if (email) await setRoutineEmailOptedOut(email, !args.receiveEmail);
    return { ok: true, whatsappReady: whatsappConfigured(), ...prefs };
  },

  // Barrido de avisos push a mano (solo interno): para probarlo desde
  // un monitor externo con la clave interna.
  runPushSweepNow: async (_raw, meta) => {
    if (!meta.internal) throw new Error("Acción interna del servidor.");
    return runPushSweep();
  },

  /* ------------- Pesos por serie (mejora 1, tipo Fition) ------------- */

  // Series de hoy por ejercicio + la vez pasada de cada ejercicio
  // pedido (última fecha anterior con series hechas) + volumen
  // total de hoy (kg × reps de las series marcadas hechas).
  getSetLogs: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        date: dateField,
        exerciseIds: z.array(z.string().trim().min(1).max(80)).max(40).default([]),
      }),
      raw,
    );
    const account = await requirePaidAccount(args.token);
    const today = await db
      .select()
      .from(schema.setLogs)
      .where(
        and(
          eq(schema.setLogs.accountId, account.id),
          eq(schema.setLogs.date, args.date),
        ),
      )
      .orderBy(asc(schema.setLogs.setIndex));
    const lastTime: Record<
      string,
      { date: string; sets: { setIndex: number; weightKg: number; reps: number }[] }
    > = {};
    for (const exerciseId of args.exerciseIds) {
      const prev = await db
        .select()
        .from(schema.setLogs)
        .where(
          and(
            eq(schema.setLogs.accountId, account.id),
            eq(schema.setLogs.exerciseId, exerciseId),
            lt(schema.setLogs.date, args.date),
            eq(schema.setLogs.done, 1),
          ),
        )
        .orderBy(desc(schema.setLogs.date), asc(schema.setLogs.setIndex))
        .limit(30);
      const prevDate = prev[0]?.date;
      if (prevDate) {
        lastTime[exerciseId] = {
          date: prevDate,
          sets: prev
            .filter((r) => r.date === prevDate)
            .map((r) => ({
              setIndex: r.setIndex,
              weightKg: r.weightKg,
              reps: r.reps,
            })),
        };
      }
    }
    const volumeKg = today
      .filter((r) => r.done === 1)
      .reduce((sum, r) => sum + r.weightKg * r.reps, 0);
    return {
      sets: today.map((r) => ({
        id: r.id,
        exerciseId: r.exerciseId,
        exerciseName: r.exerciseName,
        setIndex: r.setIndex,
        weightKg: r.weightKg,
        reps: r.reps,
        done: r.done === 1,
      })),
      lastTime,
      volumeKg: Math.round(volumeKg),
    };
  },

  // Guarda (o actualiza) una serie: peso, reps y si ya se hizo.
  // Marcar hecha es un toque en el cliente; esto solo guarda.
  saveSetLog: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        date: dateField,
        exerciseId: z.string().trim().min(1).max(80),
        exerciseName: z.string().trim().max(120).default(""),
        setIndex: z.number().int().min(1).max(20),
        weightKg: z.number().min(0).max(1000),
        reps: z.number().int().min(0).max(500),
        done: z.boolean(),
      }),
      raw,
    );
    const account = await requirePaidAccount(args.token);
    const rows = await db
      .insert(schema.setLogs)
      .values({
        accountId: account.id,
        date: args.date,
        exerciseId: args.exerciseId,
        exerciseName: args.exerciseName,
        setIndex: args.setIndex,
        weightKg: Math.round(args.weightKg * 10) / 10,
        reps: args.reps,
        done: args.done ? 1 : 0,
      })
      .onConflictDoUpdate({
        target: [
          schema.setLogs.accountId,
          schema.setLogs.date,
          schema.setLogs.exerciseId,
          schema.setLogs.setIndex,
        ],
        set: {
          exerciseName: args.exerciseName,
          weightKg: Math.round(args.weightKg * 10) / 10,
          reps: args.reps,
          done: args.done ? 1 : 0,
          updatedAt: new Date(),
        },
      })
      .returning();
    const today = await db
      .select()
      .from(schema.setLogs)
      .where(
        and(
          eq(schema.setLogs.accountId, account.id),
          eq(schema.setLogs.date, args.date),
        ),
      );
    const volumeKg = today
      .filter((r) => r.done === 1)
      .reduce((sum, r) => sum + r.weightKg * r.reps, 0);
    const row = rows[0];
    return {
      set: row
        ? {
            id: row.id,
            exerciseId: row.exerciseId,
            setIndex: row.setIndex,
            weightKg: row.weightKg,
            reps: row.reps,
            done: row.done === 1,
          }
        : null,
      volumeKg: Math.round(volumeKg),
    };
  },

  deleteSetLog: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        date: dateField,
        exerciseId: z.string().trim().min(1).max(80),
        setIndex: z.number().int().min(1).max(20),
      }),
      raw,
    );
    const account = await requirePaidAccount(args.token);
    await db
      .delete(schema.setLogs)
      .where(
        and(
          eq(schema.setLogs.accountId, account.id),
          eq(schema.setLogs.date, args.date),
          eq(schema.setLogs.exerciseId, args.exerciseId),
          eq(schema.setLogs.setIndex, args.setIndex),
        ),
      );
    return ok;
  },

  /* ------------- Medidas del cuerpo (mejora 2) ------------- */

  getBodyMeasures: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requirePaidAccount(args.token);
    const rows = await db
      .select()
      .from(schema.bodyMeasures)
      .where(eq(schema.bodyMeasures.accountId, account.id))
      .orderBy(asc(schema.bodyMeasures.date));
    const goals = await db
      .select()
      .from(schema.measureGoals)
      .where(eq(schema.measureGoals.accountId, account.id));
    return {
      measures: rows.map((r) => ({
        date: r.date,
        measure: r.measure,
        value: r.value,
      })),
      goals: Object.fromEntries(goals.map((g) => [g.measure, g.target])),
    };
  },

  // Guarda las medidas de un día (las que vengan) y, si vienen,
  // las metas. Valor 0 o meta 0 = borrar esa medida/meta.
  saveBodyMeasures: async (raw) => {
    const valueField = z.number().min(0).max(400);
    const args = parse(
      z.object({
        token: tokenField,
        date: dateField,
        values: z
          .object({
            brazo: valueField.optional(),
            pecho: valueField.optional(),
            cintura: valueField.optional(),
            cadera: valueField.optional(),
            muslo: valueField.optional(),
            pantorrilla: valueField.optional(),
            cuello: valueField.optional(),
            peso: valueField.optional(),
          })
          .default({}),
        goals: z
          .object({
            brazo: valueField.optional(),
            pecho: valueField.optional(),
            cintura: valueField.optional(),
            cadera: valueField.optional(),
            muslo: valueField.optional(),
            pantorrilla: valueField.optional(),
            cuello: valueField.optional(),
            peso: valueField.optional(),
          })
          .default({}),
      }),
      raw,
    );
    const account = await requirePaidAccount(args.token);
    for (const measure of MEASURE_KEYS) {
      const v = args.values[measure];
      if (v != null) {
        if (v > 0) {
          await db
            .insert(schema.bodyMeasures)
            .values({
              accountId: account.id,
              date: args.date,
              measure,
              value: Math.round(v * 10) / 10,
            })
            .onConflictDoUpdate({
              target: [
                schema.bodyMeasures.accountId,
                schema.bodyMeasures.date,
                schema.bodyMeasures.measure,
              ],
              set: { value: Math.round(v * 10) / 10, updatedAt: new Date() },
            });
        } else {
          await db
            .delete(schema.bodyMeasures)
            .where(
              and(
                eq(schema.bodyMeasures.accountId, account.id),
                eq(schema.bodyMeasures.date, args.date),
                eq(schema.bodyMeasures.measure, measure),
              ),
            );
        }
      }
      const g = args.goals[measure];
      if (g != null) {
        if (g > 0) {
          await db
            .insert(schema.measureGoals)
            .values({
              accountId: account.id,
              measure,
              target: Math.round(g * 10) / 10,
            })
            .onConflictDoUpdate({
              target: [schema.measureGoals.accountId, schema.measureGoals.measure],
              set: { target: Math.round(g * 10) / 10, updatedAt: new Date() },
            });
        } else {
          await db
            .delete(schema.measureGoals)
            .where(
              and(
                eq(schema.measureGoals.accountId, account.id),
                eq(schema.measureGoals.measure, measure),
              ),
            );
        }
      }
    }
    const rows = await db
      .select()
      .from(schema.bodyMeasures)
      .where(eq(schema.bodyMeasures.accountId, account.id))
      .orderBy(asc(schema.bodyMeasures.date));
    const goals = await db
      .select()
      .from(schema.measureGoals)
      .where(eq(schema.measureGoals.accountId, account.id));
    return {
      measures: rows.map((r) => ({
        date: r.date,
        measure: r.measure,
        value: r.value,
      })),
      goals: Object.fromEntries(goals.map((g) => [g.measure, g.target])),
    };
  },

  /* ------------- Macros del día (mejora 3) ------------- */

  // Lo consumido hoy (del registro de comida existente) contra la
  // meta de la última evaluación: calorías y proteína salen de la
  // evaluación; carbos y grasas se reparten de las calorías que
  // quedan tras la proteína (grasa 25% de las kcal, el resto
  // carbos), igual que la dieta ya calculada.
  getDayMacros: async (raw) => {
    const args = parse(
      z.object({ token: tokenField, date: dateField }),
      raw,
    );
    const account = await requirePaidAccount(args.token);
    const rows = await db
      .select()
      .from(schema.foodLogs)
      .where(
        and(
          eq(schema.foodLogs.accountId, account.id),
          eq(schema.foodLogs.date, args.date),
        ),
      )
      .orderBy(asc(schema.foodLogs.id));
    const evals = await db
      .select()
      .from(schema.evaluations)
      .where(eq(schema.evaluations.accountId, account.id))
      .orderBy(desc(schema.evaluations.id))
      .limit(1);
    const targetCalories = evals[0]?.targetCalories ?? null;
    const targetProteinG = evals[0]?.proteinG ?? null;
    const targetFatG =
      targetCalories != null ? Math.round((targetCalories * 0.25) / 9) : null;
    const targetCarbsG =
      targetCalories != null && targetProteinG != null && targetFatG != null
        ? Math.max(
            0,
            Math.round((targetCalories - targetProteinG * 4 - targetFatG * 9) / 4),
          )
        : null;
    const sum = (pick: (r: (typeof rows)[number]) => number | null) =>
      rows.reduce((s, r) => s + (pick(r) ?? 0), 0);
    return {
      entries: rows.map((r) => ({
        id: r.id,
        date: r.date,
        detail: r.detail,
        calories: r.calories,
        proteinG: r.proteinG,
        carbsG: r.carbsG,
        fatG: r.fatG,
        source: r.source,
        meal: r.meal ?? "",
      })),
      consumed: {
        calories: sum((r) => r.calories),
        proteinG: sum((r) => r.proteinG),
        carbsG: sum((r) => r.carbsG),
        fatG: sum((r) => r.fatG),
      },
      target: {
        calories: targetCalories,
        proteinG: targetProteinG,
        carbsG: targetCarbsG,
        fatG: targetFatG,
      },
    };
  },

  /* ------------- Registro rápido de comidas (mejora 4) ------------- */

  // Agregar un alimento en segundos: de la tabla fija (nombre +
  // gramos, kcal exactas recalculadas en el servidor) o texto
  // libre con gramos (si está en la tabla sale exacto; si no, se
  // guarda con las kcal que mande el cliente o 0). Queda en
  // food_logs con su comida (desayuno/comida/cena/colacion), así
  // suma a los macros del día y al registro existente. La foto
  // de comida sigue igual, por analyzeFood.
  quickAddFood: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        date: dateField,
        meal: z.enum(MEAL_KEYS),
        name: z.string().trim().min(1).max(120),
        grams: z.number().min(1).max(2000),
        manualCalories: z.number().int().min(0).max(6000).optional(),
      }),
      raw,
    );
    const account = await requirePaidAccount(args.token);
    const computed = applyFixedTable([
      {
        name: args.name,
        grams: args.grams,
        measure: `${Math.round(args.grams)} g`,
        kcal: args.manualCalories ?? 0,
        proteinG: null,
        carbsG: null,
        fatG: null,
        gramsByUser: true,
      },
    ]);
    const item = computed.items[0];
    const calories = Math.max(0, Math.min(6000, Math.round(computed.calories)));
    const macro = (n: number | null | undefined) =>
      n == null ? 0 : Math.max(0, Math.min(2000, Math.round(n)));
    const inserted = await db
      .insert(schema.foodLogs)
      .values({
        accountId: account.id,
        date: args.date,
        detail: `${args.name} (${Math.round(args.grams)} g)`,
        calories,
        proteinG: macro(item?.proteinG),
        carbsG: macro(item?.carbsG),
        fatG: macro(item?.fatG),
        source: "rapido",
        meal: args.meal,
      })
      .returning();
    const row = inserted[0];
    if (!row) throw new Error("No se pudo guardar. Inténtalo de nuevo.");
    return {
      entry: {
        id: row.id,
        date: row.date,
        detail: row.detail,
        calories: row.calories,
        proteinG: row.proteinG,
        carbsG: row.carbsG,
        fatG: row.fatG,
        source: row.source,
        meal: row.meal ?? "",
      },
      exact: item != null && !item.estimated,
    };
  },

  /* ------------- Escáner de código de barras (0023) ------------- */

  // Busca un código: primero en la tabla propia (caché y productos
  // registrados a mano), luego en Open Food Facts y lo guarda.
  lookupBarcode: async (raw) => {
    const args = parse(
      z.object({ token: tokenField, code: barcodeField }),
      raw,
    );
    const account = await requirePaidAccount(args.token);
    const existing = await db
      .select()
      .from(schema.barcodeProducts)
      .where(eq(schema.barcodeProducts.code, args.code))
      .limit(1);
    if (existing[0]) return { found: true, product: barcodeOut(existing[0]) };
    let fetched: Awaited<ReturnType<typeof fetchOpenFoodFacts>> = null;
    try {
      fetched = await fetchOpenFoodFacts(args.code);
    } catch (err) {
      console.error("[barcode] Open Food Facts falló:", err);
      throw new Error(
        "No se pudo buscar el producto ahorita. Revisa tu internet o regístralo a mano aquí abajo.",
      );
    }
    if (!fetched) return { found: false, product: null };
    const inserted = await db
      .insert(schema.barcodeProducts)
      .values({
        code: args.code,
        ...fetched,
        source: "openfoodfacts",
        createdByAccountId: account.id,
      })
      .onConflictDoNothing()
      .returning();
    if (inserted[0]) return { found: true, product: barcodeOut(inserted[0]) };
    const again = await db
      .select()
      .from(schema.barcodeProducts)
      .where(eq(schema.barcodeProducts.code, args.code))
      .limit(1);
    return again[0]
      ? { found: true, product: barcodeOut(again[0]) }
      : { found: false, product: null };
  },

  // Registra a mano un producto que no está en la base: queda
  // guardado para que la próxima vez que se escanee sí aparezca.
  saveManualBarcode: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        code: barcodeField,
        name: z.string().trim().min(1).max(120),
        brand: z.string().trim().max(80).default(""),
        kcal100: z.number().min(0).max(1000),
        protein100: z.number().min(0).max(100).optional(),
        carbs100: z.number().min(0).max(100).optional(),
        fat100: z.number().min(0).max(100).optional(),
        servingGrams: z.number().min(1).max(2000).optional(),
      }),
      raw,
    );
    const account = await requirePaidAccount(args.token);
    const values = {
      code: args.code,
      name: args.name,
      brand: args.brand,
      kcal100: args.kcal100,
      protein100: args.protein100 ?? null,
      carbs100: args.carbs100 ?? null,
      fat100: args.fat100 ?? null,
      servingGrams: args.servingGrams ?? null,
      source: "manual",
      createdByAccountId: account.id,
      updatedAt: new Date(),
    };
    const rows = await db
      .insert(schema.barcodeProducts)
      .values(values)
      .onConflictDoUpdate({
        target: schema.barcodeProducts.code,
        set: values,
      })
      .returning();
    return { product: barcodeOut(rows[0]) };
  },

  // Suma el producto escaneado al registro del día. Las kcal y
  // macros se recalculan en el servidor desde la etiqueta
  // (por 100 g × gramos), exactas.
  addBarcodeFood: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        date: dateField,
        meal: z.enum(MEAL_KEYS),
        code: barcodeField,
        grams: z.number().min(1).max(3000),
      }),
      raw,
    );
    const account = await requirePaidAccount(args.token);
    const rows = await db
      .select()
      .from(schema.barcodeProducts)
      .where(eq(schema.barcodeProducts.code, args.code))
      .limit(1);
    const product = rows[0];
    if (!product) {
      throw new Error(
        "Ese producto ya no está guardado. Escanéalo de nuevo, por favor.",
      );
    }
    const scale = (per100: number | null) =>
      per100 == null
        ? 0
        : Math.max(0, Math.min(2000, Math.round((per100 * args.grams) / 100)));
    const calories = Math.max(
      0,
      Math.min(6000, Math.round((product.kcal100 * args.grams) / 100)),
    );
    const label = product.brand
      ? `${product.name} (${product.brand})`
      : product.name;
    const inserted = await db
      .insert(schema.foodLogs)
      .values({
        accountId: account.id,
        date: args.date,
        detail: `${label} (${Math.round(args.grams)} g)`,
        calories,
        proteinG: scale(product.protein100),
        carbsG: scale(product.carbs100),
        fatG: scale(product.fat100),
        source: "codigo_barras",
        meal: args.meal,
      })
      .returning();
    const row = inserted[0];
    if (!row) throw new Error("No se pudo guardar. Inténtalo de nuevo.");
    return {
      entry: {
        id: row.id,
        date: row.date,
        detail: row.detail,
        calories: row.calories,
        proteinG: row.proteinG,
        carbsG: row.carbsG,
        fatG: row.fatG,
        source: row.source,
        meal: row.meal ?? "",
      },
    };
  },

  /* ------------- Registro por voz en español (0023) ------------- */

  // El texto dictado («comí dos huevos con frijoles») pasa por el
  // mismo cálculo de detalle escrito que la foto (tabla fija con
  // gramos exactos / IA) y se suma al registro en la comida
  // elegida.
  voiceAddFood: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        date: dateField,
        meal: z.enum(MEAL_KEYS),
        text: z.string().trim().min(3).max(600),
      }),
      raw,
    );
    const account = await requirePaidAccount(args.token);
    // Primero sin IA: gramos dictados («200 gramos de arroz») salen
    // exactos de la tabla; si no, alimentos de la tabla con su
    // porción típica («dos huevos» = 2 × 50 g). Solo si no se
    // reconoce nada se llama a la IA, igual que el detalle escrito.
    let est: {
      calories: number;
      proteinG: number | null;
      carbsG: number | null;
      fatG: number | null;
      items: unknown[];
    } | null = estimateFromWrittenDetail(args.text);
    if (!est) {
      const text = ` ${normalizeFoodName(args.text)} `;
      const numberWords: Record<string, number> = {
        un: 1, una: 1, uno: 1, dos: 2, tres: 3, cuatro: 4,
        cinco: 5, seis: 6, medio: 0.5, media: 0.5,
      };
      const typicalGrams: Record<string, number> = {
        huevo: 50, tortilla: 30, pan: 30, manzana: 180,
        platano: 120, naranja: 150, aguacate: 150, papa: 150,
      };
      const rawItems: { name: string; grams: number; measure: string }[] = [];
      const used = new Set<string>();
      for (const entry of Object.values(FOOD_TABLE)) {
        for (const keyword of entry.keywords) {
          const kw = normalizeFoodName(keyword);
          const idx = text.indexOf(` ${kw} `);
          const idxPlural = text.indexOf(` ${kw}s `);
          const at = idx >= 0 ? idx : idxPlural;
          if (at < 0 || used.has(entry.label)) continue;
          const before = text.slice(Math.max(0, at - 14), at).trim().split(" ");
          const qtyWord = before[before.length - 1] ?? "";
          const qty = numberWords[qtyWord] ?? (Number(qtyWord) || 1);
          const grams = Math.round(qty * (typicalGrams[kw] ?? 100));
          rawItems.push({
            name: entry.label,
            grams,
            measure: `${grams} g (porción típica)`,
          });
          used.add(entry.label);
          break;
        }
      }
      if (rawItems.length > 0) {
        const computed = applyFixedTable(rawItems);
        est = { ...computed, items: computed.items };
      }
    }
    if (!est) {
      try {
        est = await analyzeFoodImage({ detail: args.text });
      } catch (err) {
        console.error(
          "[food-estimate] voiceAddFood falló:",
          err instanceof Error ? err.message : String(err),
        );
        if (err instanceof InferenceNotConfiguredError) {
          throw new Error(
            "No reconocí esos alimentos. Dicta los gramos, por ejemplo «200 gramos de arroz con 150 gramos de pollo», o anótalo en el registro rápido.",
          );
        }
        throw new Error(
          "No se pudo calcular lo que dictaste. Inténtalo de nuevo o anótalo en el registro rápido.",
        );
      }
    }
    const calories = Math.max(0, Math.min(6000, Math.round(est.calories)));
    const macro = (n: number | null) =>
      n == null ? 0 : Math.max(0, Math.min(2000, Math.round(n)));
    const inserted = await db
      .insert(schema.foodLogs)
      .values({
        accountId: account.id,
        date: args.date,
        detail: args.text,
        calories,
        proteinG: macro(est.proteinG),
        carbsG: macro(est.carbsG),
        fatG: macro(est.fatG),
        source: "voz",
        meal: args.meal,
      })
      .returning();
    const row = inserted[0];
    if (!row) throw new Error("No se pudo guardar. Inténtalo de nuevo.");
    return {
      entry: {
        id: row.id,
        date: row.date,
        detail: row.detail,
        calories: row.calories,
        proteinG: row.proteinG,
        carbsG: row.carbsG,
        fatG: row.fatG,
        source: row.source,
        meal: row.meal ?? "",
      },
      items: est.items,
    };
  },

  /* ------------- Ayuno intermitente (0023) ------------- */

  getFasting: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requirePaidAccount(args.token);
    const rows = await db
      .select()
      .from(schema.fastingSessions)
      .where(eq(schema.fastingSessions.accountId, account.id))
      .orderBy(desc(schema.fastingSessions.startedAt))
      .limit(30);
    const out = (r: (typeof rows)[number]) => ({
      id: r.id,
      plan: r.plan,
      targetHours: r.targetHours,
      startedAt: r.startedAt.toISOString(),
      endsAt: r.endsAt.toISOString(),
      endedAt: r.endedAt ? r.endedAt.toISOString() : null,
      completed: r.completed === 1,
    });
    const current = rows.find((r) => r.endedAt == null) ?? null;
    return {
      current: current ? out(current) : null,
      history: rows.filter((r) => r.endedAt != null).map(out),
    };
  },

  startFasting: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        plan: z.string().trim().min(1).max(20),
        targetHours: z.number().min(1).max(72),
      }),
      raw,
    );
    const account = await requirePaidAccount(args.token);
    const open = await db
      .select({ id: schema.fastingSessions.id })
      .from(schema.fastingSessions)
      .where(
        and(
          eq(schema.fastingSessions.accountId, account.id),
          isNull(schema.fastingSessions.endedAt),
        ),
      )
      .limit(1);
    if (open[0]) {
      throw new Error("Ya tienes un ayuno en curso. Termínalo primero.");
    }
    const now = new Date();
    const endsAt = new Date(now.getTime() + args.targetHours * 3600_000);
    const inserted = await db
      .insert(schema.fastingSessions)
      .values({
        accountId: account.id,
        plan: args.plan,
        targetHours: args.targetHours,
        startedAt: now,
        endsAt,
      })
      .returning();
    const r = inserted[0];
    return {
      current: {
        id: r.id,
        plan: r.plan,
        targetHours: r.targetHours,
        startedAt: r.startedAt.toISOString(),
        endsAt: r.endsAt.toISOString(),
        endedAt: null,
        completed: false,
      },
    };
  },

  endFasting: async (raw) => {
    const args = parse(z.object({ token: tokenField }), raw);
    const account = await requirePaidAccount(args.token);
    const open = await db
      .select()
      .from(schema.fastingSessions)
      .where(
        and(
          eq(schema.fastingSessions.accountId, account.id),
          isNull(schema.fastingSessions.endedAt),
        ),
      )
      .orderBy(desc(schema.fastingSessions.startedAt))
      .limit(1);
    const session = open[0];
    if (!session) throw new Error("No tienes un ayuno en curso.");
    const now = new Date();
    const completed = now.getTime() >= session.endsAt.getTime() ? 1 : 0;
    const hours =
      Math.round(((now.getTime() - session.startedAt.getTime()) / 3600_000) * 10) /
      10;
    await db
      .update(schema.fastingSessions)
      .set({
        endedAt: now,
        completed,
        // Si lo terminó a mano ya vio el resultado: no va push.
        notifiedAt: now,
      })
      .where(eq(schema.fastingSessions.id, session.id));
    return { completed: completed === 1, hours, plan: session.plan };
  },

  /* ------------- Retos, comunidad y racha (0023) ------------- */

  // Retos del mes en curso con progreso automático, tabla de
  // posiciones de quienes aceptaron participar (solo usuario y
  // avance) y la racha de días de la cuenta.
  getChallenges: async (raw) => {
    const args = parse(
      z.object({ token: tokenField, today: dateField }),
      raw,
    );
    const account = await requirePaidAccount(args.token);
    const monthKey = args.today.slice(0, 7);
    const inMonth = (days: Set<string>) =>
      [...days].filter((d) => d.startsWith(monthKey)).length;
    const mine = await activityDays(account.id);
    const myTrain = inMonth(mine.trainDays);
    const myFood = inMonth(mine.foodDays);
    const allDays = new Set([...mine.foodDays, ...mine.trainDays]);
    const streak = computeStreak(allDays, args.today);

    const participantRows = await db
      .select()
      .from(schema.challengeParticipants)
      .where(eq(schema.challengeParticipants.optedIn, 1));
    const myRow = await db
      .select()
      .from(schema.challengeParticipants)
      .where(eq(schema.challengeParticipants.accountId, account.id))
      .limit(1);
    const optedIn = myRow[0]?.optedIn === 1;

    const likes = await db
      .select()
      .from(schema.challengeLikes)
      .where(eq(schema.challengeLikes.monthKey, monthKey));
    const likesFor = (id: number) =>
      likes.filter((l) => l.toAccountId === id).length;
    const likedByMe = new Set(
      likes.filter((l) => l.fromAccountId === account.id).map((l) => l.toAccountId),
    );

    const board: {
      username: string;
      trainDays: number;
      foodDays: number;
      score: number;
      likes: number;
      likedByMe: boolean;
      isMe: boolean;
    }[] = [];
    for (const p of participantRows) {
      const acc = await db
        .select({ username: schema.accounts.username })
        .from(schema.accounts)
        .where(eq(schema.accounts.id, p.accountId))
        .limit(1);
      if (!acc[0]) continue;
      const days =
        p.accountId === account.id
          ? mine
          : await activityDays(p.accountId);
      const trainDays = inMonth(days.trainDays);
      const foodDays = inMonth(days.foodDays);
      board.push({
        username: acc[0].username,
        trainDays,
        foodDays,
        // Avance combinado: cada reto vale la mitad.
        score:
          Math.round(
            (Math.min(1, trainDays / 12) * 50 +
              Math.min(1, foodDays / 20) * 50) *
              10,
          ) / 10,
        likes: likesFor(p.accountId),
        likedByMe: likedByMe.has(p.accountId),
        isMe: p.accountId === account.id,
      });
    }
    board.sort((a, b) => b.score - a.score || b.likes - a.likes);

    return {
      monthKey,
      optedIn,
      my: { trainDays: myTrain, foodDays: myFood },
      goals: { trainDays: 12, foodDays: 20 },
      board,
      streak: {
        current: streak.current,
        best: streak.best,
        activeToday: streak.activeToday,
        medals: [7, 14, 30, 60, 90].map((days) => ({
          days,
          earned: streak.best >= days,
        })),
      },
    };
  },

  setChallengeOptIn: async (raw) => {
    const args = parse(
      z.object({ token: tokenField, optedIn: z.boolean() }),
      raw,
    );
    const account = await requirePaidAccount(args.token);
    await db
      .insert(schema.challengeParticipants)
      .values({
        accountId: account.id,
        optedIn: args.optedIn ? 1 : 0,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: schema.challengeParticipants.accountId,
        set: { optedIn: args.optedIn ? 1 : 0, updatedAt: new Date() },
      });
    return { optedIn: args.optedIn };
  },

  likeChallengeUser: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        username: z.string().trim().min(1).max(60),
        today: dateField,
      }),
      raw,
    );
    const account = await requirePaidAccount(args.token);
    const target = await db
      .select({ id: schema.accounts.id })
      .from(schema.accounts)
      .where(eq(schema.accounts.username, args.username))
      .limit(1);
    if (!target[0]) throw new Error("Ese usuario ya no participa.");
    if (target[0].id === account.id) {
      throw new Error("El ánimo es para los demás participantes.");
    }
    const monthKey = args.today.slice(0, 7);
    const existing = await db
      .select({ id: schema.challengeLikes.id })
      .from(schema.challengeLikes)
      .where(
        and(
          eq(schema.challengeLikes.fromAccountId, account.id),
          eq(schema.challengeLikes.toAccountId, target[0].id),
          eq(schema.challengeLikes.monthKey, monthKey),
        ),
      )
      .limit(1);
    if (existing[0]) {
      await db
        .delete(schema.challengeLikes)
        .where(eq(schema.challengeLikes.id, existing[0].id));
      return { liked: false };
    }
    await db
      .insert(schema.challengeLikes)
      .values({
        fromAccountId: account.id,
        toAccountId: target[0].id,
        monthKey,
      })
      .onConflictDoNothing();
    return { liked: true };
  },

  /* ------- Pasos, calorías en vivo y reloj (0024) ------- */

  // Pasos de hoy + meta + historial de 7 días + estado del reloj.
  getSteps: async (raw) => {
    const args = parse(z.object({ token: tokenField, date: dateField }), raw);
    const account = await requirePaidAccount(args.token);
    const settings = await stepSettingsFor(account.id);
    const weightKg = await weightKgFor(account.id);
    const rows = await db
      .select()
      .from(schema.stepDays)
      .where(eq(schema.stepDays.accountId, account.id))
      .orderBy(desc(schema.stepDays.date))
      .limit(14);
    const today = rows.find((r) => r.date === args.date);
    const steps = today?.steps ?? 0;
    const goal = today?.goal ?? settings.goal;
    return {
      date: args.date,
      steps,
      goal,
      remindersOn: settings.remindersOn,
      source: today?.source ?? "telefono",
      caloriesBurned: stepsCalories(steps, weightKg),
      distanceKm: stepsDistanceKm(steps),
      history: rows
        .slice(0, 7)
        .map((r) => ({ date: r.date, steps: r.steps, goal: r.goal }))
        .reverse(),
      connections: await connectionsOut(account.id),
    };
  },

  // Guarda los pasos del día. Se queda con el número mayor entre
  // el teléfono y lo ya guardado (reloj), para no perder pasos al
  // cerrar y abrir. Al cruzar la meta manda el aviso una sola vez.
  saveSteps: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        date: dateField,
        steps: z.number().int().min(0).max(200000),
        source: z.enum(["telefono", "android", "googlehealth", "garmin", "polar", "apple", "healthconnect", "import"]).optional(),
      }),
      raw,
    );
    const account = await requirePaidAccount(args.token);
    const settings = await stepSettingsFor(account.id);
    const existing = await db
      .select()
      .from(schema.stepDays)
      .where(
        and(
          eq(schema.stepDays.accountId, account.id),
          eq(schema.stepDays.date, args.date),
        ),
      )
      .limit(1);
    const prev = existing[0];
    const steps = Math.max(prev?.steps ?? 0, args.steps);
    const goal = prev?.goal ?? settings.goal;
    const justReached =
      steps >= goal && (prev?.steps ?? 0) < goal && !prev?.goalNotifiedAt;
    await db
      .insert(schema.stepDays)
      .values({
        accountId: account.id,
        date: args.date,
        steps,
        goal,
        source: args.source ?? prev?.source ?? "telefono",
        goalNotifiedAt: justReached ? new Date() : (prev?.goalNotifiedAt ?? null),
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: [schema.stepDays.accountId, schema.stepDays.date],
        set: {
          steps,
          goal,
          source: args.source ?? prev?.source ?? "telefono",
          goalNotifiedAt: justReached
            ? new Date()
            : (prev?.goalNotifiedAt ?? null),
          updatedAt: new Date(),
        },
      });
    if (justReached && settings.remindersOn) {
      await pushToAccount(
        account.id,
        "¡Meta de pasos cumplida! 🎉",
        `Llegaste a ${steps.toLocaleString("es-MX")} pasos hoy. ¡Sigue así!`,
      );
    }
    const weightKg = await weightKgFor(account.id);
    return {
      steps,
      goal,
      goalReached: steps >= goal,
      justReached,
      caloriesBurned: stepsCalories(steps, weightKg),
      distanceKm: stepsDistanceKm(steps),
    };
  },

  setStepGoal: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        goal: z.number().int().min(1000).max(50000),
        date: dateField,
      }),
      raw,
    );
    const account = await requirePaidAccount(args.token);
    await db
      .insert(schema.stepSettings)
      .values({ accountId: account.id, goal: args.goal, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: schema.stepSettings.accountId,
        set: { goal: args.goal, updatedAt: new Date() },
      });
    await db
      .update(schema.stepDays)
      .set({ goal: args.goal, updatedAt: new Date() })
      .where(
        and(
          eq(schema.stepDays.accountId, account.id),
          eq(schema.stepDays.date, args.date),
        ),
      );
    return { goal: args.goal };
  },

  setStepReminders: async (raw) => {
    const args = parse(
      z.object({ token: tokenField, on: z.boolean() }),
      raw,
    );
    const account = await requirePaidAccount(args.token);
    const settings = await stepSettingsFor(account.id);
    await db
      .insert(schema.stepSettings)
      .values({
        accountId: account.id,
        goal: settings.goal,
        remindersOn: args.on ? 1 : 0,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: schema.stepSettings.accountId,
        set: { remindersOn: args.on ? 1 : 0, updatedAt: new Date() },
      });
    return { remindersOn: args.on };
  },

  // Calorías en vivo del día: consumidas, meta, restantes,
  // quemadas (pasos + actividades del reloj) y neto.
  getDayCalories: async (raw) => {
    const args = parse(z.object({ token: tokenField, date: dateField }), raw);
    const account = await requirePaidAccount(args.token);
    const food = await db
      .select({ calories: schema.foodLogs.calories })
      .from(schema.foodLogs)
      .where(
        and(
          eq(schema.foodLogs.accountId, account.id),
          eq(schema.foodLogs.date, args.date),
        ),
      );
    const consumed = food.reduce((s, r) => s + (r.calories ?? 0), 0);
    const evals = await db
      .select({ targetCalories: schema.evaluations.targetCalories })
      .from(schema.evaluations)
      .where(eq(schema.evaluations.accountId, account.id))
      .orderBy(desc(schema.evaluations.id))
      .limit(1);
    const target = evals[0]?.targetCalories ?? null;
    const stepRows = await db
      .select()
      .from(schema.stepDays)
      .where(
        and(
          eq(schema.stepDays.accountId, account.id),
          eq(schema.stepDays.date, args.date),
        ),
      )
      .limit(1);
    const steps = stepRows[0]?.steps ?? 0;
    const weightKg = await weightKgFor(account.id);
    const burnedSteps = stepsCalories(steps, weightKg);
    const acts = await db
      .select()
      .from(schema.syncedActivities)
      .where(
        and(
          eq(schema.syncedActivities.accountId, account.id),
          eq(schema.syncedActivities.date, args.date),
        ),
      );
    const burnedActivities = acts.reduce((s, a) => s + a.calories, 0);
    const burned = burnedSteps + burnedActivities;
    return {
      consumed,
      target,
      remaining: target != null ? target - consumed + burned : null,
      burned,
      burnedSteps,
      burnedActivities,
      steps,
      net: consumed - burned,
      activities: acts.map((a) => ({
        provider: a.provider,
        type: a.type,
        name: a.name,
        distanceKm: Math.round(a.distanceM) / 1000,
        calories: a.calories,
      })),
    };
  },

  disconnectProvider: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        provider: z.enum(["googlehealth", "garmin", "polar"]),
      }),
      raw,
    );
    const account = await requirePaidAccount(args.token);
    await db
      .delete(schema.connectedAccounts)
      .where(
        and(
          eq(schema.connectedAccounts.accountId, account.id),
          eq(schema.connectedAccounts.provider, args.provider),
        ),
      );
    return { connections: await connectionsOut(account.id) };
  },

  // Sincroniza ahora las actividades del reloj conectado.
  syncConnected: async (raw) => {
    const args = parse(
      z.object({
        token: tokenField,
        provider: z.enum(["googlehealth", "garmin", "polar"]),
        date: dateField,
      }),
      raw,
    );
    const account = await requirePaidAccount(args.token);
    const provider = args.provider as ConnectProvider;
    if (!isConnectProvider(provider)) throw new Error("Servicio no válido.");
    const weightKg = await weightKgFor(account.id);
    const result = await syncProvider(account.id, provider, args.date, weightKg);
    return { ...result, connections: await connectionsOut(account.id) };
  },
};

// Tipo que el cliente usa solo para tipos (actionFields/ApiResponse).
export type Actions = typeof actions;
