// Clips de los guías grabados en otros idiomas (herramienta tts):
// saludo, consejo y ánimo en inglés, portugués, francés y alemán, y
// la técnica de cada ejercicio en inglés. La app elige el clip del
// idioma elegido en el selector de país e idioma; si un ejercicio no
// tiene clip en ese idioma, suena el clip en español.
const g_en_marco_abdominales = "/guia/en/marco-abdominales.mp3";
const g_en_marco_animo = "/guia/en/marco-animo.mp3";
const g_en_marco_bienvenida = "/guia/en/marco-bienvenida.mp3";
const g_en_marco_consejo = "/guia/en/marco-consejo.mp3";
const g_en_marco_curl_biceps = "/guia/en/marco-curl-biceps.mp3";
const g_en_marco_dominadas = "/guia/en/marco-dominadas.mp3";
const g_en_marco_flexiones = "/guia/en/marco-flexiones.mp3";
const g_en_marco_hip_thrust = "/guia/en/marco-hip-thrust.mp3";
const g_en_marco_lagartijas_hombros = "/guia/en/marco-lagartijas-hombros.mp3";
const g_en_marco_peso_muerto_rumano = "/guia/en/marco-peso-muerto-rumano.mp3";
const g_en_marco_peso_muerto = "/guia/en/marco-peso-muerto.mp3";
const g_en_marco_plancha = "/guia/en/marco-plancha.mp3";
const g_en_marco_press_banca_mancuernas = "/guia/en/marco-press-banca-mancuernas.mp3";
const g_en_marco_press_hombros = "/guia/en/marco-press-hombros.mp3";
const g_en_marco_puente_gluteo = "/guia/en/marco-puente-gluteo.mp3";
const g_en_marco_remo_barra = "/guia/en/marco-remo-barra.mp3";
const g_en_marco_remo_mancuerna = "/guia/en/marco-remo-mancuerna.mp3";
const g_en_marco_sentadilla_barra = "/guia/en/marco-sentadilla-barra.mp3";
const g_en_marco_sentadilla_corporal = "/guia/en/marco-sentadilla-corporal.mp3";
const g_en_marco_subidas_plancha = "/guia/en/marco-subidas-plancha.mp3";
const g_en_marco_superman = "/guia/en/marco-superman.mp3";
const g_en_marco_zancadas = "/guia/en/marco-zancadas.mp3";
const g_en_valeria_abdominales = "/guia/en/valeria-abdominales.mp3";
const g_en_valeria_animo = "/guia/en/valeria-animo.mp3";
const g_en_valeria_bienvenida = "/guia/en/valeria-bienvenida.mp3";
const g_en_valeria_consejo = "/guia/en/valeria-consejo.mp3";
const g_en_valeria_curl_biceps = "/guia/en/valeria-curl-biceps.mp3";
const g_en_valeria_flexiones = "/guia/en/valeria-flexiones.mp3";
const g_en_valeria_lagartijas_hombros = "/guia/en/valeria-lagartijas-hombros.mp3";
const g_en_valeria_peso_muerto_rumano = "/guia/en/valeria-peso-muerto-rumano.mp3";
const g_en_valeria_peso_muerto = "/guia/en/valeria-peso-muerto.mp3";
const g_en_valeria_press_banca_mancuernas = "/guia/en/valeria-press-banca-mancuernas.mp3";
const g_en_valeria_press_hombros = "/guia/en/valeria-press-hombros.mp3";
const g_en_valeria_remo_barra = "/guia/en/valeria-remo-barra.mp3";
const g_en_valeria_sentadilla_corporal = "/guia/en/valeria-sentadilla-corporal.mp3";
const g_en_valeria_superman = "/guia/en/valeria-superman.mp3";
const g_en_valeria_zancadas = "/guia/en/valeria-zancadas.mp3";
const g_pt_marco_animo = "/guia/pt/marco-animo.mp3";
const g_pt_marco_bienvenida = "/guia/pt/marco-bienvenida.mp3";
const g_pt_marco_consejo = "/guia/pt/marco-consejo.mp3";
const g_pt_valeria_animo = "/guia/pt/valeria-animo.mp3";
const g_pt_valeria_bienvenida = "/guia/pt/valeria-bienvenida.mp3";
const g_pt_valeria_consejo = "/guia/pt/valeria-consejo.mp3";
const g_fr_marco_animo = "/guia/fr/marco-animo.mp3";
const g_fr_marco_bienvenida = "/guia/fr/marco-bienvenida.mp3";
const g_fr_marco_consejo = "/guia/fr/marco-consejo.mp3";
const g_fr_valeria_animo = "/guia/fr/valeria-animo.mp3";
const g_fr_valeria_bienvenida = "/guia/fr/valeria-bienvenida.mp3";
const g_fr_valeria_consejo = "/guia/fr/valeria-consejo.mp3";
const g_de_marco_animo = "/guia/de/marco-animo.mp3";
const g_de_marco_bienvenida = "/guia/de/marco-bienvenida.mp3";
const g_de_marco_consejo = "/guia/de/marco-consejo.mp3";
const g_de_valeria_animo = "/guia/de/valeria-animo.mp3";
const g_de_valeria_bienvenida = "/guia/de/valeria-bienvenida.mp3";
const g_de_valeria_consejo = "/guia/de/valeria-consejo.mp3";

