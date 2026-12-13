// Verificación de cédula profesional contra el Registro Nacional de
// Profesionistas de la SEP (cedulaprofesional.sep.gob.mx), por número
// de cédula. El portal es una app vieja (Struts): se pide la página
// de búsqueda avanzada y se manda el número de cédula (idCedula).
// Si el portal no responde, no se puede saber nada: se devuelve
// { ok: false, reason: "portal" } y el barrido lo reintenta cada hora
// (regla de la Bitácora). Sin cédula verificada no se abre el panel
// del nutriólogo. Esta función nunca lanza por errores de red: el
// portal caído es "portal", no una cédula rechazada.
import { and, eq, inArray } from "drizzle-orm";
import { db, schema } from "../db.js";

export type NutritionistRow = typeof schema.nutritionists.$inferSelect;

const SEP_URL =
  "https://www.cedulaprofesional.sep.gob.mx/cedula/presidencia/indexAvanzada.action";
const TIMEOUT_MS = 15_000;

function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9 ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stripTags(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ")
    .trim();
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  ms: number,
): Promise<Response> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, { ...init, signal: ctrl.signal });
  } finally {
    clearTimeout(timer);
  }
}

export interface SepCheckResult {
  // ok=false: el portal no respondió o no se pudo saber (reintentar).
  ok: boolean;
  // found=true: el portal muestra a ese profesional con esa cédula.
  found?: boolean;
  // Nombre que el portal muestra para esa cédula (si se pudo leer).
  name?: string;
  // reason: "portal" | "no_encontrada" | "nombre" (el nombre no coincide).
  reason?: string;
}

// Comprueba una cédula por número en el Registro Nacional de
// Profesionistas. Si se pasa el nombre, también se comprueba que el
// nombre del portal coincida (nombre y primer apellido).
export async function verifyCedulaInSep(
  cedula: string,
  nombre?: string,
): Promise<SepCheckResult> {
  const digits = cedula.replace(/\D/g, "");
  if (!/^\d{7,8}$/.test(digits)) {
    return { ok: true, found: false, reason: "no_encontrada" };
  }
  try {
    const headers = {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36",
      Accept:
        "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      "Accept-Language": "es-MX,es;q=0.9",
    };
    // Primero la página, para tomar la cookie de sesión del portal.
    const getRes = await fetchWithTimeout(SEP_URL, { headers }, TIMEOUT_MS);
    if (!getRes.ok) return { ok: false, reason: "portal" };
    const cookie =
      getRes.headers.get("set-cookie")?.split(";")[0] ?? "";
    const body = new URLSearchParams({ idCedula: digits });
    const postRes = await fetchWithTimeout(
      SEP_URL,
      {
        method: "POST",
        headers: {
          ...headers,
          "Content-Type": "application/x-www-form-urlencoded",
          ...(cookie ? { Cookie: cookie } : {}),
        },
        body: body.toString(),
      },
      TIMEOUT_MS,
    );
    if (!postRes.ok) return { ok: false, reason: "portal" };
    const html = await postRes.text();
    const text = stripTags(html);
    // Sin resultados: el portal lo dice así.
    if (/no se encontraron/i.test(text) || /sin resultados/i.test(text)) {
      return { ok: true, found: false, reason: "no_encontrada" };
    }
    // La cédula en el texto (ya sin etiquetas: si aparece, está en la
    // tabla de resultados, no en el valor de un campo del formulario)
    // y alguna marca de que hubo resultados.
    const hasNumber = text.includes(digits);
    const hasResultsMark =
      /registros? encontrados?/i.test(text) ||
      /resultados?/i.test(text) ||
      /detalle/i.test(text);
    if (!hasNumber || !hasResultsMark) {
      return { ok: false, reason: "portal" };
    }
    // El nombre: si se pasó, el nombre y el primer apellido deben
    // aparecer en el resultado del portal.
    if (nombre) {
      const parts = norm(nombre).split(" ").filter(Boolean);
      const firstName = parts[0] ?? "";
      const lastName = parts[1] ?? "";
      const textNorm = norm(text);
      if (
        (firstName && !textNorm.includes(firstName)) ||
        (lastName && !textNorm.includes(lastName))
      ) {
        return { ok: true, found: false, reason: "nombre" };
      }
    }
    return { ok: true, found: true };
  } catch {
    return { ok: false, reason: "portal" };
  }
}

