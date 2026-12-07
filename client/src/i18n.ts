// País, idioma, color y traducción de contenidos.
//
// - País: define la moneda y el precio que la persona ve (el total ya
//   incluye la comisión del pago internacional: la paga el cliente por
//   encima, para que al dueño le lleguen los $119 MXN íntegros) y cómo
//   puede pagar (México: depósito/transferencia; otros países: tarjeta
//   por Stripe o transferencia internacional a la CLABE).
// - Idioma: la interfaz se muestra en el idioma elegido. Los textos de
//   la interfaz salen del diccionario de abajo; los contenidos
//   (ejercicios, dieta y guías) se traducen con la acción translateTexts
//   y se guardan en el dispositivo para no pedirlos dos veces.
// - Color: el color favorito de la persona o una temática de temporada
//   cambian los colores de la app (variables CSS) y quedan guardados en
//   el dispositivo: la app se ve siempre con su elección.

import { createContext, useContext, useEffect, useState } from "react";
import { api } from "./api";

export const MEMBERSHIP_PRICE_MXN = 119;
export const NEW_USER_PRICE_MXN = 99;

export type Lang = "es" | "en" | "pt" | "fr" | "de";

export interface Country {
  code: string;
  name: string;
  lang: Lang;
  currency: string;
  // Total a pagar en su moneda, comisión internacional ya incluida.
  price: number;
  priceLabel: string;
  // Total de NUEVO USUARIO con la oferta prendida (primeros 2 meses):
  // el regular escalado por 99/119.
  newUserPrice: number;
  newUserPriceLabel: string;
}

// Precio que le toca pagar a esta persona en su país: regular o de
// nuevo usuario (primeros 2 meses con la oferta prendida).
export function priceFor(
  country: Country,
  isNewUser: boolean,
): { price: number; label: string } {
  return isNewUser
    ? { price: country.newUserPrice, label: country.newUserPriceLabel }
    : { price: country.price, label: country.priceLabel };
}

export const COUNTRIES: Country[] = [
  { code: "MX", name: "México", lang: "es", currency: "MXN", price: 119, priceLabel: "$119 MXN", newUserPrice: 99, newUserPriceLabel: "$99 MXN" },
  { code: "US", name: "Estados Unidos", lang: "en", currency: "USD", price: 8, priceLabel: "US$8", newUserPrice: 7, newUserPriceLabel: "US$7" },
  { code: "ES", name: "España", lang: "es", currency: "EUR", price: 8, priceLabel: "8 €", newUserPrice: 7, newUserPriceLabel: "7 €" },
  { code: "CO", name: "Colombia", lang: "es", currency: "COP", price: 29300, priceLabel: "$29.300 COP", newUserPrice: 24400, newUserPriceLabel: "$24.400 COP" },
  { code: "AR", name: "Argentina", lang: "es", currency: "ARS", price: 6700, priceLabel: "$6.700 ARS", newUserPrice: 5550, newUserPriceLabel: "$5.550 ARS" },
  { code: "CL", name: "Chile", lang: "es", currency: "CLP", price: 7300, priceLabel: "$7.300 CLP", newUserPrice: 6110, newUserPriceLabel: "$6.110 CLP" },
  { code: "PE", name: "Perú", lang: "es", currency: "PEN", price: 29, priceLabel: "S/29", newUserPrice: 24, newUserPriceLabel: "S/24" },
  { code: "BR", name: "Brasil", lang: "pt", currency: "BRL", price: 40, priceLabel: "R$40", newUserPrice: 33, newUserPriceLabel: "R$33" },
  { code: "FR", name: "Francia", lang: "fr", currency: "EUR", price: 8, priceLabel: "8 €", newUserPrice: 7, newUserPriceLabel: "7 €" },
  { code: "DE", name: "Alemania", lang: "de", currency: "EUR", price: 8, priceLabel: "8 €", newUserPrice: 7, newUserPriceLabel: "7 €" },
  { code: "GB", name: "Reino Unido", lang: "en", currency: "GBP", price: 7, priceLabel: "£7", newUserPrice: 6, newUserPriceLabel: "£6" },
];

export const LANGS: { code: Lang; name: string }[] = [
  { code: "es", name: "Español" },
  { code: "en", name: "English" },
  { code: "pt", name: "Português" },
  { code: "fr", name: "Français" },
  { code: "de", name: "Deutsch" },
];

