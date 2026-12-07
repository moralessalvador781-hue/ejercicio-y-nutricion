// Prueba de textos simples (regla de Salvador, 2026-12-06 18:50):
// la información de la app debe ser simple y fácil de entender,
// como para personas de 12 años.
// Uso: npx tsx scripts/test-textos-simples.ts
// Sin base de datos. Chequeo por texto sobre client/src/App.tsx,
// client/src/i18n.ts y client/src/diet.ts:
//   A. Las frases nuevas cortas están en las pantallas (Hoy, evaluación
//      en 2 pasos, tarjeta de pago, pestañas/botones, tarjeta del guía,
//      Tu ajuste).
//   B. Las frases viejas largas ya no están en esas pantallas.
//   C. Precios y cifras siguen exactos ($99/$119 MXN, 30 días, 1600 y
//      1900 kcal, 24 horas, código de 6 dígitos).
//   D. Las advertencias médicas que se dejaron intactas siguen tal cual
//      (descargo de Tu ajuste, textos renales y de «otra condición» en
//      diet.ts, y el aviso de audio sin guardar, que otro test fija).
//   E. TuAjusteCard solo se usa en HoyView (ya no en DietaView).
//   F. Nada se eliminó: las pantallas, secciones y botones clave siguen.
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

let pass = 0;
let fail = 0;
function check(name: string, cond: boolean, extra?: string) {
  if (cond) {
    pass++;
    console.log(`  PASS ${name}`);
  } else {
    fail++;
    console.log(`  FAIL ${name}${extra ? ` — ${extra}` : ""}`);
  }
}

const app = readFileSync(path.join(root, "client/src/App.tsx"), "utf8");
const i18n = readFileSync(path.join(root, "client/src/i18n.ts"), "utf8");
const diet = readFileSync(path.join(root, "client/src/diet.ts"), "utf8");
const catalog = readFileSync(path.join(root, "client/src/catalog.ts"), "utf8");
const recipes = readFileSync(path.join(root, "client/src/recipes.ts"), "utf8");
const warmup = readFileSync(path.join(root, "client/src/warmup.ts"), "utf8");
const nutriologo = readFileSync(
  path.join(root, "client/src/NutriologoView.tsx"),
  "utf8",
);
const chef = readFileSync(path.join(root, "client/src/chef.ts"), "utf8");
const dietaVisual = readFileSync(
  path.join(root, "client/src/DietaVisual.tsx"),
  "utf8",
);
// El JSX parte las frases en varias líneas: se colapsa el espacio en
// blanco para comparar frases completas sin importar el salto.
const flat = (s: string) => s.replace(/\s+/g, " ");
const appFlat = flat(app);
const i18nFlat = flat(i18n);
const dietFlat = flat(diet);
const catalogFlat = flat(catalog);
const recipesFlat = flat(recipes);
const warmupFlat = flat(warmup);
const nutriologoFlat = flat(nutriologo);
const chefFlat = flat(chef);
const dietaVisualFlat = flat(dietaVisual);

/* ---------- A. Frases nuevas cortas presentes ---------- */

