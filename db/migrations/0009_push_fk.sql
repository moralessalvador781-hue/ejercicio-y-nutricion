-- Ejercicio y Nutrición — migración 0009: cascada de marcas push.
-- push_sent.subscription_id referencia a push_subscriptions(id) con
-- ON DELETE CASCADE: al borrar una suscripción (dispositivo que se
-- da de baja), sus marcas de avisos ya entregados se borran solas
-- en vez de quedar huérfanas. La acción deletePushSubscription
-- también borra las marcas antes, por si la base aún no tiene la FK.
-- Idempotente: IF NOT EXISTS / DO block con guarda.
-- Primero se borran las marcas huérfanas que quedaron de pruebas
-- (suscripción ya borrada sin sus marcas): sin esto la FK no se
-- puede crear.
DELETE FROM push_sent
WHERE subscription_id NOT IN (SELECT id FROM push_subscriptions);
--> statement-breakpoint
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'push_sent_subscription_id_fkey'
  ) THEN
    ALTER TABLE push_sent
      ADD CONSTRAINT push_sent_subscription_id_fkey
      FOREIGN KEY (subscription_id)
      REFERENCES push_subscriptions (id)
      ON DELETE CASCADE;
  END IF;
END $$;
