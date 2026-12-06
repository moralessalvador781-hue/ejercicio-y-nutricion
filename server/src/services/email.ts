// Envío de correos — sustituye a las tareas del agente de Muse que
// mandaban los códigos (spawnAccessCodeEmail y familia).
// Todos los envíos son automáticos desde el servidor, sin aprobación
// de nadie, igual que pidió Salvador: al pedirse el código, al
// detectarse el pago o al confirmarse el ingreso.
//
// PRIMARIO: Brevo por API HTTP (BREVO_API_KEY). Plan gratis sin
// tarjeta (300 correos/día) y SIN dominio: Brevo permite verificar
// una dirección Gmail como remitente (Single Sender Verification —
// se hace clic en el enlace de confirmación que Brevo manda a ese
// correo) y enviar a cualquier destinatario. Remitente por defecto:
// moralessalvador781@gmail.com (cuenta de Salvador; cambiar con
// BREVO_SENDER_EMAIL si se verifica otro remitente). Brevo aprueba
// manualmente las cuentas nuevas antes de dejar enviar: sin esa
// aprobación los envíos fallan y el servidor lo anota en el log.
//
// SECUNDARIO (opcional): Resend (RESEND_API_KEY + MAIL_FROM), solo
// si luego se verifica un dominio propio. Sin dominio verificado
// Resend solo envía al correo de su propia cuenta, así que NO sirve
// como primario para mandar códigos a los clientes.
//
// NO hay respaldo por SMTP de Gmail: Render Free bloquea el tráfico
// saliente SMTP (puertos 25, 465 y 587), así que desde este host el
// SMTP de Gmail no funciona (verificado 2026-11-26).
//
// Si NO hay ningún correo configurado (ni Brevo ni Resend), sendEmail
// devuelve false y el código queda guardado en la base: NO se
// pierde. En el flujo de confirmación por el creador, el panel del
// creador recibe el código con emailSent=false para que Salvador lo
// mande manualmente por WhatsApp. El código NUNCA se muestra al
// cliente sin pago confirmado.
import { Resend } from "resend";

const brevoKey = process.env.BREVO_API_KEY ?? "";
const brevoSender =
  process.env.BREVO_SENDER_EMAIL ?? "moralessalvador781@gmail.com";
const resendKey = process.env.RESEND_API_KEY ?? "";
const resendFrom = process.env.MAIL_FROM ?? "";
const resend = resendKey ? new Resend(resendKey) : null;

async function sendViaBrevo(args: {
  to: string;
  subject: string;
  html: string;
}): Promise<boolean> {
  if (!brevoKey) return false;
  try {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "api-key": brevoKey,
      },
      body: JSON.stringify({
        sender: { email: brevoSender, name: "Ejercicio y Nutrición" },
        to: [{ email: args.to }],
        subject: args.subject,
        htmlContent: args.html,
      }),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error(
        `[email] Brevo rechazó el correo a ${args.to} (${res.status}): ${detail.slice(0, 300)}`,
      );
      return false;
    }
    return true;
  } catch (err) {
    console.error(
      `[email] No se pudo contactar a Brevo para ${args.to}:`,
      err instanceof Error ? err.message : err,
    );
    return false;
  }
}

async function sendViaResend(args: {
  to: string;
  subject: string;
  html: string;
}): Promise<boolean> {
  if (!resend || !resendFrom) return false;
  const { error } = await resend.emails.send({
    from: resendFrom,
    to: args.to,
    subject: args.subject,
    html: args.html,
  });
  if (error) {
    console.error(`[email] Resend rechazó el correo a ${args.to}:`, error);
    return false;
  }
  return true;
}

export async function sendEmail(args: {
  to: string;
  subject: string;
  html: string;
}): Promise<boolean> {
  // Brevo primero; si no está configurado o falla, Resend si lo está.
  if (await sendViaBrevo(args)) return true;
  if (await sendViaResend(args)) return true;
  // Sin correo configurado (o con ambos fallando) el código queda
  // guardado en la base y la persona puede pedirlo de nuevo; el
  // servidor lo anota en el log.
  console.error(
    `[email] Sin correo configurado o envío fallido; correo a ${args.to} NO enviado: ${args.subject}`,
  );
  return false;
}

function codeHtml(title: string, intro: string, code: string, outro: string) {
  return `<div style="font-family:system-ui,sans-serif;max-width:520px;margin:0 auto;color:#16181d">
  <h1 style="font-size:22px">${title}</h1>
  <p>${intro}</p>
  <p style="font-size:36px;font-weight:700;letter-spacing:6px;text-align:center;margin:28px 0">${code}</p>
  <p>${outro}</p>
  <p style="color:#5c6068;font-size:13px">Ejercicio y Nutrición — El código vence en 30 minutos. Si no pediste este correo, ignóralo.</p>
</div>`;
}

