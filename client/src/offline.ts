// Almacén local de la app: el estado vive en el dispositivo (localStorage),
// así la app carga y funciona sin internet. El catálogo de ejercicios, las
// fotos y el generador de rutinas ya van dentro del paquete; aquí se guarda
// lo único que faltaba: el perfil, el historial de evaluaciones y el
// registro de entrenamientos.
//
// El acceso es por cuenta: cada persona entra con su propio nombre de
// usuario y el estado local se guarda bajo una clave por cuenta, para que
// en un mismo dispositivo cada quien vea solo su registro. La sesión
// (token) también se guarda aquí, para no pedir la contraseña cada vez.
//
// La matemática de la evaluación es la misma que calcula el servidor
// (IMC OMS, % de grasa Marina de EE. UU., Mifflin-St Jeor, TDEE), copiada
// aquí para poder calcularla en el dispositivo sin conexión. Cuando hay
// internet, la app manda una copia espejo a la cuenta con la acción
// `syncOfflineState`, pero el dispositivo siempre manda.

import { useEffect, useState } from "react";
import {
  awardBadge,
  waterGoalGlasses,
  type Badge,
  type BadgeKind,
} from "./badges";
import { isValidLevel, normalizeLevel } from "./levels";

export interface LocalProfile {
  id: number;
  name: string;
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
  level: "principiante" | "intermedio" | "avanzado";
  place: "gym" | "casa" | "ambos";
  homeEquipment: "ninguno" | "mancuernas" | "bandas" | "mancuernas_bandas" | "pesa_rusa" | null;
  daysPerWeek: number;
  // Datos que completan la dieta (opcionales: los perfiles guardados
  // antes de esta versión no los tienen y la dieta usa valores por defecto).
  allergies?: string | null;
  conditions?: string | null;
  medications?: string | null;
  dislikes?: string | null;
  budget?: "economico" | "normal" | "sin_limite";
  mealsPerDay?: number;
  // ¿Cada cuándo se ajusta su dieta? Semanal es lo de siempre (cada
  // vez que actualiza su evaluación); mensual la ajusta una sola vez
  // al mes con su progreso. Sin valor = semanal, para no cambiarle
  // nada a quien ya usa la app.
  dietCycle?: "semanal" | "mensual";
  updatedAt: string;
}

// Un ajuste mensual de dieta: con qué peso y calorías quedó la dieta
// ese mes, y con cuáles estaba antes, para mostrar qué cambió.
export interface DietAdjustment {
  id: number;
  date: string; // YYYY-MM-DD local
  weightKg: number;
  prevWeightKg: number;
  calories: number;
  prevCalories: number;
  proteinG: number;
  prevProteinG: number;
}

export interface LocalEvaluation {
  id: number;
  date: string;
  weightKg: number;
  bmi: number;
  bodyFatPct: number | null;
  bmr: number;
  tdee: number;
  targetCalories: number;
  proteinG: number;
}

export interface LocalWorkoutLog {
  id: number;
  date: string;
  dayLabel: string;
  focus: string;
}

// Vasos de agua tomados en un día (un vaso son 250 ml). Solo viven
// en el teléfono: lo que viaja al servidor es la insignia de agua,
// que se gana al llegar a la meta del día.
export interface LocalWaterLog {
  id: number;
  date: string;
  glasses: number;
}

