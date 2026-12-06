-- Ejercicio y Nutrición — migración 0018: avisos push, valores por defecto.
-- Agua hasta las 21:00 (antes 20:00) y horas de comida por defecto
-- (desayuno 9, comida 15, cena 20) para que la colación funcione
-- desde el primer día, sin esperar 14 días de registros. Las filas
-- que ya existen y tienen las horas en NULL toman las de por defecto.
-- Idempotente.
ALTER TABLE push_subscriptions ALTER COLUMN water_end SET DEFAULT '21:00';
--> statement-breakpoint
ALTER TABLE push_subscriptions ALTER COLUMN breakfast_time SET DEFAULT '09:00';
--> statement-breakpoint
ALTER TABLE push_subscriptions ALTER COLUMN lunch_time SET DEFAULT '15:00';
--> statement-breakpoint
ALTER TABLE push_subscriptions ALTER COLUMN dinner_time SET DEFAULT '20:00';
--> statement-breakpoint
UPDATE push_subscriptions
SET breakfast_time = COALESCE(breakfast_time, '09:00'),
    lunch_time = COALESCE(lunch_time, '15:00'),
    dinner_time = COALESCE(dinner_time, '20:00');
