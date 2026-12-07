// Prueba del menú hamburguesa (☰) — orden de Salvador, 2026-12-06:
// el botón abre un panel lateral con TODAS las secciones de la app,
// las mismas del arreglo `tabs`, con los mismos nombres y en el mismo
// orden que la barra de pestañas. La barra se queda como está.
// Uso: npx tsx scripts/test-menu-hamburguesa.ts
// Prueba estructural por texto (sin importar App.tsx: los imports de
// medios solo los resuelve el plugin de vite, no tsx). Verifica que:
// 1) existe el botón ☰ en la barra fija, con aria-label de "menu",
// 2) el panel lista las secciones desde el arreglo `tabs` (no otra
//    lista hardcodeada), en el mismo orden,
// 3) al picar una sección se navega (setTab) y el menú se cierra,
// 4) la sección actual se marca como activa (aria-pressed),
// 5) el menú se cierra con la X y al picar fuera del panel,
// 6) las claves de texto "menu" y "cerrarMenu" existen en los 5 idiomas.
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

// 1) Botón ☰ en la barra de pestañas (la barra fija sticky top-0).
const navMatch = src.match(
  /<nav[\s\S]*?aria-label=\{uiText\(lang, "secciones"\)\}[\s\S]*?<\/nav>/,
);
const nav = navMatch ? navMatch[0] : "";
check(
  "botón ☰ dentro de la barra fija de pestañas",
  nav.includes("☰") && nav.includes('aria-label={uiText(lang, "menu")}'),
);
check(
  "el botón ☰ abre el menú (setMenuOpen(true))",
  nav.includes("setMenuOpen(true)"),
);
check(
  "la barra de pestañas sigue listando `tabs` como antes",
  nav.includes("tabs.map((t) => ("),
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

console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
