// Modo exigente del guía: Marco exigente y Valeria exigente.
//
// El mismo guía de siempre (su voz no cambia), pero hablando
// grosero, sarcástico, con sátira y con humor negro para motivar:
// como un sargento que no te deja flojear y se burla de cada
// excusa. Las burlas son sobre el esfuerzo (flojo, lento,
// quejarse, rendirse, inventar excusas), nunca sobre el cuerpo ni
// sobre quién es la persona. La técnica del ejercicio se lee igual
// que siempre, completa y bien; lo grosero son las frases que la
// envuelven.
//
// El modo se guarda en el teléfono (una sola opción para los dos
// guías: si prendes el exigente, tanto Marco como Valeria hablan
// así). Se lee al momento de hablar, así que el cambio aplica en
// cuanto se prende o se apaga, sin recargar la app, y en TODOS los
// ejercicios: con el modo prendido, el guía siempre lee la técnica
// en vivo con este tono (los clips grabados, que suenan normal, no
// se usan mientras el exigente está prendido).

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
}

function pickLine(lines: string[]): string {
  return lines[Math.floor(Math.random() * lines.length)]!;
}

// Al terminar el descanso entre series: grosero, sarcástico y con
// sátira, y a la siguiente serie sin excusas.
const DESCANSO_LINES = [
  "¡Ya basta de descansar, flojo! ¡Que esto no es un spa!",
  "¡Muévete, que el descanso se acabó y tú sigues ahí parado!",
  "¿Te cansaste? ¡Qué vergüenza! ¡Otra serie, ahora mismo!",
  "¡Deja de respirar como si hubieras corrido un maratón y dale!",
  "¡Vamos, tortuga! ¡El descanso terminó, a trabajar!",
  "¿Vas a llorar o vas a entrenar? ¡Siguiente ejercicio!",
  "¡Qué sorpresa! Descansaste otra vez, ¿no? ¡Como si hubieras hecho algo!",
  "¡Bravo! ¡Tres minutos de descanso para diez repeticiones! ¡Todo un atleta!",
  "¡Si sigues así, el único músculo que vas a sacar es el de la lengua, de tanto quejarte!",
  "¡Muévete, que pareces momia en el gimnasio!",
  "¡Ay, pobrecito, se cansó! ¿Quieres una almohada o vas a entrenar?",
  "¡Dale! ¡Que el espejo no se va a burlar solo de ti!",
];

export function exigenteDescanso(): string {
  return pickLine(DESCANSO_LINES);
}

// Al terminar la cuenta regresiva: en vez del "¿Listo? Comenzamos."
// normal, el exigente empuja igual de grosero.
const COMENZAMOS_LINES = [
  "¿Listo? ¡Claro que no estás listo, flojo! ¡Pero comenzamos igual!",
  "¡Comenzamos! ¡Y no me vengas con que no puedes!",
  "¿Listo? ¡Ni modo! ¡Comenzamos, a sufrir!",
  "¡Vamos! ¡Que llorar no quema calorías!",
  "¡Comenzamos! ¡Y no me vengas con que no puedes, que ni empezaste!",
  "¿Listo? ¡Claro que no! ¡Pero empezamos igual, a ver si de milagro te sale algo!",
  "¡Vamos, que si no sudas, no sirve! ¡Y tú estás más seco que el desierto!",
];

export function exigenteComenzamos(): string {
  return pickLine(COMENZAMOS_LINES);
}

// Al empezar el calentamiento: que sepa que esto apenas empieza.
const CALENTAMIENTO_LINES = [
  "¡Párate derecho, flojo, que el calentamiento no se hace sentado!",
  "¡Muévete! ¡Que si calientas flojo, entrenas flojo!",
  "¡A calentar! ¡Y no me hagas caras, que esto apenas empieza!",
  "¡A calentar! ¡Que vienes más frío que el refri y así te vas a lastimar, flojo!",
  "¡Muévete! ¡Que el calentamiento no se hace con la mente, se hace con el cuerpo!",
];

export function exigenteCalentamiento(): string {
  return pickLine(CALENTAMIENTO_LINES);
}

// Antes de leer la técnica de un ejercicio: que ponga atención,
// porque lo hace todo mal y luego pregunta por qué no le sale nada.
const TECNICA_LINES = [
  "Escucha bien, porque lo estás haciendo todo mal:",
  "¡Pon atención, que así no se hace!",
  "¡Abre las orejas, que esto sí importa!",
  "Escucha bien, que lo haces todo mal y luego preguntas por qué no te sale nada:",
  "¡Pon atención, que esto no es chiste y tú lo haces como chiste!",
];

export function exigenteTecnica(): string {
  return pickLine(TECNICA_LINES);
}
