-- Registro de entrenador pagando (orden de Salvador 2026-12-13):
-- el entrenador paga $119 MXN su primer mes para activarse y
-- recibir su código ENT- (transferencia concepto «entrenador» o
-- tarjeta Stripe $129 con comisión incluida). Sin pago confirmado
-- no se activa ni recibe código. El fundador sigue gratis de por
-- vida. Idempotente; ensureTrainerTables en core.ts también crea
-- estas columnas al arrancar, así el despliegue no depende de
-- correr esta migración a mano.
ALTER TABLE trainers ADD COLUMN IF NOT EXISTS registration_payment_status text NOT NULL DEFAULT 'pendiente';
--> statement-breakpoint
ALTER TABLE trainers ADD COLUMN IF NOT EXISTS registration_paid_at timestamptz;
--> statement-breakpoint
ALTER TABLE trainers ADD COLUMN IF NOT EXISTS registration_paid_until timestamptz;
--> statement-breakpoint
ALTER TABLE trainers ADD COLUMN IF NOT EXISTS registration_payment_method text NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE trainers ADD COLUMN IF NOT EXISTS registration_amount_mxn integer;
--> statement-breakpoint
-- Los que ya estaban aprobados antes de esta regla quedan como
-- registro confirmado por 30 días desde hoy (no se les cobra hacia
-- atrás); al vencer, renuevan pagando como todos, sin gracia.
UPDATE trainers
SET registration_payment_status = 'confirmado',
    registration_payment_method = 'anterior',
    registration_paid_until = now() + interval '30 days'
WHERE status IN ('aprobado', 'pausado')
  AND registration_payment_status <> 'confirmado';
