// Entrada de Netlify Server: reutiliza la misma app Express que
// corre en Render, compilada por `npm run build` a
// server/dist/server/src/index.js. ./env.mjs se importa primero y
// pone la bandera que evita que el módulo haga listen() y
// arranque los barridos por intervalo: Netlify enciende la
// instancia por petición y la apaga tras 5 minutos sin tráfico.
// La revisión periódica se dispara desde fuera contra
// /api/cron/sweep.
//
// La app se importa desde app.bundle.mjs, generado en el build
// por scripts/bundle-netlify-server.mjs: el runtime de Netlify
// Server no incluye node_modules (externaliza los paquetes y el
// servidor no arranca con ERR_MODULE_NOT_FOUND), así que el
// servidor compilado y todas sus dependencias van empaquetados
// en un solo archivo que solo depende de módulos node:*.
import "./env.mjs";
import { createServer } from "node:http";
import { app } from "./app.bundle.mjs";

// Solo las rutas dinámicas despiertan el servidor (y gastan
// créditos de cómputo). El cliente compilado y los archivos
// públicos los sirve la CDN de Netlify desde client/dist.
export const config = {
  path: [
    "/actions",
    "/webhooks/*",
    "/api/*",
    "/media/*",
    "/health",
  ],
  // GIFs huérfanos que el correo diario pide a /api/correo/img/*:
  // el servidor los lee de client/src/gifs en tiempo de ejecución.
  includedFiles: ["../../client/src/gifs/**"],
};

export default createServer(app);
