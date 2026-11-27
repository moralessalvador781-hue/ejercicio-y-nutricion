# Qué necesita Salvador para cada cuenta

**Regla:** no se crea ninguna cuenta sin él. Su correo es el que debe quedar como
dueño de cada cuenta. Las claves y secretos se pasan por flujo seguro, NUNCA por
chat. Sin estas cuentas no se puede desplegar ni probar nada.

**Ninguna cuenta de este stack pide tarjeta.** Eso se verificó el 2026-11-26.
El plan anterior (Fly.io + R2 + Resend + OpenAI) quedó descartado: Fly.io y R2
piden tarjeta, Resend exige dominio verificado y OpenAI es de pago por uso.

## 1. Render (el servidor) — NO pide tarjeta

- **Crear en:** https://render.com (Sign up).
- **Correo:** el de Salvador (moralessalvador781@gmail.com).
- **Verificación:** confirmar el correo que le llega.
- **Servicio:** después de subir el paquete a un repositorio (GitHub/GitLab),
  en Render: New → Blueprint → elegir el repositorio → Apply. El servicio se
  crea desde `render.yaml` (plan Free, región Oregon).
- **Secretos:** en el dashboard del servicio → Environment, poner los valores
  de `.env.example` (DATABASE_URL, claves de Brevo/B2/Groq/Stripe, etc.).
- **Límites a saber:** el servicio duerme a los 15 min sin tráfico (despierta
  en ~1 min); el pinger externo lo mantiene despierto. 750 h/mes por workspace
  (~720 h las consume un servicio siempre despierto: margen de ~30 h).
- **Qué me debe pasar (por flujo seguro):** nada de la cuenta en sí — el
  despliegue se hace desde su sesión de Render. Nunca la contraseña por chat.

## 2. Neon (la base de datos) — NO pide tarjeta

- **Crear en:** https://neon.tech (Sign up).
- **Correo:** el de Salvador.
- **Verificación:** confirmar el correo.
- **Proyecto:** crear un proyecto nuevo, región más cercana (US East), Postgres.
- **Configuración:** compute mínimo 0.25 CU (así viene en Free). No tocar el resto.
- **Límites a vigilar:** 100 CU-h/mes; con la revisión de pagos cada 10 min el
  uso ronda ~90 CU-h/mes. Revisar la consola de Neon cada semana.
- **Qué me debe pasar (por flujo seguro):** la cadena de conexión `DATABASE_URL`
  del proyecto (la muestra el dashboard de Neon al crear el proyecto). Nunca por chat.

## 3. Backblaze B2 (los videos) — NO pide tarjeta (confirmar al registrarse)

- **Crear en:** https://www.backblaze.com (Sign up → B2 Cloud Storage).
- **Correo:** el de Salvador.
- **Verificación:** confirmar el correo.
- **Bucket:** crear un bucket PRIVADO (nombre sugerido:
  `ejercicio-nutricion-media`). Los buckets públicos exigen historial de pago
  o tarjeta: el bucket debe quedar privado y la app sirve los videos con URLs
  firmadas.
- **Application Key:** en B2 → App Keys → crear una key con acceso solo a ese
  bucket (lectura y escritura). Anotar el Key ID, la Application Key y el
  endpoint S3 que muestra el panel (formato
  `https://s3.<region>.backblazeb2.com`).
- **CORS:** el bucket necesita una regla CORS (origen = la URL pública de la
  app, métodos GET y HEAD, encabezado Range) para que el service worker pueda
  cachear los videos y se vean sin internet. El script de subida intenta
  ponerla solo; si falla, se pone a mano en el panel de B2.
- **Límites:** 10 GB siempre gratis; salida gratis hasta 3x lo almacenado al
  mes (con 234 MB guardados, ~0.7 GB/mes). Si el uso crece, el respaldo es
  servir los medios desde Render (5 GB/mes).
- **OJO:** varias fuentes secundarias dicen que el registro no pide tarjeta,
  pero hay que confirmarlo al registrarse. **Si al crear la cuenta B2 pidiera
  tarjeta, NO ponerla: avisar.** El respaldo es empaquetar los medios en
  Render (servirlos desde el propio servicio, 5 GB/mes de ancho de banda).
- **Qué me debe pasar (por flujo seguro):** endpoint S3, nombre del bucket,
  Key ID y Application Key. Nunca por chat.