/* ------------------------------ Temas de color ---------------------------- */

export interface AppTheme {
  id: string;
  name: string;
  detail: string;
  accent: string;
  inkLight: string;
  inkDark: string;
  accent2: string;
}

export const COLOR_THEMES: AppTheme[] = [
  { id: "lima", name: "Lima", detail: "El color de la app", accent: "#b7e01e", inkLight: "#4c6b00", inkDark: "#cdea6e", accent2: "#e4572e" },
  { id: "azul", name: "Azul", detail: "Azul cielo intenso", accent: "#38bdf8", inkLight: "#0369a1", inkDark: "#7dd3fc", accent2: "#f59e0b" },
  { id: "rosa", name: "Rosa", detail: "Rosa fuerte", accent: "#f472b6", inkLight: "#be185d", inkDark: "#f9a8d4", accent2: "#8b5cf6" },
  { id: "morado", name: "Morado", detail: "Morado vivo", accent: "#a78bfa", inkLight: "#6d28d9", inkDark: "#c4b5fd", accent2: "#f59e0b" },
  { id: "naranja", name: "Naranja", detail: "Naranja energía", accent: "#fb923c", inkLight: "#c2410c", inkDark: "#fdba74", accent2: "#0ea5e9" },
  { id: "turquesa", name: "Turquesa", detail: "Turquesa fresco", accent: "#2dd4bf", inkLight: "#0f766e", inkDark: "#5eead4", accent2: "#f43f5e" },
  { id: "rojo", name: "Rojo", detail: "Rojo fuerza", accent: "#f87171", inkLight: "#b91c1c", inkDark: "#fca5a5", accent2: "#2563eb" },
];

export const SEASON_THEMES: AppTheme[] = [
  { id: "navidad", name: "Navidad", detail: "Verde pino y rojo", accent: "#22c55e", inkLight: "#15803d", inkDark: "#86efac", accent2: "#dc2626" },
  { id: "ano-nuevo", name: "Año Nuevo", detail: "Dorado de celebración", accent: "#eab308", inkLight: "#a16207", inkDark: "#fde047", accent2: "#7c3aed" },
  { id: "primavera", name: "Primavera", detail: "Rosa flor y verde hoja", accent: "#f472b6", inkLight: "#be185d", inkDark: "#fbcfe8", accent2: "#65a30d" },
  { id: "verano", name: "Verano", detail: "Sol y cielo", accent: "#f59e0b", inkLight: "#b45309", inkDark: "#fcd34d", accent2: "#0284c7" },
  { id: "otono", name: "Otoño", detail: "Hojas y calabaza", accent: "#ea580c", inkLight: "#9a3412", inkDark: "#fdba74", accent2: "#a16207" },
  { id: "muertos", name: "Día de Muertos", detail: "Morado y cempasúchil", accent: "#a855f7", inkLight: "#7e22ce", inkDark: "#d8b4fe", accent2: "#f97316" },
];

export const ALL_THEMES: AppTheme[] = [...COLOR_THEMES, ...SEASON_THEMES];

const THEME_KEY = "ejercicio-y-nutricion:tema:v1";

export function loadTheme(): AppTheme {
  try {
    const id = window.localStorage.getItem(THEME_KEY);
    return ALL_THEMES.find((t) => t.id === id) ?? COLOR_THEMES[0]!;
  } catch {
    return COLOR_THEMES[0]!;
  }
}

export function applyTheme(theme: AppTheme): void {
  try {
    window.localStorage.setItem(THEME_KEY, theme.id);
  } catch {
    // Sin almacenamiento: el tema dura la visita.
  }
  const styleId = "app-user-theme";
  let el = document.getElementById(styleId) as HTMLStyleElement | null;
  if (!el) {
    el = document.createElement("style");
    el.id = styleId;
    document.head.appendChild(el);
  }
  el.textContent = `:root{--accent:${theme.accent};--accent-ink:${theme.inkLight};--accent-2:${theme.accent2};--space-accent:${theme.accent}}@media (prefers-color-scheme: dark){:root{--accent-ink:${theme.inkDark}}}`;
}


