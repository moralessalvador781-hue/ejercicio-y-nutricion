-- Mejoras tipo Fition (0022, orden de Salvador 2026-12-12):
-- 1) set_logs: peso y repeticiones por serie de cada ejercicio,
--    con marca de serie hecha; de ahí salen «la vez pasada» y el
--    volumen total (kg × reps) del entrenamiento.
-- 2) body_measures + measure_goals: medidas semanales del cuerpo
--    (brazo, pecho, cintura, cadera, muslo, pantorrilla, cuello,
--    peso) y meta por medida («te faltan X cm»).
-- 3) food_logs.meal: en qué comida se registró (desayuno, comida,
--    cena, colacion) para el registro rápido y los macros del día.
-- Idempotente. Las acciones nuevas también crean estas tablas si
-- faltan (ensureFitionTables en server/src/actions.ts), así el
-- despliegue no depende de correr esta migración a mano; queda
-- como registro y se puede aplicar con npm run db:migrate.
CREATE TABLE IF NOT EXISTS set_logs (
  id serial PRIMARY KEY,
  account_id integer NOT NULL,
  date text NOT NULL,
  exercise_id text NOT NULL,
  exercise_name text NOT NULL DEFAULT '',
  set_index integer NOT NULL,
  weight_kg double precision NOT NULL DEFAULT 0,
  reps integer NOT NULL DEFAULT 0,
  done integer NOT NULL DEFAULT 1,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS set_logs_account_date_exercise_set
  ON set_logs (account_id, date, exercise_id, set_index);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_set_logs_account_exercise
  ON set_logs (account_id, exercise_id, date);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS body_measures (
  id serial PRIMARY KEY,
  account_id integer NOT NULL,
  date text NOT NULL,
  measure text NOT NULL,
  value double precision NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS body_measures_account_date_measure
  ON body_measures (account_id, date, measure);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS measure_goals (
  account_id integer NOT NULL,
  measure text NOT NULL,
  target double precision NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (account_id, measure)
);
--> statement-breakpoint
ALTER TABLE food_logs ADD COLUMN IF NOT EXISTS meal text NOT NULL DEFAULT '';
