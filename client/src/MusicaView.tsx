import { useEffect, useRef, useState } from "react";
import { PLAYLISTS, type Track } from "./music";
import { siguienteCancion } from "./musicPlayback";

// Música como estaba antes (orden de Salvador 2026-12-14): solo las
// canciones guardadas originales de la app (1,132 en el bucket
// alterno, comprimidas a 160 kbps), con reproductor simple.
// Sin videos de YouTube, sin Spotify y sin descarga automática de
// 1,500: cada canción suena al tocarla y queda en caché del
// teléfono para escucharla sin internet después de la primera vez.
//
// Ligero para iPhone: UN solo <audio> por lista y solo se pintan
// las primeras canciones, con «Ver más» para el resto.
const CANCIONES_POR_TANDA = 30;

function PlaylistTracks({ tracks }: { tracks: Track[] }) {
  const ref = useRef<HTMLAudioElement | null>(null);
  const reintentos = useRef(0);
  const [current, setCurrent] = useState<number | null>(null);
  const [visibles, setVisibles] = useState(CANCIONES_POR_TANDA);
  const [failed, setFailed] = useState(false);

  const sonar = (i: number) => {
    const audio = ref.current;
    if (!audio) return;
    // Solo una lista suena a la vez.
    document.querySelectorAll("audio").forEach((a) => {
      if (a !== audio) a.pause();
    });
    reintentos.current = 0;
    setFailed(false);
    // El play sale directo del toque (iPhone): se pone la canción y
    // se reproduce en el mismo gesto, no después en un efecto.
    if (audio.dataset.indice !== String(i)) {
      audio.src = tracks[i].src;
      audio.dataset.indice = String(i);
    }
    void audio.play().catch(() => undefined);
  };
  const tocar = (i: number) => {
    if (current === i) {
      ref.current?.pause();
      setCurrent(null);
      return;
    }
    setCurrent(i);
    sonar(i);
  };
  const alTerminar = () => {
    if (current === null) return;
    const siguiente = siguienteCancion(current, tracks.length);
    setCurrent(siguiente);
    setVisibles((v) => Math.max(v, siguiente + 1));
    sonar(siguiente);
  };
  const reintentar = () => {
    const audio = ref.current;
    if (!audio || current === null) return;
    if (reintentos.current >= 3) {
      setFailed(true);
      setCurrent(null);
      return;
    }
    reintentos.current += 1;
    const src = tracks[current].src;
    window.setTimeout(() => {
      if (!ref.current) return;
      ref.current.src = `${src}${src.includes("?") ? "&" : "?"}r=${Date.now()}`;
      ref.current.load();
      void ref.current.play().catch(() => undefined);
    }, 600 * reintentos.current);
  };
  return (
    <div className="mt-1">
      <audio
        ref={ref}
        preload="none"
        onEnded={alTerminar}
        onError={reintentar}
        onPause={() => {
          const audio = ref.current;
          if (
            audio &&
            !audio.ended &&
            !audio.error &&
            audio.currentTime > 0 &&
            current !== null &&
            document.querySelectorAll("audio:not([paused])").length > 0
          ) {
            setCurrent(null);
          }
        }}
      />
      {tracks.slice(0, visibles).map((t, i) => (
        <button
          key={`${t.titulo}-${i}`}
          type="button"
          onClick={() => tocar(i)}
          aria-pressed={current === i}
          aria-label={`${current === i ? "Pausar" : "Reproducir"} ${t.titulo}`}
          className={`flex w-full items-center gap-3 border-b border-[var(--border)] py-2.5 text-left last:border-b-0 ${current === i ? "rounded-lg bg-[var(--surface-alt)] px-2" : ""}`}
        >
          <span className="font-display shrink-0 rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-base font-bold text-[#16181d]">
            {current === i ? "❚❚" : "▶"}
          </span>
          <span className="min-w-0 flex-1 truncate font-semibold">{t.titulo}</span>
          <span className="shrink-0 text-sm text-[var(--dim)]">{t.duracion}</span>
        </button>
      ))}
      {failed && (
        <p className="pb-2 text-sm text-[var(--dim)]">
          No sonó el audio: revisa tu internet y toca otra vez
        </p>
      )}
      {visibles < tracks.length && (
        <button
          type="button"
          onClick={() =>
            setVisibles((v) => Math.min(tracks.length, v + 50))
          }
          className="font-display mt-3 w-full rounded-lg bg-[var(--surface-alt)] py-2.5 text-lg font-bold tracking-wide uppercase"
        >
          Ver más canciones ({tracks.length - visibles} restantes)
        </button>
      )}
      <p className="pt-2 text-sm text-[var(--dim)]">
        Suena en orden: al terminar una canción empieza sola la
        siguiente, y al final de la lista vuelve a empezar.
      </p>
    </div>
  );
}

export default function MusicaView() {
  const totalGuardadas = PLAYLISTS.reduce((n, pl) => n + pl.tracks.length, 0);

  // Limpieza de la versión anterior: borrar del teléfono las
  // descargas automáticas de las 1,500 (ya no se usan).
  useEffect(() => {
    if (!("caches" in window)) return;
    for (const nombre of [
      "musica-offline-v2",
      "musica-offline-v3",
      "musica-offline-v4",
    ]) {
      void caches.delete(nombre).catch(() => undefined);
    }
  }, []);

  return (
    <div className="space-y-6 pt-2">
      <div>
        <h2 className="font-display text-3xl leading-none font-bold tracking-wide uppercase">
          Música para entrenar
        </h2>
        <p className="mt-1 text-[var(--dim)]">
          Las canciones guardadas de la app, como siempre: tocas una y
          suena. Sin videos, sin cuentas y sin descargar nada solo.
        </p>
      </div>

      <section aria-label="Listas guardadas en la app" className="space-y-4">
        {PLAYLISTS.map((pl) => (
          <div key={pl.id} className="rounded-xl bg-[var(--surface)] p-4">
            <h3 className="font-display text-2xl leading-none font-bold tracking-wide uppercase">
              {pl.nombre} · {pl.tracks.length} canciones
            </h3>
            <p className="mt-1 text-sm text-[var(--dim)]">{pl.descripcion}</p>
            <PlaylistTracks tracks={pl.tracks} />
          </div>
        ))}
        <p className="text-sm text-[var(--dim)]">
          {totalGuardadas.toLocaleString("es-MX")} canciones guardadas en la
          app, todas con licencia libre de uso comercial. La primera vez
          que suena una necesita internet; después queda guardada en tu
          teléfono y suena sin internet. Cada lista trae la intensidad
          de su entrenamiento.
        </p>
      </section>
    </div>
  );
}