export interface LocalState {
  profile: LocalProfile | null;
  evaluations: LocalEvaluation[];
  workoutLogs: LocalWorkoutLog[];
  // Historial de ajustes mensuales de dieta (solo modo mensual; los
  // últimos 12). Los perfiles viejos no lo tienen: se trata como [].
  dietAdjustments: DietAdjustment[];
  // Insignias ganadas por cada meta diaria cumplida (una por meta y
  // por día). Los estados viejos no las tienen: se tratan como [].
  badges: Badge[];
  // Vasos de agua por día (los últimos 90 días). Los estados viejos
  // no los tienen: se tratan como [].
  waterLogs: LocalWaterLog[];
  // ¿El perfil guardado venía sin nivel? (Evaluaciones hechas antes
  // de que el nivel existiera.) La app pide elegirlo la primera vez
  // que se entra; mientras tanto la rutina usa el nivel Moderado.
  // Se apaga sola al guardar la evaluación con un nivel elegido.
  levelMissing?: boolean;
  seq: number;
}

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

  // Método de la cinta de la Marina de EE. UU. (medidas en cm).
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
    if (bodyFatPct != null && (bodyFatPct < 2 || bodyFatPct > 60)) {
      bodyFatPct = null;
    }
  }

  const fatMassKg =
    bodyFatPct != null ? round1((p.weightKg * bodyFatPct) / 100) : null;
  const leanMassKg =
    fatMassKg != null ? round1(p.weightKg - fatMassKg) : null;

  // Mifflin-St Jeor.
  const bmr =
    10 * p.weightKg + 6.25 * p.heightCm - 5 * p.age + (p.sex === "masculino" ? 5 : -161);

  const factor = p.daysPerWeek <= 2 ? 1.375 : p.daysPerWeek <= 4 ? 1.55 : 1.725;
  const tdee = bmr * factor;

  // Plan de la nutrióloga (Fernanda) para quien quiere bajar de peso:
  // la referencia es un estimado de 1600 kcal en mujeres y 1900 kcal
  // en hombres, pero se ajusta a cada paciente: nunca por arriba de su
  // gasto menos el déficit (TDEE − 400), con piso de 1200 kcal. El TMB
  // y el TDEE reales se siguen mostrando.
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

/* --------------------------- Persistencia local --------------------------- */

// Clave histórica (antes de las cuentas): la primera cuenta que entra en
// este dispositivo se queda con ese estado, para no perder lo que ya
// estaba guardado aquí.
const LEGACY_STORAGE_KEY = "ejercicio-y-nutricion:estado:v1";
const SESSION_KEY = "ejercicio-y-nutricion:sesion:v1";

function stateKey(username: string): string {
  return `ejercicio-y-nutricion:estado:v2:${username}`;
}

const EMPTY_STATE: LocalState = {
  profile: null,
  evaluations: [],
  workoutLogs: [],
  dietAdjustments: [],
  badges: [],
  waterLogs: [],
  seq: 1,
};

function isBadgeKind(value: unknown): value is BadgeKind {
  return value === "entrenamiento" || value === "dieta" || value === "agua";
}

