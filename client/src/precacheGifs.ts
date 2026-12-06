// Precarga de los GIFs de ejercicios para el uso SIN INTERNET.
//
// Los GIFs son archivos locales de la app (client/src/gifs, empaquetados
// en dist/assets por vite). El video de YouTube necesita internet, pero
// el GIF no: esta precarga los guarda todos en Cache Storage la primera
// vez que la app carga con internet, y el service worker (public/sw.js)
// los sirve desde ahí cuando no hay conexión (su rama de mismo origen
// responde con caches.match, que busca en TODOS los cachés).
//
// Se corre una sola vez por carga, en diferido (requestIdleCallback o
// 3 s), para no estorbar el primer pintado. Si no hay internet al
// cargar, no hace nada y lo intenta en la próxima carga con internet.
// Si un GIF falla, no tumba a los demás (allSettled por URL).
import { EXERCISES, WOMEN_VIDEOS } from "./catalog";

export const GIF_CACHE = "eyn-gifs-v1";

let warmed = false;

export function allGifUrls(): string[] {
  const urls = new Set<string>();
  for (const ex of EXERCISES) {
    if (ex.gif) urls.add(ex.gif);
  }
  for (const w of Object.values(WOMEN_VIDEOS)) {
    if (w.gif) urls.add(w.gif);
  }
  return [...urls];
}

export function warmGifCache(): void {
  if (warmed) return;
  warmed = true;
  if (!("caches" in window)) return;
  if (!navigator.onLine) return;
  const run = () => {
    const urls = allGifUrls();
    if (urls.length === 0) return;
    caches
      .open(GIF_CACHE)
      .then((cache) =>
        Promise.allSettled(urls.map((u) => cache.add(u).catch(() => {}))),
      )
      .catch(() => {
        // Sin caché disponible: los GIFs se siguen viendo en línea y se
        // guardan en el caché del service worker al abrirlos (primer uso).
      });
  };
  const ric = (window as unknown as {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => void;
  }).requestIdleCallback;
  if (typeof ric === "function") ric(run, { timeout: 10000 });
  else setTimeout(run, 3000);
}