export interface UiState {
  country: Country;
  lang: Lang;
  setCountryCode: (code: string) => void;
  setLang: (lang: Lang) => void;
  theme: AppTheme;
  setThemeId: (id: string) => void;
}

export const UiContext = createContext<UiState>({
  country: COUNTRIES[0]!,
  lang: "es",
  setCountryCode: () => {},
  setLang: () => {},
  theme: COLOR_THEMES[0]!,
  setThemeId: () => {},
});

export const useUi = (): UiState => useContext(UiContext);

const PREFS_KEY = "ejercicio-y-nutricion:pais-idioma:v1";

export function loadUiPrefs(): { countryCode: string; lang: Lang } {
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { countryCode?: string; lang?: Lang };
      const country = COUNTRIES.find((c) => c.code === parsed.countryCode);
      if (country) {
        return {
          countryCode: country.code,
          lang: parsed.lang ?? country.lang,
        };
      }
    }
  } catch {
    // Sin almacenamiento: valores por defecto (México, español).
  }
  return { countryCode: "MX", lang: "es" };
}

export function persistUiPrefs(countryCode: string, lang: Lang): void {
  try {
    window.localStorage.setItem(PREFS_KEY, JSON.stringify({ countryCode, lang }));
  } catch {
    // Sin almacenamiento: la elección dura lo que dure la visita.
  }
}

/* ------------------------- Diccionario de interfaz ------------------------ */

const UI = {
  es: {
    hoy: "Hoy", rutina: "Mi rutina", metas: "Metas", dieta: "Mi dieta",
    recetas: "Recetas", evaluacion: "Evaluación", ejercicios: "Ejercicios", progreso: "Progreso",
    casa: "En casa", mujeres: "Mujeres", hombres: "Hombres", musica: "Música", comida: "Comida", personalizar: "Personalizar",
    calendario: "Calendario",
    cuenta: "Cuenta", cerrarSesion: "Cerrar sesión", verVideo: "Ver video",
    cerrarVideo: "Cerrar video", escucharGuia: "Escuchar a tu guía",
    miDoctor: "Mi doctor", preguntaNutriologo: "Pregunta al nutriólogo",
    pais: "País", idioma: "Idioma", colorFavorito: "Tu color favorito",
    temporadas: "Temáticas de temporada", secciones: "Secciones",
    menu: "Menú", cerrarMenu: "Cerrar el menú",
  },
  en: {
    hoy: "Today", rutina: "My routine", metas: "Goals", dieta: "My diet",
    recetas: "Recipes", evaluacion: "Assessment", ejercicios: "Exercises", progreso: "Progress",
    casa: "At home", mujeres: "Women", hombres: "Men", musica: "Music", comida: "Food", personalizar: "Customize",
    calendario: "Calendar",
    cuenta: "Account", cerrarSesion: "Log out", verVideo: "Watch video",
    cerrarVideo: "Close video", escucharGuia: "Listen to your guide",
    miDoctor: "My doctor", preguntaNutriologo: "Ask the nutritionist",
    pais: "Country", idioma: "Language", colorFavorito: "Your favorite color",
    temporadas: "Seasonal themes", secciones: "Sections",
    menu: "Menu", cerrarMenu: "Close menu",
  },
  pt: {
    hoy: "Hoje", rutina: "Minha rotina", metas: "Metas", dieta: "Minha dieta",
    recetas: "Receitas", evaluacion: "Avaliação", ejercicios: "Exercícios", progreso: "Progresso",
    casa: "Em casa", mujeres: "Mulheres", hombres: "Homens", musica: "Música", comida: "Comida", personalizar: "Personalizar",
    calendario: "Calendário",
    cuenta: "Conta", cerrarSesion: "Sair", verVideo: "Ver vídeo",
    cerrarVideo: "Fechar vídeo", escucharGuia: "Ouvir sua guia",
    miDoctor: "Meu médico", preguntaNutriologo: "Pergunte ao nutricionista",
    pais: "País", idioma: "Idioma", colorFavorito: "Sua cor favorita",
    temporadas: "Temas de temporada", secciones: "Seções",
    menu: "Menu", cerrarMenu: "Fechar o menu",
  },
  fr: {
    hoy: "Aujourd'hui", rutina: "Ma routine", metas: "Objectifs", dieta: "Mon régime",
    recetas: "Recettes", evaluacion: "Évaluation", ejercicios: "Exercices", progreso: "Progrès",
    casa: "À la maison", mujeres: "Femmes", hombres: "Hommes", musica: "Musique", comida: "Repas", personalizar: "Personnaliser",
    calendario: "Calendrier",
    cuenta: "Compte", cerrarSesion: "Se déconnecter", verVideo: "Voir la vidéo",
    cerrarVideo: "Fermer la vidéo", escucharGuia: "Écouter ton guide",
    miDoctor: "Mon médecin", preguntaNutriologo: "Demander au nutritionniste",
    pais: "Pays", idioma: "Langue", colorFavorito: "Ta couleur préférée",
    temporadas: "Thèmes de saison", secciones: "Sections",
    menu: "Menu", cerrarMenu: "Fermer le menu",
  },
  de: {
    hoy: "Heute", rutina: "Mein Plan", metas: "Ziele", dieta: "Meine Ernährung",
    recetas: "Rezepte", evaluacion: "Bewertung", ejercicios: "Übungen", progreso: "Fortschritt",
    casa: "Zu Hause", mujeres: "Frauen", hombres: "Männer", musica: "Musik", comida: "Essen", personalizar: "Anpassen",
    calendario: "Kalender",
    cuenta: "Konto", cerrarSesion: "Abmelden", verVideo: "Video ansehen",
    cerrarVideo: "Video schließen", escucharGuia: "Höre deinen Guide",
    miDoctor: "Mein Arzt", preguntaNutriologo: "Frag den Ernährungsberater",
    pais: "Land", idioma: "Sprache", colorFavorito: "Deine Lieblingsfarbe",
    temporadas: "Saisonale Themen", secciones: "Bereiche",
    menu: "Menü", cerrarMenu: "Menü schließen",
  },
} as const;

