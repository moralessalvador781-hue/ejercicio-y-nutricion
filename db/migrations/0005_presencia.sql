-- Ejercicio y Nutrición — migración 0005: presencia (Conectados ahora).
-- El panel del creador muestra quién está conectado en tiempo real:
-- la sesión necesita saber su última actividad. Las sesiones viejas
-- quedan en NULL hasta su próximo latido del cliente; el servidor las
-- ignora (no cuentan como conectadas).
-- Aplicar con: npm run db:migrate (aplica db/migrations/*.sql en orden)
-- o con el Data API: node scripts/run-with-env.mjs ./node_modules/.bin/tsx scripts/migrate-db-dataapi.ts
-- Idempotente: ADD COLUMN IF NOT EXISTS.
ALTER TABLE sessions ADD COLUMN IF NOT EXISTS last_seen_at timestamptz;
--> statement-breakpoint
