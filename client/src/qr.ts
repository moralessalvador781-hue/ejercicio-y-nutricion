// Código QR de entrada del paciente: su dieta lleva un QR con el
// texto "Escanea para entrar" que codifica su usuario y su código de
// acceso. Al escanearlo se abre la app y entra directo (si está
// activo: membresía propia, gym o pago confirmado de su nutriólogo).
// El QR se dibuja igual en digital (SVG) y en el PDF (rectángulos
// vectoriales, nítidos al imprimir). Sin dependencias de red: se
// genera en el dispositivo, también sin internet.
import qrcode from "qrcode-generator";

// URL de entrada por QR: abre la app con el usuario y el código del
// paciente. Se arma con el origen actual para que sirva en cualquier
// despliegue (en vivo, onrender.com).
export function qrLoginUrl(username: string, code: string): string {
  const origin =
    typeof window !== "undefined" && window.location.origin
      ? window.location.origin
      : "https://ejercicio-y-nutricion.onrender.com";
  return `${origin}/?qr=1&u=${encodeURIComponent(username)}&c=${encodeURIComponent(code)}`;
}

// Matriz del QR (true = módulo oscuro). typeNumber 0 = tamaño
// automático según el texto; nivel M (15% de corrección).
export function qrModules(text: string): boolean[][] {
  const qr = qrcode(0, "M");
  qr.addData(text);
  qr.make();
  const n = qr.getModuleCount();
  const out: boolean[][] = [];
  for (let r = 0; r < n; r++) {
    const row: boolean[] = [];
    for (let c = 0; c < n; c++) row.push(qr.isDark(r, c));
    out.push(row);
  }
  return out;
}

// Parámetros de la URL de entrada por QR (?qr=1&u=...&c=...), o null
// si esta apertura no viene de un QR.
export function readQrLoginParams(): { username: string; code: string } | null {
  if (typeof window === "undefined") return null;
  const params = new URLSearchParams(window.location.search);
  if (params.get("qr") !== "1") return null;
  const username = (params.get("u") ?? "").trim();
  const code = (params.get("c") ?? "").trim();
  if (!username || !code) return null;
  return { username, code };
}

// Quita los parámetros del QR de la barra de direcciones después de
// entrar (para que el código no quede a la vista ni se reintente al
// recargar).
export function clearQrLoginParams(): void {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  url.searchParams.delete("qr");
  url.searchParams.delete("u");
  url.searchParams.delete("c");
  window.history.replaceState(null, "", url.toString());
}
