// Lectura DIRECTA de los avisos SPEI en el correo del dueño, sin
// esperar a Make (plan gratis: revisa cada 15 min). El aviso real
// del banco es el correo "Recibiste un SPEI ✅" de Spin by OXXO
// (noresponder@spinbyoxxo.com.mx): trae monto, remitente completo,
// número de referencia, clave de rastreo y concepto. Este servicio
// lo lee con la API de Gmail (HTTPS, no bloqueada en Render Free),
// extrae los mismos 4 campos que hoy manda Make y los guarda en
// bank_notifications; el cruce con miembros/invitados lo sigue
// haciendo matchBankNotifications en la misma corrida del barrido
// de 1 minuto. Make queda como respaldo: si un aviso ya llegó por
// Make (misma clave de rastreo) o ya se guardó por Gmail (mismo ID
// de mensaje), el duplicado se descarta.
//
// Credenciales (poner en Render, nunca en el repo):
//   GMAIL_CLIENT_ID, GMAIL_CLIENT_SECRET, GMAIL_REFRESH_TOKEN
// Son de una app OAuth 2.0 de Google Cloud (gratis, sin tarjeta)
// con acceso de solo lectura a Gmail (scope
// https://www.googleapis.com/auth/gmail.readonly). Sin ellas, la
// revisión directa se apaga sola (aviso en el log una vez) y todo
// sigue funcionando por Make, como hoy. No se toca nada de Stripe,
// ni montos, ni palabras del concepto, ni reglas de atribución.
// Solo cambia la velocidad a la que llega el aviso: ~1 minuto en
// vez de ~15.
import { sql } from "drizzle-orm";
import { db, schema } from "../db.js";

export type ParsedSpeiNotice = {
  amountMxn: number;
  concept: string;
  senderName: string;
  bankReference: string;
  trackingKey: string;
  movementId: string;
};

// El aviso del banco viene como HTML dentro de un text/plain: se
// quitan las etiquetas (cada celda de la tabla queda en su línea),
// se decodifican las entidades y se buscan las etiquetas de la
// tabla de detalle. El correo "Recibiste una transferencia" (giro
// interno Spin→Spin) NO trae concepto ni remitente completo, así
// que no es un aviso SPEI y se ignora (devuelve null).
function htmlToLines(html: string): string[] {
  const withBreaks = html
    .replace(/<\/(td|tr|p|div|li|h\d)>/gi, "\n")
    .replace(/<br[^>]*>/gi, "\n");
  const noTags = withBreaks.replace(/<[^>]+>/g, " ");
  const decoded = noTags
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&#x([0-9a-fA-F]+);/g, (_m, hex: string) =>
      String.fromCodePoint(parseInt(hex, 16)),
    )
    .replace(/&#(\d+);/g, (_m, dec: string) =>
      String.fromCodePoint(parseInt(dec, 10)),
    );
  return decoded
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter((line) => line.length > 0);
}

const LABELS = [
  "fecha",
  "hora",
  "quién lo envía",
  "cuenta que lo envía",
  "número de cuenta spin",
  "número de referencia",
  "id de movimiento",
  "clave de rastreo",
  "concepto",
  "cantidad total",
  "cep (comprobante electrónico de pago)",
] as const;

function isLabel(line: string): boolean {
  return (LABELS as readonly string[]).includes(line.toLowerCase());
}

// Valor de una etiqueta de la tabla: la línea siguiente, salvo que
// sea otra etiqueta (entonces el valor está vacío).
function fieldValue(lines: string[], label: string): string | null {
  const idx = lines.findIndex((l) => l.toLowerCase() === label);
  if (idx < 0) return null;
  const next = lines[idx + 1];
  if (next == null || isLabel(next)) return "";
  return next;
}

function parseAmount(text: string | null): number | null {
  if (text == null) return null;
  const cleaned = text.replace(/[$,\s]/g, "");
  const n = Number(cleaned);
  return Number.isFinite(n) && n > 0 ? n : null;
}

export function parseSpinSpeiEmail(body: string): ParsedSpeiNotice | null {
  const lines = htmlToLines(body);
  const joined = lines.join("\n");
  // Solo el aviso SPEI con detalle completo sirve: el correo de
  // transferencia interna no trae concepto ni remitente completo.
  if (!/recibiste un spei/i.test(joined)) return null;
  const concept = fieldValue(lines, "concepto");
  if (concept == null) return null;
  const senderName = fieldValue(lines, "quién lo envía") ?? "";
  const bankReference = fieldValue(lines, "número de referencia") ?? "";
  const trackingKey = fieldValue(lines, "clave de rastreo") ?? "";
  const movementId = (fieldValue(lines, "id de movimiento") ?? "").replace(
    /^#/,
    "",
  );
  const amountFromTotal = parseAmount(fieldValue(lines, "cantidad total"));
  let amountMxn = amountFromTotal;
  if (amountMxn == null) {
    const m = joined.match(
      /recibiste un spei por\s*\$?\s*([\d,]+(?:\.\d{2})?)/i,
    );
    amountMxn = m ? parseAmount(m[1]) : null;
  }
  if (amountMxn == null) return null;
  return {
    amountMxn,
    concept,
    senderName,
    bankReference,
    trackingKey,
    movementId,
  };
}

// ------------------------- API de Gmail (fetch) -------------------------

const GMAIL_API = "https://gmail.googleapis.com/gmail/v1";
const TOKEN_URL = "https://oauth2.googleapis.com/token";

let cachedToken: { token: string; expiresAt: number } | null = null;
let loggedDisabled = false;