function parseBadges(raw: unknown): Badge[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: Badge[] = [];
  for (const b of raw) {
    if (
      !!b &&
      typeof b === "object" &&
      typeof (b as Badge).id === "number" &&
      isBadgeKind((b as Badge).kind) &&
      typeof (b as Badge).date === "string" &&
      /^\d{4}-\d{2}-\d{2}$/.test((b as Badge).date)
    ) {
      // Una insignia por meta y por día: si el guardado trae un
      // duplicado, se queda solo la primera.
      const key = `${(b as Badge).kind}|${(b as Badge).date}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(b as Badge);
    }
  }
  return out;
}

function parseWaterLogs(raw: unknown): LocalWaterLog[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (w): w is LocalWaterLog =>
      !!w &&
      typeof w === "object" &&
      typeof (w as LocalWaterLog).id === "number" &&
      typeof (w as LocalWaterLog).date === "string" &&
      /^\d{4}-\d{2}-\d{2}$/.test((w as LocalWaterLog).date) &&
      typeof (w as LocalWaterLog).glasses === "number" &&
      (w as LocalWaterLog).glasses >= 0,
  );
}

// Perfil guardado en este dispositivo: si viene sin nivel válido
// (evaluación hecha antes de que el nivel existiera, o datos viejos),
// el nivel queda en Moderado y se marca que falta elegirlo, para que
// la app lo pida la primera vez que se entra. No se borra nada: solo
// se completa el campo que faltaba.
export function normalizeStoredProfile(profile: LocalProfile | null): {
  profile: LocalProfile | null;
  levelMissing: boolean;
} {
  if (!profile) return { profile, levelMissing: false };
  if (isValidLevel(profile.level)) return { profile, levelMissing: false };
  return {
    profile: { ...profile, level: normalizeLevel(profile.level) },
    levelMissing: true,
  };
}

function parseState(raw: string): LocalState | null {
  try {
    const parsed = JSON.parse(raw) as Partial<LocalState>;
    const dietAdjustments = Array.isArray(parsed.dietAdjustments)
      ? parsed.dietAdjustments.filter(
          (a): a is DietAdjustment =>
            !!a &&
            typeof a.date === "string" &&
            typeof a.weightKg === "number" &&
            typeof a.calories === "number",
        )
      : [];
    const stored = normalizeStoredProfile(parsed.profile ?? null);
    return {
      profile: stored.profile,
      evaluations: Array.isArray(parsed.evaluations) ? parsed.evaluations : [],
      workoutLogs: Array.isArray(parsed.workoutLogs) ? parsed.workoutLogs : [],
      dietAdjustments,
      badges: parseBadges(parsed.badges),
      waterLogs: parseWaterLogs(parsed.waterLogs),
      seq: typeof parsed.seq === "number" && parsed.seq > 0 ? parsed.seq : 1,
      levelMissing: stored.levelMissing,
    };
  } catch {
    return null;
  }
}

export function loadLocalState(username: string): { state: LocalState; stored: boolean } {
  try {
    const raw = window.localStorage.getItem(stateKey(username));
    if (raw) {
      const state = parseState(raw);
      if (state) return { state, stored: true };
    }
    const legacy = window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacy) {
      const state = parseState(legacy);
      if (state) {
        // Migración única: lo guardado antes de las cuentas pasa a esta
        // cuenta en este dispositivo y se borra la clave histórica.
        persistLocalState(username, state);
        window.localStorage.removeItem(LEGACY_STORAGE_KEY);
        return { state, stored: true };
      }
    }
    return { state: EMPTY_STATE, stored: false };
  } catch {
    return { state: EMPTY_STATE, stored: false };
  }
}

export function persistLocalState(username: string, state: LocalState): void {
  try {
    window.localStorage.setItem(stateKey(username), JSON.stringify(state));
  } catch {
    // Almacenamiento no disponible: la app sigue con el estado en memoria.
  }
}

/* --------------------------------- Sesión --------------------------------- */

export interface LocalSession {
  token: string;
  username: string;
}

export function loadSession(): LocalSession | null {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LocalSession>;
    if (
      typeof parsed.token === "string" &&
      parsed.token !== "" &&
      typeof parsed.username === "string" &&
      parsed.username !== ""
    ) {
      return { token: parsed.token, username: parsed.username };
    }
    return null;
  } catch {
    return null;
  }
}

export function persistSession(session: LocalSession | null): void {
  try {
    if (session) {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } else {
      window.localStorage.removeItem(SESSION_KEY);
    }
  } catch {
    // Sin almacenamiento: la sesión vive solo en memoria.
  }
}

/* --------------------- Acceso por correo (invitado) --------------------- */

// Antes de tener usuario, la persona entra con el código o folio que se
// le envió a su correo: el dispositivo guarda su correo y el token de
// invitado, más una copia del estado de su acceso (prueba de 24 horas,
// pago, periodo pagado) para poder abrir también sin internet mientras
// su prueba o su pago sigan vigentes. Sus datos de entrenamiento de la
// prueba se guardan bajo la clave del correo; al crear su usuario se
// pasan a la clave de su nombre de usuario (migrateGuestState).

export interface GuestSession {
  email: string;
  guestToken: string;
}

export interface GuestState {
  email: string;
  priceMxn: number;
  // Oferta para nuevos usuarios, prendida o apagada (interruptor del creador).
  newUserOffer?: boolean;
  // Lo que le toca pagar ahora: $99 si va en sus primeros 2 meses con
  // la oferta prendida, $119 en lo demás.
  expectedPriceMxn?: number;
  // En qué mes de membresía va (null si es gratis de por vida o socio de gym).
  membershipMonth?: number | null;
  paymentCardNumber: string;
  paymentClabe: string;
  trialStartedAt: string | null;
  trialEndsAt: string | null;
  trialActive: boolean;
  paymentStatus: "" | "en_revision" | "no_encontrado" | "confirmado";
  paymentMethod: string;
  paymentReference: string;
  payerName: string;
  paymentDetail: string;
  paymentReportedAt: string | null;
  paymentAmount: number | null;
  ingresoCodeSentAt: string | null;
  ingresoVerified: boolean;
  activeUntil: string | null;
  paidActive: boolean;
  freeForever: boolean;
  canCreateAccount: boolean;
  hasAccount: boolean;
  paymentCodeSentAt: string | null;
  // Gimnasio del invitado (solo cuando entró con código de gym).
  gymId?: number | null;
  gymName?: string | null;
  gymActive?: boolean;
}

const GUEST_SESSION_KEY = "ejercicio-y-nutricion:invitado:v1";
const GUEST_CACHE_KEY = "ejercicio-y-nutricion:invitado-estado:v1";

export function guestStateKey(email: string): string {
  // La clave del estado local del invitado es su propio correo: así la
  // app muestra "Cuenta: su correo" durante la prueba.
  return email;
}

export function loadGuestSession(): GuestSession | null {
  try {
    const raw = window.localStorage.getItem(GUEST_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<GuestSession>;
    if (
      typeof parsed.email === "string" &&
      parsed.email !== "" &&
      typeof parsed.guestToken === "string" &&
      parsed.guestToken !== ""
    ) {
      return { email: parsed.email, guestToken: parsed.guestToken };
    }
    return null;
  } catch {
    return null;
  }
}

export function persistGuestSession(session: GuestSession | null): void {
  try {
    if (session) {
      window.localStorage.setItem(GUEST_SESSION_KEY, JSON.stringify(session));
    } else {
      window.localStorage.removeItem(GUEST_SESSION_KEY);
    }
  } catch {
    // Sin almacenamiento: la sesión vive solo en memoria.
  }
}

export function loadCachedGuest(email: string): GuestState | null {
  try {
    const raw = window.localStorage.getItem(`${GUEST_CACHE_KEY}:${email}`);
    if (!raw) return null;
    return JSON.parse(raw) as GuestState;
  } catch {
    return null;
  }
}

export function persistCachedGuest(email: string, guest: GuestState | null): void {
  try {
    if (guest) {
      window.localStorage.setItem(
        `${GUEST_CACHE_KEY}:${email}`,
        JSON.stringify(guest),
      );
    } else {
      window.localStorage.removeItem(`${GUEST_CACHE_KEY}:${email}`);
    }
  } catch {
    // Sin almacenamiento: el estado se vuelve a pedir al servidor.
  }
}

// Al crear su usuario, lo capturado durante la prueba (bajo la clave del
// correo) pasa a la clave de su nombre de usuario, para que no pierda
// nada de lo que ya avanzó.
export function migrateGuestState(email: string, username: string): void {
  try {
    const from = window.localStorage.getItem(stateKey(guestStateKey(email)));
    if (from && !window.localStorage.getItem(stateKey(username))) {
      window.localStorage.setItem(stateKey(username), from);
    }
    window.localStorage.removeItem(stateKey(guestStateKey(email)));
  } catch {
    // Sin almacenamiento no hay nada que migrar.
  }
}

/* ------------------------------ Mutaciones -------------------------------- */

export interface SaveProfileArgs {
  name: string;
  sex: LocalProfile["sex"];
  age: number;
  weightKg: number;
  heightCm: number;
  waistCm: number | null;
  neckCm: number | null;
  hipCm: number | null;
  goal: LocalProfile["goal"];
  level: LocalProfile["level"];
  place: LocalProfile["place"];
  homeEquipment: LocalProfile["homeEquipment"];
  daysPerWeek: number;
  allergies: string | null;
  conditions: string | null;
  medications: string | null;
  dislikes: string | null;
  budget: "economico" | "normal" | "sin_limite";
  mealsPerDay: number;
  today: string;
}

// Igual que el servidor: solo se agrega una foto al historial cuando las
// medidas del cuerpo cambiaron de verdad.
export function applySaveProfile(prev: LocalState, args: SaveProfileArgs): LocalState {
  const existing = prev.profile;
  let seq = prev.seq;
  const profile: LocalProfile = {
    id: existing ? existing.id : seq++,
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
    allergies: args.allergies,
    conditions: args.conditions,
    medications: args.medications,
    dislikes: args.dislikes,
    budget: args.budget,
    mealsPerDay: args.mealsPerDay,
    // La preferencia de ajuste de dieta no se toca al guardar la
    // evaluación: sigue semanal o mensual como la dejó la persona.
    dietCycle: existing?.dietCycle,
    updatedAt: new Date().toISOString(),
  };
  const measurementsChanged =
    !existing ||
    existing.weightKg !== args.weightKg ||
    existing.heightCm !== args.heightCm ||
    existing.waistCm !== args.waistCm ||
    existing.neckCm !== args.neckCm ||
    existing.hipCm !== args.hipCm;
  let evaluations = prev.evaluations;
  if (measurementsChanged) {
    const m = computeMetrics(profile);
    evaluations = [
      ...prev.evaluations,
      {
        id: seq++,
        date: args.today,
        weightKg: args.weightKg,
        bmi: m.bmi,
        bodyFatPct: m.bodyFatPct,
        bmr: m.bmr,
        tdee: m.tdee,
        targetCalories: m.targetCalories,
        proteinG: m.proteinG,
      },
    ];
  }
  return {
    profile,
    evaluations,
    workoutLogs: prev.workoutLogs,
    dietAdjustments: prev.dietAdjustments ?? [],
    badges: prev.badges ?? [],
    waterLogs: prev.waterLogs ?? [],
    seq,
    // Al guardar la evaluación el nivel ya quedó elegido: no hay
    // nada pendiente de elegir.
    levelMissing: false,
  };
}

// Los datos del perfil ya guardado, listos para volver a guardarse
// (servidor y local) cambiando solo lo que se indique — así el
// cambio de nivel desde MI RUTINA o el aviso de «elige tu nivel»
// guardan el perfil completo sin tocar nada más, y sin agregar otra
// evaluación si las medidas no cambiaron.
export function profileToSaveArgs(
  profile: LocalProfile,
  today: string,
): SaveProfileArgs {
  return {
    name: profile.name,
    sex: profile.sex,
    age: profile.age,
    weightKg: profile.weightKg,
    heightCm: profile.heightCm,
    waistCm: profile.waistCm,
    neckCm: profile.neckCm,
    hipCm: profile.hipCm,
    goal: profile.goal,
    level: normalizeLevel(profile.level),
    place: profile.place,
    homeEquipment: profile.homeEquipment,
    daysPerWeek: profile.daysPerWeek,
    allergies: profile.allergies ?? null,
    conditions: profile.conditions ?? null,
    medications: profile.medications ?? null,
    dislikes: profile.dislikes ?? null,
    budget: profile.budget ?? "normal",
    mealsPerDay: profile.mealsPerDay ?? 5,
    today,
  };
}

// Formulario de evaluación en 2 pasos. El paso 1 trae lo
// indispensable para armar la rutina y la dieta (nombre, sexo, edad,
// peso, estatura, meta, nivel, lugar y días); el paso 2 afina la
// dieta (medidas con cinta, alergias, condiciones, medicamentos,
// gustos, presupuesto y comidas al día). Ningún campo se elimina:
// solo van en dos formularios separados, y cada guardado conserva
// lo del otro paso.
export interface Step1Fields {
  name: string;
  sex: LocalProfile["sex"];
  age: number;
  weightKg: number;
  heightCm: number;
  goal: LocalProfile["goal"];
  level: LocalProfile["level"];
  place: LocalProfile["place"];
  homeEquipment: LocalProfile["homeEquipment"];
  daysPerWeek: number;
}

export interface Step2Fields {
  waistCm: number | null;
  neckCm: number | null;
  hipCm: number | null;
  allergies: string | null;
  conditions: string | null;
  medications: string | null;
  dislikes: string | null;
  budget: "economico" | "normal" | "sin_limite";
  mealsPerDay: number;
}

// Guardar el paso 1: conserva lo que el perfil ya tenga del paso 2
// (si es perfil nuevo, esos campos quedan vacíos o en su valor por
// defecto: la dieta y la rutina se arman igual, con los valores por
// defecto que el código ya usa para lo que falte).
export function step1SaveArgs(
  profile: LocalProfile | null,
  step1: Step1Fields,
  today: string,
): SaveProfileArgs {
  return {
    ...step1,
    waistCm: profile?.waistCm ?? null,
    neckCm: profile?.neckCm ?? null,
    hipCm: profile?.hipCm ?? null,
    allergies: profile?.allergies ?? null,
    conditions: profile?.conditions ?? null,
    medications: profile?.medications ?? null,
    dislikes: profile?.dislikes ?? null,
    budget: profile?.budget ?? "normal",
    mealsPerDay: profile?.mealsPerDay ?? 5,
    today,
  };
}

// Guardar el paso 2: conserva todo lo del paso 1 y aplica solo lo
// del paso 2, sin perder nada.
export function step2SaveArgs(
  profile: LocalProfile,
  step2: Step2Fields,
  today: string,
): SaveProfileArgs {
  return {
    ...profileToSaveArgs(profile, today),
    ...step2,
  };
}

// ¿El paso 2 está completo? Solo las medidas con cinta pueden
// "faltar": alergias, condiciones, medicamentos y gustos en blanco
// significan "ninguno", y presupuesto y comidas al día siempre
// tienen valor por defecto. Sin cintura y cuello no se estima el %
// de grasa, así que el aviso se quita cuando ya están (y la cadera
// en mujeres, que sí se usa para su % de grasa).
export function isDietStepComplete(profile: LocalProfile | null): boolean {
  if (!profile) return false;
  if (profile.waistCm == null || profile.neckCm == null) return false;
  if (profile.sex === "femenino" && profile.hipCm == null) return false;
  return true;
}

export function applyToggleWorkout(
  prev: LocalState,
  args: { date: string; dayLabel: string; focus: string },
): LocalState {
  if (!prev.profile) return prev;
  const found = prev.workoutLogs.find((l) => l.date === args.date);
  if (found) {
    return {
      ...prev,
      workoutLogs: prev.workoutLogs.filter((l) => l.id !== found.id),
    };
  }
  const log: LocalWorkoutLog = {
    id: prev.seq,
    date: args.date,
    dayLabel: args.dayLabel,
    focus: args.focus,
  };
  const workoutLogs = [log, ...prev.workoutLogs]
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    .slice(0, 90);
  return { ...prev, workoutLogs, seq: prev.seq + 1 };
}

export function applyDeleteEvaluation(prev: LocalState, id: number): LocalState {
  return { ...prev, evaluations: prev.evaluations.filter((e) => e.id !== id) };
}

export function applyDeleteProfile(prev: LocalState): LocalState {
  return {
    ...prev,
    profile: null,
    evaluations: [],
    workoutLogs: [],
    dietAdjustments: [],
    badges: [],
    waterLogs: [],
    levelMissing: false,
  };
}

// Gana la insignia de una meta en un día (una por meta y por día:
// si ya la tenía, no pasa nada). La llama la app solo cuando la
// meta se completó de verdad.
export function applyAwardBadge(
  prev: LocalState,
  kind: BadgeKind,
  date: string,
): LocalState {
  const { badges, awarded } = awardBadge(prev.badges ?? [], kind, date, prev.seq);
  if (!awarded) return prev;
  return { ...prev, badges, seq: prev.seq + 1 };
}

// "Seguí mi dieta hoy": gana la insignia de dieta de ese día.
export function applyMarkDietDone(prev: LocalState, date: string): LocalState {
  return applyAwardBadge(prev, "dieta", date);
}

// Vasos de agua de un día.
export function glassesForDate(state: LocalState, date: string): number {
  return (state.waterLogs ?? []).find((w) => w.date === date)?.glasses ?? 0;
}

// Suma un vaso de agua en un día. Al llegar a la meta del día (los
// vasos según el peso de la persona), gana la insignia de agua.
// Quitar un vaso nunca quita una insignia ya ganada.
export function applyAddWaterGlass(
  prev: LocalState,
  args: { date: string; goalGlasses: number },
): LocalState {
  if (!prev.profile) return prev;
  const logs = prev.waterLogs ?? [];
  const found = logs.find((w) => w.date === args.date);
  const glasses = (found?.glasses ?? 0) + 1;
  let seq = prev.seq;
  const nextLogs: LocalWaterLog[] = found
    ? logs.map((w) => (w.date === args.date ? { ...w, glasses } : w))
    : [
        { id: seq++, date: args.date, glasses },
        ...logs,
      ]
        .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
        .slice(0, 90);
  let next: LocalState = { ...prev, waterLogs: nextLogs, seq };
  if (glasses >= args.goalGlasses) {
    next = applyAwardBadge(next, "agua", args.date);
  }
  return next;
}

export function applyRemoveWaterGlass(
  prev: LocalState,
  date: string,
): LocalState {
  const logs = prev.waterLogs ?? [];
  const found = logs.find((w) => w.date === date);
  if (!found || found.glasses <= 0) return prev;
  return {
    ...prev,
    waterLogs: logs.map((w) =>
      w.date === date ? { ...w, glasses: w.glasses - 1 } : w,
    ),
  };
}

// Meta de vasos de agua del día según el peso de la persona (la
// misma meta de agua de su dieta).
export function waterGoalForProfile(profile: LocalProfile | null): number {
  return profile ? waterGoalGlasses(profile.weightKg) : 8;
}

// Cambia la frecuencia de ajuste de la dieta (semanal o mensual). Al
// pasar a mensual se guarda una base: la dieta de hoy queda como el
// último ajuste, y el próximo toca un mes después.
export function applySetDietCycle(
  prev: LocalState,
  args: { cycle: "semanal" | "mensual"; today: string },
): LocalState {
  if (!prev.profile) return prev;
  const profile: LocalProfile = {
    ...prev.profile,
    dietCycle: args.cycle,
    updatedAt: new Date().toISOString(),
  };
  let dietAdjustments = prev.dietAdjustments ?? [];
  let seq = prev.seq;
  if (args.cycle === "mensual" && dietAdjustments.length === 0) {
    const m = computeMetrics(profile);
    dietAdjustments = [
      {
        id: seq++,
        date: args.today,
        weightKg: profile.weightKg,
        prevWeightKg: profile.weightKg,
        calories: m.targetCalories,
        prevCalories: m.targetCalories,
        proteinG: m.proteinG,
        prevProteinG: m.proteinG,
      },
    ];
  }
  return { ...prev, profile, dietAdjustments, seq };
}

// Ajuste en tiempo real: cambia solo lo que la persona tocó en su
// tarjeta "Tu ajuste" (una complicación, su meta o sus preferencias)
// y la dieta y el ajuste se recalculan solos al momento, sin volver
// a hacer toda la evaluación. No agrega una evaluación nueva: el
// peso y las medidas no cambiaron, solo el ajuste de su dieta.
export type QuickAdjustPatch = Partial<
  Pick<
    LocalProfile,
    "conditions" | "goal" | "allergies" | "dislikes" | "medications"
  >
>;

export function applyQuickAdjust(
  prev: LocalState,
  patch: QuickAdjustPatch,
): LocalState {
  if (!prev.profile) return prev;
  return {
    ...prev,
    profile: {
      ...prev.profile,
      ...patch,
      updatedAt: new Date().toISOString(),
    },
  };
}

// Ajuste mensual de dieta: toma el peso más reciente registrado en
// las evaluaciones (o el del perfil si aún no hay), recalcula la
// dieta con ese peso y guarda el ajuste con el antes y el después,
// para mostrar qué cambió. No toca las fórmulas de calorías ni de
// proteína: solo usa el peso nuevo.
export function applyMonthlyDietAdjustment(
  prev: LocalState,
  args: { today: string },
): LocalState {
  if (!prev.profile) return prev;
  const evaluations = [...(prev.evaluations ?? [])].sort((a, b) =>
    a.date < b.date ? -1 : a.date > b.date ? 1 : 0,
  );
  const latest = evaluations[evaluations.length - 1];
  const latestWeightKg = latest ? latest.weightKg : prev.profile.weightKg;
  const prevMetrics = computeMetrics(prev.profile);
  const nextMetrics = computeMetrics({
    ...prev.profile,
    weightKg: latestWeightKg,
  });
  const adjustments = prev.dietAdjustments ?? [];
  const last = adjustments[adjustments.length - 1];
  const entry: DietAdjustment = {
    id: prev.seq,
    date: args.today,
    weightKg: latestWeightKg,
    prevWeightKg: last ? last.weightKg : prev.profile.weightKg,
    calories: nextMetrics.targetCalories,
    prevCalories: last ? last.calories : prevMetrics.targetCalories,
    proteinG: nextMetrics.proteinG,
    prevProteinG: last ? last.proteinG : prevMetrics.proteinG,
  };
  const profile: LocalProfile = {
    ...prev.profile,
    weightKg: latestWeightKg,
    updatedAt: new Date().toISOString(),
  };
  return {
    ...prev,
    profile,
    dietAdjustments: [...adjustments, entry].slice(-12),
    seq: prev.seq + 1,
  };
}

/* ------------------------------ Conectividad ------------------------------ */

export function useOnlineStatus(): boolean {
  const [online, setOnline] = useState<boolean>(
    () => typeof navigator === "undefined" || navigator.onLine,
  );
  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    setOnline(navigator.onLine);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);
  return online;
}