export interface GuiaClipsI18n {
  bienvenida?: string;
  consejo?: string;
  animo?: string;
  ejercicios: Record<string, string>;
}

export const GUIA_I18N: Record<string, { marco: GuiaClipsI18n; valeria: GuiaClipsI18n }> = {
  en: {
    marco: { animo: g_en_marco_animo, bienvenida: g_en_marco_bienvenida, consejo: g_en_marco_consejo, ejercicios: { "abdominales": g_en_marco_abdominales, "curl-biceps": g_en_marco_curl_biceps, "dominadas": g_en_marco_dominadas, "flexiones": g_en_marco_flexiones, "hip-thrust": g_en_marco_hip_thrust, "lagartijas-hombros": g_en_marco_lagartijas_hombros, "peso-muerto-rumano": g_en_marco_peso_muerto_rumano, "peso-muerto": g_en_marco_peso_muerto, "plancha": g_en_marco_plancha, "press-banca-mancuernas": g_en_marco_press_banca_mancuernas, "press-hombros": g_en_marco_press_hombros, "puente-gluteo": g_en_marco_puente_gluteo, "remo-barra": g_en_marco_remo_barra, "remo-mancuerna": g_en_marco_remo_mancuerna, "sentadilla-barra": g_en_marco_sentadilla_barra, "sentadilla-corporal": g_en_marco_sentadilla_corporal, "subidas-plancha": g_en_marco_subidas_plancha, "superman": g_en_marco_superman, "zancadas": g_en_marco_zancadas } },
    valeria: { animo: g_en_valeria_animo, bienvenida: g_en_valeria_bienvenida, consejo: g_en_valeria_consejo, ejercicios: { "abdominales": g_en_valeria_abdominales, "curl-biceps": g_en_valeria_curl_biceps, "flexiones": g_en_valeria_flexiones, "lagartijas-hombros": g_en_valeria_lagartijas_hombros, "peso-muerto-rumano": g_en_valeria_peso_muerto_rumano, "peso-muerto": g_en_valeria_peso_muerto, "press-banca-mancuernas": g_en_valeria_press_banca_mancuernas, "press-hombros": g_en_valeria_press_hombros, "remo-barra": g_en_valeria_remo_barra, "sentadilla-corporal": g_en_valeria_sentadilla_corporal, "superman": g_en_valeria_superman, "zancadas": g_en_valeria_zancadas } },
  },
  pt: {
    marco: { animo: g_pt_marco_animo, bienvenida: g_pt_marco_bienvenida, consejo: g_pt_marco_consejo, ejercicios: {  } },
    valeria: { animo: g_pt_valeria_animo, bienvenida: g_pt_valeria_bienvenida, consejo: g_pt_valeria_consejo, ejercicios: {  } },
  },
  fr: {
    marco: { animo: g_fr_marco_animo, bienvenida: g_fr_marco_bienvenida, consejo: g_fr_marco_consejo, ejercicios: {  } },
    valeria: { animo: g_fr_valeria_animo, bienvenida: g_fr_valeria_bienvenida, consejo: g_fr_valeria_consejo, ejercicios: {  } },
  },
  de: {
    marco: { animo: g_de_marco_animo, bienvenida: g_de_marco_bienvenida, consejo: g_de_marco_consejo, ejercicios: {  } },
    valeria: { animo: g_de_valeria_animo, bienvenida: g_de_valeria_bienvenida, consejo: g_de_valeria_consejo, ejercicios: {  } },
  },
};
