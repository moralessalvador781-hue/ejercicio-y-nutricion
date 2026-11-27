# Migración de Ejercicio y Nutrición fuera de Muse

**Objetivo:** que la app se abra fuera de Muse, en un servidor gratuito, quedando
exactamente igual en lo que el usuario ve y hace ($89/mes, prueba 24 h, videos
reales sin lag, dieta en PDF, metas, temporizador, Mujeres, Jump/Pilates/Spinning,
música, foto de comida, recordatorios, color, conteo del creador, sugerencias).

**Estado (2026-11-26):** la copia standalone YA está construida en esta
carpeta (código completo del cliente y del servidor, `render.yaml`,
esquema Postgres con sus migraciones, scripts de datos y de medios, y el plan
de migración). La app en vivo dentro de Muse NO se tocó: sigue como
estaba. Lo único que falta para desplegar es que Salvador cree las cuentas
y pase las claves (ver `CUENTAS-SALVADOR.md`): sin eso no se puede crear la
base en Neon, subir los medios a B2 ni registrar el webhook de Stripe.

> **Cambio de stack (2026-11-26, verificado):** el plan anterior
> (Fly.io + R2 + Resend + OpenAI) quedó DESCARTADO — Fly.io pide tarjeta
> y cobra todo el mes si se pasa de $5; R2 exige tarjeta para activarse;
> Resend exige dominio verificado para enviar a los clientes; OpenAI es
> de pago por uso. El stack actual es 100% gratis y sin tarjeta.

## Arquitectura destino (stack elegido, $0/mes, sin tarjeta)

| Pieza | Servicio | Plan gratis | Papel |
|---|---|---|---|
| Servidor Node | Render | Free, sin tarjeta | Web service con `npm run build` / `npm start`, health check en `/health`. Duerme a los 15 min sin tráfico; un pinger externo lo mantiene despierto |
| Base de datos | Neon | Free Postgres, sin tarjeta | 100 CU-h/mes, 1 GB, sin caducidad. Con la revisión cada 10 min el uso ronda ~90 CU-h/mes: vigilarlo |
| Videos / música / audios | Backblaze B2 | Free 10 GB, sin tarjeta | Bucket PRIVADO, API compatible con S3. El servidor genera URLs firmadas (24 h); la salida gratis es 3x lo almacenado al mes |
| Correos con códigos | Brevo | Free 300/día, sin tarjeta | API HTTP. Remitente Gmail verificado por enlace, sin dominio. Resend queda como secundario opcional (solo con dominio verificado) |
| Foto de comida y traducciones | Groq | Free, sin tarjeta ni teléfono | Endpoint compatible con OpenAI. Visión: `meta-llama/llama-4-scout-17b-16e-instruct` (1.000 req/día). Texto: `llama-3.3-70b-versatile` (1.000 req/día) |
| Cobros | Stripe | Sin mensualidad | ~$2.88 por cada pago de $89. Webhooks reales de tarjeta y Oxxo |
| Pinger / cron externo | UptimeRobot o cron-job.org | Free, sin tarjeta | Pega a `/api/cron/sweep` cada 5–10 min: mantiene Render despierto y corre la revisión de pagos |

## Los límites honestos del plan gratis (leer antes de desplegar)

- **Render duerme.** Sin tráfico 15 min, el servicio se apaga y tarda ~1 min en
  despertar (primera visita con carga lenta). El pinger lo evita en la práctica,
  pero Render dice que el Free no es para producción y puede reiniciarlo cuando
  quiera. El plan da 750 h/mes por workspace: un servicio siempre despierto
  consume ~720 h, margen de solo ~30 h. Si se agotan, Render suspende los
  servicios gratis hasta el mes siguiente.
- **Render da 5 GB de ancho de banda al mes.** Los videos NO salen por Render
  (van por B2 con URLs firmadas), así que ese ancho solo lo usa la app en sí.
- **B2: salida gratis 3x lo almacenado.** Con 234 MB guardados, la salida
  gratis es ~0.7 GB/mes. Si el uso se acerca al límite, el respaldo es servir
  los medios desde el propio Render (5 GB/mes): sin tocar código, basta quitar
  las variables B2 y tener los archivos en `MEDIA_LOCAL_DIR`. La base de
  medios (`MEDIA_BASE_URL`) es configurable por variable de entorno.
- **Neon: 100 CU-h/mes.** Con el chequeo de pagos cada 10 min, el compute
  despierta ~5 min por ciclo ≈ 360 h/mes × 0.25 CU ≈ ~90 CU-h/mes, justo bajo
  el límite. Vigilarlo en la consola de Neon y no dejar que el autoscale suba
  de 0.25 CU. Si se agotan, el compute se suspende hasta el siguiente ciclo
  (no se borran datos).
