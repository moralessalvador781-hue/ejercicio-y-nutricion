// Prueba de los videos de ejercicios (auditoría 2026-12-05).
// Uso: npx tsx scripts/test-videos-ejercicios.ts
// Prueba estructural por texto (sin importar catalog.ts: los imports
// de mp4/gif solo los resuelve el plugin de medios de vite, no tsx).
// Verifica que ningún ejercicio se quede sin video, que cada video de
// YouTube tenga un ID válido, que los reemplazos de la auditoría sigan
// en su sitio y que ninguna nota vuelva a excusar un video incorrecto
// ("variante cercana" con otro equipo u otro movimiento).
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const src = readFileSync(
  path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    "../client/src/catalog.ts",
  ),
  "utf8",
);

let pass = 0;
let fail = 0;
function check(name: string, ok: boolean, extra = "") {
  if (ok) {
    pass++;
    console.log(`  PASS ${name}`);
  } else {
    fail++;
    console.log(`  FAIL ${name}${extra ? ` — ${extra}` : ""}`);
  }
}

// Recorta el bloque de cada ejercicio del catálogo general por su id.
function exerciseBlock(id: string): string | null {
  const start = src.indexOf(`    id: "${id}",`);
  if (start < 0) return null;
  const end = src.indexOf("\n  },", start);
  return src.slice(start, end < 0 ? undefined : end);
}

const ids = [...src.matchAll(/^    id: "([^"]+)",$/gm)].map((m) => m[1]);
check("103 ejercicios en el catálogo", ids.length === 103, `son ${ids.length}`);
check("sin ids duplicados", new Set(ids).size === ids.length);

