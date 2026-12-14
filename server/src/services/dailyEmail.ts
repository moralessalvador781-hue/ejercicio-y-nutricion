// Correo diario de la rutina + correo de ánimo en la noche.
//
// Cada mañana (~07:00 hora de Cancún) la app manda sola a cada
// usuario con acceso activo su rutina DE ESE DÍA, con sus propios
// ejercicios y textos simples de la app. En la noche (~20:00), si
// ese día le tocaba entrenar y no lo marcó como hecho, le manda un
// solo correo de ánimo con su meta, sin regaños.
//
// El contenido es PROPIO de la app: nunca se copia texto, rutinas
// ni imágenes de biomusclelap ni de ningún otro creador. La rutina
// se calcula aquí mismo en el servidor con la misma lógica del
// cliente (client/src/catalog.ts: buildRoutine), usando solo nombre,
// lugar y equipo de cada ejercicio — la tabla compacta de abajo se
// generó del catálogo del cliente y se puede regenerar con:
//   node /tmp/gen-server-exercises.mjs   (o el generador equivalente)
// Si el catálogo cambia, hay que regenerar esta tabla.
//
// Disparo: el barrido de cada 1 minuto (daily-email-sweep.ts, como
// payments-sweep.ts) y el pinger externo GET /api/cron/sweep.
// Sin duplicados: la tabla routine_email_sends guarda (correo,
// día, tipo) con clave única; el reclamo se hace antes de enviar y
// si el envío falla se borra el reclamo para reintentar al minuto
// siguiente. La baja se guarda en routine_email_prefs y se respeta
// siempre (también en el correo de ánimo).
//
// Envío por Brevo (services/email.ts), plan gratis 300/día; hay
// pocos usuarios, así que no hay riesgo de topar el límite.
//
// Tres puntos de recepción (2026-12-13): el paciente deja su
// número en Personalizar y elige app / correo / WhatsApp
// (routine_delivery_prefs). La rutina de la mañana sale por los
// canales que eligió: correo como siempre y WhatsApp por ZapClaw
// si ZAPCLAW_API_KEY está en el entorno (sin llave no se finge el
// envío: se registra y se sigue). En la app siempre está su
// rutina y sus recetas; el mensaje de WhatsApp y el correo
// llevan el enlace para abrirlas.
import { randomBytes, randomUUID } from "node:crypto";
import { and, eq, sql } from "drizzle-orm";
import { db, schema } from "../db.js";
import { membershipOutFor } from "../core.js";
import { sendEmail } from "./email.js";
import { localPartsInTimezone } from "./push.js";

export const CANCUN_TZ = "America/Cancun";
export const MORNING_HOUR = 7;
export const NIGHT_HOUR = 20;

// Perfil mínimo para armar la rutina (igual que RoutineProfile del
// cliente, sin el sexo: la rutina no depende de él).
export interface RoutineProfileInput {
  goal: string;
  level: string;
  place: string;
  homeEquipment: string | null;
  daysPerWeek: number;
}

export interface RoutineExerciseOut {
  id: string;
  name: string;
  prescription: string;
  // URL pública del GIF propio de la app para este ejercicio (si
  // tiene); null cuando el ejercicio no tiene imagen propia.
  imageUrl?: string | null;
}

export interface RoutineDayOut {
  weekday: number; // 0 = lunes ... 6 = domingo
  dayLabel: string;
  focus: string;
  exercises: RoutineExerciseOut[];
}