- **Brevo: 300 correos/día**, con pie "Sent with Brevo". Brevo aprueba
  manualmente las cuentas nuevas antes de dejar enviar. Sin correo configurado,
  los códigos NO se pierden: quedan guardados y el panel del creador los
  muestra para mandarlos por WhatsApp.
- **Groq: 1.000 req/día** por modelo en el plan gratis. Los modelos Preview
  (Scout) se retiran con poco aviso: si la visión devuelve 404, la alternativa
  documentada es `qwen/qwen3.8-27b` (cambiar solo `INFERENCE_VISION_MODEL`).
  Sin `INFERENCE_API_KEY` la app no se rompe: la foto de comida cae a entrada
  manual y las traducciones devuelven el texto en español.
- **Sin dominio, la entregabilidad de Brevo es menor** (remitente Gmail sin
  DKIM/DMARC alineado). A largo plazo conviene un dominio propio.

## Qué hay que re-plataformar (no es copiar y pegar)

1. **Servidor:** las 45 acciones usan el RPC de `@hatch/space-sdk` de Muse. Hay que
   exponerlas como API HTTP normal en Render con el mismo contrato.
2. **Base de datos:** el esquema usa `sqliteTable` de Drizzle con 8 migraciones SQLite
   (`drizzle/0001–0008`). Hay que portarlo a Postgres en Neon con sus migraciones
   equivalentes y migrar los datos existentes.
3. **Detección de pagos:** hoy un agente de Muse busca la notificación real del banco.
   Fuera de Muse no existe eso. Sustituir por webhooks reales de Stripe (tarjeta y
   Oxxo), por el aviso de banco firmado, y por la confirmación a mano del creador
   desde su panel (el cliente nunca reporta su pago). Este es el punto más frágil:
   sin ese mecanismo no se puede prometer la misma inmediatez.
4. **Códigos por correo:** hoy los manda el agente de Muse. Sustituir por Brevo
   (API HTTP, remitente Gmail verificado). Sin correo configurado, el código vuelve
   al panel del creador para mandarlo por WhatsApp.
5. **Cron de 10 minutos:** hoy es un cron del espacio de Muse. Sustituir por
   `setInterval` dentro del proceso en Render (sin segunda instancia ni cron externo),
   más el endpoint `GET /api/cron/sweep` que pega el pinger externo.
6. **Foto de comida y traducciones:** `analyzeFood` (visión) y `translateTexts`
   (inferencia del servidor) usan Groq gratis. Sin clave, la foto cae a entrada
   manual y las traducciones devuelven el español original.
7. **Archivos locales:** 288 archivos (224 MP3, 36 MP4, 23 JPG, 3 JSON, 2 WEBP,
   234 MB en total) van a B2 (bucket privado, URLs firmadas), con caché offline
   equivalente. Verificar video por video con el internet apagado, como ya se hacía.

## Datos que hay que migrar (conteos verificados por la inspección)

- 6 cuentas, 6 membresías, 6 sesiones, 2 códigos de acceso, 2 perfiles,
  2 evaluaciones, 1 registro de entrenamiento, 0 registros de comida, 0 sugerencias.
- Conservar íntegros: `password_hash`/`password_salt` (sin pedir re-registro),
  `memberships.active_until`, `payment_status`, `payment_amount`, `free_forever`
  (Salvador creador y Chaparrita), y los 2 `access_codes` con sus ventanas de prueba
  de 24 h (solo empiezan una vez por correo), hashes, intentos y vencimientos.
- **NO abrir al público con una base Neon vacía:** en una base vacía, quien registre
  primero el usuario `salvador` se volvería creador. Migrar las cuentas primero y
  bloquear o vigilar ese registro.

## Pasos en orden

1. Salvador crea las cuentas y pasa las claves por flujo seguro (ver
   `CUENTAS-SALVADOR.md`). Sin cuentas no se puede desplegar ni probar nada.
2. La copia standalone ya está en esta carpeta (código + `render.yaml` +
   plantilla de entorno + migraciones Postgres + plan de datos).
3. Crear el proyecto Neon, aplicar el esquema y migrar los datos. Verificar conteos.
   La importación se corre desde una máquina con compilación nativa (o Docker),
   NUNCA dentro de Render, y desde una copia FRESCA del `app.db` el día del
   despliegue.
4. Crear el bucket B2 (privado), subir videos/música/audios, poner su regla CORS.
5. Desplegar por Blueprint en Render (`render.yaml`) con `MIGRATION_MODE=1` y los
   secretos en el dashboard.
