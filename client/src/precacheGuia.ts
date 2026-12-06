// Precarga de los audios grabados de los guías para el uso SIN INTERNET.
//
// Los clips mp3 de Marco y Valeria (client/public/guia/, con sus
// subcarpetas de idioma en, pt, fr, de) y los 4 avatares son archivos
// locales de la app. El service worker (public/sw.js) solo los
// guardaba en Cache Storage DESPUÉS de escucharlos una vez con
// internet (su rama cache-first de isMedia): si el usuario entraba
// directo en modo avión y pulsaba "Escuchar", el archivo no estaba
// guardado y salía "No sonó el audio: revisa tu internet".
//
// Esta precarga los guarda TODOS en Cache Storage la primera vez que
// la app carga con internet, y el service worker los sirve desde ahí
// cuando no hay conexión. El caché TIENE que ser "eyn-media-v1" (la
// constante MEDIA_CACHE de sw.js): la rama isMedia del service worker
// solo busca en ese caché, no en todos.
//
// Se corre una sola vez por carga, en diferido (requestIdleCallback o
// 3 s), para no estorbar el primer pintado. Si no hay internet al
// cargar, no hace nada y lo intenta en la próxima carga con internet.
// Si un archivo falla, no tumba a los demás (allSettled por URL).
// La música (5,1 GB) y los videos NO se precargan: solo los audios
// de los guías (~17 MB) y los 4 avatares.
import { GUIA_I18N } from "./guia-i18n";
import { GUIA_MARCO, GUIA_VALERIA } from "./guia";

// Mismo caché que MEDIA_CACHE en public/sw.js: la rama isMedia del
// service worker solo busca ahí.
export const GUIA_CACHE = "eyn-media-v1";

export const GUIA_AVATARS = [
  "/guia-marco.webp",
  "/guia-valeria.webp",
  "/nutriologo-hombre.webp",
  "/nutriologo-mujer.webp",
];

let warmed = false;

function guiaUrls(guia: { avatar: string; bienvenida: string; consejo: string; animo: string; ejercicios: Record<string, string> }): string[] {
  return [
    guia.avatar,
    guia.bienvenida,
    guia.consejo,
    guia.animo,
    ...Object.values(guia.ejercicios),
  ];
}

export function allGuiaUrls(): string[] {
  const urls = new Set<string>();
  for (const u of guiaUrls(GUIA_MARCO)) urls.add(u);
  for (const u of guiaUrls(GUIA_VALERIA)) urls.add(u);
  for (const lang of Object.values(GUIA_I18N)) {
    for (const quien of [lang.marco, lang.valeria]) {
      if (quien.bienvenida) urls.add(quien.bienvenida);
      if (quien.consejo) urls.add(quien.consejo);
      if (quien.animo) urls.add(quien.animo);
      for (const u of Object.values(quien.ejercicios)) urls.add(u);
    }
  }
  for (const a of GUIA_AVATARS) urls.add(a);
  return [...urls];
}

export function warmGuiaCache(): void {
  if (warmed) return;
  warmed = true;
  if (!("caches" in window)) return;
  if (!navigator.onLine) return;
  const run = () => {
    const urls = allGuiaUrls();
    if (urls.length === 0) return;
    caches
      .open(GUIA_CACHE)
      .then((cache) =>
        Promise.allSettled(urls.map((u) => cache.add(u).catch(() => {}))),
      )
      .catch(() => {
        // Sin caché disponible: los audios se siguen escuchando en
        // línea y se guardan en el caché del service worker al
        // escucharlos (primer uso).
      });
  };
  const ric = (window as unknown as {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => void;
  }).requestIdleCallback;
  if (typeof ric === "function") ric(run, { timeout: 10000 });
  else setTimeout(run, 3000);
}
