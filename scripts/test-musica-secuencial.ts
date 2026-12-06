// Prueba de la música secuencial: al terminar una canción empieza
// sola la siguiente de la misma lista, y al final vuelve a la
// primera (la lista se repite sola).
// Uso: npx tsx scripts/test-musica-secuencial.ts
// Sin base de datos. Dos partes:
//   A. La regla pura (client/src/musicPlayback.ts): siguienteCancion
//      avanza en orden y vuelve al principio al final de la lista.
//   B. Chequeo por texto: App.tsx coordina el avance por lista
//      (PlaylistTracks) y TrackPlayer obedece y avisa al terminar.
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { siguienteCancion } from "../client/src/musicPlayback.ts";

let pass = 0;
let fail = 0;
function check(name: string, ok: boolean, extra = "") {
  if (ok) {
    pass++;
    console.log(`  PASS ${name}`);
  } else {
    fail++;
    console.log(`  FAIL ${name}${extra ? ` (${extra})` : ""}`);
  }
}

console.log("A. siguienteCancion (la regla pura)");
check("de la 1.ª sigue la 2.ª (0 de 5 → 1)", siguienteCancion(0, 5) === 1);
check("en medio avanza uno (2 de 5 → 3)", siguienteCancion(2, 5) === 3);
check(
  "de la última vuelve a la primera (4 de 5 → 0)",
  siguienteCancion(4, 5) === 0,
);
check(
  "una lista de una sola canción se repite (0 de 1 → 0)",
  siguienteCancion(0, 1) === 0,
);
check(
  "recorre una lista de 400 sin saltarse ninguna",
  (() => {
    let i = 0;
    const vistos = new Set<number>();
    for (let n = 0; n < 400; n++) {
      vistos.add(i);
      i = siguienteCancion(i, 400);
    }
    return vistos.size === 400 && i === 0;
  })(),
);
check("lista vacía no rompe (0 de 0 → 0)", siguienteCancion(0, 0) === 0);
check(
  "índice fuera de la lista vuelve al principio",
  siguienteCancion(9, 5) === 0 && siguienteCancion(-1, 5) === 0,
);

console.log("B. Cableado en App.tsx");
const dir = path.dirname(fileURLToPath(import.meta.url));
const app = readFileSync(path.join(dir, "../client/src/App.tsx"), "utf8");
check(
  "App.tsx: importa siguienteCancion",
  app.includes('from "./musicPlayback.ts"'),
);
check(
  "App.tsx: define PlaylistTracks",
  app.includes("function PlaylistTracks("),
);
check(
  "PlaylistTracks: al terminar avanza con siguienteCancion",
  app.includes("siguienteCancion(i, tracks.length)"),
);
check(
  "PlaylistTracks: al final vuelve a la primera (el avance usa el total)",
  /handleEnded[\s\S]{0,200}siguienteCancion\(i, tracks\.length\)/.test(app),
);
check(
  "TrackPlayer: es controlado (recibe playing)",
  /function TrackPlayer\(\{[\s\S]{0,300}playing,/.test(app),
);
check(
  "TrackPlayer: al terminar avisa a la lista (onEnded)",
  app.includes("onEnded={onEnded}"),
);
check(
  "TrackPlayer: si se pausa de verdad avisa (onStopped)",
  app.includes("onStopped()"),
);
check(
  "TrackPlayer: si el archivo no carga avisa en vez de callar",
  app.includes('No sonó el audio: revisa tu internet'),
);
check(
  "MusicaView: cada lista usa PlaylistTracks",
  app.includes("<PlaylistTracks tracks={pl.tracks} />"),
);
check(
  "MusicaView: ya no renderiza TrackPlayer sueltos (solo PlaylistTracks lo hace)",
  (app.match(/<TrackPlayer/g) ?? []).length === 1,
);
check(
  "La nota del avance secuencial está en la lista",
  app.includes("al terminar una canción empieza sola la"),
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
if (fail > 0) process.exit(1);
