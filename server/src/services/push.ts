// Avisos push del servidor (Web Push con VAPID, gratis).
//
// El cliente suscribe el dispositivo al activar "Avisos con la app
// cerrada" (RemindersPanel) y guarda aquí sus horarios de agua y
// ejercicio con su zona horaria. El barrido (push-sweep.ts) revisa
// cada minuto qué aviso toca y lo manda aunque la app esté cerrada;
// el service worker (client/public/sw.js) lo muestra.
//
// Claves: las variables de entorno mandan si existen
// (VAPID_PUBLIC_KEY + VAPID_PRIVATE_KEY + VAPID_SUBJECT, generadas
// con `npm run vapid:keys`). Si NO están, el servidor genera un par
// P-256 una sola vez y lo guarda en la tabla settings (clave
// "vapid_keys", un solo renglón JSON) para que sobreviva a los
// reinicios y a los despliegues: sin ese guardado, un reinicio
// generaría otras claves y las suscripciones hechas con las viejas
// dejarían de servir. La clave privada NUNCA se escribe en logs,
// chat ni archivos del repo.
import { generateVAPIDKeys, sendNotification, setVapidDetails } from "web-push";
import { eq } from "drizzle-orm";

export interface VapidKeyPair {
  publicKey: string;
  privateKey: string;
}

// Horas de comida por defecto (desayuno 9, comida 15, cena 20):
// sin ellas no hay aviso de colación hasta registrar comidas 14
// días; con ellas la colación funciona desde el primer día.
export const DEFAULT_MEAL_TIMES = {
  breakfast: "09:00",
  lunch: "15:00",
  dinner: "20:00",
} as const;

const VAPID_SETTINGS_KEY = "vapid_keys";
const VAPID_SUBJECT_FALLBACK = "mailto:moralessalvador781@gmail.com";

let cachedVapid: {
  publicKey: string;
  privateKey: string;
  subject: string;
} | null = null;
let vapidDetailsSet = false;

function readEnvVapidKeys(): VapidKeyPair | null {
  const pub = (process.env.VAPID_PUBLIC_KEY ?? "").trim();
  const priv = (process.env.VAPID_PRIVATE_KEY ?? "").trim();
  // Las dos o ninguna: mezclar la pública de un lado con la privada
  // de otro rompería todas las suscripciones.
  if (!pub || !priv) return null;
  return { publicKey: pub, privateKey: priv };
}

function vapidSubject(): string {
  return (process.env.VAPID_SUBJECT ?? "").trim() || VAPID_SUBJECT_FALLBACK;
}

// Decisión pura (probable en tests): variables de entorno primero,
// luego las guardadas; si no hay ninguna, hay que generar.
export function resolveVapidKeys(
  env: VapidKeyPair | null,
  stored: VapidKeyPair | null,
): { pair: VapidKeyPair; source: "env" | "stored" } | null {
  // Un par vale solo con las dos claves: un entorno a medias (o un
  // renglón guardado corrupto) no vale y se pasa al siguiente.
  if (env?.publicKey && env?.privateKey) return { pair: env, source: "env" };
  if (stored?.publicKey && stored?.privateKey)
    return { pair: stored, source: "stored" };
  return null;
}

async function loadStoredVapidKeys(): Promise<VapidKeyPair | null> {
  try {
    // Importación dinámica: importar este módulo no exige base de
    // datos (las pruebas puras corren sin ella); solo el arranque
    // de claves toca la base.
    const { db, schema } = await import("../db.js");
    const rows = await db
      .select()
      .from(schema.settings)
      .where(eq(schema.settings.key, VAPID_SETTINGS_KEY))
      .limit(1);
    const raw = rows[0]?.value ?? "";
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<VapidKeyPair>;
    if (
      typeof parsed.publicKey !== "string" ||
      typeof parsed.privateKey !== "string" ||
      !parsed.publicKey ||
      !parsed.privateKey
    ) {
      return null;
    }
    return { publicKey: parsed.publicKey, privateKey: parsed.privateKey };
  } catch {
    // Sin tabla settings (migración 0010 sin aplicar) o sin base:
    // no hay claves guardadas; no se rompe nada.
    return null;
  }
}

