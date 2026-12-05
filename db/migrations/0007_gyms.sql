-- Ejercicio y Nutrición — migración 0007: gimnasios.
-- Un gimnasio paga una cuota fija al mes ($1,990) y todos sus socios
-- entran a la app con el código del gym, sin pagar los $119
-- individuales. El creador crea el gym, confirma su pago (30 días) y
-- puede pausarlo: al pausar, sus socios pierden el acceso.
-- Los socios quedan ligados al gym con gym_id en su membresía (y en
-- su acceso por correo, que pasa a la membresía al crear su usuario).
-- Idempotente: IF NOT EXISTS en todo.
CREATE TABLE IF NOT EXISTS gyms (
  id serial PRIMARY KEY,
  name text NOT NULL,
  code text NOT NULL UNIQUE,
  status text NOT NULL DEFAULT 'activo',
  payment_status text NOT NULL DEFAULT '',
  payment_method text NOT NULL DEFAULT '',
  payment_reference text NOT NULL DEFAULT '',
  payment_detail text NOT NULL DEFAULT '',
  payment_amount integer,
  active_until timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE memberships ADD COLUMN IF NOT EXISTS gym_id integer;
--> statement-breakpoint
ALTER TABLE access_codes ADD COLUMN IF NOT EXISTS gym_id integer;
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_gyms_code ON gyms (code);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_memberships_gym ON memberships (gym_id);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_access_codes_gym ON access_codes (gym_id);
