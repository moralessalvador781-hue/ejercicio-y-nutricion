// Texto que un guía lee en voz alta para un ejercicio SIN clip grabado.
//
// Los ejercicios con clip grabado (19 de Marco y 12 de Valeria, en
// guia.ts) suenan con su archivo, también sin internet. Los restantes
// (25 de Marco y 6 de Valeria) se leen con la voz natural de Gemini
// del guía que corresponda (Fenrir, voz de hombre, estilo Marco;
// Kore, voz de mujer, estilo Valeria) a través de speakGeminiText:
// necesitan internet y sesión. El texto que se escucha es el mismo
// que se lee en pantalla: el nombre, los pasos y el error común,
// pasados por cleanSpeechText (el mismo limpiador de la voz del
// nutriólogo). Jamás suena la voz del teléfono (speechSynthesis):
// sonaba robotizada y Salvador ordenó quitarla.
import { cleanSpeechText } from "./nutriologoVoice";

// Lo mínimo que hace falta de un ejercicio para construir su texto
// hablado: la forma del catálogo (Exercise en catalog.ts) encaja.
export interface ExerciseSpeechSource {
  name: string;
  steps: string[];
  commonError: string;
}

// Construye el texto crudo para leer: nombre, un paso por renglón y
// el error común. Los renglones los limpia cleanSpeechText (cada uno
// termina en punto, que es una pausa para la voz).
export function buildExerciseSpeechText(
  exercise: ExerciseSpeechSource,
): string {
  const parts = [exercise.name.trim()];
  for (const step of exercise.steps) {
    const s = step.trim();
    if (s) parts.push(s);
  }
  const error = exercise.commonError.trim();
  if (error) parts.push(`Error común: ${error}`);
  return parts.join("\n");
}

// El texto final que se escucha, ya limpio para la voz.
export function exerciseSpeechText(exercise: ExerciseSpeechSource): string {
  return cleanSpeechText(buildExerciseSpeechText(exercise));
}
