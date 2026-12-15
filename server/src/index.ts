// Servidor Node normal de Ejercicio y Nutrición (fuera de Muse).
//
// Rutas:
//  POST /actions                  {action, args} -> la misma superficie
//                                 de acciones que usaba el cliente con
//                                 el SDK de Muse, ahora sobre HTTP.
//  POST /webhooks/stripe          Webhook FIRMADO de Stripe: activa la
//                                 membresía/el periodo del invitado en
//                                 cuanto un pago de tarjeta u Oxxo se
//                                 completa (verificación por firma); las
//                                 renovaciones mensuales de la
//                                 suscripción (invoice.payment_succeeded)
//                                 extienden 30 días solas, y
//                                 customer.subscription.deleted marca la
//                                 suscripción como terminada.
//  POST /webhooks/bank-notification
//                                 Avisos reales del banco (depósito /
//                                 transferencia SPEI) reenviados con el
//                                 secreto BANK_WEBHOOK_SECRET; quedan
//                                 guardados y la revisión de 10
//                                 minutos los cruza (detection.ts).
//  GET  /api/cron/sweep           Revisión de pagos y avisos push
//                                 inmediata, protegida por CRON_SECRET (o
//                                 INTERNAL_ACTION_SECRET): es el
//                                 objetivo del pinger externo
//                                 (UptimeRobot / cron-job.org) para
//                                 mantener Render despierto y correr
//                                 el barrido aunque el proceso duerma.
//  GET  /media/*                  Medios (videos, música, audios):
//                                 redirige a una URL firmada de
//                                 Backblaze B2 (bucket privado) o,
//                                 sin B2, sirve el archivo local de
//                                 MEDIA_LOCAL_DIR (respaldo Render).
//  GET  /health                   Para el health check de Render.
//  GET  /*                        El cliente compilado (client/dist).
//
// Al arrancar se programa la revisión de pagos cada 1 minuto
// DENTRO de este proceso (payments-sweep.ts): sin cron externo.
import express from "express";
import { timingSafeEqual } from "node:crypto";
import { existsSync } from "node:fs";
import { spawn } from "node:child_process";
import ffmpegStatic from "ffmpeg-static";
const ffmpegPath = ffmpegStatic as unknown as string | null;
import path from "node:path";
import { fileURLToPath } from "node:url";
import Stripe from "stripe";
import { actions, type Handler } from "./actions.js";
import { CATALOGO_OFFLINE } from "./musicaCatalogo.js";
import { requireAccount } from "./core.js";
import { db, schema } from "./db.js";
import { runPaymentSweep, startPaymentSweep } from "./payments-sweep.js";
import { runPushSweep, startPushSweep } from "./push-sweep.js";
import { runDailyEmailSweepJob, startDailyEmailSweep } from "./daily-email-sweep.js";
import {
  findEmailByUnsubscribeToken,
  ORPHAN_GIF_FILES,
  setRoutineEmailOptedOut,
} from "./services/dailyEmail.js";
import { activateStripePayment } from "./services/detection.js";
import {
  appBaseUrl,
  beginConnect,
  completeConnect,
  isConnectProvider,
  providerConfigured,
} from "./services/connect.js";
import { storageConfigured, presignedMediaUrl } from "./services/media.js";
import {
  attachSubscriptionToPaymentRow,
  cancelStripeSubscriptionImmediately,
  ensureSubscriptionSchedule,
  markStripePaymentPaid,
  markSubscriptionCancelledLocal,
  recordSubscriptionRenewal,
  shouldHandleRenewalInvoice,
  stripe,
} from "./services/stripe.js";
import {
  synthesizeSpeech,
  TtsNotConfiguredError,
  TtsRateLimitedError,
  type TtsVoice,
} from "./services/tts.js";
import {
  serverTtsCacheStore,
  speakWithCache,
  type TtsCacheStore,
} from "./services/ttsCache.js";

const app = express();
const PORT = Number(process.env.PORT ?? 8080);
const here = path.dirname(fileURLToPath(import.meta.url));
const clientDistCandidates = [
  path.resolve(here, "../../client/dist"),
  path.resolve(here, "../../../../client/dist"),
];
const clientDist =
  clientDistCandidates.find((p) => existsSync(p)) ?? clientDistCandidates[0];

