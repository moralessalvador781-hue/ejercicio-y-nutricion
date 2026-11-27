#!/bin/bash
# Ejercicio y Nutrición — despliegue a Render Free (sin tarjeta).
# El despliegue es por Blueprint (render.yaml): conectar el
# repositorio en el dashboard de Render (New → Blueprint) y Render
# crea el servicio. Este script NO despliega solo: verifica que el
# paquete está listo y recuerda los pasos manuales.
# Requisitos previos: cuentas creadas (ver CUENTAS-SALVADOR.md) y el
# repositorio con este paquete subido a GitHub/GitLab.
set -e
cd "$(dirname "$0")/.."

echo "== 1. Verificación local (typecheck + build) =="
npm run typecheck
npm run build

echo "== 2. Secretos (poner en el dashboard de Render: Environment) =="
echo "   Nombres exactos de .env.example — el servidor los lee tal cual:"
echo "   DATABASE_URL, BREVO_API_KEY, BREVO_SENDER_EMAIL,"
echo "   INFERENCE_API_KEY (Groq), B2_S3_ENDPOINT, B2_BUCKET,"
echo "   B2_APPLICATION_KEY_ID, B2_APPLICATION_KEY,"
echo "   PAYMENT_CARD_NUMBER, PAYMENT_CLABE,"
echo "   STRIPE_SECRET_KEY, STRIPE_PUBLISHABLE_KEY, STRIPE_WEBHOOK_SECRET,"
echo "   BANK_WEBHOOK_SECRET, INTERNAL_ACTION_SECRET, CRON_SECRET,"
echo "   PUBLIC_BASE_URL, MIGRATION_MODE=1"
echo "   (los valores reales van SOLO en el dashboard, nunca en archivos)"

echo "== 3. Medios a B2 (desde una máquina con los archivos del artifact) =="
echo "   MEDIA_SRC=<client/src del artifact> npm run media:upload-b2"
echo "   (288 archivos, ~234 MB; el bucket B2 queda PRIVADO)"

echo "== 4. Base de datos (Neon) =="
echo "   DATABASE_URL=<redacted> npm run db:migrate"
echo "   Y la importación de datos desde una máquina con compilación"
echo "   nativa (o Docker), NUNCA dentro de Render:"
echo "   DATABASE_URL=<redacted> npm run db:import-sqlite"
echo "   (ver docs/PLAN-MIGRACION.md; MIGRATION_MODE=1 hasta verificar)"

echo "== 5. Despliegue =="
echo "   En Render: New → Blueprint → elegir el repositorio → Apply."
echo "   Render hace build (npm run build) y start (npm start) solo."

echo "== 6. Después del despliegue =="
echo "   - Registrar el webhook de Stripe con la URL pública y guardar"
echo "     STRIPE_WEBHOOK_SECRET en Render."
echo "   - Pinger externo: UptimeRobot (cada 5 min) o cron-job.org"
echo "     (cada 10 min) a https://TU-APP.onrender.com/api/cron/sweep"
echo "     con x-cron-secret: <CRON_SECRET> (o ?key=<CRON_SECRET> si el"
echo "     pinger no puede mandar encabezados, como UptimeRobot gratis)."
echo "   - Verificar el checklist de README.md ANTES de compartir el enlace."
echo "   - MIGRATION_MODE=0 solo DESPUÉS de importar las cuentas y"
echo "     verificar conteos (6/6/6/2/2/2/1) y logins."