function gmailCreds(): {
  clientId: string;
  clientSecret: string;
  refreshToken: string;
} | null {
  const clientId = process.env.GMAIL_CLIENT_ID ?? "";
  const clientSecret = process.env.GMAIL_CLIENT_SECRET ?? "";
  const refreshToken = process.env.GMAIL_REFRESH_TOKEN ?? "";
  if (!clientId || !clientSecret || !refreshToken) return null;
  return { clientId, clientSecret, refreshToken };
}

async function getAccessToken(): Promise<string | null> {
  const creds = gmailCreds();
  if (!creds) return null;
  if (cachedToken && cachedToken.expiresAt > Date.now() + 60_000) {
    return cachedToken.token;
  }
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: creds.clientId,
      client_secret: creds.clientSecret,
      refresh_token: creds.refreshToken,
      grant_type: "refresh_token",
    }).toString(),
  });
  if (!res.ok) {
    throw new Error(`Gmail token: HTTP ${res.status}`);
  }
  const data = (await res.json()) as {
    access_token?: string;
    expires_in?: number;
  };
  if (!data.access_token) {
    throw new Error("Gmail token: sin access_token");
  }
  cachedToken = {
    token: data.access_token,
    expiresAt: Date.now() + (data.expires_in ?? 3600) * 1000,
  };
  return cachedToken.token;
}

async function gmailFetch(path: string, retried = false): Promise<unknown> {
  const token = await getAccessToken();
  if (!token) return null;
  const res = await fetch(`${GMAIL_API}${path}`, {
    headers: { authorization: `Bearer ${token}` },
  });
  if (res.status === 401 && !retried) {
    cachedToken = null;
    return gmailFetch(path, true);
  }
  if (!res.ok) {
    throw new Error(`Gmail API ${path}: HTTP ${res.status}`);
  }
  return res.json() as Promise<unknown>;
}

function base64UrlDecode(data: string): string {
  const normalized = data.replace(/-/g, "+").replace(/_/g, "/");
  return Buffer.from(normalized, "base64").toString("utf-8");
}

type GmailPart = {
  mimeType?: string;
  body?: { data?: string };
  parts?: GmailPart[];
};

function extractTextBody(part: GmailPart): string | null {
  if (part.mimeType === "text/plain" && part.body?.data) {
    return base64UrlDecode(part.body.data);
  }
  if (part.parts) {
    for (const sub of part.parts) {
      const text = extractTextBody(sub);
      if (text) return text;
    }
  }
  if (part.body?.data) {
    return base64UrlDecode(part.body.data);
  }
  return null;
}

function yesterdayYmd(): string {
  const d = new Date(Date.now() - 24 * 3600 * 1000);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}/${m}/${day}`;
}

async function alreadyStored(
  gmailMessageId: string,
  trackingKey: string,
): Promise<boolean> {
  const byMessage = await db
    .select({ id: schema.bankNotifications.id })
    .from(schema.bankNotifications)
    .where(
      sql`${schema.bankNotifications.raw} LIKE ${`%"gmailMessageId":"${gmailMessageId}"%`}`,
    )
    .limit(1);
  if (byMessage.length > 0) return true;
  if (!trackingKey) return false;
  const byTracking = await db
    .select({ id: schema.bankNotifications.id })
    .from(schema.bankNotifications)
    .where(
      sql`${schema.bankNotifications.raw} LIKE ${`%"trackingKey":"${trackingKey}"%`}`,
    )
    .limit(1);
  return byTracking.length > 0;
}

// Lee los avisos SPEI nuevos del correo y los guarda en
// bank_notifications con el mismo formato que manda Make. Devuelve
// cuántos avisos nuevos guardó. Sin credenciales GMAIL_* devuelve 0
// (la revisión directa queda apagada y Make sigue siendo la fuente).
// Cualquier error de red o de Gmail se registra y se devuelve 0:
// nunca rompe el barrido de pagos.
export async function pollBankGmailNotices(): Promise<number> {
  if (!gmailCreds()) {
    if (!loggedDisabled) {
      loggedDisabled = true;
      console.log(
        "[gmail] Revisión directa apagada: faltan GMAIL_CLIENT_ID, GMAIL_CLIENT_SECRET y GMAIL_REFRESH_TOKEN en Render; los avisos siguen llegando por Make.",
      );
    }
    return 0;
  }
  const query = encodeURIComponent(
    `from:noresponder@spinbyoxxo.com.mx "Recibiste un SPEI" after:${yesterdayYmd()}`,
  );
  const list = (await gmailFetch(
    `/users/me/messages?q=${query}&maxResults=20`,
  )) as { messages?: { id: string }[] } | null;
  if (!list) return 0;
  const messages = list.messages ?? [];
  let inserted = 0;
  for (const { id } of messages) {
    const full = (await gmailFetch(`/users/me/messages/${id}?format=full`)) as {
      payload?: GmailPart;
    } | null;
    if (!full?.payload) continue;
    const body = extractTextBody(full.payload);
    if (!body) continue;
    const notice = parseSpinSpeiEmail(body);
    if (!notice) continue;
    if (await alreadyStored(id, notice.trackingKey)) continue;
    await db.insert(schema.bankNotifications).values({
      amountMxn: notice.amountMxn,
      concept: notice.concept.slice(0, 300),
      senderName: notice.senderName.slice(0, 200),
      bankReference: notice.bankReference.slice(0, 200),
      raw: JSON.stringify({
        source: "gmail-direct",
        gmailMessageId: id,
        trackingKey: notice.trackingKey,
        movementId: notice.movementId,
        amountMxn: notice.amountMxn,
        concept: notice.concept,
        senderName: notice.senderName,
        reference: notice.bankReference,
      }).slice(0, 4000),
    });
    inserted++;
  }
  return inserted;
}