export type UiKey = keyof (typeof UI)["es"];

export function uiText(lang: Lang, key: UiKey): string {
  return UI[lang][key];
}

/* --------------------- Traducción de contenidos (con caché) ---------------- */

const memCache = new Map<string, string>();
const LS_TR_PREFIX = "ejercicio-y-nutricion:traducciones:v1:";

function lsRead(lang: Lang, text: string): string | null {
  try {
    const raw = window.localStorage.getItem(`${LS_TR_PREFIX}${lang}`);
    if (!raw) return null;
    const dict = JSON.parse(raw) as Record<string, string>;
    return dict[text] ?? null;
  } catch {
    return null;
  }
}

function lsWrite(lang: Lang, text: string, translated: string): void {
  try {
    const key = `${LS_TR_PREFIX}${lang}`;
    const raw = window.localStorage.getItem(key);
    const dict = raw ? (JSON.parse(raw) as Record<string, string>) : {};
    dict[text] = translated;
    window.localStorage.setItem(key, JSON.stringify(dict));
  } catch {
    // Si el almacenamiento se llena, la caché en memoria sigue sirviendo.
  }
}

function cached(lang: Lang, text: string): string | null {
  return memCache.get(`${lang}:${text}`) ?? lsRead(lang, text);
}

// Traduce los textos dados al idioma elegido (si no es español). Muestra
// el español mientras la traducción llega y luego se actualiza solo.
export function useTranslated(texts: string[]): string[] {
  const { lang } = useUi();
  const [, setVersion] = useState(0);
  const joined = texts.join("");
  useEffect(() => {
    if (lang === "es") return;
    const missing = texts.filter((t) => t !== "" && !cached(lang, t));
    if (missing.length === 0) return;
    let cancelled = false;
    void (async () => {
      for (let i = 0; i < missing.length; i += 40) {
        const chunk = missing.slice(i, i + 40);
        try {
          const res = await api.translateTexts({
            targetLang: lang as "en" | "pt" | "fr" | "de",
            texts: chunk,
          });
          chunk.forEach((t, j) => {
            const tr = res.translations[j];
            if (tr) {
              memCache.set(`${lang}:${t}`, tr);
              lsWrite(lang, t, tr);
            }
          });
        } catch {
          // Sin traducción disponible: se queda el español.
        }
      }
      if (!cancelled) setVersion((v) => v + 1);
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, joined]);
  if (lang === "es") return texts;
  return texts.map((t) => cached(lang, t) ?? t);
}
