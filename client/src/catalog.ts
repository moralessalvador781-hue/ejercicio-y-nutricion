// Catálogo de ejercicios y el generador determinista de la rutina semanal
// a partir del perfil guardado.
//
// Videos: NINGÚN ejercicio se queda sin video real.
// - La mayoría son archivos guardados dentro de la app
//   (client/public/videos): grabaciones REALES con licencia libre
//   (Creative Commons o dominio público, vía Wikimedia Commons) de
//   personas demostrando el ejercicio; se reproducen sin internet y
//   cada ejercicio conserva su crédito en videoCredit.
// - Los ejercicios de los que no existe grabación real con licencia
//   libre (hip thrust, peso muerto a una pierna, los ejercicios de mini
//   trampolín de Jump, la escalada de pie de Spinning, las flexiones de
//   mujer y los demás huecos) llevan un video REAL de YouTube EMBEBIDO
//   (campo `youtube`): se reproduce desde YouTube dentro de la app, con
//   el crédito del creador bajo el video y su enlace «Ver en YouTube».
//   NO están descargados en la app: necesitan internet, como pidió
//   Salvador el 2026-11-26. Desde 2026-12-05 los ejercicios EN CASA
//   también usan YouTube cuando el video local no se grabó en una casa:
//   el video debe mostrar el ejercicio hecho en una casa (sala, cuarto
//   o piso de casa), nunca en gimnasio, al aire libre ni en estudio.
// Ningún video de la app es una animación.
// Restaurados 2026-12-16: estos 15 videos se importaban de
// ./assets/videos y se resolvían a /media/assets/videos/..., pero no
// existen en el almacenamiento (404). Ahora son estáticos del sitio
// (client/public/videos): sentadilla-barra, peso-muerto, dominadas y
// mujeres-remo-barra son los originales FitnessScape de Wikimedia
// Commons; los demás se regeneraron desde su GIF en bucle de la app
// (misma persona y ejercicio exactos, mismo crédito).
const vSentadillaBarra = "/videos/sentadilla-barra.mp4";
import {
  LEVEL_HOLD_SECONDS,
  LEVEL_SERIES,
  levelPrescription,
  normalizeLevel,
  type Level,
  type RoutineGoal,
} from "./levels";
import gSentadillaBarra from "./gifs/sentadilla-barra.gif";
const vPesoMuerto = "/videos/peso-muerto.mp4";
import gPesoMuerto from "./gifs/peso-muerto.gif";
const vPuenteGluteo = "/videos/puente-gluteo.mp4";
import gPuenteGluteo from "./gifs/puente-gluteo.gif";
const vDominadas = "/videos/dominadas.mp4";
import gDominadas from "./gifs/dominadas.gif";
const vMujeresPesoMuerto = "/videos/mujeres-peso-muerto.mp4";
import gMujeresPesoMuerto from "./gifs/mujeres-peso-muerto.gif";
const vMujeresPressHombros = "/videos/mujeres-press-hombros.mp4";
import gMujeresPressHombros from "./gifs/mujeres-press-hombros.gif";
const vMujeresRemoBarra = "/videos/mujeres-remo-barra.mp4";
import gMujeresRemoBarra from "./gifs/mujeres-remo-barra.gif";
const vMujeresPressMancuernas = "/videos/mujeres-press-mancuernas.mp4";
import gMujeresPressMancuernas from "./gifs/mujeres-press-mancuernas.gif";
const vMujeresSentadilla = "/videos/mujeres-sentadilla-corporal.mp4";
import gMujeresSentadilla from "./gifs/mujeres-sentadilla-corporal.gif";
const vMujeresCurl = "/videos/mujeres-curl-biceps.mp4";
import gMujeresCurl from "./gifs/mujeres-curl-biceps.gif";
const vMujeresSuperman = "/videos/mujeres-superman.mp4";
import gMujeresSuperman from "./gifs/mujeres-superman.gif";
const vMujeresAbdominales = "/videos/mujeres-abdominales.mp4";
import gMujeresAbdominales from "./gifs/mujeres-abdominales.gif";
const vMujeresPuenteGluteo = "/videos/mujeres-puente-gluteo.mp4";
import gMujeresPuenteGluteo from "./gifs/mujeres-puente-gluteo.gif";
const vPilatesCien = "/videos/pilates-cien.mp4";
import gPilatesCien from "./gifs/pilates-cien.gif";
const vPilatesRollup = "/videos/pilates-rollup.mp4";
import gPilatesRollup from "./gifs/pilates-rollup.gif";
// GIFs EN CASA (2026-12-05): hechos de videos con licencia libre
// (Pexels/Mixkit) del ejercicio exacto hecho en una casa. Se muestran
// aunque el video sea de YouTube — el GIF es archivo local de la app y
// se ve sin internet (ver precacheGifs.ts).
import gFlexionesCasa from "./gifs/flexiones-casa.gif";
import gLagartijasAbiertasCasa from "./gifs/lagartijas-abiertas-casa.gif";
import gAbdominalesCasa from "./gifs/abdominales-casa.gif";
import gSentadillaCorporalCasa from "./gifs/sentadilla-corporal-casa.gif";
import gCurlBicepsCasa from "./gifs/curl-biceps-casa.gif";
import gMujeresZancadasCasa from "./gifs/mujeres-zancadas-casa.gif";
// GIFs restaurados 2026-12-06 con sus videos locales (auditoría de los
// videos viejos de ts-spaces): recortados de esos mismos videos.
import gPressHombros from "./gifs/press-hombros.gif";
import gHombresElevacionesLaterales from "./gifs/hombres-elevaciones-laterales.gif";
// GIFs rutina biomusclelap2.0 (2026-12-06): hechos de videos con licencia
// libre (Pexels, o el video local que ya tenía la app) del ejercicio
// exacto. Se muestran aunque el video sea de YouTube — el GIF es archivo
// local de la app y se ve sin internet (ver precacheGifs.ts).
import gPressBancaBarra from "./gifs/press-banca-barra.gif";
import gPrensaPiernasMaquina from "./gifs/prensa-piernas-maquina.gif";
import gJalonTricepsPoleaCuerda from "./gifs/jalon-triceps-polea-cuerda.gif";
import gExtensionTricepsMancuerna from "./gifs/extension-triceps-mancuerna.gif";
import gCurlMartilloMancuernas from "./gifs/curl-martillo-mancuernas.gif";
import gExtensionPiernasMaquina from "./gifs/extension-piernas-maquina.gif";

export type Place = "gym" | "casa" | "ambos";
export type Equipment =
  | "ninguno"
  | "mancuernas"
  | "bandas"
  | "barra"
  | "banco"
  | "barra_dominadas"
  | "trampolin"
  | "bici_estatica"
  | "pesa-rusa"
  | "maquina"
  | "cable";

export type Discipline = "jump" | "pilates" | "spinning";
export type MuscleGroup =
  | "Piernas"
  | "Glúteos"
  | "Pecho"
  | "Espalda"
  | "Hombros"
  | "Brazos"
  | "Abdomen";

// Video real de YouTube embebido: se reproduce desde YouTube (iframe
// oficial), nunca descargado. `start` abre el video en el segundo del
// ejercicio cuando el video es una clase con varios pasos.
export interface YoutubeVideo {
  id: string;
  start?: number;
  title: string;
  credit: string;
}

export interface Exercise {
  id: string;
  name: string;
  group: MuscleGroup;
  place: Place;
  equipment: Equipment[];
  // Archivo de video propio guardado en la app (sin internet). null si no
  // existe un video con licencia libre de ese ejercicio.
  video: string | null;
  // GIF corto en bucle con la ejecución, generado del video local
  // (client/src/gifs). Sin GIF cuando el ejercicio no tiene video local.
  gif?: string | null;
  // Guía con dibujo del músculo: imagen local de la app
  // (client/public/triceps) que muestra qué cabeza del tríceps trabaja
  // el ejercicio y qué otros ejercicios la trabajan. Solo en los
  // ejercicios de tríceps que tienen su guía. La imagen está en inglés;
  // el pie va en español sencillo.
  guideImage?: string;
  // Pie de la guía, en español sencillo.
  guideCaption?: string;
  videoCredit: string;
  // Aclaración cuando el video muestra una variante cercana del ejercicio.
  videoNote?: string;
  // Video de YouTube embebido (solo cuando no hay grabación con licencia
  // libre guardada en la app). Tiene prioridad sobre el archivo local.
  youtube?: YoutubeVideo;
  muscles: string;
  steps: string[];
  commonError: string;
  // De dónde salió el ejercicio, cuando viene de una rutina o reel concreto.
  source?: { label: string; url: string };
  // Disciplina a la que pertenece (Jump, Pilates o Spinning). Los
  // ejercicios con disciplina viven SOLO en su sección propia y no se
  // mezclan con la biblioteca general ni con las rutinas.
  discipline?: Discipline;
}

