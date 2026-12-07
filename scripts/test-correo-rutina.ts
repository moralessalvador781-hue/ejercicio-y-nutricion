// Pruebas del correo diario de la rutina y del correo de ánimo.
// Uso: npx tsx scripts/test-correo-rutina.ts
// Parte A (sin base de datos): la rutina del día es la misma que
// la app (mismo foco y mismos días que buildRoutine), la prescripción
// cambia con el nivel, el correo trae los ejercicios y el enlace de
// baja, y el correo de ánimo lleva la meta sin regaños.
// Parte B (sin base de datos): cada usuario recibe SU rutina (meta,
// nivel, lugar, equipo y días distintos dan rutinas distintas; cada
// día toca lo que le corresponde, no se repite), y las imágenes son
// las 12 fotos BML (client/public/correo-rutina/) primero, luego los
// GIFs propios de la app (catálogo, mujeres, huérfanos); sin imagen
// propia, el ejercicio va sin imagen.
// Parte C (con Neon, lee .env.local, por Data API porque la VM
// bloquea el puerto 5432): reclamo único (el mismo SQL del barrido:
// la primera vez marca, la segunda ya está enviado), baja respetada
// (opted_out = 1) y token de baja. Todo lo que inserta en la base se
// borra al final (correos de prueba).
import { readFile } from "node:fs/promises";

let pass = 0;
let fail = 0;
function check(name: string, cond: boolean, extra = "") {
  if (cond) {
    pass++;
    console.log(`  ✓ ${name}`);
  } else {
    fail++;
    console.log(`  ✗ ${name} ${extra}`);
  }
}

const mail = await import("../server/src/services/dailyEmail.js");
const {
  routineDayFor,
  nextTrainingDay,
  weekdayFromDayKey,
  buildRoutineEmail,
  buildMotivationEmail,
  recipientForMember,
  manifestGifUrl,
  exerciseImageUrl,
  DEFAULT_ROUTINE_PROFILE,
  GOAL_LABELS,
} = mail;

console.log("A. Rutina del día (misma que la app)");
{
  // 3 días por semana: lunes empuje, miércoles pierna, viernes tirón.
  const p = { ...DEFAULT_ROUTINE_PROFILE, daysPerWeek: 3 };
  const mon = routineDayFor(p, 0);
  check("Lunes 3 días: toca Empuje", mon?.focus.startsWith("Empuje") ?? false);
  check("Lunes trae 5 ejercicios", (mon?.exercises.length ?? 0) === 5);
  check(
    "Lunes no repite ejercicios",
    new Set(mon?.exercises.map((e) => e.name)).size === 5,
  );
  const wed = routineDayFor(p, 2);
  check("Miércoles 3 días: toca Pierna", wed?.focus.startsWith("Pierna") ?? false);
  const fri = routineDayFor(p, 4);
  check("Viernes 3 días: toca Tirón", fri?.focus.startsWith("Tirón") ?? false);
  check("Martes 3 días: descansa (null)", routineDayFor(p, 1) === null);
  check("Domingo 3 días: descansa (null)", routineDayFor(p, 6) === null);
  // 1 día: solo lunes, cuerpo completo.
  const one = { ...DEFAULT_ROUTINE_PROFILE, daysPerWeek: 1 };
  check(
    "1 día: lunes cuerpo completo",
    routineDayFor(one, 0)?.focus === "Cuerpo completo",
  );
  check("1 día: martes descansa", routineDayFor(one, 1) === null);
  // En casa sin equipo: solo ejercicios sin equipo ni aparatos.
  const home = {
    ...DEFAULT_ROUTINE_PROFILE,
    place: "casa",
    homeEquipment: "ninguno",
    daysPerWeek: 3,
  };
  const homeMon = routineDayFor(home, 0);
  check(
    "En casa sin equipo: trae ejercicios",
    (homeMon?.exercises.length ?? 0) > 0,
  );
  check(
    "En casa sin equipo: no trae barra ni máquina",
    !(homeMon?.exercises.some((e) => /barra|máquina|polea/i.test(e.name)) ?? true),
  );
  // La prescripción cambia con el nivel.
  const beg = routineDayFor(
    { ...DEFAULT_ROUTINE_PROFILE, level: "principiante", daysPerWeek: 3 },
    0,
  );
  const adv = routineDayFor(
    { ...DEFAULT_ROUTINE_PROFILE, level: "avanzado", daysPerWeek: 3 },
    0,
  );
  check(
    "Principiante: 2 series",
    beg?.exercises[0]?.prescription.startsWith("2 series") ?? false,
  );
  check(
    "Experto: 4 series",
    adv?.exercises[0]?.prescription.startsWith("4 series") ?? false,
  );
  // Fecha a día de semana: 2026-12-07 fue lunes.
  check("2026-12-07 es lunes (0)", weekdayFromDayKey("2026-12-07") === 0);
  check("2026-12-09 es miércoles (2)", weekdayFromDayKey("2026-12-09") === 2);
  // Siguiente día de entrenamiento.
  const next = nextTrainingDay(p, 0);
  check(
    "Tras el lunes sigue el miércoles",
    next?.dayLabel === "Miércoles",
  );
}