// Tabla compacta de los ejercicios que usan las rutinas: solo
// nombre, lugar y equipo (lo único que necesita el cálculo).
const EXERCISES_MIN: Record<string, ExerciseMeta> = {
  "abdominales": { name: "Abdominales (crunch)", place: "ambos", equipment: ["ninguno"] },
  "apertura-inversa-mancuernas": { name: "Apertura inversa con mancuernas", place: "ambos", equipment: ["mancuernas"] },
  "aperturas-inclinadas-mancuernas": { name: "Aperturas inclinadas con mancuernas", place: "gym", equipment: ["mancuernas", "banco"] },
  "aperturas-maquina-pec-deck": { name: "Aperturas en máquina (pec deck)", place: "gym", equipment: ["maquina"] },
  "caminata-granjero": { name: "Caminata del granjero (farmer carry)", place: "ambos", equipment: ["mancuernas"] },
  "caminata-lateral-banda": { name: "Caminata lateral con banda", place: "ambos", equipment: ["bandas"] },
  "columpio-kettlebell": { name: "Columpio con kettlebell (swing)", place: "ambos", equipment: ["pesa-rusa"] },
  "curl-biceps": { name: "Curl de bíceps con mancuernas", place: "gym", equipment: ["mancuernas"] },
  "curl-biceps-barra": { name: "Curl de bíceps con barra", place: "gym", equipment: ["barra"] },
  "curl-femoral-maquina": { name: "Curl femoral tumbado en máquina", place: "gym", equipment: ["maquina"] },
  "curl-martillo-mancuernas": { name: "Curl martillo con mancuernas", place: "ambos", equipment: ["mancuernas"] },
  "dominada-supina-chin-up": { name: "Dominada supina (chin-up)", place: "gym", equipment: ["barra_dominadas"] },
  "dominadas": { name: "Dominadas", place: "gym", equipment: ["barra_dominadas"] },
  "elevacion-pantorrillas-sentado-maquina": { name: "Elevación de pantorrillas sentado en máquina", place: "gym", equipment: ["maquina"] },
  "elevaciones-laterales": { name: "Elevaciones laterales con mancuernas", place: "ambos", equipment: ["mancuernas"] },
  "elevaciones-laterales-polea": { name: "Elevaciones laterales en polea", place: "gym", equipment: ["cable"] },
  "extension-piernas-maquina": { name: "Extensión de piernas en máquina", place: "gym", equipment: ["maquina"] },
  "extension-triceps-mancuerna": { name: "Extensión de tríceps con mancuerna", place: "ambos", equipment: ["mancuernas"] },
  "extension-triceps-tumbado-barra": { name: "Extensión de tríceps tumbado con barra (skull crusher)", place: "gym", equipment: ["barra", "banco"] },
  "flexiones": { name: "Flexiones de pecho", place: "ambos", equipment: ["ninguno"] },
  "flexiones-declinadas": { name: "Flexiones declinadas", place: "ambos", equipment: ["ninguno"] },
  "flexiones-pica": { name: "Flexiones en pica", place: "ambos", equipment: ["ninguno"] },
  "fondos-paralelas": { name: "Fondos en paralelas", place: "gym", equipment: ["ninguno"] },
  "fondos-sillas": { name: "Fondos entre sillas", place: "ambos", equipment: ["ninguno"] },
  "hip-thrust": { name: "Hip thrust", place: "gym", equipment: ["barra", "banco"] },
  "jalon-pecho-polea": { name: "Jalón al pecho en polea", place: "gym", equipment: ["cable"] },
  "jalon-triceps-polea-cuerda": { name: "Jalón de tríceps con cuerda en polea", place: "gym", equipment: ["cable"] },
  "lagartijas-abiertas": { name: "Lagartijas abiertas", place: "ambos", equipment: ["ninguno"] },
  "lagartijas-diamante": { name: "Lagartijas diamante", place: "ambos", equipment: ["ninguno"] },
  "lagartijas-hombros": { name: "Lagartijas a la altura de los hombros", place: "ambos", equipment: ["ninguno"] },
  "patada-burro": { name: "Patada de burro", place: "ambos", equipment: ["ninguno"] },
  "patada-gluteo-polea": { name: "Patada de glúteo en polea", place: "gym", equipment: ["cable"] },
  "patada-triceps-mancuerna": { name: "Patada de tríceps con mancuerna", place: "ambos", equipment: ["mancuernas"] },
  "peso-muerto": { name: "Peso muerto", place: "gym", equipment: ["barra"] },
  "peso-muerto-rumano": { name: "Peso muerto rumano con mancuernas", place: "ambos", equipment: ["mancuernas"] },
  "peso-muerto-rumano-barra": { name: "Peso muerto rumano con barra", place: "gym", equipment: ["barra"] },
  "peso-muerto-una-pierna": { name: "Peso muerto a una pierna", place: "ambos", equipment: ["ninguno"] },
  "plancha": { name: "Plancha abdominal", place: "ambos", equipment: ["ninguno"] },
  "plancha-lateral": { name: "Plancha lateral", place: "ambos", equipment: ["ninguno"] },
  "prensa-piernas-maquina": { name: "Prensa de piernas en máquina", place: "gym", equipment: ["maquina"] },
  "press-arnold-mancuernas": { name: "Press Arnold con mancuernas", place: "ambos", equipment: ["mancuernas"] },
  "press-banca-barra": { name: "Press de banca con barra", place: "gym", equipment: ["barra", "banco"] },
  "press-banca-inclinado-barra": { name: "Press de banca inclinado con barra", place: "gym", equipment: ["barra", "banco"] },
  "press-banca-mancuernas": { name: "Press de banca con mancuernas", place: "gym", equipment: ["mancuernas", "banco"] },
  "press-hombros": { name: "Press de hombros con mancuernas", place: "ambos", equipment: ["mancuernas"] },
  "press-hombros-barra": { name: "Press de hombros con barra", place: "gym", equipment: ["barra"] },
  "puente-gluteo": { name: "Puente de glúteo", place: "ambos", equipment: ["ninguno"] },
  "puente-gluteo-una-pierna": { name: "Puente de glúteo a una pierna", place: "ambos", equipment: ["ninguno"] },
  "remo-barra": { name: "Remo inclinado con barra", place: "gym", equipment: ["barra"] },
  "remo-mancuerna": { name: "Remo con mancuerna a un brazo", place: "ambos", equipment: ["mancuernas"] },
  "remo-renegado-mancuernas": { name: "Remo renegado con mancuernas", place: "ambos", equipment: ["mancuernas"] },
  "remo-sentado-polea": { name: "Remo sentado en polea", place: "gym", equipment: ["cable"] },
  "sentadilla-barra": { name: "Sentadilla con barra", place: "gym", equipment: ["barra"] },
  "sentadilla-bulgara": { name: "Sentadilla búlgara", place: "ambos", equipment: ["ninguno"] },
  "sentadilla-corporal": { name: "Sentadilla con peso corporal", place: "ambos", equipment: ["ninguno"] },
  "sentadilla-frontal-barra": { name: "Sentadilla frontal con barra", place: "gym", equipment: ["barra"] },
  "sentadilla-frontal-pesa-rusa": { name: "Sentadilla frontal con pesa rusa", place: "ambos", equipment: ["pesa-rusa"] },
  "sentadilla-mancuernas": { name: "Sentadilla con mancuernas", place: "ambos", equipment: ["mancuernas"] },
  "sentadilla-pared": { name: "Sentadilla en pared (wall sit)", place: "ambos", equipment: ["ninguno"] },
  "sentadilla-sumo-mancuerna": { name: "Sentadilla sumo con mancuerna", place: "ambos", equipment: ["mancuernas"] },
  "step-up-cajon": { name: "Step-up (subida al cajón)", place: "ambos", equipment: ["ninguno"] },
  "subidas-plancha": { name: "Subidas de plancha", place: "ambos", equipment: ["ninguno"] },
  "superman": { name: "Superman en el suelo", place: "ambos", equipment: ["ninguno"] },
  "thruster-mancuernas": { name: "Thruster con mancuernas", place: "gym", equipment: ["mancuernas"] },
  "zancada-inversa": { name: "Zancada inversa", place: "ambos", equipment: ["ninguno"] },
  "zancada-lateral": { name: "Zancada lateral", place: "ambos", equipment: ["ninguno"] },
  "zancada-reverencia": { name: "Zancada de reverencia", place: "ambos", equipment: ["ninguno"] },
  "zancadas": { name: "Zancadas", place: "ambos", equipment: ["ninguno"] },
  "zancadas-barra": { name: "Zancadas con barra", place: "gym", equipment: ["barra"] },
};

type FocusKey =
  | "cuerpo_completo"
  | "empuje"
  | "tiron"
  | "pierna"
  | "torso"
  | "gluteo_core";

const WEEKDAY_LABELS = [
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
  "Domingo",
];

const DAY_PATTERNS: Record<number, number[]> = {
  1: [0],
  2: [0, 3],
  3: [0, 2, 4],
  4: [0, 1, 3, 4],
  5: [0, 1, 2, 3, 4],
  6: [0, 1, 2, 3, 4, 5],
};

const FOCUS_LABELS: Record<FocusKey, string> = {
  cuerpo_completo: "Cuerpo completo",
  empuje: "Empuje: pecho y hombros",
  tiron: "Tirón: espalda y bíceps",
  pierna: "Pierna y glúteo",
  torso: "Torso: pecho, espalda y hombros",
  gluteo_core: "Glúteo y abdomen",
};

