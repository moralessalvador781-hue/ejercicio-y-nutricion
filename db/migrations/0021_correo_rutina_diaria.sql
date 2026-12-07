-- Correo diario de la rutina + correo de ánimo (0021).
-- routine_email_prefs: preferencia de baja por correo (token único
-- para darse de baja con un clic). routine_email_sends: un renglón
-- por correo enviado, para no mandar duplicados (clave única por
-- correo, día y tipo).
CREATE TABLE IF NOT EXISTS routine_email_prefs (
  email text PRIMARY KEY,
  opted_out integer NOT NULL DEFAULT 0,
  token text NOT NULL UNIQUE,
  updated_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS routine_email_sends (
  id serial PRIMARY KEY,
  email text NOT NULL,
  day text NOT NULL,
  kind text NOT NULL,
  sent_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS routine_email_sends_email_day_kind
  ON routine_email_sends (email, day, kind);
