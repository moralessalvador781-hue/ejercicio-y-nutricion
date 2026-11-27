# Verificación local (2026-11-26, sin cuentas)

Hecho en esta VM, sin cuentas de Fly.io, Neon, Cloudflare, Resend, Stripe ni
OpenAI. Lo que se pudo probar localmente, se probó; lo que necesita cuentas o
un despliegue real, queda marcado como NO verificado.

## Verificado: SÍ pasa

- **fly.toml — sintaxis TOML válida** (python tomllib): app
  `ejercicio-y-nutricion`, región `mia`, `auto_stop_machines = "off"`,
  `min_machines_running = 1`, `internal_port = 8080`, health check `GET /health`.
  `flyctl config validate` exige login, así que la validación contra Fly.io
  queda pendiente de la cuenta de Salvador.
- **flyctl v0.3.187** instalado en `bin/flyctl` (copia local; el instalador
  oficial falló por permisos de `chown` en este sandbox, se descargó el binario
  directo de GitHub).
- **Dependencias:** `npm install --ignore-scripts` instala 370 paquetes.
  `npm ci` falla porque el export no trae `package-lock.json` (generarlo en el
  deploy o incluirlo). La compilación nativa de `better-sqlite3` falla en este
  sandbox (EPERM al extraer headers de Node); ese paquete solo lo usa
  `db:import-sqlite` y en Docker corre como root, así que debe compilar ahí.
- **Typecheck del servidor: limpio.** Se corrigieron 5 errores del export:
  - `server/src/services/detection.ts` importaba `./db.js` y `./core.js`;
    son `../db.js` y `../core.js` (el archivo vive en `services/`).
  - `server/src/actions.ts`: `Handler` tenía `args: never`; es `args: unknown`
    (los 3 errores de `detection.ts` por `any` implícito eran cascada del import
    roto).
- **Build: OK.** Cliente vite (945 módulos, ~5 s), servidor tsc sin errores.
- **Arranque (smoke test, DATABASE_URL falso):** el servidor arranca, responde
  `GET /health` con `{"ok":true,"app":"ejercicio-y-nutricion"}`, sirve el
  cliente real en `/` (index.html), `/sw.js` responde 200, y el log muestra
  `[sweep] Revisión de pagos cada 10 minutos: activa`.
- **Entrypoint corregido:** tsc emite con estructura espejo
  (`server/dist/server/src/index.js`) porque `server/src/db.ts` importa
  `../../db/schema.ts`. Se corrigió `package.json` (`start`) y el `CMD` del
  Dockerfile a esa ruta real, y la resolución de `clientDist` ahora prueba la
  ruta de desarrollo (`../../client/dist`) y la de producción
  (`../../../../client/dist`). Sin esto, el servidor arrancaba pero `/`
  devolvía 503.
- **Estructura del export:** 58 archivos; cliente React + servidor Express con
  45 acciones; `db/migrations/0001_init.sql` (Postgres); `scripts/` con
  `migrate-db.ts`, `import-from-sqlite.ts` y `upload-media-to-r2.ts` (lee los
  288 archivos de `media/MANIFIESTO-MEDIOS.txt` desde `MEDIA_SRC` = `client/src`
  del artifact); `docs/PLAN-MIGRACION.md` y `docs/PAGOS-SIN-STRIPE.md`.

## Corregido en esta revisión (cambios sobre el export del constructor)

1. Imports `../db.js` / `../core.js` en `services/detection.ts`.
2. Tipo `Handler`: `args: never` → `args: unknown` en `actions.ts`.
3. `start` y `CMD` del Dockerfile → `node server/dist/server/src/index.js`.
4. `clientDist` con candidatos dev/prod en `server/src/index.ts`.

## NO verificado (falta cuentas / entorno real)

- **Docker build** (no hay Docker en esta VM). El Dockerfile es nuevo y no se
  ha construido.
