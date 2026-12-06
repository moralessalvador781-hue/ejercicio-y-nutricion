// Pruebas de los avisos push (con la app cerrada y con la app abierta).
// Uso: npx tsx scripts/test-push.ts
// Parte A (sin base de datos): claves VAPID, resolución entorno/
// guardadas/generar, hora local por zona, avisos que tocan (agua,
// pre-ejercicio, ejercicio, colación y la fusión agua+colación),
// valores por defecto (agua 08:00–21:00, ejercicio 07:00, comidas
// 09:00/15:00/20:00) y aprendizaje de horarios de comida (sin borrar
// lo que ya se sabía).
// Parte B (con Neon, lee .env.local, por Data API porque la VM
// bloquea el puerto 5432): suscripción guardada, reclamo único (el
// mismo SQL que usan la franja y el barrido: la primera vez marca,
// la segunda ya está entregado), puerta de app abierta (el mismo SQL
// del barrido: latido reciente = app visible), sincronizar horarios,
// guardado de claves VAPID (el mismo renglón JSON que usa el
// auto-arranque) y borrado en cascada. Todo lo que inserta en la
// base se borra al final (cuenta 2, endpoint falso). El barrido
// completo (runPushSweep con envío real) no se puede correr en esta
// VM porque usa pg directo; queda pendiente verificarlo en Render
// tras el despliegue.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

let pass = 0;
let fail = 0;
function check(name: string, cond: boolean, extra = "") {
  if (cond) {
    pass++;
    console.log(`  ✓ ${name}`);
  } else {
    fail++;
    console.log(`  ✗ ${name} ${extra}`);
  }
}

console.log("A. Funciones puras");
{
  const { generateVAPIDKeys } = await import("web-push");
  const keys = generateVAPIDKeys();
  check(
    "VAPID: la pública decodifica a 65 bytes (punto P-256)",
    Buffer.from(keys.publicKey, "base64url").length === 65,
  );
  check(
    "VAPID: la privada decodifica a 32 bytes",
    Buffer.from(keys.privateKey, "base64url").length === 32,
  );
}

const push = await import("../server/src/services/push.js");
const {
  duePushReminders,
  learnMealTimesFromLogs,
  localPartsInTimezone,
  mergeLearnedMealTimes,
  resolveVapidKeys,
} = push;

{
  // Resolución de claves VAPID: entorno manda, luego guardadas,
  // si no hay ninguna hay que generar.
  const env = { publicKey: "env-pub", privateKey: "env-priv" };
  const stored = { publicKey: "stored-pub", privateKey: "stored-priv" };
  const r1 = resolveVapidKeys(env, stored);
  check(
    "VAPID: las variables de entorno mandan sobre las guardadas",
    r1?.source === "env" && r1?.pair.publicKey === "env-pub",
  );
  const r2 = resolveVapidKeys(null, stored);
  check(
    "VAPID: sin entorno, se usan las guardadas",
    r2?.source === "stored" && r2?.pair.publicKey === "stored-pub",
  );
  check(
    "VAPID: sin entorno ni guardadas, hay que generar",
    resolveVapidKeys(null, null) === null,
  );
  check(
    "VAPID: entorno a medias (solo pública) no vale",
    resolveVapidKeys({ publicKey: "solo-pub", privateKey: "" }, stored)?.source ===
      "stored",
  );
}

// 2026-12-05 14:30 UTC = 09:30 en Cancún (UTC-5).
const at0930 = new Date("2026-12-05T14:30:00Z");
{
  const p = localPartsInTimezone(at0930, "America/Cancun");
  check("Hora local Cancún: 09:30 son 570 minutos", p.minutes === 570, `(${p.minutes})`);
  check("Clave del día local: 2026-12-05", p.dayKey === "2026-12-05", `(${p.dayKey})`);
  const pMx = localPartsInTimezone(at0930, "America/Mexico_City");
  check("Hora local CDMX: 08:30 son 510 minutos", pMx.minutes === 510, `(${pMx.minutes})`);
}