// Orden de preferencia de ejercicios por foco; se filtra por
// lugar/equipo. Copia exacta de FOCUS_POOLS del cliente.
const FOCUS_POOLS: Record<FocusKey, string[]> = {
  cuerpo_completo: [
    "sentadilla-barra",
    "sentadilla-corporal",
    "flexiones",
    "remo-mancuerna",
    "remo-barra",
    "peso-muerto-rumano",
    "zancadas",
    "press-hombros",
    "puente-gluteo",
    "plancha",
    "remo-renegado-mancuernas",
    "step-up-cajon",
    "columpio-kettlebell",
    "caminata-granjero",
    "thruster-mancuernas",
  ],
  empuje: [
    "press-banca-mancuernas",
    "flexiones",
    "lagartijas-abiertas",
    "lagartijas-hombros",
    "lagartijas-diamante",
    "fondos-sillas",
    "subidas-plancha",
    "press-hombros",
    "elevaciones-laterales",
    "plancha",
    "press-banca-barra",
    "press-banca-inclinado-barra",
    "aperturas-inclinadas-mancuernas",
    "aperturas-maquina-pec-deck",
    "flexiones-declinadas",
    "flexiones-pica",
    "press-hombros-barra",
    "press-arnold-mancuernas",
    "elevaciones-laterales-polea",
    "extension-triceps-mancuerna",
    "jalon-triceps-polea-cuerda",
    "extension-triceps-tumbado-barra",
    "patada-triceps-mancuerna",
    "fondos-paralelas",
  ],
  tiron: [
    "dominadas",
    "remo-barra",
    "remo-mancuerna",
    "peso-muerto",
    "curl-biceps",
    "superman",
  ],
  pierna: [
    "sentadilla-barra",
    "sentadilla-corporal",
    "peso-muerto",
    "peso-muerto-rumano",
    "zancadas",
    "sentadilla-bulgara",
    "peso-muerto-una-pierna",
    "hip-thrust",
    "puente-gluteo",
    "sentadilla-frontal-pesa-rusa",
    "dominada-supina-chin-up",
    "jalon-pecho-polea",
    "remo-sentado-polea",
    "remo-renegado-mancuernas",
    "apertura-inversa-mancuernas",
    "peso-muerto-rumano-barra",
    "sentadilla-frontal-barra",
    "zancadas-barra",
    "zancada-inversa",
    "zancada-lateral",
    "zancada-reverencia",
    "sentadilla-sumo-mancuerna",
    "sentadilla-mancuernas",
    "step-up-cajon",
    "prensa-piernas-maquina",
    "extension-piernas-maquina",
    "curl-femoral-maquina",
    "elevacion-pantorrillas-sentado-maquina",
    "puente-gluteo-una-pierna",
    "patada-gluteo-polea",
    "caminata-lateral-banda",
    "patada-burro",
    "sentadilla-pared",
    "columpio-kettlebell",
    "thruster-mancuernas",
  ],
  torso: [
    "press-banca-mancuernas",
    "flexiones",
    "lagartijas-abiertas",
    "lagartijas-diamante",
    "dominadas",
    "remo-barra",
    "remo-mancuerna",
    "press-hombros",
    "curl-biceps",
    "press-banca-barra",
    "press-banca-inclinado-barra",
    "aperturas-inclinadas-mancuernas",
    "aperturas-maquina-pec-deck",
    "dominada-supina-chin-up",
    "jalon-pecho-polea",
    "remo-sentado-polea",
    "press-hombros-barra",
    "press-arnold-mancuernas",
    "elevaciones-laterales-polea",
    "curl-biceps-barra",
    "curl-martillo-mancuernas",
    "extension-triceps-mancuerna",
    "jalon-triceps-polea-cuerda",
    "extension-triceps-tumbado-barra",
    "patada-triceps-mancuerna",
    "fondos-paralelas",
    "apertura-inversa-mancuernas",
  ],
  gluteo_core: [
    "hip-thrust",
    "puente-gluteo",
    "zancadas",
    "sentadilla-bulgara",
    "peso-muerto-una-pierna",
    "plancha",
    "plancha-lateral",
    "abdominales",
    "peso-muerto-rumano",
    "superman",
  ],
};

function focusPlan(daysPerWeek: number): FocusKey[] {
  switch (daysPerWeek) {
    case 1:
      return ["cuerpo_completo"];
    case 2:
      return ["cuerpo_completo", "cuerpo_completo"];
    case 3:
      return ["empuje", "pierna", "tiron"];
    case 4:
      return ["torso", "pierna", "torso", "gluteo_core"];
    case 5:
      return ["empuje", "tiron", "pierna", "torso", "gluteo_core"];
    default:
      return ["empuje", "tiron", "pierna", "empuje", "tiron", "pierna"];
  }
}

// Etiquetas de meta en español sencillo (iguales que en la app).
export const GOAL_LABELS: Record<string, string> = {
  bajar_grasa: "Bajar de peso",
  subir_peso: "Subir de peso",
  ganar_musculo: "Ganar músculo",
  mantenerse: "Mantenerte en forma",
  diabetes: "Controlar tu diabetes",
  gastrointestinal: "Cuidar tu digestión",
};

type Level = "principiante" | "intermedio" | "avanzado";

function normalizeLevel(value: unknown): Level {
  return value === "principiante" || value === "intermedio" ||
    value === "avanzado"
    ? value
    : "intermedio";
}

const LEVEL_SERIES: Record<Level, number> = {
  principiante: 2,
  intermedio: 3,
  avanzado: 4,
};

const LEVEL_HOLD_SECONDS: Record<Level, number> = {
  principiante: 30,
  intermedio: 45,
  avanzado: 60,
};

interface ExerciseMeta {
  name: string;
  place: "gym" | "casa" | "ambos";
  equipment: string[];
}

function availableFor(ex: ExerciseMeta, p: RoutineProfileInput): boolean {
  if (p.place === "gym") return ex.place === "gym" || ex.place === "ambos";
  // En casa solo entran ejercicios de casa/ambos y según el equipo.
  if (ex.place === "gym") return false;
  const eq = p.homeEquipment ?? "ninguno";
  const hasDb = eq === "mancuernas" || eq === "mancuernas_bandas";
  const hasBand = eq === "bandas" || eq === "mancuernas_bandas";
  const hasKb = eq === "pesa_rusa";
  return ex.equipment.every((item) => {
    if (item === "ninguno") return true;
    if (item === "mancuernas") return hasDb;
    if (item === "bandas") return hasBand;
    if (item === "pesa-rusa") return hasKb;
    return false; // barra / banco / barra de dominadas / máquina / cable no se asumen en casa
  });
}

function levelPrescription(
  goal: string,
  level: Level,
  slot: number,
): { series: number; reps: string; rest: string } {
  const strengthGoal = goal === "ganar_musculo" || goal === "subir_peso";
  const series =
    level === "principiante"
      ? 2
      : level === "avanzado"
        ? strengthGoal
          ? 5
          : 4
        : strengthGoal
          ? 4
          : 3;
  const reps =
    level === "principiante"
      ? goal === "bajar_grasa"
        ? "10–12 repeticiones"
        : strengthGoal
          ? slot === 0
            ? "6–8 repeticiones"
            : "8–10 repeticiones"
          : "8–10 repeticiones"
      : level === "avanzado"
        ? goal === "bajar_grasa"
          ? "15–20 repeticiones"
          : strengthGoal
            ? slot === 0
              ? "8–10 repeticiones"
              : "10–12 repeticiones"
            : "12–15 repeticiones"
        : goal === "bajar_grasa"
          ? "12–15 repeticiones"
          : strengthGoal
            ? slot === 0
              ? "6–8 repeticiones"
              : "8–12 repeticiones"
            : "10–12 repeticiones";
  const rest =
    level === "principiante"
      ? goal === "bajar_grasa"
        ? "60 s de descanso"
        : "90 s de descanso"
      : level === "avanzado"
        ? goal === "bajar_grasa"
          ? "30 s de descanso"
          : "45–60 s de descanso"
        : goal === "bajar_grasa"
          ? "45 s de descanso"
          : "60–90 s de descanso";
  return { series, reps, rest };
}