console.log("B. Contenido de los correos (propio, sencillo)");
{
  const day = routineDayFor(
    { ...DEFAULT_ROUTINE_PROFILE, daysPerWeek: 3 },
    0,
  )!;
  const mailRutina = buildRoutineEmail({
    name: "Prueba",
    day,
    appUrl: "https://ejercicio-y-nutricion.onrender.com",
    unsubscribeUrl: "https://ejercicio-y-nutricion.onrender.com/api/correo/darse-de-baja?token=abc",
  });
  check(
    "Rutina: asunto con el día",
    mailRutina.subject.includes("lunes") || mailRutina.subject.includes("Lunes"),
  );
  check(
    "Rutina: trae el primer ejercicio",
    mailRutina.html.includes(day.exercises[0].name),
  );
  check(
    "Rutina: trae series y descanso",
    /series/.test(mailRutina.html) && /descanso/.test(mailRutina.html),
  );
  check(
    "Rutina: trae enlace para darse de baja",
    mailRutina.html.includes("/api/correo/darse-de-baja?token="),
  );
  check(
    "Rutina: trae botón para abrir la app",
    mailRutina.html.includes("Abrir la app"),
  );
  check(
    "Rutina: no copia a biomusclelap",
    !/biomusclelap|BioMuscleLab|BML/i.test(mailRutina.html),
  );
  const mailAnimo = buildMotivationEmail({
    name: "Prueba",
    goalLabel: GOAL_LABELS["bajar_grasa"] ?? "",
    nextDay: nextTrainingDay(
      { ...DEFAULT_ROUTINE_PROFILE, daysPerWeek: 3 },
      0,
    ),
    appUrl: "https://ejercicio-y-nutricion.onrender.com",
    unsubscribeUrl: "https://ejercicio-y-nutricion.onrender.com/api/correo/darse-de-baja?token=abc",
  });
  check(
    "Ánimo: lleva la meta (bajar de peso)",
    mailAnimo.html.toLowerCase().includes("bajar de peso"),
  );
  check(
    "Ánimo: dice el próximo día",
    mailAnimo.html.includes("Miércoles"),
  );
  check(
    "Ánimo: sin regaños",
    !/regañ|deberías haber|fallaste|qué vergüenza/i.test(mailAnimo.html),
  );
  check(
    "Ánimo: trae enlace para darse de baja",
    mailAnimo.html.includes("/api/correo/darse-de-baja?token="),
  );
  check(
    "Ánimo: no copia a biomusclelap",
    !/biomusclelap|BioMuscleLab|BML/i.test(mailAnimo.html),
  );
}

console.log("C. Rutina propia por usuario, nunca la misma para todos");
{
  // Dos perfiles distintos: rutinas distintas el mismo día.
  const gymAvanzado = {
    goal: "ganar_musculo",
    level: "avanzado",
    place: "gym",
    homeEquipment: null,
    daysPerWeek: 5,
  };
  const casaPrincipiante = {
    goal: "bajar_grasa",
    level: "principiante",
    place: "casa",
    homeEquipment: "ninguno",
    daysPerWeek: 3,
  };
  const rGym = routineDayFor(gymAvanzado, 0)!;
  const rCasa = routineDayFor(casaPrincipiante, 0)!;
  check(
    "Gym avanzado 5 días vs casa principiante 3 días: ejercicios distintos",
    JSON.stringify(rGym.exercises.map((e) => e.id)) !==
      JSON.stringify(rCasa.exercises.map((e) => e.id)),
  );
  check(
    "Gym avanzado con meta de músculo: primer ejercicio con 5 series",
    rGym.exercises[0]?.prescription.startsWith("5 series") ?? false,
  );
  check(
    "Casa principiante: primer ejercicio con 2 series",
    rCasa.exercises[0]?.prescription.startsWith("2 series") ?? false,
  );
  // El mismo usuario no repite la rutina todos los días: cada día
  // toca lo que le corresponde en su plan.
  const mon = routineDayFor(gymAvanzado, 0)!;
  const tue = routineDayFor(gymAvanzado, 1)!;
  check(
    "Mismo usuario: lunes y martes con foco distinto",
    mon.focus !== tue.focus,
  );
  check(
    "Mismo usuario: lunes y martes con ejercicios distintos",
    JSON.stringify(mon.exercises.map((e) => e.id)) !==
      JSON.stringify(tue.exercises.map((e) => e.id)),
  );
  // Sin perfil no hay destinatario: nunca se manda una genérica.
  check(
    "Sin perfil guardado: no es destinatario",
    recipientForMember("a@example.invalid", null) === null,
  );
  const conPerfil = recipientForMember("a@example.invalid", {
    id: 99,
    name: "Ana",
    sex: "femenino",
    goal: "bajar_grasa",
    level: "principiante",
    place: "casa",
    homeEquipment: "ninguno",
    daysPerWeek: 3,
  });
  check(
    "Con perfil: sí es destinatario con su rutina",
    conPerfil !== null && conPerfil.profile.daysPerWeek === 3,
  );
  check(
    "Con perfil: se guarda su sexo para la imagen",
    conPerfil?.sex === "femenino",
  );
}

