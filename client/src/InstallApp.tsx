// Botón "Instalar la app": agrega Ejercicio y Nutrición a la pantalla
// de inicio del teléfono para que se abra a pantalla completa, como
// cualquier app, sin la barra del navegador.
//
// - Android/Chrome: el navegador avisa con `beforeinstallprompt` y el
//   botón instala con un toque.
// - iPhone: Safari no da ese aviso; el botón muestra los pasos
//   (Compartir → "Agregar a pantalla de inicio").
// - La app detecta el sistema sola (Android o iPhone) y muestra los
//   pasos de ese sistema, sin que la persona tenga que adivinar.
// - Si la app ya está instalada (abierta desde su icono), el botón no
//   se muestra.
import { useEffect, useState } from "react";

// Evento que Chrome dispara cuando la app se puede instalar. No está
// en la librería de tipos de TypeScript, se declara aquí.
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

function isStandalone(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(display-mode: standalone)").matches) return true;
  // iPhone: Safari marca las apps de inicio con navigator.standalone.
  return (navigator as Navigator & { standalone?: boolean }).standalone === true;
}

function isIOS(): boolean {
  if (typeof window === "undefined") return false;
  return (
    /iphone|ipad|ipod/i.test(navigator.userAgent) &&
    !(window as unknown as { MSStream?: unknown }).MSStream
  );
}

function isAndroid(): boolean {
  if (typeof window === "undefined") return false;
  return /android/i.test(navigator.userAgent);
}

// Sistema detectado solo: "android", "ios" u "otro" (computadora u
// otro teléfono). Se calcula una vez al cargar la pantalla.
type DetectedOS = "android" | "ios" | "otro";

function detectOS(): DetectedOS {
  if (isIOS()) return "ios";
  if (isAndroid()) return "android";
  return "otro";
}

export function InstallAppButton({
  variant,
}: {
  variant: "entrada" | "menu";
}): React.ReactNode {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(() => isStandalone());
  const [showGuide, setShowGuide] = useState(false);
  const [busy, setBusy] = useState(false);
  // Sistema del teléfono, detectado solo al cargar.
  const [os] = useState<DetectedOS>(() => detectOS());

  useEffect(() => {
    if (isStandalone()) {
      setInstalled(true);
      return;
    }
    const onBeforeInstall = (e: Event) => {
      // Guardar el aviso para lanzarlo cuando la persona toque el botón.
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setDeferredPrompt(null);
    };
    const mq = window.matchMedia("(display-mode: standalone)");
    const onDisplayMode = () => {
      if (mq.matches) setInstalled(true);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    mq.addEventListener("change", onDisplayMode);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
      mq.removeEventListener("change", onDisplayMode);
    };
  }, []);

  // Ya instalada: no hay nada que instalar.
  if (installed) return null;

  const handleInstall = async () => {
    if (deferredPrompt) {
      setBusy(true);
      try {
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice.outcome === "accepted") {
          setInstalled(true);
        }
        setDeferredPrompt(null);
      } finally {
        setBusy(false);
      }
      return;
    }
    // Sin aviso del navegador (iPhone u otro): mostrar los pasos.
    setShowGuide((v) => !v);
  };

  const btnCls =
    variant === "entrada"
      ? "font-display w-full rounded-lg bg-[var(--text)] py-3 text-xl font-bold tracking-wide text-[var(--bg)] uppercase"
      : "rounded-full bg-[var(--surface-alt)] px-3 py-1 font-semibold text-[var(--text)]";

  return (
    <div>
      <button type="button" onClick={handleInstall} disabled={busy} className={btnCls}>
        <span className="inline-flex items-center justify-center gap-2">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3v12" />
            <path d="m7 10 5 5 5-5" />
            <path d="M4 21h16" />
          </svg>
          {busy ? "Instalando…" : "Instalar la app"}
        </span>
      </button>
      {!showGuide && os === "android" && deferredPrompt && (
        <p className="mt-2 text-sm text-[var(--dim)]">
          Tu teléfono es Android: instala con un toque.
        </p>
      )}
      {!showGuide && os === "android" && !deferredPrompt && (
        <p className="mt-2 text-sm text-[var(--dim)]">
          Tu teléfono es Android: toca el botón y sigue los pasos.
        </p>
      )}
      {!showGuide && os === "ios" && (
        <p className="mt-2 text-sm text-[var(--dim)]">
          Tu teléfono es iPhone: toca el botón y sigue los pasos.
        </p>
      )}
      {showGuide && (
        <div className="mt-3 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-3 text-left">
          <p className="font-bold">Para tenerla como app en tu inicio:</p>
          {os === "ios" ? (
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-[var(--dim)]">
              <li>
                Toca el botón <strong className="text-[var(--text)]">Compartir</strong>{" "}
                (el cuadrito con la flecha hacia arriba) abajo en Safari.
              </li>
              <li>
                Baja en el menú y toca{" "}
                <strong className="text-[var(--text)]">
                  “Agregar a pantalla de inicio”
                </strong>
                .
              </li>
              <li>
                Toca <strong className="text-[var(--text)]">“Agregar”</strong>{" "}
                arriba a la derecha. Listo: la app queda en tu inicio y se abre
                a pantalla completa, como cualquier app.
              </li>
            </ol>
          ) : os === "android" ? (
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-[var(--dim)]">
              <li>
                Toca los tres puntitos{" "}
                <strong className="text-[var(--text)]">⋮</strong> arriba a la
                derecha en Chrome.
              </li>
              <li>
                Toca{" "}
                <strong className="text-[var(--text)]">“Instalar app”</strong>{" "}
                o{" "}
                <strong className="text-[var(--text)]">
                  “Agregar a pantalla de inicio”
                </strong>
                .
              </li>
              <li>
                Confirma y listo: la app queda en tu inicio y se abre a
                pantalla completa, como cualquier app.
              </li>
            </ol>
          ) : (
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-[var(--dim)]">
              <li>
                En el menú de tu navegador busca{" "}
                <strong className="text-[var(--text)]">“Instalar app”</strong> o{" "}
                <strong className="text-[var(--text)]">
                  “Agregar a pantalla de inicio”
                </strong>
                .
              </li>
              <li>
                Confirma y listo: la app queda en tu inicio y se abre a
                pantalla completa, como cualquier app.
              </li>
            </ol>
          )}
          <button
            type="button"
            onClick={() => setShowGuide(false)}
            className="mt-2 font-semibold text-[var(--dim)] underline"
          >
            Cerrar
          </button>
        </div>
      )}
    </div>
  );
}
