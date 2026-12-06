// Prueba de los candados anticopia.
// Uso: npx tsx scripts/test-anticopy.ts
// Pruebas puras, sin base de datos ni navegador: los atajos bloqueados,
// la detección de herramientas por tamaño de ventana, la marca de agua
// personal y qué objetivos se consideran campos editables viven en
// client/src/antiCopy.ts. El cableado (oyentes en App.tsx, CSS de
// impresión en theme.css) se verifica con el build del cliente.
import {
  currentWatermarkIdentity,
  devToolsOpenBySize,
  isBlockedShortcut,
  isDesktopPointer,
  isEditableTarget,
  shouldShieldOnWindowBlur,
  watermarkLabel,
  WINDOW_BLUR_SHIELD_DELAY_MS,
  type ShortcutEvent,
} from "../client/src/antiCopy.ts";

let pass = 0;
let fail = 0;
function check(name: string, cond: boolean, extra?: string) {
  if (cond) {
    pass++;
    console.log(`  PASS ${name}`);
  } else {
    fail++;
    console.log(`  FAIL ${name}${extra ? ` — ${extra}` : ""}`);
  }
}

function key(
  over: Partial<ShortcutEvent> & { key: string },
): ShortcutEvent {
  return {
    key: over.key,
    ctrlKey: over.ctrlKey ?? false,
    metaKey: over.metaKey ?? false,
    shiftKey: over.shiftKey ?? false,
    altKey: over.altKey ?? false,
  };
}

/* ------------------- Atajos bloqueados ------------------- */

check("F12 se bloquea", isBlockedShortcut(key({ key: "F12" })));
check(
  "Ctrl+Shift+I se bloquea",
  isBlockedShortcut(key({ key: "I", ctrlKey: true, shiftKey: true })),
);
check(
  "Cmd+Shift+J se bloquea",
  isBlockedShortcut(key({ key: "j", metaKey: true, shiftKey: true })),
);
check(
  "Ctrl+Shift+C se bloquea",
  isBlockedShortcut(key({ key: "C", ctrlKey: true, shiftKey: true })),
);
check(
  "Ctrl+Shift+K se bloquea (consola de Firefox)",
  isBlockedShortcut(key({ key: "K", ctrlKey: true, shiftKey: true })),
);
check(
  "Cmd+Opción+I se bloquea (Mac)",
  isBlockedShortcut(key({ key: "i", metaKey: true, altKey: true })),
);
check(
  "Ctrl+U se bloquea (ver código fuente)",
  isBlockedShortcut(key({ key: "u", ctrlKey: true })),
);
check(
  "Cmd+U se bloquea",
  isBlockedShortcut(key({ key: "U", metaKey: true })),
);
check(
  "Ctrl+P se bloquea (imprimir)",
  isBlockedShortcut(key({ key: "p", ctrlKey: true })),
);
check(
  "Ctrl+S se bloquea (guardar la página)",
  isBlockedShortcut(key({ key: "s", ctrlKey: true })),
);
check(
  "una tecla sola no se bloquea",
  !isBlockedShortcut(key({ key: "i" })),
);
check(
  "Ctrl+C NO se bloquea aquí (el copiado se maneja aparte)",
  !isBlockedShortcut(key({ key: "c", ctrlKey: true })),
);
check(
  "Ctrl+F no se bloquea (buscar sigue funcionando)",
  !isBlockedShortcut(key({ key: "f", ctrlKey: true })),
);
check("F5 no se bloquea (recargar sigue funcionando)", !isBlockedShortcut(key({ key: "F5" })));

/* ------------------- Herramientas por tamaño ------------------- */

check(
  "ventana interior 200 px más angosta: herramientas abiertas",
  devToolsOpenBySize(1200, 1000, 800, 800),
);
check(
  "ventana interior 200 px más baja: herramientas abiertas",
  devToolsOpenBySize(1200, 1200, 900, 700),
);
check(
  "diferencia de 100 px: no se dispara (barra de desplazamiento)",
  !devToolsOpenBySize(1200, 1100, 800, 790),
);
check(
  "diferencia de 15 px: no se dispara",
  !devToolsOpenBySize(1200, 1185, 800, 800),
);
check(
  "diferencia justo en el umbral (160 px): no se dispara",
  !devToolsOpenBySize(1200, 1040, 800, 800),
);
check(
  "diferencia de 161 px: se dispara",
  devToolsOpenBySize(1200, 1039, 800, 800),
);

/* ------------------- Marca de agua personal ------------------- */

check(
  "la marca lleva el usuario con @",
  watermarkLabel("salvador") === "Ejercicio y Nutrición · @salvador",
  watermarkLabel("salvador"),
);
check(
  "la marca recorta espacios del usuario",
  watermarkLabel("  chaparrita ") ===
    "Ejercicio y Nutrición · @chaparrita",
);
check(
  "sin identidad sale el aviso genérico",
  watermarkLabel(null) === "Ejercicio y Nutrición · Contenido protegido",
);
check(
  "identidad vacía sale el aviso genérico",
  watermarkLabel("   ") === "Ejercicio y Nutrición · Contenido protegido",
);
check(
  "sin navegador no hay identidad (null, sin romper)",
  currentWatermarkIdentity() === null,
);
check(
  "sin navegador no hay puntero de computadora",
  isDesktopPointer() === false,
);

/* ------------------- Campos editables ------------------- */

check(
  "INPUT es editable (menú y copiado permitidos)",
  isEditableTarget({ tagName: "INPUT" } as unknown as EventTarget),
);
check(
  "TEXTAREA es editable",
  isEditableTarget({ tagName: "TEXTAREA" } as unknown as EventTarget),
);
check(
  "SELECT es editable",
  isEditableTarget({ tagName: "SELECT" } as unknown as EventTarget),
);
check(
  "el nombre del elemento no depende de mayúsculas",
  isEditableTarget({ tagName: "input" } as unknown as EventTarget),
);
check(
  "un DIV normal no es editable",
  !isEditableTarget({ tagName: "DIV" } as unknown as EventTarget),
);
check(
  "un elemento con contenteditable sí es editable",
  isEditableTarget({
    tagName: "DIV",
    isContentEditable: true,
  } as unknown as EventTarget),
);
check("sin objetivo no es editable", !isEditableTarget(null));

/* ------------------- Escudo al perder el foco ------------------- */
// Tocar un video de YouTube incrustado dispara blur en la ventana,
// pero el documento sigue con el foco (el iframe es parte de la
// página): el escudo NO debe tapar el video. Solo se tapa cuando el
// documento de verdad perdió el foco (cambio de ventana o de app).

check(
  "blur con el foco dentro del iframe (video de YouTube): no se tapa",
  !shouldShieldOnWindowBlur(true),
);
check(
  "blur con el documento sin foco (cambio de ventana): sí se tapa",
  shouldShieldOnWindowBlur(false),
);
check(
  "la espera para asentar el foco es breve (100 ms)",
  WINDOW_BLUR_SHIELD_DELAY_MS === 100,
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail > 0 ? 1 : 0);
