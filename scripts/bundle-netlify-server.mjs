// Empaqueta el servidor compilado (server/dist) y TODAS sus
// dependencias de node_modules en un solo archivo ESM:
// netlify/server/app.bundle.mjs, que es lo que importa la
// entrada de Netlify Server.
//
// Por qué: el runtime de Netlify Server no incluye node_modules;
// externaliza los paquetes y el servidor no arranca con
// ERR_MODULE_NOT_FOUND (p. ej. @aws-sdk/client-s3, y detrás
// vendrían express, pg, stripe...). Con el bundle, la entrada
// solo depende de módulos node:*.
//
// Se corre en el build de Netlify (ver netlify.toml), después de
// `npm run build`. El archivo generado no se versiona.
import { build } from "esbuild";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

await build({
  entryPoints: [path.join(root, "server/dist/server/src/index.js")],
  outfile: path.join(root, "netlify/server/app.bundle.mjs"),
  bundle: true,
  platform: "node",
  format: "esm",
  target: "node20",
  // Dependencias CommonJS (express, pg, stripe...) usan require()
  // dentro del bundle ESM: se les da un require real.
  banner: {
    js: "import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);",
  },
  // pg-native es opcional y nativo; pg funciona sin él.
  external: ["pg-native"],
  logLevel: "info",
});
