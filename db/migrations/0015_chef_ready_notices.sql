-- Ejercicio y Nutrición — migración 0015: aviso "tu platillo ya
-- está listo" del chef virtual cuando termina el temporizador.
-- Una fila por temporizador que el cliente programa al iniciar el
-- reloj: si la persona cierra la app, el barrido de push (cada
-- minuto) le manda el aviso a su hora; si la app sigue abierta, el
-- aviso de dentro ya salió y el barrido solo lo marca como
-- entregado, sin mandar nada. Al pausar o reiniciar, el cliente
-- cancela el aviso (cancelled_at). Idempotente: IF NOT EXISTS.
CREATE TABLE IF NOT EXISTS chef_ready_notices (
  id serial PRIMARY KEY,
  account_id integer NOT NULL,
  dish_name text NOT NULL DEFAULT '',
  ready_at timestamptz NOT NULL,
  sent_at timestamptz,
  cancelled_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_chef_ready_notices_due ON chef_ready_notices (ready_at) WHERE sent_at IS NULL AND cancelled_at IS NULL;
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_chef_ready_notices_account ON chef_ready_notices (account_id);