function secretMatches(given: string | undefined, expected: string | undefined) {
  if (!given || !expected) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

/* ------------------------- Webhook de Stripe ------------------------- */
// Necesita el cuerpo CRUDO para verificar la firma: va ANTES del
// parser JSON general.
app.post(
  "/webhooks/stripe",
  express.raw({ type: "application/json" }),
  async (req, res) => {
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET ?? "";
    if (!stripe || !webhookSecret) {
      res.status(503).json({ error: "Stripe no está configurado." });
      return;
    }
    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(
        req.body as Buffer,
        req.header("stripe-signature") ?? "",
        webhookSecret,
      );
    } catch {
      res.status(400).json({ error: "Firma del webhook no válida." });
      return;
    }
    try {
      if (
        event.type === "checkout.session.completed" ||
        event.type === "checkout.session.async_payment_succeeded"
      ) {
        const session = event.data.object as Stripe.Checkout.Session;
        // Oxxo: el pago en efectivo se confirma con async_payment_succeeded
        // (puede tardar horas); tarjeta llega en completed ya pagada.
        if (session.payment_status === "paid" || event.type.endsWith("async_payment_succeeded")) {
          const row = await markStripePaymentPaid({
            sessionId: session.id,
            paymentIntentId:
              typeof session.payment_intent === "string"
                ? session.payment_intent
                : undefined,
          });
          if (row) {
            await activateStripePayment(
              row,
              row.kind === "oxxo"
                ? "Pago en Oxxo confirmado en Stripe (webhook)."
                : "Pago con tarjeta confirmado en Stripe (webhook).",
            );
            // Suscripción (tarjeta automática): guardar sus ids y
            // crear el schedule de cambio de precio a los 2 meses.
            // Si esto falla, el barrido de cada 1 minuto lo reintenta.
            const subId =
              typeof session.subscription === "string"
                ? session.subscription
                : (session.subscription?.id ?? "");
            const customerId =
              typeof session.customer === "string"
                ? session.customer
                : (session.customer?.id ?? "");
            if (subId) {
              try {
                let isNewUser = false;
                let currencyCode = "MXN";
                let periodEnd: Date | null = null;
                try {
                  const sub = await stripe.subscriptions.retrieve(subId);
                  const md = (sub.metadata ?? {}) as Record<string, string>;
                  isNewUser = md.newUser === "1";
                  currencyCode = md.currencyCode ?? "MXN";
                  periodEnd = sub.current_period_end
                    ? new Date(sub.current_period_end * 1000)
                    : null;
                } catch {
                  // Se reintenta en el barrido.
                }
                await attachSubscriptionToPaymentRow({
                  rowId: row.id,
                  subscriptionId: subId,
                  customerId,
                  accountId: row.accountId,
                  guestEmail: row.guestEmail,
                  currencyCode,
                  isNewUser,
                  currentPeriodEnd: periodEnd,
                });
                await ensureSubscriptionSchedule(subId);
              } catch (err) {
                console.error("[stripe webhook] suscripción:", err);
              }
            }
          }
        }
      } else if (event.type === "payment_intent.succeeded") {
        const pi = event.data.object as Stripe.PaymentIntent;
        const row = await markStripePaymentPaid({ paymentIntentId: pi.id });
        if (row) {
          await activateStripePayment(row, "Pago confirmado en Stripe (webhook).");
          // Suscripción con formulario propio (sin Checkout): guardar
          // sus ids y crear el schedule de cambio de precio a los 2
          // meses. Si esto falla, el barrido de cada 1 minuto lo
          // reintenta. Las filas del Checkout no entran aquí: su
          // payment intent no está guardado en la fila.
          if (row.stripeSubscriptionId) {
            try {
              const sub = await stripe.subscriptions.retrieve(
                row.stripeSubscriptionId,
              );
              const md = (sub.metadata ?? {}) as Record<string, string>;
              await attachSubscriptionToPaymentRow({
                rowId: row.id,
                subscriptionId: row.stripeSubscriptionId,
                customerId:
                  row.stripeCustomerId ??
                  (typeof sub.customer === "string" ? sub.customer : ""),
                accountId: row.accountId,
                guestEmail: row.guestEmail,
                currencyCode: md.currencyCode ?? "MXN",
                isNewUser: md.newUser === "1",
                currentPeriodEnd: sub.current_period_end
                  ? new Date(sub.current_period_end * 1000)
                  : null,
              });
              await ensureSubscriptionSchedule(row.stripeSubscriptionId);
            } catch (err) {
              console.error("[stripe webhook] suscripción:", err);
            }
          }
        }
      } else if (event.type === "invoice.payment_succeeded") {
        // Renovación mensual automática: la factura del ciclo se
        // pagó sola con la tarjeta guardada. Se registra el cobro y
        // se extienden 30 días. El primer cobro (subscription_create)
        // no entra aquí: ya lo activa el checkout.session.completed.
        const inv = event.data.object as Stripe.Invoice;
        if (
          shouldHandleRenewalInvoice({
            billing_reason: inv.billing_reason,
            status: inv.status,
          })
        ) {
          const subId =
            typeof inv.subscription === "string"
              ? inv.subscription
              : (inv.subscription?.id ?? "");
          const customerId =
            typeof inv.customer === "string"
              ? inv.customer
              : (inv.customer?.id ?? "");
          if (subId) {
            const periodEnd = inv.lines?.data?.[0]?.period?.end
              ? new Date(inv.lines.data[0].period.end * 1000)
              : null;
            const row = await recordSubscriptionRenewal({
              subscriptionId: subId,
              invoiceId: inv.id,
              customerId,
              amountPaidMinor: inv.amount_paid ?? 0,
              currency: inv.currency ?? "mxn",
              currentPeriodEnd: periodEnd,
            });
            if (row) {
              await activateStripePayment(
                row,
                "Cobro mensual automático con tarjeta (Stripe).",
              );
            }
          }
        }
      } else if (event.type === "invoice.payment_failed") {
        // Orden de Salvador 2026-12-13: si ya no se registra pago,
        // la suscripción se cancela de inmediato, sin gracia ni
        // reintentos. El acceso ya se cortó al vencer la fecha; aquí
        // se cancela también el cobro automático en Stripe. Si paga
        // después, se reactiva sola al registrarse el pago.
        const inv = event.data.object as Stripe.Invoice;
        const subId =
          typeof inv.subscription === "string"
            ? inv.subscription
            : (inv.subscription?.id ?? "");
        console.log(
          "[stripe webhook] cobro mensual fallido, cancelando de inmediato:",
          inv.id,
          subId,
        );
        if (subId) await cancelStripeSubscriptionImmediately(subId);
      } else if (event.type === "customer.subscription.deleted") {
        // La suscripción terminó en Stripe (cancelada al final del
        // periodo, o por cobros fallidos): se marca en la base para
        // que el panel ya no la muestre como activa.
        const sub = event.data.object as Stripe.Subscription;
        await markSubscriptionCancelledLocal(sub.id);
        console.log("[stripe webhook] suscripción terminada:", sub.id);
      }
      res.json({ received: true });
    } catch (err) {
      console.error("[stripe webhook]", err);
      // 200 igual: Stripe reintenta los !=2xx y la revisión de 10
      // minutos recoge lo que este intento no pudo activar.
      res.json({ received: true, warning: "activation deferred to sweep" });
    }
  },
);