console.log("A. Frases nuevas cortas");
const nuevas: [string, string][] = [
  ["Hoy: saludo simple", "Te evaluamos como un nutriólogo: tu IMC, tu grasa y tus calorías. Y te armamos tu rutina para el gym o para tu casa, con videos reales y la técnica de cada ejercicio."],
  ["Hoy: aviso paso 2", "Con tus medidas con cinta, tu % de grasa sale exacto y tu dieta queda mejor. Es rápido y opcional."],
  ["Hoy: ver ejercicio", "Toca un ejercicio para ver cómo se hace y su video."],
  ["Hoy: descanso", "Descansar también es parte del plan: el músculo se recupera y crece entre sesiones."],
  ["Hoy: marcar hecho", "Marcar como hecho"],
  ["Hoy: hecho (desmarcar)", "✓ Hecho (desmarcar)"],
  ["Hoy: meta de agua", "Tu meta de hoy: {waterGoalGlasses} vasos de 250 ml. Cada vaso que tomes, súmalo aquí."],
  ["Evaluación: paso 1", "Con estos datos sacamos tu IMC y tus calorías, y armamos tu rutina y tu dieta. Tus datos se guardan en tu cuenta y en este teléfono, para usar la app aunque no tengas internet."],
  ["Evaluación: paso 2", "Con esto, tu dieta quita lo que no puedes o no quieres comer, te da consejos según tu salud y se ajusta a tu presupuesto y a cuántas veces comes al día."],
  ["Evaluación: paso 1 del nutriólogo", "El nutriólogo primero pregunta: tu salud, tus medicinas, tus horarios, cómo comes hoy, cuánto te mueves y qué quieres lograr."],
  ["Evaluación: paso 2 peso y estatura", "Te pesas sin zapatos y con ropa ligera, y te mides la estatura. Con esos dos datos se calcula casi todo."],
  ["Evaluación: paso 3 IMC", "La OMS lo clasifica así: bajo peso, menos de 18.5; normal, 18.5–24.9; sobrepeso, 25–29.9; y obesidad, desde 30."],
  ["Evaluación: paso 4 grasa", "Aquí tu % de grasa se calcula con el método de la Marina de EE. UU.: cuello y cintura (y cadera en mujeres)."],
  ["Evaluación: paso 5 energía", "Se multiplica por tu actividad y salen tus calorías de mantenimiento (TDEE)."],
  ["Evaluación: paso 6 plan", "Con todo esto se fijan tus calorías según tu meta (menos calorías para bajar grasa"],
  ["Evaluación: descargo corto", "Todo aquí son cálculos aproximados con las fórmulas estándar. No sustituyen a un nutriólogo o a un médico, sobre todo si tienes alguna condición de salud."],
  ["Evaluación: elige tu nivel", "Tu evaluación ya está guardada. Solo falta tu nivel para ajustar tu rutina. Toca uno y queda guardado:"],
  ["Pago: membresía sin internet", "La app funciona sin internet mientras tu membresía esté activa (los videos de YouTube sí necesitan conexión)."],
  ["Pago: en comprobación", "Buscamos la confirmación real de tu pago (el aviso del banco o el registro de Stripe, según cómo pagaste)."],
  ["Pago: pago no encontrado", "Revisamos el correo y los mensajes: el aviso del banco no apareció."],
  ["Pago: transferencia CLABE", "Haz tu transferencia a la CLABE. No tienes que reportar nada: el servidor detecta tu pago solo, desde el aviso real del banco"],
  ["Pago: concepto", "Al pagar, escribe en el concepto de la transferencia la palabra ejercicio o nutrición junto con tu"],
  ["Pago: respaldo", "Este código solo se envía cuando tu pago ya está confirmado, nunca antes."],
  ["Pago: enlace de pago", "Escribe tu tarjeta aquí mismo, en la app. En cuanto Stripe confirme tu pago, se detecta solo y te llega tu código para crear tu usuario."],
  ["Pago: comprobando", "Comprobando tu pago. Si ya pagaste y aún no se detecta, espera unos minutos y vuelve a comprobar. No tienes que reportar nada."],
  ["Pago: código por correo", "El código va a tu correo: escríbelo en los próximos 30 minutos para confirmar tu pago."],
  ["Pago: tercer mes", "al mes desde el tercer mes"],
  ["Pago: renovación", "Si pagas ahora, los 30 días se suman a tu periodo actual en cuanto se detecte tu pago. No pierdes ni un día de acceso."],
  ["Pago: banner renueva", "Renueva a tiempo para no perder tu acceso: paga por transferencia a la CLABE y se activa de inmediato. Suma 30 días a tu periodo actual."],
  ["Pago: tarjeta Stripe", "Tu tarjeta se escribe aquí mismo, en la app, sin salir a otra página ni al correo."],
  ["Pago: SWIFT", "Código SWIFT/BIC: esta cuenta no tiene uno público. Si tu banco te lo pide para enviar, paga con tarjeta aquí mismo."],
  ["Pago: transferencia internacional tarda", "Ojo: la transferencia internacional tarda varios días, tu banco puede cobrar comisión (ya va incluida en el precio que ves) y el monto en pesos cambia con el tipo de cambio del día."],
  ["Guía: Valeria", "Este es tu espacio. Escucha mi saludo y dale play a cualquier ejercicio: te explico cómo se hace con mi voz."],
  ["Guía: Marco", "Te recibo en tu entrenamiento. Escucha mi saludo y en cada ejercicio dale play: te explico cómo se hace con mi voz, sin que tengas que leer."],
  ["Guía: mujeres", "Cada video lo muestra una mujer, y tu guía Valeria te explica cómo se hace con su voz."],
  ["Tu ajuste: dieta del doctor", "Tu nutriólogo te hizo una dieta y esa es la que vale."],
  ["Tu ajuste: panel", "Marca o quita una complicación, cambia tu meta o tus gustos: tu dieta y tu ajuste se actualizan al momento, sin hacer otra vez toda la evaluación."],
  ["Tu ajuste: botón ajustar", "Ajustar mi dieta ahora"],
  ["Tu ajuste: botón ver dieta", "Ver mi dieta"],
];
for (const [name, text] of nuevas) {
  check(name, appFlat.includes(text), `falta: «${text.slice(0, 60)}…»`);
}
check(
  "Pestaña Personalizar corta",
  i18nFlat.includes('personalizar: "Personalizar"'),
);