function prescription(
  p: RoutineProfileInput,
  exId: string,
  slot: number,
): string {
  const level = normalizeLevel(p.level);
  if (
    exId === "lagartijas-diamante" ||
    exId === "lagartijas-hombros" ||
    exId === "subidas-plancha" ||
    exId === "lagartijas-abiertas"
  ) {
    const perLevel: Record<Level, string> = {
      principiante: "2 series × 8–10 repeticiones · 90 s de descanso",
      intermedio: "3 series × 10–15 repeticiones · 60 s de descanso",
      avanzado: "4 series × 12–15 repeticiones · 45 s de descanso",
    };
    return perLevel[level];
  }
  if (
    exId === "plancha" ||
    exId === "plancha-lateral" ||
    exId === "sentadilla-pared" ||
    exId === "caminata-granjero"
  ) {
    const series = LEVEL_SERIES[level];
    const secs = LEVEL_HOLD_SECONDS[level];
    return exId === "plancha-lateral"
      ? `${series} series de ${secs} segundos por lado`
      : `${series} series de ${secs} segundos`;
  }
  if (exId === "sentadilla-frontal-pesa-rusa") {
    return "3 series × 4 repeticiones · pesa rusa de 20 kg";
  }
  const pr = levelPrescription(p.goal, level, slot);
  return `${pr.series} series × ${pr.reps} · ${pr.rest}`;
}

export function normalizeRoutineProfile(
  row: {
    goal?: string | null;
    level?: string | null;
    place?: string | null;
    homeEquipment?: string | null;
    daysPerWeek?: number | null;
  } | null,
): RoutineProfileInput {
  return {
    goal: row?.goal ?? "mantenerse",
    level: row?.level ?? "intermedio",
    place: row?.place ?? "gym",
    homeEquipment: row?.homeEquipment ?? null,
    daysPerWeek: row?.daysPerWeek && row.daysPerWeek > 0 ? row.daysPerWeek : 3,
  };
}

// Perfil por defecto para invitados sin perfil guardado en el
// servidor: rutina general de 3 días en gym, nivel moderado.
export const DEFAULT_ROUTINE_PROFILE: RoutineProfileInput = {
  goal: "mantenerse",
  level: "intermedio",
  place: "gym",
  homeEquipment: null,
  daysPerWeek: 3,
};

// La rutina de un día (weekday 0 = lunes). null si ese día toca
// descansar. Misma lógica que buildRoutine del cliente.
export function routineDayFor(
  p: RoutineProfileInput,
  weekday: number,
): RoutineDayOut | null {
  const weekdays = DAY_PATTERNS[p.daysPerWeek] ?? DAY_PATTERNS[3]!;
  const idx = weekdays.indexOf(weekday);
  if (idx < 0) return null;
  const focuses = focusPlan(p.daysPerWeek);
  const focus = focuses[idx] ?? "cuerpo_completo";
  const pool = (FOCUS_POOLS[focus] ?? [])
    .map((id) => ({ id, ex: EXERCISES_MIN[id] }))
    .filter(
      (row): row is { id: string; ex: ExerciseMeta } =>
        row.ex != null && availableFor(row.ex, p),
    );
  // En días repetidos del mismo foco rota la selección para no
  // repetir exactamente la misma sesión: se calcula sobre toda la
  // semana igual que el cliente (días anteriores ya usados).
  const used = new Set<string>();
  for (let d = 0; d < idx; d++) {
    const f = focuses[d] ?? "cuerpo_completo";
    const prevPool = (FOCUS_POOLS[f] ?? [])
      .map((id) => ({ id, ex: EXERCISES_MIN[id] }))
      .filter(
        (row): row is { id: string; ex: ExerciseMeta } =>
          row.ex != null && availableFor(row.ex, p),
      );
    const fresh = prevPool.filter((row) => !used.has(row.id));
    (fresh.length >= 4 ? fresh : prevPool)
      .slice(0, 5)
      .forEach((row) => used.add(row.id));
  }
  const fresh = pool.filter((row) => !used.has(row.id));
  const picked = (fresh.length >= 4 ? fresh : pool).slice(0, 5);
  return {
    weekday,
    dayLabel: WEEKDAY_LABELS[weekday] ?? "",
    focus: FOCUS_LABELS[focus],
    exercises: picked.map((row, slot) => ({
      id: row.id,
      name: row.ex.name,
      prescription: prescription(p, row.id, slot),
    })),
  };
}

// Siguiente día de entrenamiento después de este weekday (para el
// correo de ánimo: decirle cuándo le toca de nuevo).
export function nextTrainingDay(
  p: RoutineProfileInput,
  weekday: number,
): RoutineDayOut | null {
  for (let step = 1; step <= 7; step++) {
    const next = (weekday + step) % 7;
    const day = routineDayFor(p, next);
    if (day) return day;
  }
  return null;
}

// Día de la semana (0 = lunes) de una fecha local "AAAA-MM-DD".
export function weekdayFromDayKey(dayKey: string): number {
  const [y, m, d] = dayKey.split("-").map(Number);
  const dow = new Date(Date.UTC(y, (m ?? 1) - 1, d ?? 1)).getUTCDay();
  return (dow + 6) % 7;
}

// ------------------------- Imágenes de los ejercicios -------------------------
// Cada ejercicio lleva su imagen propia. Tres orígenes, en orden:
//  0. Las 12 imágenes del correo de biomusclelap (01–12, JPG
//     1200×750, revisadas una por una: ninguna tenía marca de agua).
//     Van en client/public/correo-rutina/ y se sirven como archivos
//     estáticos de la app: PUBLIC_BASE_URL + /correo-rutina/<file>.
//     Esa URL es pública, estable y sin firma: carga dentro de
//     cualquier correo. (El almacenamiento B2/Neon no se pudo usar
//     desde esta máquina porque sus claves solo están en Render;
//     si luego se mueven a B2, basta cambiar BML_IMAGE_BASE.)
//  1. GIFs cableados en el catálogo del cliente (client/src/catalog.ts,
//     campo `gif`): se resuelven con el manifiesto de Vite
//     (client/dist/.vite/manifest.json, build.manifest en
//     client/vite.config.ts) al nombre final con hash, y la URL es
//     pública: PUBLIC_BASE_URL + /assets/<gif>. Sin manifiesto o sin
//     GIF, no hay imagen (no se inventa ninguna).
//  2. GIFs huérfanos de client/src/gifs (hechos de videos libres,
//     verificados a ojo: muestran el ejercicio exacto): no están
//     cableados en el catálogo, así que el servidor los sirve por la
//     ruta GET /api/correo/img/<archivo> (ver index.ts).
// Para mujeres se prefiere el GIF de mujeres (WOMEN_VIDEOS) cuando
// el ejercicio lo tiene, salvo que tenga imagen BML (las 12 van
// primero para todos: 01–06 son mujeres y 07–12 son hombres, como
// en el correo original). Sin imagen propia, el ejercicio va sin
// imagen: nunca se pone la de otro ejercicio ni la de otro creador.

