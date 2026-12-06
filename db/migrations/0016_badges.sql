-- Ejercicio y Nutrición — migración 0016: insignias por cada meta
-- diaria cumplida. Una fila por usuario, meta y día: entrenar,
-- seguir la dieta del día o tomar toda el agua del día. La clave
-- única (cuenta, meta, día) es lo que impide ganar dos veces la
-- misma insignia el mismo día. La app la gana solo cuando la meta
-- se completó de verdad; el teléfono guarda su copia y la manda
-- aquí con el espejo (syncOfflineState). Idempotente: IF NOT EXISTS.
CREATE TABLE IF NOT EXISTS badges (
  id serial PRIMARY KEY,
  account_id integer NOT NULL,
  kind text NOT NULL CHECK (kind IN ('entrenamiento', 'dieta', 'agua')),
  date date NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT badges_account_kind_date_unique UNIQUE (account_id, kind, date)
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_badges_account ON badges (account_id);