/* ---------- B. Frases viejas largas ausentes ---------- */

console.log("B. Frases viejas largas ausentes");
const viejas: [string, string][] = [
  ["Hoy: evaluación larga", "Evaluación como la de un nutriólogo —IMC, grasa corporal y calorías— y una rutina para el gym o para tu casa, con videos reales y la técnica escrita completa de cada ejercicio."],
  ["Hoy: aviso paso 2 viejo", "tu % de grasa se calcula exacto y tu dieta se afina"],
  ["Hoy: técnica paso a paso", "Toca un ejercicio para ver la técnica paso a paso y su video real."],
  ["Hoy: descanso viejo", "El descanso también es parte del plan: el músculo se repara y crece"],
  ["Hoy: marcar viejo", "Marcar entrenamiento hecho"],
  ["Hoy: agua vieja", "Tu meta de hoy: unos {waterGoalGlasses} vasos de 250 ml. Cada vez que tomes un vaso, súmalo aquí."],
  ["Evaluación: paso 1 viejo", "Con estos datos se calcula tu IMC y tus calorías, y se arman tu rutina y tu dieta. Tus datos se guardan en tu cuenta, en el servidor, y también en este dispositivo"],
  ["Evaluación: paso 2 viejo", "sin ellas no se estima tu % de grasa. Si lo dejas en blanco, la dieta se arma igual que antes."],
  ["Evaluación: nutriólogo viejo", "El nutriólogo empieza preguntando: antecedentes de salud, medicamentos, horarios"],
  ["Evaluación: pesarse viejo", "Se pesa sin zapatos y con ropa ligera, y se mide la estatura. Son los dos datos base de casi todo."],
  ["Evaluación: IMC viejo", "La OMS lo clasifica: bajo peso menos de 18.5, normal 18.5–24.9, sobrepeso 25–29.9 y obesidad desde 30. Es un primer filtro, no un diagnóstico: no distingue músculo de grasa, por eso sigue el paso 4."],
  ["Evaluación: grasa vieja", "Aquí se estima tu % de grasa con el método de la Marina de EE. UU., que usa cuello, cintura (y cadera en mujeres)."],
  ["Evaluación: energía vieja", "y se multiplica por tu nivel de actividad para obtener tus calorías de mantenimiento (TDEE)."],
  ["Evaluación: plan viejo", "Con todo lo anterior se fijan las calorías según tu objetivo (déficit moderado para bajar grasa"],
  ["Evaluación: descargo viejo", "Todo lo de esta página son estimaciones educativas hechas con las fórmulas estándar."],
  ["Pago: app sigue funcionando", "la app sigue funcionando sin internet mientras tu membresía esté activa"],
  ["Pago: estamos buscando", "Estamos buscando la confirmación real de tu pago"],
  ["Pago: no se encontró", "el aviso del banco no se encontró. Si pagaste hace poco"],
  ["Pago: CLABE vieja", "Haz tu transferencia a la CLABE: no tienes que reportar nada. El servidor detecta tu pago solo, desde la notificación real del banco"],
  ["Pago: concepto viejo", "escribe en el concepto o referencia de la transferencia"],
  ["Pago: reflejado", "cuando tu pago ya está confirmado y reflejado"],
  ["Pago: enlace en camino", "Enlace de pago en camino"],
  ["Pago: comprobando viejo", "Si ya pagaste y todavía no se detecta, espera unos minutos y vuelve a comprobar: no tienes que reportar nada."],
  ["Pago: código en camino", "Código en camino"],
  ["Pago: a partir del tercer mes", "a partir del tercer mes"],
  ["Pago: renuevas sin perder", "renuevas sin perder tu acceso ni un solo día."],
  ["Pago: tarjeta vieja", "Te enviamos a tu correo el enlace seguro de pago con tarjeta."],
  ["Pago: enlace de pago viejo", "El enlace de pago va a tu correo: paga con tu tarjeta."],
  ["Pago: tarjeta por correo vieja", "Te mandamos a tu correo el enlace seguro para pagar con tarjeta."],
  ["Pago: página de Stripe vieja", "te llevamos directo a la página segura de Stripe"],
  ["Pago: SWIFT viejo", "Si tu banco te lo exige para enviar, paga con tarjeta aquí mismo."],
  ["Pago: variación vieja", "La comprobación acepta esa variación normal al confirmar tu monto."],
  ["Guía: Valeria vieja", "te explico la técnica con mi voz."],
  ["Guía: Marco viejo", "dale play a mi explicación: te digo la técnica con mi voz"],
  ["Guía: mujeres vieja", "Cada video lo demuestra una mujer, y tu guía Valeria te explica la técnica con su voz."],
  ["Tu ajuste: manda vieja", "Tu nutriólogo te hizo una dieta y esa manda sobre la automática."],
  ["Tu ajuste: preferencias viejas", "cambia tu meta o tus preferencias: tu dieta y tu ajuste se actualizan al momento, sin volver a hacer toda la evaluación."],
  ["Tu ajuste: botón viejo", "Ajustar mi dieta al momento"],
  ["Tu ajuste: ver completa vieja", "Ver mi dieta completa"],
  ["Pestaña Personaliza vieja", 'personalizar: "Personaliza tu app"'],
];
for (const [name, text] of viejas) {
  const where = name.startsWith("Pestaña") ? i18nFlat : appFlat;
  check(name, !where.includes(text), `sigue: «${text.slice(0, 60)}…»`);
}