- **Despliegue a Fly.io**, conexión real a Neon, subida a R2, envío con Resend,
  webhook de Stripe, login/membresía de punta a punta, revisión de 10 minutos
  contra una base real, videos desde R2 y uso sin internet.
- **Import de SQLite** (necesita el `app.db` real del artifact y
  `better-sqlite3` nativo, que no compila en este sandbox).
- **Validación de `fly.toml` contra Fly.io** (exige login).
- **Cuenta Stripe real** (solo consta la de prueba «ULTRASTORE»).
- **Tamaño total del bundle de medios** y costo real de R2/Fly.io con tráfico.

## Aviso: secretos en `.env.example`

`.env.example` incluye en texto plano el número de tarjeta y la CLABE de cobro
que la app muestra a los usuarios para pagar (son los datos de destino de los
depósitos/transferencias). No se reproducen aquí. Tratar ese archivo como
sensible: no compartir la carpeta en público y pasar esos valores solo como
secretos de Fly.io (`flyctl secrets set`). Valorar quitarlos del ejemplo y
dejarlos únicamente en secretos.

## Pendiente que necesita Salvador (resumen)

Ver `CUENTAS-SALVADOR.md` para el detalle. Falta: cuenta Fly.io + tarjeta,
cuenta Neon + `DATABASE_URL`, cuenta Cloudflare R2 + token, cuenta Resend + API
key + dominio remitente verificado, cuenta Stripe real + claves + secreto del
webhook, y una API key de OpenAI (o compatible) para foto de comida y
traducciones (`INFERENCE_API_KEY`; es de pago por uso, no gratis).

---

# Segunda pasada: nuevo stack sin tarjeta (2026-11-26)

Cambios de stack verificados contra investigación del mismo día: Fly.io
pide tarjeta (descartado), R2 exige tarjeta para activarse (descartado),
Resend exige dominio verificado para enviar a clientes (queda como
secundario), OpenAI es de pago por uso (descartado). Stack nuevo:
**Render Free + Neon + Backblaze B2 + Brevo + Groq + pinger externo**.

## Verificado: SÍ pasa (esta VM, con Postgres 16 local instalado por apt)

- **Medios:** 288 archivos en el artifact
  (`~/workspace/ts-spaces/ejercicio-y-nutricion/client/src/assets`), 234 MB
  (224 mp3, 36 mp4, 23 jpg, 3 json, 2 webp). Comparación exacta contra
  `media/MANIFIESTO-MEDIOS.txt`: sin diferencias.
- **Typecheck del servidor: limpio. Build: OK** (cliente vite 945 módulos,
  servidor tsc sin errores).
- **Migraciones en Postgres local:** `0001_init.sql` y la nueva
  `0002_payment_confirmations.sql` aplicadas; 12 tablas, incluida
  `payment_confirmations`.
- **Arranque (DATABASE_URL local, sin Stripe/Brevo/Groq/B2):** `/health`
  responde `{"ok":true,"app":"ejercicio-y-nutricion"}`, `/` sirve el
  cliente, el log muestra `[sweep] Revisión de pagos cada 10 minutos: activa`.
- **GET /api/cron/sweep:** sin secreto → 401; secreto malo → 401;
  `?key=<CRON_SECRET>` → 200 `{"ok":true,"stripeActivated":0,"bankMatched":0}`;
  encabezado `x-cron-secret` → 200.
