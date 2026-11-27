-- Ejercicio y Nutrición — esquema Postgres (Neon), portado de las
-- migraciones SQLite 0001–0008 del artifact de Muse.
-- Mismos nombres de tabla/columna; los timestamps que en SQLite eran
-- epoch-ms pasan a timestamptz. Aplicar UNA vez sobre la base vacía:
--   npm run db:migrate
-- ORDEN OBLIGATORIO: aplicar el esquema y luego IMPORTAR LOS DATOS
-- (npm run db:import-sqlite) ANTES de abrir la app al público.
-- Con la base vacía, quien registre el usuario "salvador" se vuelve
-- el creador (gratis de por vida + panel de creador).

CREATE TABLE IF NOT EXISTS accounts (
  id serial PRIMARY KEY,
  username text NOT NULL UNIQUE,
  password_hash text NOT NULL,
  password_salt text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS sessions (
  id serial PRIMARY KEY,
  account_id integer NOT NULL,
  token text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS memberships (
  id serial PRIMARY KEY,
  account_id integer NOT NULL UNIQUE,
  payment_status text NOT NULL DEFAULT '',
  payment_method text NOT NULL DEFAULT '',
  payment_reference text NOT NULL DEFAULT '',
  payer_name text NOT NULL DEFAULT '',
  payment_detail text NOT NULL DEFAULT '',
  payment_reported_at timestamptz,
  payment_amount integer,
  active_until timestamptz,
  code_hash text NOT NULL DEFAULT '',
  code_email text NOT NULL DEFAULT '',
  code_expires_at timestamptz,
  code_attempts integer NOT NULL DEFAULT 0,
  code_sent_at timestamptz,
  free_forever integer NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS access_codes (
  id serial PRIMARY KEY,
  email text NOT NULL UNIQUE,
  code_hash text NOT NULL DEFAULT '',
  code_expires_at timestamptz,
  code_attempts integer NOT NULL DEFAULT 0,
  code_sent_at timestamptz,
  guest_token text NOT NULL DEFAULT '',
  trial_started_at timestamptz,
  trial_ends_at timestamptz,
  payment_status text NOT NULL DEFAULT '',
  payment_method text NOT NULL DEFAULT '',
  payment_reference text NOT NULL DEFAULT '',
  payer_name text NOT NULL DEFAULT '',
  payment_detail text NOT NULL DEFAULT '',
  payment_reported_at timestamptz,
  payment_amount integer,
  active_until timestamptz,
  ingreso_code_hash text NOT NULL DEFAULT '',
  ingreso_code_expires_at timestamptz,
  ingreso_code_attempts integer NOT NULL DEFAULT 0,
  ingreso_code_sent_at timestamptz,
  ingreso_verified integer NOT NULL DEFAULT 0,
  pay_code_hash text NOT NULL DEFAULT '',
  pay_code_expires_at timestamptz,
  pay_code_attempts integer NOT NULL DEFAULT 0,
  pay_code_sent_at timestamptz,
  free_forever integer NOT NULL DEFAULT 0,
  account_id integer,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS profiles (
  id serial PRIMARY KEY,
  account_id integer,
  name text NOT NULL,
  sex text NOT NULL CHECK (sex IN ('femenino','masculino')),
  age integer NOT NULL,
  weight_kg double precision NOT NULL,
  height_cm double precision NOT NULL,
  waist_cm double precision,
  neck_cm double precision,
  hip_cm double precision,
  goal text NOT NULL CHECK (goal IN ('bajar_grasa','ganar_musculo','mantenerse')),
  level text NOT NULL CHECK (level IN ('principiante','intermedio','avanzado')),
  place text NOT NULL CHECK (place IN ('gym','casa','ambos')),
  home_equipment text CHECK (home_equipment IS NULL OR home_equipment IN ('ninguno','mancuernas','bandas','mancuernas_bandas')),
  days_per_week integer NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS evaluations (
  id serial PRIMARY KEY,
  account_id integer,
  profile_id integer NOT NULL,
  date text NOT NULL,
  weight_kg double precision NOT NULL,
  bmi double precision NOT NULL,
  body_fat_pct double precision,
  bmr double precision NOT NULL,
  tdee double precision NOT NULL,
  target_calories integer NOT NULL,
  protein_g integer NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS food_logs (
  id serial PRIMARY KEY,
  account_id integer NOT NULL,
  date text NOT NULL,
  detail text NOT NULL,
  calories integer NOT NULL,
  protein_g integer,
  carbs_g integer,
  fat_g integer,
  source text NOT NULL DEFAULT 'foto',
  created_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS suggestions (
  id serial PRIMARY KEY,
  account_id integer NOT NULL,
  text text NOT NULL,
  status text NOT NULL DEFAULT 'pendiente',
  review_note text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  reviewed_at timestamptz
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS workout_logs (
  id serial PRIMARY KEY,
  account_id integer,
  profile_id integer NOT NULL,
  date text NOT NULL,
  day_label text NOT NULL,
  focus text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
-- Tablas nuevas del standalone (Stripe y avisos de banco verificados).
CREATE TABLE IF NOT EXISTS stripe_payments (
  id serial PRIMARY KEY,
  account_id integer,
  guest_email text,
  kind text NOT NULL,
  stripe_session_id text NOT NULL DEFAULT '',
  stripe_payment_intent_id text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'pendiente',
  created_at timestamptz NOT NULL DEFAULT now(),
  paid_at timestamptz
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS bank_notifications (
  id serial PRIMARY KEY,
  amount_mxn double precision NOT NULL,
  concept text NOT NULL DEFAULT '',
  sender_name text NOT NULL DEFAULT '',
  bank_reference text NOT NULL DEFAULT '',
  received_at timestamptz NOT NULL DEFAULT now(),
  raw text NOT NULL DEFAULT '',
  matched_kind text NOT NULL DEFAULT '',
  matched_key text NOT NULL DEFAULT ''
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_sessions_token ON sessions (token);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_profiles_account ON profiles (account_id);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_evaluations_account ON evaluations (account_id);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_workouts_account ON workout_logs (account_id);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_food_account_date ON food_logs (account_id, date);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_stripe_payments_status ON stripe_payments (status);