/* ---------- C. Precios y cifras exactos ---------- */

console.log("C. Precios y cifras exactos");
check(
  "México: $119 y $99 exactos",
  i18n.includes(
    'price: 119, priceLabel: "$119 MXN", newUserPrice: 99, newUserPriceLabel: "$99 MXN"',
  ),
);
check("sigue «30 días» en la membresía", appFlat.includes("se activa sola por 30 días"));
check("sigue «24 horas» en la prueba", appFlat.includes("24 horas"));
check("sigue «6 dígitos» en los códigos", appFlat.includes("6 dígitos"));
check(
  "sigue «1600 kcal» y «1900 kcal» en el paso 6",
  appFlat.includes("1600 kcal") && appFlat.includes("1900 kcal"),
);
check(
  "sigue «250 ml» en el agua",
  appFlat.includes("vasos de 250 ml"),
);
check(
  "sigue «5 minutos» de calentamiento",
  appFlat.includes("5 minutos"),
);

/* ---------- D. Advertencias médicas intactas ---------- */

console.log("D. Advertencias médicas intactas");
check(
  "Tu ajuste: descargo médico intacto",
  appFlat.includes(
    "Esto no sustituye a tu médico: es una guía de comida y hábitos, no un tratamiento ni una cura. Si algo te duele o te sientes mal, pregúntale a tu médico.",
  ),
);
check(
  "Renal: proteína la ajusta el médico",
  dietFlat.includes("Dejamos tu proteína como estaba: no la subimos ni la bajamos.") &&
    dietFlat.includes("Con enfermedad renal, la proteína la ajusta tu médico, no la app."),
);
check(
  "Renal: agua la decide el médico",
  dietFlat.includes("Toma el agua que te dijo tu médico, ni más ni menos.") &&
    dietFlat.includes("Con enfermedad renal, el agua también la decide tu médico."),
);
check(
  "Diabetes: azúcar sube rápido",
  dietFlat.includes("Con diabetes, el azúcar sube rápido en la sangre y te puede hacer daño."),
);
check(
  "Otra condición: llevarla con el médico",
  dietFlat.includes("La app no ajusta por esa condición; llévala con tu médico o nutriólogo."),
);
check(
  "Alergias: te puede hacer daño",
  dietFlat.includes("Tienes alergia a eso y te puede hacer daño."),
);
check(
  "Aviso de audio sin guardar intacto (lo fija otro test)",
  appFlat.includes("El audio aún no está guardado en este teléfono: ábrelo una vez con internet"),
);

