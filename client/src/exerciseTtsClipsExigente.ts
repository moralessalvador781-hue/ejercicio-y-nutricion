// Clips pregrabados de la técnica de cada ejercicio en modo
// EXIGENTE (Marco exigente / Valeria exigente): la misma técnica
// que en el modo normal, pero leída con el tono grosero y
// sarcástico. Suenan también sin internet: son archivos de la app
// (client/public/guia-tts/*-exigente.mp3).
//
// GENERADO por scripts/gen-fixed-tts-direct.mjs con
// --manifest scripts/fixed-tts-texts-exigente.json — no editar a
// mano: al terminar, ese script reescribe este mapa con SOLO las
// entradas cuyo mp3 existe de verdad en disco. Mientras no haya
// ningún mp3, el mapa está vacío y la app lee la técnica en línea
// con la voz Gemini, sin romperse.

export const EXERCISE_TTS_CLIPS_EXIGENTE: Record<string, string> = {};

// Ruta del clip exigente de un ejercicio, o null si aún no existe
// (entonces la app lee la técnica en línea).
export function exerciseTtsClipExigente(
  id: string,
  guia: "marco" | "valeria",
): string | null {
  return EXERCISE_TTS_CLIPS_EXIGENTE[`${id}|${guia}`] ?? null;
}