// Ejercicio -> imagen BML (client/public/correo-rutina/). Verificadas
// a ojo una por una: cada una muestra el ejercicio exacto. Dos son
// el mismo movimiento con variante cercana: 02 es peso muerto con
// piernas rígidas (como el rumano) y 09 son aperturas en banco plano
// (como las inclinadas con mancuernas); 05 es patada de glúteo con
// banda en cuatro apoyos (como la patada de burro).
const BML_IMAGE_BASE = "/correo-rutina";
const BML_IMAGES: Record<string, string> = {
  "hip-thrust": "01-hip-thrust-maquina.jpg",
  "peso-muerto-rumano": "02-peso-muerto-piernas-rigidas.jpg",
  "curl-femoral-maquina": "03-curl-femoral-acostado.jpg",
  "zancada-lateral": "04-zancada-lateral.jpg",
  "patada-burro": "05-patada-gluteo-banda.jpg",
  "columpio-kettlebell": "06-swing-kettlebell.jpg",
  "press-banca-mancuernas": "07-press-banca-mancuernas.jpg",
  "remo-mancuerna": "08-remo-inclinado-mancuernas.jpg",
  "aperturas-inclinadas-mancuernas": "09-aperturas-banco-plano.jpg",
  "remo-sentado-polea": "10-remo-polea-agarre-abierto.jpg",
  "press-arnold-mancuernas": "11-press-arnold-pie.jpg",
  "elevaciones-laterales": "12-elevaciones-laterales-sentado.jpg",
};

// Ejercicio -> archivo GIF cableado en el catálogo.
const EXERCISE_GIFS: Record<string, string> = {
  "sentadilla-barra": "sentadilla-barra.gif",
  "sentadilla-corporal": "sentadilla-corporal-casa.gif",
  flexiones: "flexiones-casa.gif",
  "press-hombros": "press-hombros.gif",
  "lagartijas-abiertas": "lagartijas-abiertas-casa.gif",
  "elevaciones-laterales": "hombres-elevaciones-laterales.gif",
  "press-banca-barra": "press-banca-barra.gif",
  "extension-triceps-mancuerna": "extension-triceps-mancuerna.gif",
  "jalon-triceps-polea-cuerda": "jalon-triceps-polea-cuerda.gif",
  dominadas: "dominadas.gif",
  "peso-muerto": "peso-muerto.gif",
  "curl-biceps": "curl-biceps-casa.gif",
  "prensa-piernas-maquina": "prensa-piernas-maquina.gif",
  "extension-piernas-maquina": "extension-piernas-maquina.gif",
  "curl-martillo-mancuernas": "curl-martillo-mancuernas.gif",
  abdominales: "abdominales-casa.gif",
};

// Ejercicio -> GIF de mujeres (WOMEN_VIDEOS del catálogo).
const WOMEN_EXERCISE_GIFS: Record<string, string> = {
  abdominales: "mujeres-abdominales.gif",
  "curl-biceps": "mujeres-curl-biceps.gif",
  "peso-muerto": "mujeres-peso-muerto.gif",
  "press-banca-mancuernas": "mujeres-press-mancuernas.gif",
  "press-hombros": "mujeres-press-hombros.gif",
  "puente-gluteo": "mujeres-puente-gluteo.gif",
  "remo-barra": "mujeres-remo-barra.gif",
  "sentadilla-corporal": "mujeres-sentadilla-corporal.gif",
  superman: "mujeres-superman.gif",
  zancadas: "mujeres-zancadas-casa.gif",
};

// Ejercicio -> GIF huérfano verificado (se sirve por /api/correo/img/).
const ORPHAN_GIFS: Record<string, string> = {
  plancha: "plancha.gif",
  "remo-mancuerna": "remo-mancuerna.gif",
  "subidas-plancha": "subidas-plancha.gif",
  "lagartijas-diamante": "lagartijas-diamante.gif",
  "remo-barra": "hombres-remo-barra.gif",
};

// Archivos que la ruta /api/correo/img/ puede servir (lista blanca).
export const ORPHAN_GIF_FILES: ReadonlySet<string> = new Set(
  Object.values(ORPHAN_GIFS),
);

export type GifManifest = Record<string, { file: string }>;

let gifManifestCache: GifManifest | null | undefined;

export function setGifManifestForTest(
  manifest: GifManifest | null,
): void {
  gifManifestCache = manifest;
}

// Manifiesto de Vite (client/dist/.vite/manifest.json): nombre final
// con hash de cada archivo empaquetado. Se lee una sola vez y se
// guarda en memoria; si no existe (build viejo), no hay imágenes
// por manifiesto y el correo sigue saliendo sin ellas.
export async function loadGifManifest(): Promise<GifManifest | null> {
  if (gifManifestCache !== undefined) return gifManifestCache;
  gifManifestCache = null;
  try {
    const { readFile } = await import("node:fs/promises");
    const here = new URL(import.meta.url);
    const candidates = [
      new URL("../../../client/dist/.vite/manifest.json", here),
      new URL("../../client/dist/.vite/manifest.json", here),
    ];
    for (const url of candidates) {
      try {
        const text = await readFile(url, "utf8");
        gifManifestCache = JSON.parse(text) as GifManifest;
        break;
      } catch {
        // Probar la siguiente ruta.
      }
    }
  } catch (err) {
    console.error("[correo-rutina] No se pudo leer el manifiesto:", err);
  }
  return gifManifestCache;
}

// URL pública de un GIF del manifiesto (o null si no está).
export function manifestGifUrl(
  gifFile: string,
  manifest: GifManifest | null,
  baseUrl: string,
): string | null {
  if (!manifest) return null;
  const entry = manifest[`src/gifs/${gifFile}`];
  if (!entry?.file) return null;
  return `${baseUrl.replace(/\/$/, "")}/${entry.file}`;
}

// URL pública de la imagen de un ejercicio (o null si no tiene
// imagen propia). Primero las 12 imágenes BML; luego, para mujeres,
// su GIF cuando lo hay; luego el GIF del catálogo; luego el GIF
// huérfano verificado.
export function exerciseImageUrl(
  exerciseId: string,
  sex: string | null,
  baseUrl: string,
  manifest: GifManifest | null,
): string | null {
  const bml = BML_IMAGES[exerciseId];
  if (bml) {
    return `${baseUrl.replace(/\/$/, "")}${BML_IMAGE_BASE}/${bml}`;
  }
  if (sex === "femenino") {
    const womenGif = WOMEN_EXERCISE_GIFS[exerciseId];
    if (womenGif) {
      const url = manifestGifUrl(womenGif, manifest, baseUrl);
      if (url) return url;
    }
  }
  const gif = EXERCISE_GIFS[exerciseId];
  if (gif) {
    const url = manifestGifUrl(gif, manifest, baseUrl);
    if (url) return url;
  }
  const orphan = ORPHAN_GIFS[exerciseId];
  if (orphan) {
    return `${baseUrl.replace(/\/$/, "")}/api/correo/img/${orphan}`;
  }
  return null;
}

function appBaseUrl(): string {
  return (process.env.PUBLIC_BASE_URL ?? "").replace(/\/$/, "");
}

function emailShell(title: string, body: string, footer: string): string {
  return `<div style="font-family:system-ui,sans-serif;max-width:520px;margin:0 auto;color:#16181d">
  <h1 style="font-size:22px">${title}</h1>
  ${body}
  <p style="color:#5c6068;font-size:13px">${footer}</p>
</div>`;
}