/* ---------- E. TuAjusteCard solo en Hoy ---------- */

console.log("E. TuAjusteCard solo en Hoy");
const usos = app.match(/<TuAjusteCard/g) ?? [];
check("TuAjusteCard se usa una sola vez", usos.length === 1, `usos: ${usos.length}`);
const hoyView = app.slice(app.indexOf("function HoyView("));
const dietaView = app.slice(
  app.indexOf("function DietaView("),
  app.indexOf("function BmiScale("),
);
check("TuAjusteCard está en HoyView", hoyView.includes("<TuAjusteCard"));
check("TuAjusteCard ya no está en DietaView", !dietaView.includes("<TuAjusteCard"));

/* ---------- F. Nada eliminado ---------- */

console.log("F. Nada eliminado");
const siguen: [string, string][] = [
  ["paso 2 se llama igual", "Completa tu dieta (opcional)"],
  ["aviso paso 2 sigue", "Te falta completar tu dieta"],
  ["botón paso 1 sigue", "Calcular y crear mi rutina"],
  ["botón paso 2 sigue", "Guardar y afinar mi dieta"],
  ["campos del paso 1 siguen", "¿Cuántos días por semana puedes entrenar?"],
  ["pestaña Quiero comer sigue", "Quiero comer…"],
  ["pestaña Pregunta al nutriólogo sigue", "Pregunta al nutriólogo"],
  ["pestaña Mi doctor sigue", "Mi doctor"],
  ["pestaña Personalizar sigue", "Personalizar"],
  ["guía: escuchar sigue", "Escuchar a "],
  ["guía: consejo sigue", "Un consejo"],
  ["guía: ánimo sigue", "¡Ánimo!"],
  ["guía: ver más/menos sigue", "Ver más"],
  ["Tu ajuste sigue", "Tu ajuste"],
  ["Tus hábitos sigue", "Tus hábitos"],
  ["Tu comida sigue", "Tu comida"],
  ["respaldo sigue", "Respaldo: código por correo"],
  ["comprobar pago sigue", "Comprobar mi pago"],
  ["pagar con tarjeta sigue", "Pagar con tarjeta (Stripe)"],
  ["tarjeta Stripe sigue", "Tarjeta, por Stripe"],
  ["transferencia internacional sigue", "Transferencia internacional"],
  ["renovar sigue", "Renovar ahora"],
  ["empezar prueba sigue", "Empezar mi prueba"],
  ["ya tengo usuario sigue", "Ya tengo usuario"],
  ["soy nutriólogo sigue", "Soy nutriólogo"],
  ["hoy: insignias siguen", "Tus insignias de hoy:"],
  ["hoy: calendario sigue", "Calendario"],
  ["hoy: agua sigue", "Agua de hoy"],
  ["evaluación: resultados siguen", "Tus resultados"],
  ["evaluación: así evalúa sigue", "Así evalúa un nutriólogo"],
  ["evaluación: borrar sigue", "Borrar mi perfil y mis datos"],
];
for (const [name, text] of siguen) {
  const where =
    name.startsWith("pestaña Personalizar") ||
    name.startsWith("pestaña Pregunta") ||
    name.startsWith("pestaña Mi doctor")
      ? i18nFlat
      : appFlat;
  check(name, where.includes(text), `falta: «${text}»`);
}

