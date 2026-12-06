// Audios de los avatares guía, grabados con voz de hombre (Marco,
// para la parte general) y voz de mujer (Valeria, para la sección
// de mujeres). Cada clip dice exactamente la técnica escrita del
// ejercicio (sus pasos y el error común), para escucharla sin
// leer. Los archivos viven en la app: suenan también sin internet.
// Los avatares de los guías viven en client/public/ (misma ruta que
// los del nutriólogo): se sirven directo del mismo origen y el
// service worker los cachea, así se ven también sin internet. Antes
// se importaban de ./assets/ y el plugin de vite los convertía en
// URLs /media/..., que en vivo fallaban (la foto salía como "?").
// Los clips mp3 de abajo sí siguen por /assets/ → /media/ (ver
// server/src/services/media.ts).
const avatarMarco = "/guia-marco.webp";
const avatarValeria = "/guia-valeria.webp";
import a_marco_abdominales from "./assets/guia/marco-abdominales.mp3";
import a_marco_animo from "./assets/guia/marco-animo.mp3";
import a_marco_bienvenida from "./assets/guia/marco-bienvenida.mp3";
import a_marco_consejo from "./assets/guia/marco-consejo.mp3";
import a_marco_curl_biceps from "./assets/guia/marco-curl-biceps.mp3";
import a_marco_dominadas from "./assets/guia/marco-dominadas.mp3";
import a_marco_flexiones from "./assets/guia/marco-flexiones.mp3";
import a_marco_hip_thrust from "./assets/guia/marco-hip-thrust.mp3";
import a_marco_lagartijas_hombros from "./assets/guia/marco-lagartijas-hombros.mp3";
import a_marco_peso_muerto_rumano from "./assets/guia/marco-peso-muerto-rumano.mp3";
import a_marco_peso_muerto from "./assets/guia/marco-peso-muerto.mp3";
import a_marco_plancha from "./assets/guia/marco-plancha.mp3";
import a_marco_press_banca_mancuernas from "./assets/guia/marco-press-banca-mancuernas.mp3";
import a_marco_press_hombros from "./assets/guia/marco-press-hombros.mp3";
import a_marco_puente_gluteo from "./assets/guia/marco-puente-gluteo.mp3";
import a_marco_remo_barra from "./assets/guia/marco-remo-barra.mp3";
import a_marco_remo_mancuerna from "./assets/guia/marco-remo-mancuerna.mp3";
import a_marco_sentadilla_barra from "./assets/guia/marco-sentadilla-barra.mp3";
import a_marco_sentadilla_corporal from "./assets/guia/marco-sentadilla-corporal.mp3";
import a_marco_subidas_plancha from "./assets/guia/marco-subidas-plancha.mp3";
import a_marco_superman from "./assets/guia/marco-superman.mp3";
import a_marco_zancadas from "./assets/guia/marco-zancadas.mp3";
import a_valeria_abdominales from "./assets/guia/valeria-abdominales.mp3";
import a_valeria_animo from "./assets/guia/valeria-animo.mp3";
import a_valeria_bienvenida from "./assets/guia/valeria-bienvenida.mp3";
import a_valeria_consejo from "./assets/guia/valeria-consejo.mp3";
import a_valeria_curl_biceps from "./assets/guia/valeria-curl-biceps.mp3";
import a_valeria_flexiones from "./assets/guia/valeria-flexiones.mp3";
import a_valeria_lagartijas_hombros from "./assets/guia/valeria-lagartijas-hombros.mp3";
import a_valeria_peso_muerto_rumano from "./assets/guia/valeria-peso-muerto-rumano.mp3";
import a_valeria_peso_muerto from "./assets/guia/valeria-peso-muerto.mp3";
import a_valeria_press_banca_mancuernas from "./assets/guia/valeria-press-banca-mancuernas.mp3";
import a_valeria_press_hombros from "./assets/guia/valeria-press-hombros.mp3";
import a_valeria_remo_barra from "./assets/guia/valeria-remo-barra.mp3";
import a_valeria_sentadilla_corporal from "./assets/guia/valeria-sentadilla-corporal.mp3";
import a_valeria_superman from "./assets/guia/valeria-superman.mp3";
import a_valeria_zancadas from "./assets/guia/valeria-zancadas.mp3";

import { GUIA_I18N } from "./guia-i18n";
import type { Lang } from "./i18n";

export interface Guia {
  nombre: string;
  avatar: string;
  bienvenida: string;
  consejo: string;
  animo: string;
  ejercicios: Record<string, string>;
}

// El guía en el idioma elegido en el selector de país e idioma: se
// usan los clips grabados en ese idioma (saludo, consejo y ánimo en
// en/pt/fr/de; la técnica de cada ejercicio en inglés) y lo que no
// tenga grabación en ese idioma suena con el clip en español.
export function guiaEnIdioma(
  base: Guia,
  quien: "marco" | "valeria",
  lang: Lang,
): Guia {
  if (lang === "es") return base;
  const clips = GUIA_I18N[lang]?.[quien];
  if (!clips) return base;
  return {
    ...base,
    bienvenida: clips.bienvenida ?? base.bienvenida,
    consejo: clips.consejo ?? base.consejo,
    animo: clips.animo ?? base.animo,
    ejercicios: { ...base.ejercicios, ...clips.ejercicios },
  };
}
export const GUIA_MARCO: Guia = {
  nombre: "Marco",
  avatar: avatarMarco,
  bienvenida: a_marco_bienvenida,
  consejo: a_marco_consejo,
  animo: a_marco_animo,
  ejercicios: { "abdominales": a_marco_abdominales, "curl-biceps": a_marco_curl_biceps, "dominadas": a_marco_dominadas, "flexiones": a_marco_flexiones, "hip-thrust": a_marco_hip_thrust, "lagartijas-hombros": a_marco_lagartijas_hombros, "peso-muerto": a_marco_peso_muerto, "peso-muerto-rumano": a_marco_peso_muerto_rumano, "plancha": a_marco_plancha, "press-banca-mancuernas": a_marco_press_banca_mancuernas, "press-hombros": a_marco_press_hombros, "puente-gluteo": a_marco_puente_gluteo, "remo-barra": a_marco_remo_barra, "remo-mancuerna": a_marco_remo_mancuerna, "sentadilla-barra": a_marco_sentadilla_barra, "sentadilla-corporal": a_marco_sentadilla_corporal, "subidas-plancha": a_marco_subidas_plancha, "superman": a_marco_superman, "zancadas": a_marco_zancadas },
};

export const GUIA_VALERIA: Guia = {
  nombre: "Valeria",
  avatar: avatarValeria,
  bienvenida: a_valeria_bienvenida,
  consejo: a_valeria_consejo,
  animo: a_valeria_animo,
  ejercicios: { "abdominales": a_valeria_abdominales, "curl-biceps": a_valeria_curl_biceps, "flexiones": a_valeria_flexiones, "lagartijas-hombros": a_valeria_lagartijas_hombros, "peso-muerto": a_valeria_peso_muerto, "peso-muerto-rumano": a_valeria_peso_muerto_rumano, "press-banca-mancuernas": a_valeria_press_banca_mancuernas, "press-hombros": a_valeria_press_hombros, "remo-barra": a_valeria_remo_barra, "sentadilla-corporal": a_valeria_sentadilla_corporal, "superman": a_valeria_superman, "zancadas": a_valeria_zancadas },
};
