// Clips pregrabados con la voz Gemini del guía (Valeria: Kore,
// Marco: Fenrir) para los ejercicios SIN clip grabado y el saludo
// del nutriólogo. Suenan también sin internet: son archivos de la
// app (client/public/guia-tts/).
//
// GENERADO por scripts/gen-fixed-tts-direct.mjs — no editar a mano: al
// terminar, ese script reescribe este mapa con SOLO las entradas
// cuyo mp3 existe de verdad en disco. Mientras no haya ningún
// mp3, el mapa está vacío y la app sigue usando la voz Gemini en
// línea, sin romperse.

export type FixedTtsGuia = "marco" | "valeria";

// Clave "<id-ejercicio>|<guia>" -> ruta del clip.
export const EXERCISE_TTS_CLIPS: Record<string, string> = {
  "elevaciones-laterales|marco": "/guia-tts/elevaciones-laterales-marco.mp3",
  "elevaciones-laterales|valeria": "/guia-tts/elevaciones-laterales-valeria.mp3",
  "fondos-sillas|marco": "/guia-tts/fondos-sillas-marco.mp3",
  "hip-thrust|valeria": "/guia-tts/hip-thrust-valeria.mp3",
  "jump-jacks|marco": "/guia-tts/jump-jacks-marco.mp3",
  "jump-rebote|marco": "/guia-tts/jump-rebote-marco.mp3",
  "jump-rodillas|marco": "/guia-tts/jump-rodillas-marco.mp3",
  "jump-sentadilla|marco": "/guia-tts/jump-sentadilla-marco.mp3",
  "jump-sprint|marco": "/guia-tts/jump-sprint-marco.mp3",
  "jump-tijeras|marco": "/guia-tts/jump-tijeras-marco.mp3",
  "lagartijas-abiertas|marco": "/guia-tts/lagartijas-abiertas-marco.mp3",
  "lagartijas-diamante|marco": "/guia-tts/lagartijas-diamante-marco.mp3",
  "peso-muerto-una-pierna|marco": "/guia-tts/peso-muerto-una-pierna-marco.mp3",
  "peso-muerto-una-pierna|valeria": "/guia-tts/peso-muerto-una-pierna-valeria.mp3",
  "pilates-cien|marco": "/guia-tts/pilates-cien-marco.mp3",
  "pilates-crisscross|marco": "/guia-tts/pilates-crisscross-marco.mp3",
  "pilates-plancha|marco": "/guia-tts/pilates-plancha-marco.mp3",
  "pilates-plancha-lateral|marco": "/guia-tts/pilates-plancha-lateral-marco.mp3",
  "pilates-puente|marco": "/guia-tts/pilates-puente-marco.mp3",
  "pilates-rollup|marco": "/guia-tts/pilates-rollup-marco.mp3",
  "plancha-lateral|marco": "/guia-tts/plancha-lateral-marco.mp3",
  "plancha-lateral|valeria": "/guia-tts/plancha-lateral-valeria.mp3",
  "puente-gluteo|valeria": "/guia-tts/puente-gluteo-valeria.mp3",
  "sentadilla-bulgara|marco": "/guia-tts/sentadilla-bulgara-marco.mp3",
  "sentadilla-bulgara|valeria": "/guia-tts/sentadilla-bulgara-valeria.mp3",
  "sentadilla-frontal-pesa-rusa|marco": "/guia-tts/sentadilla-frontal-pesa-rusa-marco.mp3",
  "sentadilla-frontal-pesa-rusa|valeria": "/guia-tts/sentadilla-frontal-pesa-rusa-valeria.mp3",
  "spinning-cadencia|marco": "/guia-tts/spinning-cadencia-marco.mp3",
  "spinning-depie|marco": "/guia-tts/spinning-depie-marco.mp3",
  "spinning-intervalos|marco": "/guia-tts/spinning-intervalos-marco.mp3",
  "spinning-recuperacion|marco": "/guia-tts/spinning-recuperacion-marco.mp3",
  "spinning-sentado|marco": "/guia-tts/spinning-sentado-marco.mp3",
  "spinning-sprint|marco": "/guia-tts/spinning-sprint-marco.mp3"
};

// Saludo pregrabado del nutriólogo, por guía.
export const NUTRIOLOGO_GREETING_CLIPS: Partial<Record<FixedTtsGuia, string>> = {
  "marco": "/guia-tts/nutriologo-saludo-marco.mp3",
  "valeria": "/guia-tts/nutriologo-saludo-valeria.mp3"
};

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
