-- Ejercicio y Nutrición — migración 0008: notificaciones push.
-- Una suscripción Web Push por dispositivo: el cliente la crea al
-- activar "Avisos con la app cerrada" y el servidor guarda con qué
-- horarios avisarle (agua y ejercicio) y en qué zona horaria vive,
-- para mandar el aviso a la hora local aunque la app esté cerrada.
-- push_sent evita mandar dos veces el mismo aviso el mismo día
-- (si el barrido corre dos veces o Render despierta tarde, el aviso
-- sale una sola vez por día y horario).
-- Idempotente: IF NOT EXISTS en todo.
CREATE TABLE IF NOT EXISTS push_subscriptions (
  id serial PRIMARY KEY,
  account_id integer NOT NULL,
  endpoint text NOT NULL UNIQUE,
  p256dh text NOT NULL,
  auth text NOT NULL,
  timezone text NOT NULL DEFAULT 'America/Cancun',
  water_on integer NOT NULL DEFAULT 1,
  water_start text NOT NULL DEFAULT '08:00',
  water_end text NOT NULL DEFAULT '20:00',
  water_every_h integer NOT NULL DEFAULT 2,
  exercise_on integer NOT NULL DEFAULT 1,
  exercise_time text NOT NULL DEFAULT '07:00',
  -- Horarios de comida aprendidos de la hora en que registra cada
  -- comida (foto de comida / registro diario): "HH:MM" o NULL si
  -- todavía no hay suficientes registros. Sirven para avisar entre
  -- comidas con una colación de su propio plan de dieta.
  breakfast_time text,
  lunch_time text,
  dinner_time text,
  -- Colación de su dieta para cada hueco (primera opción de la
  -- colación de media mañana / de la tarde, con su cantidad): la
  -- manda el cliente desde su dieta; NULL si su plan no trae colación
  -- en ese hueco (p. ej. 3 comidas al día).
  snack_morning text,
  snack_afternoon text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS push_sent (
  id serial PRIMARY KEY,
  subscription_id integer NOT NULL,
  kind text NOT NULL,
  day_key text NOT NULL,
  sent_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (subscription_id, kind, day_key)
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_push_subscriptions_account ON push_subscriptions (account_id);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_push_sent_subscription ON push_sent (subscription_id);