/* --------------------- Webhook de avisos del banco --------------------- */
// Vía verificable para depósitos/transferencias SIN banco conectado:
// el aviso real del banco llega al correo del dueño; un reenviador
// (filtro de Gmail + Pipedream/Make, o similar) extrae monto,
// concepto, remitente y referencia y hace este POST con el secreto.
// Sin el secreto correcto, el aviso no se guarda ni confirma nada.
app.post("/webhooks/bank-notification", express.json({ limit: "64kb" }), async (req, res) => {
  if (
    !secretMatches(
      req.header("x-bank-webhook-secret"),
      process.env.BANK_WEBHOOK_SECRET,
    )
  ) {
    res.status(401).json({ error: "Secreto no válido." });
    return;
  }
  const body = (req.body ?? {}) as Record<string, unknown>;
  const amount = Number(body.amountMxn ?? body.amount ?? NaN);
  if (!Number.isFinite(amount) || amount <= 0) {
    res.status(400).json({ error: "Falta el monto del abono (amountMxn)." });
    return;
  }
  await db.insert(schema.bankNotifications).values({
    amountMxn: amount,
    concept: String(body.concept ?? "").slice(0, 300),
    senderName: String(body.senderName ?? body.sender ?? "").slice(0, 200),
    bankReference: String(body.reference ?? body.bankReference ?? "").slice(0, 200),
    raw: JSON.stringify(body).slice(0, 4000),
  });
  // El cruce con miembros/invitados lo hace la revisión de 10
  // minutos (y los disparadores al entrar/comprobar).
  res.json({ saved: true });
});

