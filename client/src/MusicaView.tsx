import { useCallback, useEffect, useRef, useState } from "react";

// Música directa en reproductor propio: 1,500 canciones gratis en
// total, repartidas en 16 géneros, en español e inglés. Suenan por
// streaming desde Audius (fuente legal gratuita): no ocupan espacio
// en la plataforma. Para escuchar sin internet se descargan al
// teléfono solo cuando la persona toca «Descargar» (nunca automático),
// con progreso y espacio ocupado a la vista.
const APP = "EjercicioNutricion";
const CACHE = "musica-offline-v1";
const CATALOGO_KEY = "ejercicio-y-nutricion:musica-catalogo:v1";

interface Genero {
  nombre: string;
  cuota: number;
  consultas: string[];
}

// Las cuotas suman exactamente 1,500.
const GENEROS: Genero[] = [
  { nombre: "Cardio", cuota: 94, consultas: ["cardio music", "running music", "cardio latino", "energy workout"] },
  { nombre: "Pesas", cuota: 94, consultas: ["phonk", "gym", "hard workout", "beastmode"] },
  { nombre: "Entrenamiento", cuota: 94, consultas: ["workout latino", "workout", "gym music", "training music"] },
  { nombre: "Reguetón", cuota: 94, consultas: ["reggaeton latino", "reggaeton", "perreo", "dembow"] },
  { nombre: "Trap", cuota: 94, consultas: ["trap latino", "trap", "latin trap"] },
  { nombre: "Pop", cuota: 94, consultas: ["pop latino", "pop", "pop en espanol"] },
  { nombre: "Rock", cuota: 94, consultas: ["rock en espanol", "rock", "rock latino", "hard rock"] },
  { nombre: "Electrónica", cuota: 94, consultas: ["electronica", "electronic", "edm latino"] },
  { nombre: "Electro house", cuota: 94, consultas: ["electro house latino", "electro house", "house latino", "latin house"] },
  { nombre: "Regional mexicano", cuota: 94, consultas: ["regional mexicano", "norteno", "mariachi", "mexican"] },
  { nombre: "Hip hop", cuota: 94, consultas: ["hip hop latino", "hip hop"] },
  { nombre: "Rap", cuota: 94, consultas: ["rap en espanol", "rap", "rap latino", "spanish rap"] },
  { nombre: "Salsa", cuota: 93, consultas: ["salsa", "salsa music", "salsa romantica"] },
  { nombre: "Banda", cuota: 93, consultas: ["banda mexicana", "banda", "banda sinaloense", "musica banda"] },
  { nombre: "Corridos", cuota: 93, consultas: ["corridos", "corrido", "corridos tumbados"] },
  { nombre: "Clásica / relax", cuota: 93, consultas: ["clasica piano", "classical piano", "relax piano"] },
];
export const TOTAL_CANCIONES = GENEROS.reduce((s, g) => s + g.cuota, 0);

interface Cancion {
  id: string;
  titulo: string;
  artista: string;
  duracion: number;
}

const streamUrl = (id: string) =>
  `https://api.audius.co/v1/tracks/${id}/stream?app_name=${APP}`;

function leerCatalogo(): Record<string, Cancion[]> {
  try {
    return JSON.parse(window.localStorage.getItem(CATALOGO_KEY) ?? "{}");
  } catch {
    return {};
  }
}
function guardarCatalogo(c: Record<string, Cancion[]>) {
  try {
    window.localStorage.setItem(CATALOGO_KEY, JSON.stringify(c));
  } catch {
    // Sin almacenamiento: el catálogo dura la visita.
  }
}

async function buscarGenero(g: Genero): Promise<Cancion[]> {
  const porId = new Map<string, Cancion & { plays: number }>();
  for (const q of g.consultas) {
    if (porId.size >= g.cuota * 2) break;
    const r = await fetch(
      `https://api.audius.co/v1/tracks/search?query=${encodeURIComponent(q)}&app_name=${APP}&limit=100`,
    );
    if (!r.ok) continue;
    const d = (await r.json()) as {
      data?: Array<{
        id: string;
        title: string;
        duration: number;
        play_count?: number;
        is_unlisted?: boolean;
        user?: { name?: string };
      }>;
    };
    for (const t of d.data ?? []) {
      if (t.duration < 60 || t.duration > 600 || t.is_unlisted || porId.has(t.id)) continue;
      porId.set(t.id, {
        id: t.id,
        titulo: t.title,
        artista: t.user?.name ?? "",
        duracion: t.duration,
        plays: t.play_count ?? 0,
      });
    }
  }
  return [...porId.values()]
    .sort((a, b) => b.plays - a.plays)
    .slice(0, g.cuota)
    .map(({ plays: _plays, ...c }) => c);
}

