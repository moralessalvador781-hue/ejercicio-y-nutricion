# Pagos fuera de Muse: qué confirma cada pago y qué no

En Muse, la confirmación de un depósito o transferencia la hacía el
agente del dueño buscando la notificación real del banco en su correo
y mensajes. Fuera de Muse no existe ese agente. Estas son las vías
del standalone, todas verificables y ninguna basada en la palabra del
cliente (sigue sin haber reporte manual de pago en la app):

## Tarjeta y Oxxo — Stripe (automático y firmado)

1. La app pide el enlace: el servidor crea una Checkout Session de
   Stripe (tarjeta, o vale de Oxxo con referencia y código de barras)
   y lo manda al correo con Brevo. El total ya incluye la comisión:
   al dueño le llegan los $119 íntegros.
2. La activación llega SOLO por el webhook firmado de Stripe
   (`POST /webhooks/stripe`, firma verificada con
   `STRIPE_WEBHOOK_SECRET`): `checkout.session.completed` para
   tarjeta y `checkout.session.async_payment_succeeded` para Oxxo
   (el efectivo tarda unas horas en reflejarse).
3. Respaldo: la revisión de cada 10 minutos pregunta a la API de
   Stripe por las sesiones pendientes y activa las pagadas. Un enlace
   creado sin pagar NUNCA confirma nada.

## Depósito y transferencia SPEI — confirmado por el creador

El cliente NUNCA reporta su pago (esa opción sigue prohibida: da
margen a reclamos falsos). El flujo es:

1. La persona deja su correo, ve los datos de pago y paga poniendo
   su correo (invitado) o su usuario (miembro) en el concepto.
2. Salvador revisa su banco en su teléfono y confirma desde su panel
   de creador en la app, sección «Pagos por depósito»: ahí ve quién
   está esperando pago (invitados con su correo y miembros por
   renovar) y confirma con el monto y la referencia que vio en su
   banco (acción `confirmDepositPayment`, solo la sesión del
   creador).
3. Al confirmar: se activan los 30 días, se genera el código de
   acceso y se envía por correo (Brevo). Si no hay correo
   configurado, el código aparece en el panel del creador para que
   Salvador lo mande a mano por WhatsApp. La confirmación queda
   registrada en `payment_confirmations` (quién confirmó, a quién,
   cuándo, monto y referencia).

## Depósito y transferencia SPEI — aviso del banco firmado (opcional)

Sin un banco conectado no hay forma honesta de "detectar solo" un
abono SPEI: hace falta que el aviso real del banco llegue al
servidor. La vía montada es esta:

1. El aviso del banco (correo de Spin by OXXO / de la app bancaria)
   llega al correo del dueño, como hoy.
2. Un reenviador automático (un filtro de ese correo que dispara un
   webhook — Pipedream, Make o un script propio con la API de Gmail)
   extrae del aviso: monto en MXN, concepto/referencia, remitente y
   folio, y hace `POST /webhooks/bank-notification` con el encabezado
   `x-bank-webhook-secret: <BANK_WEBHOOK_SECRET>`.
3. El aviso queda guardado en `bank_notifications`. La revisión de
   10 minutos (y «Comprobar mi pago», y al entrar) lo cruza:
   - Monto ≈ el precio que le toca a esa persona (tolerancia
     asimétrica: hasta +25% por tipo de cambio en pagos
     internacionales, solo -5% hacia abajo). Precio regular: $119 MXN
     (se acepta $113.05–$148.75). Con la oferta para nuevos usuarios
     prendida, los primeros 2 meses de membresía se acepta $99 MXN
     (rango $94.05–$123.75) y también $119; desde el tercer mes solo
     $119. Con la oferta apagada, todos pagan $119 desde el primer
     mes. Un abono que no cuadra con el precio que le toca a esa
     persona no activa nada y queda sin asignar para que el creador
     lo resuelva a mano.
   - Atribución: el concepto/referencia trae el CORREO del invitado o
     el USUARIO del miembro — eso es lo que la app pide poner al
     pagar. Sin esa seña, el abono no se asigna a nadie.