/* ------------------------------ Acciones ------------------------------ */

app.use(express.json({ limit: "12mb" }));

app.post("/actions", async (req, res) => {
  const body = (req.body ?? {}) as { action?: string; args?: unknown };
  const name = body.action ?? "";
  const handler = actions[name] as Handler | undefined;
  if (!handler) {
    res.status(404).json({ error: `Acción desconocida: ${name}` });
    return;
  }
  const internal = secretMatches(
    req.header("x-internal-key") ?? undefined,
    process.env.INTERNAL_ACTION_SECRET ?? process.env.BANK_WEBHOOK_SECRET,
  );
  try {
    const result = await handler((body.args ?? {}) as never, { internal });
    res.json(result ?? {});
  } catch (err) {
    res.status(400).json({
      error: err instanceof Error ? err.message : "Algo salió mal. Inténtalo de nuevo.",
    });
  }
});

app.get("/health", (_req, res) => {
  res.json({ ok: true, app: "ejercicio-y-nutricion" });
});

/* ------------------- Conectar mi reloj (OAuth) ------------------- */
// GET /api/connect/:provider?token=...  -> manda al usuario a
// autorizar en Google Health/Garmin/Polar. Sin llaves configuradas en el
// entorno regresa a la app con «próximamente», sin fallar.
// GET /api/connect/:provider/callback   -> guarda los tokens
// cifrados y regresa a la app. Ver services/connect.ts.
app.get("/api/connect/:provider", async (req, res) => {
  const provider = String(req.params.provider ?? "");
  if (!isConnectProvider(provider)) {
    res.redirect("/?reloj=error");
    return;
  }
  if (!providerConfigured(provider)) {
    res.redirect(`/?reloj=proximamente&servicio=${provider}`);
    return;
  }
  try {
    const account = await requireAccount(String(req.query.token ?? ""));
    const url = await beginConnect(
      account.id,
      provider,
      appBaseUrl(req.headers.host),
    );
    res.redirect(url);
  } catch {
    res.redirect("/?reloj=error");
  }
});

app.get("/api/connect/:provider/callback", async (req, res) => {
  const provider = String(req.params.provider ?? "");
  if (!isConnectProvider(provider)) {
    res.redirect("/?reloj=error");
    return;
  }
  const code = String(req.query.code ?? "");
  const state = String(req.query.state ?? "");
  if (!code || !state) {
    res.redirect("/?reloj=cancelado");
    return;
  }
  try {
    await completeConnect(provider, code, state, appBaseUrl(req.headers.host));
    res.redirect(`/?reloj=conectado&servicio=${provider}`);
  } catch (err) {
    console.error("[connect] Callback falló:", err);
    res.redirect("/?reloj=error");
  }
});

/* ------------------------- Voz natural (Gemini TTS) ------------------------- */
// POST /api/tts — genera el audio de un texto corto con la voz natural
// de Gemini (Valeria: mujer; Marco: hombre) y lo devuelve como WAV.
// La voz del teléfono (speechSynthesis) quedó fuera por orden de
// Salvador: sonaba robotizada. Sin internet, sin clave en el servidor
// o si Gemini falla (429 incluido), el cliente se queda solo con el
// texto: nunca se vuelve a la voz robotizada.
// Protección de cuota: exige sesión válida (token), textos cortos y
// una sola voz por lectura; el servicio además espacía las llamadas.
app.post("/api/tts", async (req, res) => {
  const body = (req.body ?? {}) as {
    token?: unknown;
    text?: unknown;
    voice?: unknown;
  };
  const token = typeof body.token === "string" ? body.token : "";
  try {
    await requireAccount(token);
  } catch {
    res.status(401).json({ error: "Sesión no válida." });
    return;
  }
  const voice: TtsVoice | null =
    body.voice === "valeria"
      ? "valeria"
      : body.voice === "marco"
        ? "marco"
        : null;
  if (!voice) {
    res.status(400).json({ error: "Voz no válida." });
    return;
  }
  const text = typeof body.text === "string" ? body.text : "";
  try {
    // La voz pasa por el caché del servidor: si ese texto con esa
    // voz ya se generó antes, se devuelve el audio guardado sin
    // llamar a Gemini ni gastar cuota. Si el caché no está
    // disponible (sin almacenamiento, base caída), la voz se genera
    // directo, como antes: el caché nunca tumba la voz.
    let store: TtsCacheStore | null = null;
    try {
      store = await serverTtsCacheStore();
    } catch (err) {
      console.error(
        "[tts-cache] caché no disponible, se genera directo:",
        err,
      );
    }
    const wav = store
      ? await speakWithCache({
          text,
          voice,
          store,
          synthesize: synthesizeSpeech,
        })
      : await synthesizeSpeech({ text, voice });
    res.setHeader("content-type", "audio/wav");
    res.setHeader("cache-control", "no-store");
    res.send(wav);
  } catch (err) {
    // Cada fallo queda en el log del servidor (motivo y código):
    // sin ese registro, una voz que no suena es imposible de
    // diagnosticar en vivo. El cliente muestra el motivo en
    // palabras sencillas, nunca este texto técnico.
    console.error(
      "[tts] no se pudo generar la voz:",
      err instanceof Error ? err.message : err,
    );
    if (err instanceof TtsNotConfiguredError) {
      res.status(503).json({
        error: "La voz no está configurada en el servidor.",
      });
    } else if (err instanceof TtsRateLimitedError) {
      res.status(429).json({ error: err.message });
    } else {
      res.status(400).json({
        error:
          err instanceof Error
            ? err.message
            : "No se pudo generar la voz.",
      });
    }
  }
});

