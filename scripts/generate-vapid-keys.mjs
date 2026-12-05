// Genera un par de claves VAPID para las notificaciones push.
// Uso: npm run vapid:keys
// Imprime la clave pública y la privada: la pública va en el cliente
// (la lee el servidor con getVapidPublicKey) y la privada SOLO como
// variable de entorno en Render (VAPID_PRIVATE_KEY). NUNCA se guardan
// en el repo ni se pegan en un chat: genera un par nuevo y ponlo en
// Render (Environment -> Add Variable). Si estas claves se filtran,
// genera otro par y cambia las variables.
import { generateVAPIDKeys } from "web-push";

const keys = generateVAPIDKeys();
console.log("VAPID_PUBLIC_KEY=" + keys.publicKey);
console.log("VAPID_PRIVATE_KEY=" + keys.privateKey);
console.log("VAPID_SUBJECT=mailto:moralessalvador781@gmail.com");
console.log(
  "Pon las tres variables en Render (Environment del servicio) y vuelve a desplegar.",
);
