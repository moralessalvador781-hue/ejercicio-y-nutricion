// Service worker del standalone: preserva el uso SIN INTERNET.
// - El cascarón de la app (HTML/JS/CSS) se cachea al instalar.
// - Los medios (videos MP4, música MP3, audios de guías, fotos) se
//   sirven desde Backblaze B2 (bucket privado, con URLs firmadas que
//   redirige el propio servidor en /media/*) y se guardan en Cache
//   Storage la primera vez que se reproducen/abren (cache-first):
//   después se reproducen sin conexión, igual que en Muse iban
//   dentro del paquete. El caché crece bajo demanda; el navegador
//   puede desalojarlo si el dispositivo se queda sin espacio.
//   Para que el caché funcione, el bucket B2 necesita su regla CORS
//   (ver server/src/services/media.ts): sin CORS la respuesta es
//   opaca y no se guarda.
// - Las llamadas a /actions NUNCA se cachean: sin internet, la app
//   sigue con su estado local (offline.ts), como siempre.
const SHELL_CACHE = "eyn-shell-v1";
const MEDIA_CACHE = "eyn-media-v1";
const MEDIA_HOST_HINTS = ["backblazeb2", "media."];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(["/", "/index.html"]))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k !== SHELL_CACHE && k !== MEDIA_CACHE)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

function isMedia(url) {
  return (
    /\.(mp4|mp3|webp|jpg|jpeg|png)(\?|$)/i.test(url.pathname) &&
    (url.hostname.includes("backblazeb2") ||
      MEDIA_HOST_HINTS.some((h) => url.hostname.includes(h)) ||
      url.pathname.includes("/media/"))
  );
}

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET") return;
  if (url.pathname.startsWith("/actions") || url.pathname.startsWith("/webhooks")) {
    return; // red directa, sin caché
  }
  if (isMedia(url)) {
    event.respondWith(
      caches.open(MEDIA_CACHE).then(async (cache) => {
        const hit = await cache.match(event.request);
        if (hit) return hit;
        const res = await fetch(event.request);
        if (res.ok) cache.put(event.request, res.clone());
        return res;
      }),
    );
    return;
  }
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          const copy = res.clone();
          caches.open(SHELL_CACHE).then((cache) => cache.put(event.request, copy));
          return res;
        })
        .catch(() => caches.match(event.request)),
    );
  }
});
