// Modo exigente del guía: Marco exigente y Valeria exigente.
//
// El mismo guía de siempre (su voz no cambia), pero hablando
// grosero, sarcástico, con sátira y con humor negro para motivar:
// como un sargento que no te deja flojear y se burla de cada
// excusa. Las burlas son sobre el esfuerzo y el cuerpo (flojo,
// puerco, cerdo, obeso, aguada), nunca sobre quién es la persona.
// La técnica del ejercicio se lee igual que siempre, completa y
// bien; lo grosero son las frases que la envuelven.
//
// El modo se guarda en el teléfono (una sola opción para los dos
// guías: si prendes el exigente, tanto Marco como Valeria hablan
// así). Se lee al momento de hablar, así que el cambio aplica en
// cuanto se prende o se apaga, sin recargar la app, y en TODOS los
// ejercicios: con el modo prendido, el guía siempre lee la técnica
// en vivo con este tono (los clips grabados normales no se usan
// mientras el exigente está prendido).
//
// LOS INSULTOS SUBEN DE NIVEL: cada vez que el guía habla en modo
// exigente, el nivel sube. Nivel 1: grosero. Nivel 2: más grosero.
// Nivel 3: lo más grosero, con las frases que dictó Salvador.
// El nivel se reinicia cuando se prende el modo. En mujeres
// (Valeria) los insultos son más fuertes, como pidió Salvador.
//
// GRABADO: todas estas frases se graban en clips (ver
// scripts/build-frases-manifest.mjs y
// scripts/build-exigente-manifest.mjs) para que el guía suene
// también sin internet. Mientras un clip no exista, la frase se
// lee en vivo con la voz Gemini (necesita internet). Cada frase
// tiene su llave de clip: "<momento>|<guia>|<nivel>|<índice>".

export type GuiaId = "marco" | "valeria";
export type ExigenteNivel = 1 | 2 | 3;

const GUIA_EXIGENTE_KEY = "ejercicio-y-nutricion:guia-exigente";

export function isGuiaExigente(): boolean {
  try {
    return window.localStorage.getItem(GUIA_EXIGENTE_KEY) === "1";
  } catch {
    return false;
  }
}

export function setGuiaExigente(v: boolean): void {
  try {
    window.localStorage.setItem(GUIA_EXIGENTE_KEY, v ? "1" : "0");
  } catch {
    // Sin almacenamiento: el modo dura la visita.
  }
  if (v) resetExigenteNivel();
}

// Nivel de insultos de esta sesión: sube cada vez que el guía habla
// en modo exigente. 1: grosero. 2: más grosero. 3: lo más grosero.
let exigenteCount = 0;

export function resetExigenteNivel(): void {
  exigenteCount = 0;
}

export function exigenteNivelActual(): ExigenteNivel {
  if (exigenteCount < 3) return 1;
  if (exigenteCount < 6) return 2;
  return 3;
}

function pickLine(lines: string[]): { text: string; index: number } {
  const index = Math.floor(Math.random() * lines.length);
  return { text: lines[index]!, index };
}

export interface ExigenteFrase {
  text: string;
  nivel: ExigenteNivel;
  // Llave del clip grabado de esta frase, o null si no se graba.
  clipKey: string;
}

function pickFrase(
  momento: string,
  guia: GuiaId,
  lines: Record<GuiaId, Record<ExigenteNivel, string[]>>,
): ExigenteFrase {
  const nivel = exigenteNivelActual();
  exigenteCount++;
  const { text, index } = pickLine(lines[guia][nivel]);
  return { text, nivel, clipKey: `${momento}|${guia}|${nivel}|${index}` };
}

// Al terminar el descanso entre series: grosero, sarcástico y con
// sátira, y a la siguiente serie sin excusas.
const DESCANSO: Record<GuiaId, Record<ExigenteNivel, string[]>> = {
  marco: {
    1: [
      "¡Ya basta de descansar, flojo! ¡Que esto no es un spa!",
      "¡Muévete, que el descanso se acabó y tú sigues ahí parado!",
      "¿Te cansaste? ¡Qué vergüenza! ¡Otra serie, ahora mismo!",
      "¡Deja de respirar como si hubieras corrido un maratón y dale!",
      "¡Vamos, tortuga! ¡El descanso terminó, a trabajar!",
      "¿Vas a llorar o vas a entrenar? ¡Siguiente ejercicio!",
    ],
    2: [
      "¡Puerco marrano! ¡El descanso se acabó, a trabajar!",
      "¡Cerdo! ¿Descansando otra vez? ¡Que no hiciste nada!",
      "¡Por eso estás como estás, cerdo! ¡Muévete!",
      "¡Quieres verte bien pero no vales verga para entrenar!",
      "¡Deja de jadear como marrano y dale!",
    ],
    3: [
      "¡Calienta y haz ejercicio, puto obeso de mierda!",
      "¡Puto obeso de mierda! ¿Descansando? ¡Si ni empezaste!",
      "¡Maldito cerdo! ¡El descanso se acabó y tú sigues ahí echado!",
      "¡Obeso de mierda! ¡Muévete o te quedas así para siempre!",
    ],
  },
  valeria: {
    1: [
      "¡Ya basta de descansar, floja! ¡Que esto no es un spa!",
      "¡Muévete, que el descanso se acabó y tú sigues ahí parada!",
      "¿Te cansaste? ¡Qué vergüenza! ¡Otra serie, ahora mismo!",
      "¡Deja de respirar como si hubieras corrido un maratón y dale!",
      "¡Vamos, tortuga! ¡El descanso terminó, a trabajar!",
      "¿Vas a llorar o vas a entrenar? ¡Siguiente ejercicio!",
      "¡Ay, pobrecita, se cansó! ¿Quieres una almohada o vas a entrenar?",
    ],
    2: [
      "¡Puerca marrana! ¡El descanso se acabó, a trabajar!",
      "¡Cerda! ¿Descansando otra vez? ¡Que no hiciste nada!",
      "¡Por eso estás como estás, cerda! ¡Muévete!",
      "¡Quieres verte bien pero no vales verga para entrenar!",
      "¡Maldita aguada! ¿Descansando? ¡Si ni empezaste!",
    ],
    3: [
      "¡Mírate, eres una puerca asquerosa, por eso no consigues novio y nadie te quiere coger por puerca!",
      "¡Puerca asquerosa! ¡Muévete o te quedas así para siempre!",
      "¿Y así quieres estar bien? ¡Maldita aguada!",
      "¡Puerca! ¡Nadie te va a querer así, muévete!",
    ],
  },
};