/* ---------- G. Áreas nuevas simplificadas (2026-12-06, 2.ª pasada) ---------- */

console.log("G. Áreas nuevas simplificadas");
const nuevasG: [string, string, string][] = [
  ["Landing: entrar simple", "entra con tu nombre y tu contraseña", appFlat],
  ["Landing: código simple", "Ahí empieza tu prueba gratis de 24 horas", appFlat],
  ["Landing: nutriólogo simple", "Con tu panel sigues a tus pacientes y les haces su dieta", appFlat],
  ["Casa: cardio suave", "Cardio suave para bajar de peso", appFlat],
  ["Casa: Pilates simple", "Hazlo bien, no rápido", appFlat],
  ["Casa: Jump simple", "Empieza siempre con el rebote básico y sube poco a poco", appFlat],
  ["Recetas: fotos simples", "7 imágenes hechas con IA", appFlat],
  ["Metas: armar rutina", "la app te arma tu rutina y tu dieta", appFlat],
  ["Mujeres: subir peso simple", "ve subiendo el peso poco a poco", appFlat],
  ["Mujeres: hierro simple", "para que tu cuerpo lo aproveche mejor", appFlat],
  ["Dieta: lo que quemas", "lo que quemas", dietFlat],
  ["Dieta: método del plato simple", "arroz, tortilla, frijoles o lentejas (el método del plato)", dietFlat],
  ["Recetas: sal y limón", "Ponle sal y limón al pescado.", recipesFlat],
  ["Recetas: muele", "Muele 1 minuto en la licuadora", recipesFlat],
  ["Ejercicios: omóplatos", "omóplatos", catalogFlat],
  ["Ejercicios: ritmo parejo", "ritmo parejo de 80 a 100 vueltas por minuto", catalogFlat],
  ["Nutriólogo: todavía no listo", "Todavía no está listo.", nutriologoFlat],
  ["Chef: ponle sal", "ponle sal al final, no al principio", chefFlat],
  ["DietaVisual: cocinando", "Cocinando", dietaVisualFlat],
  ["Warmup: espalda simple", "Espalda alta y espalda baja", warmupFlat],
];
for (const [name, text, where] of nuevasG) {
  check(name, where.includes(text), `falta: «${text.slice(0, 60)}…»`);
}
const viejasG: [string, string, string][] = [
  ["Landing: entrar viejo", "entra con tu nombre de usuario y contraseña. O escribe el código para ver el estado de tu acceso", appFlat],
  ["Casa: sistema linfático", "sistema linfático", appFlat],
  ["Casa: powerhouse", "powerhouse", appFlat],
  ["Recetas: generadas con IA", "imágenes generadas con IA", appFlat],
  ["Metas: genera rutina", "te genera tu rutina y tu dieta", appFlat],
  ["Dieta: déficit moderado", "déficit moderado", dietFlat],
  ["Recetas: sazona viejo", "Sazona el pescado", recipesFlat],
  ["Ejercicios: retrae escápulas", "retrae las escápulas", catalogFlat],
  ["Nutriólogo: clave viejo", "Falta conectar la clave en el servidor.", nutriologoFlat],
  ["Chef: ajusta sal viejo", "ajusta la sal", chefFlat],
  ["Warmup: dorsales viejo", "Dorsales y lumbares", warmupFlat],
];
for (const [name, text, where] of viejasG) {
  check(name, !where.includes(text), `sigue: «${text.slice(0, 60)}…»`);
}

console.log(`\n${pass} pasaron, ${fail} fallaron.`);
process.exit(fail === 0 ? 0 : 1);
