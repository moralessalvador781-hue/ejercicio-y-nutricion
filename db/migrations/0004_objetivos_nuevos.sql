-- Ejercicio y Nutrición — migración 0004: objetivos nuevos.
-- La nutrióloga pidió agregar: subir de peso, control de diabetes y
-- cuidado digestivo. El CHECK de profiles.goal solo aceptaba los 3
-- valores originales; se amplía a los 6. Los valores existentes no
-- cambian (bajar_grasa solo cambia de etiqueta en la app).
-- Aplicar con: npm run db:migrate (aplica db/migrations/*.sql en orden)
-- o con el Data API: node scripts/run-with-env.mjs ./node_modules/.bin/tsx scripts/migrate-db-dataapi.ts
-- Idempotente: DROP CONSTRAINT IF EXISTS + ADD CONSTRAINT.
ALTER TABLE profiles DROP CONSTRAINT IF EXISTS profiles_goal_check;
--> statement-breakpoint
ALTER TABLE profiles ADD CONSTRAINT profiles_goal_check CHECK (goal IN ('bajar_grasa','subir_peso','ganar_musculo','mantenerse','diabetes','gastrointestinal'));
--> statement-breakpoint