export function exigenteDescanso(guia: GuiaId): ExigenteFrase {
  return pickFrase("descanso", guia, DESCANSO);
}

// Al terminar la cuenta regresiva: en vez del "¿Listo? Comenzamos."
// normal, el exigente empuja igual de grosero.
const COMENZAMOS: Record<GuiaId, Record<ExigenteNivel, string[]>> = {
  marco: {
    1: [
      "¿Listo? ¡Claro que no estás listo, flojo! ¡Pero comenzamos igual!",
      "¡Comenzamos! ¡Y no me vengas con que no puedes!",
      "¿Listo? ¡Ni modo! ¡Comenzamos, a sufrir!",
      "¡Vamos! ¡Que llorar no quema calorías!",
    ],
    2: [
      "¡Comenzamos! ¡Y no me vengas con que no puedes, que ni empezaste!",
      "¡Vamos, cerdo! ¡Que llorar no quema calorías!",
      "¡Comenzamos, puto flojo! ¡A sufrir!",
      "¡Vamos, que si no sudas, no sirve! ¡Y tú estás más seco que el desierto!",
    ],
    3: [
      "¡Comenzamos, puto obeso de mierda! ¡A ver si hoy sí te sale algo!",
      "¡Vamos, cerdo! ¡Que el espejo no se va a burlar solo de ti!",
      "¡Comenzamos, obeso de mierda! ¡Que el descanso no te va a adelgazar!",
    ],
  },
  valeria: {
    1: [
      "¿Lista? ¡Claro que no estás lista, floja! ¡Pero comenzamos igual!",
      "¡Comenzamos! ¡Y no me vengas con que no puedes!",
      "¿Lista? ¡Ni modo! ¡Comenzamos, a sufrir!",
      "¡Vamos! ¡Que llorar no quema calorías!",
    ],
    2: [
      "¡Comenzamos! ¡Y no me vengas con que no puedes, que ni empezaste!",
      "¡Vamos, puerca! ¡Que llorar no quema calorías!",
      "¡Vamos, que si no sudas, no sirve! ¡Y tú estás más seca que el desierto!",
    ],
    3: [
      "¡Comenzamos, puerca asquerosa! ¡A ver si hoy sí te sale algo!",
      "¡Vamos, maldita aguada! ¡Que así no llegas a ningún lado!",
      "¡Comenzamos, puerca! ¡Que el descanso no te va a adelgazar!",
    ],
  },
};

export function exigenteComenzamos(guia: GuiaId): ExigenteFrase {
  return pickFrase("comenzamos", guia, COMENZAMOS);
}

// Al empezar el calentamiento: que sepa que esto apenas empieza.
const CALENTAMIENTO: Record<GuiaId, Record<ExigenteNivel, string[]>> = {
  marco: {
    1: [
      "¡Párate derecho, flojo, que el calentamiento no se hace sentado!",
      "¡Muévete! ¡Que si calientas flojo, entrenas flojo!",
      "¡A calentar! ¡Y no me hagas caras, que esto apenas empieza!",
      "¡Muévete! ¡Que el calentamiento no se hace con la mente, se hace con el cuerpo!",
    ],
    2: [
      "¡Calienta, puerco! ¡Que vienes más frío que el refri!",
      "¡A calentar, cerdo! ¡Que así te vas a lastimar, flojo!",
      "¡Muévete, marrano! ¡Que el calentamiento no se hace solo!",
    ],
    3: [
      "¡Calienta y haz ejercicio, puto obeso de mierda!",
      "¡A calentar, obeso de mierda! ¡Que pareces momia!",
      "¡Calienta, cerdo! ¡Por eso estás como estás!",
    ],
  },
  valeria: {
    1: [
      "¡Párate derecha, floja, que el calentamiento no se hace sentada!",
      "¡Muévete! ¡Que si calientas floja, entrenas floja!",
      "¡A calentar! ¡Y no me hagas caras, que esto apenas empieza!",
      "¡Muévete! ¡Que el calentamiento no se hace con la mente, se hace con el cuerpo!",
    ],
    2: [
      "¡Calienta, puerca! ¡Que vienes más fría que el refri!",
      "¡A calentar, cerda! ¡Que así te vas a lastimar, floja!",
      "¡Muévete, marrana! ¡Que el calentamiento no se hace solo!",
    ],
    3: [
      "¡Calienta y haz ejercicio, puerca asquerosa!",
      "¡A calentar, maldita aguada! ¡Que pareces momia!",
      "¡Calienta, puerca! ¡Por eso estás como estás!",
    ],
  },
};

