-- Sección de entrenadores (0025, orden de Salvador 2026-12-13,
-- como Harbiz): el entrenador arma rutinas en un solo lugar y el
-- cliente abre la app y ve su rutina de hoy, siempre la última,
-- sin PDFs por chat. Espejo del modelo de nutriólogos: registro
-- con aprobación del creador, código ENT-XXXXXX, el cliente pone
-- el código y comparte su avance, y el entrenador paga $119/mes
-- por cliente (el cliente le paga a su entrenador con la app
-- incluida). Idempotente. Las acciones también crean estas tablas
-- si faltan (ensureTrainerTables en server/src/core.ts), así el
-- despliegue no depende de correr esta migración a mano.
ALTER TABLE access_codes ADD COLUMN IF NOT EXISTS trainer_id integer;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS trainers (
  id serial PRIMARY KEY,
  account_id integer NOT NULL UNIQUE,
  name text NOT NULL,
  email text NOT NULL,
  specialty text NOT NULL DEFAULT '',
  experience_years integer NOT NULL DEFAULT 0,
  city text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'pendiente',
  code text UNIQUE,
  free_forever integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS trainer_clients (
  id serial PRIMARY KEY,
  client_account_id integer NOT NULL,
  trainer_id integer NOT NULL,
  status text NOT NULL DEFAULT 'activo',
  payment_status text NOT NULL DEFAULT 'pendiente',
  paid_until timestamptz,
  notes text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS trainer_clients_client_trainer
  ON trainer_clients (client_account_id, trainer_id);
--> statement-breakpoint
-- Rutina plantilla: se arma una vez, se asigna a uno o varios
-- clientes y al editarla todos ven la última versión.
CREATE TABLE IF NOT EXISTS trainer_routines (
  id serial PRIMARY KEY,
  trainer_id integer NOT NULL,
  name text NOT NULL,
  focus text NOT NULL DEFAULT '',
  weekday integer,
  day_label text NOT NULL DEFAULT '',
  warmup text NOT NULL DEFAULT '',
  notes text NOT NULL DEFAULT '',
  exercises jsonb NOT NULL DEFAULT '[]'::jsonb,
  active integer NOT NULL DEFAULT 1,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS trainer_assignments (
  id serial PRIMARY KEY,
  routine_id integer NOT NULL,
  trainer_id integer NOT NULL,
  client_account_id integer NOT NULL,
  weekday integer,
  active integer NOT NULL DEFAULT 1,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS trainer_assignments_routine_client
  ON trainer_assignments (routine_id, client_account_id);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_trainer_assignments_client
  ON trainer_assignments (client_account_id);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS trainer_messages (
  id serial PRIMARY KEY,
  trainer_id integer NOT NULL,
  client_account_id integer NOT NULL,
  sender_account_id integer NOT NULL,
  sender_role text NOT NULL,
  text text NOT NULL,
  read_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_trainer_messages_thread
  ON trainer_messages (trainer_id, client_account_id, created_at);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS trainer_completions (
  id serial PRIMARY KEY,
  trainer_id integer NOT NULL,
  client_account_id integer NOT NULL,
  routine_id integer,
  date text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS trainer_completions_unique
  ON trainer_completions (client_account_id, routine_id, date);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_trainer_completions_client
  ON trainer_completions (client_account_id, date);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS trainer_client_payments (
  id serial PRIMARY KEY,
  link_id integer NOT NULL,
  trainer_id integer NOT NULL,
  client_account_id integer NOT NULL,
  amount_mxn integer NOT NULL DEFAULT 119,
  payment_method text NOT NULL DEFAULT '',
  confirmed_by integer,
  confirmed_at timestamptz NOT NULL DEFAULT now(),
  covers_until timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
