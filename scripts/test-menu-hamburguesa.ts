// Prueba del menú hamburguesa (☰) — orden de Salvador, 2026-12-06:
// el botón abre un panel lateral con TODAS las secciones de la app,
// las mismas del arreglo `tabs`, con los mismos nombres y en el mismo
// orden. Cambio 2026-12-06: la barra de arriba ya NO muestra las
// pestañas, solo el botón ☰; las secciones se abren desde el menú.
// Uso: npx tsx scripts/test-menu-hamburguesa.ts
// Prueba estructural por texto (sin importar App.tsx: los imports de
// medios solo los resuelve el plugin de vite, no tsx). Verifica que:
// 1) existe el botón ☰ en la barra fija, con aria-label de "menu",
//    y la barra ya NO renderiza los botones de las pestañas (solo el ☰),
// 2) el panel lista las secciones desde el arreglo `tabs` (no otra
//    lista hardcodeada), en el mismo orden,
// 3) al picar una sección se navega (setTab) y el menú se cierra,
// 4) la sección actual se marca como activa (aria-pressed),
// 5) el menú se cierra con la X y al picar fuera del panel,
// 6) las claves de texto "menu" y "cerrarMenu" existen en los 5 idiomas,
// 7) el arreglo `tabs` sigue con las 21 secciones (las 2 de panel
//    —nutriólogo y gym— son aparte, solo para esas cuentas).
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = readFileSync(path.join(root, "client/src/App.tsx"), "utf8");
const i18n = readFileSync(path.join(root, "client/src/i18n.ts"), "utf8");

let pass = 0;
let fail = 0;
function check(name: string, ok: boolean, extra = "") {
  if (ok) {
    pass++;
    console.log(`  PASS ${name}`);
  } else {
    fail++;
    console.log(`  FAIL ${name}${extra ? ` — ${extra}` : ""}`);
  }
}

// 1) Botón ☰ en la barra fija (sticky top-0): la barra solo lleva
// el ☰, ya NO los botones de las pestañas.
const navMatch = src.match(
  /<nav[\s\S]*?aria-label=\{uiText\(lang, "secciones"\)\}[\s\S]*?<\/nav>/,
);
const nav = navMatch ? navMatch[0] : "";
check(
  "botón ☰ dentro de la barra fija (solo el ☰)",
  nav.includes("☰") && nav.includes('aria-label={uiText(lang, "menu")}'),
);
check(
  "el botón ☰ abre el menú (setMenuOpen(true))",
  nav.includes("setMenuOpen(true)"),
);
check(
  "la barra sigue fija arriba (sticky top-0)",
  nav.includes("sticky top-0"),
);
check(
  "la barra ya NO lista las pestañas (sin tabs.map en el nav)",
  !nav.includes("tabs.map"),
);
check(
  "la barra ya NO muestra nombres de pestañas (sin t.label en el nav)",
  !nav.includes("{t.label}"),
);
check(
  "la barra ya NO marca pestaña activa (sin aria-pressed en el nav)",
  !nav.includes("aria-pressed"),
);
const navButtons = (nav.match(/<button/g) ?? []).length;
check(
  "la barra solo tiene un botón (el ☰)",
  navButtons === 1,
  `botones en la barra: ${navButtons}`,
);

// 2) El panel del menú lista las secciones desde `tabs`.
const panelMatch = src.match(
  /Panel del menú hamburguesa[\s\S]*?\{menuOpen && \(([\s\S]*?)\)\}\s*\n\s*\{panelCheckFailed/,
);
const panel = panelMatch ? panelMatch[1] : "";
check("existe el panel del menú (menuOpen && ...)", panel.length > 0);
check(
  "el panel lista las secciones desde el arreglo `tabs`",
  panel.includes("tabs.map((t) => ("),
);
check(
  "el panel usa los mismos nombres que la barra (t.label)",
  panel.includes("{t.label}"),
);

// 3) Al picar una sección se navega y el menú se cierra.
check(
  "picar una sección navega (setTab) y cierra el menú",
  /onClick=\{\(\) => \{\s*setTab\(t\.id\);\s*setMenuOpen\(false\);/.test(panel),
);

// 4) La sección actual se marca como activa.
check(
  "la sección actual se marca activa (aria-pressed)",
  panel.includes("aria-pressed={tab === t.id}"),
);

// 5) Se cierra con la X y al picar fuera del panel.
const closeCount = (panel.match(/setMenuOpen\(false\)/g) ?? []).length;
check(
  "el menú se cierra con la X y al picar fuera (2 cierres)",
  closeCount >= 3,
  `encontrados: ${closeCount}`,
);
check(
  "hay fondo que cubre la pantalla y cierra al picarlo",
  panel.includes("absolute inset-0 bg-black/50"),
);

// 6) Claves de texto en los 5 idiomas.
for (const lang of ["es", "en", "pt", "fr", "de"]) {
  const block = i18n.match(new RegExp(`${lang}: \\{([\\s\\S]*?)\\n  \\},`));
  const body = block ? block[1] : "";
  check(
    `clave "menu" en ${lang}`,
    /menu: "/.test(body),
  );
  check(
    `clave "cerrarMenu" en ${lang}`,
    /cerrarMenu: "/.test(body),
  );
}

// 7) El arreglo `tabs` sigue intacto con las 21 secciones: el menú
// las lista todas y navegar (setTab) no cambió. (21 desde 2026-12-07:
// CALENDARIO es sección propia, justo debajo de HOY.)
const tabsMatch = src.match(
  /const tabs: \{ id: Tab; label: string \}\[\] = \[([\s\S]*?)\n  \];/,
);
const tabsBody = tabsMatch ? tabsMatch[1] : "";
// Entradas base: líneas que empiezan con `{ id: "..." }`. Las 2 de
// panel (nutriólogo y gym) son condicionales (`? [{ id: ... }]`) y no
// cuentan aquí: son aparte, solo para esas cuentas.
const baseTabs = (tabsBody.match(/^\s+\{ id: "[a-z-]+"/gm) ?? []).length;
check(
  "el arreglo `tabs` sigue con las 21 secciones",
  baseTabs === 21,
  `secciones base: ${baseTabs}`,
);
check(
  "el panel usa el mismo arreglo `tabs` para navegar (setTab)",
  panel.includes("setTab(t.id)"),
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
