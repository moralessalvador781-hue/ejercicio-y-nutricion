// Barrido de avisos push: cada minuto revisa qué recordatorio toca
// para cada dispositivo suscrito y lo manda aunque la app esté
// cerrada. Se programa dentro del proceso al arrancar (index.ts) y
// también corre con el pinger externo (GET /api/cron/sweep), para
// que los avisos salgan aunque Render se haya dormido.
//
// Reglas:
//  - Solo se avisa a cuentas con acceso activo (membresía vigente,
//    gratis de por vida o gym activo): si se le acabó el acceso, no
//    se le insiste.
//  - Un solo aviso por evento: si la app está abierta y visible, el
//    vigilante dentro de la app ya muestra la franja y el push NO se
//    manda (y NO se marca como entregado: la franja lo marca cuando
//    se muestra; si cierra la app sin verla, el push sale dentro de
//    la ventana de gracia). Tanto el push como la franja marcan el
//    aviso en push_sent: un aviso sale una sola vez por día y horario.
//  - Si el navegador rechaza la suscripción (404/410), se borra:
//    ese dispositivo ya no recibe avisos.
//  - Sin claves VAPID, no se manda nada (el log lo dice, sin romper
//    el resto del barrido de pagos).
//  - Los horarios de comida se aprenden de la hora en que la persona
//    registra cada comida (últimos 14 días) y se guardan en la
//    suscripción: con ellos salen los avisos de colación entre
//    comidas.
import { and, desc, eq, gt, gte, isNull, lte } from "drizzle-orm";
import { db, schema } from "./db.js";
import { membershipOutFor } from "./core.js";
import {
  duePushReminders,
  getVapidKeys,
  learnMealTimesFromLogs,
  localPartsInTimezone,
  mergeLearnedMealTimes,
  sendPushToSubscription,
  type PushSubscriptionRow,
} from "./services/push.js";
import { stepsCalories } from "./services/connect.js";

export interface PushSweepResult {
  checked: number;
  due: number;
  sent: number;
  skippedAppOpen: number;
  gone: number;
  skippedNoAccess: number;
  vapidConfigured: boolean;
  chefDue: number;
  chefSent: number;
  chefSkipped: number;
}

// La app está abierta y visible si hay un latido de presencia
// reciente (el cliente late cada 60 s solo con la página visible).
// Margen de 3 minutos por si el latido viene con retraso.
const APP_OPEN_MINUTES = 3;

async function isAppOpen(accountId: number, now: Date): Promise<boolean> {
  const cutoff = new Date(now.getTime() - APP_OPEN_MINUTES * 60 * 1000);
  const rows = await db
    .select({ id: schema.sessions.id })
    .from(schema.sessions)
    .where(
      and(
        eq(schema.sessions.accountId, accountId),
        gt(schema.sessions.lastSeenAt, cutoff),
      ),
    )
    .limit(1);
  return rows.length > 0;
}

