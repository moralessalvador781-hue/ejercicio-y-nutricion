-- Ejercicio y Nutrición — migración 0020: suscripciones de Stripe.
-- Cobro automático con tarjeta: el cliente paga una sola vez y
-- Stripe cobra solo cada mes (suscripción recurrente). Una fila por
-- suscripción, con el id de Stripe para renovarla y cancelarla.
-- Los pagos únicos de antes (filas de stripe_payments) siguen igual;
-- las renovaciones se guardan como filas nuevas de stripe_payments
-- con el id de la factura, para que el conteo de meses pagados
-- (precio de nuevo usuario $99 los 2 primeros meses) siga correcto.
-- Idempotente: IF NOT EXISTS.
CREATE TABLE IF NOT EXISTS stripe_subscriptions (
  id serial PRIMARY KEY,
  account_id integer,
  guest_email text NOT NULL DEFAULT '',
  stripe_subscription_id text NOT NULL,
  stripe_customer_id text NOT NULL DEFAULT '',
  stripe_schedule_id text NOT NULL DEFAULT '',
  currency_code text NOT NULL DEFAULT 'MXN',
  is_new_user integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'activa',
  cancel_at_period_end integer NOT NULL DEFAULT 0,
  cancel_at timestamptz,
  current_period_end timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  cancelled_at timestamptz
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS stripe_subscriptions_sub_idx
  ON stripe_subscriptions (stripe_subscription_id);
--> statement-breakpoint
ALTER TABLE stripe_payments
  ADD COLUMN IF NOT EXISTS stripe_subscription_id text NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE stripe_payments
  ADD COLUMN IF NOT EXISTS stripe_customer_id text NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE stripe_payments
  ADD COLUMN IF NOT EXISTS stripe_invoice_id text NOT NULL DEFAULT '';