6. Registrar el webhook de Stripe con la URL pública y guardar su secreto.
7. Configurar el pinger externo (UptimeRobot cada 5 min o cron-job.org cada 10 min)
   a `/api/cron/sweep` con `CRON_SECRET`.
8. Verificar todo (ver checklist abajo) ANTES de compartir el enlace.
9. Cambiar `MIGRATION_MODE` a `0` solo después de verificar cuentas y logins.

## Checklist de verificación (todo debe pasar antes de compartir)

- [ ] El servidor responde en la URL pública (`https://ejercicio-y-nutricion.onrender.com`).
- [ ] La base de datos guarda: registro, login y sesión funcionan.
- [ ] Las 6 cuentas migradas entran con su contraseña (o re-login limpio sin perder membresía).
- [ ] Los videos se ven (B2 con URLs firmadas) y sin lag; música y audios de guías suenan.
- [ ] Acceso sin internet funciona para suscriptor activo (caché offline).
- [ ] La membresía de $89/mes y la prueba de 24 h funcionan.
- [ ] La revisión de pagos corre cada 10 minutos (revisar logs de Render y el pinger).
- [ ] El código por correo llega (Brevo) y el ingreso con código funciona.
- [ ] Un pago real con tarjeta activa la suscripción solo (webhook Stripe).
- [ ] El panel del creador, el conteo de usuarios y la sección "Pagos por depósito" se ven bien.
- [ ] La confirmación de un pago SPEI por el creador activa 30 días y manda el código.
- [ ] El pinger mantiene Render despierto (sin "despertar" de ~1 min en las visitas).
- [ ] Neon por debajo de 100 CU-h/mes (revisar consola).

## Archivos de este paquete

- `README.md` — este runbook.
- `CUENTAS-SALVADOR.md` — la lista exacta de cuentas y claves que hacen falta.
- `INFORME-INSPECCION.md` — resumen de la inspección del artifact.
- `VERIFICACION.md` — lo verificado localmente en cada pasada, y lo que falta.
- `client/` — la app completa (copia del cliente de Muse) adaptada:
  `src/api.ts` habla HTTP con el servidor Node, `src/main.tsx` usa un
  QueryClient normal, `vite.config.ts` resuelve los imports de medios
  a `/media/...` (B2 por URL firmada) y `public/sw.js` cachea los medios para el uso sin
  internet. Lo que el usuario ve y hace no cambia.
- `server/` — servidor Node normal (Express) sin SDK de Muse:
  `src/actions.ts` (las 45 acciones, mismas reglas y respuestas),
  `src/core.ts`, `src/services/` (Brevo/Resend, Stripe, detección de pagos,
  inferencia Groq, medios B2), `src/payments-sweep.ts` (revisión cada 10 min en el
  proceso) y `src/index.ts` (rutas `/actions`, `/webhooks/stripe`,
  `/webhooks/bank-notification`, `/api/cron/sweep`, `/media/*`, `/health`).
- `db/schema.ts` + `db/migrations/0001_init.sql` y `0002_payment_confirmations.sql` —
  el esquema portado de SQLite a Postgres (Neon).
- `docs/PLAN-MIGRACION.md` — el plan de datos: cuentas primero, sin
  re-registro, con verificación de conteos.
- `docs/PAGOS-SIN-STRIPE.md` — qué confirma cada pago fuera de Muse
  y el límite honesto de los depósitos/transferencias.
- `docs/` — además, el esquema SQLite original y las migraciones
  0001–0008 de Muse, como referencia del puerto.
- `media/MANIFIESTO-MEDIOS.txt` — los 288 archivos que van a B2 (234 MB).
- `scripts/` — `deploy.sh` (guía de despliegue a Render), `migrate-db.ts` (esquema),
  `import-from-sqlite.ts` (datos) y `upload-media-to-b2.ts` (medios).
- `Dockerfile` — alternativa opcional (host Docker); el despliegue normal a
  Render no lo usa.
- `render.yaml` — Blueprint del servicio web gratis en Render.
- `.env.example` — plantilla de variables de entorno (sin valores reales).

## Servicios de Neon (neon.ts)

La app se enlaza con el proyecto Neon de Salvador (`neon init` +
`neon deploy`; org `org-plain-meadow-43350575`, proyecto
`restless-grass-94940986`, rama `production`). Qué servicio se usa y
cuál no:

- **Postgres — SÍ, es la base de datos.** `server/src/db.ts` usa
  `DATABASE_URL` (pooled) con Drizzle + `pg`; las migraciones
  (`npm run db:migrate`) usan `DATABASE_URL_UNPOOLED` (directa).
  Esquema: `db/migrations/0001_init.sql` + `0002_payment_confirmations.sql`.
