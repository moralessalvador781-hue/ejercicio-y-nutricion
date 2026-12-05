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
//    manda (se marca como entregado para que no salga tarde). Tanto
//    el push como la franja marcan el aviso en push_sent: un aviso
//    sale una sola vez por día y horario.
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
import { duePushReminders, getVapidPublicKey, learnMealTimesFromLogs, localPartsInTimezone, sendPushToSubscription, } from "./services/push.js";
// La app está abierta y visible si hay un latido de presencia
// reciente (el cliente late cada 60 s solo con la página visible).
// Margen de 3 minutos por si el latido viene con retraso.
const APP_OPEN_MINUTES = 3;
async function isAppOpen(accountId, now) {
    const cutoff = new Date(now.getTime() - APP_OPEN_MINUTES * 60 * 1000);
    const rows = await db
        .select({ id: schema.sessions.id })
        .from(schema.sessions)
        .where(and(eq(schema.sessions.accountId, accountId), gt(schema.sessions.lastSeenAt, cutoff)))
        .limit(1);
    return rows.length > 0;
}
export async function runPushSweep(now = new Date()) {
    const result = {
        checked: 0,
        due: 0,
        sent: 0,
        skippedAppOpen: 0,
        gone: 0,
        skippedNoAccess: 0,
        vapidConfigured: getVapidPublicKey() !== null,
        chefDue: 0,
        chefSent: 0,
        chefSkipped: 0,
    };
    if (!result.vapidConfigured)
        return result;
    const subs = await db.select().from(schema.pushSubscriptions);
    for (const row of subs) {
        result.checked++;
        // Solo cuentas con acceso activo.
        let active = false;
        try {
            const out = await membershipOutFor(row.accountId);
            active = out.active;
        }
        catch (err) {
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
                .where(and(eq(schema.foodLogs.accountId, row.accountId), gte(schema.foodLogs.createdAt, since)))
                .orderBy(desc(schema.foodLogs.createdAt))
                .limit(200);
            const learned = learnMealTimesFromLogs(logs.map((l) => ({ createdAt: l.createdAt })), row.timezone);
            if (learned.breakfast !== row.breakfastTime ||
                learned.lunch !== row.lunchTime ||
                learned.dinner !== row.dinnerTime) {
                await db
                    .update(schema.pushSubscriptions)
                    .set({
                    breakfastTime: learned.breakfast,
                    lunchTime: learned.lunch,
                    dinnerTime: learned.dinner,
                    updatedAt: now,
                })
                    .where(eq(schema.pushSubscriptions.id, row.id));
                row.breakfastTime = learned.breakfast;
                row.lunchTime = learned.lunch;
                row.dinnerTime = learned.dinner;
            }
        }
        catch (err) {
            console.error("[push-sweep] No se pudieron aprender los horarios:", err);
        }
        const sub = {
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
        if (due.length === 0)
            continue;
        result.due += due.length;
        // App abierta y visible: la franja dentro de la app ya avisa;
        // el push no se manda. Se marca como entregado para que no salga
        // tarde si cierra la app dentro de la ventana de gracia.
        let appOpen = false;
        try {
            appOpen = await isAppOpen(row.accountId, now);
        }
        catch (err) {
            console.error("[push-sweep] No se pudo revisar si la app está abierta:", err);
        }
        for (const reminder of due) {
            const claimed = await db
                .insert(schema.pushSent)
                .values({ subscriptionId: sub.id, kind: reminder.kind, dayKey })
                .onConflictDoNothing()
                .returning({ id: schema.pushSent.id });
            if (claimed.length === 0)
                continue;
            if (appOpen) {
                result.skippedAppOpen++;
                continue;
            }
            const status = await sendPushToSubscription(sub, {
                title: reminder.title,
                body: reminder.body,
                url: "/",
            });
            if (status === "sent") {
                result.sent++;
            }
            else if (status === "gone") {
                result.gone++;
                await db
                    .delete(schema.pushSubscriptions)
                    .where(eq(schema.pushSubscriptions.id, sub.id));
                console.log(`[push-sweep] Suscripción ${sub.id} ya no válida: borrada.`);
            }
            else {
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
        .where(and(lte(schema.chefReadyNotices.readyAt, now), isNull(schema.chefReadyNotices.sentAt), isNull(schema.chefReadyNotices.cancelledAt)));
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
        }
        catch (err) {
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
        }
        catch (err) {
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
            const status = await sendPushToSubscription({ endpoint: row.endpoint, p256dh: row.p256dh, auth: row.auth }, {
                title: "Ejercicio y Nutrición",
                body: `Tu platillo ya está listo: ${notice.dishName}.`,
                url: "/",
            });
            if (status === "sent") {
                sentAny = true;
            }
            else if (status === "gone") {
                result.gone++;
                await db
                    .delete(schema.pushSubscriptions)
                    .where(eq(schema.pushSubscriptions.id, row.id));
                console.log(`[push-sweep] Suscripción ${row.id} ya no válida: borrada.`);
            }
        }
        await markDone();
        if (sentAny)
            result.chefSent++;
        else
            result.chefSkipped++;
    }
    if (result.sent || result.gone || result.chefSent) {
        console.log(`[push-sweep] Avisos enviados: ${result.sent}, suscripciones borradas: ${result.gone}, avisos del chef: ${result.chefSent}.`);
    }
    return result;
}
export function startPushSweep() {
    const ONE_MINUTE = 60 * 1000;
    // Primera corrida a los 30 s de arrancar y luego cada minuto.
    setTimeout(() => void runPushSweep().catch((e) => console.error("[push-sweep]", e)), 30 * 1000);
    setInterval(() => void runPushSweep().catch((e) => console.error("[push-sweep]", e)), ONE_MINUTE);
    console.log("[push-sweep] Avisos push cada minuto: activo.");
}
