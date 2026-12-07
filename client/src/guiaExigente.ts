// Modo exigente del guía: Marco exigente y Valeria exigente.
//
// El mismo guía de siempre (su voz no cambia), pero hablando súper
// grosero y burlón para motivar: como un sargento que no te deja
// flojear. Las burlas son sobre el esfuerzo (flojo, lento, quejarse,
// rendirse), nunca sobre el cuerpo ni sobre quién es la persona.
// La técnica del ejercicio se lee igual que siempre, completa y
// bien; lo grosero son las frases que la envuelven.
//
// El modo se guarda en el teléfono (una sola opción para los dos
// guías: si prendes el exigente, tanto Marco como Valeria hablan
// así). Se lee al momento de hablar, así que el cambio aplica en
// cuanto se prende o se apaga, sin recargar la app.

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

// Al terminar el descanso entre series: grosero y burlón, y a la
// siguiente serie sin excusas.
const DESCANSO_LINES = [
  "¡Ya basta de descansar, flojo! ¡Que esto no es un spa!",
  "¡Muévete, que el descanso se acabó y tú sigues ahí parado!",
  "¿Te cansaste? ¡Qué vergüenza! ¡Otra serie, ahora mismo!",
  "¡Deja de respirar como si hubieras corrido un maratón y dale!",
  "¡Vamos, tortuga! ¡El descanso terminó, a trabajar!",
  "¿Vas a llorar o vas a entrenar? ¡Siguiente ejercicio!",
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
];

export function exigenteComenzamos(): string {
  return pickLine(COMENZAMOS_LINES);
}

// Al empezar el calentamiento: que sepa que esto apenas empieza.
const CALENTAMIENTO_LINES = [
  "¡Párate derecho, flojo, que el calentamiento no se hace sentado!",
  "¡Muévete! ¡Que si calientas flojo, entrenas flojo!",
  "¡A calentar! ¡Y no me hagas caras, que esto apenas empieza!",
];

export function exigenteCalentamiento(): string {
  return pickLine(CALENTAMIENTO_LINES);
}

// Antes de leer la técnica de un ejercicio: que ponga atención.
const TECNICA_LINES = [
  "Escucha bien, porque lo estás haciendo todo mal:",
  "¡Pon atención, que así no se hace!",
  "¡Abre las orejas, que esto sí importa!",
];

export function exigenteTecnica(): string {
  return pickLine(TECNICA_LINES);
}
