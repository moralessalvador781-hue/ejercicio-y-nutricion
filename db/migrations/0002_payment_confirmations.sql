-- Ejercicio y Nutrición — migración 0002: registro de confirmaciones
-- de pago por depósito/transferencia hechas por el creador.
-- Aplicar con: npm run db:migrate (aplica db/migrations/*.sql en orden).
-- Idempotente: CREATE TABLE IF NOT EXISTS.
CREATE TABLE IF NOT EXISTS payment_confirmations (
  id serial PRIMARY KEY,
  confirmed_by_account_id integer NOT NULL,
  kind text NOT NULL,
  guest_email text,
  member_username text,
  amount_mxn double precision NOT NULL,
  reference text NOT NULL DEFAULT '',
  method text NOT NULL DEFAULT 'transferencia',
  detail text NOT NULL DEFAULT '',
  email_sent integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
