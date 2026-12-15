// «Conteo todo el día» (orden de Salvador 2026-12-13: «también
// la quiero en la página, arregla ese problema»). Máximo esfuerzo
// real en web/PWA para que el sistema no duerma la página y el
// pedómetro (DeviceMotion, en StepsFeatures.tsx) siga contando
// con la pantalla apagada:
//
// 1) Audio silencioso en bucle: un oscilador Web Audio con
//    ganancia casi cero (0.0001, inaudible) y un <audio> con un
//    WAV silencioso en loop. Android trata la página como
//    reproducción activa y no la congela tan fácil.
// 2) Media Session: título «Contando tus pasos», artista
//    «Ejercicio y Nutrición», playbackState "playing" y
//    controles play/pause del sistema que activan/detienen el
//    modo. Así el sistema la trata como reproducción activa y
//    muestra los controles en la notificación/pantalla de
//    bloqueo (donde el navegador lo soporta).
// 3) Wake Lock de pantalla SOLO mientras la página está visible:
//    se pide al arrancar si está visible, se libera al ocultar y
//    se re-adquiere al volver visible si el modo sigue activo.
//    OJO, honesto: Wake Lock NO funciona con la pantalla apagada
//    ni impide que el usuario la apague; solo evita que se apague
//    sola mientras la página se ve. Con pantalla apagada lo que
//    mantiene vivo el conteo es el audio + Media Session, y ni
//    así hay garantía: Android/iOS pueden matar la página igual
//    (batería, memoria). En iPhone, Safari suele suspender la
//    página al bloquear; ahí el relleno viene del reloj
//    conectado (Google Health/Polar), no de este modo.
//
// Todo arranca tras el gesto del usuario (el clic en «Conteo
// todo el día»): el navegador no deja sonar audio sin gesto, así
// que al reabrir la app el modo se ofrece como «reanudar» con un
// toque, nunca promete arrancar solo.

export const STEP_COUNTER_KEY = "pasos-contador-activo";
export const STEP_ALL_DAY_KEY = "pasos-conteo-todo-el-dia";

export interface StepKeepAliveHandlers {
  onPlay: () => void;
  onPause: () => void;
}

export interface StepKeepAliveHandle {
  stop: () => void;
}

// WAV silencioso de 1 segundo (8 kHz, mono, 16 bits) generado en
// memoria: el <audio> en loop es lo que Android reconoce como
// reproducción para la Media Session. Función pura, probada en
// scripts de prueba sin navegador.
export function makeSilentWavBytes(): Uint8Array {
  const sampleRate = 8000;
  const seconds = 1;
  const dataSize = sampleRate * seconds * 2;
  const bytes = new Uint8Array(44 + dataSize);
  const view = new DataView(bytes.buffer);
  const writeAscii = (offset: number, text: string) => {
    for (let i = 0; i < text.length; i++) {
      view.setUint8(offset + i, text.charCodeAt(i));
    }
  };
  writeAscii(0, "RIFF");
  view.setUint32(4, 36 + dataSize, true);
  writeAscii(8, "WAVE");
  writeAscii(12, "fmt ");
  view.setUint32(16, 16, true); // tamaño del bloque fmt
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true); // bytes por segundo
  view.setUint16(32, 2, true); // bytes por muestra
  view.setUint16(34, 16, true); // bits por muestra
  writeAscii(36, "data");
  view.setUint32(40, dataSize, true);
  // Las muestras quedan en cero: silencio total.
  return bytes;
}

interface WakeLockSentinelLike {
  release: () => Promise<void>;
  addEventListener?: (type: string, cb: () => void) => void;
}