export async function runPushSweep(now = new Date()): Promise<PushSweepResult> {
  const result: PushSweepResult = {
    checked: 0,
    due: 0,
    sent: 0,
    skippedAppOpen: 0,
    gone: 0,
    skippedNoAccess: 0,
    vapidConfigured: (await getVapidKeys()) !== null,
    chefDue: 0,
    chefSent: 0,
    chefSkipped: 0,
  };
  if (!result.vapidConfigured) return result;
  const subs = await db.select().from(schema.pushSubscriptions);
  for (const row of subs) {
    result.checked++;
    // Solo cuentas con acceso activo.
    let active = false;
    try {
      const out = await membershipOutFor(row.accountId);
      active = out.active;
    } catch (err) {
      console.error("[push-sweep] No se pudo revisar el acceso:", err);
    }
    if (!active) {
      result.skippedNoAccess++;
      continue;
    }
    // Horarios de comida aprendidos de sus registros (últimos 14
    // días): se guardan en la suscripción para los avisos de
    // colación; si cambian, se actualizan solos.
    try {
      const since = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);
      const logs = await db
        .select({ createdAt: schema.foodLogs.createdAt })
        .from(schema.foodLogs)
        .where(
          and(
            eq(schema.foodLogs.accountId, row.accountId),
            gte(schema.foodLogs.createdAt, since),
          ),
        )
        .orderBy(desc(schema.foodLogs.createdAt))
        .limit(200);
      const learned = learnMealTimesFromLogs(
        logs.map((l) => ({ createdAt: l.createdAt })),
        row.timezone,
      );
      // Lo aprendido solo sustituye lo que trae valor: un hueco sin
      // registros no borra la hora que ya se sabía (ni la de por
      // defecto), o la colación dejaría de salir.
      const merged = mergeLearnedMealTimes(
        {
          breakfast: row.breakfastTime,
          lunch: row.lunchTime,
          dinner: row.dinnerTime,
        },
        learned,
      );
      if (
        merged.breakfast !== row.breakfastTime ||
        merged.lunch !== row.lunchTime ||
        merged.dinner !== row.dinnerTime
      ) {
        await db
          .update(schema.pushSubscriptions)
          .set({
            breakfastTime: merged.breakfast,
            lunchTime: merged.lunch,
            dinnerTime: merged.dinner,
            updatedAt: now,
          })
          .where(eq(schema.pushSubscriptions.id, row.id));
        row.breakfastTime = merged.breakfast;
        row.lunchTime = merged.lunch;
        row.dinnerTime = merged.dinner;
      }
    } catch (err) {
      console.error("[push-sweep] No se pudieron aprender los horarios:", err);
    }
    const sub: PushSubscriptionRow = {
      id: row.id,
      accountId: row.accountId,
      endpoint: row.endpoint,
      p256dh: row.p256dh,
      auth: row.auth,
      timezone: row.timezone,
      waterOn: row.waterOn,
      waterStart: row.waterStart,
      waterEnd: row.waterEnd,
      waterEveryH: row.waterEveryH,
      exerciseOn: row.exerciseOn,
      exerciseTime: row.exerciseTime,
      breakfastTime: row.breakfastTime,
      lunchTime: row.lunchTime,
      dinnerTime: row.dinnerTime,
      snackMorning: row.snackMorning,
      snackAfternoon: row.snackAfternoon,
    };
    const { dayKey } = localPartsInTimezone(now, sub.timezone);
    const due = duePushReminders(sub, now);
    if (due.length === 0) continue;
    result.due += due.length;
    // App abierta y visible: la franja dentro de la app ya avisa (o
    // avisará en segundos: el vigilante revisa cada 30 s). NO se
    // marca como entregado aquí: antes el barrido reclamaba el aviso
    // y la franja ya no salía si el tick del barrido ganaba la
    // carrera, así que el aviso se perdía sin franja ni push. La
    // franja marca el aviso cuando se muestra; si cierra la app sin
    // verla, el push sale dentro de la ventana de gracia.
    let appOpen = false;
    try {
      appOpen = await isAppOpen(row.accountId, now);
    } catch (err) {
      console.error("[push-sweep] No se pudo revisar si la app está abierta:", err);
    }
    if (appOpen) {
      result.skippedAppOpen += due.length;
      continue;
    }
    for (const reminder of due) {
      const claimed = await db
        .insert(schema.pushSent)
        .values({ subscriptionId: sub.id, kind: reminder.kind, dayKey })
        .onConflictDoNothing()
        .returning({ id: schema.pushSent.id });
      if (claimed.length === 0) continue;
      const status = await sendPushToSubscription(sub, {
        title: reminder.title,
        body: reminder.body,
        url: "/",
      });
      if (status === "sent") {
        result.sent++;
      } else if (status === "gone") {
        result.gone++;
        await db
          .delete(schema.pushSubscriptions)
          .where(eq(schema.pushSubscriptions.id, sub.id));
        console.log(`[push-sweep] Suscripción ${sub.id} ya no válida: borrada.`);
      } else {
        // Fallo temporal: liberar la marca para reintentarlo en el
        // siguiente minuto, dentro de la ventana de gracia.
        await db
          .delete(schema.pushSent)
          .where(eq(schema.pushSent.id, claimed[0].id));
      }
    }
  }
  // Avisos "tu platillo ya está listo" del chef virtual: los que
  // ya llegaron a su hora y no se han mandado ni cancelado. Solo se
  // manda el push si la app está cerrada: con la app abierta, la
  // franja dentro de la app ya avisó y solo se marca como
  // entregado. Sin suscripción no hay a quién avisar: se marca
  // igual para no reintentarlo (el temporizador ya terminó).
  const chefDue = await db
    .select()
    .from(schema.chefReadyNotices)
    .where(
      and(
        lte(schema.chefReadyNotices.readyAt, now),
        isNull(schema.chefReadyNotices.sentAt),
        isNull(schema.chefReadyNotices.cancelledAt),
      ),
    );
  for (const notice of chefDue) {
    result.chefDue++;
    const markDone = async () => {
      await db
        .update(schema.chefReadyNotices)
        .set({ sentAt: now })
        .where(eq(schema.chefReadyNotices.id, notice.id));
    };
    let active = false;
    try {
      const out = await membershipOutFor(notice.accountId);
      active = out.active;
    } catch (err) {
      console.error("[push-sweep] No se pudo revisar el acceso (chef):", err);
    }
    if (!active) {
      result.chefSkipped++;
      await markDone();
      continue;
    }
    let appOpen = false;
    try {
      appOpen = await isAppOpen(notice.accountId, now);
    } catch (err) {
      console.error("[push-sweep] No se pudo revisar si la app está abierta (chef):", err);
    }
    if (appOpen) {
      result.chefSkipped++;
      await markDone();
      continue;
    }
    const subs = await db
      .select()
      .from(schema.pushSubscriptions)
      .where(eq(schema.pushSubscriptions.accountId, notice.accountId));
    if (subs.length === 0) {
      result.chefSkipped++;
      await markDone();
      continue;
    }
    let sentAny = false;
    for (const row of subs) {
      const status = await sendPushToSubscription(
        { endpoint: row.endpoint, p256dh: row.p256dh, auth: row.auth },
        {
          title: "Ejercicio y Nutrición",
          body: `Tu platillo ya está listo: ${notice.dishName}.`,
          url: "/",
        },
      );
      if (status === "sent") {
        sentAny = true;
      } else if (status === "gone") {
        result.gone++;
        await db
          .delete(schema.pushSubscriptions)
          .where(eq(schema.pushSubscriptions.id, row.id));
        console.log(`[push-sweep] Suscripción ${row.id} ya no válida: borrada.`);
      }
    }
    await markDone();
    if (sentAny) result.chefSent++;
    else result.chefSkipped++;
  }
  // Avisos «ayuno completado»: ayunos en curso que ya llegaron a
  // su hora meta y no se han avisado. Con la app abierta el
  // temporizador ya lo muestra: solo se marca. Si la tabla aún no
  // existe (nadie ha empezado un ayuno), no pasa nada.
  try {
    const fastingDue = await db
      .select()
      .from(schema.fastingSessions)
      .where(
        and(
          lte(schema.fastingSessions.endsAt, now),
          isNull(schema.fastingSessions.endedAt),
          isNull(schema.fastingSessions.notifiedAt),
        ),
      );
    for (const session of fastingDue) {
      const markNotified = async () => {
        await db
          .update(schema.fastingSessions)
          .set({ notifiedAt: now, completed: 1 })
          .where(eq(schema.fastingSessions.id, session.id));
      };
      let active = false;
      try {
        const out = await membershipOutFor(session.accountId);
        active = out.active;
      } catch (err) {
        console.error("[push-sweep] No se pudo revisar el acceso (ayuno):", err);
      }
      if (!active) {
        await markNotified();
        continue;
      }
      let appOpen = false;
      try {
        appOpen = await isAppOpen(session.accountId, now);
      } catch (err) {
        console.error("[push-sweep] No se pudo revisar si la app está abierta (ayuno):", err);
      }
      if (appOpen) {
        await markNotified();
        continue;
      }
      const subs = await db
        .select()
        .from(schema.pushSubscriptions)
        .where(eq(schema.pushSubscriptions.accountId, session.accountId));
      let sentAny = false;
      for (const row of subs) {
        const status = await sendPushToSubscription(
          { endpoint: row.endpoint, p256dh: row.p256dh, auth: row.auth },
          {
            title: "Ejercicio y Nutrición",
            body: `¡Ayuno completado! Cumpliste tu plan ${session.plan}. Ya puedes comer.`,
            url: "/",
          },
        );
        if (status === "sent") {
          sentAny = true;
        } else if (status === "gone") {
          result.gone++;
          await db
            .delete(schema.pushSubscriptions)
            .where(eq(schema.pushSubscriptions.id, row.id));
        }
      }
      await markNotified();
      if (sentAny) result.sent++;
    }
  } catch (err) {
    console.error("[push-sweep] Avisos de ayuno:", err);
  }
  // Avisos de pasos (0024): a las 20:00 «te faltan X pasos» si no
  // llegó a su meta, y a las 21:30 el resumen del día. Salen por
  // push al teléfono; si el reloj recibe los avisos del teléfono,
  // también le llegan. Una sola vez por día (push_sent).
  try {
    const allSubs = await db.select().from(schema.pushSubscriptions);
    for (const row of allSubs) {
      const { minutes, dayKey } = localPartsInTimezone(now, row.timezone);
      const inWindow = (start: number) =>
        minutes >= start && minutes < start + 10;
      const kind = inWindow(20 * 60)
        ? "pasos-faltan"
        : inWindow(21 * 60 + 30)
          ? "pasos-resumen"
          : null;
      if (!kind) continue;
      let active = false;
      try {
        active = (await membershipOutFor(row.accountId)).active;
      } catch (err) {
        console.error("[push-sweep] Acceso (pasos):", err);
      }
      if (!active) continue;
      const settings = await db
        .select()
        .from(schema.stepSettings)
        .where(eq(schema.stepSettings.accountId, row.accountId))
        .limit(1);
      if ((settings[0]?.remindersOn ?? 1) !== 1) continue;
      const goal = settings[0]?.goal ?? 8000;
      const dayRows = await db
        .select()
        .from(schema.stepDays)
        .where(
          and(
            eq(schema.stepDays.accountId, row.accountId),
            eq(schema.stepDays.date, dayKey),
          ),
        )
        .limit(1);
      const steps = dayRows[0]?.steps ?? 0;
      let title: string;
      let body: string;
      if (kind === "pasos-faltan") {
        if (steps >= goal) continue;
        title = "Tus pasos de hoy 👟";
        body = `Te faltan ${(goal - steps).toLocaleString("es-MX")} pasos para tu meta de ${goal.toLocaleString("es-MX")}. Una caminata corta y llegas.`;
      } else {
        const food = await db
          .select({ calories: schema.foodLogs.calories })
          .from(schema.foodLogs)
          .where(
            and(
              eq(schema.foodLogs.accountId, row.accountId),
              eq(schema.foodLogs.date, dayKey),
            ),
          );
        const consumed = food.reduce((s, r) => s + (r.calories ?? 0), 0);
        const prof = await db
          .select({ weightKg: schema.profiles.weightKg })
          .from(schema.profiles)
          .where(eq(schema.profiles.accountId, row.accountId))
          .limit(1);
        const burned = stepsCalories(steps, prof[0]?.weightKg ?? 70);
        title = "Resumen de tu día 🌙";
        body = `${steps.toLocaleString("es-MX")} pasos · comiste ${consumed.toLocaleString("es-MX")} kcal · quemaste unas ${burned.toLocaleString("es-MX")} kcal caminando.`;
      }
      const claimed = await db
        .insert(schema.pushSent)
        .values({ subscriptionId: row.id, kind, dayKey })
        .onConflictDoNothing()
        .returning({ id: schema.pushSent.id });
      if (claimed.length === 0) continue;
      const status = await sendPushToSubscription(row, {
        title,
        body,
        url: "/",
      });
      if (status === "sent") {
        result.sent++;
      } else if (status === "gone") {
        result.gone++;
        await db
          .delete(schema.pushSubscriptions)
          .where(eq(schema.pushSubscriptions.id, row.id));
      } else {
        await db
          .delete(schema.pushSent)
          .where(eq(schema.pushSent.id, claimed[0].id));
      }
    }
  } catch (err) {
    console.error("[push-sweep] Avisos de pasos:", err);
  }
  if (result.sent || result.gone || result.chefSent) {
    console.log(
      `[push-sweep] Avisos enviados: ${result.sent}, suscripciones borradas: ${result.gone}, avisos del chef: ${result.chefSent}.`,
    );
  }
  return result;
}

export function startPushSweep(): void {
  const ONE_MINUTE = 60 * 1000;
  // Primera corrida a los 30 s de arrancar y luego cada minuto.
  setTimeout(() => void runPushSweep().catch((e) => console.error("[push-sweep]", e)), 30 * 1000);
  setInterval(() => void runPushSweep().catch((e) => console.error("[push-sweep]", e)), ONE_MINUTE);
  console.log("[push-sweep] Avisos push cada minuto: activo.");
}
