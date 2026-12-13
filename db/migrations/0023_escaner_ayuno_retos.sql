-- Escáner de código de barras, ayuno intermitente y retos
-- (0023, orden de Salvador 2026-12-12). Idempotente. Las acciones
-- nuevas también crean estas tablas si faltan
-- (ensureFitionTables en server/src/actions.ts), así el despliegue
-- no depende de correr esta migración a mano.
CREATE TABLE IF NOT EXISTS barcode_products (
  id serial PRIMARY KEY,
  code text NOT NULL UNIQUE,
  name text NOT NULL,
  brand text NOT NULL DEFAULT '',
  kcal_100 double precision NOT NULL,
  protein_100 double precision,
  carbs_100 double precision,
  fat_100 double precision,
  serving_grams double precision,
  source text NOT NULL DEFAULT 'openfoodfacts',
  created_by_account_id integer,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS fasting_sessions (
  id serial PRIMARY KEY,
  account_id integer NOT NULL,
  plan text NOT NULL DEFAULT '16:8',
  target_hours double precision NOT NULL,
  started_at timestamptz NOT NULL,
  ends_at timestamptz NOT NULL,
  ended_at timestamptz,
  completed integer NOT NULL DEFAULT 0,
  notified_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_fasting_account ON fasting_sessions (account_id, started_at);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS challenge_participants (
  account_id integer PRIMARY KEY,
  opted_in integer NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS challenge_likes (
  id serial PRIMARY KEY,
  from_account_id integer NOT NULL,
  to_account_id integer NOT NULL,
  month_key text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS challenge_likes_from_to_month
  ON challenge_likes (from_account_id, to_account_id, month_key);