const baseSub = {
  id: 1,
  accountId: 2,
  endpoint: "https://example.invalid/push-test",
  p256dh: "x",
  auth: "y",
  timezone: "America/Cancun",
  waterOn: 1,
  waterStart: "08:00",
  waterEnd: "20:00",
  waterEveryH: 2,
  exerciseOn: 1,
  exerciseTime: "07:00",
  breakfastTime: "09:00",
  lunchTime: "15:00",
  dinnerTime: "20:00",
  snackMorning: "Yogur griego natural · 6 cdas",
  snackAfternoon: "Manzana · 1 pza",
};
{
  // Agua cada 2 h desde las 8: a las 14:05 toca el de las 14:00
  // (a las 12:05 el agua se fusiona con la colación, no sale aparte).
  const due = duePushReminders(baseSub, new Date("2026-12-05T19:05:00Z"));
  check(
    "Agua 14:05: toca agua-840",
    due.some((d) => d.kind === "agua-840"),
    JSON.stringify(due.map((d) => d.kind)),
  );
  // 12:15 ya pasó la ventana de 10 minutos.
  const late = duePushReminders(baseSub, new Date("2026-12-05T17:15:00Z"));
  check("Agua 12:15: ya no toca", !late.some((d) => d.kind === "agua-720"));
  // Pre-ejercicio: 06:05 (ejercicio 07:00) toca pre-ejercicio.
  const pre = duePushReminders(baseSub, new Date("2026-12-05T11:05:00Z"));
  check(
    "Pre-ejercicio 06:05: toca pre-ejercicio",
    pre.some((d) => d.kind === "pre-ejercicio"),
  );
  check(
    "Pre-ejercicio: el cuerpo dice que falta una hora",
    pre.find((d) => d.kind === "pre-ejercicio")?.body.includes("una hora") === true,
  );
  // Ejercicio: 07:05 toca ejercicio; pre-ejercicio ya no.
  const ex = duePushReminders(baseSub, new Date("2026-12-05T12:05:00Z"));
  check("Ejercicio 07:05: toca ejercicio", ex.some((d) => d.kind === "ejercicio"));
  check(
    "Ejercicio 07:05: pre-ejercicio ya no toca",
    !ex.some((d) => d.kind === "pre-ejercicio"),
  );
  // Colación de la mañana: desayuno 9:00 y comida 15:00 -> 12:00,
  // con la colación de su dieta y el agua en el mismo aviso.
  const snack = duePushReminders(baseSub, new Date("2026-12-05T17:05:00Z"));
  const morning = snack.find((d) => d.kind === "colacion-manana");
  check("Colación 12:05: toca colacion-manana", morning !== undefined);
  check(
    "Colación: trae la colación de su dieta con cantidad",
    morning?.body.includes("Yogur griego natural · 6 cdas") === true,
    morning?.body ?? "",
  );
  check(
    "Colación: trae el agua en el mismo aviso",
    morning?.body.includes("vaso de agua") === true,
  );
  check(
    "Colación 12:05: no sale un aviso de agua aparte",
    !snack.some((d) => d.kind === "agua-720"),
    JSON.stringify(snack.map((d) => d.kind)),
  );
  // Hueco corto (desayuno 9:00, comida 11:30): no hay colación.
  const shortGap = {
    ...baseSub,
    lunchTime: "11:30",
    snackAfternoon: null,
  };
  const noSnack = duePushReminders(shortGap, new Date("2026-12-05T15:05:00Z"));
  check(
    "Hueco corto: no hay colación de la mañana",
    !noSnack.some((d) => d.kind === "colacion-manana"),
  );
  // Sin horarios de comida: no hay colación.
  const noTimes = { ...baseSub, breakfastTime: null, lunchTime: null, dinnerTime: null };
  const noSnack2 = duePushReminders(noTimes, new Date("2026-12-05T17:05:00Z"));
  check(
    "Sin horarios: no hay colación",
    !noSnack2.some((d) => d.kind.startsWith("colacion")),
  );
  // Recordatorios apagados: nada toca.
  const off = { ...baseSub, waterOn: 0, exerciseOn: 0 };
  check(
    "Todo apagado: nada toca",
    duePushReminders(off, new Date("2026-12-05T17:05:00Z")).length === 0,
  );
}
{
  // Valores por defecto de un suscriptor nuevo (agua 08:00–21:00
  // cada 2 h, ejercicio 07:00, comidas 09:00/15:00/20:00): recibe
  // avisos desde el primer día, sin configurar nada.
  const defaults = {
    ...baseSub,
    waterStart: "08:00",
    waterEnd: "21:00",
    waterEveryH: 2,
    exerciseTime: "07:00",
    breakfastTime: "09:00",
    lunchTime: "15:00",
    dinnerTime: "20:00",
  };
  // 21:05 Cancún = 02:05 UTC del día siguiente; con cada 1 h la
  // última agua es a las 21:00.
  const d1 = { ...defaults, waterEveryH: 1 };
  const late = duePushReminders(d1, new Date("2026-12-06T02:05:00Z"));
  check(
    "Por defecto: agua 21:05 toca agua-1260",
    late.some((d) => d.kind === "agua-1260"),
    JSON.stringify(late.map((d) => d.kind)),
  );
  // Con cada 2 h la última es 20:00; a las 21:05 ya no toca agua.
  const late2 = duePushReminders(defaults, new Date("2026-12-06T02:05:00Z"));
  check(
    "Por defecto cada 2 h: a las 21:05 ya no toca agua",
    !late2.some((d) => d.kind.startsWith("agua-")),
  );
  // Ejercicio 07:00 por defecto.
  const ex = duePushReminders(defaults, new Date("2026-12-05T12:05:00Z"));
  check(
    "Por defecto: ejercicio 07:05 toca ejercicio",
    ex.some((d) => d.kind === "ejercicio"),
  );
  // Colación con las horas de comida por defecto (9/15/20):
  // mañana 12:00, tarde 17:30.
  const sn = duePushReminders(defaults, new Date("2026-12-05T17:05:00Z"));
  check(
    "Por defecto: colación mañana 12:05",
    sn.some((d) => d.kind === "colacion-manana"),
  );
  const sn2 = duePushReminders(defaults, new Date("2026-12-05T22:35:00Z"));
  check(
    "Por defecto: colación tarde 17:35",
    sn2.some((d) => d.kind === "colacion-tarde"),
  );
  // Primera agua del día: 08:05 toca agua-480.
  const first = duePushReminders(defaults, new Date("2026-12-05T13:05:00Z"));
  check(
    "Por defecto: agua 08:05 toca agua-480",
    first.some((d) => d.kind === "agua-480"),
  );
}
{
  // Fusión de horarios aprendidos: lo aprendido solo sustituye lo
  // que trae valor; un hueco sin registros no borra la hora que ya
  // se sabía (ni la de por defecto).
  const cur = { breakfast: "09:00", lunch: "15:00", dinner: "20:00" };
  const none = mergeLearnedMealTimes(cur, {
    breakfast: null,
    lunch: null,
    dinner: null,
  });
  check(
    "Aprender: sin registros no borra las horas",
    JSON.stringify(none) === JSON.stringify(cur),
    JSON.stringify(none),
  );
  const some = mergeLearnedMealTimes(cur, {
    breakfast: "08:30",
    lunch: null,
    dinner: "19:30",
  });
  check(
    "Aprender: solo sustituye lo que trae valor",
    some.breakfast === "08:30" && some.lunch === "15:00" && some.dinner === "19:30",
    JSON.stringify(some),
  );
  const fresh = mergeLearnedMealTimes(
    { breakfast: null, lunch: null, dinner: null },
    { breakfast: "09:00", lunch: null, dinner: null },
  );
  check(
    "Aprender: sin horas previas, toma las aprendidas",
    fresh.breakfast === "09:00" && fresh.lunch === null,
    JSON.stringify(fresh),
  );
}
{
  // Aprendizaje: registros a las 9:05, 9:10 y 8:55 (desayuno), 15:00
  // y 15:20 (comida), 20:00 (cena), en UTC (Cancún es UTC-5).
  const logs = [
    "2026-12-01T14:05:00Z",
    "2026-12-02T14:10:00Z",
    "2026-12-03T13:55:00Z",
    "2026-12-01T20:00:00Z",
    "2026-12-02T20:20:00Z",
    "2026-12-01T01:00:00Z",
  ].map((s) => ({ createdAt: new Date(s) }));
  const learned = learnMealTimesFromLogs(logs, "America/Cancun");
  check("Aprende desayuno 09:00", learned.breakfast === "09:00", String(learned.breakfast));
  check("Aprende comida 15:30", learned.lunch === "15:30", String(learned.lunch));
  check("Aprende cena 20:00", learned.dinner === "20:00", String(learned.dinner));
  check(
    "Sin registros: todo null",
    JSON.stringify(learnMealTimesFromLogs([], "America/Cancun")) ===
      JSON.stringify({ breakfast: null, lunch: null, dinner: null }),
  );
  // Un registro de madrugada no se cuenta como comida.
  const night = learnMealTimesFromLogs(
    [{ createdAt: new Date("2026-12-01T07:30:00Z") }], // 02:30 Cancún
    "America/Cancun",
  );
  check(
    "Registro de madrugada no se cuenta",
    night.breakfast === null && night.lunch === null && night.dinner === null,
  );
}