export function startStepKeepAlive(
  handlers: StepKeepAliveHandlers,
): StepKeepAliveHandle {
  const nav = globalThis.navigator as Navigator & {
    wakeLock?: { request: (type: "screen") => Promise<WakeLockSentinelLike> };
    mediaSession?: MediaSession;
  };
  const doc = globalThis.document as Document | undefined;
  let stopped = false;

  // --- Audio silencioso: oscilador Web Audio, ganancia 0.0001 ---
  let audioCtx: AudioContext | null = null;
  try {
    const Ctor =
      (globalThis as { AudioContext?: typeof AudioContext }).AudioContext ??
      (globalThis as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (Ctor) {
      audioCtx = new Ctor();
      const oscillator = audioCtx.createOscillator();
      oscillator.type = "sine";
      oscillator.frequency.value = 30;
      const gain = audioCtx.createGain();
      gain.gain.value = 0.0001; // casi cero: inaudible, pero «suena»
      oscillator.connect(gain);
      gain.connect(audioCtx.destination);
      oscillator.start();
      if (audioCtx.state === "suspended") {
        void audioCtx.resume().catch(() => {});
      }
    }
  } catch {
    audioCtx = null; // sin Web Audio: queda el <audio> en loop
  }

  // --- <audio> silencioso en loop (reproducción para el sistema) ---
  let audioEl: HTMLAudioElement | null = null;
  let audioUrl = "";
  try {
    const AudioCtor = (globalThis as { Audio?: typeof Audio }).Audio;
    if (AudioCtor && typeof URL !== "undefined" && URL.createObjectURL) {
      audioUrl = URL.createObjectURL(
        new Blob([makeSilentWavBytes() as BlobPart], { type: "audio/wav" }),
      );
      audioEl = new AudioCtor(audioUrl);
      audioEl.loop = true;
      audioEl.volume = 0.001; // el archivo ya es silencio total
      void audioEl.play().catch(() => {});
    }
  } catch {
    audioEl = null;
  }

  // --- Media Session: controles del sistema ---
  try {
    if (nav?.mediaSession) {
      const MetadataCtor = (
        globalThis as { MediaMetadata?: typeof MediaMetadata }
      ).MediaMetadata;
      if (MetadataCtor) {
        nav.mediaSession.metadata = new MetadataCtor({
          title: "Contando tus pasos",
          artist: "Ejercicio y Nutrición",
          album: "Conteo todo el día",
        });
      }
      nav.mediaSession.playbackState = "playing";
      nav.mediaSession.setActionHandler("play", () => handlers.onPlay());
      nav.mediaSession.setActionHandler("pause", () => handlers.onPause());
    }
  } catch {
    /* sin Media Session: el audio en loop sigue ayudando */
  }

  // --- Wake Lock: solo con la página visible (ver cabecera) ---
  let wakeLock: WakeLockSentinelLike | null = null;
  const acquireWakeLock = () => {
    if (stopped || wakeLock || !nav?.wakeLock) return;
    if (doc && doc.visibilityState !== "visible") return;
    nav.wakeLock
      .request("screen")
      .then((sentinel) => {
        if (stopped) {
          void sentinel.release().catch(() => {});
          return;
        }
        wakeLock = sentinel;
        sentinel.addEventListener?.("release", () => {
          if (wakeLock === sentinel) wakeLock = null;
        });
      })
      .catch(() => {});
  };
  const releaseWakeLock = () => {
    const sentinel = wakeLock;
    wakeLock = null;
    if (sentinel) void sentinel.release().catch(() => {});
  };
  const onVisibility = () => {
    if (!doc) return;
    if (doc.visibilityState === "visible") {
      // Volvió a verse y el modo sigue activo: re-adquirir.
      acquireWakeLock();
    } else {
      // Oculta: soltar. Wake Lock no funciona con pantalla
      // apagada y no debe impedir apagarla.
      releaseWakeLock();
    }
  };
  doc?.addEventListener?.("visibilitychange", onVisibility);
  acquireWakeLock();

  return {
    stop: () => {
      if (stopped) return;
      stopped = true;
      doc?.removeEventListener?.("visibilitychange", onVisibility);
      releaseWakeLock();
      try {
        if (nav?.mediaSession) {
          nav.mediaSession.playbackState = "paused";
          nav.mediaSession.setActionHandler("play", null);
          nav.mediaSession.setActionHandler("pause", null);
          nav.mediaSession.metadata = null;
        }
      } catch {
        /* nada que limpiar */
      }
      try {
        audioEl?.pause();
        if (audioEl) audioEl.src = "";
      } catch {
        /* ya estaba parado */
      }
      if (audioUrl && typeof URL !== "undefined" && URL.revokeObjectURL) {
        URL.revokeObjectURL(audioUrl);
      }
      if (audioCtx) {
        // Cerrar el contexto apaga el oscilador y libera el audio.
        void audioCtx.close().catch(() => {});
        audioCtx = null;
      }
    },
  };
}