export function exigenteCalentamiento(guia: GuiaId): ExigenteFrase {
  return pickFrase("calentamiento", guia, CALENTAMIENTO);
}

// Antes de leer la técnica de un ejercicio: que ponga atención,
// porque lo hace todo mal y luego pregunta por qué no le sale nada.
const TECNICA: Record<GuiaId, Record<ExigenteNivel, string[]>> = {
  marco: {
    1: [
      "Escucha bien, porque lo estás haciendo todo mal:",
      "¡Pon atención, que así no se hace!",
      "¡Abre las orejas, que esto sí importa!",
    ],
    2: [
      "¡Escucha bien, cerdo, que lo haces todo mal!",
      "¡Pon atención, puerco, que así no se hace!",
      "¡Abre las orejas, marrano, que esto sí importa!",
    ],
    3: [
      "¡Escucha bien, puto obeso de mierda, que lo haces todo mal!",
      "¡Abre las orejas, cerdo, que esto sí importa!",
      "¡Pon atención, obeso de mierda, que así no se hace!",
    ],
  },
  valeria: {
    1: [
      "Escucha bien, porque lo estás haciendo todo mal:",
      "¡Pon atención, que así no se hace!",
      "¡Abre las orejas, que esto sí importa!",
    ],
    2: [
      "¡Escucha bien, puerca, que lo haces todo mal!",
      "¡Pon atención, cerda, que así no se hace!",
      "¡Abre las orejas, marrana, que esto sí importa!",
    ],
    3: [
      "¡Escucha bien, puerca asquerosa, que lo haces todo mal!",
      "¡Abre las orejas, puerca, que esto sí importa!",
      "¡Pon atención, maldita aguada, que así no se hace!",
    ],
  },
};

export function exigenteTecnica(guia: GuiaId): ExigenteFrase {
  return pickFrase("tecnica", guia, TECNICA);
}

// Cómo se presenta el guía cuando el modo exigente está prendido:
// grosero desde el saludo.
const PRESENTACION: Record<GuiaId, Record<ExigenteNivel, string[]>> = {
  marco: {
    1: [
      "¿Qué haces aquí parado, flojo? ¡Yo soy Marco exigente: calienta y haz ejercicio o lárgate!",
    ],
    2: [
      "¿Qué haces aquí parado, cerdo? ¡Yo soy Marco exigente y no te voy a dejar flojear!",
    ],
    3: [
      "Calienta y haz ejercicio, puto obeso de mierda. Yo soy Marco exigente: por eso estás como estás, cerdo.",
    ],
  },
  valeria: {
    1: [
      "¿Qué haces aquí parada, floja? ¡Yo soy Valeria exigente: calienta y haz ejercicio o lárgate!",
    ],
    2: [
      "¿Qué haces aquí parada, cerda? ¡Yo soy Valeria exigente y no te voy a dejar flojear!",
    ],
    3: [
      "Mírate, eres una puerca asquerosa. Yo soy Valeria exigente: ¿y así quieres estar bien? ¡Maldita aguada! ¡A entrenar!",
    ],
  },
};

export function exigentePresentacion(guia: GuiaId): ExigenteFrase {
  return pickFrase("presentacion", guia, PRESENTACION);
}

// Todas las frases exigentes juntas, para los scripts que arman
// los manifiestos de grabación (una sola fuente de verdad: este
// archivo).
export const EXIGENTE_FRASES = {
  descanso: DESCANSO,
  comenzamos: COMENZAMOS,
  calentamiento: CALENTAMIENTO,
  tecnica: TECNICA,
  presentacion: PRESENTACION,
} as const;

// Las frases fijas del modo normal, para grabarlas también en clip
// y que el guía suene sin internet hasta en el modo normal.
export const NORMAL_DESCANSO_TEXT =
  "Terminó el descanso, siguiente ejercicio.";
export const NORMAL_COMENZAMOS_TEXT = "¿Listo? Comenzamos.";

export function normalDescansoClipKey(guia: GuiaId): string {
  return `descanso-normal|${guia}|0|0`;
}

export function normalComenzamosClipKey(guia: GuiaId): string {
  return `comenzamos-normal|${guia}|0|0`;
}
