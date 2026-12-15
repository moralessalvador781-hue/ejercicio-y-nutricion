// Conexión con el reloj (0024, orden de Salvador 2026-12-13:
// «conecta... para que mande la notificación al reloj», una sola
// app con todas las apps dentro).
//
// Solo vías gratuitas (orden de Salvador 2026-12-14: quien no
// cobre; Strava quedó fuera porque su API ahora exige pago).
//  - Google Health (Fitbit/Pixel Watch): API gratuita de Google
//    Cloud; sus permisos restringidos exigen revisión de Google
//    para público general (GOOGLE_HEALTH_CLIENT_ID / _SECRET).
//    La API vieja de Fitbit se apagó el 2026-11-02: no se usa.
//  - Garmin: programa Startup gratis hasta 1,000 usuarios, con
//    aprobación de Garmin (GARMIN_CLIENT_ID / GARMIN_CLIENT_SECRET).
//  - Polar: AccessLink gratuito hoy, registro autoservicio con
//    cuenta Polar Flow (POLAR_CLIENT_ID / POLAR_CLIENT_SECRET).
// Apple Health y Health Connect no tienen API web: solo app
// nativa; en la web se importan sus archivos exportados gratis.
// Sin llaves en el entorno la app lo dice claro, sin prometer.
//
// Los tokens de cada usuario se guardan CIFRADOS (AES-256-GCM).
// La llave sale de CONNECT_TOKEN_KEY; si no está, se deriva de
// DATABASE_URL (secreto del entorno, nunca sale del servidor).
//
// Honesto: esto sincroniza actividades del reloj (correr, bici,
// etc.) y sus calorías. Los avisos llegan al reloj porque el reloj
// muestra los avisos del teléfono; no hay app de reloj.

import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
} from "node:crypto";
import { and, eq } from "drizzle-orm";
import { db, schema } from "../db.js";

export type ConnectProvider = "googlehealth" | "garmin" | "polar";
export const CONNECT_PROVIDERS: ConnectProvider[] = [
  "googlehealth",
  "garmin",
  "polar",
];

export function isConnectProvider(v: string): v is ConnectProvider {
  return (CONNECT_PROVIDERS as string[]).includes(v);
}

interface ProviderConfig {
  label: string;
  note: string;
  clientIdEnv: string;
  clientSecretEnv: string;
  authorizeUrl: string;
  tokenUrl: string;
  scope: string;
  // Garmin usa OAuth2 con PKCE; Google/Polar, código clásico.
  pkce: boolean;
  // Garmin/Polar piden el secreto en el encabezado Basic.
  basicAuth: boolean;
}

export const PROVIDERS: Record<ConnectProvider, ProviderConfig> = {
  googlehealth: {
    label: "Google Health · Fitbit",
    note: "Gratis · Fitbit y Pixel Watch",
    clientIdEnv: "GOOGLE_HEALTH_CLIENT_ID",
    clientSecretEnv: "GOOGLE_HEALTH_CLIENT_SECRET",
    authorizeUrl: "https://accounts.google.com/o/oauth2/v2/auth",
    tokenUrl: "https://oauth2.googleapis.com/token",
    scope:
      "https://www.googleapis.com/auth/googlehealth.activity_and_fitness.readonly",
    pkce: false,
    basicAuth: false,
  },
  garmin: {
    label: "Garmin",
    note: "Gratis hasta 1,000 usuarios · aprobación de Garmin",
    clientIdEnv: "GARMIN_CLIENT_ID",
    clientSecretEnv: "GARMIN_CLIENT_SECRET",
    authorizeUrl: "https://connect.garmin.com/oauth2Confirm",
    tokenUrl: "https://diauth.garmin.com/di-oauth2-service/oauth/token",
    scope: "",
    pkce: true,
    basicAuth: true,
  },
  polar: {
    label: "Polar",
    note: "Gratis · registro con cuenta Polar Flow",
    clientIdEnv: "POLAR_CLIENT_ID",
    clientSecretEnv: "POLAR_CLIENT_SECRET",
    authorizeUrl: "https://flow.polar.com/oauth2/authorization",
    tokenUrl: "https://polarremote.com/v2/oauth2/token",
    scope: "accesslink.read_all",
    pkce: false,
    basicAuth: true,
  },
};

