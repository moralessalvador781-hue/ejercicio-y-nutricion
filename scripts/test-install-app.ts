// Prueba del botón "Instalar la app": manifiesto válido, iconos con el
// tamaño correcto, service worker registrado, meta de iOS y el botón
// presente en la entrada y en el menú. No toca la base ni manda nada.
// Uso: npx tsx scripts/test-install-app.ts
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dirname, "..");

let pass = 0;
let fail = 0;
function check(name: string, ok: boolean, extra = "") {
  if (ok) {
    pass++;
    console.log(`  PASS ${name}`);
  } else {
    fail++;
    console.log(`  FAIL ${name} ${extra}`);
  }
}

// Tamaño real de un PNG, leído de su cabecera IHDR (bytes 16-23).
function pngSize(path: string): { w: number; h: number } | null {
  try {
    const b = readFileSync(path);
    if (b.length < 24 || b.readUInt32BE(0) !== 0x89504e47) return null;
    return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
  } catch {
    return null;
  }
}

const manifestPath = join(ROOT, "client/public/manifest.webmanifest");
check("existe manifest.webmanifest", existsSync(manifestPath));
let manifest: {
  name?: string;
  short_name?: string;
  display?: string;
  start_url?: string;
  theme_color?: string;
  background_color?: string;
  icons?: { src: string; sizes: string; purpose?: string }[];
} | null = null;
try {
  manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  check("el manifiesto es JSON válido", true);
} catch {
  check("el manifiesto es JSON válido", false);
}
if (manifest) {
  check("nombre: Ejercicio y Nutrición", manifest.name === "Ejercicio y Nutrición");
  check("nombre corto: Nutrición", manifest.short_name === "Nutrición");
  check("display: standalone (pantalla completa)", manifest.display === "standalone");
  check("start_url: /", manifest.start_url === "/");
  check("theme_color presente", typeof manifest.theme_color === "string" && manifest.theme_color.length > 0);
  check("background_color presente", typeof manifest.background_color === "string" && manifest.background_color.length > 0);
  const icons = manifest.icons ?? [];
  for (const want of ["192x192", "512x512"]) {
    const entry = icons.find((i) => i.sizes === want && !i.purpose);
    check(`icono ${want} declarado`, !!entry);
    if (entry) {
      const size = pngSize(join(ROOT, "client/public", entry.src.replace(/^\//, "")));
      const n = Number(want.split("x")[0]);
      check(`icono ${want} existe y mide ${want}`, size?.w === n && size?.h === n, JSON.stringify(size));
    }
  }
  const maskable = icons.find((i) => i.purpose === "maskable");
  check("icono maskable 512 declarado", !!maskable && maskable.sizes === "512x512");
  if (maskable) {
    const size = pngSize(join(ROOT, "client/public", maskable.src.replace(/^\//, "")));
    check("icono maskable existe y mide 512x512", size?.w === 512 && size?.h === 512, JSON.stringify(size));
  }
}

const indexHtml = readFileSync(join(ROOT, "client/index.html"), "utf8");
check("index.html enlaza el manifiesto", indexHtml.includes('rel="manifest" href="/manifest.webmanifest"'));
check("index.html tiene theme-color", indexHtml.includes('name="theme-color"'));
check("index.html tiene apple-touch-icon", indexHtml.includes('rel="apple-touch-icon"'));
check("index.html marca app capaz en iOS", indexHtml.includes('name="apple-mobile-web-app-capable"'));
check(
  "apple-touch-icon existe y mide 180x180",
  (() => {
    const size = pngSize(join(ROOT, "client/public/icons/apple-touch-icon.png"));
    return size?.w === 180 && size?.h === 180;
  })(),
);

check("existe el service worker public/sw.js", existsSync(join(ROOT, "client/public/sw.js")));
const mainTsx = readFileSync(join(ROOT, "client/src/main.tsx"), "utf8");
check("main.tsx registra /sw.js", mainTsx.includes('navigator.serviceWorker.register("/sw.js")'));

const installSrc = readFileSync(join(ROOT, "client/src/InstallApp.tsx"), "utf8");
check("InstallApp usa beforeinstallprompt", installSrc.includes("beforeinstallprompt"));
check("InstallApp detecta app instalada (display-mode: standalone)", installSrc.includes("display-mode: standalone"));
check("InstallApp detecta iPhone (navigator.standalone)", installSrc.includes("standalone"));
check("InstallApp trae la guía de iPhone", installSrc.includes("Agregar a pantalla de inicio"));
check("InstallApp dice Instalar la app", installSrc.includes("Instalar la app"));
check("InstallApp se esconde al instalar (appinstalled)", installSrc.includes("appinstalled"));

const appTsx = readFileSync(join(ROOT, "client/src/App.tsx"), "utf8");
check("App.tsx importa InstallAppButton", appTsx.includes('from "./InstallApp"'));
const usages = (appTsx.match(/<InstallAppButton variant=/g) ?? []).length;
check("botón en la entrada y en el menú (2 usos)", usages === 2, `usos: ${usages}`);
check("botón en la entrada (variant entrada)", appTsx.includes('<InstallAppButton variant="entrada" />'));
check("botón en el menú (variant menu)", appTsx.includes('<InstallAppButton variant="menu" />'));

console.log(`\n${pass} PASS, ${fail} FAIL`);
if (fail > 0) process.exitCode = 1;
