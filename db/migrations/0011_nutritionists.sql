-- Ejercicio y Nutrición — migración 0011: paneles de nutriólogos.
-- Un nutriólogo se registra con su cédula profesional, verificada por
-- número contra el Registro Nacional de Profesionistas de la SEP; el
-- creador aprueba cada registro y el nutriólogo recibe un código único
-- (NUT-XXXXXX). El paciente pone el código y acepta compartir su
-- avance: solo así el nutriólogo ve a ese paciente. Cada nutriólogo
-- ve SOLO a sus pacientes; ningún paciente ve a otro paciente ni a
-- pacientes de otros nutriólogos, y ningún nutriólogo ve pagos ni el
-- panel de creador.
-- El nutriólogo hace la dieta de su paciente desde su panel (por
-- comida, con alimento + cantidad + calorías) y queda guardada en
-- doctor_diets. La dieta automática de la app NO se quita: el
-- paciente elige cuál ver; la del doctor solo se activa con el código
-- del nutriólogo y manda sobre la automática cuando está activa.
-- La dieta se ve en digital en la app y en físico, impresa o en PDF.
-- El panel es gratis para el nutriólogo: él trae pacientes que pagan
-- su membresía. Idempotente: IF NOT EXISTS en todo.
CREATE TABLE IF NOT EXISTS nutritionists (
  id serial PRIMARY KEY,
  account_id integer NOT NULL UNIQUE,
  name text NOT NULL,
  email text NOT NULL,
  cedula text NOT NULL,
  cedula_status text NOT NULL DEFAULT 'pendiente',
  cedula_checked_at timestamptz,
  cedula_detail text NOT NULL DEFAULT '',
  cedula_attempts integer NOT NULL DEFAULT 0,
  cedula_last_attempt_at timestamptz,
  status text NOT NULL DEFAULT 'pendiente',
  code text UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS patient_nutritionist_links (
  id serial PRIMARY KEY,
  patient_account_id integer NOT NULL,
  nutritionist_id integer NOT NULL,
  status text NOT NULL DEFAULT 'activo',
  diet_source text NOT NULL DEFAULT 'automatica',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (patient_account_id, nutritionist_id)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS doctor_diets (
  id serial PRIMARY KEY,
  nutritionist_id integer NOT NULL,
  patient_account_id integer NOT NULL,
  meals jsonb NOT NULL,
  calories integer NOT NULL,
  protein_g integer NOT NULL,
  fat_g integer NOT NULL DEFAULT 0,
  carbs_g integer NOT NULL DEFAULT 0,
  water_liters double precision NOT NULL DEFAULT 2,
  notes text NOT NULL DEFAULT '',
  active integer NOT NULL DEFAULT 1,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_nutritionists_code ON nutritionists (code);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_nutritionists_account ON nutritionists (account_id);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_nutritionists_cedula ON nutritionists (cedula);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_links_patient ON patient_nutritionist_links (patient_account_id);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_links_nutritionist ON patient_nutritionist_links (nutritionist_id);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_doctor_diets_patient ON doctor_diets (patient_account_id);