console.log("B. Flujo contra Neon por Data API (suscripción, reclamo único)");
let dbOk = false;
let connStr = "";
try {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const envText = await readFile(path.join(root, ".env.local"), "utf8");
  for (const line of envText.split("\n")) {
    const m = line.match(/^([A-Z_]+)=(.*)$/);
    if (!m) continue;
    let v = m[2].trim();
    if (v.length >= 2 && v.startsWith('"') && v.endsWith('"')) v = v.slice(1, -1);
    if (!(m[1] in process.env)) process.env[m[1]] = v;
  }
  connStr = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL ?? "";
  if (!connStr) throw new Error("Falta DATABASE_URL en .env.local");
  dbOk = true;
} catch (err) {
  console.log(`  (sin base de datos: se salta la parte B: ${String(err)})`);
}

if (dbOk) {
  // La VM bloquea el puerto 5432: las consultas van por el Data API
  // de Neon (HTTPS), igual que el migrador y db-query.mjs.
  const u = new URL(connStr);
  const endpoint = `https://${u.hostname}/sql`;
  async function sql<T = unknown[][]>(query: string, params?: unknown[]): Promise<T> {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Neon-Connection-String": connStr,
        "Neon-Raw-Text-Output": "true",
        "Neon-Array-Mode": "true",
      },
      body: JSON.stringify(params ? { query, params } : { query }),
    });
    const text = await res.text();
    if (!res.ok) throw new Error(`Data API ${res.status}: ${text.slice(0, 500)}`);
    const data = JSON.parse(text);
    return (data.rows ?? data) as T;
  }
  const accountId = 2; // Cuenta de prueba con acceso gratis de por vida.
  const subEndpoint = `https://example.invalid/push-test-${Date.now()}`;
  const fakeSessionToken = `prueba-push-${Date.now()}`;
  const exerciseNow = (() => {
    const p = localPartsInTimezone(new Date(), "America/Cancun");
    const h = Math.floor(p.minutes / 60);
    const m = p.minutes % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  })();
  let subId = 0;
  try {
    // Suscripción guardada (ejercicio "ahora mismo" en Cancún).
    const ins = await sql<[number][]>(
      `INSERT INTO push_subscriptions
        (account_id, endpoint, p256dh, auth, timezone, water_on, water_start, water_end, water_every_h, exercise_on, exercise_time)
       VALUES ($1, $2, 'BPu7vX1x test', 'test-auth', 'America/Cancun', 0, '08:00', '20:00', 2, 1, $3)
       RETURNING id`,
      [accountId, subEndpoint, exerciseNow],
    );
    subId = ins[0][0];
    check("Suscripción guardada en la base", subId > 0);

    // Reclamo único (el mismo SQL que usan la franja y el barrido):
    // la primera vez marca, la segunda ya está entregado.
    const dayKey = localPartsInTimezone(new Date(), "America/Cancun").dayKey;
    const claim = `INSERT INTO push_sent (subscription_id, day_key, kind)
       VALUES ($1, $2, 'ejercicio')
       ON CONFLICT (subscription_id, day_key, kind) DO NOTHING
       RETURNING subscription_id`;
    const first = await sql(claim, [subId, dayKey]);
    check("Reclamo: la primera vez marca el aviso", first.length === 1);
    const second = await sql(claim, [subId, dayKey]);
    check("Reclamo: la segunda vez ya está entregado", second.length === 0);

    // Puerta de la app abierta (el mismo SQL del barrido): con un
    // latido reciente, la sesión cuenta como app visible.
    await sql(
      `INSERT INTO sessions (account_id, token, last_seen_at) VALUES ($1, $2, now())`,
      [accountId, fakeSessionToken],
    );
    const visible = await sql(
      `SELECT id FROM sessions WHERE account_id = $1 AND last_seen_at > now() - interval '3 minutes'`,
      [accountId],
    );
    check("App abierta: el latido reciente se ve", visible.length >= 1);
    await sql(`DELETE FROM sessions WHERE token = $1`, [fakeSessionToken]);
    const closed = await sql(
      `SELECT id FROM sessions WHERE account_id = $1 AND last_seen_at > now() - interval '3 minutes'`,
      [accountId],
    );
    check("App cerrada: sin latido no se ve", closed.length === 0);

    // Sincronizar horarios nuevos (lo que hace la acción al cambiar
    // los recordatorios con el push activo).
    await sql(
      `UPDATE push_subscriptions SET water_start = '07:00', water_every_h = 3, exercise_time = '18:00' WHERE id = $1`,
      [subId],
    );
    const updated = await sql<[string, number, string][]>(
      `SELECT water_start, water_every_h, exercise_time FROM push_subscriptions WHERE id = $1`,
      [subId],
    );
    check(
      "Sincronizar: guarda los horarios nuevos",
      updated[0][0] === "07:00" && String(updated[0][1]) === "3" && updated[0][2] === "18:00",
      JSON.stringify(updated[0]),
    );

    // Borrar la suscripción: las marcas se borran en cascada.
    await sql(`DELETE FROM push_subscriptions WHERE id = $1`, [subId]);
    const gone = await sql(`SELECT id FROM push_subscriptions WHERE id = $1`, [subId]);
    check("Borrar: la suscripción desaparece", gone.length === 0);
    const marks = await sql(
      `SELECT subscription_id FROM push_sent WHERE subscription_id = $1`,
      [subId],
    );
    check("Borrar: las marcas se borran en cascada", marks.length === 0);

    // Claves VAPID guardadas (el mismo renglón JSON que usa el
    // auto-arranque del servidor): se guardan una vez y se leen
    // iguales; el segundo intento no pisa el primero. La privada
    // nunca se imprime en el log.
    const { generateVAPIDKeys: genKeys } = await import("web-push");
    const vapidRow = `vapid_keys_prueba_${Date.now()}`;
    const vapidPair = genKeys();
    await sql(`INSERT INTO settings (key, value) VALUES ($1, $2) ON CONFLICT (key) DO NOTHING`, [
      vapidRow,
      JSON.stringify(vapidPair),
    ]);
    const storedVapid = await sql<[string][]>(`SELECT value FROM settings WHERE key = $1`, [
      vapidRow,
    ]);
    const parsedVapid = JSON.parse(storedVapid[0][0]) as {
      publicKey: string;
      privateKey: string;
    };
    check(
      "VAPID guardado: se lee el mismo par que se guardó",
      parsedVapid.publicKey === vapidPair.publicKey &&
        parsedVapid.privateKey === vapidPair.privateKey,
    );
    check(
      "VAPID guardado: la pública decodifica a 65 bytes",
      Buffer.from(parsedVapid.publicKey, "base64url").length === 65,
    );
    check(
      "VAPID guardado: la privada decodifica a 32 bytes",
      Buffer.from(parsedVapid.privateKey, "base64url").length === 32,
    );
    const otherPair = genKeys();
    await sql(`INSERT INTO settings (key, value) VALUES ($1, $2) ON CONFLICT (key) DO NOTHING`, [
      vapidRow,
      JSON.stringify(otherPair),
    ]);
    const storedVapid2 = await sql<[string][]>(`SELECT value FROM settings WHERE key = $1`, [
      vapidRow,
    ]);
    check(
      "VAPID guardado: el segundo intento no pisa el primero",
      (JSON.parse(storedVapid2[0][0]) as { publicKey: string }).publicKey ===
        vapidPair.publicKey,
    );
    await sql(`DELETE FROM settings WHERE key = $1`, [vapidRow]);
    const vapidGone = await sql(`SELECT key FROM settings WHERE key = $1`, [vapidRow]);
    check("VAPID guardado: la fila de prueba se borra", vapidGone.length === 0);
    subId = 0;
  } finally {
    // Limpieza: todo lo de prueba (suscripción, marcas y sesión de
    // prueba de la cuenta 2) se borra; nada de usuarios reales se toca.
    if (subId) {
      await sql(`DELETE FROM push_sent WHERE subscription_id = $1`, [subId]).catch(() => {});
      await sql(`DELETE FROM push_subscriptions WHERE id = $1`, [subId]).catch(() => {});
    }
    await sql(`DELETE FROM sessions WHERE token = $1`, [fakeSessionToken]).catch(() => {});
  }
}

console.log(`\nPruebas push: ${pass} pasaron, ${fail} fallaron.`);
if (fail > 0) process.exit(1);