function esc(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function buildRoutineEmail(args: {
  name: string | null;
  day: RoutineDayOut;
  appUrl: string;
  unsubscribeUrl: string;
}): { subject: string; html: string } {
  const greeting = args.name ? `Hola ${esc(args.name)},` : "Hola,";
  const items = args.day.exercises
    .map(
      (ex, i) =>
        `<li style="margin:14px 0"><strong>${i + 1}. ${esc(ex.name)}</strong><br>${esc(ex.prescription)}${ex.imageUrl ? `<br><img src="${ex.imageUrl}" alt="${esc(ex.name)}" width="520" style="max-width:100%;height:auto;border-radius:8px;margin-top:6px;display:block">` : ""}</li>`,
    )
    .join("");
  const body = `<p>${greeting}</p>
  <p>Hoy ${esc(args.day.dayLabel)} te toca: <strong>${esc(args.day.focus)}</strong>. Haz los ejercicios en orden y descansa lo que dice cada uno.</p>
  <ol style="padding-left:20px">${items}</ol>
  <p>En la app ves el video de cada ejercicio, lo marcas como hecho cuando termines y ahí están tus recetas y tu dieta.</p>
  <p style="text-align:center;margin:28px 0"><a href="${args.appUrl}" style="background:#b7e01e;color:#16181d;padding:12px 22px;border-radius:8px;font-weight:700;text-decoration:none">Abrir la app</a></p>`;
  return {
    subject: `Tu rutina de hoy, ${args.day.dayLabel} — Ejercicio y Nutrición`,
    html: emailShell(
      `Tu rutina de hoy, ${args.day.dayLabel}`,
      body,
      `Ejercicio y Nutrición — Si ya no quieres recibir tu rutina por correo, <a href="${args.unsubscribeUrl}">date de baja aquí</a>. También puedes volver a activarla en la app, en Personalizar.`,
    ),
  };
}

export function buildMotivationEmail(args: {
  name: string | null;
  goalLabel: string;
  nextDay: RoutineDayOut | null;
  appUrl: string;
  unsubscribeUrl: string;
}): { subject: string; html: string } {
  const greeting = args.name ? `Hola ${esc(args.name)},` : "Hola,";
  const next = args.nextDay
    ? `<p>Tu próximo día de entrenamiento es el ${esc(args.nextDay.dayLabel)}: ${esc(args.nextDay.focus)}. Ahí nos vemos.</p>`
    : "";
  const body = `<p>${greeting}</p>
  <p>Hoy no se pudo entrenar, y no pasa nada. Un día no borra lo que ya llevas. Tu meta es <strong>${esc(args.goalLabel.toLowerCase())}</strong>, y se llega paso a paso, no en un solo día.</p>
  ${next}
  <p>Descansa bien y mañana seguimos.</p>
  <p style="text-align:center;margin:28px 0"><a href="${args.appUrl}" style="background:#b7e01e;color:#16181d;padding:12px 22px;border-radius:8px;font-weight:700;text-decoration:none">Abrir la app</a></p>`;
  return {
    subject: "Mañana es otro día — Ejercicio y Nutrición",
    html: emailShell(
      "Hoy no se pudo, mañana seguimos",
      body,
      `Ejercicio y Nutrición — Si ya no quieres recibir estos correos, <a href="${args.unsubscribeUrl}">date de baja aquí</a>. También puedes volver a activarlos en la app, en Personalizar.`,
    ),
  };
}

// ------------------------- Base de datos -------------------------

export type SendKind = "rutina" | "animo" | "whatsapp_rutina";

// Token único para darse de baja con un clic. Se crea la primera
// vez que se manda un correo a ese correo; no es una contraseña,
// solo evita que cualquiera dé de baja a otra persona adivinando.
export async function getOrCreateUnsubscribeToken(
  email: string,
): Promise<string> {
  const lower = email.toLowerCase();
  const existing = await db
    .select()
    .from(schema.routineEmailPrefs)
    .where(eq(schema.routineEmailPrefs.email, lower))
    .limit(1);
  if (existing[0]?.token) return existing[0].token;
  const token = randomBytes(24).toString("hex");
  await db
    .insert(schema.routineEmailPrefs)
    .values({ email: lower, token, optedOut: 0, updatedAt: new Date() })
    .onConflictDoNothing();
  const row = (
    await db
      .select()
      .from(schema.routineEmailPrefs)
      .where(eq(schema.routineEmailPrefs.email, lower))
      .limit(1)
  )[0];
  return row?.token ?? token;
}

export async function isRoutineEmailOptedOut(
  email: string,
): Promise<boolean> {
  const row = (
    await db
      .select()
      .from(schema.routineEmailPrefs)
      .where(eq(schema.routineEmailPrefs.email, email.toLowerCase()))
      .limit(1)
  )[0];
  return (row?.optedOut ?? 0) === 1;
}

export async function setRoutineEmailOptedOut(
  email: string,
  optedOut: boolean,
): Promise<void> {
  const lower = email.toLowerCase();
  // Crea la fila (con su token) si aún no existe.
  await getOrCreateUnsubscribeToken(lower);
  await db
    .update(schema.routineEmailPrefs)
    .set({ optedOut: optedOut ? 1 : 0, updatedAt: new Date() })
    .where(eq(schema.routineEmailPrefs.email, lower));
}

export async function findEmailByUnsubscribeToken(
  token: string,
): Promise<string | null> {
  if (!token || token.length < 16) return null;
  const row = (
    await db
      .select()
      .from(schema.routineEmailPrefs)
      .where(eq(schema.routineEmailPrefs.token, token))
      .limit(1)
  )[0];
  return row?.email ?? null;
}

// Reclama el envío de un día: la primera vez devuelve true y
// guarda la fila; si ya existe, devuelve false (no duplicar).
export async function claimRoutineEmailSend(
  email: string,
  dayKey: string,
  kind: SendKind,
): Promise<boolean> {
  const rows = await db
    .insert(schema.routineEmailSends)
    .values({ email: email.toLowerCase(), day: dayKey, kind })
    .onConflictDoNothing()
    .returning({ id: schema.routineEmailSends.id });
  return rows.length > 0;
}

// Libera el reclamo si el envío falló, para reintentarlo al minuto
// siguiente sin esperar al día siguiente.
export async function releaseRoutineEmailSend(
  email: string,
  dayKey: string,
  kind: SendKind,
): Promise<void> {
  await db
    .delete(schema.routineEmailSends)
    .where(
      and(
        eq(schema.routineEmailSends.email, email.toLowerCase()),
        eq(schema.routineEmailSends.day, dayKey),
        eq(schema.routineEmailSends.kind, kind),
      ),
    );
}

// ----------------- Tres puntos de recepción -----------------
// App, correo y WhatsApp. El paciente deja su número en
// Personalizar; sin fila guardada, los valores de siempre:
// app y correo sí, WhatsApp no (hasta que deje su número).

export interface DeliveryPrefs {
  whatsappNumber: string;
  receiveApp: boolean;
  receiveEmail: boolean;
  receiveWhatsapp: boolean;
}

export const DEFAULT_DELIVERY_PREFS: DeliveryPrefs = {
  whatsappNumber: "",
  receiveApp: true,
  receiveEmail: true,
  receiveWhatsapp: false,
};

let deliveryTableReady: Promise<void> | null = null;
export function ensureDeliveryPrefsTable(): Promise<void> {
  if (!deliveryTableReady) {
    deliveryTableReady = (async () => {
      await db.execute(sql`
        CREATE TABLE IF NOT EXISTS routine_delivery_prefs (
          account_id integer PRIMARY KEY,
          whatsapp_number text NOT NULL DEFAULT '',
          receive_app integer NOT NULL DEFAULT 1,
          receive_email integer NOT NULL DEFAULT 1,
          receive_whatsapp integer NOT NULL DEFAULT 0,
          updated_at timestamptz NOT NULL DEFAULT now()
        )`);
    })().catch((err) => {
      deliveryTableReady = null;
      throw err;
    });
  }
  return deliveryTableReady;
}

// Número como lo escribe la gente -> dígitos internacionales.
// México: 10 dígitos se guardan 521 + 10 (el formato móvil que
// ZapClaw/Meta acepta); 52 + 10 también. Otros países: con su
// código, 11 a 15 dígitos. Vacío = "" (borrar el número).
// null = no parece un número válido.
export function normalizeWhatsAppNumber(raw: string): string | null {
  let digits = (raw ?? "").replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits === "") return "";
  if (digits.length === 10) return `521${digits}`;
  if (digits.length === 12 && digits.startsWith("52")) {
    return `521${digits.slice(2)}`;
  }
  if (digits.length >= 11 && digits.length <= 15) return digits;
  return null;
}