async function storeVapidKeys(pair: VapidKeyPair): Promise<boolean> {
  try {
    const { db, schema } = await import("../db.js");
    // Un solo renglón JSON: el par entra (o no) entero, nunca
    // mezclado con el de otro proceso que guardara a la vez.
    await db
      .insert(schema.settings)
      .values({ key: VAPID_SETTINGS_KEY, value: JSON.stringify(pair) })
      .onConflictDoNothing();
    // Si otro proceso guardó primero, quedan las suyas: se leen.
    return (await loadStoredVapidKeys()) !== null;
  } catch (err) {
    console.error("[push] No se pudieron guardar las claves VAPID:", err);
    return false;
  }
}

// Claves VAPID efectivas: entorno, guardadas o generadas una vez y
// guardadas. Devuelve null solo si no hay claves ni se pudieron
// guardar (entonces no se manda ningún aviso y se dice en el log).
export async function getVapidKeys(): Promise<{
  publicKey: string;
  privateKey: string;
  subject: string;
} | null> {
  if (cachedVapid) return cachedVapid;
  const env = readEnvVapidKeys();
  const stored = env ? null : await loadStoredVapidKeys();
  const resolved = resolveVapidKeys(env, stored);
  let pair: VapidKeyPair | null = resolved?.pair ?? null;
  if (!pair) {
    // Generar una sola vez y guardar ANTES de usar: si el guardado
    // falla, NO se usan las claves nuevas (un reinicio generaría
    // otras y las suscripciones hechas con estas dejarían de servir).
    const fresh = generateVAPIDKeys();
    const saved = await storeVapidKeys(fresh);
    if (!saved) {
      console.error("[push] Sin claves VAPID guardadas: no se mandan avisos.");
      return null;
    }
    pair = (await loadStoredVapidKeys()) ?? fresh;
  }
  const keys = { ...pair, subject: vapidSubject() };
  if (!vapidDetailsSet) {
    try {
      setVapidDetails(keys.subject, keys.publicKey, keys.privateKey);
      vapidDetailsSet = true;
    } catch (err) {
      console.error("[push] Claves VAPID no válidas:", err);
      return null;
    }
  }
  cachedVapid = keys;
  return keys;
}

export async function getVapidPublicKey(): Promise<string | null> {
  const keys = await getVapidKeys();
  return keys ? keys.publicKey : null;
}

async function ensureVapid(): Promise<boolean> {
  return (await getVapidKeys()) !== null;
}

export interface PushSubscriptionRow {
  id: number;
  accountId: number;
  endpoint: string;
  p256dh: string;
  auth: string;
  timezone: string;
  waterOn: number;
  waterStart: string;
  waterEnd: string;
  waterEveryH: number;
  exerciseOn: number;
  exerciseTime: string;
  breakfastTime: string | null;
  lunchTime: string | null;
  dinnerTime: string | null;
  snackMorning: string | null;
  snackAfternoon: string | null;
}

export interface DueReminder {
  kind: string; // "agua-<minutos>" | "pre-ejercicio" | "ejercicio" | "colacion-manana" | "colacion-tarde"
  title: string;
  body: string;
}

// Ventana de gracia: si Render se durmió y el pinger lo despierta
// unos minutos tarde, el aviso sale igual (hasta 10 minutos después
// de su hora). push_sent evita que salga dos veces el mismo día.
export const PUSH_GRACE_MINUTES = 10;

// Manda un aviso a una suscripción. Devuelve "sent" si llegó al
// servicio push, "gone" si el navegador ya no acepta esa suscripción
// (404/410: hay que borrarla) y "error" en cualquier otro fallo
// (no se borra: puede ser un fallo temporal de red).
export async function sendPushToSubscription(
  sub: Pick<PushSubscriptionRow, "endpoint" | "p256dh" | "auth">,
  payload: { title: string; body: string; url?: string },
): Promise<"sent" | "gone" | "error"> {
  if (!(await ensureVapid())) {
    console.warn("[push] Sin claves VAPID: no se manda el aviso.");
    return "error";
  }
  try {
    await sendNotification(
      { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } },
      JSON.stringify(payload),
      { TTL: 60 * 60 },
    );
    return "sent";
  } catch (err) {
    const status = (err as { statusCode?: number })?.statusCode;
    if (status === 404 || status === 410) return "gone";
    console.error("[push] No se pudo mandar el aviso:", err);
    return "error";
  }
}