for (const id of ids) {
  const block = exerciseBlock(id)!;
  // Video local: import de ./assets/videos (vX, servido por /media/)
  // o ruta en client/public/videos/ ("/videos/...", se ve sin internet).
  const hasLocal = /video: (v\w+|"\/videos\/[^"]+")/.test(block);
  const yt = block.match(/youtube: \{\s*\n?\s*id: "([A-Za-z0-9_-]{11})"/);
  check(`${id}: tiene video local o de YouTube`, hasLocal || yt !== null);
  if (yt) {
    check(`${id}: ID de YouTube válido`, /^[A-Za-z0-9_-]{11}$/.test(yt[1]));
  }
}

// Secciones: 21 en casa, 6 solo gym, 6 por disciplina.
const casa = ids.filter((id) => {
  const b = exerciseBlock(id)!;
  return !/place: "gym"/.test(b) && !/discipline:/.test(b);
});
// 46 en casa desde 2026-12-06: curl-biceps pasó a solo gym (su
// técnica exige un banco inclinado y su video es en gimnasio).
check("46 ejercicios en casa", casa.length === 46, `son ${casa.length}`);
// Jump en el suelo (2026-12-06, sin trampolín) y Pilates crecieron;
// Spinning sigue con sus 6.
const DISCIPLINA_ESPERADA = { jump: 11, pilates: 8, spinning: 6 } as const;
for (const d of ["jump", "pilates", "spinning"] as const) {
  const n = ids.filter((id) => exerciseBlock(id)!.includes(`discipline: "${d}"`)).length;
  check(`${DISCIPLINA_ESPERADA[d]} ejercicios de ${d}`, n === DISCIPLINA_ESPERADA[d], `son ${n}`);
}

// Reemplazos de la auditoría 2026-12-05: el ID nuevo está y el viejo no.
const replaced: Array<[string, string, string]> = [
  ["remo-barra", "FWJR5Ve8bnQ", "remo en barra T"],
  ["remo-mancuerna", "dFzUjzfih7k", "pesa rusa"],
  ["peso-muerto-rumano", "hQgFixeXdZo", "barra"],
  ["lagartijas-diamante", "XtU2VQVuLYs", "pesas rusas"],
  ["subidas-plancha", "Re241ednE6g", "plancha estática"],
  ["jump-rodillas", "0GLkpjcIy_Y", "fIp6Xadfy3g"],
  ["spinning-intervalos", "v35xtQRAnnY", "eOWoJFHWaw0"],
];
// (spinning-depie, spinning-sprint, spinning-recuperacion y
// spinning-cadencia ya no están aquí: desde 2026-12-06 usan video
// local descargado — ver el bloque "local-libre" más abajo.)
// Reemplazos EN CASA 2026-12-05 (noche): el video debe mostrar el ejercicio
// hecho en una casa — los locales de gimnasio, parque y campo militar y
// los de YouTube de gimnasio/estudio quedaron fuera. (plancha y
// puente-gluteo salieron de esta lista: su reemplazo estilo limpio
// 2026-12-06 es una demo de gimnasio y se revisa en replacedLimpio.
// sentadilla-corporal, flexiones, curl-biceps y lagartijas-abiertas
// salieron también: desde 2026-12-06 usan video local descargado —
// ver el bloque "local-libre" más abajo.)
const replacedHome: Array<[string, string]> = [
  ["zancadas", "ASdqJoDPMHA"],
  ["lagartijas-hombros", "yjRImUAzUlM"],
  ["superman", "cZxtPxeR2H8"],
  ["fondos-sillas", "Elfy6_uBJ4I"],
  ["plancha-lateral", "qPtIWsI0Fws"],
  ["sentadilla-bulgara", "SkNsa3eBwLA"],
];
for (const [id, nuevo] of [...replaced, ...replacedHome].map(([a, b]) => [a, b] as [string, string])) {
  const block = exerciseBlock(id)!;
  check(`${id}: usa el video correcto ${nuevo}`, block.includes(`id: "${nuevo}"`));
}
for (const viejo of ["mkU7DH0KcdE", "RFKJdGLP5Jo", "eOWoJFHWaw0", "fIp6Xadfy3g"]) {
  check(`ID viejo ${viejo} ya no está en el catálogo`, !src.includes(viejo));
}
// IDs viejos de los videos EN CASA que se reemplazaron (solo los que eran
// de la vista general; iNbH7_edNI8 y K-6DG1hcHzU se revisan aparte porque
// la sección de Mujeres los comparte).
for (const viejo of ["UcXRHuZRrKk", "L8fvypPrzzs", "L9KZfxT654Y", "L4oFJRDAU4Q", "9EakJJhONb0", "Xyd_fa5zoEU", "PNTB_BeqiMs"]) {
  check(`ID viejo en casa ${viejo} ya no está en el catálogo`, !src.includes(viejo));
}
// Los ejercicios EN CASA que pasaron de video local a YouTube y siguen
// sin GIF: el GIF viejo mostraba el video que no era en casa.
// (press-hombros y elevaciones-laterales ya no están aquí: desde
// 2026-12-06 volvieron a su video local y a su GIF — ver el bloque
// "local-libre".)
for (const id of ["plancha", "lagartijas-hombros"]) {
  check(`${id}: sin GIF del video viejo`, !/gif:/.test(exerciseBlock(id)!));
}
// GIFs EN CASA (2026-12-05): hechos de video con licencia libre del
// ejercicio exacto en casa; se muestran aunque el video sea de YouTube
// y se precargan para verse sin internet (precacheGifs.ts).
// (curl-biceps salió de esta lista el 2026-12-06: pasó a solo gym
// porque su técnica exige un banco inclinado; su GIF sigue en el
// ejercicio, que es de gimnasio.)
for (const [id, gif] of [
  ["flexiones", "gFlexionesCasa"],
  ["lagartijas-abiertas", "gLagartijasAbiertasCasa"],
  ["abdominales", "gAbdominalesCasa"],
  ["sentadilla-corporal", "gSentadillaCorporalCasa"],
] as Array<[string, string]>) {
  check(`${id}: tiene GIF en casa ${gif}`, exerciseBlock(id)!.includes(`gif: ${gif}`));
}
// El peso muerto rumano EN CASA se queda con el video que tenía y se
// reporta como pendiente (no se pone un video que no sea en casa). El
// peso muerto a una pierna sí tuvo reemplazo estilo limpio (2026-12-06):
// demo limpia de un hombre en gimnasio (SET FOR SET).
check(
  "peso-muerto-rumano: sin reemplazo en casa (se queda el de gimnasio)",
  exerciseBlock("peso-muerto-rumano")!.includes(`id: "hQgFixeXdZo"`),
);
check(
  "peso-muerto-una-pierna: reemplazo estilo limpio SET FOR SET",
  exerciseBlock("peso-muerto-una-pierna")!.includes(`id: "cCQWctzY6m4"`),
);

// Nuevos 2026-12-06 con video exacto pero no en casa (gimnasio o
// estudio): se quedan con su video y se reportan como pendientes,
// igual que el peso muerto rumano. El crédito del video lo dice con
// "PENDIENTE".
for (const id of ["flexiones-declinadas", "apertura-inversa-mancuernas", "zancada-inversa", "zancada-lateral", "zancada-reverencia", "sentadilla-sumo-mancuerna", "sentadilla-mancuernas", "step-up-cajon", "puente-gluteo-una-pierna", "patada-burro", "sentadilla-pared", "burpee", "escaladores"]) {
  check(
    `${id}: video no en casa reportado como pendiente`,
    exerciseBlock(id)!.includes("PENDIENTE"),
  );
}

// Reemplazos ESTILO LIMPIO 2026-12-06: videos de persona real demostrando
// el ejercicio exacto, sin clases ni hablar a cámara (tablas en
// ~/workspace/videos-estilo-limpio/). Los reemplazos local-libre ya
// descargados se revisan en el bloque "local-libre" de abajo (ahí
// están también abdominales, que desde 2026-12-06 usa el video local
// de Mixkit 40152: el sustituto de Mixkit 14654 tenía licencia solo
// para uso personal y no se pudo usar).
const replacedLimpio: Array<[string, string]> = [
  ["plancha", "s6coxb732BA"],
  ["puente-gluteo", "0egdlgcgtUE"],
  ["hip-thrust", "pUdIL5x0fWg"],
  ["lagartijas-diamante", "XtU2VQVuLYs"],
  ["peso-muerto-una-pierna", "cCQWctzY6m4"],
  ["jump-rebote", "wzJqhKvI17s"],
  ["jump-jacks", "HPfiK7ZLfzY"],
  ["jump-sentadilla", "rn_YCrzFvak"],
  ["pilates-plancha", "pSHjTRCQxIw"],
  ["spinning-sentado", "wJ6ckk219ZA"],
];
for (const [id, nuevo] of replacedLimpio) {
  check(`estilo limpio ${id}: usa ${nuevo}`, exerciseBlock(id)!.includes(`id: "${nuevo}"`));
}
// Reemplazos LOCAL-LIBRE 2026-12-06: videos con licencia libre
// descargados, verificados fotograma a fotograma y guardados en
// client/public/videos/ (se ven sin internet); el ejercicio ya no usa
// YouTube y su técnica escrita dice lo que el video muestra.
for (const [id, file, credit] of [
  ["sentadilla-corporal", "/videos/sentadilla-corporal.mp4", "MART PRODUCTION"],
  ["flexiones", "/videos/flexiones.mp4", "Kampus Production"],
  ["curl-biceps", "/videos/curl-biceps.mp4", "tixonov_valentin"],
  ["lagartijas-abiertas", "/videos/lagartijas-abiertas.mp4", "Mixkit"],
  ["press-hombros", "/videos/press-hombros.mp4", "CC BY 3.0 (Wikimedia Commons)"],
  ["elevaciones-laterales", "/videos/elevaciones-laterales.mp4", "Jay Palav"],
  ["abdominales", "/videos/abdominales.mp4", "Mixkit"],
  ["spinning-sprint", "/videos/spinning-sprint.mp4", "Mixkit"],
  ["spinning-recuperacion", "/videos/spinning-recuperacion.mp4", "Mixkit"],
  ["spinning-cadencia", "/videos/spinning-cadencia.mp4", "Mixkit"],
  ["spinning-depie", "/videos/spinning-depie.mp4", "Mixkit"],
  // YMove 2026-12-06 (ymove.app, uso comercial con crédito "Your Move"):
  // verificados fotograma a fotograma contra la técnica escrita.
  ["curl-martillo-mancuernas", "/videos/curl-martillo-mancuernas.mp4", "Your Move"],
  ["remo-sentado-polea", "/videos/remo-sentado-polea.mp4", "Your Move"],
  ["jalon-triceps-polea-cuerda", "/videos/jalon-triceps-polea-cuerda.mp4", "Your Move"],
  ["extension-piernas-maquina", "/videos/extension-piernas-maquina.mp4", "Your Move"],
  // Anatoly 2026-12-07 (Instagram, finisher de abdomen): videos
  // descargados del carrusel DgnKir-CLBD, sin marca de agua, guardados
  // en client/public/videos/ (se ven sin internet).
  ["elevacion-rodillas-colgado-banda", "/videos/elevacion-rodillas-colgado-banda.mp4", "Anatoly"],
  ["elevacion-rodillas-colgado-giro", "/videos/elevacion-rodillas-colgado-giro.mp4", "Anatoly"],
  ["elevacion-piernas-colgado", "/videos/elevacion-piernas-colgado.mp4", "Anatoly"],
  ["giros-rusos", "/videos/giros-rusos-anatoly.mp4", "Anatoly"],
] as Array<[string, string, string]>) {
  const block = exerciseBlock(id)!;
  check(`local-libre ${id}: video ${file}`, block.includes(`video: "${file}"`));
  check(`local-libre ${id}: sin YouTube`, !/youtube:/.test(block));
  check(`local-libre ${id}: crédito ${credit}`, block.includes(credit));
}
check(
  "local-libre curl-biceps: técnica dice lo que el video muestra (banco inclinado, un brazo)",
  exerciseBlock("curl-biceps")!.includes("banco inclinado") &&
    exerciseBlock("curl-biceps")!.includes("cambia al otro"),
);
// IDs viejos de los reemplazos estilo limpio que ya no están en ningún
// lado (Jivz6fTsS5Q sigue en jump-tijeras y gFquiz3zZ54 en jump-sprint,
// que quedaron sin video exacto y conservan el video actual).
for (const viejo of ["VffCrFKZW04", "oDXM-a-gBt8", "SEdqd1n0cvg", "NL0MF6SPfa0", "fkej6PUmvmc", "fydLSJlGx-0", "agDWuhKjBu4"]) {
  check(`ID viejo estilo limpio ${viejo} ya no está en el catálogo`, !src.includes(viejo));
}
// Los tres Jump que salían de clases ya no abren en mitad de la clase.
for (const id of ["jump-rebote", "jump-jacks", "jump-sentadilla"]) {
  check(`${id}: sin start de clase`, !/start:/.test(exerciseBlock(id)!));
}
// Plancha de Pilates y pedaleo base: pasaron de video local a YouTube;
// el GIF viejo mostraba el video que se quitó (grupo en campo / clase).
for (const id of ["pilates-plancha", "spinning-sentado"]) {
  check(`${id}: sin GIF del video viejo`, !/gif:/.test(exerciseBlock(id)!));
}

// Créditos corregidos (canal real, no el que decía la app).
check(
  "hip thrust: crédito Nuffield Health; plancha de Pilates: ScottHermanFitness",
  exerciseBlock("hip-thrust")!.includes("Nuffield Health") &&
    exerciseBlock("pilates-plancha")!.includes("ScottHermanFitness") &&
    !src.includes("CambiaTuFísico"),
);
check(
  "sentadilla búlgara: crédito Max Euceda (general) y Get Strong with Emily (mujeres)",
  src.includes("Max Euceda") && src.includes("Get Strong with Emily") && !src.includes("Vitónica") && !src.includes("Karen Zárate"),
);

// Mujeres: 18 ejercicios y los reemplazos EN CASA con video de mujer.
const womenSection = src.slice(src.indexOf("export const WOMEN_VIDEOS"));
const womenIds = [...womenSection.matchAll(/^  "?([a-z0-9-]+)"?: \{/gm)].map((m) => m[1]);
check("40 ejercicios en Mujeres", womenIds.length === 40, `son ${womenIds.length}`);
const womenFixed: Array<[string, string]> = [
  ["flexiones", "P3D2PPMYWjk"],
  ["hip-thrust", "Zp26q4BY5HE"],
  ["elevaciones-laterales", "DmYr7yuF3z0"],
  ["peso-muerto-rumano", "5WxMW-Fu5KU"],
  ["sentadilla-bulgara", "2Y6zutSm1AA"],
  ["zancadas", "MxfTNXSFiYI"],
  ["plancha-lateral", "dXjPVVEnKtQ"],
  ["peso-muerto-una-pierna", "2gUgirfka7c"],
];
for (const [id, nuevo] of womenFixed) {
  check(`Mujeres ${id}: usa ${nuevo}`, womenSection.includes(`id: "${nuevo}"`));
}
// GIF EN CASA de Mujeres (2026-12-05): hecho de video con licencia
// libre del ejercicio exacto en casa; se precarga para verse sin
// internet aunque el video sea de YouTube.
check(
  "Mujeres zancadas: tiene GIF en casa gMujeresZancadasCasa",
  womenSection.includes("gif: gMujeresZancadasCasa"),
);
check(
  "Mujeres: flexiones e hip thrust con crédito de mujer",
  womenSection.includes("Kayla Itsines — una mujer demuestra las flexiones") &&
    womenSection.includes("Girls Gone Strong — una mujer hace el hip thrust"),
);
// IDs viejos de Mujeres que se reemplazaron por videos en casa
// (iNbH7_edNI8 sigue solo en pilates-plancha-lateral, que es de otra
// sección y no entra en este cambio).
for (const viejo of ["8fMad4bSZmg", "zdskdkxFVEU", "K-6DG1hcHzU"]) {
  check(`ID viejo de Mujeres ${viejo} ya no está en el catálogo`, !src.includes(viejo));
}
check(
  "ID viejo de Mujeres iNbH7_edNI8 ya no está en Mujeres ni en la plancha lateral de casa",
  !womenSection.includes("iNbH7_edNI8") &&
    !exerciseBlock("plancha-lateral")!.includes("iNbH7_edNI8"),
);
check(
  "Mujeres: sin créditos falsos de hombre",
  !womenSection.includes("Tommy Training") && !womenSection.includes("CambiaTuFísico"),
);

// Ninguna NOTA DE VIDEO vuelve a excusar un video con otro equipo u
// otro movimiento. (Se revisan solo las videoNote: la prescripción de
// la sentadilla frontal con pesa rusa dice "pesa rusa de 20 kg" porque
// es su carga real, no una excusa.)
const videoNotes = [...src.matchAll(/videoNote: "((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]);
for (const frase of ["pesa rusa", "barra T", "reto de plancha", "misma tracción", "mismo patrón"]) {
  check(`ninguna nota dice "${frase}"`, !videoNotes.some((n) => n.includes(frase)));
}
check(
  '"barra hexagonal" solo en el peso muerto convencional (no en el rumano)',
  (src.match(/barra hexagonal/g) || []).length === 1 &&
    exerciseBlock("peso-muerto-rumano")!.indexOf("barra hexagonal") < 0,
);

// Sentadilla frontal con pesa rusa (2026-12-06, video de Salvador):
// la entrada general usa el video de YouTube de un hombre (John
// Parker) y la sección de Mujeres usa el video local transcodificado
// a H.264 en client/public/videos/ (se ve sin internet).
check(
  "sentadilla frontal con pesa rusa: video general de YouTube SlPwjU6I9gk",
  exerciseBlock("sentadilla-frontal-pesa-rusa")!.includes(`id: "SlPwjU6I9gk"`),
);
check(
  "sentadilla frontal con pesa rusa: Mujeres usa el video local /videos/",
  womenSection.includes('video: "/videos/sentadilla-frontal-pesa-rusa.mp4"'),
);
check(
  "sentadilla frontal con pesa rusa: equipo pesa-rusa",
  exerciseBlock("sentadilla-frontal-pesa-rusa")!.includes(`equipment: ["pesa-rusa"]`),
);

// Los imports de videos locales que se quitaron no quedan huérfanos.
// (Con límite de palabra: gFlexionesCasa no cuenta como referencia a
// gFlexiones, que era el GIF viejo que mostraba otro video.)
for (const v of ["vRemoMancuerna", "gRemoMancuerna", "vLagartijasDiamante", "gLagartijasDiamante", "vSubidasPlancha", "gSubidasPlancha", "vHombresRemoBarra", "gHombresRemoBarra", "vElevacionesLaterales", "gElevacionesLaterales", "vFlexiones", "gFlexiones", "vLagartijasAbiertas", "gLagartijasAbiertas", "vHombresCurl", "gHombresCurl", "vMujeresZancadas", "gMujeresZancadas", "vPlancha", "gPlancha", "vSpinningSentado", "gSpinningSentado"]) {
  check(`sin referencias a ${v}`, !new RegExp(`\\b${v}\\b`).test(src));
}

console.log(`\n${pass} PASS, ${fail} FAIL`);
if (fail > 0) process.exit(1);