export async function getDeliveryPrefs(
  accountId: number,
): Promise<DeliveryPrefs> {
  await ensureDeliveryPrefsTable();
  const row = (
    await db
      .select()
      .from(schema.routineDeliveryPrefs)
      .where(eq(schema.routineDeliveryPrefs.accountId, accountId))
      .limit(1)
  )[0];
  if (!row) return { ...DEFAULT_DELIVERY_PREFS };
  return {
    whatsappNumber: row.whatsappNumber ?? "",
    receiveApp: row.receiveApp === 1,
    receiveEmail: row.receiveEmail === 1,
    receiveWhatsapp: row.receiveWhatsapp === 1,
  };
}

export async function setDeliveryPrefs(
  accountId: number,
  prefs: DeliveryPrefs,
): Promise<DeliveryPrefs> {
  await ensureDeliveryPrefsTable();
  const values = {
    accountId,
    whatsappNumber: prefs.whatsappNumber,
    receiveApp: prefs.receiveApp ? 1 : 0,
    receiveEmail: prefs.receiveEmail ? 1 : 0,
    receiveWhatsapp: prefs.receiveWhatsapp ? 1 : 0,
    updatedAt: new Date(),
  };
  await db
    .insert(schema.routineDeliveryPrefs)
    .values(values)
    .onConflictDoUpdate({
      target: schema.routineDeliveryPrefs.accountId,
      set: values,
    });
  return prefs;
}

// Texto de WhatsApp con la rutina del día y el enlace a la app,
// donde están sus recetas y su dieta. Simple, como para 12 años.
export function buildRoutineWhatsAppText(args: {
  name: string | null;
  day: RoutineDayOut;
  appUrl: string;
}): string {
  const greeting = args.name ? `Hola ${args.name},` : "Hola,";
  const items = args.day.exercises
    .map((ex, i) => `${i + 1}. ${ex.name} — ${ex.prescription}`)
    .join("\n");
  return `${greeting}\nHoy ${args.day.dayLabel} te toca: ${args.day.focus}.\n\n${items}\n\nTus recetas y tu dieta están en la app: ${args.appUrl}\n— Ejercicio y Nutrición`;
}

export function whatsappConfigured(): boolean {
  return (process.env.ZAPCLAW_API_KEY ?? "").trim() !== "";
}

// Envío por ZapClaw (mismo formato verificado del conector de
// WhatsApp Business). Con WHATSAPP_TEMPLATE_NAME se manda
// plantilla aprobada (lo que Meta pide fuera de la ventana de
// 24 h) con parámetros nombre, enfoque y enlace; sin plantilla,
// texto libre. Sin llave en el entorno devuelve false y NO se
// finge el envío.
export async function sendWhatsAppText(args: {
  to: string;
  text: string;
  templateParams?: string[];
}): Promise<boolean> {
  const key = (process.env.ZAPCLAW_API_KEY ?? "").trim();
  if (!key || !args.to) return false;
  const from =
    (process.env.WHATSAPP_FROM_NUMBER ?? "").replace(/\D/g, "") ||
    "5219981838125";
  const template = (process.env.WHATSAPP_TEMPLATE_NAME ?? "").trim();
  const url = template
    ? "https://api.zapclaw.app/api/v1/send/template"
    : "https://api.zapclaw.app/api/v1/send/text";
  const body: Record<string, unknown> = template
    ? {
        from,
        to: args.to,
        templateName: template,
        language: "es_MX",
        components: [
          {
            type: "body",
            parameters: (args.templateParams ?? []).map((t) => ({
              type: "text",
              text: t,
            })),
          },
        ],
      }
    : { from, to: args.to, text: args.text };
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-Key": key,
        "Idempotency-Key": randomUUID(),
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error(
        `[whatsapp-rutina] ZapClaw rechazó el envío (${res.status}): ${detail.slice(0, 300)}`,
      );
      return false;
    }
    return true;
  } catch (err) {
    console.error("[whatsapp-rutina] No se pudo contactar a ZapClaw:", err);
    return false;
  }
}

// ------------------------- Destinatarios -------------------------

export interface RoutineRecipient {
  accountId: number;
  email: string;
  name: string | null;
  sex: string | null;
  profile: RoutineProfileInput;
  profileId: number | null;
  prefs: DeliveryPrefs;
}

// Miembro -> destinatario. null cuando no se le puede mandar la
// rutina: sin perfil guardado en el servidor no se puede generar
// SU rutina (meta, nivel, lugar, equipo, días), y nunca se manda
// una genérica.
export function recipientForMember(
  email: string,
  profileRow: {
    id: number;
    name: string | null;
    sex: string | null;
    goal?: string | null;
    level?: string | null;
    place?: string | null;
    homeEquipment?: string | null;
    daysPerWeek?: number | null;
  } | null,
  accountId = 0,
  prefs: DeliveryPrefs = DEFAULT_DELIVERY_PREFS,
): RoutineRecipient | null {
  if (!profileRow) return null;
  return {
    accountId,
    email,
    name: profileRow.name ?? null,
    sex: profileRow.sex ?? null,
    profile: normalizeRoutineProfile(profileRow),
    profileId: profileRow.id,
    prefs,
  };
}

// Usuarios con acceso activo: solo miembros con perfil guardado.
// Los invitados no tienen perfil en el servidor (su perfil vive
// solo en su teléfono), así que no se les manda nada: sin perfil
// no hay rutina propia que mandar, y nunca se manda una genérica.
// Entra quien tenga correo o quien haya elegido WhatsApp con su
// número. Sin duplicados por cuenta.
export async function listRoutineEmailRecipients(): Promise<
  RoutineRecipient[]