- **GET /media/*:** sin B2 → 503 sin romperse; con `MEDIA_LOCAL_DIR` con un
  archivo → 200 `image/jpeg`; archivo inexistente → 503; traversal
  (`..` y `%2e%2e`) → 404. Con credenciales B2 FALSAS → 302 a URL firmada
  SigV4 correcta (`https://<bucket>.s3.us-west-004.backblazeb2.com/...`,
  `X-Amz-Expires=86400`, región deducida del endpoint). El cliente
  compilado resuelve los medios a `/media/assets/...`.
- **Flujo creador → SPEI (base local, 17 pasos, todos pasan):** registro de
  `salvador` y de un usuario normal; invitado en espera y miembro en espera
  listados en `listPendingDepositPayments`; usuario normal bloqueado;
  `confirmDepositPayment` invitado → 30 días activos (hasta 2026-12-26),
  `emailSent:false`, código devuelto al panel; fila en
  `payment_confirmations` (quién/cuándo/monto/referencia); doble
  confirmación rechazada; confirmación de miembro igual; historial con las
  2 confirmaciones; el invitado canjea el código con `confirmIngresoCode`
  → `ingresoVerified:true`, `canCreateAccount:true`.
- **analyzeFood sin inferencia:** con foto y sin calorías manuales → error
  claro ("la estimación automática todavía no está configurada... anota las
  calorías a mano"). Con `manualCalories` → entrada guardada con
  `source:"manual"`, 450 kcal.
- **translateTexts sin inferencia:** devuelve los textos originales en
  español; el log avisa `[inference] INFERENCE_API_KEY sin configurar`.
- **Stripe sin claves:** `requestCardPayment` → error "El pago con tarjeta
  no está configurado todavía." (no se cae); webhook `/webhooks/stripe`
  → 503 "Stripe no está configurado."
- **Sin valores reales en archivos:** grep de los valores de tarjeta/CLABE
  retirados de `.env.example` y de los defaults de `core.ts`: cero
  coincidencias fuera de `node_modules`/dist.
- **render.yaml:** YAML válido (python yaml). `fly.toml` y `bin/flyctl`
  eliminados.

## NO verificado (falta cuentas / entorno real)

- **Subida real a B2** (sin cuenta B2: no hay bucket ni credenciales). El
  script `upload-media-to-b2.ts` no se ha corrido; la regla CORS del bucket
  tampoco se ha puesto. **Si al crear la cuenta B2 pidiera tarjeta, NO
  ponerla: el respaldo es servir los medios desde Render.**
- **Envío real con Brevo** (sin API key): solo se verificó que sin correo
  configurado el código queda guardado y el panel lo devuelve
  (`emailSent:false`). Falta: crear la cuenta Brevo, verificar el remitente
  Gmail y aprobar la cuenta.
- **Groq real** (sin API key): los modelos por defecto son los de la
  investigación verificada (visión `meta-llama/llama-4-scout-17b-16e-instruct`,
  texto `llama-3.3-70b-versatile`). OJO: una búsqueda web previa indicaba
  que Scout se retiró para cuentas gratis en jul 2026; la investigación
  verificada lo lista como modelo gratis con visión (1.000 req/día) según
  los docs de rate limits de Groq. **Hay que confirmar con una clave real:**
  si la visión devuelve 404, cambiar solo `INFERENCE_VISION_MODEL` a
  `qwen/qwen3.8-27b`.
- **Despliegue a Render**, conexión real a Neon, webhook de Stripe con
  claves live, login/membresía de punta a punta en producción, pinger
  externo real, videos desde B2 con CORS y uso sin internet en teléfono.
- **Import de SQLite** (`db:import-sqlite`): `better-sqlite3` no compila en
  esta VM; debe correrse desde una máquina con compilación nativa o Docker,
  con `DATABASE_URL` a Neon y desde una copia FRESCA del `app.db`.
- **Docker build** (no hay Docker en esta VM). El Dockerfile es alternativo
  y no se ha construido.

## Pendiente que necesita Salvador (resumen)

Ver `CUENTAS-SALVADOR.md` para el detalle. Falta: cuenta Render (sin
tarjeta) + repositorio, cuenta Neon + `DATABASE_URL`, cuenta Backblaze B2
+ credenciales (confirmar que no pide tarjeta al registrarse), cuenta
Brevo + API key + remitente Gmail verificado, cuenta Groq + API key,
cuenta Stripe real + claves live + secreto del webhook, y la cuenta de
UptimeRobot o cron-job.org para el pinger con `CRON_SECRET`.
