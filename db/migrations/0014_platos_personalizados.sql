-- Ejercicio y Nutrición — migración 0014: platos armados por el usuario ("Arma tu plato").
-- Cada usuario puede guardar un plato por comida del día (Desayuno, Comida, Cena...):
-- reemplaza esa comida en su dieta automática. Un plato por cuenta y comida
-- (UNIQUE), solo su dueño lo ve; el servidor nunca lo muestra a otro usuario.
-- Si el paciente tiene dieta del doctor activa y pagada, no puede guardar
-- (lo frena la acción saveCustomPlate, no la base).
-- Idempotente: IF NOT EXISTS en todo.
CREATE TABLE IF NOT EXISTS custom_plates (
  id serial PRIMARY KEY,
  account_id integer NOT NULL,
  meal_name text NOT NULL,
  name text NOT NULL DEFAULT '',
  items text NOT NULL DEFAULT '[]',
  calories integer NOT NULL DEFAULT 0 CHECK (calories >= 0),
  protein_g double precision NOT NULL DEFAULT 0 CHECK (protein_g >= 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(account_id, meal_name)
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_custom_plates_account ON custom_plates (account_id);
-- Nota: en la base en vivo los CHECK de calories/protein_g se agregaron
-- con ALTER TABLE tras aplicar la migración (la primera versión de este
-- archivo no los traía). Una instalación nueva ya los trae de aquí.
