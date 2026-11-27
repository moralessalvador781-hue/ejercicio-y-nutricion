# Informe de inspección del artifact (resumen)

> **Nota (2026-11-26, segunda pasada):** este informe describe el export
> original. El stack cambió después: Fly.io + R2 + Resend + OpenAI quedaron
> descartados; el stack vigente es Render + Neon + Backblaze B2 + Brevo +
> Groq (ver README.md).

**Inspección:** `8925899d-7f38-4be9-881e-e88c3b470876` — 2026-11-26, solo diagnóstico
(`repair_authorized: false`). La app sigue viviendo dentro de Muse; no hay
`fly.toml`, Dockerfile ni configuración de Fly.io, Neon, R2 o Resend.

## Qué es la app (verificado)

- Fullstack real, no estático: cliente React (`client/src/App.tsx`, 6,410 líneas)
  + 45 acciones de servidor publicadas + servidor con `has_server_actions=true`.
- Base de datos SQLite con Drizzle (`sqliteTable`, `server/src/schema.ts`) y 8
  migraciones (`drizzle/0001–0008`).
- Datos vivos que deben migrarse: 6 cuentas, 6 membresías, 6 sesiones,
  2 códigos de acceso, 2 perfiles, 2 evaluaciones, 1 registro de entrenamiento,
  0 registros de comida, 0 sugerencias.
- Membresía vigente $89/mes; creador único «salvador» (gratis de por vida);
  cuentas marcadas `free_forever` (Chaparrita); acceso sin internet solo con
  suscripción activa o gratis de por vida.
- Contenido pesado empaquetado en la app: decenas de videos MP4 locales, más de
  100 canciones MP3 y clips de voz de Marco/Valeria en varios idiomas. El uso sin
  internet depende de esos archivos locales, no de streaming.

## Por qué no es un simple cambio de hosting

La app está acoplada a Muse en estos puntos (documentados en `DATA-PLAN.md` del
artifact y confirmados por la inspección):

1. **Detección de pagos:** un agente de Muse busca la notificación real del banco
   (`ctx.agent.spawnTask`) y `runMembershipChecks` corre por cron del propio
   espacio cada 10 minutos. No hay webhook ni servicio de correo estándar.
2. **Envío de códigos:** lo hace el agente de Muse, no un proveedor de correo.
3. **Inferencia:** `analyzeFood` (foto de comida) y `translateTexts`
   (traducciones) usan inferencia del servidor de Muse.
4. **Base SQLite:** el destino elegido (Neon) es Postgres; esquema y migraciones
   no son reutilizables tal cual.
5. **Stripe:** la evidencia solo muestra una cuenta de PRUEBA («ULTRASTORE»).
   No hay constancia de una cuenta Stripe real del dueño conectada para
   tarjeta/Oxxo fuera de Muse.
6. **Cliente offline-first:** estado en `localStorage` por usuario con espejo al
   servidor (`syncOfflineState`); cambiar de servidor no traslada por sí solo los
   datos guardados en cada dispositivo.

## Requisitos de preservación (de la inspección)

- Migrar íntegras las 6 cuentas con `password_hash`/`password_salt` (sin
  re-registro ni reseteo de contraseñas) y las 6 sesiones o, como mínimo, forzar
  un re-login limpio sin perder la membresía.
- Conservar `memberships.active_until`, `payment_status`, `payment_amount` y
  `free_forever`, y los 2 `access_codes` con sus ventanas de prueba de 24 h
  (solo empiezan una vez por correo), hashes, intentos y vencimientos.
- Conservar `profiles`, `evaluations` y `workout_logs` con su `account_id`; las
  filas antiguas sin cuenta solo las reclama «salvador».
- Mantener $89/mes, los métodos (depósito/transferencia, tarjeta por Stripe,
  Oxxo), la regla de no reporte manual de pago y que el código solo se emite con
  pago confirmado.
- Mantener la experiencia offline: videos, música y audios sin internet para
  suscriptores activos, dieta en PDF, temporizador, metas, Mujeres, color/temas.
- **No publicar con una base Neon vacía:** quien registre primero `salvador` se
  volvería creador. Migrar las cuentas primero y bloquear o vigilar ese registro.

## Plan recomendado por la inspección (por etapas, sin abrir al público hasta verificar)

1. Exportar la SQLite actual y portar el esquema Drizzle a Postgres en Neon con
   las 8 migraciones equivalentes; migrar cuentas, membresías, códigos, perfiles,
   evaluaciones y entrenamientos.
2. Sustituir el RPC de `@hatch/space-sdk` por una API HTTP en Fly.io con el mismo
   contrato de acciones.
3. Reemplazar lo acoplado a Muse: detección de pagos por webhooks reales de
   Stripe + vía explícita para depósitos/transferencias; códigos por Resend; cron
   de 10 min por tarea programada en Fly.io; `analyzeFood`/`translateTexts` por un
   proveedor de inferencia explícito.
4. Mover videos, música y audios a R2 y servirlos con caché offline equivalente,
   verificando video por video con internet apagado.
5. Antes de compartir el enlace: probar registro, login, pago, códigos por correo,
   renovación, acceso sin internet y panel del creador en Fly.io/Neon, con alerta
   de gasto (Fly.io pide tarjeta y su crédito de $5 no tiene tope duro).

## Puntos sin verificar (de la inspección)

- No hay cuentas ni claves de Fly.io, Neon, R2 o Resend, ni Dockerfile/fly.toml:
  no se pudo verificar que el destino exista o que la app arranque en él.
- No se revisó línea por línea `server/src/actions.ts` (solo las primeras 120 de
  ~3,400 líneas); los acoplamientos se apoyan en `DATA-PLAN.md` y el esquema.
- No se verificó en vivo el comportamiento fuera de Muse, el tamaño total del
  bundle de assets, los límites reales de los planes gratuitos ni la cuenta
  Stripe del dueño.
- No se confirmó si existe un webhook bancario o de Stripe que sustituya la
  búsqueda de notificaciones por el agente, ni el estado real de cada membresía
  activa (solo conteos de filas).

## Punto más frágil

La detección automática de depósitos/transferencias por SPEI: fuera de Muse no
hay un agente que busque la notificación real del banco en el correo/mensajes
del dueño. Ese flujo necesita un rediseño (webhook bancario, conciliación con
referencia/correo en concepto, o verificación asistida) y no puede prometer la
misma inmediatez sin ese mecanismo.