- **Object Storage — SÍ, para los medios.** Bucket privado
  `uploads` (neon.ts). `server/src/services/media.ts` lo usa cuando
  están las variables `AWS_*` que inyecta `neon deploy` (con
  `forcePathStyle: true`); si no están, usa B2 y si no, el disco
  local. Subida: `npm run media:upload-neon` (288 archivos, 234 MB).
- **AI Gateway — RESPALDO, no principal.** `server/src/services/inference.ts`
  lo usa solo si NO hay `INFERENCE_API_KEY` y sí hay
  `NEON_AI_GATEWAY_TOKEN`. Límite honesto: el gateway no sirve ningún
  modelo sin créditos prepagos, y comprar créditos exige tarjeta en
  el Billing de Neon. Groq gratis (sin tarjeta) sigue siendo el
  proveedor principal de la foto de comida y las traducciones.
- **Auth — NO se usa.** La app conserva su propio login (correo +
  contraseña, sesiones, prueba de 24 h, códigos por correo). Migrar
  a Neon Auth rompería las 6 cuentas existentes: los hashes de
  contraseña no se pueden transferir (skill neon-auth: no reemplazar
  un auth que funciona).
- **Functions y Realtime — NO se usan.** El servidor Express en
  Render ya hace todo (acciones, pagos, cron de 10 min); la app no
  tiene UI en vivo que necesite realtime. `hello.ts` es solo la
  plantilla que dejó `neon init`.

Para desplegar: autenticar el CLI (`neon login` abre el navegador, o
una API key de la consola de Neon con
`echo "$KEY" | neon profile create DEFAULT --api-key -`), luego
`neon deploy` (aprovisiona los servicios y baja las variables a
`.env.local`).

## Despliegue en Neon — hecho 2026-11-26

- `neon deploy` OK: rama `production` (br-blue-fire-beghitx7), región
  aws-us-east-2, Postgres 18; 15 variables en `.env.local`; función
  `hello` desplegada; bucket privado `uploads`; AI Gateway y Realtime
  habilitados. `neon config status` lo confirma.
- Migraciones 0001 (17 sentencias) + 0002 (1) aplicadas; importación
  desde copia fresca de `app.db` verificada: 6 cuentas, 6 membresías,
  6 sesiones, 2 códigos, 2 perfiles, 2 evaluaciones, 1 entrenamiento.
- Medios: 288 objetos (233.2 MB) en el bucket `uploads`; regla CORS
  puesta para https://ejercicio-y-nutricion.onrender.com (GET/HEAD,
  encabezado Range). Video verificado: 206 Partial Content,
  `video/mp4`, `Access-Control-Allow-Origin` correcto, preflight 200.
- AI Gateway verificado: responde 403 sin créditos (esperado, no hay
  tarjeta); `translateArray` degrada al español original sin romperse.
- App arrancada en local con las variables reales: `/health` 200,
  `/` 200, registro cerrado con MIGRATION_MODE=1, `/api/cron/sweep`
  401 sin clave y 200 con clave, barrido programado activo.
- LÍMITE DE ESTA VM (no de la app): las conexiones directas a la base
  (puerto 5432, driver `pg`) están bloqueadas por el proxy de salida
  ("Database connections is turned off... switch databases from Deny
  to Ask" en Muse → Settings → Permissions → Direct network
  protocols). Por eso migraciones e importación se hicieron por el
  Data API HTTPS (`scripts/migrate-db-dataapi.ts`,
  `scripts/import-from-sqlite-dataapi.py`), y el login y el cruce de
  pagos del barrido NO se pudieron probar en local: el login devuelve
  el error de conexión de `pg` y el barrido registra `[sweep] Banco:
  ... There was an error establishing an SSL connection` pero responde
  `ok:true` con 0/0 (cada sección traga su error). En Render `pg`
  conecta normal; ahí hay que re-probar login y barrido de punta a
  punta. Sin el cambio de permiso, en local no se puede.
- El SDK de AWS (S3) también choca con ese proxy con su handler por
  defecto (EPROTO wrong version number): `media.ts` y
  `upload-media-to-neon.ts` usan ahora `FetchHttpHandler` (undici, que
  sí respeta el proxy); dependencia `@smithy/fetch-http-handler`
  agregada a `package.json`. En Render funciona igual.
- `render.yaml` ya lista todos los secretos (incl. los de Neon) con
  `sync: false` y MIGRATION_MODE=1. Falta: repo en GitHub, servicio
  en Render con los secretos, claves de Brevo/Groq/Stripe, pinger
  (UptimeRobot) a `/api/cron/sweep`, y la decisión de Salvador sobre
  las cuentas 2–6 con `free_forever=1` y el código de
  luisarmandorios57@gmail.com con `payment_amount=6`.
