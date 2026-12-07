// Vite del standalone.
// Pieza clave: los medios. En Muse, los videos/música/audios/fotos
// se importaban como archivos del paquete (import x from
// "./assets/videos/...mp4"). En el standalone esos archivos viven en
// Backblaze B2 (bucket privado, ver server/src/services/media.ts):
// este plugin resuelve cualquier import que apunte a `assets/` como
// un módulo que exporta la URL del medio (MEDIA_BASE_URL + la ruta
// relativa). El código de la app no cambia ni una línea: sigue
// recibiendo un string con la URL del medio, y el service worker
// (public/sw.js) lo cachea en el dispositivo para reproducirlo sin
// internet.
//
// MEDIA_BASE_URL (variable de entorno, por defecto "/media"): mismo
// origen — el servidor redirige /media/* a una URL firmada de B2, o
// sirve el archivo local si B2 no está configurado (respaldo Render).
// Para cambiar de B2 a Render (o a otro almacenamiento público) sin
// tocar código, basta cambiar esta variable y las del servidor.
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv, type Plugin } from "vite";

function mediaPlugin(mediaBase: string): Plugin {
  const base = mediaBase.replace(/\/$/, "");
  return {
    name: "local-media",
    enforce: "pre",
    resolveId(source, importer) {
      if (source.includes("/assets/") && importer) {
        const rel = source.slice(source.indexOf("/assets/") + 1); // assets/...
        return `\0local-media:${rel}`;
      }
      return null;
    },
    load(id) {
      if (id.startsWith("\0local-media:")) {
        const rel = id.slice("\0local-media:".length);
        return `export default ${JSON.stringify(`${base}/${rel}`)};`;
      }
      return null;
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const mediaBase = env.MEDIA_BASE_URL ?? "/media";
  return {
    root: fileURLToPath(new URL(".", import.meta.url)),
    plugins: [tailwindcss(), mediaPlugin(mediaBase), react()],
    build: {
      outDir: "dist",
      emptyOutDir: true,
      chunkSizeWarningLimit: 4096,
      // Manifiesto con el nombre final (con hash) de cada archivo
      // empaquetado: el servidor lo lee para armar la URL pública de
      // cada GIF de ejercicio en el correo diario de la rutina.
      manifest: true,
    },
    server: {
      port: 5173,
      proxy: {
        "/actions": "http://localhost:8080",
        "/health": "http://localhost:8080",
        "/media": "http://localhost:8080",
      },
    },
  };
});