export const EXERCISES: Exercise[] = [
  {
    id: "sentadilla-barra",
    name: "Sentadilla con barra",
    group: "Piernas",
    place: "gym",
    equipment: ["barra"],
    video: vSentadillaBarra,
    gif: gSentadillaBarra,
    videoCredit: "Video: FitnessScape · CC BY 3.0 (Wikimedia Commons)",
    muscles: "Cuádriceps, glúteos e isquiotibiales",
    steps: [
      "Pon la barra sobre la parte alta de la espalda. Separa los pies al ancho de los hombros, con las puntas un poco hacia afuera.",
      "Respira hondo, aprieta el abdomen y junta los omóplatos hacia atrás.",
      "Baja doblando la cadera y las rodillas hasta que los muslos queden paralelos al piso, con los talones pegados al suelo.",
      "Sube empujando con los talones mientras sueltas el aire, sin doblar la espalda.",
    ],
    commonError: "Dejar que las rodillas se metan hacia adentro al subir; deben seguir la línea de las puntas de los pies.",
  },
  {
    id: "sentadilla-corporal",
    name: "Sentadilla con peso corporal",
    group: "Piernas",
    place: "ambos",
    equipment: ["ninguno"],
    // Video local con licencia libre (Pexels 8026939, MART PRODUCTION):
    // hombre haciendo sentadillas con peso corporal en una sala.
    // Se ve sin internet.
    video: "/videos/sentadilla-corporal.mp4",
    // GIF: Pexels 8026939, MART PRODUCTION — hombre haciendo sentadillas con peso corporal en sala (2,5 s, ciclo completo).
    gif: gSentadillaCorporalCasa,
    videoCredit: "Video: MART PRODUCTION · Licencia Pexels",
    muscles: "Cuádriceps, glúteos e isquiotibiales",
    steps: [
      "Pies al ancho de los hombros, puntas ligeramente hacia afuera y brazos al frente para equilibrarte.",
      "Lleva la cadera hacia atrás y abajo, como si te sentaras en una silla invisible.",
      "Baja hasta donde puedas sin despegar los talones ni redondear la espalda.",
      "Sube empujando con todo el pie, apretando los glúteos al final.",
    ],
    commonError: "Despegar los talones del suelo; si pasa, baja menos y trabaja la movilidad del tobillo.",
  },
  {
    id: "sentadilla-frontal-pesa-rusa",
    name: "Sentadilla frontal con pesa rusa",
    group: "Piernas",
    place: "ambos",
    equipment: ["pesa-rusa"],
    video: null,
    youtube: {
      id: "SlPwjU6I9gk",
      title: "Single Kettlebell Front Squat",
      credit: "Video de YouTube · John Parker — un hombre hace la sentadilla frontal con pesa rusa. Se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Cuádriceps, glúteos, abdomen",
    steps: [
      "Sujeta la pesa rusa con las dos manos, pegada al pecho, con los codos apuntando hacia abajo y cerca del cuerpo.",
      "Pies al ancho de los hombros, puntas un poco hacia afuera, y aprieta el abdomen como si te fueras a reír y alguien te fuera a empujar.",
      "Baja llevando la cadera hacia atrás y abajo, con el pecho erguido y la pesa rusa siempre pegada al pecho.",
      "Baja hasta que los muslos queden paralelos al piso, o hasta donde puedas sin despegar los talones. Luego sube empujando con todo el pie.",
    ],
    commonError: "Dejar que la pesa rusa se aleje del pecho o que el pecho se caiga hacia adelante al bajar; si pasa, baja menos y mantén los codos pegados al cuerpo.",
  },
  {
    id: "flexiones",
    name: "Flexiones de pecho",
    group: "Pecho",
    place: "ambos",
    equipment: ["ninguno"],
    // Video local con licencia libre (Pexels 8171391, Kampus Production):
    // hombre haciendo flexiones en casa, en un salón luminoso.
    // Se ve sin internet.
    video: "/videos/flexiones.mp4",
    // GIF: Pexels 8171391, Kampus Production — hombre haciendo flexiones en casa (7 s).
    gif: gFlexionesCasa,
    videoCredit: "Video: Kampus Production · Licencia Pexels",
    muscles: "Pectorales, deltoides anterior, tríceps y core",
    steps: [
      "Manos un poco más abiertas que los hombros y cuerpo en línea recta de la cabeza a los talones.",
      "Aprieta abdomen y glúteos para que la cadera no se hunda.",
      "Baja tomando aire, con los codos a unos 45° del cuerpo, hasta que el pecho casi toque el suelo.",
      "Empuja el suelo soltando el aire hasta estirar los brazos, sin estirarlos de golpe.",
    ],
    commonError: "Abrir los codos en forma de T: le carga el hombro y le quita trabajo al pecho. Si te cuesta, apoya las rodillas.",
  },
  {
    id: "press-banca-mancuernas",
    name: "Press de banca con mancuernas",
    group: "Pecho",
    place: "gym",
    equipment: ["mancuernas", "banco"],
    video: null,
    youtube: {
      id: "iPsN1WEQ-Yo",
      title: "Cómo hacer el press de banca con mancuernas",
      credit: "Video de YouTube · Myprotein España — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Pectorales, hombros y tríceps",
    steps: [
      "Acuéstate en el banco con la espalda apoyada por completo y los pies firmes en el suelo.",
      "Mancuernas a la altura del pecho, a los lados, con las palmas mirando hacia los pies.",
      "Empuja ambas mancuernas hacia arriba hasta casi estirar los brazos.",
      "Baja lento y controlado hasta la altura del pecho y repite.",
    ],
    commonError: "Rebotar las mancuernas en el pecho o bajar demasiado rápido; el control en la bajada es la mitad del ejercicio.",
  },
  {
    id: "remo-barra",
    name: "Remo inclinado con barra",
    group: "Espalda",
    place: "gym",
    equipment: ["barra"],
    video: null,
    youtube: {
      id: "FWJR5Ve8bnQ",
      title: "How to do the BENT-OVER BARBELL ROW! | 2 Minute Tutorial",
      credit: "Video de YouTube · Max Euceda — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Dorsales, trapecio y romboides",
    steps: [
      "Agarra la barra con las palmas hacia abajo, pies al ancho de los hombros.",
      "Dobla un poco las rodillas e inclina el cuerpo hacia adelante con la espalda derecha, casi paralela al suelo.",
      "Jala la barra hacia el abdomen juntando los omóplatos al final.",
      "Baja la barra de forma controlada hasta estirar los brazos.",
    ],
    commonError: "Levantarte con impulso para mover más peso; el cuerpo se queda quieto y tira la espalda, no el balanceo.",
  },
  {
    id: "remo-mancuerna",
    name: "Remo con mancuerna a un brazo",
    group: "Espalda",
    place: "ambos",
    equipment: ["mancuernas"],
    video: null,
    youtube: {
      id: "dFzUjzfih7k",
      title: "How to do the SINGLE ARM DUMBBELL ROW! | 2 Minute Tutorial",
      credit: "Video de YouTube · Max Euceda — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Dorsal ancho, trapecio y bíceps",
    steps: [
      "Apoya una rodilla y la mano del mismo lado en un banco o silla; la espalda queda plana, paralela al suelo.",
      "Con la otra mano sujeta la mancuerna con la palma mirando hacia adentro.",
      "Jala la mancuerna hacia la cadera doblando solo el codo, hasta que apunte al techo.",
      "Baja despacio hasta estirar el brazo y repite; luego cambia de lado.",
    ],
    commonError: "Subir la mancuerna derecho hacia el pecho: así trabaja el brazo y no la espalda. El camino va hacia la cadera.",
  },
  {
    id: "peso-muerto",
    name: "Peso muerto",
    group: "Piernas",
    place: "gym",
    equipment: ["barra"],
    video: vPesoMuerto,
    gif: gPesoMuerto,
    videoCredit: "Video: FitnessScape · CC BY 3.0 (Wikimedia Commons)",
    muscles: "Glúteos, isquiotibiales, espalda baja y core",
    steps: [
      "Pies al ancho de las caderas, barra pegada a las espinillas.",
      "Agarra la barra, pecho arriba, espalda derecha y abdomen apretado.",
      "Empuja el suelo con las piernas y levanta la barra pegada al cuerpo hasta quedar erguido.",
      "Baja la barra con control, llevando la cadera hacia atrás.",
    ],
    commonError: "Redondear la espalda al levantar. Si la espalda se curva, el peso es demasiado: baja la carga y domina la técnica.",
  },
  {
    id: "peso-muerto-rumano",
    name: "Peso muerto rumano con mancuernas",
    group: "Piernas",
    place: "ambos",
    equipment: ["mancuernas"],
    video: null,
    youtube: {
      id: "hQgFixeXdZo",
      title: "Dumbbell Romanian (RDL) Deadlift | TECHNIQUE for Beginners",
      credit: "Video de YouTube · Mike | J2FIT — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Isquiotibiales, glúteos y espalda baja",
    steps: [
      "De pie, mancuernas frente a los muslos y rodillas apenas flexionadas.",
      "Lleva la cadera hacia atrás y baja las mancuernas pegadas a las piernas, con la espalda recta.",
      "Baja hasta notar una tensión clara detrás de los muslos.",
      "Vuelve empujando la cadera hacia adelante y apretando los glúteos.",
    ],
    commonError: "Convertirlo en sentadilla doblando mucho las rodillas; el movimiento nace de la cadera, no de las piernas.",
  },
  {
    id: "press-hombros",
    name: "Press de hombros con mancuernas",
    group: "Hombros",
    place: "ambos",
    equipment: ["mancuernas"],
    // Video local con licencia libre (CC BY 3.0, Wikimedia Commons):
    // hombre sentado en gimnasio haciendo press de hombros con
    // mancuernas. Se ve sin internet. (Al final deja las mancuernas
    // y habla a cámara ~2 s; la demo ocupa el resto.)
    video: "/videos/press-hombros.mp4",
    gif: gPressHombros,
    videoCredit: "Video: CC BY 3.0 (Wikimedia Commons)",
    muscles: "Deltoides y tríceps",
    steps: [
      "Sentado en un banco con el respaldo derecho, mancuernas a la altura de los hombros y palmas hacia adelante.",
      "Pies firmes en el suelo y abdomen contraído.",
      "Empuja las mancuernas hacia arriba sin chocarlas en la parte alta.",
      "Baja lento hasta la posición inicial y repite.",
    ],
    commonError: "Arquear la espalda baja para empujar; aprieta el abdomen y baja el peso si necesitas impulsarte con el cuerpo.",
  },
  {
    id: "curl-biceps",
    name: "Curl de bíceps con mancuernas",
    group: "Brazos",
    // Solo gym: la técnica exige un banco inclinado (pecho y una mano
    // apoyados, un brazo a la vez) y el video es en gimnasio; en casa
    // no hay banco inclinado. Antes estaba en "ambos" y aparecía en
    // "En casa" como ejercicio de gimnasio (2026-12-06).
    place: "gym",
    equipment: ["mancuernas"],
    // Video local con licencia libre (Pixabay 66991, tixonov_valentin):
    // hombre en gimnasio haciendo curl con mancuerna apoyado en un
    // banco inclinado, un brazo a la vez, rango completo. Se ve sin
    // internet. (El hombre va sin camiseta; si Salvador lo pide, se
    // busca otra versión con playera.)
    video: "/videos/curl-biceps.mp4",
    // GIF: recortado del video local (Pixabay 66991) — hombre haciendo curl con mancuerna apoyado en banco inclinado (4 s, ciclo completo).
    gif: gCurlBicepsCasa,
    videoCredit: "Video: tixonov_valentin · Licencia Pixabay",
    muscles: "Bíceps braquial",
    steps: [
      "De pie, inclina el cuerpo y apoya el pecho y una mano en un banco inclinado. Con la otra mano agarra una mancuerna, con la palma hacia adelante y el brazo estirado hacia abajo.",
      "Dobla el codo y sube la mancuerna apretando fuerte el bíceps. El codo se queda quieto, sin moverse hacia adelante.",
      "Aguanta 1 segundo arriba y baja despacio hasta estirar el brazo.",
      "Termina las repeticiones de un brazo y cambia al otro.",
    ],
    commonError: "Balancear el tronco para subir el peso; si hay balanceo, la mancuerna pesa demasiado.",
  },
  {
    id: "plancha",
    name: "Plancha abdominal",
    group: "Abdomen",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "s6coxb732BA",
      title: "How To Do A Forearm Plank | Exercise Demonstration Video and Guide",
      credit: "Video de YouTube · Live Lean TV Daily Exercises — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Core completo: abdomen, lumbares y glúteos",
    steps: [
      "Apoya los antebrazos en el suelo, codos bajo los hombros, y las puntas de los pies.",
      "Cuerpo en línea recta: el cuello sigue la línea de la espalda, sin subir ni bajar la cadera.",
      "Aprieta abdomen y glúteos y respira con normalidad.",
      "Mantén la posición el tiempo indicado; si la cadera se hunde, descansa.",
    ],
    commonError: "Dejar caer la cadera o levantarla como tienda de campaña; la línea recta es lo que hace trabajar el abdomen.",
  },
  {
    id: "zancadas",
    name: "Zancadas",
    group: "Piernas",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "ASdqJoDPMHA",
      title: "HOW TO DO A LUNGE / LUNGES FOR BEGINNERS",
      credit: "Video de YouTube · Alas Family Adventures — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Cuádriceps, glúteos y equilibrio",
    steps: [
      "De pie, pies al ancho de las caderas y tronco recto.",
      "Da un paso largo hacia adelante (o hacia atrás si te cuesta el equilibrio).",
      "Baja derecho hasta que las dos rodillas queden dobladas a unos 90°. La rodilla de atrás casi toca el suelo.",
      "Empuja con el pie delantero para volver y alterna las piernas.",
    ],
    commonError: "Que la rodilla de adelante se vaya hacia adentro o pase muy por delante del pie; bajas derecho, como un elevador.",
  },
  {
    id: "puente-gluteo",
    name: "Puente de glúteo",
    group: "Glúteos",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "0egdlgcgtUE",
      title: "Glute Bridge Exercise",
      credit: "Video de YouTube · Elite Performance Institute — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Glúteo mayor e isquiotibiales",
    steps: [
      "Boca arriba, rodillas flexionadas y pies apoyados cerca de los glúteos.",
      "Empuja con los talones y sube la cadera apretando fuerte los glúteos.",
      "Arriba, el cuerpo forma una línea de las rodillas a los hombros; aguanta 1–2 segundos.",
      "Baja despacio sin apoyar del todo y repite. Con banda sobre las rodillas, empuja las rodillas hacia afuera.",
    ],
    commonError: "Doblar la espalda baja hacia atrás arriba; la fuerza sale del glúteo, con la cadera un poco metida.",
  },
  {
    id: "hip-thrust",
    name: "Hip thrust",
    group: "Glúteos",
    place: "gym",
    equipment: ["barra", "banco"],
    video: null,
    youtube: {
      id: "pUdIL5x0fWg",
      title: "Hip Thrust",
      credit: "Video de YouTube · Nuffield Health — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    videoNote: "Video real reproducido desde YouTube (necesita internet): no está descargado en la app.",
    muscles: "Glúteo mayor, core e isquiotibiales",
    steps: [
      "Apoya la parte alta de la espalda en un banco y la barra sobre la cadera (con almohadilla).",
      "Pies al ancho de las caderas, rodillas flexionadas a unos 90°.",
      "Sube la cadera hasta que los muslos y el cuerpo formen una línea, apretando los glúteos 2 segundos arriba.",
      "Baja con control sin dejar caer la cadera de golpe.",
    ],
    commonError: "Doblar de más la espalda arriba, en vez de terminar con la cadera metida y el glúteo apretado.",
  },
  {
    id: "lagartijas-diamante",
    name: "Lagartijas diamante",
    group: "Brazos",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "XtU2VQVuLYs",
      title: "Diamond Push Up",
      credit: "Video de YouTube · Marcus Filly — se reproduce desde YouTube, no está descargado en la app.",
    },
    // Guía de la cabeza lateral: la imagen muestra las lagartijas
    // diamante (este ejercicio) junto a los dos jalones en polea.
    guideImage: "/triceps/04-cabeza-lateral.jpg",
    guideCaption:
      "Guía: este ejercicio trabaja la cabeza lateral del tríceps (en la imagen dice “Lateral Head”), la parte de afuera del brazo. Ahí ves los 3 ejercicios que más la trabajan.",
    videoCredit: "",
    muscles: "Tríceps, antebrazos y pecho",
    steps: [
      "Sobre un tapete, coloca las manos juntas bajo el centro del pecho, uniendo pulgares e índices para formar un diamante.",
      "Estira las piernas hacia atrás y deja el cuerpo en línea recta de la cabeza a los talones, con el abdomen apretado.",
      "Baja el pecho hacia las manos manteniendo los codos pegados a las costillas, apuntando hacia atrás y no hacia los lados.",
      "Empuja el suelo hasta estirar los brazos, sintiendo el trabajo en los tríceps. Si te cuesta, apoya las rodillas.",
    ],
    commonError: "Abrir los codos hacia los lados: así el trabajo se va del tríceps al hombro. Los codos van pegados al cuerpo.",
    source: {
      label: "Rutina «Build it at home» de Coach kenny24 (reel de Facebook)",
      url: "https://www.facebook.com/reel/1690909005776300/",
    },
  },
  {
    id: "lagartijas-hombros",
    name: "Lagartijas a la altura de los hombros",
    group: "Pecho",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "yjRImUAzUlM",
      title: "Shoulder Width Push ups At Home",
      credit: "Video de YouTube · Jackson Fitness — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    videoNote: "El video muestra las flexiones con las manos justo a la altura de los hombros, que es la posición de este ejercicio.",
    muscles: "Pecho interno/central, tríceps y hombros",
    steps: [
      "Sobre un tapete, apoya las manos justo a la altura de los hombros, ni más abiertas ni más juntas.",
      "Piernas estiradas sobre las puntas de los pies y cuerpo en línea recta, con el cuello alineado con la espalda.",
      "Baja inhalando hasta que el pecho casi toque el suelo, con los codos en diagonal hacia atrás.",
      "Empuja con el pecho y los brazos hasta volver arriba, sin hundir la cadera ni arquear la espalda.",
    ],
    commonError: "Dejar caer la cadera o subirla como tienda de campaña; el cuerpo baja y sube en bloque, como una tabla.",
    source: {
      label: "Rutina «Build it at home» de Coach kenny24 (reel de Facebook)",
      url: "https://www.facebook.com/reel/1690909005776300/",
    },
  },
  {
    id: "subidas-plancha",
    name: "Subidas de plancha",
    group: "Brazos",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "Re241ednE6g",
      title: "How to do an up down plank",
      credit: "Video de YouTube · Jared Hamilton — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Tríceps, core y hombros",
    steps: [
      "Empieza en plancha de antebrazos sobre un tapete: codos bajo los hombros y cuerpo en línea recta.",
      "Apoya una mano donde estaba el codo y empuja para subir a plancha alta; enseguida sube la otra mano.",
      "Baja de nuevo a los antebrazos, un brazo a la vez, sin balancear la cadera de lado a lado.",
      "Alterna el brazo que empieza en cada repetición para trabajar parejo los dos lados.",
    ],
    commonError: "Balancear la cadera al cambiar de apoyo; separa un poco más los pies y aprieta el abdomen para quedarte nivelado.",
    source: {
      label: "Rutina «Build it at home» de Coach kenny24 (reel de Facebook)",
      url: "https://www.facebook.com/reel/1690909005776300/",
    },
  },
  {
    id: "lagartijas-abiertas",
    name: "Lagartijas abiertas",
    group: "Pecho",
    place: "ambos",
    equipment: ["ninguno"],
    // Video local con licencia libre (Mixkit 5048): hombre con las
    // manos bien abiertas haciendo flexiones sobre colchoneta en casa.
    // Licencia Mixkit Stock Video Free License (uso comercial permitido).
    // Se ve sin internet.
    video: "/videos/lagartijas-abiertas.mp4",
    // GIF: Mixkit 5048 «Young man doing push-ups on the floor» — hombre con las manos bien abiertas, en casa.
    gif: gLagartijasAbiertasCasa,
    videoCredit: "Video: Mixkit · Licencia Mixkit",
    muscles: "Pecho completo, hombros y tríceps",
    steps: [
      "Sobre un tapete, apoya las manos bien separadas: como a un palmo por fuera de cada hombro, a su misma altura.",
      "Piernas estiradas y cuerpo en línea recta de la cabeza a los talones, con el abdomen apretado.",
      "Baja el pecho entre las manos en unos 2 segundos, con los codos hacia los lados, hasta casi tocar el suelo.",
      "Empuja el suelo hasta estirar los brazos, sintiendo el trabajo en todo el pecho.",
    ],
    commonError: "Abrir las manos de más: si abajo los antebrazos se inclinan hacia afuera, acércalas hasta que queden casi verticales; así cuidas el hombro.",
    source: {
      label: "Rutina «Build it at home» de Coach kenny24 (reel de Facebook)",
      url: "https://www.facebook.com/reel/1690909005776300/",
    },
  },
  {
    id: "dominadas",
    name: "Dominadas",
    group: "Espalda",
    place: "gym",
    equipment: ["barra_dominadas"],
    video: vDominadas,
    gif: gDominadas,
    videoCredit: "Video: FitnessScape · CC BY 3.0 (Wikimedia Commons)",
    muscles: "Dorsales, bíceps y core",
    steps: [
      "Agarra la barra un poco más abierta que los hombros, palmas hacia adelante.",
      "Cuelga con los brazos estirados y el abdomen apretado.",
      "Tira llevando el pecho hacia la barra hasta pasar la barbilla.",
      "Baja despacio hasta estirar los brazos. Si aún no te sale una, usa una banda elástica o baja despacio desde arriba.",
    ],
    commonError: "Impulsarte balanceando las piernas; al principio es mejor pocas repeticiones limpias o asistidas que muchas con impulso.",
  },
  {
    id: "superman",
    name: "Superman en el suelo",
    group: "Espalda",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "cZxtPxeR2H8",
      title: "Superman Exercise For The Back — (LOW BACK AND CORE EXERCISES)",
      credit: "Video de YouTube · Fit Father Project - Fitness For Busy Fathers — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Espalda baja, glúteos y hombros",
    steps: [
      "Boca abajo sobre un tapete, con los brazos estirados al frente y las piernas rectas.",
      "Levanta a la vez los brazos, el pecho y las piernas unos centímetros del suelo, mirando hacia abajo para no forzar el cuello.",
      "Aguanta arriba 2 segundos apretando la espalda baja y los glúteos.",
      "Baja despacio hasta casi tocar el suelo y repite.",
    ],
    commonError: "Levantar la cabeza mirando al frente; la mirada va al suelo para que el cuello siga la línea de la espalda.",
  },
  {
    id: "abdominales",
    name: "Abdominales (crunch)",
    group: "Abdomen",
    place: "ambos",
    equipment: ["ninguno"],
    // Video local con licencia libre (Mixkit 40152, Licencia Mixkit,
    // uso comercial): hombre y mujer haciendo crunch con los brazos
    // cruzados al pecho, en un parque. Se ve sin internet. (El GIF
    // sigue siendo el de Pexels 4259000: solo el hombre, sin pareja.)
    video: "/videos/abdominales.mp4",
    // GIF: Pexels 4259000 «Man Doing Sit Ups», Michelangelo Buonarroti — hombre haciendo abdominales en sala (1,9 s: se recortó para no mostrar a la pareja que le sujeta los pies).
    gif: gAbdominalesCasa,
    videoCredit: "Video: Mixkit · Licencia Mixkit (uso comercial)",
    muscles: "Recto abdominal (parte alta del abdomen)",
    steps: [
      "Boca arriba, rodillas flexionadas y pies apoyados en el suelo; manos cruzadas sobre el pecho o detrás de la cabeza sin jalarla.",
      "Despega la cabeza, los hombros y la parte alta de la espalda del suelo, como enrollándote.",
      "Exhala al subir y aprieta el abdomen arriba 1 segundo; la espalda baja se queda pegada al suelo.",
      "Baja despacio sin apoyar del todo los hombros y repite.",
    ],
    commonError: "Jalar el cuello con las manos o subir de golpe con impulso; el movimiento es corto y nace del abdomen.",
  },
  {
    id: "fondos-sillas",
    name: "Fondos entre sillas",
    group: "Brazos",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "Elfy6_uBJ4I",
      title: "Fondos entre sillas",
      credit: "Video de YouTube · A10 Entrenamiento Personal — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Tríceps, hombros y pecho",
    steps: [
      "Pon dos sillas firmes, una a cada lado de tu cuerpo. Apoya una mano en el asiento de cada silla, con los dedos hacia adelante y los brazos estirados.",
      "Estira las piernas al frente, con los pies apoyados en el suelo. El cuerpo queda colgando entre las dos sillas, sostenido solo por las manos y los pies.",
      "Baja el cuerpo doblando los codos hacia atrás, hasta que los brazos queden doblados a unos 90°.",
      "Empuja con las manos hasta estirar los brazos de nuevo, sintiendo el trabajo en la parte de atrás de los brazos, y repite sin apoyarte en ningún asiento.",
    ],
    commonError: "Dejar que los codos se abran hacia los lados o encoger los hombros hacia las orejas; los codos bajan hacia atrás, pegados al cuerpo, y los hombros van abajo y atrás.",
  },
  {
    id: "elevaciones-laterales",
    name: "Elevaciones laterales con mancuernas",
    group: "Hombros",
    place: "ambos",
    equipment: ["mancuernas"],
    // Video local con licencia libre (Jay Palav, CC BY 3.0, Wikimedia
    // Commons): hombre en un parque haciendo elevaciones laterales con
    // mancuernas, brazos en T a la altura de los hombros. Se ve sin
    // internet.
    video: "/videos/elevaciones-laterales.mp4",
    gif: gHombresElevacionesLaterales,
    videoCredit: "Video: Jay Palav · CC BY 3.0 (Wikimedia Commons)",
    muscles: "Deltoides medio (el ancho del hombro)",
    steps: [
      "De pie, una mancuerna ligera en cada mano a los lados del cuerpo, palmas mirando hacia adentro y codos apenas flexionados.",
      "Eleva ambos brazos hacia los lados, como si formaras una T, hasta que las manos queden a la altura de los hombros.",
      "Guía el movimiento con los codos, no con las manos: las manos no deben pasar por encima de los codos.",
      "Baja despacio hasta la posición inicial y repite; el torso se queda quieto, sin balanceo.",
    ],
    commonError: "Subir las manos por encima de los hombros o impulsarte con el tronco; con peso ligero y control trabaja el hombro, no el impulso.",
  },
  {
    id: "plancha-lateral",
    name: "Plancha lateral",
    group: "Abdomen",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "qPtIWsI0Fws",
      title: "Ejercicio de plancha lateral",
      credit: "Video de YouTube · Fisiovalle Fisioterapia y Osteopatía — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Oblicuos y core completo",
    steps: [
      "Acuéstate de lado y apóyate en el antebrazo, con el codo justo debajo del hombro y las piernas estiradas, un pie sobre el otro.",
      "Eleva la cadera hasta que el cuerpo forme una línea recta de la cabeza a los pies.",
      "Aprieta el abdomen y los costados y respira normal, sin dejar caer la cadera.",
      "Mantén la posición el tiempo indicado y cambia de lado. Si cuesta, apoya la rodilla de abajo en el suelo.",
    ],
    commonError: "Dejar caer la cadera o girar el torso hacia el suelo; la cadera va alta y el cuerpo mirando de frente, como una tabla de lado.",
  },
  {
    id: "sentadilla-bulgara",
    name: "Sentadilla búlgara",
    group: "Piernas",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "SkNsa3eBwLA",
      title: "How to do the BULGARIAN SPLIT SQUAT! | 2 Minute Tutorial",
      credit: "Video de YouTube · Max Euceda — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Cuádriceps, glúteos y equilibrio",
    steps: [
      "De pie, de espaldas a una silla o banco bajo, apoya el empeine de un pie sobre el asiento y da un paso adelante con la otra pierna.",
      "Con el cuerpo derecho, baja doblando la rodilla de adelante hasta que el muslo quede casi paralelo al suelo.",
      "La rodilla de adelante sigue la línea del pie, y el peso va en el talón y el centro del pie de adelante.",
      "Empuja con la pierna delantera para subir y repite; al terminar la serie, cambia de pierna.",
    ],
    commonError: "Apoyarte demasiado en la pierna de atrás o dejar que la rodilla delantera se meta hacia adentro; casi todo el trabajo lo hace la pierna delantera.",
  },
  {
    id: "peso-muerto-una-pierna",
    name: "Peso muerto a una pierna",
    group: "Piernas",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "cCQWctzY6m4",
      title: "Dumbbell Single Leg Deadlift | SFS Exercise Library",
      credit: "Video de YouTube · SET FOR SET — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Isquiotibiales, glúteos y equilibrio",
    steps: [
      "De pie sobre una pierna, con la rodilla apenas flexionada y el abdomen apretado; puedes apoyar una mano en una pared o silla al principio.",
      "Inclina el cuerpo hacia adelante desde la cadera, mientras la pierna libre se estira hacia atrás, como una balanza.",
      "Baja hasta sentir la tensión detrás del muslo de apoyo, con la espalda recta y la cadera nivelada.",
      "Vuelve a la posición inicial empujando la cadera hacia adelante y apretando el glúteo; repite y cambia de pierna.",
    ],
    commonError: "Girar la cadera hacia el lado de la pierna libre o redondear la espalda; la cadera se queda mirando al suelo y el movimiento sale de la cadera.",
  },
  // ---------------------------------------------------------------------
  // Disciplinas con su propia sección: Jump (mini trampolín), Pilates y
  // Spinning (ciclismo indoor). No entran en la biblioteca general ni en
  // las rutinas: cada una vive solo en su pestaña, con su equipo, su
  // técnica escrita, su video dentro de la app y su propósito.
  {
    id: "jump-rebote",
    name: "Rebote básico en mini trampolín",
    group: "Piernas",
    place: "ambos",
    equipment: ["trampolin"],
    video: null,
    youtube: {
      id: "wzJqhKvI17s",
      title: "How To: Health Bounce on your bellicon | bellicon Mini Trampolines",
      credit: "Video de YouTube · bellicon - english — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Piernas completas, core y sistema linfático",
    steps: [
      "Sube al centro del mini trampolín con los pies al ancho de las caderas y las rodillas apenas flexionadas.",
      "Empieza con rebotes pequeños: los pies casi no se despegan de la lona y el impulso sale de los tobillos y las pantorrillas.",
      "Mantén el torso erguido, el abdomen apretado y la mirada al frente; los brazos se mueven sueltos a los lados.",
      "Sube la altura del rebote poco a poco, sin saltar con las piernas rígidas: aterriza suave, con las rodillas flexionadas.",
    ],
    commonError: "Saltar alto desde el primer día o aterrizar con las rodillas estiradas; el rebote es bajo y elástico, y la lona absorbe el impacto.",
    discipline: "jump",
  },
  {
    id: "jump-jacks",
    name: "Jumping jacks en trampolín",
    group: "Piernas",
    place: "ambos",
    equipment: ["trampolin"],
    video: null,
    youtube: {
      id: "HPfiK7ZLfzY",
      title: "Jumping Jacks on a mini trampoline",
      credit: "Video de YouTube · onesixeight: fitness (Becky Bounce) — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Piernas, hombros y corazón (cardio)",
    steps: [
      "Empieza con el rebote básico unos segundos para entrar en ritmo, pies juntos al centro de la lona.",
      "Al rebotar, abre las piernas un poco más que el ancho de los hombros y sube los brazos por los lados hasta arriba.",
      "En el siguiente rebote cierra piernas y baja los brazos; mantén el ritmo constante, sin detenerte entre saltos.",
      "Aterriza siempre suave, con las rodillas flexionadas y el peso repartido en todo el pie.",
    ],
    commonError: "Abrir las piernas más que el diámetro del trampolín o perder el centro de la lona; los saltos son cortos y controlados.",
    discipline: "jump",
  },
  {
    id: "jump-sentadilla",
    name: "Sentadilla con rebote",
    group: "Piernas",
    place: "ambos",
    equipment: ["trampolin"],
    video: null,
    youtube: {
      id: "rn_YCrzFvak",
      title: "Trampoline Fitness Basics: Squat to Bounce Down",
      credit: "Video de YouTube · the ness — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    videoNote: "En el video de YouTube: baja al centro de la lona como en la sentadilla y sube con un rebote suave al final, aterrizando siempre en el centro, con las rodillas alineadas con los pies.",
    muscles: "Cuádriceps, glúteos y core",
    steps: [
      "Pies al ancho de los hombros al centro de la lona, que cede un poco bajo tu peso: busca el equilibrio antes de empezar.",
      "Baja como si te sentaras, con la cadera atrás y las rodillas siguiendo la línea de los pies.",
      "Sube empujando con todo el pie y termina con un rebote suave, sin despegarte de la lona.",
      "Mantén el abdomen apretado todo el movimiento: la lona inestable hace trabajar el equilibrio.",
    ],
    commonError: "Bajar con las rodillas hacia adentro por la inestabilidad de la lona; baja menos hasta dominar la posición.",
    discipline: "jump",
  },
  {
    id: "jump-sprint",
    name: "Sprint en el trampolín",
    group: "Piernas",
    place: "ambos",
    equipment: ["trampolin"],
    video: null,
    youtube: {
      id: "gFquiz3zZ54",
      start: 1410,
      title: "Rutina de Jumping Fitness en mini trampolín para principiantes",
      credit: "Video de YouTube · Ready Girl (Ivy) — abre en el bloque de último esfuerzo (23:30), corriendo en el sitio sobre la lona. Se ve desde YouTube, no está descargado.",
    },
    videoCredit: "",
    videoNote: "En el video de YouTube: corre en el sitio sobre la lona alternando las piernas rápido, subiendo las rodillas y bombeando los brazos, siempre en el centro del trampolín.",
    muscles: "Piernas, glúteos y corazón (cardio intenso)",
    steps: [
      "Calienta 1 minuto con el rebote básico antes de empezar el sprint.",
      "Corre en el sitio sobre la lona: alterna las piernas rápido, apoyando la parte delantera del pie.",
      "Sube las rodillas a media altura y mueve los brazos como al correr; el torso va apenas inclinado al frente.",
      "Haz intervalos: 20–30 segundos de sprint y 30 segundos de rebote suave para recuperar.",
    ],
    commonError: "Apoyar el talón con fuerza o correr hacia el borde; el sprint se hace al centro de la lona, con pasos cortos y rápidos.",
    discipline: "jump",
  },
  {
    id: "pilates-cien",
    name: "El cien (The Hundred)",
    group: "Abdomen",
    place: "ambos",
    equipment: ["ninguno"],
    video: vPilatesCien,
    gif: gPilatesCien,
    videoCredit: "Video: Shim Euddeum (Minus Life) · CC BY 3.0 (Wikimedia Commons)",
    muscles: "Abdomen profundo, respiración y circulación",
    steps: [
      "Boca arriba, sube las piernas con las rodillas dobladas a 90°, como una mesa, o estiradas en diagonal si ya tienes fuerza.",
      "Levanta la cabeza y los hombros del suelo mirando hacia tu ombligo, con los brazos estirados a los lados, flotando junto a las caderas.",
      "Bombea los brazos arriba y abajo con movimientos cortos: inhala en 5 bombeos y exhala en 5 bombeos.",
      "Repite el ciclo hasta llegar a 100 bombeos, con el abdomen apretado y la espalda baja pegada al suelo.",
    ],
    commonError: "Que la espalda baja se despegue del suelo o aguantar la respiración; si la espalda se arquea, dobla más las rodillas.",
    discipline: "pilates",
  },
  {
    id: "pilates-rollup",
    name: "Roll up (rodar hacia arriba)",
    group: "Abdomen",
    place: "ambos",
    equipment: ["ninguno"],
    video: vPilatesRollup,
    gif: gPilatesRollup,
    videoCredit: "Video: Shim Euddeum (Minus Life) · CC BY 3.0 (Wikimedia Commons)",
    muscles: "Abdomen completo y movilidad de la columna",
    steps: [
      "Boca arriba, piernas estiradas y juntas, brazos extendidos por encima de la cabeza apoyados en el suelo.",
      "Toma aire y sube los brazos hacia el techo. Suelta el aire y levanta la cabeza, los hombros y la espalda poco a poco, parte por parte.",
      "Sigue enrollándote hacia adelante hasta llegar con las manos hacia los pies, con la espalda redondeada como una C.",
      "Vuelve bajando igual de despacio, poco a poco, hasta apoyar toda la espalda en el suelo.",
    ],
    commonError: "Subir de un tirón con impulso o con las piernas despegándose; el movimiento es lento y nace del abdomen.",
    discipline: "pilates",
  },
  {
    id: "pilates-crisscross",
    name: "Criss cross (oblicuos)",
    group: "Abdomen",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "QqQp78fjRcA",
      title: "Criss Cross: ejercicios de Pilates",
      credit: "Video de YouTube · Bienestar Pilates — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    videoNote: "En el video de YouTube: con las manos detrás de la cabeza, gira el cuerpo llevando el codo hacia la rodilla contraria mientras estiras la otra pierna, alternando los lados como si pedalearas.",
    muscles: "Oblicuos y recto abdominal",
    steps: [
      "Boca arriba, manos detrás de la cabeza sin jalarla, y piernas con las rodillas dobladas a 90°, como una mesa.",
      "Levanta la cabeza y los hombros y gira el cuerpo llevando un codo hacia la rodilla contraria, estirando la otra pierna en diagonal.",
      "Cambia de lado con control, como pedaleando en el aire, exhalando en cada giro.",
      "El codo no busca la rodilla: es el cuerpo el que gira, con el abdomen apretado y la espalda baja en el suelo.",
    ],
    commonError: "Mover solo los codos de lado a lado sin girar el torso; la rotación sale de la cintura.",
    discipline: "pilates",
  },
  {
    id: "pilates-plancha",
    name: "Plancha de Pilates",
    group: "Abdomen",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "pSHjTRCQxIw",
      title: "How To: Plank",
      credit: "Video de YouTube · ScottHermanFitness — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    videoNote: "El video muestra la plancha clásica: en Pilates se mantiene igual, respirando abriendo el pecho hacia los lados al tomar aire y estirando el cuerpo en dos direcciones.",
    muscles: "Core completo, hombros y glúteos",
    steps: [
      "Apoya los antebrazos (o las manos) bajo los hombros y estira las piernas, con el cuerpo en una línea recta.",
      "Imagina que estiras el cuerpo en dos direcciones: la cabeza hacia adelante y los talones hacia atrás.",
      "Respira abriendo el pecho hacia los lados, sin dejar caer la cadera ni subirla.",
      "Mantén 20–45 segundos según tu nivel y baja con control; la respiración es parte del ejercicio.",
    ],
    commonError: "Aguantar la respiración o hundir la cadera; en Pilates la respiración marca el ritmo y sostiene la posición.",
    discipline: "pilates",
  },
  {
    id: "spinning-sentado",
    name: "Pedaleo base sentado",
    group: "Piernas",
    place: "ambos",
    equipment: ["bici_estatica"],
    video: null,
    youtube: {
      id: "wJ6ckk219ZA",
      title: "NFPA Indoor Cycling Instructor Certification (Seated Flat)",
      credit: "Video de YouTube · NFPA Fitness — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Cuádriceps, glúteos y corazón (cardio)",
    steps: [
      "Ajusta el asiento a la altura de tu cadera: al pedalear, la rodilla debe quedar apenas doblada cuando el pedal está abajo.",
      "Pedalea sentado con el cuerpo inclinado unos 45°, la espalda derecha y los hombros sueltos. El peso va en el asiento, no en las manos.",
      "Mantén un ritmo parejo de 80 a 100 vueltas por minuto, con resistencia media: debes poder respirar con esfuerzo.",
      "El pedaleo es redondo: empuja hacia abajo y jala hacia arriba, sin rebotar en el asiento.",
    ],
    commonError: "Ir rebotando en el asiento (resistencia demasiado baja) o apoyar todo el peso en el manillar con los hombros encogidos.",
    discipline: "spinning",
  },
  {
    id: "spinning-depie",
    name: "Escalada de pie",
    group: "Piernas",
    place: "ambos",
    equipment: ["bici_estatica"],
    // Video local con licencia libre (Mixkit 50987, Licencia Mixkit,
    // uso comercial): hombre de pie sobre los pedales, pedaleando,
    // fondo blanco, en blanco y negro. Se ve sin internet.
    video: "/videos/spinning-depie.mp4",
    videoCredit: "Video: Mixkit · Licencia Mixkit (uso comercial)",
    muscles: "Cuádriceps, glúteos, pantorrillas y core",
    steps: [
      "Sube la resistencia hasta sentir que pedaleas en una subida: de pie y con poca resistencia, el pedaleo se descontrola.",
      "Levántate del asiento con la cadera apenas por encima y detrás de él, el cuerpo inclinado y las manos suaves en el manillar.",
      "Pedalea con el peso en las piernas: la bicicleta se balancea apenas de lado a lado con cada pedaleada.",
      "Mantén el ritmo en 60 a 80 vueltas por minuto y vuelve a sentarte para descansar entre bloques.",
    ],
    commonError: "Apoyar el peso en los brazos o pedalear de pie con la resistencia baja; sin carga suficiente las rodillas sufren y el cuerpo rebota.",
    discipline: "spinning",
  },
  {
    id: "spinning-sprint",
    name: "Sprint sentado",
    group: "Piernas",
    place: "ambos",
    equipment: ["bici_estatica"],
    // Video local con licencia libre (Mixkit 50984, Licencia Mixkit,
    // uso comercial): hombre pedaleando vigoroso sentado en bici
    // estática, fondo blanco, en blanco y negro. Se ve sin internet.
    video: "/videos/spinning-sprint.mp4",
    videoCredit: "Video: Mixkit · Licencia Mixkit (uso comercial)",
    muscles: "Piernas completas y corazón (cardio intenso)",
    steps: [
      "Calienta al menos 5 minutos con el pedaleo base antes del primer sprint.",
      "Baja la resistencia a media-baja y pedalea lo más rápido que puedas sin rebotar en el asiento (tope: unas 120 vueltas por minuto).",
      "Mantén el sprint 20–30 segundos con el torso quieto y las manos firmes pero sin apretar el manillar.",
      "Recupera 1–2 minutos pedaleando suave y repite; termina con 5 minutos de pedaleo ligero.",
    ],
    commonError: "Rebotar en el asiento al acelerar: la resistencia es muy baja o pedaleas demasiado rápido para tu control.",
    discipline: "spinning",
  },
  {
    id: "spinning-recuperacion",
    name: "Recuperación activa",
    group: "Piernas",
    place: "ambos",
    equipment: ["bici_estatica"],
    // Video local con licencia libre (Mixkit 50976, Licencia Mixkit,
    // uso comercial): hombre sentado pedaleando tranquilo y erguido,
    // cuerpo completo, fondo blanco, en blanco y negro. Se ve sin
    // internet.
    video: "/videos/spinning-recuperacion.mp4",
    videoCredit: "Video: Mixkit · Licencia Mixkit (uso comercial)",
    muscles: "Piernas (descarga) y vuelta a la calma",
    steps: [
      "Al terminar los bloques fuertes, baja la resistencia al mínimo sin dejar de pedalear.",
      "Pedalea suave, a 70 a 80 vueltas por minuto, soltando los hombros y respirando profundo.",
      "Mantén 3–5 minutos hasta que la respiración vuelva casi a la normalidad.",
      "Termina estirando los muslos por delante y por detrás, y las pantorrillas, fuera de la bicicleta.",
    ],
    commonError: "Parar las piernas de golpe al terminar el esfuerzo; seguir pedaleando suave evita mareos y ayuda a las piernas a relajarse.",
    discipline: "spinning",
  },
  {
    id: "jump-rodillas",
    name: "Rebote con rodillas arriba",
    group: "Piernas",
    place: "ambos",
    equipment: ["trampolin"],
    video: null,
    youtube: {
      id: "0GLkpjcIy_Y",
      title: "A.G.O. ELEVACION DE RODILLAS EN TRAMPOLIN",
      credit: "Video de YouTube · A.G.O. Entrenamiento Personalizado — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    videoNote: "En el video de YouTube: en cada rebote sube una rodilla hacia el pecho, alternando las piernas, con el cuerpo firme y aterrizando siempre en el centro de la lona.",
    muscles: "Piernas, abdomen y corazón (cardio)",
    steps: [
      "Calienta 1 minuto con el rebote básico.",
      "En cada rebote, sube una rodilla hacia el pecho mientras la otra pierna se queda en la lona; alterna sin detener el ritmo.",
      "Usa el abdomen para subir la rodilla, no solo la pierna: el torso se queda erguido.",
      "Empieza con rodillas a media altura y sube la intensidad solo si aterrizas suave y al centro.",
    ],
    commonError: "Inclinar el torso hacia adelante para «alcanzar» la rodilla; la rodilla sube al pecho, el pecho no baja a la rodilla.",
    discipline: "jump",
  },
  {
    id: "jump-tijeras",
    name: "Tijeras en el trampolín",
    group: "Piernas",
    place: "ambos",
    equipment: ["trampolin"],
    video: null,
    youtube: {
      id: "Jivz6fTsS5Q",
      start: 229,
      title: "Trampolín para principiantes: 5 ejercicios básicos de Power Jump",
      credit: "Video de YouTube · Power Jump en casa — abre en las tijeras (3:49). Se ve desde YouTube, no está descargado.",
    },
    videoCredit: "",
    videoNote: "En el video de YouTube: en cada rebote alterna una pierna adelante y la otra atrás, como una zancada en el aire, cambiando las piernas en cada salto y aterrizando en el centro de la lona.",
    muscles: "Piernas, glúteos y coordinación",
    steps: [
      "Empieza con el rebote básico al centro de la lona.",
      "En un rebote, lleva una pierna adelante y la otra atrás (posición de tijera), sin girar la cadera.",
      "En el siguiente rebote cambia las piernas en el aire; los brazos se mueven al contrario de las piernas, como al correr.",
      "Mantén los saltos bajos y el torso erguido; el cambio es rápido pero controlado.",
    ],
    commonError: "Girar la cadera al cambiar de pierna o saltar demasiado alto; las tijeras son cortas, al centro y con la cadera siempre de frente.",
    discipline: "jump",
  },
  {
    id: "pilates-puente",
    name: "Puente de Pilates",
    group: "Glúteos",
    place: "ambos",
    equipment: ["ninguno"],
    video: vPuenteGluteo,
    gif: gPuenteGluteo,
    videoCredit: "Video: Shim Euddeum (Minus Life) · CC BY 3.0 (Wikimedia Commons)",
    videoNote: "El video muestra el puente de glúteo: en Pilates se hace igual, pero subiendo y bajando poco a poco, parte por parte, despegando la espalda del suelo como si quitaras una calcomanía.",
    muscles: "Glúteos, abdomen profundo y movilidad de la columna",
    steps: [
      "Boca arriba, rodillas flexionadas, pies apoyados y brazos a los lados.",
      "Suelta el aire y levanta la cadera y la espalda del suelo poco a poco, parte por parte, hasta formar una línea de las rodillas a los hombros.",
      "Toma aire arriba, con los glúteos apretados y el pecho bajo.",
      "Suelta el aire y baja igual de despacio, apoyando la espalda poco a poco hasta la cadera.",
    ],
    commonError: "Subir y bajar en bloque, como una tabla: en Pilates el movimiento se hace poco a poco, parte por parte, al subir y al bajar.",
    discipline: "pilates",
  },
  {
    id: "pilates-plancha-lateral",
    name: "Plancha lateral de Pilates",
    group: "Abdomen",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "iNbH7_edNI8",
      title: "Tutorial del ejercicio de plancha lateral",
      credit: "Video de YouTube · Runna — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    videoNote: "En Pilates la plancha lateral se mantiene con el brazo libre estirado hacia el techo y respirando abriendo el pecho hacia los lados, sin dejar caer la cadera.",
    muscles: "Oblicuos, abdomen profundo y hombros",
    steps: [
      "De lado, apoya el antebrazo con el codo bajo el hombro y estira las piernas, un pie sobre el otro.",
      "Eleva la cadera hasta formar una línea recta y alarga el brazo libre hacia el techo.",
      "Respira abriendo el pecho hacia el lado de arriba, sin dejar caer la cadera.",
      "Mantén 15–30 segundos por lado según tu nivel y cambia con control.",
    ],
    commonError: "Girar el torso hacia el suelo o dejar caer la cadera; el cuerpo se queda como una tabla de lado, mirando de frente.",
    discipline: "pilates",
  },
  {
    id: "spinning-intervalos",
    name: "Intervalos de escalada",
    group: "Piernas",
    place: "ambos",
    equipment: ["bici_estatica"],
    video: null,
    youtube: {
      id: "v35xtQRAnnY",
      title: "Seated Climb/Standing Climb",
      credit: "Video de YouTube · Robert Roa — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    videoNote: "Los intervalos alternan 1 minuto de escalada de pie con carga y 1 minuto de pedaleo sentado suave, repitiendo el ciclo durante todo el bloque.",
    muscles: "Piernas completas, glúteos y corazón (cardio por intervalos)",
    steps: [
      "Calienta 5 minutos con el pedaleo base sentado.",
      "Sube la resistencia y pedalea de pie 1 minuto, con la cadera sobre el asiento y el peso en las piernas.",
      "Baja la resistencia y recupera 1 minuto sentado, pedaleando suave sin detenerte.",
      "Repite el bloque 4–6 veces y termina con la recuperación activa.",
    ],
    commonError: "Recuperar deteniendo las piernas o sin bajar la resistencia; la recuperación también se pedalea, suave y con poca carga.",
    discipline: "spinning",
  },
  {
    id: "spinning-cadencia",
    name: "Cadencia progresiva",
    group: "Piernas",
    place: "ambos",
    equipment: ["bici_estatica"],
    // Video local con licencia libre (Mixkit 50978, Licencia Mixkit,
    // uso comercial): hombre sentado pedaleando con ritmo constante,
    // fondo blanco, en blanco y negro. Se ve sin internet. (El video
    // intercala primeros planos de la cara; el pedaleo se ve claro
    // al inicio.)
    video: "/videos/spinning-cadencia.mp4",
    videoCredit: "Video: Mixkit · Licencia Mixkit (uso comercial)",
    muscles: "Piernas y corazón (resistencia)",
    steps: [
      "Empieza sentado a 80 vueltas por minuto, con resistencia media, durante 2 minutos.",
      "Cada 2 minutos pedalea unas 5 vueltas más por minuto, sin tocar la resistencia ni rebotar en el asiento.",
      "Llega hasta 105 o 110 vueltas por minuto, o hasta donde puedas mantener el cuerpo quieto.",
      "Baja la cadencia poco a poco en orden inverso y termina con la recuperación activa.",
    ],
    commonError: "Rebotar en el asiento al subir el ritmo: es la señal de bajar un escalón y recuperar el control.",
    discipline: "spinning",
  },

  // Nuevos 2026-12-06: ejercicios de Nike Training Club, Freeletics,
  // FitOn, Adidas Training y JEFIT que faltaban en el catálogo.
  // Lote A — tren superior (pecho, espalda, hombros, brazos)
  {
    id: "press-banca-barra",
    name: "Press de banca con barra",
    group: "Pecho",
    place: "gym",
    equipment: ["barra", "banco"],
    video: "/videos/press-banca-barra.mp4",
    // GIF recortado de ese mismo video local (Mixkit Free License):
    // el descenso de la barra al pecho.
    gif: gPressBancaBarra,
    videoCredit: "Video: Mixkit — «Man doing bench press at the gym» (Mixkit Free License)",
    muscles: "Pecho, hombros y tríceps",
    steps: [
      "Acuéstate en el banco con los ojos bajo la barra, los pies firmes en el suelo y la espalda en su forma natural.",
      "Agarra la barra un poco más ancha que los hombros, sácala del soporte y déjala quieta sobre el pecho con los brazos estirados.",
      "Baja la barra despacio hasta rozar la parte media del pecho, con los codos a unos 45 grados del cuerpo.",
      "Empuja la barra hacia arriba hasta estirar los brazos, sin rebotar en el pecho ni levantar la cadera del banco.",
    ],
    commonError: "Rebotar la barra en el pecho o abrir mucho los codos; baja despacio y mantén los codos a unos 45 grados.",
  },
  {
    id: "press-banca-inclinado-barra",
    name: "Press de banca inclinado con barra",
    group: "Pecho",
    place: "gym",
    equipment: ["barra", "banco"],
    video: null,
    youtube: {
      id: "SrqOu55lrYU",
      title: "How To: Incline Barbell Bench Press | 3 GOLDEN RULES! (MADE BETTER!)",
      credit: "Video de YouTube · ScottHermanFitness — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Pecho superior, hombros y tríceps",
    steps: [
      "Pon el banco inclinado a unos 30-45 grados y acuéstate con los pies firmes en el suelo.",
      "Agarra la barra un poco más ancha que los hombros y sácala del soporte con los brazos estirados.",
      "Baja la barra despacio hasta la parte alta del pecho, con los codos a unos 45 grados del cuerpo.",
      "Empuja hacia arriba hasta estirar los brazos, sin rebotar ni doblar de más la espalda baja.",
    ],
    commonError: "Inclinar demasiado el banco (se vuelve press de hombros) o rebotar la barra en el pecho.",
  },
  {
    id: "aperturas-inclinadas-mancuernas",
    name: "Aperturas inclinadas con mancuernas",
    group: "Pecho",
    place: "gym",
    equipment: ["mancuernas", "banco"],
    video: null,
    youtube: {
      id: "U6brZJ0NCIo",
      title: "Dumbbell Incline Chest Fly",
      credit: "Video de YouTube · Women's Strength Nation by Holly Perkins — una mujer hace aperturas inclinadas con mancuernas. Se ve desde YouTube, no está descargado.",
    },
    videoCredit: "",
    muscles: "Pecho superior y hombros",
    steps: [
      "Pon el banco inclinado a unos 30 grados y acuéstate con una mancuerna en cada mano sobre el pecho, palmas enfrentadas.",
      "Con los codos un poco doblados y fijos, abre los brazos en un arco amplio hacia los lados.",
      "Baja hasta sentir un estiramiento suave en el pecho, sin que los brazos bajen más que los hombros.",
      "Cierra el arco juntando las mancuernas sobre el pecho, apretando el pecho arriba.",
    ],
    commonError: "Doblar y estirar los codos como si fuera un press; el codo se queda fijo y el movimiento es un arco abierto.",
  },
  {
    id: "aperturas-maquina-pec-deck",
    name: "Aperturas en máquina (pec deck)",
    group: "Pecho",
    place: "gym",
    equipment: ["maquina"],
    video: null,
    youtube: {
      id: "3jYo5cMU3d4",
      title: "The Chest PEC DEC FLY | Exercise Form Guide",
      credit: "Video de YouTube · Max Euceda — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Pecho y hombros",
    steps: [
      "Ajusta el asiento para que las manijas o almohadillas queden a la altura del pecho y siéntate con la espalda pegada al respaldo.",
      "Agarra las manijas con los codos doblados a unos 90 grados y los pies firmes en el suelo.",
      "Junta las manijas frente al pecho en un arco suave, apretando el pecho al final.",
      "Vuelve despacio hasta sentir el estiramiento, sin dejar que el peso caiga de golpe.",
    ],
    commonError: "Echar los hombros hacia adelante o usar el impulso del cuerpo; el pecho es el que mueve las manijas.",
  },
  {
    id: "flexiones-declinadas",
    name: "Flexiones declinadas",
    group: "Pecho",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "OjPfLfLsw3c",
      title: "How to Do：DECLINE PUSH-UPS",
      credit: "Video de YouTube · Leap Fitness — una mujer hace flexiones declinadas. Se ve desde YouTube, no está descargado. PENDIENTE: el video es en estudio, no en casa.",
    },
    videoCredit: "",
    muscles: "Pecho superior, hombros y tríceps",
    steps: [
      "Apoya las manos en el suelo al ancho de los hombros y sube los pies a un banco, silla o escalón firme.",
      "Estira las piernas y deja el cuerpo en línea recta de la cabeza a los talones, con el abdomen apretado.",
      "Baja el pecho hacia el suelo en unos 2 segundos, con los codos a unos 45 grados del cuerpo.",
      "Empuja el suelo hasta estirar los brazos, sin dejar caer la cadera ni subirla de más.",
    ],
    commonError: "Dejar caer la cadera o subir el trasero: el cuerpo debe bajar y subir como una sola tabla inclinada.",
  },
  {
    id: "flexiones-pica",
    name: "Flexiones en pica",
    group: "Hombros",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "Lm6YMuZCR7s",
      title: "Flexiones en pica //Entrenando hombro en casa",
      credit: "Video de YouTube · Francisco Cuevas Nutriologo — un hombre hace flexiones en pica en casa. Se ve desde YouTube, no está descargado.",
    },
    videoCredit: "",
    muscles: "Hombros, tríceps y pecho superior",
    steps: [
      "Desde una plancha alta, camina las manos hacia los pies y sube la cadera hasta formar una V invertida con el cuerpo.",
      "Manos al ancho de los hombros, dedos bien abiertos y cabeza entre los brazos, mirando hacia los pies.",
      "Dobla los codos y baja la cabeza hacia el suelo, entre las manos, sin mover la cadera.",
      "Empuja el suelo hasta estirar los brazos y vuelve a la V invertida.",
    ],
    commonError: "Bajar la cadera y convertirlo en una flexión normal; la cadera se queda alta todo el tiempo.",
  },
  {
    id: "dominada-supina-chin-up",
    name: "Dominada supina (chin-up)",
    group: "Espalda",
    place: "gym",
    equipment: ["barra_dominadas"],
    video: null,
    youtube: {
      id: "BXr8q7OmkfY",
      title: "Chin ups",
      credit: "Video de YouTube · Fitness Consciente — un hombre hace dominadas supinas con las palmas hacia él. Se ve desde YouTube, no está descargado.",
    },
    videoCredit: "",
    muscles: "Espalda, bíceps y antebrazos",
    steps: [
      "Cuelga de la barra con las palmas mirando hacia ti, manos al ancho de los hombros y brazos estirados.",
      "Aprieta el abdomen y junta los omóplatos antes de empezar a subir.",
      "Tira con los codos hacia abajo hasta que la barbilla pase la barra, sin balancear el cuerpo.",
      "Baja despacio hasta estirar los brazos por completo y repite.",
    ],
    commonError: "Balancearse para subir con impulso; si no llegas, baja despacio desde arriba en vez de dar saltos con el cuerpo.",
  },
  {
    id: "jalon-pecho-polea",
    name: "Jalón al pecho en polea",
    group: "Espalda",
    place: "gym",
    equipment: ["cable"],
    video: "/videos/jalon-pecho-polea.mp4",
    videoCredit: "Video: Mixkit — «Woman using a gym machine for strength training» (Mixkit Free License)",
    muscles: "Espalda (dorsales), bíceps y hombros",
    steps: [
      "Siéntate en la máquina con las rodillas bajo el soporte, agarra la barra más ancha que los hombros, palmas hacia adelante.",
      "Pecho arriba, hombros abajo y abdomen apretado antes de tirar.",
      "Tira de la barra hacia la parte alta del pecho, llevando los codos hacia abajo y hacia atrás.",
      "Sube la barra despacio hasta estirar los brazos, sin levantarte del asiento.",
    ],
    commonError: "Echarse hacia atrás con el tronco para bajar la barra; el tronco se queda quieto y tiran los codos.",
  },
  {
    id: "remo-sentado-polea",
    name: "Remo sentado en polea",
    group: "Espalda",
    place: "gym",
    equipment: ["cable"],
    // Video local de YMove (ymove.app, uso comercial con crédito), verificado
    // fotograma a fotograma contra la técnica: sentado, pies en el apoyo,
    // mango con las dos manos, tiro al abdomen con codos pegados.
    video: "/videos/remo-sentado-polea.mp4",
    videoCredit: "Exercise video by Your Move — ymove.app",
    muscles: "Espalda media, dorsales y bíceps",
    steps: [
      "Siéntate frente a la polea baja con las rodillas un poco dobladas, los pies en el apoyo y la espalda recta.",
      "Agarra el mango con las dos manos y siéntate derecho, con el pecho abierto.",
      "Tira del mango hacia el abdomen, llevando los codos pegados al cuerpo y juntando las escápulas.",
      "Vuelve despacio hasta estirar los brazos, sin encorvar la espalda ni mover el cuerpo de un lado a otro.",
    ],
    commonError: "Remar con la espalda baja y mover el cuerpo; el cuerpo se queda quieto y solo se mueven los brazos y los omóplatos.",
  },
  {
    id: "remo-renegado-mancuernas",
    name: "Remo renegado con mancuernas",
    group: "Espalda",
    place: "ambos",
    equipment: ["mancuernas"],
    video: null,
    youtube: {
      id: "MplXTktgGDE",
      title: "Remo renegado ejercicio para espalda",
      credit: "Video de YouTube · Ejercicios en Casa — un hombre hace remo renegado con mancuernas en casa. Se ve desde YouTube, no está descargado.",
    },
    videoCredit: "",
    muscles: "Espalda, abdomen (core) y brazos",
    steps: [
      "En plancha alta, apoya las manos en dos mancuernas en el suelo, pies separados para tener equilibrio y cuerpo en línea recta.",
      "Aprieta el abdomen y los glúteos para que la cadera no se mueva.",
      "Rema con un brazo llevando la mancuerna hacia la cadera, con el codo pegado al cuerpo.",
      "Baja la mancuerna despacio, cambia de brazo y repite sin girar la cadera.",
    ],
    commonError: "Girar la cadera al remar; si la cadera se mueve mucho, separa más los pies o usa menos peso.",
  },
  {
    id: "press-hombros-barra",
    name: "Press de hombros con barra",
    group: "Hombros",
    place: "gym",
    equipment: ["barra"],
    video: null,
    youtube: {
      id: "KP1sYz2VICk",
      title: "How to do the BARBELL OVERHEAD 'MILITARY' PRESS! | 2 Minute Tutorial",
      credit: "Video de YouTube · Max Euceda — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Hombros, tríceps y abdomen",
    steps: [
      "Párate con los pies al ancho de los hombros y la barra apoyada en la parte alta del pecho, manos un poco más anchas que los hombros.",
      "Aprieta el abdomen y los glúteos para no arquear la espalda baja.",
      "Empuja la barra hacia arriba en línea recta, echando un poco la cabeza hacia atrás para que pase.",
      "Con los brazos estirados, vuelve la cabeza al centro y baja la barra despacio hasta el pecho.",
    ],
    commonError: "Arquear la espalda baja para ayudarse; aprieta abdomen y glúteos y no uses peso que te obligue a echarte atrás.",
  },
  {
    id: "press-arnold-mancuernas",
    name: "Press Arnold con mancuernas",
    group: "Hombros",
    place: "ambos",
    equipment: ["mancuernas"],
    video: null,
    youtube: {
      id: "JdMgGoAPKjg",
      title: "Como Hacer Press Arnold Con Mancuerna (Tutorial Paso a Paso)",
      credit: "Video de YouTube · Your House Fitness — una mujer hace press Arnold con mancuernas en casa. Se ve desde YouTube, no está descargado.",
    },
    videoCredit: "",
    muscles: "Hombros (las tres partes), tríceps y pecho superior",
    steps: [
      "Siéntate o párate derecho con una mancuerna en cada mano frente al pecho, palmas mirando hacia ti y codos pegados al cuerpo.",
      "Empieza a empujar hacia arriba girando las manos, para que las palmas terminen mirando hacia adelante arriba.",
      "Estira los brazos por completo sin encoger los hombros hacia las orejas.",
      "Baja despacio deshaciendo el giro hasta volver a las palmas hacia ti.",
    ],
    commonError: "Hacerlo como un press normal sin girar; el giro es lo que hace al Arnold: palmas hacia ti abajo, hacia adelante arriba.",
  },
  {
    id: "elevaciones-laterales-polea",
    name: "Elevaciones laterales en polea",
    group: "Hombros",
    place: "gym",
    equipment: ["cable"],
    video: null,
    youtube: {
      id: "qitQHqNZbeM",
      title: "How to PROPERLY Cable Lateral Raise (TRY THIS!)",
      credit: "Video de YouTube · Colossus Fitness — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Hombros (deltoides lateral) y trapecios",
    steps: [
      "Párate de lado a una polea baja, agarra el mango con la mano de afuera y deja el brazo cruzado frente al cuerpo.",
      "Con el codo un poco doblado y fijo, sube el brazo hacia el lado hasta la altura del hombro.",
      "No subas más arriba del hombro ni encojas el cuello hacia la oreja.",
      "Baja despacio hasta cruzar el brazo frente al cuerpo y repite; luego cambia de lado.",
    ],
    commonError: "Subir con impulso o encoger el hombro; sube despacio y piensa en llevar el codo, no la mano.",
  },
  {
    id: "curl-biceps-barra",
    name: "Curl de bíceps con barra",
    group: "Brazos",
    place: "gym",
    equipment: ["barra"],
    video: null,
    youtube: {
      id: "QZEqB6wUPxQ",
      title: "How To: Barbell Bicep Curl | 3 GOLDEN RULES",
      credit: "Video de YouTube · ScottHermanFitness — un hombre hace curl de bíceps con barra recta. Se ve desde YouTube, no está descargado.",
    },
    videoCredit: "",
    muscles: "Bíceps y antebrazos",
    steps: [
      "Párate derecho con la barra agarrada al ancho de los hombros, palmas hacia adelante y codos pegados al cuerpo.",
      "Aprieta el abdomen y no muevas los codos de su lugar.",
      "Sube la barra doblando los codos hasta acercarla al pecho, sin balancear el cuerpo.",
      "Baja despacio hasta estirar los brazos por completo.",
    ],
    commonError: "Balancear la espalda para subir la barra; si tienes que echarte atrás, baja el peso.",
  },
  {
    id: "curl-martillo-mancuernas",
    name: "Curl martillo con mancuernas",
    group: "Brazos",
    place: "ambos",
    equipment: ["mancuernas"],
    // Video local de YMove (ymove.app, uso comercial con crédito), verificado
    // fotograma a fotograma contra la técnica: agarre neutro, palmas adentro.
    video: "/videos/curl-martillo-mancuernas.mp4",
    // GIF hecho de video con licencia libre (Pexels 5319094) del ejercicio
    // exacto: curl alternado con agarre neutro, palma hacia el cuerpo.
    gif: gCurlMartilloMancuernas,
    videoCredit: "Exercise video by Your Move — ymove.app",
    muscles: "Bíceps, braquial y antebrazos",
    steps: [
      "Párate derecho con una mancuerna en cada mano a los lados, palmas mirando hacia el cuerpo (agarre neutro).",
      "Codos pegados al cuerpo y muñecas firmes, sin doblarlas.",
      "Sube las mancuernas doblando los codos, con las palmas siempre mirando hacia adentro, hasta cerca de los hombros.",
      "Baja despacio hasta estirar los brazos por completo.",
    ],
    commonError: "Girar las palmas hacia arriba al subir (eso ya es curl normal); en martillo la palma mira al cuerpo todo el tiempo.",
  },
  {
    id: "extension-triceps-mancuerna",
    name: "Extensión de tríceps con mancuerna",
    group: "Brazos",
    place: "ambos",
    equipment: ["mancuernas"],
    video: null,
    youtube: {
      id: "iXY0jm665GQ",
      title: "Cómo Hacer Extensión de Tríceps con Mancuernas (Tutorial Paso a Paso)",
      credit: "Video de YouTube · Your House Fitness — una mujer hace extensión de tríceps con mancuerna por encima de la cabeza en casa. Se ve desde YouTube, no está descargado.",
    },
    // GIF hecho de video con licencia libre (Pexels 6286166) del ejercicio
    // exacto: mancuerna con las dos manos por encima de la cabeza.
    gif: gExtensionTricepsMancuerna,
    // Guía de la cabeza larga: la imagen muestra el press francés
    // (extensión por encima de la cabeza, en la imagen con barra y aquí
    // con mancuerna: es el mismo movimiento) junto al rompecráneos.
    guideImage: "/triceps/03-cabeza-larga.jpg",
    guideCaption:
      "Guía: este ejercicio trabaja la cabeza larga del tríceps (en la imagen dice “Long Head”), la parte de atrás del brazo. Ahí ves los 3 ejercicios que más la trabajan.",
    videoCredit: "",
    muscles: "Tríceps y hombros",
    steps: [
      "Párate o siéntate derecho y agarra una mancuerna con las dos manos por encima de la cabeza, brazos estirados.",
      "Codos apuntando hacia adelante, pegados a la cabeza, sin abrirlos hacia los lados.",
      "Baja la mancuerna detrás de la cabeza doblando solo los codos, sin mover los brazos de arriba.",
      "Estira los brazos hacia arriba apretando los tríceps, sin arquear la espalda baja.",
    ],
    commonError: "Abrir los codos hacia los lados o arquear la espalda; los codos se quedan junto a la cabeza y el abdomen apretado.",
  },
  {
    id: "jalon-triceps-polea-cuerda",
    name: "Jalón de tríceps con cuerda en polea",
    group: "Brazos",
    place: "gym",
    equipment: ["cable"],
    // Video local de YMove (ymove.app, uso comercial con crédito), verificado
    // fotograma a fotograma contra la técnica: cuerda con las dos manos,
    // codos pegados, extensión y separación de las puntas al final.
    video: "/videos/jalon-triceps-polea-cuerda.mp4",
    // GIF hecho de video con licencia libre (Pexels 11300036) del ejercicio
    // exacto: brazo y codo con la cuerda en polea alta (primeros planos).
    gif: gJalonTricepsPoleaCuerda,
    // Guía de la cabeza lateral: la imagen muestra el jalón con cuerda
    // (este ejercicio) junto al jalón con barra y las lagartijas diamante.
    guideImage: "/triceps/04-cabeza-lateral.jpg",
    guideCaption:
      "Guía: este ejercicio trabaja la cabeza lateral del tríceps (en la imagen dice “Lateral Head”), la parte de afuera del brazo. Ahí ves los 3 ejercicios que más la trabajan.",
    videoCredit: "Exercise video by Your Move — ymove.app",
    muscles: "Tríceps y antebrazos",
    steps: [
      "Párate frente a la polea alta, agarra la cuerda con las dos manos y pega los codos al cuerpo.",
      "Inclínate un poco hacia adelante con la espalda recta y el abdomen apretado.",
      "Baja la cuerda estirando los brazos y separando un poco las puntas al final, apretando los tríceps.",
      "Sube despacio hasta que los antebrazos queden a unos 90 grados, sin mover los codos de su lugar.",
    ],
    commonError: "Mover los codos o balancear el cuerpo para bajar la cuerda; los codos se quedan fijos pegados al cuerpo.",
  },
  {
    id: "extension-triceps-tumbado-barra",
    name: "Extensión de tríceps tumbado con barra (skull crusher)",
    group: "Brazos",
    place: "gym",
    equipment: ["barra", "banco"],
    video: null,
    youtube: {
      id: "LRmjMu9NOnY",
      title: "Lying Barbell Triceps Extension aka Skull Crusher",
      credit: "Video de YouTube · Broser Built — un hombre hace extensión de tríceps tumbado con barra (EZ, la forma estándar del skull crusher). Se ve desde YouTube, no está descargado.",
    },
    // Guía de la cabeza larga: la imagen muestra el rompecráneos
    // (este ejercicio) junto a la extensión en polea y el press francés.
    guideImage: "/triceps/03-cabeza-larga.jpg",
    guideCaption:
      "Guía: este ejercicio trabaja la cabeza larga del tríceps (en la imagen dice “Long Head”), la parte de atrás del brazo. Ahí ves los 3 ejercicios que más la trabajan.",
    videoCredit: "",
    muscles: "Tríceps y hombros",
    steps: [
      "Acuéstate en el banco con la barra (recta o EZ) agarrada al ancho de los hombros, brazos estirados sobre el pecho.",
      "Deja los brazos quietos, apuntando hacia arriba, y dobla solo los codos.",
      "Baja la barra despacio hacia la frente, sin mover los hombros.",
      "Estira los brazos de nuevo apretando los tríceps, sin que los codos se abran hacia los lados.",
    ],
    commonError: "Mover los hombros o bajar la barra hasta la cara sin control; baja despacio y usa un peso que puedas frenar.",
  },
  {
    id: "patada-triceps-mancuerna",
    name: "Patada de tríceps con mancuerna",
    group: "Brazos",
    place: "ambos",
    equipment: ["mancuernas"],
    video: null,
    youtube: {
      id: "QALZRJ5Hr7U",
      title: "Patada de tríceps con mancuerna",
      credit: "Video de YouTube · Ejercicios en Casa — un hombre hace patada de tríceps con mancuerna en casa. Se ve desde YouTube, no está descargado.",
    },
    videoCredit: "",
    muscles: "Tríceps y espalda",
    steps: [
      "Apoya una mano y una rodilla en un banco o silla, con la espalda recta y paralela al suelo.",
      "Agarra la mancuerna con la mano libre, codo pegado al cuerpo y doblado a 90 grados.",
      "Estira el brazo hacia atrás hasta dejarlo recto, sin mover el brazo de arriba ni la espalda.",
      "Aprieta el tríceps arriba y baja despacio hasta los 90 grados; luego cambia de brazo.",
    ],
    commonError: "Balancear el brazo o bajar el codo; el brazo de arriba se queda fijo y solo se mueve el antebrazo.",
  },
  {
    id: "fondos-paralelas",
    name: "Fondos en paralelas",
    group: "Brazos",
    place: "gym",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "TrJVszDm7ik",
      title: "How to do the BODYWEIGHT DIP! | 2 Minute Tutorial",
      credit: "Video de YouTube · Max Euceda — un hombre hace fondos en paralelas. Se ve desde YouTube, no está descargado.",
    },
    videoCredit: "",
    muscles: "Tríceps, pecho y hombros",
    steps: [
      "Agarra las paralelas con las manos a los lados del cuerpo y sube hasta dejar los brazos estirados, piernas dobladas o cruzadas.",
      "Aprieta el abdomen y mantén el pecho un poco hacia adelante.",
      "Baja despacio doblando los codos hasta que los hombros queden a la altura de las manos, sin encogerlos.",
      "Empuja las paralelas hasta estirar los brazos, sin balancear las piernas.",
    ],
    commonError: "Bajar de golpe o a medias; baja despacio y hasta donde el hombro lo permita sin dolor.",
  },
  {
    id: "apertura-inversa-mancuernas",
    name: "Apertura inversa con mancuernas",
    group: "Espalda",
    place: "ambos",
    equipment: ["mancuernas"],
    video: null,
    youtube: {
      id: "zlfisQZSxU0",
      title: "Reverse Dumbbell Fly",
      credit: "Video de YouTube · Women's Strength Nation by Holly Perkins — una mujer hace apertura inversa con mancuernas. Se ve desde YouTube, no está descargado. PENDIENTE: el video es en gimnasio, no en casa.",
    },
    videoCredit: "",
    muscles: "Espalda alta, hombros (deltoides posterior) y trapecios",
    steps: [
      "Párate con los pies al ancho de los hombros y una mancuerna en cada mano, palmas enfrentadas.",
      "Inclina el tronco hacia adelante hasta casi paralelo al suelo, con la espalda recta y las rodillas un poco dobladas.",
      "Con los codos un poco doblados, abre los brazos hacia los lados hasta la altura de los hombros, juntando los omóplatos.",
      "Baja las mancuernas despacio hasta el inicio, sin encorvar la espalda.",
    ],
    commonError: "Subir las mancuernas con impulso o encorvar la espalda; el tronco se queda quieto y suben los brazos, no el cuerpo.",
  },
  // Lote B — tren inferior (piernas y glúteos)
  {
    id: "peso-muerto-rumano-barra",
    name: "Peso muerto rumano con barra",
    group: "Piernas",
    place: "gym",
    equipment: ["barra"],
    video: null,
    youtube: {
      id: "JCPd_L-xI5k",
      title: "How to do Romanian Deadlifts Correctly and Safely",
      credit: "Video de YouTube · White Coat Trainer — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Isquiotibiales, Glúteos, Espalda baja",
    steps: [
      "Párate detrás de la barra con los pies a lo ancho de tus caderas y las rodillas apenas flexionadas.",
      "Agarra la barra con las manos a lo ancho de tus hombros, con las palmas hacia ti.",
      "Baja la barra deslizándola pegada a tus muslos y espinillas, empujando la cadera hacia atrás hasta que sientas que se estiran los muslos por detrás.",
      "Sube empujando la cadera hacia adelante y apretando los glúteos, sin redondear la espalda.",
    ],
    commonError: "Doblar demasiado las rodillas y convertirlo en un peso muerto normal, o redondear la espalda al bajar.",
  },
  {
    id: "sentadilla-frontal-barra",
    name: "Sentadilla frontal con barra",
    group: "Piernas",
    place: "gym",
    equipment: ["barra"],
    video: null,
    youtube: {
      id: "B0EUKp2F-kU",
      title: "How to Front Squat + Grip Mobility (California Grip, Straps)",
      credit: "Video de YouTube · Barbell Logic — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Cuádriceps, Glúteos, Core",
    steps: [
      "Coloca la barra sobre tus hombros, por delante del cuello, con los codos bien arriba y los dedos por debajo de la barra.",
      "Párate con los pies a lo ancho de tus hombros y las puntas apenas hacia afuera.",
      "Baja doblando las rodillas y la cadera, con el pecho arriba y los codos altos, hasta que los muslos queden paralelos al piso.",
      "Sube empujando el piso con los pies, sin que los codos caigan ni la espalda se redondee.",
    ],
    commonError: "Bajar los codos al subir, con lo que la barra rueda hacia adelante y se pierde el equilibrio.",
  },
  {
    id: "zancadas-barra",
    name: "Zancadas con barra",
    group: "Piernas",
    place: "gym",
    equipment: ["barra"],
    video: null,
    youtube: {
      id: "I__9oV1UDv0",
      title: "Barbell Lunge Technique",
      credit: "Video de YouTube · intosport — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Cuádriceps, Glúteos, Isquiotibiales",
    steps: [
      "Coloca la barra sobre tus hombros, detrás del cuello, con las manos firmes a los lados.",
      "Da un paso largo hacia adelante y baja la rodilla de atrás casi hasta el piso, con el tronco recto.",
      "Empuja con la pierna de adelante para volver a juntar los pies.",
      "Repite con la otra pierna. Haz todas las repeticiones de un lado y luego cambia, o alterna pierna por pierna.",
    ],
    commonError: "Dar un paso demasiado corto, con lo que la rodilla de adelante se va por delante de la punta del pie.",
  },
  {
    id: "zancada-inversa",
    name: "Zancada inversa",
    group: "Piernas",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "j6uNZ2hx4X4",
      title: "Bodyweight Reverse Lunge | How to Perform and Form Cues | 12REPS",
      credit: "Video de YouTube · 12REPS — se reproduce desde YouTube, no está descargado en la app. PENDIENTE: el video es en gimnasio o estudio, no en casa.",
    },
    videoCredit: "",
    muscles: "Glúteos, Cuádriceps, Isquiotibiales",
    steps: [
      "Párate derecho con los pies juntos y las manos en la cadera o cruzadas al pecho.",
      "Da un paso largo hacia atrás y baja la rodilla de atrás casi hasta el piso, con el tronco recto.",
      "Empuja con la pierna de adelante para volver a la posición inicial.",
      "Repite con la otra pierna. Haz todas las repeticiones de un lado y luego cambia, o alterna pierna por pierna.",
    ],
    commonError: "Inclinar el tronco hacia adelante al dar el paso atrás, en vez de bajar recta con el pecho arriba.",
  },
  {
    id: "zancada-lateral",
    name: "Zancada lateral",
    group: "Piernas",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "u_xtYxMEfoQ",
      title: "Side Lunge Tutorial - Proper Form and Technique",
      credit: "Video de YouTube · Runna — se reproduce desde YouTube, no está descargado en la app. PENDIENTE: el video es en gimnasio o estudio, no en casa.",
    },
    videoCredit: "",
    muscles: "Aductores, Glúteos, Cuádriceps",
    steps: [
      "Párate con los pies juntos y las manos juntas al pecho o en la cadera.",
      "Da un paso amplio hacia un lado y dobla esa rodilla, empujando la cadera hacia atrás; la otra pierna queda estirada.",
      "Mantén el pie de apoyo bien pegado al piso y el pecho arriba.",
      "Empuja con la pierna flexionada para volver al centro y repite hacia el otro lado.",
    ],
    commonError: "Dejar que la rodilla de la pierna que trabaja se vaya hacia adentro, en vez de seguir la línea de la punta del pie.",
  },
  {
    id: "zancada-reverencia",
    name: "Zancada de reverencia",
    group: "Glúteos",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "Qmj9i5ESWh8",
      title: "How to do a curtsy squat to tone your glutes, with Megan Roup",
      credit: "Video de YouTube · Well+Good — se reproduce desde YouTube, no está descargado en la app. PENDIENTE: el video es en gimnasio o estudio, no en casa.",
    },
    videoCredit: "",
    muscles: "Glúteos, Cuádriceps, Aductores",
    steps: [
      "Párate derecho con los pies juntos y las manos juntas al pecho.",
      "Cruza una pierna hacia atrás y hacia el lado contrario, como una reverencia, y baja doblando las dos rodillas.",
      "Mantén el pecho arriba y la rodilla de adelante alineada con la punta del pie.",
      "Empuja con la pierna de adelante para volver al centro y repite con la otra pierna.",
    ],
    commonError: "Cruzar demasiado la pierna de atrás, con lo que se pierde el equilibrio y la cadera se tuerce.",
  },
  {
    id: "sentadilla-sumo-mancuerna",
    name: "Sentadilla sumo con mancuerna",
    group: "Piernas",
    place: "ambos",
    equipment: ["mancuernas"],
    video: null,
    youtube: {
      id: "Sq88Uw0roVU",
      title: "How to Do a Sumo Squat With Dumbbells With Lita Lewis",
      credit: "Video de YouTube · Openfit on BODi — se reproduce desde YouTube, no está descargado en la app. PENDIENTE: el video es en gimnasio o estudio, no en casa.",
    },
    videoCredit: "",
    muscles: "Aductores, Glúteos, Cuádriceps",
    steps: [
      "Párate con los pies bien separados, puntas hacia afuera, y agarra una mancuerna con las dos manos, dejándola colgar entre tus piernas.",
      "Baja doblando las rodillas y empujando la cadera hacia atrás, con el pecho arriba.",
      "Baja hasta que los muslos queden paralelos al piso, con las rodillas siguiendo la línea de las puntas de los pies.",
      "Sube empujando el piso con los pies y apretando los glúteos arriba.",
    ],
    commonError: "Dejar que las rodillas se junten hacia adentro al bajar, en vez de abrirlas en la dirección de las puntas de los pies.",
  },
  {
    id: "sentadilla-mancuernas",
    name: "Sentadilla con mancuernas",
    group: "Piernas",
    place: "ambos",
    equipment: ["mancuernas"],
    video: null,
    youtube: {
      id: "R7iGFo0Y498",
      title: "How to Do a Dumbbell Squat With Lita Lewis",
      credit: "Video de YouTube · Openfit on BODi — se reproduce desde YouTube, no está descargado en la app. PENDIENTE: el video es en gimnasio o estudio, no en casa.",
    },
    videoCredit: "",
    muscles: "Cuádriceps, Glúteos, Isquiotibiales",
    steps: [
      "Párate con los pies a lo ancho de tus hombros y una mancuerna en cada mano, a los lados del cuerpo.",
      "Baja doblando las rodillas y la cadera, como si te sentaras, con el pecho arriba.",
      "Baja hasta que los muslos queden paralelos al piso, con las rodillas siguiendo la línea de las puntas de los pies.",
      "Sube empujando el piso con los pies, sin inclinar el tronco hacia adelante.",
    ],
    commonError: "Levantar los talones del piso al bajar, con lo que el peso se va a las puntas de los pies.",
  },
  {
    id: "step-up-cajon",
    name: "Step-up (subida al cajón)",
    group: "Piernas",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "kkg0acmHXDI",
      title: "Step-Up - How to Do a Proper Step-Up",
      credit: "Video de YouTube · Girls Gone Strong — se reproduce desde YouTube, no está descargado en la app. PENDIENTE: el video es en gimnasio o estudio, no en casa.",
    },
    videoCredit: "",
    muscles: "Glúteos, Cuádriceps, Pantorrillas",
    steps: [
      "Párate frente a un cajón, banco o escalón firme, a la altura de tu rodilla, con los pies juntos.",
      "Sube un pie al cajón y empuja con esa pierna hasta quedar parada arriba, con el otro pie junto a él.",
      "Baja con control, primero el pie que subió segundo, hasta volver al piso.",
      "Haz todas las repeticiones con la misma pierna que sube primero y luego cambia.",
    ],
    commonError: "Impulsarte con la pierna que queda en el piso, en vez de subir con la fuerza de la pierna que está sobre el cajón.",
  },
  {
    id: "prensa-piernas-maquina",
    name: "Prensa de piernas en máquina",
    group: "Piernas",
    place: "gym",
    equipment: ["maquina"],
    video: "/videos/prensa-piernas-maquina.mp4",
    // GIF recortado de ese mismo video local (FitnessScape, Wikimedia
    // Commons): una repetición completa, empuje y bajada.
    gif: gPrensaPiernasMaquina,
    videoCredit: "Video: FitnessScape · CC (Wikimedia Commons) — se ve sin internet",
    muscles: "Cuádriceps, Glúteos, Isquiotibiales",
    steps: [
      "Siéntate en la máquina con la espalda bien apoyada y los pies sobre la plataforma, a lo ancho de tus hombros.",
      "Quita el seguro y baja la plataforma doblando las rodillas, con control, hasta que queden dobladas a unos 90°.",
      "Empuja la plataforma con toda la planta de los pies, sin despegar la espalda del respaldo.",
      "Vuelve a bajar despacio, sin que las rodillas se junten ni la cadera se levante del asiento.",
    ],
    commonError: "Bajar demasiado, con lo que la cadera se levanta del asiento y la espalda baja se redondea.",
  },
  {
    id: "extension-piernas-maquina",
    name: "Extensión de piernas en máquina",
    group: "Piernas",
    place: "gym",
    equipment: ["maquina"],
    // Video local de YMove (ymove.app, uso comercial con crédito), verificado
    // fotograma a fotograma contra la técnica: sentado, tobillos detrás del
    // rodillo, extensión completa y bajada a 90° sin dejar caer el peso.
    video: "/videos/extension-piernas-maquina.mp4",
    // GIF hecho de video con licencia libre (Pexels 6540196) del ejercicio
    // exacto: sentada en la máquina, estira las piernas hasta rectas.
    gif: gExtensionPiernasMaquina,
    videoCredit: "Exercise video by Your Move — ymove.app",
    muscles: "Cuádriceps",
    steps: [
      "Siéntate en la máquina con la espalda apoyada y las rodillas alineadas con el eje de la máquina.",
      "Coloca los tobillos detrás del rodillo acolchado y agarra las manijas de los lados.",
      "Estira las piernas hasta que queden derechas, apretando los muslos arriba, sin estirar las rodillas de golpe.",
      "Baja despacio hasta volver a doblar las rodillas a unos 90°, sin dejar caer el peso.",
    ],
    commonError: "Dejar caer el peso en la bajada en vez de bajarlo despacio, o dar un tirón con la espalda para subirlo.",
  },
  {
    id: "curl-femoral-maquina",
    name: "Curl femoral tumbado en máquina",
    group: "Piernas",
    place: "gym",
    equipment: ["maquina"],
    video: null,
    youtube: {
      id: "3h6lab4GusU",
      title: "Instructional Fitness - Lying Leg Curls",
      credit: "Video de YouTube · Instructionalfitness — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Isquiotibiales, Glúteos",
    steps: [
      "Acuéstate boca abajo en la máquina con las rodillas justo fuera del borde del banco y los tobillos bajo el rodillo.",
      "Agarra las manijas de adelante y mantén la cadera pegada al banco.",
      "Dobla las rodillas para subir el rodillo hacia tus glúteos, sin levantar la cadera.",
      "Baja despacio hasta estirar casi por completo las piernas, sin dejar caer el peso.",
    ],
    commonError: "Levantar la cadera del banco al subir el peso, con lo que el trabajo se va a la espalda baja.",
  },
  {
    id: "elevacion-pantorrillas-sentado-maquina",
    name: "Elevación de pantorrillas sentado en máquina",
    group: "Piernas",
    place: "gym",
    equipment: ["maquina"],
    video: null,
    youtube: {
      id: "OhhilZXDihk",
      title: "MuscleDog.com Presents: Seated Calf Raise",
      credit: "Video de YouTube · MuscleDogFitness — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Pantorrillas",
    steps: [
      "Siéntate en la máquina con las puntas de los pies sobre la plataforma y los rodillos acolchados sobre tus rodillas.",
      "Baja los talones todo lo que puedas, sintiendo que se estiran las pantorrillas.",
      "Sube sobre las puntas de los pies hasta quedar lo más alto posible, apretando las pantorrillas arriba.",
      "Baja despacio hasta el estiramiento y repite sin rebotar.",
    ],
    commonError: "Hacer el movimiento a medias, sin bajar los talones ni subir por completo, o rebotar en cada repetición.",
  },
  {
    id: "puente-gluteo-una-pierna",
    name: "Puente de glúteo a una pierna",
    group: "Glúteos",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "nat5dN0Kuao",
      title: "How To Do The Single-Leg Glute Bridge Like a Pro | Katie Callaway",
      credit: "Video de YouTube · Onnit — se reproduce desde YouTube, no está descargado en la app. PENDIENTE: el video es en gimnasio o estudio, no en casa.",
    },
    videoCredit: "",
    muscles: "Glúteos, Isquiotibiales, Core",
    steps: [
      "Acuéstate boca arriba con las rodillas flexionadas, los pies pegados al piso y los brazos a los lados.",
      "Estira una pierna hacia adelante, manteniéndola en el aire sin apoyar el pie.",
      "Empuja el piso con el pie apoyado y sube la cadera hasta que el cuerpo forme una línea recta de hombros a rodilla.",
      "Baja despacio sin apoyar del todo la cadera y repite; haz todas las repeticiones de un lado y luego cambia de pierna.",
    ],
    commonError: "Dejar que la cadera se caiga hacia el lado de la pierna que está en el aire, en vez de mantenerla nivelada.",
  },
  {
    id: "patada-gluteo-polea",
    name: "Patada de glúteo en polea",
    group: "Glúteos",
    place: "gym",
    equipment: ["cable"],
    video: null,
    youtube: {
      id: "h6Dyw03t2qE",
      title: "Elevate Your Booty Game: Cable Kickback Tutorial for Maximum Glute Activation!",
      credit: "Video de YouTube · Anita Herbert — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Glúteos, Isquiotibiales",
    steps: [
      "Colócate la tobillera en un tobillo y párate frente a la polea baja, agarrándote de la máquina con las dos manos.",
      "Inclina el tronco apenas hacia adelante y mantén la espalda recta.",
      "Patea hacia atrás con la pierna de la tobillera, manteniéndola estirada, hasta sentir que el glúteo se aprieta.",
      "Vuelve despacio sin apoyar el pie en el piso y repite; luego cambia de pierna.",
    ],
    commonError: "Patear con impulso y arquear la espalda baja, en vez de mover solo la pierna con el glúteo.",
  },
  {
    id: "caminata-lateral-banda",
    name: "Caminata lateral con banda",
    group: "Glúteos",
    place: "ambos",
    equipment: ["bandas"],
    video: null,
    youtube: {
      id: "vvBdxE0ybnY",
      title: "LATERAL BAND WALK (vertical vs positive shin) | Annie Miller",
      credit: "Video de YouTube · Annie Miller — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Glúteos, Aductores",
    steps: [
      "Coloca una banda elástica justo por encima de las rodillas y párate con los pies a lo ancho de tus caderas.",
      "Dobla apenas las rodillas y la cadera, con el pecho arriba, como en media sentadilla.",
      "Da pasos laterales manteniendo la tensión de la banda y sin juntar los pies.",
      "Camina varios pasos hacia un lado y luego vuelve hacia el otro, con las rodillas siempre alineadas con las puntas de los pies.",
    ],
    commonError: "Dejar que las rodillas se junten hacia adentro o estirar las piernas al caminar, con lo que la banda pierde tensión.",
  },
  {
    id: "patada-burro",
    name: "Patada de burro",
    group: "Glúteos",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "Niwu60pFrNg",
      title: "The TRUTH About Donkey Kicks (Why You Aren't Feeling It)",
      credit: "Video de YouTube · Redefining Strength — se reproduce desde YouTube, no está descargado en la app. PENDIENTE: el video es en gimnasio o estudio, no en casa.",
    },
    videoCredit: "",
    muscles: "Glúteos, Core",
    steps: [
      "Ponte en cuatro puntos, con las manos bajo los hombros y las rodillas bajo la cadera.",
      "Mantén la rodilla doblada a 90° y sube una pierna hacia atrás y hacia arriba, con la planta del pie mirando al techo.",
      "Aprieta el glúteo arriba sin arquear la espalda baja ni mover la cadera de lado.",
      "Baja despacio hasta casi apoyar la rodilla y repite; luego cambia de pierna.",
    ],
    commonError: "Arquear la espalda baja al subir la pierna, en vez de moverla solo con el glúteo.",
  },
  {
    id: "sentadilla-pared",
    name: "Sentadilla en pared (wall sit)",
    group: "Piernas",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "-cdph8hv0O0",
      title: "Wall Sit",
      credit: "Video de YouTube · FitnessBlender — se reproduce desde YouTube, no está descargado en la app. PENDIENTE: el video es en gimnasio o estudio, no en casa.",
    },
    videoCredit: "",
    muscles: "Cuádriceps, Glúteos",
    steps: [
      "Apoya la espalda completa contra una pared y camina los pies hacia adelante hasta que las rodillas queden a 90°.",
      "Mantén los pies a lo ancho de tus caderas y las rodillas alineadas con las puntas de los pies.",
      "Aprieta el abdomen y mantén la posición sin apoyar las manos en las piernas.",
      "Aguanta el tiempo indicado respirando con calma y luego sube despacio.",
    ],
    commonError: "Dejar que las rodillas se junten o que la cadera se deslice hacia abajo, saliéndose del ángulo de 90°.",
  },
  // Lote C — core y cuerpo completo + thruster
  {
    id: "abdominales-bicicleta",
    name: "Abdominales en bicicleta",
    group: "Abdomen",
    place: "ambos",
    equipment: ["ninguno"],
    video: "/videos/abdominales-bicicleta.mp4",
    videoCredit: "Video: ROMAN ODINTSOV (Pexels) · Licencia libre",
    muscles: "Abdomen, oblicuos y flexores de cadera",
    steps: [
      "Acuéstate boca arriba, manos detrás de la cabeza con los codos abiertos, piernas en el aire con las rodillas dobladas a 90°.",
      "Lleva el codo derecho hacia la rodilla izquierda mientras estiras la pierna derecha.",
      "Cambia de lado sin bajar las piernas: codo izquierdo a rodilla derecha, pierna izquierda estirada.",
      "Sigue alternando con un pedaleo suave, exhalando cada vez que giras el torso.",
    ],
    commonError: "Tirar del cuello con las manos; las manos solo sostienen la cabeza, el giro sale del abdomen.",
  },
  {
    id: "crunch-inverso",
    name: "Crunch inverso",
    group: "Abdomen",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "yH-oSzE5_g0",
      title: "How to do a Reverse Crunch | The Right Way",
      credit: "Video de YouTube · Well+Good — una mujer hace el crunch inverso en casa. Se ve desde YouTube, no está descargado.",
    },
    videoCredit: "",
    muscles: "Abdomen bajo y flexores de cadera",
    steps: [
      "Acuéstate boca arriba, brazos a los lados con las palmas en el suelo, piernas levantadas con las rodillas dobladas a 90°.",
      "Aprieta el abdomen y levanta las caderas del suelo, llevando las rodillas hacia el pecho.",
      "Baja las caderas despacio, sin dejar caer las piernas de golpe.",
      "Repite sin despegar la parte alta de la espalda del suelo.",
    ],
    commonError: "Usar impulso con las piernas; el movimiento sale del abdomen, no de un balanceo.",
  },
  {
    id: "abdominales-en-v",
    name: "Abdominal en V (V-up)",
    group: "Abdomen",
    place: "ambos",
    equipment: ["ninguno"],
    video: "/videos/abdominales-en-v.mp4",
    videoCredit: "Video: Aliaksei Masiukevich (Pexels) · Licencia libre",
    videoNote: "En el video hace la variante alterna: sube el torso con una pierna estirada a la vez.",
    muscles: "Abdomen completo y flexores de cadera",
    steps: [
      "Acuéstate boca arriba, piernas estiradas y brazos extendidos por encima de la cabeza.",
      "Levanta el torso y las piernas a la vez hasta formar una V, llevando las manos hacia los pies.",
      "Baja despacio sin tocar el suelo con los talones ni con los hombros.",
      "Repite manteniendo el abdomen apretado todo el tiempo.",
    ],
    commonError: "Doblar mucho las rodillas o arquear la espalda baja al bajar; baja despacio y con control.",
  },
  {
    id: "giros-rusos",
    name: "Giros rusos",
    group: "Abdomen",
    place: "ambos",
    equipment: ["ninguno"],
    // Video de Anatoly (Instagram, finisher de abdomen): gira el torso
    // con un disco en las manos y las piernas estiradas. La sección de
    // Mujeres sigue con /videos/giros-rusos.mp4 (Pexels).
    video: "/videos/giros-rusos-anatoly.mp4",
    videoCredit: "Video: Anatoly · Instagram",
    videoNote: "En el video las piernas van estiradas y gira con un disco en las manos; también se puede hacer con las rodillas dobladas y los pies levantados, o sin peso.",
    muscles: "Oblicuos y abdomen",
    steps: [
      "Siéntate en el suelo, rodillas dobladas y pies levantados, con la espalda inclinada hacia atrás en diagonal.",
      "Junta las manos frente al pecho y gira el torso hacia la derecha.",
      "Gira hacia la izquierda sin mover las caderas.",
      "Sigue alternando de lado a lado, respirando parejo.",
      "Haz 3 series de 15 repeticiones, descansando 45 segundos entre cada serie.",
    ],
    commonError: "Girar solo los brazos; el giro sale del torso, con el pecho apuntando a cada lado.",
    source: {
      label: "Finisher de abdomen de Anatoly (Instagram)",
      url: "https://www.instagram.com/p/DgnKir-CLBD/",
    },
  },
  {
    id: "elevacion-piernas-colgado",
    name: "Elevación de piernas colgado",
    group: "Abdomen",
    place: "gym",
    equipment: ["barra_dominadas"],
    // Video de Anatoly (Instagram, finisher de abdomen): mismo
    // movimiento con un disco de 20 kg colgado de un cinturón.
    video: "/videos/elevacion-piernas-colgado.mp4",
    videoCredit: "Video: Anatoly · Instagram",
    videoNote: "En el video lleva un disco de 20 kg colgado de un cinturón en la cintura; el movimiento es el mismo sin peso.",
    muscles: "Abdomen bajo, flexores de cadera y antebrazos",
    steps: [
      "Cuélgate de la barra con las manos al ancho de los hombros y el cuerpo quieto, sin balancearte.",
      "Aprieta el abdomen y sube las piernas estiradas hasta que queden en horizontal.",
      "Baja las piernas despacio, sin dejarlas caer ni balancearte.",
      "Repite manteniendo los hombros abajo, lejos de las orejas.",
      "Haz 3 series de 15 repeticiones, descansando 45 segundos entre cada serie.",
      "Variante con más fuerza: cuando ya subas y bajes sin balancearte, cuelga un disco de un cinturón en la cintura y haz el mismo movimiento.",
    ],
    commonError: "Balancear el cuerpo para subir las piernas; si te balanceas, baja más despacio y sube menos alto.",
    source: {
      label: "Finisher de abdomen de Anatoly (Instagram)",
      url: "https://www.instagram.com/p/DgnKir-CLBD/",
    },
  },
  {
    id: "elevacion-rodillas-colgado-banda",
    name: "Elevación de rodillas colgado con banda",
    group: "Abdomen",
    place: "gym",
    equipment: ["barra_dominadas", "bandas"],
    // Video de Anatoly (Instagram, finisher de abdomen): rodillas muy
    // dobladas hacia el pecho, con banda de resistencia en los pies.
    video: "/videos/elevacion-rodillas-colgado-banda.mp4",
    videoCredit: "Video: Anatoly · Instagram",
    muscles: "Abdomen bajo y flexores de cadera",
    steps: [
      "Cuélgate de la barra con las manos al ancho de los hombros y el cuerpo quieto, sin balancearte.",
      "Pon la banda de resistencia en los pies, anclada abajo, para que te cueste más subir las rodillas.",
      "Aprieta el abdomen y sube las rodillas muy dobladas hacia el pecho.",
      "Baja las piernas despacio, sin dejarlas caer ni balancearte.",
      "Haz 3 series de 15 repeticiones, descansando 45 segundos entre cada serie.",
    ],
    commonError: "Balancear el cuerpo para subir las rodillas; si te balanceas, baja más despacio y sube menos alto.",
    source: {
      label: "Finisher de abdomen de Anatoly (Instagram)",
      url: "https://www.instagram.com/p/DgnKir-CLBD/",
    },
  },
  {
    id: "elevacion-rodillas-colgado-giro",
    name: "Elevación de rodillas colgado con giro",
    group: "Abdomen",
    place: "gym",
    equipment: ["barra_dominadas"],
    // Video de Anatoly (Instagram, finisher de abdomen): rodillas
    // dobladas subiendo giradas hacia un lado, para los oblicuos.
    video: "/videos/elevacion-rodillas-colgado-giro.mp4",
    videoCredit: "Video: Anatoly · Instagram",
    muscles: "Oblicuos, abdomen y flexores de cadera",
    steps: [
      "Cuélgate de la barra con las manos al ancho de los hombros y el cuerpo quieto, sin balancearte.",
      "Aprieta el abdomen y sube las rodillas dobladas girándolas hacia un lado.",
      "Baja las piernas despacio y sube las rodillas girando hacia el otro lado.",
      "Sigue alternando de lado a lado, sin balancear el cuerpo.",
      "Haz 3 series de 15 repeticiones, descansando 45 segundos entre cada serie.",
    ],
    commonError: "Subir las rodillas rectas al frente sin girar; el giro sale del abdomen y los oblicuos, no de balancear las piernas.",
    source: {
      label: "Finisher de abdomen de Anatoly (Instagram)",
      url: "https://www.instagram.com/p/DgnKir-CLBD/",
    },
  },
  {
    id: "plancha-toque-hombro",
    name: "Plancha con toque de hombro",
    group: "Abdomen",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "gKA5LBy7WAI",
      title: "How To Properly Do a Plank with Shoulder Taps - Strength Exercises",
      credit: "Video de YouTube · Wellen — una mujer hace la plancha con toque de hombro en casa. Se ve desde YouTube, no está descargado.",
    },
    videoCredit: "",
    muscles: "Abdomen, hombros y glúteos",
    steps: [
      "En plancha alta, manos bajo los hombros y cuerpo en línea recta de la cabeza a los talones.",
      "Aprieta el abdomen y los glúteos para que las caderas no se muevan.",
      "Levanta la mano derecha y toca el hombro izquierdo, sin girar la cadera.",
      "Vuelve la mano al suelo y repite con la mano izquierda al hombro derecho.",
    ],
    commonError: "Dejar que la cadera se mueva de lado a lado; si se mueve mucho, separa más los pies.",
  },
  {
    id: "escaladores",
    name: "Escaladores (mountain climbers)",
    group: "Abdomen",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "cnyTQDSE884",
      title: "How to Do Mountain Climbers | The Right Way",
      credit: "Video de YouTube · Well+Good — una mujer hace los escaladores. Se ve desde YouTube, no está descargado. PENDIENTE: el video es en gimnasio o estudio, no en casa.",
    },
    videoCredit: "",
    muscles: "Abdomen, hombros y piernas",
    steps: [
      "En plancha alta, manos bajo los hombros y cuerpo en línea recta.",
      "Lleva la rodilla derecha hacia el pecho, sin subir la cadera.",
      "Cambia rápido a la rodilla izquierda, como si corrieras en el suelo.",
      "Sigue alternando con ritmo parejo, respirando sin aguantar el aire.",
    ],
    commonError: "Subir la cadera y rebotar; la cadera queda quieta y solo se mueven las piernas.",
  },
  {
    id: "columpio-kettlebell",
    name: "Columpio con kettlebell (swing)",
    group: "Glúteos",
    place: "ambos",
    equipment: ["pesa-rusa"],
    video: "/videos/columpio-kettlebell.mp4",
    videoCredit: "Video: Serg Alesenko (Pexels) · Licencia libre",
    muscles: "Glúteos, isquiotibiales, espalda y antebrazos",
    steps: [
      "De pie, pies un poco más abiertos que los hombros, con la pesa rusa en el suelo frente a ti.",
      "Agarra la pesa con las dos manos, empuja la cadera hacia atrás y deja que la pesa pase entre las piernas.",
      "Empuja la cadera hacia adelante con fuerza para que la pesa suba sola hasta el pecho, sin levantarla con los brazos.",
      "Deja que la pesa baje entre las piernas y repite el impulso de cadera.",
    ],
    commonError: "Levantar la pesa con los brazos o arquear la espalda; la fuerza sale de la cadera, los brazos solo la guían.",
  },
  {
    id: "caminata-granjero",
    name: "Caminata del granjero (farmer carry)",
    group: "Espalda",
    place: "ambos",
    equipment: ["mancuernas"],
    video: "/videos/caminata-granjero.mp4",
    videoCredit: "Video: Pexels (35585546) · Licencia libre",
    videoNote: "En el video lleva un disco a un lado con una mano; el ejercicio es igual con una mancuerna en cada mano.",
    muscles: "Antebrazos, trapecios, abdomen y piernas",
    steps: [
      "Toma una mancuerna pesada en cada mano y párate derecho, hombros atrás y pecho arriba.",
      "Aprieta el abdomen y camina con pasos cortos y parejos.",
      "Mantén los brazos estirados a los lados, sin encoger los hombros.",
      "Camina durante el tiempo indicado y deja las mancuernas con control al terminar.",
    ],
    commonError: "Inclinarte hacia un lado o encoger los hombros; si te inclinas, usa menos peso y camina más despacio.",
  },
  {
    id: "thruster-mancuernas",
    name: "Thruster con mancuernas",
    group: "Piernas",
    place: "gym",
    equipment: ["mancuernas"],
    video: null,
    youtube: {
      id: "0RJXwEZmcCg",
      title: "Dumbbell Thruster (Squat and Press) | Exercise Tutorial",
      credit: "Video de YouTube · Lift With Michelle — una mujer hace el thruster con mancuernas. Se ve desde YouTube, no está descargado.",
    },
    videoCredit: "",
    muscles: "Piernas, hombros y abdomen",
    steps: [
      "Párate con los pies al ancho de los hombros y una mancuerna en cada mano a la altura de los hombros, palmas enfrentadas.",
      "Baja a sentadilla hasta que los muslos queden paralelos al suelo, con el pecho arriba y las rodillas en línea con las puntas.",
      "Sube empujando el suelo y aprovecha el impulso para empujar las mancuernas por encima de la cabeza hasta estirar los brazos.",
      "Baja las mancuernas despacio hasta los hombros y encadena la siguiente sentadilla sin pausas largas.",
    ],
    commonError: "Hacer la sentadilla y el press como dos movimientos separados y lentos; el press sale del impulso de las piernas.",
  },
  // Lote C — Pilates (en el suelo, sin trampolín)
  {
    id: "dead-bug",
    name: "Dead bug (bicho muerto)",
    group: "Abdomen",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "GbSC02oU3To",
      title: "How to Do a Dead Bug: A Guide from Physical Therapists",
      credit: "Video de YouTube · Hinge Health — una mujer hace el dead bug en casa. Se ve desde YouTube, no está descargado.",
    },
    videoCredit: "",
    muscles: "Abdomen profundo y coordinación",
    steps: [
      "Acuéstate boca arriba, brazos estirados hacia el techo y rodillas dobladas a 90° sobre las caderas.",
      "Pega la espalda baja al suelo y aprieta el abdomen.",
      "Estira despacio el brazo derecho y la pierna izquierda, sin despegar la espalda del suelo.",
      "Vuelve al centro y repite con el brazo izquierdo y la pierna derecha.",
    ],
    commonError: "Que la espalda baja se arquee al estirar; si se despega del suelo, estira menos lejos.",
    discipline: "pilates",
  },
  {
    id: "bird-dog",
    name: "Bird dog (perro-pájaro)",
    group: "Espalda",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "haljYutC2Vw",
      title: "How To Properly Do A Bird Dog with Hold - Strength and Posture Exercises",
      credit: "Video de YouTube · Wellen — una mujer hace el bird dog en casa. Se ve desde YouTube, no está descargado.",
    },
    videoCredit: "",
    muscles: "Espalda baja, glúteos y hombros",
    steps: [
      "En cuatro puntos, manos bajo los hombros y rodillas bajo las caderas, con la espalda derecha, en su forma natural.",
      "Estira el brazo derecho hacia adelante y la pierna izquierda hacia atrás, en línea con el cuerpo.",
      "Aguanta un segundo sin que la cadera se gire ni la espalda se arquee.",
      "Vuelve despacio y repite con el brazo izquierdo y la pierna derecha.",
    ],
    commonError: "Girar la cadera al estirar la pierna; imagina que llevas un vaso de agua en la espalda y no debe caerse.",
    discipline: "pilates",
  },
  // Lote C — Jump (en el suelo, sin trampolín)
  {
    id: "burpee",
    name: "Burpee",
    group: "Piernas",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "qLBImHhCXSw",
      title: "How To Do A Burpee | The Right Way",
      credit: "Video de YouTube · Well+Good — una mujer hace el burpee. Se ve desde YouTube, no está descargado. PENDIENTE: el video es en gimnasio o estudio, no en casa.",
    },
    videoCredit: "",
    muscles: "Piernas, pecho, hombros y abdomen",
    steps: [
      "De pie, baja a sentadilla y apoya las manos en el suelo frente a los pies.",
      "Salta con los pies hacia atrás hasta quedar en plancha alta.",
      "Haz una lagartija (o quédate en plancha si aún no puedes) y salta con los pies hacia las manos.",
      "Desde la sentadilla, salta hacia arriba con los brazos extendidos y cae suave.",
    ],
    commonError: "Dejar caer la cadera en la plancha; mantén el cuerpo en línea recta y cae con las rodillas un poco dobladas.",
    discipline: "jump",
  },
  {
    id: "salto-tijera",
    name: "Salto de tijera (jumping jack)",
    group: "Piernas",
    place: "ambos",
    equipment: ["ninguno"],
    video: "/videos/salto-tijera.mp4",
    videoCredit: "Video: Ketut Subiyanto (Pexels) · Licencia libre",
    muscles: "Piernas, hombros y cardio",
    steps: [
      "De pie, con los pies juntos y los brazos a los lados.",
      "Salta abriendo las piernas a los lados y subiendo los brazos por encima de la cabeza.",
      "Salta de nuevo juntando los pies y bajando los brazos.",
      "Sigue con un ritmo parejo, cayendo con las puntas de los pies y las rodillas un poco dobladas.",
    ],
    commonError: "Caer con los pies planos y las rodillas rígidas; cae suave, con las puntas primero.",
    discipline: "jump",
  },
  {
    id: "rodillas-altas",
    name: "Rodillas altas",
    group: "Piernas",
    place: "ambos",
    equipment: ["ninguno"],
    video: "/videos/rodillas-altas.mp4",
    videoCredit: "Video: Pavel Danilyuk (Pexels) · Licencia libre",
    muscles: "Piernas, flexores de cadera y abdomen",
    steps: [
      "De pie, con los pies al ancho de las caderas y los brazos doblados como si corrieras.",
      "Corre en tu lugar subiendo una rodilla a la altura de la cadera.",
      "Cambia rápido a la otra rodilla, manteniendo el torso derecho.",
      "Sigue alternando con pasos cortos y rápidos, sin rebotar el cuerpo.",
    ],
    commonError: "Inclinar el torso hacia atrás o correr solo con las puntas; sube la rodilla de verdad y mantén el pecho arriba.",
    discipline: "jump",
  },
  {
    id: "sentadilla-salto",
    name: "Sentadilla con salto",
    group: "Piernas",
    place: "ambos",
    equipment: ["ninguno"],
    video: "/videos/sentadilla-salto.mp4",
    videoCredit: "Video: olia danilevich (Pexels) · Licencia libre",
    muscles: "Cuádriceps, glúteos y pantorrillas",
    steps: [
      "De pie, pies al ancho de los hombros, baja a sentadilla hasta que los muslos queden paralelos al suelo.",
      "Impúlsate con los pies y salta hacia arriba, extendiendo el cuerpo.",
      "Cae suave sobre las puntas de los pies, con las rodillas un poco dobladas.",
      "Baja de inmediato a la siguiente sentadilla, sin pausas largas.",
    ],
    commonError: "Caer con las rodillas rígidas o dejar que se metan hacia adentro; cae suave y con las rodillas en línea con las puntas.",
    discipline: "jump",
  },
  {
    id: "zancada-salto",
    name: "Zancada con salto",
    group: "Piernas",
    place: "ambos",
    equipment: ["ninguno"],
    video: "/videos/zancada-salto.mp4",
    videoCredit: "Video: ROMAN ODINTSOV (Pexels) · Licencia libre",
    muscles: "Cuádriceps, glúteos e isquiotibiales",
    steps: [
      "De pie, da un paso largo hacia adelante y baja a zancada, con la rodilla de adelante a 90° y la de atrás cerca del suelo.",
      "Impúlsate y salta, cambiando las piernas en el aire.",
      "Cae suave en zancada con la otra pierna adelante.",
      "Sigue alternando sin pausas, manteniendo el torso derecho.",
    ],
    commonError: "Caer con el pie de atrás plano o perder el equilibrio; cae con las puntas y mantén las zancadas largas.",
    discipline: "jump",
  },
];

export const EXERCISE_BY_ID = new Map(EXERCISES.map((e) => [e.id, e]));

// El propósito de cada ejercicio: para qué sirve dentro de un plan.
// - bajar_peso: gasto alto y trabajo de todo el cuerpo, para perder grasa.
// - masa_muscular: los básicos que más músculo construyen.
// - halterofilia: los levantamientos con barra, fuerza máxima y técnica.
// - hipertrofia: trabajo de volumen para hacer crecer el músculo.
// La biblioteca filtra por propósito y cada ejercicio lo muestra junto a
// su técnica escrita, para que la persona entienda por qué lo hace.
export type Purpose =
  | "bajar_peso"
  | "masa_muscular"
  | "halterofilia"
  | "hipertrofia";

export const PURPOSE_LABELS: Record<Purpose, string> = {
  bajar_peso: "Bajar de peso",
  masa_muscular: "Aumentar masa muscular",
  halterofilia: "Halterofilia",
  hipertrofia: "Hipertrofia",
};

export const PURPOSE_ORDER: Purpose[] = [
  "bajar_peso",
  "masa_muscular",
  "halterofilia",
  "hipertrofia",
];

const EXERCISE_PURPOSES: Record<string, Purpose[]> = {
  "sentadilla-barra": ["masa_muscular", "halterofilia", "hipertrofia"],
  "sentadilla-corporal": ["bajar_peso", "masa_muscular"],
  flexiones: ["bajar_peso", "masa_muscular", "hipertrofia"],
  "press-banca-mancuernas": ["masa_muscular", "hipertrofia"],
  "remo-barra": ["masa_muscular", "halterofilia", "hipertrofia"],
  "remo-mancuerna": ["bajar_peso", "masa_muscular", "hipertrofia"],
  "peso-muerto": ["masa_muscular", "halterofilia", "hipertrofia"],
  "peso-muerto-rumano": ["bajar_peso", "masa_muscular", "hipertrofia"],
  "press-hombros": ["masa_muscular", "hipertrofia"],
  "curl-biceps": ["masa_muscular", "hipertrofia"],
  plancha: ["bajar_peso"],
  zancadas: ["bajar_peso", "masa_muscular", "hipertrofia"],
  "puente-gluteo": ["bajar_peso", "hipertrofia"],
  "hip-thrust": ["masa_muscular", "halterofilia", "hipertrofia"],
  "lagartijas-diamante": ["bajar_peso", "hipertrofia"],
  "lagartijas-hombros": ["bajar_peso", "masa_muscular"],
  "subidas-plancha": ["bajar_peso"],
  "lagartijas-abiertas": ["bajar_peso", "hipertrofia"],
  dominadas: ["masa_muscular", "hipertrofia"],
  superman: ["bajar_peso", "masa_muscular"],
  abdominales: ["bajar_peso"],
  "fondos-sillas": ["bajar_peso", "hipertrofia"],
  "elevaciones-laterales": ["masa_muscular", "hipertrofia"],
  "plancha-lateral": ["bajar_peso"],
  "sentadilla-bulgara": ["bajar_peso", "masa_muscular", "hipertrofia"],
  "peso-muerto-una-pierna": ["bajar_peso", "masa_muscular", "hipertrofia"],
  "jump-rebote": ["bajar_peso"],
  "jump-jacks": ["bajar_peso"],
  "jump-sentadilla": ["bajar_peso", "masa_muscular"],
  "jump-sprint": ["bajar_peso"],
  "pilates-cien": ["bajar_peso"],
  "pilates-rollup": ["bajar_peso"],
  "pilates-crisscross": ["bajar_peso"],
  "pilates-plancha": ["bajar_peso"],
  "spinning-sentado": ["bajar_peso"],
  "spinning-depie": ["bajar_peso", "masa_muscular"],
  "spinning-sprint": ["bajar_peso"],
  "spinning-recuperacion": ["bajar_peso"],
  "jump-rodillas": ["bajar_peso"],
  "jump-tijeras": ["bajar_peso"],
  "pilates-puente": ["bajar_peso", "hipertrofia"],
  "pilates-plancha-lateral": ["bajar_peso"],
  "spinning-intervalos": ["bajar_peso"],
  "spinning-cadencia": ["bajar_peso"],
  "press-banca-barra": ["masa_muscular", "halterofilia", "hipertrofia"],
  "press-banca-inclinado-barra": ["masa_muscular", "halterofilia", "hipertrofia"],
  "aperturas-inclinadas-mancuernas": ["masa_muscular", "hipertrofia"],
  "aperturas-maquina-pec-deck": ["masa_muscular", "hipertrofia"],
  "flexiones-declinadas": ["bajar_peso", "hipertrofia"],
  "flexiones-pica": ["bajar_peso", "masa_muscular"],
  "dominada-supina-chin-up": ["masa_muscular", "hipertrofia"],
  "jalon-pecho-polea": ["masa_muscular", "hipertrofia"],
  "remo-sentado-polea": ["masa_muscular", "hipertrofia"],
  "remo-renegado-mancuernas": ["bajar_peso", "masa_muscular", "hipertrofia"],
  "press-hombros-barra": ["masa_muscular", "halterofilia", "hipertrofia"],
  "press-arnold-mancuernas": ["masa_muscular", "hipertrofia"],
  "elevaciones-laterales-polea": ["masa_muscular", "hipertrofia"],
  "curl-biceps-barra": ["masa_muscular", "hipertrofia"],
  "curl-martillo-mancuernas": ["masa_muscular", "hipertrofia"],
  "extension-triceps-mancuerna": ["masa_muscular", "hipertrofia"],
  "jalon-triceps-polea-cuerda": ["masa_muscular", "hipertrofia"],
  "extension-triceps-tumbado-barra": ["masa_muscular", "hipertrofia"],
  "patada-triceps-mancuerna": ["masa_muscular", "hipertrofia"],
  "fondos-paralelas": ["bajar_peso", "hipertrofia"],
  "apertura-inversa-mancuernas": ["masa_muscular", "hipertrofia"],
  "peso-muerto-rumano-barra": ["masa_muscular", "halterofilia", "hipertrofia"],
  "sentadilla-frontal-barra": ["masa_muscular", "halterofilia", "hipertrofia"],
  "zancadas-barra": ["masa_muscular", "halterofilia", "hipertrofia"],
  "zancada-inversa": ["bajar_peso", "masa_muscular"],
  "zancada-lateral": ["bajar_peso", "masa_muscular"],
  "zancada-reverencia": ["bajar_peso", "hipertrofia"],
  "sentadilla-sumo-mancuerna": ["bajar_peso", "masa_muscular", "hipertrofia"],
  "sentadilla-mancuernas": ["bajar_peso", "masa_muscular", "hipertrofia"],
  "step-up-cajon": ["bajar_peso", "masa_muscular"],
  "prensa-piernas-maquina": ["masa_muscular", "hipertrofia"],
  "extension-piernas-maquina": ["masa_muscular", "hipertrofia"],
  "curl-femoral-maquina": ["masa_muscular", "hipertrofia"],
  "elevacion-pantorrillas-sentado-maquina": ["masa_muscular", "hipertrofia"],
  "puente-gluteo-una-pierna": ["bajar_peso", "hipertrofia"],
  "patada-gluteo-polea": ["masa_muscular", "hipertrofia"],
  "caminata-lateral-banda": ["bajar_peso", "hipertrofia"],
  "patada-burro": ["bajar_peso", "hipertrofia"],
  "sentadilla-pared": ["bajar_peso"],
  "abdominales-bicicleta": ["bajar_peso"],
  "crunch-inverso": ["bajar_peso"],
  "abdominales-en-v": ["bajar_peso"],
  "giros-rusos": ["bajar_peso"],
  "elevacion-piernas-colgado": ["bajar_peso", "masa_muscular"],
  "elevacion-rodillas-colgado-banda": ["bajar_peso", "masa_muscular"],
  "elevacion-rodillas-colgado-giro": ["bajar_peso", "masa_muscular"],
  "plancha-toque-hombro": ["bajar_peso"],
  "dead-bug": ["bajar_peso"],
  "bird-dog": ["bajar_peso"],
  "burpee": ["bajar_peso"],
  "salto-tijera": ["bajar_peso"],
  "rodillas-altas": ["bajar_peso"],
  "sentadilla-salto": ["bajar_peso", "masa_muscular"],
  "zancada-salto": ["bajar_peso", "masa_muscular"],
  "escaladores": ["bajar_peso"],
  "columpio-kettlebell": ["bajar_peso", "masa_muscular", "hipertrofia"],
  "caminata-granjero": ["bajar_peso", "masa_muscular"],
  "thruster-mancuernas": ["masa_muscular", "hipertrofia"],
};

export function purposesOf(ex: Exercise): Purpose[] {
  return EXERCISE_PURPOSES[ex.id] ?? [];
}

export type HomeEquipment = "ninguno" | "mancuernas" | "bandas" | "mancuernas_bandas" | "pesa_rusa";

export interface RoutineProfile {
  goal: RoutineGoal;
  level: Level;
  place: Place;
  homeEquipment: HomeEquipment | null;
  daysPerWeek: number;
}

export interface RoutineExercise {
  exercise: Exercise;
  prescription: string;
}

export interface RoutineDay {
  weekday: number; // 0 = lunes ... 6 = domingo
  dayLabel: string;
  focus: string;
  exercises: RoutineExercise[];
}

const WEEKDAY_LABELS = [
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
  "Domingo",
];

// Qué días de la semana se entrena según cuántos días eligió la persona.
const DAY_PATTERNS: Record<number, number[]> = {
  1: [0],
  2: [0, 3],
  3: [0, 2, 4],
  4: [0, 1, 3, 4],
  5: [0, 1, 2, 3, 4],
  6: [0, 1, 2, 3, 4, 5],
};

type FocusKey = "cuerpo_completo" | "empuje" | "tiron" | "pierna" | "torso" | "gluteo_core";

const FOCUS_LABELS: Record<FocusKey, string> = {
  cuerpo_completo: "Cuerpo completo",
  empuje: "Empuje: pecho y hombros",
  tiron: "Tirón: espalda y bíceps",
  pierna: "Pierna y glúteo",
  torso: "Torso: pecho, espalda y hombros",
  gluteo_core: "Glúteo y abdomen",
};

// Orden de preferencia de ejercicios por foco; se filtra por lugar/equipo.
const FOCUS_POOLS: Record<FocusKey, string[]> = {
  cuerpo_completo: [
    "sentadilla-barra",
    "sentadilla-corporal",
    "flexiones",
    "remo-mancuerna",
    "remo-barra",
    "peso-muerto-rumano",
    "zancadas",
    "press-hombros",
    "puente-gluteo",
    "plancha",
    "remo-renegado-mancuernas",
    "step-up-cajon",
    "columpio-kettlebell",
    "caminata-granjero",
    "thruster-mancuernas",
  ],
  empuje: [
    "press-banca-mancuernas",
    "flexiones",
    "lagartijas-abiertas",
    "lagartijas-hombros",
    "lagartijas-diamante",
    "fondos-sillas",
    "subidas-plancha",
    "press-hombros",
    "elevaciones-laterales",
    "plancha",
    "press-banca-barra",
    "press-banca-inclinado-barra",
    "aperturas-inclinadas-mancuernas",
    "aperturas-maquina-pec-deck",
    "flexiones-declinadas",
    "flexiones-pica",
    "press-hombros-barra",
    "press-arnold-mancuernas",
    "elevaciones-laterales-polea",
    "extension-triceps-mancuerna",
    "jalon-triceps-polea-cuerda",
    "extension-triceps-tumbado-barra",
    "patada-triceps-mancuerna",
    "fondos-paralelas",
  ],
  tiron: ["dominadas", "remo-barra", "remo-mancuerna", "peso-muerto", "curl-biceps", "superman"],
  pierna: [
    "sentadilla-barra",
    "sentadilla-corporal",
    "peso-muerto",
    "peso-muerto-rumano",
    "zancadas",
    "sentadilla-bulgara",
    "peso-muerto-una-pierna",
    "hip-thrust",
    "puente-gluteo",
    "sentadilla-frontal-pesa-rusa",
    "dominada-supina-chin-up",
    "jalon-pecho-polea",
    "remo-sentado-polea",
    "remo-renegado-mancuernas",
    "apertura-inversa-mancuernas",
    "peso-muerto-rumano-barra",
    "sentadilla-frontal-barra",
    "zancadas-barra",
    "zancada-inversa",
    "zancada-lateral",
    "zancada-reverencia",
    "sentadilla-sumo-mancuerna",
    "sentadilla-mancuernas",
    "step-up-cajon",
    "prensa-piernas-maquina",
    "extension-piernas-maquina",
    "curl-femoral-maquina",
    "elevacion-pantorrillas-sentado-maquina",
    "puente-gluteo-una-pierna",
    "patada-gluteo-polea",
    "caminata-lateral-banda",
    "patada-burro",
    "sentadilla-pared",
    "columpio-kettlebell",
    "thruster-mancuernas",
  ],
  torso: [
    "press-banca-mancuernas",
    "flexiones",
    "lagartijas-abiertas",
    "lagartijas-diamante",
    "dominadas",
    "remo-barra",
    "remo-mancuerna",
    "press-hombros",
    "curl-biceps",
    "press-banca-barra",
    "press-banca-inclinado-barra",
    "aperturas-inclinadas-mancuernas",
    "aperturas-maquina-pec-deck",
    "dominada-supina-chin-up",
    "jalon-pecho-polea",
    "remo-sentado-polea",
    "press-hombros-barra",
    "press-arnold-mancuernas",
    "elevaciones-laterales-polea",
    "curl-biceps-barra",
    "curl-martillo-mancuernas",
    "extension-triceps-mancuerna",
    "jalon-triceps-polea-cuerda",
    "extension-triceps-tumbado-barra",
    "patada-triceps-mancuerna",
    "fondos-paralelas",
    "apertura-inversa-mancuernas",
  ],
  gluteo_core: ["hip-thrust", "puente-gluteo", "zancadas", "sentadilla-bulgara", "peso-muerto-una-pierna", "plancha", "plancha-lateral", "abdominales", "peso-muerto-rumano", "superman"],
};

function focusPlan(daysPerWeek: number): FocusKey[] {
  switch (daysPerWeek) {
    case 1:
      return ["cuerpo_completo"];
    case 2:
      return ["cuerpo_completo", "cuerpo_completo"];
    case 3:
      return ["empuje", "pierna", "tiron"];
    case 4:
      return ["torso", "pierna", "torso", "gluteo_core"];
    case 5:
      return ["empuje", "tiron", "pierna", "torso", "gluteo_core"];
    default:
      return ["empuje", "tiron", "pierna", "empuje", "tiron", "pierna"];
  }
}

function availableFor(ex: Exercise, p: RoutineProfile): boolean {
  if (p.place === "gym") return ex.place === "gym" || ex.place === "ambos";
  // En casa solo entran ejercicios de casa/ambos y según el equipo marcado.
  if (ex.place === "gym") return false;
  const eq = p.homeEquipment ?? "ninguno";
  const hasDb = eq === "mancuernas" || eq === "mancuernas_bandas";
  const hasBand = eq === "bandas" || eq === "mancuernas_bandas";
  const hasKb = eq === "pesa_rusa";
  return ex.equipment.every((item) => {
    if (item === "ninguno") return true;
    if (item === "mancuernas") return hasDb;
    if (item === "bandas") return hasBand;
    if (item === "pesa-rusa") return hasKb;
    return false; // barra / banco / barra de dominadas no se asumen en casa
  });
}

// Series, repeticiones y descanso de cada ejercicio según la meta y
// el NIVEL (client/src/levels.ts, levelPrescription). Moderado es la
// rutina estándar de hoy, sin cambios; Principiante baja un escalón
// (menos series y repeticiones, más descanso) y Experto sube uno
// (más series y repeticiones, menos descanso). El temporizador se
// deriva de este texto (timerSpecFor), así que sigue al nivel solo.
export function prescription(p: RoutineProfile, ex: Exercise, slot: number): string {
  // Sin nivel guardado el nivel es Moderado (lo normaliza el
  // catálogo mismo, para que ningún perfil viejo se quede sin rutina).
  const level = normalizeLevel(p.level);
  // Las variantes del reel «Build it at home» no traen series en el video:
  // se usa el formato habitual del espacio, ajustado al nivel.
  if (
    ex.id === "lagartijas-diamante" ||
    ex.id === "lagartijas-hombros" ||
    ex.id === "subidas-plancha" ||
    ex.id === "lagartijas-abiertas"
  ) {
    const perLevel: Record<Level, string> = {
      principiante: "2 series × 8–10 repeticiones · 90 s de descanso",
      intermedio: "3 series × 10–15 repeticiones · 60 s de descanso",
      avanzado: "4 series × 12–15 repeticiones · 45 s de descanso",
    };
    return perLevel[level];
  }
  // Sentadilla en pared y caminata del granjero (2026-12-06):
  // se prescriben por tiempo, como la plancha, no por repeticiones.
  if (
    ex.id === "plancha" ||
    ex.id === "plancha-lateral" ||
    ex.id === "sentadilla-pared" ||
    ex.id === "caminata-granjero"
  ) {
    const series = LEVEL_SERIES[level];
    const secs = LEVEL_HOLD_SECONDS[level];
    return ex.id === "plancha-lateral"
      ? `${series} series de ${secs} segundos por lado`
      : `${series} series de ${secs} segundos`;
  }
  // Sentadilla frontal con pesa rusa (2026-12-06, video de Salvador):
  // fuerza con carga fija — 3 series de 4 repeticiones con la pesa
  // rusa de 20 kg, igual en todos los niveles.
  if (ex.id === "sentadilla-frontal-pesa-rusa") {
    return "3 series × 4 repeticiones · pesa rusa de 20 kg";
  }
  // Subir de peso entrena como ganar músculo: fuerza progresiva con
  // el primer ejercicio pesado. Diabetes y digestión usan el formato
  // general: actividad regular y moderada, 10 a 12 repeticiones.
  const pr = levelPrescription(p.goal, level, slot);
  return `${pr.series} series × ${pr.reps} · ${pr.rest}`;
}

export type Goal = RoutineProfile["goal"];

// Los ejercicios más adecuados para cada meta, en orden de importancia.
// Se filtran por el lugar y el equipo de la persona, igual que la rutina,
// y llevan la prescripción propia de esa meta (series, repeticiones y
// descanso), así la sección de Metas muestra el entrenamiento que va con
// el objetivo elegido, en el gym o en casa.
const GOAL_POOLS: Record<Goal, string[]> = {
  bajar_grasa: [
    "sentadilla-barra",
    "sentadilla-corporal",
    "flexiones",
    "zancadas",
    "remo-mancuerna",
    "remo-barra",
    "peso-muerto-rumano",
    "puente-gluteo",
    "lagartijas-abiertas",
    "press-hombros",
    "fondos-sillas",
    "sentadilla-bulgara",
    "plancha",
    "plancha-lateral",
    "abdominales",
    "zancada-reverencia",
    "puente-gluteo-una-pierna",
    "patada-gluteo-polea",
    "caminata-lateral-banda",
    "patada-burro",
    "abdominales-bicicleta",
    "crunch-inverso",
    "abdominales-en-v",
    "giros-rusos",
    "plancha-toque-hombro",
    "escaladores",
    "columpio-kettlebell",
    "flexiones-declinadas",
    "flexiones-pica",
    "remo-renegado-mancuernas",
    "press-arnold-mancuernas",
    "curl-martillo-mancuernas",
    "extension-triceps-mancuerna",
    "patada-triceps-mancuerna",
    "fondos-paralelas",
    "apertura-inversa-mancuernas",
    "zancada-inversa",
    "zancada-lateral",
    "zancada-reverencia",
    "sentadilla-sumo-mancuerna",
    "sentadilla-mancuernas",
    "step-up-cajon",
    "puente-gluteo-una-pierna",
    "caminata-lateral-banda",
    "patada-burro",
    "sentadilla-pared",
    "abdominales-bicicleta",
    "crunch-inverso",
    "abdominales-en-v",
    "giros-rusos",
    "plancha-toque-hombro",
    "burpee",
    "salto-tijera",
    "rodillas-altas",
    "sentadilla-salto",
    "zancada-salto",
    "escaladores",
    "caminata-granjero",
    "thruster-mancuernas",
  ],
  ganar_musculo: [
    "sentadilla-barra",
    "peso-muerto",
    "press-banca-mancuernas",
    "remo-barra",
    "dominadas",
    "hip-thrust",
    "press-hombros",
    "peso-muerto-rumano",
    "remo-mancuerna",
    "curl-biceps",
    "elevaciones-laterales",
    "sentadilla-bulgara",
    "press-banca-barra",
    "press-banca-inclinado-barra",
    "aperturas-inclinadas-mancuernas",
    "aperturas-maquina-pec-deck",
    "dominada-supina-chin-up",
    "jalon-pecho-polea",
    "remo-sentado-polea",
    "press-hombros-barra",
    "press-arnold-mancuernas",
    "elevaciones-laterales-polea",
    "curl-biceps-barra",
    "curl-martillo-mancuernas",
    "extension-triceps-mancuerna",
    "jalon-triceps-polea-cuerda",
    "extension-triceps-tumbado-barra",
    "fondos-paralelas",
    "peso-muerto-rumano-barra",
    "sentadilla-frontal-barra",
    "zancadas-barra",
    "prensa-piernas-maquina",
    "extension-piernas-maquina",
    "curl-femoral-maquina",
    "elevacion-pantorrillas-sentado-maquina",
    "patada-gluteo-polea",
    "columpio-kettlebell",
    "thruster-mancuernas",
  ],
  mantenerse: [
    "sentadilla-corporal",
    "flexiones",
    "remo-mancuerna",
    "zancadas",
    "press-hombros",
    "peso-muerto-rumano",
    "puente-gluteo",
    "curl-biceps",
    "lagartijas-hombros",
    "plancha",
    "superman",
    "abdominales",
    "flexiones-declinadas",
    "flexiones-pica",
    "remo-renegado-mancuernas",
    "press-arnold-mancuernas",
    "curl-martillo-mancuernas",
    "extension-triceps-mancuerna",
    "patada-triceps-mancuerna",
    "zancada-inversa",
    "zancada-lateral",
    "zancada-reverencia",
    "sentadilla-sumo-mancuerna",
    "sentadilla-mancuernas",
    "step-up-cajon",
    "puente-gluteo-una-pierna",
    "caminata-lateral-banda",
    "patada-burro",
    "abdominales-bicicleta",
    "crunch-inverso",
    "abdominales-en-v",
    "giros-rusos",
    "plancha-toque-hombro",
    "dead-bug",
    "bird-dog",
    "escaladores",
  ],
  // Subir de peso: fuerza progresiva como ganar músculo, con superávit
  // moderado y proteína suficiente para construir.
  subir_peso: [
    "sentadilla-barra",
    "peso-muerto",
    "press-banca-mancuernas",
    "remo-barra",
    "dominadas",
    "hip-thrust",
    "press-hombros",
    "peso-muerto-rumano",
    "remo-mancuerna",
    "curl-biceps",
    "elevaciones-laterales",
    "sentadilla-bulgara",
    "press-banca-barra",
    "press-banca-inclinado-barra",
    "aperturas-maquina-pec-deck",
    "dominada-supina-chin-up",
    "press-hombros-barra",
    "curl-biceps-barra",
    "extension-triceps-tumbado-barra",
    "peso-muerto-rumano-barra",
    "sentadilla-frontal-barra",
    "zancadas-barra",
    "prensa-piernas-maquina",
    "extension-piernas-maquina",
    "curl-femoral-maquina",
    "elevacion-pantorrillas-sentado-maquina",
    "thruster-mancuernas",
  ],
  // Diabetes: actividad regular y moderada, de todo el cuerpo, sin
  // esfuerzos extremos: fuerza suave y caminar todos los días.
  diabetes: [
    "sentadilla-corporal",
    "flexiones",
    "remo-mancuerna",
    "zancadas",
    "press-hombros",
    "peso-muerto-rumano",
    "puente-gluteo",
    "curl-biceps",
    "lagartijas-hombros",
    "plancha",
    "superman",
    "abdominales",
    "flexiones-declinadas",
    "flexiones-pica",
    "zancada-inversa",
    "zancada-lateral",
    "caminata-lateral-banda",
    "patada-burro",
    "abdominales-bicicleta",
    "crunch-inverso",
    "abdominales-en-v",
    "giros-rusos",
    "plancha-toque-hombro",
    "dead-bug",
    "bird-dog",
    "escaladores",
  ],
  // Digestión: bajo impacto y suave, sin cargar muy pesado ni apretar
  // el abdomen; caminar después de comer ayuda a la digestión.
  gastrointestinal: [
    "sentadilla-corporal",
    "flexiones",
    "remo-mancuerna",
    "puente-gluteo",
    "press-hombros",
    "lagartijas-hombros",
    "curl-biceps",
    "elevaciones-laterales",
    "plancha",
    "plancha-lateral",
    "superman",
    "abdominales",
    "flexiones-declinadas",
    "flexiones-pica",
    "zancada-inversa",
    "zancada-lateral",
    "caminata-lateral-banda",
    "abdominales-bicicleta",
    "crunch-inverso",
    "abdominales-en-v",
    "giros-rusos",
    "plancha-toque-hombro",
    "dead-bug",
    "bird-dog",
    "escaladores",
  ],
};

export function exercisesForGoal(
  goal: Goal,
  p: RoutineProfile,
): RoutineExercise[] {
  const forGoal: RoutineProfile = { ...p, goal };
  return GOAL_POOLS[goal]
    .map((id) => EXERCISE_BY_ID.get(id))
    .filter((e): e is Exercise => e != null && availableFor(e, forGoal))
    .slice(0, 8)
    .map((exercise, slot) => ({
      exercise,
      prescription: prescription(forGoal, exercise, slot),
    }));
}

export function buildRoutine(p: RoutineProfile): RoutineDay[] {
  const weekdays = DAY_PATTERNS[p.daysPerWeek] ?? DAY_PATTERNS[3]!;
  const focuses = focusPlan(p.daysPerWeek);
  const usedByDay = new Set<string>();
  return weekdays.map((weekday, i) => {
    const focus = focuses[i] ?? "cuerpo_completo";
    const pool = (FOCUS_POOLS[focus] ?? [])
      .map((id) => EXERCISE_BY_ID.get(id))
      .filter((e): e is Exercise => e != null && availableFor(e, p));
    // En días repetidos del mismo foco (p. ej. cuerpo completo ×2), rota la
    // selección para no repetir exactamente la misma sesión.
    const fresh = pool.filter((e) => !usedByDay.has(e.id));
    const picked = (fresh.length >= 4 ? fresh : pool).slice(0, 5);
    picked.forEach((e) => usedByDay.add(e.id));
    return {
      weekday,
      dayLabel: WEEKDAY_LABELS[weekday] ?? "",
      focus: FOCUS_LABELS[focus],
      exercises: picked.map((exercise, slot) => ({
        exercise,
        prescription: prescription(p, exercise, slot),
      })),
    };
  });
}

export function localDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

// JS getDay(): 0 = domingo. Nuestro índice: 0 = lunes.
export function weekdayIndex(d: Date): number {
  return (d.getDay() + 6) % 7;
}

export const EQUIPMENT_LABELS: Record<Equipment, string> = {
  ninguno: "Sin equipo",
  mancuernas: "Mancuernas",
  bandas: "Banda elástica",
  barra: "Barra",
  banco: "Banco",
  barra_dominadas: "Barra de dominadas",
  trampolin: "Mini trampolín",
  bici_estatica: "Bicicleta estática",
  "pesa-rusa": "Pesa rusa",
};

export const DISCIPLINE_LABELS: Record<Discipline, string> = {
  jump: "Jump",
  pilates: "Pilates",
  spinning: "Spinning",
};

export function disciplineExercises(d: Discipline): Exercise[] {
  return EXERCISES.filter((e) => e.discipline === d);
}

// ---------------------------------------------------------------------------
// Temporizador por ejercicio: se deriva de la prescripción que la persona
// ve en su rutina (series, repeticiones o segundos, y descanso entre
// series), para que el reloj marque justo lo recomendado para ese
// ejercicio. Sin prescripción (biblioteca) usa los valores por grupo.
export interface TimerSpec {
  sets: number;
  workSeconds: number;
  restSeconds: number;
}

export function timerSpecFor(ex: Exercise, prescriptionText?: string): TimerSpec {
  const text = prescriptionText ?? "";
  const setsMatch = text.match(/(\d+)\s*series/);
  const sets = setsMatch ? Number(setsMatch[1]) : 3;
  // Ejercicio por tiempo (plancha): "3 series de 45 segundos".
  const holdMatch = text.match(/series de (\d+)\s*segundos/);
  if (ex.id === "plancha" || ex.id === "plancha-lateral" || holdMatch) {
    return { sets, workSeconds: holdMatch ? Number(holdMatch[1]) : 40, restSeconds: 30 };
  }
  const restMatch = text.match(/(\d+)\s*s de descanso/);
  const restSeconds = restMatch ? Number(restMatch[1]) : 60;
  // Repeticiones: se estima el trabajo a ~3 s por repetición (el tope del
  // rango), para que el reloj acompañe la serie completa.
  const repsMatch = text.match(/(\d+)\s*[–-]\s*(\d+)\s*repeticiones/) ?? text.match(/(\d+)\s*repeticiones/);
  let workSeconds = 40;
  if (repsMatch) {
    const top = Number(repsMatch[2] ?? repsMatch[1]);
    if (Number.isFinite(top) && top > 0) workSeconds = top * 3;
  }
  return { sets, workSeconds, restSeconds };
}

// ---------------------------------------------------------------------------
// Sección «Para mujeres»: TODOS sus ejercicios se demuestran con videos
// de mujeres. Este mapa trae el video de mujeres de cada ejercicio de la
// sección (los que ya lo tenían en la parte general lo reutilizan) y la
// vista de mujeres sustituye el video del ejercicio por el de aquí.
// La mayoría son grabaciones reales con licencia libre de una mujer
// demostrando el ejercicio, guardadas en la app. Las flexiones, el hip
// thrust, la plancha lateral, la sentadilla búlgara, el peso muerto a
// una pierna, el peso muerto rumano, las elevaciones laterales y las
// zancadas entran con video real de YouTube embebido (campo `youtube`,
// con su crédito): se reproducen desde YouTube, no están descargados.
// Desde 2026-12-05 esos videos de YouTube son de mujeres haciendo el
// ejercicio EN UNA CASA, igual que en la sección general.
export interface WomenVideo {
  video?: string;
  gif?: string;
  youtube?: YoutubeVideo;
  credit: string;
  note?: string;
}

export const WOMEN_VIDEOS: Record<string, WomenVideo> = {
  "press-banca-mancuernas": {
    video: vMujeresPressMancuernas,
    gif: gMujeresPressMancuernas,
    credit: "Video: una mujer hace press de banca con mancuernas · CC BY-SA 4.0 (Wikimedia Commons)",
  },
  "remo-barra": {
    video: vMujeresRemoBarra,
    gif: gMujeresRemoBarra,
    credit: "Video: una mujer hace remo con barra · FitnessScape, CC BY 3.0 (Wikimedia Commons)",
  },
  superman: {
    video: vMujeresSuperman,
    gif: gMujeresSuperman,
    credit: "Video: una mujer demuestra el superman · Go4Life / NIA, dominio público (Wikimedia Commons)",
  },
  "sentadilla-corporal": {
    video: vMujeresSentadilla,
    gif: gMujeresSentadilla,
    credit: "Video: una mujer hace la sentadilla con peso corporal · Go4Life / NIA, dominio público (Wikimedia Commons)",
  },
  zancadas: {
    youtube: {
      id: "MxfTNXSFiYI",
      title: "Forward Lunges Exercise Demonstration",
      credit: "Video de YouTube · MedStar Health — una mujer hace zancadas. Se ve desde YouTube, no está descargado.",
    },
    // GIF: Pexels 4488004, olia danilevich — mujer haciendo zancadas hacia adelante en sala (4 s).
    gif: gMujeresZancadasCasa,
    credit: "Video de YouTube · MedStar Health — zancadas.",
  },
  "curl-biceps": {
    video: vMujeresCurl,
    gif: gMujeresCurl,
    credit: "Video: una mujer hace curl de bíceps · Go4Life / NIA, dominio público (Wikimedia Commons)",
  },
  abdominales: {
    video: vMujeresAbdominales,
    gif: gMujeresAbdominales,
    credit: "Video: una mujer hace abdominales · Go4Life / NIA, dominio público (Wikimedia Commons)",
  },
  "press-hombros": {
    video: vMujeresPressHombros,
    gif: gMujeresPressHombros,
    credit: "Video: una mujer hace press de hombros con mancuernas · Go4Life / NIA, dominio público (Wikimedia Commons)",
  },
  "peso-muerto": {
    video: vMujeresPesoMuerto,
    gif: gMujeresPesoMuerto,
    credit: "Video: una mujer hace peso muerto · U.S. Army (ACFT), dominio público (Wikimedia Commons)",
    note: "La demostración usa la barra hexagonal del ACFT; el patrón de bisagra de cadera es el mismo del peso muerto.",
  },
  "peso-muerto-rumano": {
    youtube: {
      id: "5WxMW-Fu5KU",
      title: "How to do a Dumbbell RDL / Romanian Deadlift",
      credit: "Video de YouTube · Denvyr | Tall Girl Nutritionist — una mujer hace el peso muerto rumano con mancuernas. Se ve desde YouTube, no está descargado.",
    },
    credit: "Video de YouTube · Denvyr | Tall Girl Nutritionist — peso muerto rumano con mancuernas.",
  },
  "puente-gluteo": {
    video: vMujeresPuenteGluteo,
    gif: gMujeresPuenteGluteo,
    credit: "Video: una mujer hace el puente de glúteo · Shim Euddeum (Minus Life), CC BY 3.0 (Wikimedia Commons)",
  },
  "elevaciones-laterales": {
    youtube: {
      id: "DmYr7yuF3z0",
      title: "HOW TO: Lateral Raise with Dumbbell for women",
      credit: "Video de YouTube · Isadora Gama — una mujer hace elevaciones laterales con mancuernas. Se ve desde YouTube, no está descargado.",
    },
    credit: "Video de YouTube · Isadora Gama — elevaciones laterales con mancuernas.",
  },
  flexiones: {
    youtube: {
      id: "P3D2PPMYWjk",
      title: "Learn How To Do a Push-Up",
      credit: "Video de YouTube · Kayla Itsines — una mujer demuestra las flexiones. Se ve desde YouTube, no está descargado.",
    },
    credit: "Video de YouTube · Kayla Itsines — flexiones demostradas por una mujer.",
  },
  "hip-thrust": {
    youtube: {
      id: "Zp26q4BY5HE",
      title: "How To Do a Barbell Hip Thrust",
      credit: "Video de YouTube · Girls Gone Strong — una mujer hace el hip thrust con barra. Se ve desde YouTube, no está descargado.",
    },
    credit: "Video de YouTube · Girls Gone Strong — hip thrust con barra.",
  },
  "plancha-lateral": {
    youtube: {
      id: "dXjPVVEnKtQ",
      title: "Home Workout - Side Plank",
      credit: "Video de YouTube · Holly Joi Rigsby — se reproduce desde YouTube, no está descargado en la app.",
    },
    credit: "Video de YouTube · Holly Joi Rigsby — plancha lateral.",
  },
  "sentadilla-bulgara": {
    youtube: {
      id: "2Y6zutSm1AA",
      title: "Bulgarian Split Squat at Home",
      credit: "Video de YouTube · Get Strong with Emily — se reproduce desde YouTube, no está descargado en la app.",
    },
    credit: "Video de YouTube · Get Strong with Emily — sentadilla búlgara.",
  },
  "peso-muerto-una-pierna": {
    youtube: {
      id: "2gUgirfka7c",
      title: "Single-Leg Deadlift",
      credit: "Video de YouTube · Rachel Meyer — se reproduce desde YouTube, no está descargado en la app.",
    },
    credit: "Video de YouTube · Rachel Meyer — peso muerto a una pierna.",
  },
  "sentadilla-frontal-pesa-rusa": {
    // Video de Salvador (2026-12-06): mujer de negro haciendo la
    // sentadilla frontal con la pesa rusa pegada al pecho, fondo
    // blanco. Transcodificado de HEVC a H.264 para que se vea en
    // Android; archivo local en client/public/videos/ (se ve sin
    // internet, mismo patrón que las fotos de recetas).
    video: "/videos/sentadilla-frontal-pesa-rusa.mp4",
    credit: "Video: una mujer hace la sentadilla frontal con pesa rusa · video enviado por Salvador",
  },

  // Nuevos 2026-12-06: videos demostrados por una mujer.
  "aperturas-inclinadas-mancuernas": {
    youtube: {
      id: "U6brZJ0NCIo",
      title: "Dumbbell Incline Chest Fly",
      credit: "Video de YouTube · Women's Strength Nation by Holly Perkins — una mujer hace aperturas inclinadas con mancuernas. Se ve desde YouTube, no está descargado.",
    },
    credit: "Video de YouTube · Women's Strength Nation by Holly Perkins — aperturas inclinadas con mancuernas.",
  },
  "flexiones-declinadas": {
    youtube: {
      id: "OjPfLfLsw3c",
      title: "How to Do：DECLINE PUSH-UPS",
      credit: "Video de YouTube · Leap Fitness — una mujer hace flexiones declinadas. Se ve desde YouTube, no está descargado. PENDIENTE: el video es en estudio, no en casa.",
    },
    credit: "Video de YouTube · Leap Fitness — flexiones declinadas.",
  },
  "jalon-pecho-polea": {
    video: "/videos/jalon-pecho-polea.mp4",
    credit: "Video: una mujer hace jalón al pecho en polea · Mixkit (licencia libre)",
  },
  "apertura-inversa-mancuernas": {
    youtube: {
      id: "zlfisQZSxU0",
      title: "Reverse Dumbbell Fly",
      credit: "Video de YouTube · Women's Strength Nation by Holly Perkins — una mujer hace apertura inversa con mancuernas. Se ve desde YouTube, no está descargado. PENDIENTE: el video es en gimnasio, no en casa.",
    },
    credit: "Video de YouTube · Women's Strength Nation by Holly Perkins — apertura inversa con mancuernas.",
  },
  "zancada-inversa": {
    youtube: {
      id: "j6uNZ2hx4X4",
      title: "Bodyweight Reverse Lunge | How to Perform and Form Cues | 12REPS",
      credit: "Video de YouTube · 12REPS — se reproduce desde YouTube, no está descargado en la app. PENDIENTE: el video es en gimnasio o estudio, no en casa.",
    },
    credit: "Video de YouTube · 12REPS — zancada inversa.",
  },
  "zancada-lateral": {
    youtube: {
      id: "u_xtYxMEfoQ",
      title: "Side Lunge Tutorial - Proper Form and Technique",
      credit: "Video de YouTube · Runna — se reproduce desde YouTube, no está descargado en la app. PENDIENTE: el video es en gimnasio o estudio, no en casa.",
    },
    credit: "Video de YouTube · Runna — zancada lateral.",
  },
  "zancada-reverencia": {
    youtube: {
      id: "Qmj9i5ESWh8",
      title: "How to do a curtsy squat to tone your glutes, with Megan Roup",
      credit: "Video de YouTube · Well+Good — se reproduce desde YouTube, no está descargado en la app. PENDIENTE: el video es en gimnasio o estudio, no en casa.",
    },
    credit: "Video de YouTube · Well+Good — zancada de reverencia.",
  },
  "sentadilla-sumo-mancuerna": {
    youtube: {
      id: "Sq88Uw0roVU",
      title: "How to Do a Sumo Squat With Dumbbells With Lita Lewis",
      credit: "Video de YouTube · Openfit on BODi — se reproduce desde YouTube, no está descargado en la app. PENDIENTE: el video es en gimnasio o estudio, no en casa.",
    },
    credit: "Video de YouTube · Openfit on BODi — sentadilla sumo con mancuerna.",
  },
  "sentadilla-mancuernas": {
    youtube: {
      id: "R7iGFo0Y498",
      title: "How to Do a Dumbbell Squat With Lita Lewis",
      credit: "Video de YouTube · Openfit on BODi — se reproduce desde YouTube, no está descargado en la app. PENDIENTE: el video es en gimnasio o estudio, no en casa.",
    },
    credit: "Video de YouTube · Openfit on BODi — sentadilla con mancuernas.",
  },
  "step-up-cajon": {
    youtube: {
      id: "kkg0acmHXDI",
      title: "Step-Up - How to Do a Proper Step-Up",
      credit: "Video de YouTube · Girls Gone Strong — se reproduce desde YouTube, no está descargado en la app. PENDIENTE: el video es en gimnasio o estudio, no en casa.",
    },
    credit: "Video de YouTube · Girls Gone Strong — step-up.",
  },
  "puente-gluteo-una-pierna": {
    youtube: {
      id: "nat5dN0Kuao",
      title: "How To Do The Single-Leg Glute Bridge Like a Pro | Katie Callaway",
      credit: "Video de YouTube · Onnit — se reproduce desde YouTube, no está descargado en la app. PENDIENTE: el video es en gimnasio o estudio, no en casa.",
    },
    credit: "Video de YouTube · Onnit — puente de glúteo a una pierna.",
  },
  "patada-gluteo-polea": {
    youtube: {
      id: "h6Dyw03t2qE",
      title: "Elevate Your Booty Game: Cable Kickback Tutorial for Maximum Glute Activation!",
      credit: "Video de YouTube · Anita Herbert — se reproduce desde YouTube, no está descargado en la app.",
    },
    credit: "Video de YouTube · Anita Herbert — patada de glúteo en polea.",
  },
  "caminata-lateral-banda": {
    youtube: {
      id: "vvBdxE0ybnY",
      title: "LATERAL BAND WALK (vertical vs positive shin) | Annie Miller",
      credit: "Video de YouTube · Annie Miller — se reproduce desde YouTube, no está descargado en la app.",
    },
    credit: "Video de YouTube · Annie Miller — caminata lateral con banda.",
  },
  "patada-burro": {
    youtube: {
      id: "Niwu60pFrNg",
      title: "The TRUTH About Donkey Kicks (Why You Aren't Feeling It)",
      credit: "Video de YouTube · Redefining Strength — se reproduce desde YouTube, no está descargado en la app. PENDIENTE: el video es en gimnasio o estudio, no en casa.",
    },
    credit: "Video de YouTube · Redefining Strength — patada de burro.",
  },
  "abdominales-bicicleta": {
    video: "/videos/abdominales-bicicleta.mp4",
    credit: "Video: ROMAN ODINTSOV (Pexels) · Licencia libre",
  },
  "abdominales-en-v": {
    video: "/videos/abdominales-en-v.mp4",
    credit: "Video: Aliaksei Masiukevich (Pexels) · Licencia libre",
    note: "En el video hace la variante alterna: sube el torso con una pierna estirada a la vez.",
  },
  "bird-dog": {
    youtube: {
      id: "haljYutC2Vw",
      title: "How To Properly Do A Bird Dog with Hold - Strength and Posture Exercises",
      credit: "Video de YouTube · Wellen — una mujer hace el bird dog en casa. Se ve desde YouTube, no está descargado.",
    },
    credit: "Video de YouTube · Wellen — bird dog en casa.",
  },
  "crunch-inverso": {
    youtube: {
      id: "yH-oSzE5_g0",
      title: "How to do a Reverse Crunch | The Right Way",
      credit: "Video de YouTube · Well+Good — una mujer hace el crunch inverso en casa. Se ve desde YouTube, no está descargado.",
    },
    credit: "Video de YouTube · Well+Good — crunch inverso en casa.",
  },
  "dead-bug": {
    youtube: {
      id: "GbSC02oU3To",
      title: "How to Do a Dead Bug: A Guide from Physical Therapists",
      credit: "Video de YouTube · Hinge Health — una mujer hace el dead bug en casa. Se ve desde YouTube, no está descargado.",
    },
    credit: "Video de YouTube · Hinge Health — dead bug en casa.",
  },
  "escaladores": {
    youtube: {
      id: "cnyTQDSE884",
      title: "How to Do Mountain Climbers | The Right Way",
      credit: "Video de YouTube · Well+Good — una mujer hace los escaladores. Se ve desde YouTube, no está descargado. PENDIENTE: el video es en gimnasio o estudio, no en casa.",
    },
    credit: "Video de YouTube · Well+Good — escaladores.",
  },
  "giros-rusos": {
    video: "/videos/giros-rusos.mp4",
    credit: "Video: shaand jiafitness (Pexels) · Licencia libre",
    note: "En el video usa un balón medicinal ligero; también se puede hacer sin peso, girando el torso igual.",
  },
  "plancha-toque-hombro": {
    youtube: {
      id: "gKA5LBy7WAI",
      title: "How To Properly Do a Plank with Shoulder Taps - Strength Exercises",
      credit: "Video de YouTube · Wellen — una mujer hace la plancha con toque de hombro en casa. Se ve desde YouTube, no está descargado.",
    },
    credit: "Video de YouTube · Wellen — plancha con toque de hombro en casa.",
  },
};

export const WOMEN_EXERCISE_IDS: string[] = Object.keys(WOMEN_VIDEOS);

// El ejercicio con su video de mujeres (para la sección de mujeres).
export function womenExercise(ex: Exercise): Exercise {
  const w = WOMEN_VIDEOS[ex.id];
  if (!w) return ex;
  if (w.youtube) {
    return {
      ...ex,
      video: null,
      youtube: w.youtube,
      // Si la sección de Mujeres tiene GIF propio (hecho de video libre
      // en casa), se conserva aunque el video sea de YouTube: el GIF es
      // archivo local y se ve sin internet.
      gif: w.gif ?? undefined,
      videoCredit: w.credit,
      videoNote: w.note,
    };
  }
  return {
    ...ex,
    video: w.video ?? ex.video,
    youtube: undefined,
    gif: w.gif ?? ex.gif,
    videoCredit: w.credit,
    videoNote: w.note,
  };
}