// Hora local de un instante en una zona horaria (IANA): minutos
// desde medianoche y la fecha local "AAAA-MM-DD" para la clave del
// día. Sin Intl no se puede saber la hora local del usuario.
export function localPartsInTimezone(
  now: Date,
  timezone: string,
): { minutes: number; dayKey: string } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).formatToParts(now);
  const get = (type: string) =>
    parts.find((p) => p.type === type)?.value ?? "00";
  const hour = Number(get("hour")) % 24;
  const minute = Number(get("minute"));
  return {
    minutes: hour * 60 + minute,
    dayKey: `${get("year")}-${get("month")}-${get("day")}`,
  };
}

function toMin(t: string): number {
  const [h = 0, m = 0] = t.split(":").map(Number);
  return h * 60 + m;
}

function toHHMM(minutes: number): string {
  const h = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

// Las horas de agua del día: desde waterStart hasta waterEnd, cada
// waterEveryH horas. Misma regla que el cliente (waterMinutes en
// App.tsx): si cambian los horarios, cambian los avisos.
export function waterMinutesFor(sub: PushSubscriptionRow): number[] {
  const out: number[] = [];
  const step = Math.max(1, sub.waterEveryH) * 60;
  for (let t = toMin(sub.waterStart); t <= toMin(sub.waterEnd); t += step) {
    out.push(t);
  }
  return out;
}

// Punto medio entre dos comidas, redondeado a la media hora: a esa
// hora va la colación. Si el hueco es menor de 3 horas no hay
// colación (las comidas ya están pegadas). Ej.: desayuno 9:00 y
// comida 15:00 -> colación a las 12:00.
function snackMidpoint(a: string, b: string): number | null {
  const gap = toMin(b) - toMin(a);
  if (gap < 180) return null;
  return Math.round((toMin(a) + toMin(b)) / 2 / 30) * 30;
}

// Qué avisos tocan AHORA para esta suscripción: los que cayeron en
// los últimos PUSH_GRACE_MINUTES minutos y todavía no se mandaron
// hoy (eso lo revisa el barrido con push_sent). Si el recordatorio
// está apagado, no toca nada.
//  - Agua: cada waterEveryH horas entre waterStart y waterEnd.
//  - Pre-ejercicio: una hora antes de la hora de ejercicio.
//  - Ejercicio: a la hora de ejercicio.
//  - Colación: en el punto medio entre desayuno y comida, y entre
//    comida y cena (solo si se conocen esos horarios). El cuerpo trae
//    agua + la colación de su propio plan de dieta, con su cantidad;
//    si su plan no trae colación en ese hueco, solo agua.
// Si la colación cae en el mismo minuto que un aviso de agua, sale
// un solo aviso (el de la colación, que ya incluye el agua).
export function duePushReminders(
  sub: PushSubscriptionRow,
  now: Date,
): DueReminder[] {
  const { minutes } = localPartsInTimezone(now, sub.timezone);
  const due: DueReminder[] = [];
  const inWindow = (t: number) => {
    const late = minutes - t;
    return late >= 0 && late < PUSH_GRACE_MINUTES;
  };
  if (sub.waterOn === 1) {
    for (const t of waterMinutesFor(sub)) {
      if (inWindow(t)) {
        due.push({
          kind: `agua-${t}`,
          title: "Ejercicio y Nutrición",
          body: "Es hora de tomar agua: un vaso ahora te ayuda a rendir mejor en el día.",
        });
      }
    }
  }
  if (sub.exerciseOn === 1) {
    const exMin = toMin(sub.exerciseTime);
    if (inWindow(exMin - 60)) {
      due.push({
        kind: "pre-ejercicio",
        title: "Ejercicio y Nutrición",
        body: "Tu hora de entrenar está cerca: en una hora te toca. Prepárate.",
      });
    }
    if (inWindow(exMin)) {
      due.push({
        kind: "ejercicio",
        title: "Ejercicio y Nutrición",
        body: "Es tu hora de ejercitarte: revisa tu rutina de hoy y a moverte.",
      });
    }
  }
  // Colación entre comidas: solo si los avisos de agua están
  // encendidos (la colación llega junto con el vaso de agua).
  if (sub.waterOn !== 1) return due;
  const snackSlots: {
    kind: string;
    label: string;
    from: string | null;
    to: string | null;
    snack: string | null;
  }[] = [
    {
      kind: "colacion-manana",
      label: "colación de media mañana",
      from: sub.breakfastTime,
      to: sub.lunchTime,
      snack: sub.snackMorning,
    },
    {
      kind: "colacion-tarde",
      label: "colación de la tarde",
      from: sub.lunchTime,
      to: sub.dinnerTime,
      snack: sub.snackAfternoon,
    },
  ];
  for (const slot of snackSlots) {
    if (!slot.from || !slot.to) continue;
    const mid = snackMidpoint(slot.from, slot.to);
    if (mid === null || !inWindow(mid)) continue;
    // Si el agua toca en este mismo minuto, la colación la absorbe.
    const waterIdx = due.findIndex((d) => d.kind === `agua-${mid}`);
    if (waterIdx >= 0) due.splice(waterIdx, 1);
    due.push({
      kind: slot.kind,
      title: "Ejercicio y Nutrición",
      body: slot.snack
        ? `Tómate un vaso de agua. Para tu ${slot.label}: ${slot.snack}.`
        : "Tómate un vaso de agua: un vaso ahora te ayuda a rendir mejor en el día.",
    });
  }
  return due;
}

// Fusión pura (probable en tests): lo aprendido solo sustituye lo
// que ya se sabía cuando trae valor; un hueco sin registros en los
// últimos 14 días NO borra la hora que ya se tenía (ni la de por
// defecto). Antes, un periodo sin registrar comidas ponía las tres
// horas en NULL y la colación dejaba de salir.
export function mergeLearnedMealTimes(
  current: { breakfast: string | null; lunch: string | null; dinner: string | null },
  learned: { breakfast: string | null; lunch: string | null; dinner: string | null },
): { breakfast: string | null; lunch: string | null; dinner: string | null } {
  return {
    breakfast: learned.breakfast ?? current.breakfast,
    lunch: learned.lunch ?? current.lunch,
    dinner: learned.dinner ?? current.dinner,
  };
}

// Aprende los horarios de comida de la hora en que la persona
// registra cada comida (foto de comida / registro diario, últimos 14
// días). Por hueco se toma la mediana de las horas registradas y se
// redondea a la media hora. Hace falta al menos un registro en el
// hueco; con un solo registro, esa hora es la aprendida.
// Huecos por hora local: desayuno 5:00–10:59, comida 11:00–16:59,
// cena 17:00–23:59. Lo de la madrugada no se cuenta (es colación
// nocturna, no comida).
export function learnMealTimesFromLogs(
  logs: { createdAt: Date }[],
  timezone: string,
): { breakfast: string | null; lunch: string | null; dinner: string | null } {
  const buckets: { breakfast: number[]; lunch: number[]; dinner: number[] } = {
    breakfast: [],
    lunch: [],
    dinner: [],
  };
  for (const log of logs) {
    const { minutes } = localPartsInTimezone(log.createdAt, timezone);
    if (minutes >= 5 * 60 && minutes < 11 * 60) buckets.breakfast.push(minutes);
    else if (minutes >= 11 * 60 && minutes < 17 * 60) buckets.lunch.push(minutes);
    else if (minutes >= 17 * 60 && minutes < 24 * 60) buckets.dinner.push(minutes);
  }
  const median = (xs: number[]): string | null => {
    if (xs.length === 0) return null;
    const sorted = [...xs].sort((a, b) => a - b);
    const mid = sorted[Math.floor(sorted.length / 2)];
    return toHHMM(Math.round(mid / 30) * 30);
  };
  return {
    breakfast: median(buckets.breakfast),
    lunch: median(buckets.lunch),
    dinner: median(buckets.dinner),
  };
}
