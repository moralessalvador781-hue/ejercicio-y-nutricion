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
  "abdominales-bicicleta|marco": "/guia-tts/abdominales-bicicleta-marco.mp3",
  "abdominales-bicicleta|valeria": "/guia-tts/abdominales-bicicleta-valeria.mp3",
  "abdominales-en-v|marco": "/guia-tts/abdominales-en-v-marco.mp3",
  "abdominales-en-v|valeria": "/guia-tts/abdominales-en-v-valeria.mp3",
  "apertura-inversa-mancuernas|marco": "/guia-tts/apertura-inversa-mancuernas-marco.mp3",
  "apertura-inversa-mancuernas|valeria": "/guia-tts/apertura-inversa-mancuernas-valeria.mp3",
  "aperturas-inclinadas-mancuernas|marco": "/guia-tts/aperturas-inclinadas-mancuernas-marco.mp3",
  "aperturas-inclinadas-mancuernas|valeria": "/guia-tts/aperturas-inclinadas-mancuernas-valeria.mp3",
  "aperturas-maquina-pec-deck|marco": "/guia-tts/aperturas-maquina-pec-deck-marco.mp3",
  "bird-dog|marco": "/guia-tts/bird-dog-marco.mp3",
  "bird-dog|valeria": "/guia-tts/bird-dog-valeria.mp3",
  "burpee|marco": "/guia-tts/burpee-marco.mp3",
  "caminata-lateral-banda|marco": "/guia-tts/caminata-lateral-banda-marco.mp3",
  "caminata-lateral-banda|valeria": "/guia-tts/caminata-lateral-banda-valeria.mp3",
  "crunch-inverso|marco": "/guia-tts/crunch-inverso-marco.mp3",
  "crunch-inverso|valeria": "/guia-tts/crunch-inverso-valeria.mp3",
  "curl-biceps-barra|marco": "/guia-tts/curl-biceps-barra-marco.mp3",
  "curl-martillo-mancuernas|marco": "/guia-tts/curl-martillo-mancuernas-marco.mp3",
  "dead-bug|valeria": "/guia-tts/dead-bug-valeria.mp3",
  "dominada-supina-chin-up|marco": "/guia-tts/dominada-supina-chin-up-marco.mp3",
  "elevacion-pantorrillas-sentado-maquina|marco": "/guia-tts/elevacion-pantorrillas-sentado-maquina-marco.mp3",
  "elevacion-piernas-colgado|marco": "/guia-tts/elevacion-piernas-colgado-marco.mp3",
  "elevaciones-laterales|marco": "/guia-tts/elevaciones-laterales-marco.mp3",
  "elevaciones-laterales|valeria": "/guia-tts/elevaciones-laterales-valeria.mp3",
  "elevaciones-laterales-polea|marco": "/guia-tts/elevaciones-laterales-polea-marco.mp3",
  "extension-triceps-mancuerna|marco": "/guia-tts/extension-triceps-mancuerna-marco.mp3",
  "extension-triceps-tumbado-barra|marco": "/guia-tts/extension-triceps-tumbado-barra-marco.mp3",
  "flexiones-declinadas|marco": "/guia-tts/flexiones-declinadas-marco.mp3",
  "flexiones-declinadas|valeria": "/guia-tts/flexiones-declinadas-valeria.mp3",
  "flexiones-pica|marco": "/guia-tts/flexiones-pica-marco.mp3",
  "fondos-sillas|marco": "/guia-tts/fondos-sillas-marco.mp3",
  "giros-rusos|marco": "/guia-tts/giros-rusos-marco.mp3",
  "giros-rusos|valeria": "/guia-tts/giros-rusos-valeria.mp3",
  "hip-thrust|valeria": "/guia-tts/hip-thrust-valeria.mp3",
  "jalon-pecho-polea|marco": "/guia-tts/jalon-pecho-polea-marco.mp3",
  "jump-jacks|marco": "/guia-tts/jump-jacks-marco.mp3",
  "jump-rebote|marco": "/guia-tts/jump-rebote-marco.mp3",
  "jump-rodillas|marco": "/guia-tts/jump-rodillas-marco.mp3",
  "jump-sentadilla|marco": "/guia-tts/jump-sentadilla-marco.mp3",
  "jump-sprint|marco": "/guia-tts/jump-sprint-marco.mp3",
  "jump-tijeras|marco": "/guia-tts/jump-tijeras-marco.mp3",
  "lagartijas-abiertas|marco": "/guia-tts/lagartijas-abiertas-marco.mp3",
  "lagartijas-diamante|marco": "/guia-tts/lagartijas-diamante-marco.mp3",
  "patada-burro|valeria": "/guia-tts/patada-burro-valeria.mp3",
  "patada-gluteo-polea|valeria": "/guia-tts/patada-gluteo-polea-valeria.mp3",
  "patada-triceps-mancuerna|marco": "/guia-tts/patada-triceps-mancuerna-marco.mp3",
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
  "prensa-piernas-maquina|marco": "/guia-tts/prensa-piernas-maquina-marco.mp3",
  "press-arnold-mancuernas|marco": "/guia-tts/press-arnold-mancuernas-marco.mp3",
  "press-banca-barra|marco": "/guia-tts/press-banca-barra-marco.mp3",
  "press-hombros-barra|marco": "/guia-tts/press-hombros-barra-marco.mp3",
  "puente-gluteo|valeria": "/guia-tts/puente-gluteo-valeria.mp3",
  "puente-gluteo-una-pierna|valeria": "/guia-tts/puente-gluteo-una-pierna-valeria.mp3",
  "remo-renegado-mancuernas|marco": "/guia-tts/remo-renegado-mancuernas-marco.mp3",
  "rodillas-altas|marco": "/guia-tts/rodillas-altas-marco.mp3",
  "salto-tijera|marco": "/guia-tts/salto-tijera-marco.mp3",
  "sentadilla-bulgara|marco": "/guia-tts/sentadilla-bulgara-marco.mp3",
  "sentadilla-bulgara|valeria": "/guia-tts/sentadilla-bulgara-valeria.mp3",
  "sentadilla-frontal-pesa-rusa|marco": "/guia-tts/sentadilla-frontal-pesa-rusa-marco.mp3",
  "sentadilla-frontal-pesa-rusa|valeria": "/guia-tts/sentadilla-frontal-pesa-rusa-valeria.mp3",
  "spinning-cadencia|marco": "/guia-tts/spinning-cadencia-marco.mp3",
  "spinning-depie|marco": "/guia-tts/spinning-depie-marco.mp3",
  "spinning-intervalos|marco": "/guia-tts/spinning-intervalos-marco.mp3",
  "spinning-recuperacion|marco": "/guia-tts/spinning-recuperacion-marco.mp3",
  "spinning-sentado|marco": "/guia-tts/spinning-sentado-marco.mp3",
  "spinning-sprint|marco": "/guia-tts/spinning-sprint-marco.mp3",
  "step-up-cajon|marco": "/guia-tts/step-up-cajon-marco.mp3",
  "step-up-cajon|valeria": "/guia-tts/step-up-cajon-valeria.mp3",
  "zancada-reverencia|marco": "/guia-tts/zancada-reverencia-marco.mp3",
  "zancada-reverencia|valeria": "/guia-tts/zancada-reverencia-valeria.mp3"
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