const mb = (bytes: number) =>
  bytes >= 1024 * 1024 * 1024
    ? `${(bytes / 1024 / 1024 / 1024).toFixed(2)} GB`
    : `${(bytes / 1024 / 1024).toFixed(0)} MB`;
// Estimación a 160 kbps comprimidas: 20 KB por segundo de canción.
const estimado = (canciones: Cancion[]) =>
  canciones.reduce((s, c) => s + c.duracion * 20 * 1024, 0);

export default function MusicaView() {
  const [catalogo, setCatalogo] = useState<Record<string, Cancion[]>>(leerCatalogo);
  const [abierto, setAbierto] = useState<string | null>(null);
  const [cargando, setCargando] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [actual, setActual] = useState<{ genero: string; indice: number } | null>(null);
  const [sonando, setSonando] = useState(false);
  const [descargadas, setDescargadas] = useState<Set<string>>(new Set());
  const [bytesDescargados, setBytesDescargados] = useState(0);
  const [progreso, setProgreso] = useState<{
    hechas: number;
    total: number;
    bytes: number;
    fallos: number;
  } | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const blobRef = useRef<string | null>(null);
  const pararRef = useRef(false);

  const refrescarDescargadas = useCallback(async () => {
    try {
      const cache = await caches.open(CACHE);
      const keys = await cache.keys();
      const ids = new Set<string>();
      let bytes = 0;
      for (const k of keys) {
        const m = k.url.match(/\/tracks\/([^/]+)\/stream/);
        if (m) ids.add(m[1]);
        const r = await cache.match(k);
        if (r) bytes += (await r.clone().blob()).size;
      }
      setDescargadas(ids);
      setBytesDescargados(bytes);
    } catch {
      // Sin Cache Storage: solo streaming.
    }
  }, []);

  useEffect(() => {
    void refrescarDescargadas();
  }, [refrescarDescargadas]);

  const cargarGenero = useCallback(
    async (g: Genero): Promise<Cancion[]> => {
      if (catalogo[g.nombre]?.length) return catalogo[g.nombre];
      setCargando(g.nombre);
      try {
        const canciones = await buscarGenero(g);
        setCatalogo((prev) => {
          const next = { ...prev, [g.nombre]: canciones };
          guardarCatalogo(next);
          return next;
        });
        return canciones;
      } finally {
        setCargando(null);
      }
    },
    [catalogo],
  );

  const reproducir = useCallback(
    async (genero: string, indice: number) => {
      const lista = catalogo[genero] ?? [];
      const cancion = lista[indice];
      if (!cancion) return;
      const audio = audioRef.current;
      if (!audio) return;
      setActual({ genero, indice });
      setError(null);
      let src = streamUrl(cancion.id);
      try {
        const cache = await caches.open(CACHE);
        const guardada = await cache.match(src);
        if (guardada) {
          if (blobRef.current) URL.revokeObjectURL(blobRef.current);
          blobRef.current = URL.createObjectURL(await guardada.blob());
          src = blobRef.current;
        }
      } catch {
        // Sin caché: streaming directo.
      }
      audio.src = src;
      try {
        await audio.play();
        setSonando(true);
      } catch {
        setSonando(false);
        setError(
          descargadas.has(cancion.id)
            ? "No se pudo reproducir esta canción descargada."
            : "No se pudo reproducir: revisa tu internet o descarga la lista para escucharla sin internet.",
        );
      }
      if ("mediaSession" in navigator) {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: cancion.titulo,
          artist: cancion.artista,
          album: `Ejercicio y Nutrición · ${genero}`,
        });
        navigator.mediaSession.setActionHandler("play", () => void audio.play());
        navigator.mediaSession.setActionHandler("pause", () => audio.pause());
        navigator.mediaSession.setActionHandler("nexttrack", () =>
          void reproducir(genero, (indice + 1) % lista.length),
        );
        navigator.mediaSession.setActionHandler("previoustrack", () =>
          void reproducir(genero, (indice - 1 + lista.length) % lista.length),
        );
      }
    },
    [catalogo, descargadas],
  );

  const descargar = useCallback(
    async (generos: Genero[]) => {
      pararRef.current = false;
      setError(null);
      try {
        await navigator.storage?.persist?.();
      } catch {
        // Seguir sin persistencia garantizada.
      }
      const listas: Cancion[] = [];
      for (const g of generos) {
        try {
          listas.push(...(await cargarGenero(g)));
        } catch {
          setError(`No se pudo cargar la lista de ${g.nombre}: revisa tu internet.`);
        }
      }
      const pendientes = listas.filter((c) => !descargadas.has(c.id));
      setProgreso({ hechas: 0, total: pendientes.length, bytes: 0, fallos: 0 });
      const cache = await caches.open(CACHE);
      let hechas = 0;
      let bytes = 0;
      let fallos = 0;
      for (const c of pendientes) {
        if (pararRef.current) break;
        try {
          const r = await fetch(streamUrl(c.id));
          if (!r.ok) throw new Error(String(r.status));
          const blob = await r.blob();
          await cache.put(
            streamUrl(c.id),
            new Response(blob, { headers: { "Content-Type": "audio/mpeg" } }),
          );
          bytes += blob.size;
        } catch {
          fallos += 1;
        }
        hechas += 1;
        setProgreso({ hechas, total: pendientes.length, bytes, fallos });
      }
      await refrescarDescargadas();
    },
    [cargarGenero, descargadas, refrescarDescargadas],
  );

  const borrarDescargas = useCallback(async () => {
    await caches.delete(CACHE);
    setProgreso(null);
    await refrescarDescargadas();
  }, [refrescarDescargadas]);

  const cancionActual =
    actual != null ? catalogo[actual.genero]?.[actual.indice] : undefined;
  const totalEstimado = estimado(
    GENEROS.flatMap((g) => catalogo[g.nombre] ?? []),
  );

  return (
    <div className="space-y-6 pt-2">
      <div>
        <h2 className="font-display text-3xl leading-none font-bold tracking-wide uppercase">
          Música para entrenar
        </h2>
        <p className="mt-1 text-[var(--dim)]">
          {TOTAL_CANCIONES.toLocaleString("es-MX")} canciones gratis en total,
          de todos los géneros, en español e inglés, en el reproductor de la
          app. Con internet suenan directo sin ocupar espacio. Sin internet
          suenan las que descargues al teléfono con el botón de descargar:
          nada se descarga solo.
        </p>
        <p className="mt-2 text-sm font-semibold" role="status">
          Descargadas en este teléfono: {descargadas.size} canciones ·{" "}
          {mb(bytesDescargados)} ocupados
          {totalEstimado > 0 &&
            ` · las ${TOTAL_CANCIONES.toLocaleString("es-MX")} completas ocuparían unos ${mb(totalEstimado)} estimados`}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => void descargar(GENEROS)}
            className="font-display rounded-lg bg-[var(--surface-alt)] px-4 py-2.5 text-lg font-bold tracking-wide uppercase"
          >
            ⬇ Descargar las {TOTAL_CANCIONES.toLocaleString("es-MX")} para sin
            internet
          </button>
          {progreso && progreso.hechas < progreso.total && (
            <button
              type="button"
              onClick={() => {
                pararRef.current = true;
              }}
              className="font-display rounded-lg bg-[var(--surface-alt)] px-4 py-2.5 text-lg font-bold tracking-wide uppercase"
            >
              Pausar descarga
            </button>
          )}
          {descargadas.size > 0 && (
            <button
              type="button"
              onClick={() => void borrarDescargas()}
              className="font-display rounded-lg bg-[var(--surface-alt)] px-4 py-2.5 text-lg font-bold tracking-wide uppercase"
            >
              Borrar descargas
            </button>
          )}
        </div>
        {progreso && (
          <p className="mt-2 text-sm font-semibold" role="status">
            Descargando: {progreso.hechas} de {progreso.total} canciones ·{" "}
            {mb(progreso.bytes)} bajados
            {progreso.fallos > 0 && ` · ${progreso.fallos} fallaron`}
            {progreso.hechas >= progreso.total && " · listo, ya suenan sin internet"}
          </p>
        )}
        {error && (
          <p role="alert" className="mt-2 text-sm font-semibold text-[var(--accent-2)]">
            {error}
          </p>
        )}
      </div>

      {cancionActual && actual && (
        <section
          aria-label="Reproductor"
          className="rounded-xl bg-[var(--surface)] p-4"
        >
          <p className="font-semibold">
            {sonando ? "▶" : "❚❚"} {cancionActual.titulo}
          </p>
          <p className="text-sm text-[var(--dim)]">
            {cancionActual.artista} · {actual.genero}
            {descargadas.has(cancionActual.id) ? " · descargada, suena sin internet" : ""}
          </p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              aria-label="Canción anterior"
              onClick={() =>
                void reproducir(
                  actual.genero,
                  (actual.indice - 1 + (catalogo[actual.genero]?.length ?? 1)) %
                    (catalogo[actual.genero]?.length ?? 1),
                )
              }
              className="font-display flex-1 rounded-lg bg-[var(--surface-alt)] py-2.5 text-lg font-bold"
            >
              ⏮ Anterior
            </button>
            <button
              type="button"
              aria-label={sonando ? "Pausar" : "Reproducir"}
              onClick={() => {
                const audio = audioRef.current;
                if (!audio) return;
                if (sonando) {
                  audio.pause();
                  setSonando(false);
                } else {
                  void audio.play().then(() => setSonando(true));
                }
              }}
              className="font-display flex-1 rounded-lg bg-[var(--surface-alt)] py-2.5 text-lg font-bold"
            >
              {sonando ? "❚❚ Pausar" : "▶ Seguir"}
            </button>
            <button
              type="button"
              aria-label="Canción siguiente"
              onClick={() =>
                void reproducir(
                  actual.genero,
                  (actual.indice + 1) % (catalogo[actual.genero]?.length ?? 1),
                )
              }
              className="font-display flex-1 rounded-lg bg-[var(--surface-alt)] py-2.5 text-lg font-bold"
            >
              Siguiente ⏭
            </button>
          </div>
        </section>
      )}
      <audio
        ref={audioRef}
        preload="none"
        onEnded={() => {
          if (actual) {
            void reproducir(
              actual.genero,
              (actual.indice + 1) % (catalogo[actual.genero]?.length ?? 1),
            );
          }
        }}
        onPause={() => setSonando(false)}
        onPlay={() => setSonando(true)}
      />

      <section aria-label="Géneros" className="rounded-xl bg-[var(--surface)] p-4">
        <h3 className="font-display text-2xl leading-none font-bold tracking-wide uppercase">
          Géneros en español e inglés
        </h3>
        <div className="mt-3 space-y-4">
          {GENEROS.map((g) => {
            const lista = catalogo[g.nombre] ?? [];
            const bajadas = lista.filter((c) => descargadas.has(c.id)).length;
            return (
              <div key={g.nombre}>
                <button
                  type="button"
                  onClick={() => {
                    setAbierto(abierto === g.nombre ? null : g.nombre);
                    if (abierto !== g.nombre) {
                      cargarGenero(g).catch(() =>
                        setError(
                          `No se pudo cargar ${g.nombre}: revisa tu internet. Las canciones ya descargadas sí suenan sin internet.`,
                        ),
                      );
                    }
                  }}
                  className="font-display w-full rounded-lg bg-[var(--surface-alt)] py-2.5 text-left text-lg font-bold tracking-wide uppercase"
                >
                  {g.nombre} · {g.cuota} canciones
                  {bajadas > 0 && ` · ${bajadas} descargadas`}
                  {cargando === g.nombre && " · cargando…"}
                </button>
                {abierto === g.nombre && (
                  <div className="mt-2">
                    <button
                      type="button"
                      onClick={() => void descargar([g])}
                      className="font-display mb-2 w-full rounded-lg bg-[var(--surface-alt)] py-2 text-base font-bold tracking-wide uppercase"
                    >
                      ⬇ Descargar {g.nombre} para sin internet
                      {lista.length > 0 && ` (unos ${mb(estimado(lista))})`}
                    </button>
                    <ul className="space-y-1">
                      {lista.map((c, i) => (
                        <li key={c.id}>
                          <button
                            type="button"
                            onClick={() => void reproducir(g.nombre, i)}
                            aria-pressed={
                              actual?.genero === g.nombre && actual.indice === i
                            }
                            className="w-full rounded-lg px-3 py-2 text-left text-sm font-semibold"
                            style={{
                              background:
                                actual?.genero === g.nombre && actual.indice === i
                                  ? "var(--surface-alt)"
                                  : "transparent",
                            }}
                          >
                            {actual?.genero === g.nombre && actual.indice === i
                              ? "❚❚ "
                              : "▶ "}
                            {c.titulo} · {c.artista}
                            {descargadas.has(c.id) ? " · ⬇ sin internet" : ""}
                          </button>
                        </li>
                      ))}
                    </ul>
                    {lista.length === 0 && cargando !== g.nombre && (
                      <p className="text-sm font-semibold">
                        Sin canciones cargadas todavía: con internet se cargan
                        al abrir el género.
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