// Activación automática (orden de Salvador 2026-12-13: «Yo no tengo
// que aprobar nada, TODO se tiene que hacer automático»): cédula
// verificada en la SEP = nutriólogo activo solo, con su código NUT-
// al instante, sin aprobación del creador. El panel del creador es
// solo control posterior: si ya lo pausó o rechazó, NO se reactiva.
async function autoActivateNutritionist(n: NutritionistRow): Promise<void> {
  if (n.status !== "pendiente") return;
  let code = n.code ?? "";
  if (!code) {
    const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
    for (let i = 0; i < 10 && !code; i++) {
      let candidate = "NUT-";
      for (let j = 0; j < 6; j++) {
        candidate += alphabet[Math.floor(Math.random() * alphabet.length)];
      }
      const taken = await db
        .select({ id: schema.nutritionists.id })
        .from(schema.nutritionists)
        .where(eq(schema.nutritionists.code, candidate))
        .limit(1);
      if (!taken[0]) code = candidate;
    }
  }
  await db
    .update(schema.nutritionists)
    .set({
      status: "aprobado",
      ...(code ? { code } : {}),
      updatedAt: new Date(),
    })
    .where(eq(schema.nutritionists.id, n.id));
}

// Intento de verificación para un nutriólogo ya registrado: actualiza
// su fila (intentos, último intento, estado y detalle) y devuelve el
// estado nuevo de la cédula: "verificada" | "rechazada" | "pendiente"
// (pendiente = el portal no respondió; se reintenta cada hora).
export async function attemptCedulaVerification(
  n: NutritionistRow,
): Promise<"verificada" | "rechazada" | "pendiente"> {
  const now = new Date();
  const result = await verifyCedulaInSep(n.cedula, n.name);
  const attempts = (n.cedulaAttempts ?? 0) + 1;
  if (!result.ok) {
    await db
      .update(schema.nutritionists)
      .set({
        cedulaAttempts: attempts,
        cedulaLastAttemptAt: now,
        updatedAt: now,
      })
      .where(eq(schema.nutritionists.id, n.id));
    return "pendiente";
  }
  if (result.found) {
    await db
      .update(schema.nutritionists)
      .set({
        cedulaStatus: "verificada",
        cedulaCheckedAt: now,
        cedulaDetail:
          "Verificada en el Registro Nacional de Profesionistas de la SEP.",
        cedulaAttempts: attempts,
        cedulaLastAttemptAt: now,
        updatedAt: now,
      })
      .where(eq(schema.nutritionists.id, n.id));
    await autoActivateNutritionist(n);
    return "verificada";
  }
  const detail =
    result.reason === "nombre"
      ? "El portal muestra otra persona para esa cédula: el nombre no coincide. Revisa la cédula y el nombre."
      : "El portal no encontró esa cédula en el Registro Nacional de Profesionistas. Revisa el número.";
  await db
    .update(schema.nutritionists)
    .set({
      cedulaStatus: "rechazada",
      cedulaCheckedAt: now,
      cedulaDetail: detail,
      cedulaAttempts: attempts,
      cedulaLastAttemptAt: now,
      updatedAt: now,
    })
    .where(eq(schema.nutritionists.id, n.id));
  return "rechazada";
}

// Reintento por hora (regla de la Bitácora): solo las cédulas
// pendientes cuyo último intento fue hace más de una hora (o nunca).
// Lo corre el barrido de pagos cada 1 minuto; cada fila se toca
// como mucho una vez por hora.
export async function retryPendingCedulaChecks(): Promise<number> {
  // Los que ya tenían cédula verificada y solo esperaban aprobación
  // se activan solos en este barrido (cada minuto).
  const waiting = await db
    .select()
    .from(schema.nutritionists)
    .where(
      and(
        eq(schema.nutritionists.status, "pendiente"),
        inArray(schema.nutritionists.cedulaStatus, ["verificada", "manual"]),
      ),
    );
  for (const n of waiting) {
    try {
      await autoActivateNutritionist(n);
    } catch (err) {
      console.error("[sep] activación automática:", err);
    }
  }
  const rows = await db
    .select()
    .from(schema.nutritionists)
    .where(eq(schema.nutritionists.cedulaStatus, "pendiente"));
  const hourAgo = Date.now() - 60 * 60 * 1000;
  let checked = 0;
  for (const n of rows) {
    if (
      n.cedulaLastAttemptAt &&
      n.cedulaLastAttemptAt.getTime() > hourAgo
    ) {
      continue;
    }
    try {
      await attemptCedulaVerification(n);
      checked++;
    } catch (err) {
      console.error("[sep] reintento de cédula:", err);
    }
  }
  if (checked) console.log(`[sep] Cédulas reintentadas: ${checked}`);
  return checked;
}
