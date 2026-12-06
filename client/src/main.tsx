// Arranque del cliente standalone: React Query normal (sin el SDK de
// Muse) y registro del service worker que guarda en caché los
// medios de B2 para el uso sin internet.
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { warmGifCache } from "./precacheGifs";
import { warmGuiaCache } from "./precacheGuia";
import "./theme.css";

const queryClient = new QueryClient();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Sin service worker la app funciona igual en línea; el uso sin
      // internet de los medios queda limitado al caché del navegador.
    });
  });
}

// Precarga los GIFs de ejercicios en Cache Storage para que se vean sin
// internet después de la primera carga (ver precacheGifs.ts).
warmGifCache();

// Precarga los audios grabados de los guías y los 4 avatares en Cache
// Storage para que suenen sin internet después de la primera carga
// (ver precacheGuia.ts). Sin esto, un clip solo se guardaba al
// escucharlo una vez y en modo avión salía "revisa tu internet".
warmGuiaCache();

const rootEl = document.querySelector<HTMLElement>("[data-generated-space-root]");
if (!rootEl) {
  throw new Error("missing generated space root element");
}

createRoot(rootEl).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <div className="hatch-space-root" data-hatch-space-root>
        <App />
      </div>
    </QueryClientProvider>
  </StrictMode>,
);
