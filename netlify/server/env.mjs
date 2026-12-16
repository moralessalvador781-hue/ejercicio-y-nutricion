// Se importa ANTES que la app compilada (los imports de ESM se
// evalúan en orden): pone la bandera para que el módulo del
// servidor no haga listen() ni arranque los barridos por
// intervalo dentro de Netlify Server.
process.env.NETLIFY_SERVER_ENTRY = "1";
