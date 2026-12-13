// Pruebas de pasos, calorías y reloj conectado (0024).
// Solo lógica pura: no toca la base ni la red.
import assert from "node:assert";
import {
  CONNECT_PROVIDERS,
  PROVIDERS,
  appBaseUrl,
  connectStatus,
  decryptToken,
  encryptToken,
  estimateActivityCalories,
  isConnectProvider,
  providerConfigured,
  redirectUri,
  stepsCalories,
  stepsDistanceKm,
} from "../server/src/services/connect.js";

let passed = 0;
function check(name: string, fn: () => void) {
  fn();
  passed++;
  console.log(`ok ${passed} - ${name}`);
}

// Calorías por pasos
check("10,000 pasos con 80 kg queman unas 400 kcal", () =>
  assert.equal(stepsCalories(10000, 80), 400));
check("8,000 pasos con 124 kg queman unas 496 kcal", () =>
  assert.equal(stepsCalories(8000, 124), 496));
check("0 pasos queman 0", () => assert.equal(stepsCalories(0, 80), 0));
check("peso 0 no quema", () => assert.equal(stepsCalories(5000, 0), 0));
check("pasos negativos no queman", () =>
  assert.equal(stepsCalories(-100, 80), 0));

// Distancia por pasos
check("10,000 pasos son 7.5 km", () =>
  assert.equal(stepsDistanceKm(10000), 7.5));
check("8,000 pasos son 6 km", () => assert.equal(stepsDistanceKm(8000), 6));
check("0 pasos son 0 km", () => assert.equal(stepsDistanceKm(0), 0));

// Calorías estimadas de actividad
check("5 km con 80 kg estiman 400 kcal", () =>
  assert.equal(estimateActivityCalories(5000, 80), 400));
check("sin distancia no estima", () =>
  assert.equal(estimateActivityCalories(0, 80), 0));

// Proveedores
check("hay tres proveedores", () => assert.equal(CONNECT_PROVIDERS.length, 3));
check("strava es proveedor válido", () =>
  assert.equal(isConnectProvider("strava"), true));
check("garmin es proveedor válido", () =>
  assert.equal(isConnectProvider("garmin"), true));
check("fitbit es proveedor válido", () =>
  assert.equal(isConnectProvider("fitbit"), true));
check("otro nombre no es proveedor", () =>
  assert.equal(isConnectProvider("apple"), false));
check("Garmin usa PKCE", () => assert.equal(PROVIDERS.garmin.pkce, true));
check("Strava no usa PKCE", () => assert.equal(PROVIDERS.strava.pkce, false));
check("Fitbit usa Basic auth", () =>
  assert.equal(PROVIDERS.fitbit.basicAuth, true));
check("sin llaves, Strava no está configurado", () => {
  delete process.env.STRAVA_CLIENT_ID;
  delete process.env.STRAVA_CLIENT_SECRET;
  assert.equal(providerConfigured("strava"), false);
});
check("con llaves, Strava está configurado", () => {
  process.env.STRAVA_CLIENT_ID = "123";
  process.env.STRAVA_CLIENT_SECRET = "secreto-de-prueba";
  assert.equal(providerConfigured("strava"), true);
  delete process.env.STRAVA_CLIENT_ID;
  delete process.env.STRAVA_CLIENT_SECRET;
});
check("connectStatus trae los tres con etiqueta", () => {
  const s = connectStatus();
  assert.equal(s.strava.label, "Strava");
  assert.equal(s.garmin.label, "Garmin");
  assert.equal(s.fitbit.label, "Fitbit");
});

// URLs
check("redirectUri de Strava", () =>
  assert.equal(
    redirectUri("strava", "https://ejercicio-y-nutricion.onrender.com"),
    "https://ejercicio-y-nutricion.onrender.com/api/connect/strava/callback",
  ));
check("redirectUri de Fitbit", () =>
  assert.equal(
    redirectUri("fitbit", "https://x.example"),
    "https://x.example/api/connect/fitbit/callback",
  ));
check("appBaseUrl usa el host si no hay variable", () => {
  delete process.env.APP_BASE_URL;
  delete process.env.PUBLIC_URL;
  assert.equal(appBaseUrl("mi-app.onrender.com"), "https://mi-app.onrender.com");
});

// Cifrado de tokens
check("un token cifrado se descifra igual", () => {
  const enc = encryptToken("token-de-prueba-123");
  assert.notEqual(enc, "token-de-prueba-123");
  assert.equal(decryptToken(enc), "token-de-prueba-123");
});
check("el token cifrado no contiene el texto en claro", () => {
  const enc = encryptToken("mi-token-secreto");
  assert.equal(enc.includes("mi-token-secreto"), false);
});
check("token vacío cifra a vacío", () => assert.equal(encryptToken(""), ""));
check("descifrar vacío da vacío", () => assert.equal(decryptToken(""), ""));
check("descifrar basura da vacío, no truena", () =>
  assert.equal(decryptToken("basura.sin.formato"), ""));
check("dos cifrados del mismo token son distintos (IV aleatorio)", () =>
  assert.notEqual(encryptToken("abc"), encryptToken("abc")));

console.log(`\n${passed} pruebas pasaron.`);