export function providerConfigured(p: ConnectProvider): boolean {
  const c = PROVIDERS[p];
  return Boolean(process.env[c.clientIdEnv] && process.env[c.clientSecretEnv]);
}

export function connectStatus(): Record<
  ConnectProvider,
  { label: string; note: string; configured: boolean }
> {
  return Object.fromEntries(
    CONNECT_PROVIDERS.map((p) => [
      p,
      {
        label: PROVIDERS[p].label,
        note: PROVIDERS[p].note,
        configured: providerConfigured(p),
      },
    ]),
  ) as Record<
    ConnectProvider,
    { label: string; note: string; configured: boolean }
  >;
}

/* ------------------- Cifrado de tokens ------------------- */

function tokenKey(): Buffer {
  const material =
    process.env.CONNECT_TOKEN_KEY || process.env.DATABASE_URL || "";
  return createHash("sha256").update(`connect:${material}`).digest();
}

export function encryptToken(plain: string): string {
  if (!plain) return "";
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", tokenKey(), iv);
  const enc = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `v1.${iv.toString("base64url")}.${tag.toString("base64url")}.${enc.toString("base64url")}`;
}

export function decryptToken(stored: string): string {
  if (!stored) return "";
  const parts = stored.split(".");
  if (parts.length !== 4 || parts[0] !== "v1") return "";
  try {
    const iv = Buffer.from(parts[1], "base64url");
    const tag = Buffer.from(parts[2], "base64url");
    const enc = Buffer.from(parts[3], "base64url");
    const decipher = createDecipheriv("aes-256-gcm", tokenKey(), iv);
    decipher.setAuthTag(tag);
    return Buffer.concat([decipher.update(enc), decipher.final()]).toString(
      "utf8",
    );
  } catch {
    return "";
  }
}

/* ------------------- Flujo OAuth ------------------- */

export function appBaseUrl(reqHost?: string): string {
  const fromEnv = process.env.APP_BASE_URL || process.env.PUBLIC_URL;
  if (fromEnv) return fromEnv.replace(/\/$/, "");
  if (reqHost) return `https://${reqHost}`;
  return "https://ejercicio-y-nutricion.onrender.com";
}

export function redirectUri(p: ConnectProvider, baseUrl: string): string {
  return `${baseUrl}/api/connect/${p}/callback`;
}

// Crea el estado de un solo uso y devuelve la URL de autorización
// del proveedor. El cliente solo abre esa URL.
export async function beginConnect(
  accountId: number,
  p: ConnectProvider,
  baseUrl: string,
): Promise<string> {
  const c = PROVIDERS[p];
  const state = randomBytes(24).toString("base64url");
  let verifier = "";
  const params = new URLSearchParams({
    client_id: process.env[c.clientIdEnv] ?? "",
    redirect_uri: redirectUri(p, baseUrl),
    response_type: "code",
    state,
  });
  if (c.scope) params.set("scope", c.scope);
  if (p === "googlehealth") {
    // Sin access_type=offline Google no manda refresh token.
    params.set("access_type", "offline");
    params.set("prompt", "consent");
    params.set("include_granted_scopes", "true");
  }
  if (c.pkce) {
    verifier = randomBytes(32).toString("base64url");
    const challenge = createHash("sha256")
      .update(verifier)
      .digest("base64url");
    params.set("code_challenge", challenge);
    params.set("code_challenge_method", "S256");
  }
  await db.insert(schema.oauthStates).values({
    state,
    accountId,
    provider: p,
    codeVerifier: verifier,
    expiresAt: new Date(Date.now() + 15 * 60 * 1000),
  });
  return `${c.authorizeUrl}?${params.toString()}`;
}

interface TokenResponse {
  access_token?: string;
  refresh_token?: string;
  expires_in?: number;
  scope?: string;
  x_user_id?: number; // Polar
  user_id?: string;
}