/* ---------------- Revisión de pagos por pinger externo ---------------- */
// GET /api/cron/sweep — corre la revisión de pagos (Stripe + avisos
// de banco) EN ESE MOMENTO y responde ok. Es el objetivo del pinger
// externo gratuito: UptimeRobot (cada 5 min) o cron-job.org (cada
// 10 min) pegan aquí para mantener Render despierto y para que el
// barrido corra aunque el proceso se haya dormido. El setInterval
// interno de 1 minuto (payments-sweep.ts) se queda como está.
// Protección: encabezado x-cron-secret o parámetro ?key= con el
// valor de CRON_SECRET (si no está definido, INTERNAL_ACTION_SECRET).
// UptimeRobot gratis no puede mandar encabezados: usar ?key=.
// OJO: con ?key= el secreto va en la URL — solo dárselo al pinger.
app.get("/api/cron/sweep", async (req, res) => {
  const secret =
    process.env.CRON_SECRET ?? process.env.INTERNAL_ACTION_SECRET ?? "";
  const given =
    req.header("x-cron-secret") ??
    (typeof req.query.key === "string" ? req.query.key : undefined);
  if (!secretMatches(given, secret)) {
    res.status(401).json({ error: "Secreto no válido." });
    return;
  }
  try {
    const r = await runPaymentSweep();
    const p = await runPushSweep();
    await runDailyEmailSweepJob();
    res.json({ ok: true, ...r, push: p });
  } catch (err) {
    console.error("[cron sweep]", err);
    res.status(500).json({
      ok: false,
      error: "La revisión de pagos falló; se reintentará en el siguiente barrido.",
    });
  }
});

/* ------------------------------ Medios ------------------------------ */

