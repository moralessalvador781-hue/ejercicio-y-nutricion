// Conexión con el reloj (0024, orden de Salvador 2026-12-13:
// «conecta... para que mande la notificación al reloj», una sola
// app con todas las apps dentro).
//
// Tres vías oficiales por OAuth, sin pasar por Apple/Google:
//  - Strava:  registro gratis en strava.com/settings/api
//             (STRAVA_CLIENT_ID / STRAVA_CLIENT_SECRET).
//  - Fitbit:  registro gratis en dev.fitbit.com/apps
//             (FITBIT_CLIENT_ID / FITBIT_CLIENT_SECRET).
//  - Garmin:  Garmin Connect Developer Program (gratis, con
//             aprobación) (GARMIN_CLIENT_ID / GARMIN_CLIENT_SECRET).
// Sin llaves en el entorno, el botón de la app dice «Próximamente:
// estamos activando la conexión» y nada falla.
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

export type ConnectProvider = "strava" | "garmin" | "fitbit";
export const CONNECT_PROVIDERS: ConnectProvider[] = [
  "strava",
  "garmin",
  "fitbit",
];

export function isConnectProvider(v: string): v is ConnectProvider {
  return (CONNECT_PROVIDERS as string[]).includes(v);
}

interface ProviderConfig {
  label: string;
  clientIdEnv: string;
  clientSecretEnv: string;
  authorizeUrl: string;
  tokenUrl: string;
  scope: string;
  // Garmin usa OAuth2 con PKCE; Strava/Fitbit, código clásico.
  pkce: boolean;
  // Fitbit pide el secreto en el encabezado Basic, no en el cuerpo.
  basicAuth: boolean;
}

export const PROVIDERS: Record<ConnectProvider, ProviderConfig> = {
  strava: {
    label: "Strava",
    clientIdEnv: "STRAVA_CLIENT_ID",
    clientSecretEnv: "STRAVA_CLIENT_SECRET",
    authorizeUrl: "https://www.strava.com/oauth/authorize",
    tokenUrl: "https://www.strava.com/oauth/token",
    scope: "activity:read_all",
    pkce: false,
    basicAuth: false,
  },
  garmin: {
    label: "Garmin",
    clientIdEnv: "GARMIN_CLIENT_ID",
    clientSecretEnv: "GARMIN_CLIENT_SECRET",
    authorizeUrl: "https://connect.garmin.com/oauth2Confirm",
    tokenUrl: "https://diauth.garmin.com/di-oauth2-service/oauth/token",
    scope: "",
    pkce: true,
    basicAuth: true,
  },
  fitbit: {
    label: "Fitbit",
    clientIdEnv: "FITBIT_CLIENT_ID",
    clientSecretEnv: "FITBIT_CLIENT_SECRET",
    authorizeUrl: "https://www.fitbit.com/oauth2/authorize",
    tokenUrl: "https://api.fitbit.com/oauth2/token",
    scope: "activity profile",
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
  { label: string; configured: boolean }
> {
  return {
    strava: { label: "Strava", configured: providerConfigured("strava") },
    garmin: { label: "Garmin", configured: providerConfigured("garmin") },
    fitbit: { label: "Fitbit", configured: providerConfigured("fitbit") },
  };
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
  if (p === "strava") params.set("approval_prompt", "auto");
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
  expires_at?: number; // Strava: epoch en segundos
  scope?: string;
  athlete?: { id?: number; firstname?: string; lastname?: string };
  user_id?: string; // Fitbit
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
  const expiresAt = tok.expires_at
    ? new Date(tok.expires_at * 1000)
    : tok.expires_in
      ? new Date(Date.now() + tok.expires_in * 1000)
      : null;
  const athleteName = tok.athlete
    ? [tok.athlete.firstname, tok.athlete.lastname].filter(Boolean).join(" ")
    : "";
  const athleteId = tok.athlete?.id
    ? String(tok.athlete.id)
    : (tok.user_id ?? "");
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
  const expiresAt = tok.expires_at
    ? new Date(tok.expires_at * 1000)
    : tok.expires_in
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

async function fetchStravaActivities(
  token: string,
  weightKg: number,
): Promise<SyncedActivity[]> {
  const after = Math.floor((Date.now() - 7 * 24 * 3600 * 1000) / 1000);
  const res = await fetch(
    `https://www.strava.com/api/v3/athlete/activities?after=${after}&per_page=50`,
    { headers: { authorization: `Bearer ${token}` } },
  );
  if (!res.ok) throw new Error("Strava no respondió. Inténtalo luego.");
  const list = (await res.json()) as Array<Record<string, unknown>>;
  return list.map((a) => {
    const distanceM = Number(a.distance ?? 0);
    const kcal =
      typeof a.calories === "number" && a.calories > 0
        ? Math.round(a.calories)
        : estimateActivityCalories(distanceM, weightKg);
    return {
      externalId: String(a.id),
      date: String(a.start_date_local ?? "").slice(0, 10),
      type: String(a.sport_type ?? a.type ?? ""),
      name: String(a.name ?? ""),
      distanceM,
      movingSeconds: Number(a.moving_time ?? 0),
      calories: kcal,
      steps: 0,
    };
  });
}

async function fetchFitbitActivities(
  token: string,
  today: string,
): Promise<SyncedActivity[]> {
  const out: SyncedActivity[] = [];
  // Resumen del día: pasos y calorías de actividad de Fitbit.
  const res = await fetch(
    `https://api.fitbit.com/1/user/-/activities/date/${today}.json`,
    { headers: { authorization: `Bearer ${token}` } },
  );
  if (!res.ok) throw new Error("Fitbit no respondió. Inténtalo luego.");
  const data = (await res.json()) as {
    summary?: { steps?: number; activityCalories?: number };
    activities?: Array<Record<string, unknown>>;
  };
  for (const a of data.activities ?? []) {
    out.push({
      externalId: String(a.logId ?? `${today}-${a.activityId ?? ""}`),
      date: today,
      type: String(a.name ?? ""),
      name: String(a.name ?? ""),
      distanceM: Number(a.distance ?? 0) * 1000,
      movingSeconds: Math.round(Number(a.duration ?? 0) / 1000),
      calories: Math.round(Number(a.calories ?? 0)),
      steps: Math.round(Number(a.steps ?? 0)),
    });
  }
  const steps = Math.round(Number(data.summary?.steps ?? 0));
  if (steps > 0) {
    out.push({
      externalId: `pasos-${today}`,
      date: today,
      type: "Pasos del día",
      name: "Pasos del día (Fitbit)",
      distanceM: steps * 0.75,
      movingSeconds: 0,
      calories: 0, // las calorías de pasos se calculan aparte
      steps,
    });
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
  const activities =
    p === "strava"
      ? await fetchStravaActivities(token, weightKg)
      : await fetchFitbitActivities(token, today);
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
