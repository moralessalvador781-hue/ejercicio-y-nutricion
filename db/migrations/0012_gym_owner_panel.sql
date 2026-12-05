-- Ejercicio y Nutrición — migración 0012: panel del dueño del gimnasio.
-- El creador crea la cuenta de cada gym (gyms.owner_account_id) y el
-- dueño entra con su propia cuenta a su propio panel: solo ve a sus
-- clientes, nunca a los de otros gyms, ni pagos de la app, ni el panel
-- de creador.
-- El gym agrega a cada cliente a mano (nombre + apellido) y la página
-- le genera su usuario y su contraseña (la contraseña es el código).
-- El cliente entra a la app con ese usuario y esa contraseña.
-- Cada mes el gym marca quién pagó su mes en el gym: al que pagó se
-- le activa el acceso 30 días (paid_until); al que no pagó se le
-- cierra. El socio paga en el gym; el gym paga a Salvador ($1,990).
-- Los socios viejos del código compartido (sin fila en gym_members)
-- siguen con la regla anterior: acceso mientras el gym esté activo.
-- Idempotente: IF NOT EXISTS en todo.
ALTER TABLE gyms ADD COLUMN IF NOT EXISTS owner_account_id integer;
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS idx_gyms_owner_account ON gyms (owner_account_id);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS gym_members (
  id serial PRIMARY KEY,
  gym_id integer NOT NULL,
  account_id integer NOT NULL UNIQUE,
  first_name text NOT NULL,
  last_name text NOT NULL,
  paid integer NOT NULL DEFAULT 0,
  paid_until timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_gym_members_gym ON gym_members (gym_id);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_gym_members_account ON gym_members (account_id);