console.log("D. Imágenes propias de la app en el correo");
{
  // Manifiesto falso (como el de Vite): archivo -> nombre con hash.
  const fakeManifest = {
    "src/gifs/flexiones-casa.gif": { file: "assets/flexiones-casa-ABC123.gif" },
    "src/gifs/mujeres-press-mancuernas.gif": {
      file: "assets/mujeres-press-mancuernas-DEF456.gif",
    },
    "src/gifs/sentadilla-barra.gif": { file: "assets/sentadilla-barra-GHI789.gif" },
  };
  const base = "https://ejercicio-y-nutricion.onrender.com";
  check(
    "Manifiesto: resuelve el GIF a URL pública",
    manifestGifUrl("flexiones-casa.gif", fakeManifest, base) ===
      `${base}/assets/flexiones-casa-ABC123.gif`,
  );
  check(
    "Manifiesto: sin entrada no hay URL (no se inventa)",
    manifestGifUrl("no-existe.gif", fakeManifest, base) === null,
  );
  check(
    "Manifiesto: sin manifiesto no hay URL",
    manifestGifUrl("flexiones-casa.gif", null, base) === null,
  );
  check(
    "BML: la imagen BML va primero, también para mujeres",
    exerciseImageUrl("press-banca-mancuernas", "femenino", base, fakeManifest) ===
      `${base}/correo-rutina/07-press-banca-mancuernas.jpg`,
  );
  check(
    "BML: hip thrust usa su foto",
    exerciseImageUrl("hip-thrust", "masculino", base, fakeManifest) ===
      `${base}/correo-rutina/01-hip-thrust-maquina.jpg`,
  );
  check(
    "BML: tiene prioridad sobre el GIF (elevaciones laterales)",
    exerciseImageUrl("elevaciones-laterales", "masculino", base, fakeManifest) ===
      `${base}/correo-rutina/12-elevaciones-laterales-sentado.jpg`,
  );
  check(
    "BML: remo sentado en polea usa su foto",
    exerciseImageUrl("remo-sentado-polea", "masculino", base, fakeManifest) ===
      `${base}/correo-rutina/10-remo-polea-agarre-abierto.jpg`,
  );
  const womenManifest = {
    ...fakeManifest,
    "src/gifs/mujeres-sentadilla-corporal.gif": {
      file: "assets/mujeres-sentadilla-corporal-XXX.gif",
    },
  };
  check(
    "Mujer sin foto BML: usa su GIF de mujeres",
    exerciseImageUrl("sentadilla-corporal", "femenino", base, womenManifest) ===
      `${base}/assets/mujeres-sentadilla-corporal-XXX.gif`,
  );
  check(
    "Hombre: usa el GIF general",
    exerciseImageUrl("flexiones", "masculino", base, fakeManifest) ===
      `${base}/assets/flexiones-casa-ABC123.gif`,
  );
  check(
    "Huérfano verificado: se sirve por /api/correo/img/",
    exerciseImageUrl("plancha", "masculino", base, fakeManifest) ===
      `${base}/api/correo/img/plancha.gif`,
  );
  check(
    "Sin imagen propia: null, el ejercicio va sin imagen",
    exerciseImageUrl("thruster-mancuernas", "masculino", base, fakeManifest) === null,
  );
  // El correo trae la imagen del ejercicio que la tiene y no pone
  // ninguna donde no la hay.
  const day = routineDayFor(
    { ...DEFAULT_ROUTINE_PROFILE, daysPerWeek: 3 },
    0,
  )!;
  const withImages = {
    ...day,
    exercises: day.exercises.map((ex) => ({
      ...ex,
      imageUrl: exerciseImageUrl(ex.id, null, base, fakeManifest),
    })),
  };
  const mailImg = buildRoutineEmail({
    name: "Prueba",
    day: withImages,
    appUrl: base,
    unsubscribeUrl: `${base}/api/correo/darse-de-baja?token=<redacted>`,
  });
  const imgs = (mailImg.html.match(/<img /g) ?? []).length;
  const withImg = withImages.exercises.filter((e) => e.imageUrl).length;
  check(
    "Correo: un <img> por cada ejercicio con imagen",
    imgs === withImg && withImg > 0,
  );
  const srcs = [...mailImg.html.matchAll(/<img src="([^"]+)"/g)].map((m) => m[1]);
  check(
    "Correo: las imágenes son de la app, nunca de biomusclelap",
    !/biomusclelap|beehiiv/i.test(mailImg.html) &&
      srcs.length === withImg &&
      srcs.every((s) => s.startsWith(base)),
  );
}