// Intercambia el código por tokens y los guarda cifrados.
// Devuelve el nombre visible de la cuenta conectada.
export async function completeConnect(
  p: ConnectProvider,
  code: string,
  state: string,
  baseUrl: string,
): Promise<{ accountId: number; athleteName: string }> {
  const rows = await db
    .select()
    .from(schema.oauthStates)
    .where(eq(schema.oauthStates.state, state))
    .limit(1);
  const st = rows[0];
  if (!st || st.provider !== p || st.expiresAt.getTime() < Date.now()) {
    throw new Error("El enlace de conexión ya caducó. Inténtalo de nuevo.");
  }
  await db
    .delete(schema.oauthStates)
    .where(eq(schema.oauthStates.state, state));
  const c = PROVIDERS[p];
  const body = new URLSearchParams({
    grant_type: "authorization_code",
    code,
    redirect_uri: redirectUri(p, baseUrl),
  });
  if (c.pkce && st.codeVerifier) body.set("code_verifier", st.codeVerifier);
  if (!c.basicAuth) {
    body.set("client_id", process.env[c.clientIdEnv] ?? "");
    body.set("client_secret", process.env[c.clientSecretEnv] ?? "");
  }
  const headers: Record<string, string> = {
    "content-type": "application/x-www-form-urlencoded",
  };
  if (c.basicAuth) {
    const basic = Buffer.from(
      `${process.env[c.clientIdEnv] ?? ""}:${process.env[c.clientSecretEnv] ?? ""}`,
    ).toString("base64");
    headers.authorization = `Basic ${basic}`;
  }
  const res = await fetch(c.tokenUrl, { method: "POST", headers, body });
  if (!res.ok) {
    throw new Error(
      `${c.label} no aceptó la conexión. Inténtalo de nuevo en un momento.`,
    );
  }
  const tok = (await res.json()) as TokenResponse;
  if (!tok.access_token) {
    throw new Error(`${c.label} no mandó el permiso. Inténtalo de nuevo.`);
  }
  const expiresAt = tok.expires_in
    ? new Date(Date.now() + tok.expires_in * 1000)
    : null;
  let athleteName = "";
  let athleteId = tok.x_user_id ? String(tok.x_user_id) : (tok.user_id ?? "");
  if (p === "googlehealth") {
    const identity = await fetch("https://health.googleapis.com/v4/users/me/identity", {
      headers: { authorization: `Bearer ${tok.access_token}`, accept: "application/json" },
    });
    if (!identity.ok) {
      throw new Error(
        "Esa cuenta de Google no está vinculada a Google Health/Fitbit.",
      );
    }
    const data = (await identity.json()) as {
      healthUserId?: string;
      legacyUserId?: string;
    };
    athleteId = data.healthUserId ?? data.legacyUserId ?? "";
  }
  if (p === "polar") {
    // AccessLink exige registrar al usuario antes de leer datos.
    const registered = await fetch("https://www.polaraccesslink.com/v3/users", {
      method: "POST",
      headers: {
        authorization: `Bearer ${tok.access_token}`,
        "content-type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify({ "member-id": `ejercicio-${st.accountId}` }),
    });
    if (!registered.ok && registered.status !== 409) {
      throw new Error("Polar no aceptó registrar la cuenta. Inténtalo de nuevo.");
    }
  }
  await db
    .insert(schema.connectedAccounts)
    .values({
      accountId: st.accountId,
      provider: p,
      accessTokenEnc: encryptToken(tok.access_token),
      refreshTokenEnc: encryptToken(tok.refresh_token ?? ""),
      expiresAt,
      athleteId,
      athleteName,
      scopes: tok.scope ?? c.scope,
      updatedAt: new Date(),
    })
    .onConflictDoUpdate({
      target: [
        schema.connectedAccounts.accountId,
        schema.connectedAccounts.provider,
      ],
      set: {
        accessTokenEnc: encryptToken(tok.access_token),
        refreshTokenEnc: encryptToken(tok.refresh_token ?? ""),
        expiresAt,
        athleteId,
        athleteName,
        scopes: tok.scope ?? c.scope,
        updatedAt: new Date(),
      },
    });
  return { accountId: st.accountId, athleteName };
}

// Token válido para llamar al proveedor, renovándolo si caducó.
async function freshAccessToken(
  accountId: number,
  p: ConnectProvider,
): Promise<string> {
  const rows = await db
    .select()
    .from(schema.connectedAccounts)
    .where(
      and(
        eq(schema.connectedAccounts.accountId, accountId),
        eq(schema.connectedAccounts.provider, p),
      ),
    )
    .limit(1);
  const row = rows[0];
  if (!row) throw new Error("Esa cuenta no está conectada.");
  const access = decryptToken(row.accessTokenEnc);
  const stillValid =
    row.expiresAt && row.expiresAt.getTime() > Date.now() + 60 * 1000;
  if (access && stillValid) return access;
  const refresh = decryptToken(row.refreshTokenEnc);
  if (!refresh) return access;
  const c = PROVIDERS[p];
  const body = new URLSearchParams({
    grant_type: "refresh_token",
    refresh_token: refresh,
  });
  if (!c.basicAuth) {
    body.set("client_id", process.env[c.clientIdEnv] ?? "");
    body.set("client_secret", process.env[c.clientSecretEnv] ?? "");
  }
  const headers: Record<string, string> = {
    "content-type": "application/x-www-form-urlencoded",
  };
  if (c.basicAuth) {
    headers.authorization = `Basic ${Buffer.from(
      `${process.env[c.clientIdEnv] ?? ""}:${process.env[c.clientSecretEnv] ?? ""}`,
    ).toString("base64")}`;
  }
  const res = await fetch(c.tokenUrl, { method: "POST", headers, body });
  if (!res.ok) throw new Error(`No se pudo renovar el permiso de ${c.label}.`);
  const tok = (await res.json()) as TokenResponse;
  if (!tok.access_token) return access;
  const expiresAt = tok.expires_in
    ? new Date(Date.now() + tok.expires_in * 1000)
    : null;
  await db
    .update(schema.connectedAccounts)
    .set({
      accessTokenEnc: encryptToken(tok.access_token),
      refreshTokenEnc: encryptToken(tok.refresh_token ?? refresh),
      expiresAt,
      updatedAt: new Date(),
    })
    .where(
      and(
        eq(schema.connectedAccounts.accountId, accountId),
        eq(schema.connectedAccounts.provider, p),
      ),
    );
  return tok.access_token;
}

/* ------------------- Sincronizar actividades ------------------- */

export interface SyncedActivity {
  externalId: string;
  date: string; // AAAA-MM-DD local del proveedor
  type: string;
  name: string;
  distanceM: number;
  movingSeconds: number;
  calories: number;
  steps: number;
}

// Calorías estimadas de una actividad sin dato de calorías:
// ~1 kcal por kg por km (correr/caminar). Honesto: estimado.
export function estimateActivityCalories(
  distanceM: number,
  weightKg: number,
): number {
  if (distanceM <= 0 || weightKg <= 0) return 0;
  return Math.round((distanceM / 1000) * weightKg);
}

// Calorías quemadas por pasos: ~0.0005 kcal por paso y kg
// (10,000 pasos, 80 kg ≈ 400 kcal). Estimado, se dice en la app.
export function stepsCalories(steps: number, weightKg: number): number {
  if (steps <= 0 || weightKg <= 0) return 0;
  return Math.round(steps * weightKg * 0.0005);
}

// Distancia estimada por pasos: zancada ~0.75 m.
export function stepsDistanceKm(steps: number): number {
  return Math.round(steps * 0.75) / 1000;
}

function addDays(date: string, days: number): string {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function civilDate(value: unknown): string {
  const v = value as {
    date?: { year?: number; month?: number; day?: number };
  } | undefined;
  if (!v?.date?.year) return "";
  return `${v.date.year}-${String(v.date.month ?? 1).padStart(2, "0")}-${String(v.date.day ?? 1).padStart(2, "0")}`;
}

async function googleHealthPoints(
  token: string,
  type: "steps" | "exercise",
  filter: string,
): Promise<Array<Record<string, any>>> {
  const out: Array<Record<string, any>> = [];
  let pageToken = "";
  for (let page = 0; page < 20; page++) {
    const params = new URLSearchParams({
      pageSize: type === "exercise" ? "25" : "10000",
      filter,
    });
    if (pageToken) params.set("pageToken", pageToken);
    const res = await fetch(
      `https://health.googleapis.com/v4/users/me/dataTypes/${type}/dataPoints?${params}`,
      { headers: { authorization: `Bearer ${token}`, accept: "application/json" } },
    );
    if (!res.ok) throw new Error("Google Health no respondió. Inténtalo luego.");
    const data = (await res.json()) as {
      dataPoints?: Array<Record<string, any>>;
      nextPageToken?: string;
    };
    out.push(...(data.dataPoints ?? []));
    pageToken = data.nextPageToken ?? "";
    if (!pageToken) break;
  }
  return out;
}

async function fetchGoogleHealthActivities(
  token: string,
  today: string,
): Promise<SyncedActivity[]> {
  const from = addDays(today, -6);
  const until = addDays(today, 1);
  const [stepPoints, exercises] = await Promise.all([
    googleHealthPoints(
      token,
      "steps",
      `steps.interval.civil_start_time >= "${from}T00:00:00" AND steps.interval.civil_start_time < "${until}T00:00:00"`,
    ),
    googleHealthPoints(
      token,
      "exercise",
      `exercise.interval.civil_start_time >= "${from}T00:00:00" AND exercise.interval.civil_start_time < "${until}T00:00:00"`,
    ),
  ]);
  const out: SyncedActivity[] = [];
  const stepsByDate = new Map<string, number>();
  for (const point of stepPoints) {
    const date = civilDate(point.steps?.interval?.civilStartTime);
    const count = Number(point.steps?.count ?? 0);
    if (date && count > 0) stepsByDate.set(date, (stepsByDate.get(date) ?? 0) + count);
  }
  for (const [date, steps] of stepsByDate) {
    out.push({
      externalId: `pasos-${date}`,
      date,
      type: "Pasos del día",
      name: "Pasos del día (Google Health)",
      distanceM: steps * 0.75,
      movingSeconds: 0,
      calories: 0,
      steps: Math.round(steps),
    });
  }
  for (const point of exercises) {
    const ex = point.exercise ?? {};
    const date = civilDate(ex.interval?.civilStartTime) ||
      String(ex.interval?.startTime ?? "").slice(0, 10);
    const start = Date.parse(ex.interval?.startTime ?? "");
    const end = Date.parse(ex.interval?.endTime ?? "");
    const metrics = ex.metricsSummary ?? {};
    out.push({
      externalId: String(point.name ?? `${date}-${ex.exerciseType ?? "exercise"}-${start}`),
      date,
      type: String(ex.exerciseType ?? "Ejercicio"),
      name: String(ex.exerciseType ?? "Ejercicio"),
      distanceM: Number(metrics.distanceMillimeters ?? 0) / 1000,
      movingSeconds:
        Number.isFinite(start) && Number.isFinite(end) && end > start
          ? Math.round((end - start) / 1000)
          : 0,
      calories: Math.round(Number(metrics.caloriesKcal ?? 0)),
      steps: Math.round(Number(metrics.steps ?? 0)),
    });
  }
  return out;
}

function isoDurationSeconds(value: unknown): number {
  const m = String(value ?? "").match(
    /^P(?:(\d+)D)?T(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/,
  );
  if (!m) return 0;
  return Math.round(
    Number(m[1] ?? 0) * 86400 +
      Number(m[2] ?? 0) * 3600 +
      Number(m[3] ?? 0) * 60 +
      Number(m[4] ?? 0),
  );
}

async function fetchPolarActivities(
  token: string,
  today: string,
): Promise<SyncedActivity[]> {
  const from = addDays(today, -6);
  const headers = { authorization: `Bearer ${token}`, accept: "application/json" };
  const [dailyRes, exerciseRes] = await Promise.all([
    fetch(
      `https://www.polaraccesslink.com/v3/users/activities?from=${from}&to=${today}`,
      { headers },
    ),
    fetch("https://www.polaraccesslink.com/v3/exercises", { headers }),
  ]);
  if (!dailyRes.ok && dailyRes.status !== 204) {
    throw new Error("Polar no respondió. Inténtalo luego.");
  }
  const out: SyncedActivity[] = [];
  const daily = dailyRes.status === 204 ? [] : ((await dailyRes.json()) as any[]);
  for (const day of Array.isArray(daily) ? daily : []) {
    const date = String(day.start_time ?? "").slice(0, 10);
    const steps = Math.round(Number(day.steps ?? 0));
    if (!date || steps <= 0) continue;
    out.push({
      externalId: `pasos-${date}`,
      date,
      type: "Pasos del día",
      name: "Pasos del día (Polar)",
      distanceM: Number(day.distance_from_steps ?? steps * 0.75),
      movingSeconds: isoDurationSeconds(day.active_duration),
      calories: 0,
      steps,
    });
  }
  if (exerciseRes.ok) {
    const exercises = (await exerciseRes.json()) as any[];
    for (const ex of Array.isArray(exercises) ? exercises : []) {
      const date = String(ex.start_time ?? "").slice(0, 10);
      if (!date || date < from || date > today) continue;
      out.push({
        externalId: String(ex.id ?? `${date}-${ex.sport ?? "exercise"}`),
        date,
        type: String(ex.sport ?? "Ejercicio"),
        name: String(ex.sport ?? "Ejercicio"),
        distanceM: Number(ex.distance ?? 0),
        movingSeconds: isoDurationSeconds(ex.duration),
        calories: Math.round(Number(ex.calories ?? 0)),
        steps: 0,
      });
    }
  }
  return out;
}

// Trae las actividades del proveedor y las guarda (sin duplicar).
// Los pasos sincronizados suben el contador del día si son más.
export async function syncProvider(
  accountId: number,
  p: ConnectProvider,
  today: string,
  weightKg: number,
): Promise<{ imported: number; message: string }> {
  if (p === "garmin") {
    // Garmin entrega datos por su API de salud con aprobación del
    // programa de desarrolladores; el OAuth queda listo y la
    // sincronización se enciende con esa aprobación.
    return {
      imported: 0,
      message:
        "Garmin quedó conectado. La sincronización se activa en cuanto Garmin apruebe la app.",
    };
  }
  const token = await freshAccessToken(accountId, p);
  void weightKg;
  const activities =
    p === "googlehealth"
      ? await fetchGoogleHealthActivities(token, today)
      : await fetchPolarActivities(token, today);
  let imported = 0;
  for (const a of activities) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(a.date)) continue;
    const inserted = await db
      .insert(schema.syncedActivities)
      .values({ accountId, provider: p, ...a })
      .onConflictDoUpdate({
        target: [
          schema.syncedActivities.accountId,
          schema.syncedActivities.provider,
          schema.syncedActivities.externalId,
        ],
        set: {
          date: a.date,
          type: a.type,
          name: a.name,
          distanceM: a.distanceM,
          movingSeconds: a.movingSeconds,
          calories: a.calories,
          steps: a.steps,
        },
      })
      .returning({ id: schema.syncedActivities.id });
    if (inserted.length > 0) imported++;
    if (a.steps > 0) {
      const existing = await db
        .select()
        .from(schema.stepDays)
        .where(
          and(
            eq(schema.stepDays.accountId, accountId),
            eq(schema.stepDays.date, a.date),
          ),
        )
        .limit(1);
      const current = existing[0]?.steps ?? 0;
      if (a.steps > current) {
        await db
          .insert(schema.stepDays)
          .values({
            accountId,
            date: a.date,
            steps: a.steps,
            goal: existing[0]?.goal ?? 8000,
            source: p,
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: [schema.stepDays.accountId, schema.stepDays.date],
            set: { steps: a.steps, source: p, updatedAt: new Date() },
          });
      }
    }
  }
  await db
    .update(schema.connectedAccounts)
    .set({ lastSyncAt: new Date(), updatedAt: new Date() })
    .where(
      and(
        eq(schema.connectedAccounts.accountId, accountId),
        eq(schema.connectedAccounts.provider, p),
      ),
    );
  return {
    imported,
    message:
      imported > 0
        ? `Listo: se sincronizaron ${imported} actividad(es) de ${PROVIDERS[p].label}.`
        : `Sin actividades nuevas en ${PROVIDERS[p].label}.`,
  };
}
