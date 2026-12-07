// Clips pregrabados de las FRASES del guía (Marco y Valeria):
// los avisos groseros del modo exigente, la presentación exigente,
// los estiramientos del calentamiento y las frases fijas del modo
// normal. Suenan también sin internet: son archivos de la
// app (client/public/guia-tts/).
//
// GENERADO por scripts/gen-fixed-tts-direct.mjs con
// --manifest scripts/fixed-frases-texts.json — no editar a mano: al
// terminar, ese script reescribe este mapa con SOLO las entradas
// cuyo mp3 existe de verdad en disco. Mientras no haya ningún mp3,
// el mapa está vacío y la app lee las frases en línea con la voz
// Gemini, sin romperse.
//
// Clave "<momento>|<guia>|<nivel>|<índice>" -> ruta del clip.

export const GUIA_FRASES_CLIPS: Record<string, string> = {};

// Ruta del clip grabado de una frase, o null si aún no existe
// (entonces la app lee la frase en línea).
export function guiaFraseClip(key: string): string | null {
  return GUIA_FRASES_CLIPS[key] ?? null;
}
