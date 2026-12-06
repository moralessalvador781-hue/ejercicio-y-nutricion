// Clips pregrabados con la voz Gemini del guía (Valeria: Kore,
// Marco: Fenrir) para los ejercicios SIN clip grabado y el saludo
// del nutriólogo. Suenan también sin internet: son archivos de la
// app (client/public/guia-tts/).
//
// GENERADO por scripts/gen-fixed-tts.mjs — no editar a mano: al
// terminar, ese script reescribe este mapa con SOLO las entradas
// cuyo mp3 existe de verdad en disco. Mientras no haya ningún
// mp3, el mapa está vacío y la app sigue usando la voz Gemini en
// línea, sin romperse.

export type FixedTtsGuia = "marco" | "valeria";

// Clave "<id-ejercicio>|<guia>" -> ruta del clip.
export const EXERCISE_TTS_CLIPS: Record<string, string> = {};

// Saludo pregrabado del nutriólogo, por guía.
export const NUTRIOLOGO_GREETING_CLIPS: Partial<Record<FixedTtsGuia, string>> = {};

// Ruta del clip pregrabado de un ejercicio, o null si aún no
// existe (entonces la app usa la voz Gemini en línea).
export function exerciseTtsClip(
  id: string,
  guia: FixedTtsGuia,
): string | null {
  return EXERCISE_TTS_CLIPS[`${id}|${guia}`] ?? null;
}

// Ruta del saludo pregrabado del nutriólogo, o null si aún no
// existe (entonces la app usa la voz Gemini en línea).
export function nutriologoGreetingClipPath(
  guia: FixedTtsGuia,
): string | null {
  return NUTRIOLOGO_GREETING_CLIPS[guia] ?? null;
}