// GET /api/musica-offline/:id — canción del catálogo offline verificado
// (Jamendo CC, Audius is_downloadable, Internet Archive CC), a MP3
// 96 kbps para la descarga automática sin internet. Solo ids del
// catálogo; nada de YouTube aquí.
//
// Diagnóstico 2026-12-14 (65 de 67 fallaron): cada canción pasaba por
// ffmpeg en Render gratis; dos transcodificaciones ocupaban los dos
// cupos, el cliente abortaba a los 90 s y el resto recibía 429 en
// cadena, contados como fallos definitivos. Arreglo: Jamendo ya sirve
// 96 kbps con format=mp31 (verificado: ~97 kbps reales), así que pasa
// directo sin ffmpeg; Archive/Audius pasan directo si ya vienen a
// <=112 kbps y solo transcodifica lo demás, de una en una, con cola
// corta en vez de 429 inmediato y reintentos de fuente.
const MUSICA_POR_ID = new Map(CATALOGO_OFFLINE.map((c) => [c.id, c]));
let musicaTranscodificando = 0;
let musicaPasando = 0;
const esperar = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Baja el archivo COMPLETO reanudando por rangos: Jamendo corta la
// conexión ~15 KB antes del final en muchas canciones (verificado
// 2026-12-14: 4 de 10 truncadas) y eso tumbaba la descarga.
async function bajarFuente(urls: string[]): Promise<{ datos: Buffer; tipo: string } | null> {
  const partes: Buffer[] = [];
  let bajado = 0;
  let total = 0;
  let tipo = "";
  for (let ronda = 0; ronda < 8; ronda++) {
    let progreso = false;
    for (const url of urls) {
      try {
        const r = await fetch(url, {
          headers: {
            "User-Agent": "Mozilla/5.0 EjercicioNutricion",
            ...(bajado > 0 ? { Range: `bytes=${bajado}-` } : {}),
          },
          signal: AbortSignal.timeout(60000),
        });
        const t = r.headers.get("content-type") ?? "";
        if (!r.ok || !r.body || t.includes("text/html")) {
          await r.body?.cancel().catch(() => undefined);
          continue;
        }
        if (bajado > 0 && r.status !== 206) { // ignoró el rango: empezar de cero
          partes.length = 0; bajado = 0;
        }
        tipo = t;
        const rango = r.headers.get("content-range")?.match(/\/(\d+)$/);
        if (rango) total = Number(rango[1]);
        else if (bajado === 0) total = Number(r.headers.get("content-length")) || 0;
        const lector = r.body.getReader();
        for (;;) {
          const { done, value } = await lector.read().catch(() => ({ done: true, value: undefined }));
          if (done) break;
          if (value?.length) { partes.push(Buffer.from(value)); bajado += value.length; progreso = true; }
        }
        if (total > 0 && bajado >= total) return { datos: Buffer.concat(partes), tipo };
        if (total === 0 && bajado > 100000) return { datos: Buffer.concat(partes), tipo };
      } catch { /* siguiente espejo / ronda */ }
    }
    if (!progreso) await esperar(800 * (ronda + 1));
    if (total > 0 && bajado >= total) break;
  }
  // Casi completo (>=98%) sirve: falta solo la cola del último segundo.
  if (bajado > 100000 && (total === 0 || bajado >= total * 0.98)) {
    return { datos: Buffer.concat(partes), tipo };
  }
  return null;
}