## 4. Brevo (los correos con códigos) — NO pide tarjeta ni dominio

- **Crear en:** https://www.brevo.com (Sign up).
- **Correo:** el de Salvador.
- **Verificación:** confirmar el correo.
- **API key:** crear una API key (SMTP) y guardarla.
- **Remitente Gmail verificado:** en Brevo → Senders & IP → añadir
  moralessalvador781@gmail.com como remitente (Single Sender Verification) y
  hacer clic en el enlace de confirmación que Brevo manda a ese correo. Sin
  ese paso, Brevo no deja enviar. Brevo además aprueba manualmente las cuentas
  nuevas antes de dejar enviar (puede tardar).
- **Límites:** 300 correos/día gratis; los correos llevan pie "Sent with Brevo".
- **Qué me debe pasar (por flujo seguro):** la API key. Nunca por chat.

## 5. Groq (foto de comida y traducciones) — NO pide tarjeta ni teléfono

- **Crear en:** https://console.groq.com (Sign up).
- **Correo:** el de Salvador (solo correo y contraseña).
- **API key:** crear una API key y guardarla.
- **Modelos (ya puestos por defecto en el servidor):** visión
  `meta-llama/llama-4-scout-17b-16e-instruct` (1.000 req/día) y texto
  `llama-3.3-70b-versatile` (1.000 req/día).
- **Qué me debe pasar (por flujo seguro):** la API key. Nunca por chat.

## 6. Stripe (los cobros) — cuenta YA EXISTE, falta verificar que sea la real

- La investigación y la inspección solo encontraron constancia de una cuenta de
  PRUEBA («ULTRASTORE») en el conector de Muse. No hay constancia de la cuenta
  real del dueño conectada para tarjeta/Oxxo fuera de Muse.
- **Salvador debe confirmar:** que su cuenta real de Stripe está activa y con qué
  correo está creada.
- **Después del despliegue:** en el dashboard de Stripe → Developers → Webhooks →
  agregar el endpoint `https://ejercicio-y-nutricion.onrender.com/webhooks/stripe`
  (eventos `checkout.session.completed`,
  `checkout.session.async_payment_succeeded`, `payment_intent.succeeded`) y copiar
  el secreto de firma.
- **Qué me debe pasar (por flujo seguro):** Secret Key (empieza con `sk_live_`),
  Publishable Key (`pk_live_`) y el secreto del webhook (`whsec_`). Nunca por chat.
- **Oxxo:** verificar en Stripe que el método Oxxo esté activo en su cuenta.
- **Sin las claves live, el servidor arranca igual:** el pago con tarjeta responde
  "pago con tarjeta no configurado" en vez de caerse; el resto de la app funciona.

## 7. Pinger externo (UptimeRobot o cron-job.org) — NO pide tarjeta

- **UptimeRobot:** https://uptimerobot.com (Sign up, solo correo). Plan gratis:
  50 monitores, cada 5 min. Crear un monitor HTTP(S) a
  `https://ejercicio-y-nutricion.onrender.com/api/cron/sweep?key=<CRON_SECRET>`
  (UptimeRobot gratis no puede mandar encabezados: usar `?key=`).
- **O cron-job.org:** https://cron-job.org (Sign up, solo correo). Trabajo cada
  10 min a la misma URL, con encabezado `x-cron-secret: <CRON_SECRET>`.
- **CRON_SECRET** lo genera Salvador (o se genera con `openssl rand -hex 32`) y se
  pone igual en Render y en el pinger.

## Resumen rápido

| Cuenta | Tarjeta | Qué pasa Salvador (flujo seguro) |
|---|---|---|
| Render | No | Acceso a su sesión para el Blueprint |
| Neon | No | `DATABASE_URL` |
| Backblaze B2 | No (confirmar al registrarse) | Endpoint S3 + bucket + Key ID + Application Key |
| Brevo | No | API key + remitente Gmail verificado |
| Groq | No | API key |
| Stripe | Ya existe (verificar que sea la real) | `sk_live_`, `pk_live_`, `whsec_` del webhook |
| UptimeRobot / cron-job.org | No | Nada (lo configura él o se le pasa la URL) |

**Nada de esto se puede hacer sin Salvador.** En cuanto tenga las cuentas, el
despliegue y la verificación pueden correr.
