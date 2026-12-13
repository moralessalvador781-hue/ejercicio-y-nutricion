-- Contador de pasos, calorías en vivo y conexión con reloj
-- (Strava/Garmin/Fitbit) (0024, orden de Salvador 2026-12-13:
-- «ponle contador de pasos y contador de calorías para que mande
-- la notificación al reloj», una sola app con todas las apps).
-- Idempotente. Las acciones nuevas también crean estas tablas si
-- faltan (ensureFitionTables en server/src/actions.ts), así el
-- despliegue no depende de correr esta migración a mano.
CREATE TABLE IF NOT EXISTS step_days (
  account_id integer NOT NULL,
  date text NOT NULL,
  steps integer NOT NULL DEFAULT 0,
  goal integer NOT NULL DEFAULT 8000,
  source text NOT NULL DEFAULT 'telefono',
  goal_notified_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (account_id, date)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS step_settings (
  account_id integer PRIMARY KEY,
  goal integer NOT NULL DEFAULT 8000,
  reminders_on integer NOT NULL DEFAULT 1,
  updated_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
-- Cuentas conectadas (reloj): tokens CIFRADOS (AES-256-GCM,
-- services/connect.ts), nunca en claro.
CREATE TABLE IF NOT EXISTS connected_accounts (
  account_id integer NOT NULL,
  provider text NOT NULL,
  access_token_enc text NOT NULL DEFAULT '',
  refresh_token_enc text NOT NULL DEFAULT '',
  expires_at timestamptz,
  athlete_id text NOT NULL DEFAULT '',
  athlete_name text NOT NULL DEFAULT '',
  scopes text NOT NULL DEFAULT '',
  last_sync_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (account_id, provider)
);
--> statement-breakpoint
-- Actividades traídas del reloj: suman calorías quemadas (y pasos
-- si el servicio los manda) al día.
CREATE TABLE IF NOT EXISTS synced_activities (
  id serial PRIMARY KEY,
  account_id integer NOT NULL,
  provider text NOT NULL,
  external_id text NOT NULL,
  date text NOT NULL,
  type text NOT NULL DEFAULT '',
  name text NOT NULL DEFAULT '',
  distance_m double precision NOT NULL DEFAULT 0,
  moving_seconds integer NOT NULL DEFAULT 0,
  calories integer NOT NULL DEFAULT 0,
  steps integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS synced_activities_unique
  ON synced_activities (account_id, provider, external_id);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_synced_activities_account_date
  ON synced_activities (account_id, date);
--> statement-breakpoint
-- Estados OAuth de un solo uso (anti-CSRF), caducan en 15 minutos.
CREATE TABLE IF NOT EXISTS oauth_states (
  state text PRIMARY KEY,
  account_id integer NOT NULL,
  provider text NOT NULL,
  code_verifier text NOT NULL DEFAULT '',
  expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