app.get("/api/musica-offline/:id", async (req, res) => {
  const id = String(req.params.id ?? "");
  const cancion = MUSICA_POR_ID.get(id);
  if (!cancion) { res.status(404).json({ error: "Canción fuera del catálogo." }); return; }
  const esJamendo = id.startsWith("jamendo:");
  // Cupo amplio para paso directo; transcodificar sigue de una en una.
  if (musicaPasando >= 6) {
    res.setHeader("Retry-After", "5");
    res.status(429).json({ error: "Espera un momento." }); return;
  }
  musicaPasando += 1;
  let transcodifica = false;
  try {
    let urls: string[];
    if (id.startsWith("audius:")) {
      const aid = id.slice(7);
      const metaRes = await fetch(`https://api.audius.co/v1/tracks/${aid}?app_name=EjercicioNutricion`,
        { signal: AbortSignal.timeout(20000) }).catch(() => null);
      if (!metaRes?.ok) { res.status(502).json({ error: "Audius no respondió." }); return; }
      const meta = (await metaRes.json()) as { data?: { is_downloadable?: boolean; is_unlisted?: boolean } };
      if (!meta.data?.is_downloadable || meta.data.is_unlisted) {
        res.status(403).json({ error: "Esa canción no está marcada descargable." }); return;
      }
      urls = [`https://api.audius.co/v1/tracks/${aid}/stream?app_name=EjercicioNutricion`];
    } else if (esJamendo) {
      const tid = id.slice(8);
      // mp31 = 96 kbps ya comprimido por Jamendo; mp3d es espejo.
      urls = [
        `https://prod-1.storage.jamendo.com/?trackid=${tid}&format=mp31`,
        `https://mp3d.jamendo.com/download/track/${tid}/mp31/`,
      ];
    } else if (id.startsWith("archive:")) {
      const resto = id.slice(8);
      const slash = resto.indexOf("/");
      urls = [`https://archive.org/download/${encodeURIComponent(resto.slice(0, slash))}/${resto.slice(slash + 1).split("/").map(encodeURIComponent).join("/")}`];
    } else { res.status(400).json({ error: "Fuente inválida." }); return; }

    const fuente = await bajarFuente(urls);
    if (!fuente) { res.status(502).json({ error: "No se pudo bajar la canción." }); return; }
    const bytesFuente = fuente.datos.length;
    const kbpsFuente = bytesFuente && cancion.duracion
      ? (bytesFuente * 8) / cancion.duracion / 1000 : 0;
    const tipoFuente = fuente.tipo;
    const directo = esJamendo || (kbpsFuente > 0 && kbpsFuente <= 112 && tipoFuente.includes("mpeg"));

    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader("Cache-Control", "private, max-age=31536000, immutable");
    res.setHeader("X-Musica-Bitrate", "96kbps");
    if (directo) {
      res.setHeader("Content-Length", String(bytesFuente));
      res.end(fuente.datos);
      return;
    }

    if (!ffmpegPath) { res.status(503).json({ error: "Compresor no disponible." }); return; }
    // Cola corta: esperar turno hasta 2 min en vez de fallar con 429.
    const limiteCola = Date.now() + 120000;
    while (musicaTranscodificando >= 1 && Date.now() < limiteCola && !req.destroyed) await esperar(1000);
    if (musicaTranscodificando >= 1) {
      res.setHeader("Retry-After", "10");
      res.status(429).json({ error: "Espera un momento." }); return;
    }
    transcodifica = true;
    musicaTranscodificando += 1;
    const ff = spawn(ffmpegPath, ["-v","error","-i","pipe:0","-vn","-map_metadata","-1",
      "-codec:a","libmp3lame","-b:a","96k","-compression_level","9","-ar","44100","-ac","2","-f","mp3","pipe:1"]);
    const matar = setTimeout(() => ff.kill("SIGKILL"), 240000);
    ff.stdin.on("error", () => undefined);
    ff.stdin.end(fuente.datos);
    ff.stdout.pipe(res);
    ff.on("error", () => { if (!res.headersSent) res.status(500).end(); else res.end(); });
    req.on("close", () => ff.kill("SIGKILL"));
    await new Promise<void>((resolve) => ff.on("close", () => resolve()));
    clearTimeout(matar);
  } catch (err) {
    console.error("[musica-offline]", err);
    if (!res.headersSent) res.status(502).json({ error: "Fallo al bajar la canción." });
    else res.end();
  } finally {
    musicaPasando -= 1;
    if (transcodifica) musicaTranscodificando -= 1;
  }
});

// GET /media/assets/... — los medios NO viajan en el bundle del
// cliente: el plugin de Vite (client/vite.config.ts) los resuelve a
// /media/... (MEDIA_BASE_URL, por defecto mismo origen).
//  1. Con almacenamiento configurado (Neon Object Storage o B2):
//     redirige (302) a una URL firmada del bucket privado (24 h).
//     El video/música se descarga desde el almacenamiento, no desde
//     Render: el ancho de banda de Render (5 GB/mes) no se quema.
//  2. Sin almacenamiento pero con los archivos en MEDIA_LOCAL_DIR
//     (por defecto ./media): los sirve directos desde disco
//     (respaldo Render).
//  3. Sin ninguno: 503, sin romperse.
const mediaLocalDir =
  process.env.MEDIA_LOCAL_DIR ?? path.resolve(here, "../../media");
app.get("/media/*", async (req, res) => {
  const key = (req.params as unknown as string[])[0] ?? "";
  const clean = key.replace(/^\/+/, "");
  if (
    !clean.startsWith("assets/") ||
    clean.includes("..") ||
    clean.includes("\\")
  ) {
    res.status(404).json({ error: "Medio no encontrado." });
    return;
  }
  if (storageConfigured()) {
    try {
      const url = await presignedMediaUrl(clean);
      if (url) {
        res.redirect(url);
        return;
      }
    } catch (err) {
      console.error("[media] No se pudo firmar la URL del medio:", err);
    }
  }
  const localPath = path.join(mediaLocalDir, clean);
  if (existsSync(localPath)) {
    res.sendFile(localPath);
    return;
  }
  res.status(503).json({
    error:
      "Medio no disponible: el almacenamiento de videos no está configurado en el servidor.",
  });
});

/* ------------------------------- Cliente ------------------------------- */