> {
  const byAccount = new Map<number, RoutineRecipient>();
  const memberships = await db.select().from(schema.memberships);
  for (const m of memberships) {
    const email = (m.codeEmail ?? "").trim().toLowerCase();
    let active = false;
    try {
      active = (await membershipOutFor(m.accountId)).active;
    } catch (err) {
      console.error(
        `[correo-rutina] No se pudo revisar la cuenta ${m.accountId}:`,
        err,
      );
      continue;
    }
    if (!active) continue;
    const prefs = await getDeliveryPrefs(m.accountId).catch(
      () => ({ ...DEFAULT_DELIVERY_PREFS }),
    );
    const wantsWhatsapp = prefs.receiveWhatsapp && prefs.whatsappNumber !== "";
    if (!email && !wantsWhatsapp) continue;
    const profileRow = (
      await db
        .select()
        .from(schema.profiles)
        .where(eq(schema.profiles.accountId, m.accountId))
        .limit(1)
    )[0];
    const recipient = recipientForMember(
      email,
      profileRow ?? null,
      m.accountId,
      prefs,
    );
    if (recipient) byAccount.set(m.accountId, recipient);
  }
  return [...byAccount.values()];
}

async function trainedToday(profileId: number, dayKey: string): Promise<boolean> {
  const rows = await db
    .select({ id: schema.workoutLogs.id })
    .from(schema.workoutLogs)
    .where(
      and(
        eq(schema.workoutLogs.profileId, profileId),
        eq(schema.workoutLogs.date, dayKey),
      ),
    )
    .limit(1);
  return rows.length > 0;
}

// ------------------------- Barrido diario -------------------------

export interface DailyEmailSweepResult {
  morning: { checked: number; sent: number; skipped: number; whatsappSent: number };
  night: { checked: number; sent: number; skipped: number };
}

export async function runDailyEmailSweep(
  now = new Date(),
): Promise<DailyEmailSweepResult> {
  const result: DailyEmailSweepResult = {
    morning: { checked: 0, sent: 0, skipped: 0, whatsappSent: 0 },
    night: { checked: 0, sent: 0, skipped: 0 },
  };
  const { minutes, dayKey } = localPartsInTimezone(now, CANCUN_TZ);
  const isMorning = minutes >= MORNING_HOUR * 60 && minutes < (MORNING_HOUR + 1) * 60;
  const isNight = minutes >= NIGHT_HOUR * 60 && minutes < (NIGHT_HOUR + 1) * 60;
  if (!isMorning && !isNight) return result;
  const weekday = weekdayFromDayKey(dayKey);
  const recipients = await listRoutineEmailRecipients();
  const base = appBaseUrl();
  const appUrl = base || "https://ejercicio-y-nutricion.onrender.com";
  for (const r of recipients) {
    // Canales elegidos por el paciente (app / correo / WhatsApp).
    // La baja por correo de un clic sigue mandando sobre el correo.
    const emailOptedOut =
      r.email !== "" && (await isRoutineEmailOptedOut(r.email));
    const wantsEmail = r.email !== "" && r.prefs.receiveEmail && !emailOptedOut;
    const wantsWhatsapp =
      r.prefs.receiveWhatsapp && r.prefs.whatsappNumber !== "";
    const day = routineDayFor(r.profile, weekday);
    if (isMorning) {
      result.morning.checked++;
      // Día de descanso: no hay rutina que mandar.
      if (!day) {
        result.morning.skipped++;
        continue;
      }
      let sentAny = false;
      if (wantsEmail) {
        if (await claimRoutineEmailSend(r.email, dayKey, "rutina")) {
          const manifest = await loadGifManifest();
          const dayWithImages: RoutineDayOut = {
            ...day,
            exercises: day.exercises.map((ex) => ({
              ...ex,
              imageUrl: exerciseImageUrl(ex.id, r.sex, appUrl, manifest),
            })),
          };
          const token = await getOrCreateUnsubscribeToken(r.email);
          const mail = buildRoutineEmail({
            name: r.name,
            day: dayWithImages,
            appUrl,
            unsubscribeUrl: `${base}/api/correo/darse-de-baja?token=${token}`,
          });
          const ok = await sendEmail({ to: r.email, ...mail });
          if (!ok) {
            await releaseRoutineEmailSend(r.email, dayKey, "rutina");
            console.error(
              `[correo-rutina] No se pudo mandar la rutina a ${r.email}`,
            );
          } else {
            result.morning.sent++;
            sentAny = true;
          }
        }
      }
      if (wantsWhatsapp) {
        // Reclamo único por día también en WhatsApp (la clave es
        // su correo o su cuenta si no tiene correo).
        const claimKey = r.email || `cuenta:${r.accountId}`;
        if (await claimRoutineEmailSend(claimKey, dayKey, "whatsapp_rutina")) {
          const ok = await sendWhatsAppText({
            to: r.prefs.whatsappNumber,
            text: buildRoutineWhatsAppText({ name: r.name, day, appUrl }),
            templateParams: [r.name ?? "campeón", day.focus, appUrl],
          });
          if (!ok) {
            await releaseRoutineEmailSend(claimKey, dayKey, "whatsapp_rutina");
            console.error(
              whatsappConfigured()
                ? "[whatsapp-rutina] No se pudo mandar la rutina por WhatsApp"
                : "[whatsapp-rutina] Falta ZAPCLAW_API_KEY en el servidor: la rutina por WhatsApp no salió",
            );
          } else {
            result.morning.whatsappSent++;
            sentAny = true;
          }
        }
      }
      if (!sentAny) result.morning.skipped++;
    } else {
      result.night.checked++;
      // El ánimo de la noche sigue siendo por correo, como siempre.
      if (!wantsEmail) {
        result.night.skipped++;
        continue;
      }
      // Solo si hoy le tocaba entrenar. En día de descanso no hay
      // nada que animar: descansar es parte del plan.
      if (!day) {
        result.night.skipped++;
        continue;
      }
      if (r.profileId == null) {
        result.night.skipped++;
        continue;
      }
      if (await trainedToday(r.profileId, dayKey)) {
        result.night.skipped++;
        continue;
      }
      if (!(await claimRoutineEmailSend(r.email, dayKey, "animo"))) {
        result.night.skipped++;
        continue;
      }
      const token = await getOrCreateUnsubscribeToken(r.email);
      const mail = buildMotivationEmail({
        name: r.name,
        goalLabel: GOAL_LABELS[r.profile.goal] ?? "Mantenerte en forma",
        nextDay: nextTrainingDay(r.profile, weekday),
        appUrl,
        unsubscribeUrl: `${base}/api/correo/darse-de-baja?token=${token}`,
      });
      const ok = await sendEmail({ to: r.email, ...mail });
      if (!ok) {
        await releaseRoutineEmailSend(r.email, dayKey, "animo");
        console.error(`[correo-rutina] No se pudo mandar el ánimo a ${r.email}`);
        continue;
      }
      result.night.sent++;
    }
  }
  if (
    result.morning.sent > 0 ||
    result.morning.whatsappSent > 0 ||
    result.night.sent > 0
  ) {
    console.log(
      `[correo-rutina] ${dayKey}: rutina ${result.morning.sent} correos, ${result.morning.whatsappSent} WhatsApp, ánimo ${result.night.sent} enviados`,
    );
  }
  return result;
}
