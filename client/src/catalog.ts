// Catálogo de ejercicios y el generador determinista de la rutina semanal
// a partir del perfil guardado.
//
// Videos: NINGÚN ejercicio se queda sin video real.
// - La mayoría son archivos guardados dentro de la app
//   (client/src/assets/videos): grabaciones REALES con licencia libre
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
import vSentadillaBarra from "./assets/videos/sentadilla-barra.mp4";
import {
  LEVEL_HOLD_SECONDS,
  LEVEL_SERIES,
  levelPrescription,
  normalizeLevel,
  type Level,
  type RoutineGoal,
} from "./levels";
import gSentadillaBarra from "./gifs/sentadilla-barra.gif";
import vPesoMuerto from "./assets/videos/peso-muerto.mp4";
import gPesoMuerto from "./gifs/peso-muerto.gif";
import vPlancha from "./assets/videos/plancha.mp4";
import gPlancha from "./gifs/plancha.gif";
import vPuenteGluteo from "./assets/videos/puente-gluteo.mp4";
import gPuenteGluteo from "./gifs/puente-gluteo.gif";
import vDominadas from "./assets/videos/dominadas.mp4";
import gDominadas from "./gifs/dominadas.gif";
import vMujeresPesoMuerto from "./assets/videos/mujeres-peso-muerto.mp4";
import gMujeresPesoMuerto from "./gifs/mujeres-peso-muerto.gif";
import vMujeresPressHombros from "./assets/videos/mujeres-press-hombros.mp4";
import gMujeresPressHombros from "./gifs/mujeres-press-hombros.gif";
import vMujeresRemoBarra from "./assets/videos/mujeres-remo-barra.mp4";
import gMujeresRemoBarra from "./gifs/mujeres-remo-barra.gif";
import vMujeresPressMancuernas from "./assets/videos/mujeres-press-mancuernas.mp4";
import gMujeresPressMancuernas from "./gifs/mujeres-press-mancuernas.gif";
import vMujeresSentadilla from "./assets/videos/mujeres-sentadilla-corporal.mp4";
import gMujeresSentadilla from "./gifs/mujeres-sentadilla-corporal.gif";
import vMujeresCurl from "./assets/videos/mujeres-curl-biceps.mp4";
import gMujeresCurl from "./gifs/mujeres-curl-biceps.gif";
import vMujeresSuperman from "./assets/videos/mujeres-superman.mp4";
import gMujeresSuperman from "./gifs/mujeres-superman.gif";
import vMujeresAbdominales from "./assets/videos/mujeres-abdominales.mp4";
import gMujeresAbdominales from "./gifs/mujeres-abdominales.gif";
import vMujeresPuenteGluteo from "./assets/videos/mujeres-puente-gluteo.mp4";
import gMujeresPuenteGluteo from "./gifs/mujeres-puente-gluteo.gif";
import vPilatesCien from "./assets/videos/pilates-cien.mp4";
import gPilatesCien from "./gifs/pilates-cien.gif";
import vPilatesRollup from "./assets/videos/pilates-rollup.mp4";
import gPilatesRollup from "./gifs/pilates-rollup.gif";
import vSpinningSentado from "./assets/videos/spinning-sentado.mp4";
import gSpinningSentado from "./gifs/spinning-sentado.gif";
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
  | "pesa-rusa";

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
      "Apoya la barra sobre los trapecios (parte alta de la espalda) y separa los pies al ancho de los hombros, puntas ligeramente hacia afuera.",
      "Respira hondo, aprieta el abdomen y retrae las escápulas.",
      "Baja flexionando cadera y rodillas hasta que los muslos queden paralelos al suelo, con los talones pegados al piso.",
      "Empuja hacia arriba con los talones mientras exhalas, manteniendo la espalda con su curvatura natural.",
    ],
    commonError: "Dejar que las rodillas se metan hacia adentro al subir; deben seguir la línea de las puntas de los pies.",
  },
  {
    id: "sentadilla-corporal",
    name: "Sentadilla con peso corporal",
    group: "Piernas",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    // GIF: Pexels 8026939, MART PRODUCTION — hombre haciendo sentadillas con peso corporal en sala (2,5 s, ciclo completo).
    gif: gSentadillaCorporalCasa,
    youtube: {
      id: "YaXPRqUwItQ",
      title: "How To Do Perfect SQUAT | FITNESS SPECIAL | SQUATS For Beginners | WORKOUT VIDEO",
      credit: "Video de YouTube · Mind Body Soul — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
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
      "Pies al ancho de los hombros, puntas ligeramente hacia afuera, y aprieta el abdomen como si te fueras a reír y alguien te fuera a empujar.",
      "Baja llevando la cadera hacia atrás y abajo, con el pecho erguido y la pesa rusa siempre pegada al pecho.",
      "Baja hasta que los muslos queden paralelos al suelo (o hasta donde puedas sin despegar los talones) y sube empujando con todo el pie.",
    ],
    commonError: "Dejar que la pesa rusa se aleje del pecho o que el pecho se caiga hacia adelante al bajar; si pasa, baja menos y mantén los codos pegados al cuerpo.",
  },
  {
    id: "flexiones",
    name: "Flexiones de pecho",
    group: "Pecho",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    // GIF: Pexels 8171391, Kampus Production — hombre haciendo flexiones en casa (7 s).
    gif: gFlexionesCasa,
    youtube: {
      id: "Z_hiercQwbg",
      title: "Konkura.com Living Room Fitness: Regular Push-ups",
      credit: "Video de YouTube · Konkura1 — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Pectorales, deltoides anterior, tríceps y core",
    steps: [
      "Manos un poco más abiertas que los hombros y cuerpo en línea recta de la cabeza a los talones.",
      "Aprieta abdomen y glúteos para que la cadera no se hunda.",
      "Baja inhalando, con los codos a unos 45° del cuerpo, hasta que el pecho casi toque el suelo.",
      "Empuja el suelo exhalando hasta estirar los brazos sin bloquear los codos de golpe.",
    ],
    commonError: "Abrir los codos a 90° como una T: carga el hombro y resta trabajo al pecho. Si cuesta, apoya las rodillas.",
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
      "Flexiona un poco las rodillas e inclina el torso hacia adelante con la espalda recta, casi paralela al suelo.",
      "Tira de la barra hacia el abdomen apretando los omóplatos al final.",
      "Baja la barra de forma controlada hasta estirar los brazos.",
    ],
    commonError: "Incorporarte con impulso para mover más peso; el torso debe quedarse quieto y tira la espalda, no el balanceo.",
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
      "Tira de la mancuerna hacia la cadera flexionando solo el codo, hasta que apunte al techo.",
      "Baja despacio hasta estirar el brazo y repite; luego cambia de lado.",
    ],
    commonError: "Subir la mancuerna en vertical hacia el pecho: así trabaja el bíceps y no el dorsal. El recorrido va hacia la cadera.",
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
      "Agarra la barra, pecho erguido, espalda recta y abdomen contraído.",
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
    video: null,
    youtube: {
      id: "rO_iEImwHyo",
      title: "How to do the SEATED DUMBBELL SHOULDER PRESS! | 2 Minute Tutorial",
      credit: "Video de YouTube · Max Euceda — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Deltoides y tríceps",
    steps: [
      "Sentado en un banco con respaldo a 90°, mancuernas a la altura de los hombros y palmas hacia adelante.",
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
    place: "ambos",
    equipment: ["mancuernas"],
    video: null,
    // GIF: Pexels 4259088, Michelangelo Buonarroti — hombre sentado haciendo curl de bíceps con mancuerna en sala, un brazo a la vez.
    gif: gCurlBicepsCasa,
    youtube: {
      id: "XE_pHwbst04",
      title: "Bicep Curls — (DUMBBELL FORM & TECHNIQUE)",
      credit: "Video de YouTube · Fit Father Project - Fitness For Busy Fathers — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Bíceps braquial",
    steps: [
      "De pie o sentado, mancuernas a los lados con las palmas hacia adelante.",
      "Codos pegados al cuerpo y quietos durante todo el movimiento.",
      "Flexiona los codos y sube las mancuernas hasta contraer fuerte el bíceps.",
      "Aguanta 1 segundo arriba y baja despacio hasta estirar el brazo.",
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
      id: "VffCrFKZW04",
      title: "Plancha Antebrazo",
      credit: "Video de YouTube · Almost Lic. Rwaffoo — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Core completo: abdomen, lumbares y glúteos",
    steps: [
      "Apoya los antebrazos en el suelo, codos bajo los hombros, y las puntas de los pies.",
      "Cuerpo en línea recta: cuello alineado con la espalda, sin subir ni hundir la cadera.",
      "Aprieta abdomen y glúteos y respira con normalidad.",
      "Mantén la posición el tiempo indicado; si la cadera se hunde, descansa.",
    ],
    commonError: "Dejar caer la cadera o levantarla como tienda de campaña; la línea recta es lo que hace trabajar al core.",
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
      "Baja en vertical hasta que ambas rodillas formen unos 90°; la rodilla trasera casi toca el suelo.",
      "Empuja con el pie delantero para volver y alterna las piernas.",
    ],
    commonError: "Que la rodilla delantera se vaya hacia adentro o pase muy por delante del pie; el descenso es vertical, como un elevador.",
  },
  {
    id: "puente-gluteo",
    name: "Puente de glúteo",
    group: "Glúteos",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "oDXM-a-gBt8",
      title: "Ejercicio del PUENTE (fortalecimiento glúteo e isquiotibial)",
      credit: "Video de YouTube · Móveo Fisioterapia y Pilates — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Glúteo mayor e isquiotibiales",
    steps: [
      "Boca arriba, rodillas flexionadas y pies apoyados cerca de los glúteos.",
      "Empuja con los talones y eleva la cadera apretando fuerte los glúteos.",
      "Arriba, el cuerpo forma una línea de las rodillas a los hombros; aguanta 1–2 segundos.",
      "Baja despacio sin apoyar del todo y repite. Con banda sobre las rodillas, empuja las rodillas hacia afuera.",
    ],
    commonError: "Arquear la espalda baja arriba; la fuerza sale del glúteo, con la pelvis ligeramente metida.",
  },
  {
    id: "hip-thrust",
    name: "Hip thrust",
    group: "Glúteos",
    place: "gym",
    equipment: ["barra", "banco"],
    video: null,
    youtube: {
      id: "SEdqd1n0cvg",
      title: "How To: Hip Thrust",
      credit: "Video de YouTube · ScottHermanFitness — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    videoNote: "Video real reproducido desde YouTube (necesita internet): no está descargado en la app.",
    muscles: "Glúteo mayor, core e isquiotibiales",
    steps: [
      "Apoya la parte alta de la espalda en un banco y la barra sobre la pelvis (con almohadilla).",
      "Pies al ancho de las caderas, rodillas flexionadas a unos 90°.",
      "Eleva la cadera hasta que muslos y torso formen una línea, apretando los glúteos 2 segundos arriba.",
      "Baja con control sin dejar caer la cadera de golpe.",
    ],
    commonError: "Hiperextender la espalda arriba en lugar de terminar con la pelvis metida y el glúteo apretado.",
  },
  {
    id: "lagartijas-diamante",
    name: "Lagartijas diamante",
    group: "Brazos",
    place: "ambos",
    equipment: ["ninguno"],
    video: null,
    youtube: {
      id: "NL0MF6SPfa0",
      title: "Lagartijas diamante (pecho)",
      credit: "Video de YouTube · SPORTI-P MX | CASA WELLNESS — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Tríceps, antebrazos y pecho",
    steps: [
      "Sobre un tapete, coloca las manos juntas bajo el centro del pecho, uniendo pulgares e índices para formar un diamante.",
      "Estira las piernas hacia atrás y deja el cuerpo en línea recta de la cabeza a los talones, con el abdomen apretado.",
      "Baja el pecho hacia las manos manteniendo los codos pegados a las costillas, apuntando hacia atrás y no hacia los lados.",
      "Empuja el suelo hasta estirar los brazos, concentrando el esfuerzo en los tríceps. Si cuesta, apoya las rodillas.",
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
    video: null,
    // GIF: Mixkit 5048 «Young man doing push-ups on the floor» — hombre con las manos bien abiertas, en casa.
    gif: gLagartijasAbiertasCasa,
    youtube: {
      id: "aC7IXYtLC64",
      title: "Flexiones abiertas - ejercicios para pecho",
      credit: "Video de YouTube · Ejercicios en Casa — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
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
      "Baja despacio hasta estirar los brazos. Si aún no sale una, usa banda elástica o haz dominadas negativas (bajar lento).",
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
    video: null,
    // GIF: Pexels 4259000 «Man Doing Sit Ups», Michelangelo Buonarroti — hombre haciendo abdominales en sala (1,9 s: se recortó para no mostrar a la pareja que le sujeta los pies).
    gif: gAbdominalesCasa,
    youtube: {
      id: "5ER5Of4MOPI",
      title: "HOW TO DO CRUNCHES | Perfect Crunch FOR BEGINNERS | Best ABS Exercises | FITNESS SPECIAL | WORKOUT",
      credit: "Video de YouTube · Mind Body Soul — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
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
      "Coloca dos sillas firmes, una a cada lado de tu cuerpo, y apoya una mano en el asiento de cada silla, con los dedos hacia adelante y los brazos estirados.",
      "Estira las piernas al frente con los pies apoyados en el suelo; el cuerpo queda suspendido entre las dos sillas, sostenido solo por las manos y los pies.",
      "Baja el cuerpo flexionando los codos, llevándolos hacia atrás, hasta que los brazos queden cerca de los 90°.",
      "Empuja con las manos hasta estirar los brazos de nuevo, concentrando el esfuerzo en los tríceps, y repite sin apoyarte en ningún asiento.",
    ],
    commonError: "Dejar que los codos se abran hacia los lados o encoger los hombros hacia las orejas; los codos bajan hacia atrás, pegados al cuerpo, y los hombros van abajo y atrás.",
  },
  {
    id: "elevaciones-laterales",
    name: "Elevaciones laterales con mancuernas",
    group: "Hombros",
    place: "ambos",
    equipment: ["mancuernas"],
    video: null,
    youtube: {
      id: "PzsMitRdI_8",
      title: "How to do the DUMBBELL LATERAL RAISE! | 2 Minute Tutorial",
      credit: "Video de YouTube · Max Euceda — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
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
      "Aprieta el abdomen y los oblicuos y respira con normalidad, sin dejar caer la cadera.",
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
      "Con el torso recto, baja flexionando la rodilla delantera hasta que el muslo quede cerca de paralelo al suelo.",
      "La rodilla delantera sigue la línea del pie y el peso va en el talón y el centro del pie delantero.",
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
      id: "fkej6PUmvmc",
      title: "Tutorial del peso muerto con una sola pierna",
      credit: "Video de YouTube · Runna — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Isquiotibiales, glúteos y equilibrio",
    steps: [
      "De pie sobre una pierna, con la rodilla apenas flexionada y el abdomen apretado; puedes apoyar una mano en una pared o silla al principio.",
      "Inclina el torso hacia adelante desde la cadera mientras la pierna libre se extiende hacia atrás, como una balanza.",
      "Baja hasta sentir la tensión detrás del muslo de apoyo, con la espalda recta y la cadera nivelada.",
      "Vuelve a la posición inicial empujando la cadera hacia adelante y apretando el glúteo; repite y cambia de pierna.",
    ],
    commonError: "Girar la cadera hacia el lado de la pierna libre o redondear la espalda; la cadera se queda mirando al suelo y el movimiento nace de la bisagra de cadera.",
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
      id: "Jivz6fTsS5Q",
      start: 41,
      title: "Trampolín para principiantes: 5 ejercicios básicos de Power Jump",
      credit: "Video de YouTube · Power Jump en casa — abre en el rebote básico (0:41). Se ve desde YouTube, no está descargado.",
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
      id: "gFquiz3zZ54",
      start: 402,
      title: "Rutina de Jumping Fitness en mini trampolín para principiantes",
      credit: "Video de YouTube · Ready Girl (Ivy) — abre en el bloque de payasos, abro y cierro (6:42). Se ve desde YouTube, no está descargado.",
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
      id: "gFquiz3zZ54",
      start: 595,
      title: "Rutina de Jumping Fitness en mini trampolín para principiantes",
      credit: "Video de YouTube · Ready Girl (Ivy) — abre en el bloque «bajo» de sentadilla (9:55). Se ve desde YouTube, no está descargado.",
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
      "Boca arriba, eleva las piernas en posición de mesa (rodillas a 90°) o estiradas en diagonal si ya tienes fuerza.",
      "Despega la cabeza y los hombros del suelo mirando hacia el ombligo, con los brazos estirados a los lados, flotando junto a las caderas.",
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
      "Inhala y sube los brazos hacia el techo; exhala y despega la cabeza, los hombros y la espalda vértebra a vértebra.",
      "Sigue enrollándote hacia adelante hasta llegar con las manos hacia los pies, con la espalda redondeada como una C.",
      "Vuelve bajando igual de despacio, vértebra a vértebra, hasta apoyar toda la espalda en el suelo.",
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
    videoNote: "En el video de YouTube: con las manos tras la cabeza, gira el torso llevando el codo hacia la rodilla contraria mientras estiras la otra pierna, alternando los lados como si pedalearas.",
    muscles: "Oblicuos y recto abdominal",
    steps: [
      "Boca arriba, manos detrás de la cabeza sin jalarla, y piernas en posición de mesa (rodillas a 90°).",
      "Despega la cabeza y los hombros y gira el torso llevando un codo hacia la rodilla contraria, estirando la otra pierna en diagonal.",
      "Cambia de lado con control, como pedaleando en el aire, exhalando en cada giro.",
      "El codo no busca la rodilla: es el torso el que gira, con el abdomen apretado y la espalda baja en el suelo.",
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
    video: vPlancha,
    gif: gPlancha,
    videoCredit: "Video: U.S. Navy · dominio público (Wikimedia Commons)",
    videoNote: "El video muestra la plancha clásica: en Pilates se mantiene igual, respirando con el patrón lateral (abriendo las costillas al inhalar) y alargando el cuerpo en dos direcciones.",
    muscles: "Core completo, hombros y glúteos",
    steps: [
      "Apoya los antebrazos (o las manos) bajo los hombros y estira las piernas, con el cuerpo en una línea recta.",
      "Imagina que alargas el cuerpo en dos direcciones: la coronilla hacia adelante y los talones hacia atrás.",
      "Respira abriendo las costillas hacia los lados, sin dejar caer la cadera ni subirla.",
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
    video: vSpinningSentado,
    gif: gSpinningSentado,
    videoCredit: "Video: clase real de ciclismo indoor · University of Edinburgh, CC BY-SA 3.0 (Wikimedia Commons)",
    muscles: "Cuádriceps, glúteos y corazón (cardio)",
    steps: [
      "Ajusta el asiento a la altura de tu cadera: al pedalear, la rodilla debe quedar apenas flexionada con el pedal abajo.",
      "Pedalea sentado con el torso inclinado unos 45°, la espalda recta y los hombros relajados; el peso va en el asiento, no en las manos.",
      "Mantén una cadencia constante de 80–100 revoluciones por minuto con resistencia media: debes poder respirar con esfuerzo.",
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
    video: null,
    youtube: {
      id: "cAaNLqprVXU",
      title: "Spinning workout Exercises - Standing Climb",
      credit: "Video de YouTube · CycleMasters — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    muscles: "Cuádriceps, glúteos, pantorrillas y core",
    steps: [
      "Sube la resistencia hasta notar una subida real: de pie con poca resistencia la pedaleada se descontrola.",
      "Levántate del asiento llevando la cadera apenas por encima y detrás de él, con el torso inclinado y las manos ligeras en el manillar.",
      "Pedalea con el peso en las piernas: la bicicleta se balancea apenas de lado a lado con cada pedaleada.",
      "Mantén la cadencia en 60–80 revoluciones por minuto y vuelve a sentarte para recuperar entre bloques.",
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
    video: null,
    youtube: {
      id: "JV2nqyGCaPE",
      title: "Quick Sprint Session! | 10 Minute Indoor Cycling Workout",
      credit: "Video de YouTube · GCN Training — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    videoNote: "Sesión de 10 minutos de sprints sentados en bici estática: sigue los bloques de sprint y pedalea suave entre ellos.",
    muscles: "Piernas completas y corazón (cardio intenso)",
    steps: [
      "Calienta al menos 5 minutos con el pedaleo base antes del primer sprint.",
      "Baja la resistencia a media-baja y acelera la cadencia todo lo que puedas sin rebotar en el asiento (tope ~120 rpm).",
      "Mantén el sprint 20–30 segundos con el torso quieto y las manos firmes pero sin apretar el manillar.",
      "Recupera 1–2 minutos pedaleando suave y repite; termina con 5 minutos de pedaleo ligero.",
    ],
    commonError: "Rebotar en el asiento al acelerar: significa que la resistencia es muy baja o la cadencia demasiado alta para tu control.",
    discipline: "spinning",
  },
  {
    id: "spinning-recuperacion",
    name: "Recuperación activa",
    group: "Piernas",
    place: "ambos",
    equipment: ["bici_estatica"],
    video: null,
    youtube: {
      id: "SDW3aHr8xWw",
      title: "20 min Active Recovery Indoor Cycling Workout",
      credit: "Video de YouTube · Kaleigh Cohen Cycling — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    videoNote: "Sesión de 20 minutos de recuperación activa: pedaleo suave con resistencia mínima.",
    muscles: "Piernas (descarga) y vuelta a la calma",
    steps: [
      "Al terminar los bloques fuertes, baja la resistencia al mínimo sin dejar de pedalear.",
      "Pedalea suave a 70–80 revoluciones por minuto, soltando los hombros y respirando profundo.",
      "Mantén 3–5 minutos hasta que la respiración vuelva casi a la normalidad.",
      "Termina estirando cuádriceps, isquiotibiales y pantorrillas fuera de la bicicleta.",
    ],
    commonError: "Detener las piernas de golpe al terminar el esfuerzo; la recuperación activa evita mareos y ayuda a las piernas a descargar.",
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
    videoNote: "En el video de YouTube: en cada rebote sube una rodilla hacia el pecho, alternando las piernas, con el torso firme y aterrizando siempre en el centro de la lona.",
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
    videoNote: "El video muestra el puente de glúteo: en Pilates se hace igual pero subiendo y bajando vértebra a vértebra, despegando la espalda del suelo como si quitaras una calcomanía.",
    muscles: "Glúteos, abdomen profundo y movilidad de la columna",
    steps: [
      "Boca arriba, rodillas flexionadas, pies apoyados y brazos a los lados.",
      "Exhala y despega la pelvis y la espalda del suelo vértebra a vértebra, hasta formar una línea de rodillas a hombros.",
      "Inhala arriba, con los glúteos apretados y las costillas cerradas.",
      "Exhala y baja igual de despacio, apoyando una vértebra a la vez hasta la pelvis.",
    ],
    commonError: "Subir y bajar en bloque, como tabla; en Pilates el movimiento se articula vértebra a vértebra en los dos sentidos.",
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
    videoNote: "En Pilates la plancha lateral se mantiene con el brazo libre alargado hacia el techo y la respiración lateral marcada, sin dejar caer la cadera.",
    muscles: "Oblicuos, abdomen profundo y hombros",
    steps: [
      "De lado, apoya el antebrazo con el codo bajo el hombro y estira las piernas, un pie sobre el otro.",
      "Eleva la cadera hasta formar una línea recta y alarga el brazo libre hacia el techo.",
      "Respira abriendo las costillas hacia el lado de arriba, sin dejar caer la cadera.",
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
    video: null,
    youtube: {
      id: "hpRAEGb5R7I",
      title: "20 Minutes To Work On Your Cadence | GCN Indoor Cycling Session",
      credit: "Video de YouTube · GCN Training — se reproduce desde YouTube, no está descargado en la app.",
    },
    videoCredit: "",
    videoNote: "Sesión de 20 minutos de ejercicios de cadencia: sube el ritmo poco a poco como en el video.",
    muscles: "Piernas y corazón (resistencia)",
    steps: [
      "Empieza sentado a 80 revoluciones por minuto con resistencia media durante 2 minutos.",
      "Cada 2 minutos sube la cadencia unas 5 revoluciones, sin tocar la resistencia ni rebotar en el asiento.",
      "Llega hasta 105–110 revoluciones o hasta donde mantengas el torso quieto.",
      "Baja la cadencia poco a poco en orden inverso y termina con la recuperación activa.",
    ],
    commonError: "Rebotar en el asiento al subir la cadencia: es la señal de bajar un escalón y recuperar el control.",
    discipline: "spinning",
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
  if (ex.id === "plancha" || ex.id === "plancha-lateral") {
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
      id: "fydLSJlGx-0",
      title: "Lunges For Beginners - How To Do A Lunge Without Pain!",
      credit: "Video de YouTube · Jessica Valant — una mujer hace zancadas. Se ve desde YouTube, no está descargado.",
    },
    // GIF: Pexels 4488004, olia danilevich — mujer haciendo zancadas hacia adelante en sala (4 s).
    gif: gMujeresZancadasCasa,
    credit: "Video de YouTube · Jessica Valant — zancadas.",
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
      id: "agDWuhKjBu4",
      title: "How to do Romanian Deadlifts at Home",
      credit: "Video de YouTube · Ebuni Louise — una mujer hace el peso muerto rumano con mancuernas. Se ve desde YouTube, no está descargado.",
    },
    credit: "Video de YouTube · Ebuni Louise — peso muerto rumano con mancuernas.",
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