if (existsSync(clientDist)) {
  app.use(
    express.static(clientDist, {
      maxAge: "1h",
      setHeaders(res, filePath) {
        // Los medios NO se sirven desde aquí (van por /media/* con
        // URLs firmadas de B2, o desde el disco local como respaldo);
        // esto es solo el cascarón de la app.
        if (filePath.endsWith("index.html")) res.setHeader("Cache-Control", "no-cache");
        // Las voces grabadas de los guías no cambian: caché larga
        // para que suenen al instante sin volver a descargarlas
        // (el service worker también las guarda, esto cubre cuando
        // su caché se desalojó o aún no controla la página).
        if (
          filePath.endsWith(".mp3") &&
          (filePath.includes("/guia/") || filePath.includes("/guia-tts/"))
        ) {
          res.setHeader(
            "Cache-Control",
            "public, max-age=31536000, immutable",
          );
        }
      },
    }),
  );
  app.get("*", (_req, res) => {
    res.sendFile(path.join(clientDist, "index.html"));
  });
} else {
  app.get("/", (_req, res) => {
    res
      .status(503)
      .send("El cliente todavía no está compilado (npm run build).");
  });
}

app.listen(PORT, () => {
  console.log(`Ejercicio y Nutrición escuchando en :${PORT}`);
  startPaymentSweep();
  startPushSweep();
  startDailyEmailSweep();
});

/* ---------------- Baja del correo diario de la rutina ---------------- */
// GET /api/correo/darse-de-baja?token=... — un clic en el correo: no
// pide contraseña ni sesión, el token es la prueba. También se puede
// volver a activar con /api/correo/activar?token=... o en la app,
// en Personalizar.
function unsubscribePage(title: string, text: string, backUrl: string): string {
  return `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title></head><body style="font-family:system-ui,sans-serif;max-width:520px;margin:40px auto;padding:0 16px;color:#16181d"><h1 style="font-size:22px">${title}</h1><p>${text}</p><p><a href="${backUrl}" style="background:#b7e01e;color:#16181d;padding:12px 22px;border-radius:8px;font-weight:700;text-decoration:none;display:inline-block">Abrir la app</a></p><p style="color:#5c6068;font-size:13px">Ejercicio y Nutrición</p></body></html>`;
}

app.get("/api/correo/darse-de-baja", async (req, res) => {
  const token = typeof req.query.token === "string" ? req.query.token : "";
  const email = await findEmailByUnsubscribeToken(token).catch(() => null);
  const base = (process.env.PUBLIC_BASE_URL ?? "").replace(/\/$/, "");
  if (!email) {
    res.status(400).send(unsubscribePage(
      "Enlace no válido",
      "Este enlace para dejar de recibir los correos ya no sirve. Puedes apagarlos en la app, en Personalizar.",
      base || "/",
    ));
    return;
  }
  await setRoutineEmailOptedOut(email, true);
  res.send(unsubscribePage(
    "Listo, ya no te mandamos la rutina por correo",
    "Si cambias de opinión, vuelve a activarla en la app, en Personalizar.",
    base || "/",
  ));
});

app.get("/api/correo/activar", async (req, res) => {
  const token = typeof req.query.token === "string" ? req.query.token : "";
  const email = await findEmailByUnsubscribeToken(token).catch(() => null);
  const base = (process.env.PUBLIC_BASE_URL ?? "").replace(/\/$/, "");
  if (!email) {
    res.status(400).send(unsubscribePage(
      "Enlace no válido",
      "Este enlace ya no sirve. Puedes activar los correos en la app, en Personalizar.",
      base || "/",
    ));
    return;
  }
  await setRoutineEmailOptedOut(email, false);
  res.send(unsubscribePage(
    "Listo, otra vez te mandamos tu rutina por correo",
    "Cada mañana, a las 7, te llega tu rutina del día.",
    base || "/",
  ));
});

/* ------------- GIFs del correo diario (huérfanos del catálogo) ------------- */
// GET /api/correo/img/<archivo.gif> — sirve los GIFs de ejercicios
// que no están cableados en el catálogo (client/src/gifs) para que se
// vean dentro del correo. Solo los archivos de la lista blanca; nada
// más se puede pedir por aquí.
app.get("/api/correo/img/:file", (req, res) => {
  const file = req.params.file ?? "";
  if (!ORPHAN_GIF_FILES.has(file)) {
    res.status(404).send("No existe.");
    return;
  }
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
  res.sendFile(path.join(root, "client", "src", "gifs", file), {
    headers: {
      "Content-Type": "image/gif",
      "Cache-Control": "public, max-age=86400",
    },
  });
});