4. Al confirmar: se activan los 30 días y, al invitado, se le envía
   solo su código de confirmación de ingreso por Brevo.

## Revisión directa por Gmail (avisos SPEI en ~1 minuto, sin Make)

Make (plan gratis) revisa el correo cada 15 minutos: ese es el
cuello de botella. El servidor ya sabe leer el correo directo
(`server/src/services/bankGmail.ts`, en el barrido de 1 minuto):
busca el correo "Recibiste un SPEI ✅" de Spin, extrae los mismos
4 campos que manda Make (monto, concepto, remitente, referencia)
y los guarda en `bank_notifications`; el cruce y la activación
siguen siendo los mismos de siempre. Make queda como respaldo: un
aviso que ya llegó por Make (misma clave de rastreo) o por Gmail
(mismo ID de mensaje) no se guarda dos veces.

**Para prenderla (una sola vez, gratis, sin tarjeta):**
1. En Google Cloud Console, con la cuenta del dueño: crear un
   proyecto, activar la API de Gmail y crear credenciales OAuth 2.0
   (aplicación de escritorio).
2. Autorizar una sola vez con esa cuenta el acceso de solo lectura
   a Gmail (`https://www.googleapis.com/auth/gmail.readonly`) y
   copiar el refresh token que sale de esa autorización.
3. Guardar en Render (Environment): `GMAIL_CLIENT_ID`,
   `GMAIL_CLIENT_SECRET` y `GMAIL_REFRESH_TOKEN`, y redesplegar.
Sin esas 3 variables la revisión directa se apaga sola (lo anota
en el log una vez) y todo sigue funcionando por Make, como hoy.

**Límite honesto:** si el reenviador no está configurado, los pagos
por depósito/transferencia no se confirman solos (los de tarjeta y
Oxxo sí, por Stripe). La vía manual que queda es la confirmación
por el creador desde su panel (sección anterior) o la acción interna
`savePaymentVerification` / `saveGuestPaymentVerification` con el
encabezado `x-internal-key: <INTERNAL_ACTION_SECRET>` — nunca desde
la app del cliente.

## Códigos de respaldo por correo

Sin cambios de regla: el código de confirmación por correo SOLO se
genera y se envía cuando el pago ya está confirmado (por Stripe o
por un aviso de banco cruzado). Nadie puede obtenerlo diciendo que
pagó.

## Inmediatez

- Tarjeta: en cuanto Stripe confirma (segundos), el webhook activa.
- Oxxo: cuando el pago se refleja en Stripe (unas horas), el webhook
  `async_payment_succeeded` activa; el barrido de 10 minutos es el
  respaldo.
- SPEI: en cuanto el creador lo confirma desde su panel (o en
  cuanto el aviso firmado llega y se cruza — al entrar, al pulsar
  «Comprobar mi pago» o en el barrido de 10 minutos, lo que pase
  primero). No se espera a ningún barrido horario.

## Oferta para nuevos usuarios ($99 los 2 primeros meses)

- Precio regular: **$119 MXN/mes**. Con la oferta prendida, un usuario
  nuevo paga **$99 los primeros 2 meses** y $119 desde el tercer mes.
  Si el usuario nuevo paga $119 directo, también se acepta.
- El interruptor "Oferta para nuevos usuarios" está en el panel de
  creador (sección Gimnasios y usuarios) y se guarda en la tabla
  `settings` (clave `new_user_offer`, '1' prendida, '0' apagada).
  Apagada, todos pagan $119 desde el primer mes.
- En qué mes va cada usuario se sabe por el conteo de meses pagados:
  cada pago confirmado (Stripe, aviso de banco asignado o confirmación
  manual del creador) es un mes. Con 0 o 1 pagos va en sus primeros
  2 meses; con 2 o más, desde el tercer mes.
- La página pública, el correo del código de acceso, el enlace de
  tarjeta/Oxxo y la detección de transferencias respetan lo que diga
  el interruptor. En otros países, el precio de nuevo usuario es el
  regular escalado por 99/119 (US$7, 7 €, $24.400 COP, $5.550 ARS,
  $6.110 CLP, S/24, R$33, £6).
