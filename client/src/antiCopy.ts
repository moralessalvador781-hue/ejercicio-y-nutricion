// Candados anticopia de la app Ejercicio y Nutrición.
// La lógica pura vive aquí para poder probarla sin navegador; el
// cableado (oyentes, marca de agua, escudo) vive en App.tsx.
//
// Honestidad: ningún candado en una app web impide al 100% copiar el
// contenido. El navegador tiene que bajar el código y mostrar el
// contenido para que la app funcione, así que alguien con tiempo y
// conocimiento puede rodear cada uno de estos candados (por ejemplo,
// grabar la pantalla del teléfono con la app al frente, o abrir la app
// en un navegador sin los oyentes). Lo que hacen es ponerlo muy difícil
// para el copiado casual y dejar marcado de quién salió cualquier
// grabación que se comparta.
import { loadGuestSession, loadSession } from "./offline.ts";

// Un campo editable (escribir, pegar su propio texto, menú propio del
// sistema): ahí NO se bloquea ni el menú contextual ni el copiado.
export function isEditableTarget(target: EventTarget | null): boolean {
  if (!target || typeof target !== "object") return false;
  const el = target as HTMLElement;
  const tag = (el.tagName ?? "").toUpperCase();
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  if (el.isContentEditable) return true;
  return false;
}

export type ShortcutEvent = {
  // Puede venir sin tecla: un evento keydown sintético (extensiones,
  // gestores de contraseñas, automatización, algunos teclados virtuales)
  // no siempre trae `key`, y sin la guarda esto rompía la app con
  // "Cannot read properties of undefined (reading 'toLowerCase')".
  key: string | undefined;
  ctrlKey: boolean;
  metaKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
};

// Atajos que abren las herramientas del navegador, el código fuente,
// la impresión o el guardado de la página. Se bloquean con
// preventDefault en el oyente keydown del documento. Copiar (Ctrl+C)
// NO va aquí: el copiado se bloquea aparte con el oyente copy, para
// poder seguir permitiéndolo en los campos de texto.
export function isBlockedShortcut(e: ShortcutEvent): boolean {
  // Sin tecla no hay atajo que bloquear: un keydown sin `key` no es
  // Ctrl+J, F12 ni nada parecido. Antes esto era `e.key.toLowerCase()`
  // directo y cualquier keydown sin tecla tumbaba la app con un error
  // no capturado (banner rojo "Cannot read properties of undefined
  // (reading 'toLowerCase')").
  const key = (e.key ?? "").toLowerCase();
  // F12 abre las herramientas en Chrome, Edge y Firefox.
  if (e.key === "F12") return true;
  const mod = e.ctrlKey || e.metaKey;
  if (!mod) return false;
  // Herramientas del desarrollador (Chrome/Edge/Firefox/Safari).
  if (
    e.shiftKey &&
    (key === "i" || key === "j" || key === "c" || key === "k")
  )
    return true;
  // En Mac: Cmd+Opción+I/J/C también abren las herramientas.
  if (e.metaKey && e.altKey && (key === "i" || key === "j" || key === "c"))
    return true;
  // Ver código fuente, imprimir y guardar la página.
  if (key === "u" || key === "p" || key === "s") return true;
  return false;
}

// Detección de herramientas acopladas por el cambio de tamaño: al
// abrirse a un lado o abajo, la ventana interior se achica frente a la
// exterior. Umbral de 160 px para no dispararse con la barra de
// desplazamiento (~15 px) ni con el zoom. Solo se usa en computadora
// (puntero fino): en el teléfono el teclado virtual también achica la
// ventana interior y daría falsos positivos.
export function devToolsOpenBySize(
  outerWidth: number,
  innerWidth: number,
  outerHeight: number,
  innerHeight: number,
  threshold = 160,
): boolean {
  return (
    outerWidth - innerWidth > threshold ||
    outerHeight - innerHeight > threshold
  );
}

// Espera breve antes de decidir si el escudo se tapa al perder el foco
// de la ventana: al tocar un video de YouTube incrustado el navegador
// dispara blur, pero el foco se asienta dentro del iframe en ese
// instante; con 100 ms basta para que document.hasFocus() ya diga la
// verdad, y el retraso es imperceptible cuando el usuario de verdad
// cambia de ventana o de aplicación.
export const WINDOW_BLUR_SHIELD_DELAY_MS = 100;

// Al hacer clic dentro de un iframe incrustado (el video de YouTube),
// la ventana dispara blur, pero el documento sigue teniendo el foco:
// el iframe es parte de la página, así que el usuario sigue dentro de
// la app y el escudo NO debe tapar el contenido. Solo se tapa cuando
// el documento de verdad perdió el foco (cambio de ventana o de
// aplicación). La pestaña oculta se maneja aparte con
// visibilitychange, así que cambiar de pestaña sigue tapando el
// contenido aunque el foco estuviera en el iframe.
export function shouldShieldOnWindowBlur(documentHasFocus: boolean): boolean {
  return !documentHasFocus;
}

export function isDesktopPointer(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(pointer:fine)").matches;
}

// Identidad de quien está viendo la app: el usuario de la sesión, o el
// correo de la prueba si todavía no creó su usuario. Se lee del
// almacenamiento del dispositivo, que es donde vive la sesión.
export function currentWatermarkIdentity(): string | null {
  try {
    const session = loadSession();
    if (session?.username) return session.username;
    const guest = loadGuestSession();
    if (guest?.email) return guest.email;
  } catch {
    // Sin almacenamiento (por ejemplo, en pruebas): sin identidad.
  }
  return null;
}

// Texto de la marca de agua personal: si se sabe quién está viendo,
// lleva su nombre para que cualquier grabación quede marcada con su
// origen; si no, solo el aviso genérico.
export function watermarkLabel(identity: string | null): string {
  const clean = (identity ?? "").trim();
  if (!clean) return "Ejercicio y Nutrición · Contenido protegido";
  return `Ejercicio y Nutrición · @${clean}`;
}
