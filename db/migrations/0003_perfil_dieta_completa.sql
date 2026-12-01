-- Ejercicio y Nutrición — migración 0003: datos que completan la dieta.
-- Agrega a `profiles` lo que la evaluación no pedía y la dieta necesita:
-- alergias, condiciones de salud, medicamentos, alimentos que no come,
-- presupuesto y comidas al día. Todas opcionales (nullable): los perfiles
-- que ya existen siguen funcionando y la app usa valores por defecto
-- (presupuesto normal, 5 comidas) cuando están vacías.
-- Aplicar con: npm run db:migrate (aplica db/migrations/*.sql en orden)
-- o con el Data API: node /tmp/run-with-env.mjs .env.local npx tsx scripts/migrate-db-dataapi.ts
-- Idempotente: ADD COLUMN IF NOT EXISTS.
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS allergies text;
--> statement-breakpoint
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS conditions text;
--> statement-breakpoint
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS medications text;
--> statement-breakpoint
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS dislikes text;
--> statement-breakpoint
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS budget text;
--> statement-breakpoint
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS meals_per_day integer;
--> statement-breakpoint