// Parte C: base de datos.
let dbOk = false;
let connStr = "";
try {
  const envText = await readFile(
    new URL("../.env.local", import.meta.url),
    "utf8",
  );
  const env: Record<string, string> = {};
  for (const line of envText.split("\n")) {
    const m = line.match(/^([A-Z_]+)=(.*)$/);
    if (m) env[m[1]] = m[2].trim().replace(/^"|"$/g, "");
  }
  connStr = env.DATABASE_URL_UNPOOLED ?? env.DATABASE_URL ?? "";
  if (!connStr) throw new Error("Falta DATABASE_URL en .env.local");
  dbOk = true;
} catch (err) {
  console.log(`  (sin base de datos: se salta la parte B: ${String(err)})`);
}

if (dbOk) {
  const u = new URL(connStr);
  const endpoint = `https://${u.hostname}/sql`;
  async function sql<T = unknown[][]>(query: string, params?: unknown[]): Promise<T> {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Neon-Connection-String": connStr,
        "Neon-Raw-Text-Output": "true",
        "Neon-Array-Mode": "true",
      },
      body: JSON.stringify(params ? { query, params } : { query }),
    });
    const text = await res.text();
    if (!res.ok) throw new Error(`Data API ${res.status}: ${text.slice(0, 500)}`);
    const data = JSON.parse(text);
    return (data.rows ?? data) as T;
  }
  console.log("E. Reclamo único y baja (base de datos)");
  const testEmail = `prueba-rutina-${Date.now()}@example.invalid`;
  const dayKey = "2026-12-07";
  try {
    const claim = `INSERT INTO routine_email_sends (email, day, kind)
       VALUES ($1, $2, 'rutina')
       ON CONFLICT (email, day, kind) DO NOTHING
       RETURNING id`;
    const first = await sql(claim, [testEmail, dayKey]);
    check("Reclamo: la primera vez marca el envío", first.length === 1);
    const second = await sql(claim, [testEmail, dayKey]);
    check("Reclamo: la segunda vez ya está enviado", second.length === 0);
    const otherKind = await sql(
      `INSERT INTO routine_email_sends (email, day, kind)
       VALUES ($1, $2, 'animo')
       ON CONFLICT (email, day, kind) DO NOTHING
       RETURNING id`,
      [testEmail, dayKey],
    );
    check(
      "Reclamo: el ánimo es aparte de la rutina",
      otherKind.length === 1,
    );
    // Baja respetada.
    await sql(
      `INSERT INTO routine_email_prefs (email, opted_out, token)
       VALUES ($1, 1, $2)
       ON CONFLICT (email) DO UPDATE SET opted_out = 1`,
      [testEmail, `tok-prueba-${Date.now()}`],
    );
    const pref = await sql<[string][]>(
      `SELECT opted_out FROM routine_email_prefs WHERE email = $1`,
      [testEmail],
    );
    check("Baja: opted_out queda en 1", Number(pref[0]?.[0]) === 1);
    // Volver a activar.
    await sql(
      `UPDATE routine_email_prefs SET opted_out = 0 WHERE email = $1`,
      [testEmail],
    );
    const pref2 = await sql<[string][]>(
      `SELECT opted_out FROM routine_email_prefs WHERE email = $1`,
      [testEmail],
    );
    check("Reactivar: opted_out vuelve a 0", Number(pref2[0]?.[0]) === 0);
  } finally {
    await sql(`DELETE FROM routine_email_sends WHERE email = $1`, [testEmail]);
    await sql(`DELETE FROM routine_email_prefs WHERE email = $1`, [testEmail]);
    const left = await sql(
      `SELECT count(*) FROM routine_email_sends WHERE email = $1`,
      [testEmail],
    );
    check("Limpieza: no quedan filas de prueba", Number(left[0]?.[0] ?? 1) === 0);
  }
}

console.log(`\n${pass} pasaron, ${fail} fallaron.`);
if (fail > 0) process.exit(1);
