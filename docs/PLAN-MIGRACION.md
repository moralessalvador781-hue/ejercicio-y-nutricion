# Plan de migración de datos — de Muse (SQLite) a Neon (Postgres)

**Regla de oro: las cuentas van primero. NO se abre la app al público
con la base vacía.** En esta app el creador es únicamente el usuario
`salvador` (gratis de por vida + panel de creador): si la base pública
estuviera vacía y un desconocido registrara ese usuario, se quedaría
con el papel de creador. Por eso el despliegue nace con
`MIGRATION_MODE=1` (registro público cerrado en el servidor) y solo se
abre cuando las cuentas ya están importadas y verificadas.

## Qué se migra (todo, sin re-registro)

| Tabla | Qué conserva | Por qué importa |
|---|---|---|
| `accounts` | `username`, `password_hash`, `password_salt` idénticos | Cada quien entra con su MISMA contraseña; el algoritmo de hash no cambia (SHA-256 con sal, prefijo `ejercicio-y-nutricion:`) |
| `memberships` | `active_until`, `payment_status`, `payment_amount`, `free_forever`, códigos y su estado | Nadie pierde días ya pagados; Salvador (creador) y Chaparrita siguen gratis de por vida |
| `sessions` | Los tokens tal cual | Quien tenga la sesión abierta en su dispositivo sigue dentro; las sesiones vencen a los 90 días como siempre |
| `access_codes` | Hashes de códigos, intentos, vencimientos, `trial_started_at`/`trial_ends_at`, pago e `ingreso_verified` | La prueba de 24 h solo empieza una vez por correo: quien ya la empezó no la repite ni la pierde; los códigos vigentes siguen valiendo |
| `profiles` | La evaluación actual de cada cuenta (+ filas sin cuenta de la época de un solo usuario, que reclama `salvador`) | Los datos no se recapturan |
| `evaluations` | Todo el historial (peso, IMC, % grasa, TDEE) | La gráfica de progreso llega intacta |
| `workout_logs` | El registro de entrenamientos | El avance no se pierde |
| `food_logs` | El registro de comidas y calorías | Continuidad del conteo diario |
| `suggestions` | Sugerencias con su estado y nota de revisión | Cada cliente sigue viendo SU sugerencia y su resultado |

Conteos verificados en el origen al momento de preparar este plan
(inspección 2026-11-26): **6 cuentas, 6 membresías, 6 sesiones,
2 códigos de acceso, 2 perfiles, 2 evaluaciones, 1 entrenamiento,
0 comidas, 0 sugerencias.** El script de importación imprime los
conteos de origen y destino por tabla y revierte todo si difieren.

## Orden exacto

1. **Crear las cuentas de servicio** (Render, Neon, Backblaze B2,
   Brevo, Groq, Stripe) — ver `CUENTAS-SALVADOR.md`. Sin claves no
   hay despliegue; las claves van por flujo seguro, nunca por chat.
2. **Esquema en Neon:** `DATABASE_URL=<neon> npm run db:migrate`
   (aplica `db/migrations/*.sql`, el puerto Postgres de las
   migraciones SQLite 0001–0008 más las tablas nuevas del
   standalone: `stripe_payments`, `bank_notifications` y
   `payment_confirmations`).
3. **Desplegar con el registro cerrado:** secretos en el dashboard de
   Render con `MIGRATION_MODE=1` y despliegue por Blueprint
   (`render.yaml`). En este modo `register` responde que el registro
   está cerrado; `login` funciona normal.
4. **Importar los datos** desde una copia FRESCA del `app.db` (el
   app.db vivo sigue cambiando: copiarlo el día del despliegue):
   `SQLITE_PATH=<copia-de-app.db> DATABASE_URL=<neon> npm run db:import-sqlite`.
   **OJO: NO se corre dentro de Render.** `better-sqlite3` es
   devDependency y no compila en esta VM ni dentro del contenedor
   del host: correrlo desde una máquina con herramientas de
   compilación nativa (o con Docker), con `DATABASE_URL` apuntando
   a Neon. El script convierte los timestamps epoch-ms de SQLite a
   `timestamptz`, ajusta las secuencias de ids y verifica conteos.
5. **Verificar antes de abrir** (con `MIGRATION_MODE=1` todavía):
   - Entrar con la cuenta `salvador` y con una cuenta normal usando
     sus contraseñas de siempre.
   - La membresía de cada cuenta muestra el mismo `active_until`.
   - Chaparrita y Salvador salen gratis de por vida.
   - Perfiles, historial y entrenamientos coinciden con la app de Muse.
   - Un invitado con prueba vigente sigue en su ventana de 24 h.
6. **Medios a B2:** `MEDIA_SRC=<client/src del artifact> npm run media:upload-b2`
   (288 archivos, ~234 MB; el bucket queda PRIVADO) y poner las
   variables B2 en Render. Probar un video, una canción y un audio
   de guía desde la app ya desplegada (`/media/assets/...`, que
   redirige a la URL firmada de B2), y luego con el internet apagado
   tras la primera carga (service worker). El bucket necesita su
   regla CORS (el script de subida intenta ponerla solo).
7. **Stripe:** registrar el webhook `https://<la-app>/webhooks/stripe`
   (eventos `checkout.session.completed`,
   `checkout.session.async_payment_succeeded`,
   `payment_intent.succeeded`) y guardar `STRIPE_WEBHOOK_SECRET`.
   Activar el método Oxxo en la cuenta.
8. **Banco (depósitos/transferencias):** la vía principal es que el
   creador confirme el pago a mano desde su panel en la app
   (acción `confirmDepositPayment`) después de revisar su banco —
   ver `PAGOS-SIN-STRIPE.md`. Opcional: configurar el reenviador de
   avisos del banco contra `/webhooks/bank-notification` con
   `BANK_WEBHOOK_SECRET`.
9. **Pinger externo:** UptimeRobot (cada 5 min) o cron-job.org
   (cada 10 min) a `https://<la-app>/api/cron/sweep` con
   `x-cron-secret: <CRON_SECRET>` (o `?key=<CRON_SECRET>` si el
   pinger no puede mandar encabezados). Sin pinger, Render duerme
   a los 15 min y la revisión de pagos solo corre al despertar.
10. **Abrir:** cambiar el secreto `MIGRATION_MODE` a `0`, redesplegar
    y compartir el enlace. Recién aquí el registro público se abre,
    con la cuenta `salvador` ya existente: nadie puede ocuparla.
11. **Dejar corriendo el checklist del README** completo antes de
    anunciar la dirección nueva.

## Qué NO se migra

- Nada del lado de Muse: ni el SDK, ni los agentes, ni el cron del
  espacio. Sus equivalentes ya viven en el servidor (Brevo, Stripe,
  barrido de 10 minutos en el proceso, Groq para la inferencia).
- La app de Muse sigue funcionando en paralelo, intacta, hasta que
  Salvador decida lo contrario: esta migración no la apaga ni la toca.

## Si algo sale mal

- La importación es transaccional: si un conteo no cuadra, se
  revierte todo y la base queda como estaba.
- Mientras `MIGRATION_MODE=1`, nadie nuevo puede registrarse: no hay
  ventana en la que la base pública esté vacía y abierta.
- El `app.db` de origen nunca se modifica: el importador lo abre en
  modo solo lectura.