export function sendAccessCodeEmail(
  email: string,
  code: string,
  offerOn = true,
) {
  return sendEmail({
    to: email,
    subject: "Tu código de acceso — Ejercicio y Nutrición",
    html: codeHtml(
      "Tu código de acceso",
      "Este es tu código de ACCESO para entrar a tu prueba gratuita de 24 horas en Ejercicio y Nutrición (no es un código de pago). Escríbelo en la página para entrar:",
      code,
      offerOn
        ? "Ya dentro, la membresía cuesta $99 pesos al mes tus primeros 2 meses como nuevo usuario; después, $119 pesos al mes a partir del tercer mes. Sin este código no hay acceso."
        : "Ya dentro, la membresía cuesta $119 pesos al mes. Sin este código no hay acceso.",
    ),
  });
}

export function sendPaymentCodeEmail(
  email: string,
  code: string,
  opts: { guest: boolean; gift?: boolean; days?: number },
) {
  // Regalo por compra de café: el correo no habla de ningún pago.
  if (opts.gift) {
    const days = opts.days ?? 50;
    return sendEmail({
      to: email,
      subject: "Tu código de regalo — Ejercicio y Nutrición",
      html: codeHtml(
        "Tu regalo por tu compra de Café Quetzal",
        `Te regalamos ${days} días gratis de Ejercicio y Nutrición por tu compra de medio kilo de Café Quetzal. Este es tu código de confirmación de ingreso. Escríbelo en la página para entrar; tu acceso ya está activo por ${days} días:`,
        code,
        "",
      ),
    });
  }
  return sendEmail({
    to: email,
    subject: "Tu código de confirmación de pago — Ejercicio y Nutrición",
    html: codeHtml(
      "Confirma tu pago",
      "Este código confirma el pago que ya hiciste por depósito o transferencia a Ejercicio y Nutrición. Escríbelo en la página para confirmar tu pago" +
        (opts.guest ? " y poder crear tu usuario:" : " y activar tu membresía:"),
      code,
      "Solo se envía cuando tu pago ya quedó confirmado.",
    ),
  });
}

export function sendIngresoCodeEmail(email: string, code: string, days = 30) {
  return sendEmail({
    to: email,
    subject: "Tu código de confirmación — Ejercicio y Nutrición",
    html: codeHtml(
      "Tu pago ya fue detectado",
      "Buenas noticias: tu pago ya fue detectado y tu membresía está confirmada. Este es tu código de confirmación de ingreso. Escríbelo en la página para realizar tu ingreso y crear tu usuario; tu acceso ya está activo por " +
        days +
        " días:",
      code,
      "",
    ),
  });
}

export function sendPaymentLinkEmail(args: {
  email: string;
  url: string;
  kind: "tarjeta" | "oxxo";
  totalLabel: string;
}) {
  const isOxxo = args.kind === "oxxo";
  return sendEmail({
    to: args.email,
    subject: isOxxo
      ? "Tu vale para pagar en Oxxo — Ejercicio y Nutrición"
      : "Tu enlace para pagar con tarjeta — Ejercicio y Nutrición",
    html: `<div style="font-family:system-ui,sans-serif;max-width:520px;margin:0 auto;color:#16181d">
  <h1 style="font-size:22px">${isOxxo ? "Paga en efectivo en Oxxo" : "Paga con tarjeta"}</h1>
  <p>${isOxxo
    ? "Abre tu vale: verás tu referencia con código de barras para pagar en efectivo en cualquier Oxxo. El total ya incluye la comisión de Oxxo. El pago en Oxxo tarda unas horas en reflejarse; en cuanto se refleje, tu acceso se activa solo por 30 días y te llega tu código de confirmación a este correo."
    : "Este es tu enlace para pagar con tarjeta tu membresía de Ejercicio y Nutrición. El total ya incluye la comisión del pago internacional. En cuanto tu pago se confirme, tu acceso se activa solo por 30 días."}</p>
  <p style="text-align:center;margin:28px 0"><a href="${args.url}" style="background:#b7e01e;color:#16181d;padding:12px 22px;border-radius:8px;font-weight:700;text-decoration:none">${isOxxo ? "Abrir mi vale de Oxxo" : "Pagar " + args.totalLabel}</a></p>
  <p style="color:#5c6068;font-size:13px">Si el botón no abre, copia y pega este enlace: ${args.url}</p>
</div>`,
  });
}
