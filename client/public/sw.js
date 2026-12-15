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
// - Avisos push del servidor (Web Push): cuando llega un push, se
//   muestra la notificación aunque la app esté cerrada; al tocarla
//   se abre la app. El push NO toca el caché de medios.
// - Las llamadas a /actions NUNCA se cachean: sin internet, la app
//   sigue con su estado local (offline.ts), como siempre.
const SHELL_CACHE = "eyn-shell-v6";
// La descarga automática de 1,500 canciones se quitó el
// 2026-12-14 (orden de Salvador): sus cachés se borran al activar
// para liberar el espacio del teléfono. La música guardada de la
// app se cachea en MEDIA_CACHE al sonar, como los demás medios.
const MEDIA_CACHE = "eyn-media-v1";
// GIFs de ejercicios: los precarga la app en la primera carga con
// internet (client/src/precacheGifs.ts, caché "eyn-gifs-v1") y este
// service worker los sirve sin conexión desde cualquier caché
// (caches.match busca en todos). NO borrar este caché al activar una
// versión nueva del service worker.
const GIF_CACHE = "eyn-gifs-v1";
// Pasos pendientes de sincronizar (StepsFeatures.tsx deja aquí el
// cuerpo de saveSteps cuando la página puede morir sin enviarlo).
// El Periodic Background Sync lo manda a /actions al despertar:
// solo sincroniza pasos ya guardados, nunca cuenta pasos. NO
// borrar este caché al activar una versión nueva.
const PASOS_CACHE = "eyn-pasos-pendientes-v1";
const PASOS_CACHE_KEY = "/__pasos_pendientes__";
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
            .filter(
              (k) => k !== SHELL_CACHE &&
              k !== MEDIA_CACHE &&
              k !== GIF_CACHE &&
              k !== PASOS_CACHE,
            )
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
      url.pathname.includes("/media/") ||
      // Audios de los guías en client/public/guia/ (y sus avatares):
      // mismo origen, sin pasar por /media/ (esa ruta fallaba en
      // vivo); se cachean igual que los demás medios para que
      // suenen sin internet tras la primera reproducción. Los clips
      // pre-generados de TTS viven en /guia-tts/ y los avatares del
      // nutriólogo son /nutriologo-hombre.webp y
      // /nutriologo-mujer.webp: también entran aquí para que se
      // guarden en el mismo caché (eyn-media-v1) al abrirlos, y la
      // precarga de client/src/precacheGuia.ts los deja guardados
      // desde la primera carga con internet.
      url.pathname.startsWith("/guia/") ||
      url.pathname.startsWith("/guia-tts/") ||
      // Videos locales de ejercicios en client/public/videos/:
      // se cachean igual que los demás medios para que se vean
      // sin internet tras la primera reproducción.
      url.pathname.startsWith("/videos/") ||
      // Guías con dibujo del tríceps en client/public/triceps/:
      // se cachean igual para que se vean sin internet tras
      // abrirlas una vez.
      url.pathname.startsWith("/triceps/") ||
      url.pathname === "/guia-marco.webp" ||
      url.pathname === "/guia-valeria.webp" ||
      url.pathname === "/nutriologo-hombre.webp" ||
      url.pathname === "/nutriologo-mujer.webp")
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
          if (res.ok) {
            const copy = res.clone();
            caches.open(SHELL_CACHE).then((cache) => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(() => caches.match(event.request)),
    );
  }
});

// Avisos push del servidor: llegan aunque la app esté cerrada. El
// servidor manda {title, body, url} (solo recordatorios de agua y
// ejercicio). Al tocar el aviso se abre la app (o se trae al frente
// si ya estaba abierta).
self.addEventListener("push", (event) => {
  let data = { title: "Ejercicio y Nutrición", body: "", url: "/" };
  try {
    const json = event.data ? event.data.json() : null;
    if (json) data = { ...data, ...json };
  } catch {
    if (event.data) data.body = event.data.text();
  }
  if (!data.body) return;
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      data: { url: data.url || "/" },
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || "/";
  event.waitUntil(
    self.clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((clients) => {
        for (const client of clients) {
          if (new URL(client.url).pathname === url && "focus" in client) {
            return client.focus();
          }
        }
        if (self.clients.openWindow) return self.clients.openWindow(url);
        return undefined;
      }),
  );
});

// Periodic Background Sync de pasos: la página lo registra solo si
// el navegador lo soporta y el permiso está concedido
// (StepsFeatures.tsx). Al despertar, manda los pasos guardados a
// /actions (el servidor fusiona con max, reenviar no duplica) y
// limpia el pendiente si el servidor aceptó. No cuenta pasos: con
// la app cerrada eso solo lo hace la app Android de la tienda.
self.addEventListener("periodicsync", (event) => {
  if (event.tag !== "sincronizar-pasos") return;
  event.waitUntil(
    (async () => {
      const cache = await caches.open(PASOS_CACHE);
      const pending = await cache.match(PASOS_CACHE_KEY);
      if (!pending) return;
      const body = await pending.text();
      const res = await fetch("/actions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
      });
      if (res.ok) await cache.delete(PASOS_CACHE_KEY);
    })().catch(() => {}),
  );
});
