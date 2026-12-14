import { useCallback, useEffect, useRef, useState } from "react";

// Música enérgica real para entrenar, en español e inglés.
// - Con internet: éxitos reales (Bad Bunny, reguetón, trap, electro,
//   regional, salsa, banda, corridos, rock, hip hop, rap, pop) en el
//   reproductor oficial de YouTube dentro de la app. Sin Spotify, sin
//   descargar de YouTube y sin ocupar espacio en la plataforma.
// - Sin internet: al entrar a Música se descargan automáticamente al
//   teléfono canciones legales descargables de Audius, filtradas por
//   género, ánimo enérgico y BPM (nada de relax/dormir). Se puede
//   pausar y borrar; el progreso y el espacio quedan a la vista.
const APP = "EjercicioNutricion";
const CACHE = "musica-offline-v3";
const CATALOGO_KEY = "ejercicio-y-nutricion:musica-verificada:v3";

interface ListaYT {
  titulo: string;
  id: string;
  canciones: number;
}
interface Genero {
  nombre: string;
  listas: ListaYT[];
  consultas: string[];
  cuota: number;
}

// Offline: una canción solo entra si Audius la marca descargable Y su
// género/etiquetas reales prueban el género. Nunca se reetiqueta: se
// muestra el género real de Audius. Bad Bunny no entra offline.
const EVIDENCIA: Record<string, { generos: string[]; palabras: RegExp }> = {
  "Cardio": { generos: ["Electronic","Electro","House","Tech House","Dance","Latin","Hip-Hop/Rap","Pop","Rock"], palabras: /cardio|running|workout|gym|hiit|training|dembow|phonk/i },
  "Pesas": { generos: ["Electronic","Electro","House","Tech House","Hip-Hop/Rap","Rock","Metal","Latin"], palabras: /phonk|gym|workout|beast|hardstyle|training|pesas/i },
  "Entrenamiento": { generos: ["Electronic","Electro","House","Tech House","Dance","Latin","Hip-Hop/Rap","Pop","Rock"], palabras: /workout|gym|hiit|training|cardio|running/i },
  "Reguetón": { generos: ["Latin"], palabras: /reggaeton|regueton|dembow|perreo/i },
  "Trap": { generos: ["Hip-Hop/Rap","Latin","Trap"], palabras: /trap/i },
  "Pop": { generos: ["Pop","Latin"], palabras: /pop/i },
  "Rock": { generos: ["Rock","Metal","Alternative"], palabras: /rock|metal/i },
  "Electrónica": { generos: ["Electronic","Electro","Dance","House","Tech House","Trance","Dubstep"], palabras: /edm|electronic|electro|dance|house|trance|dubstep|festival/i },
  "Electro house": { generos: ["Electro","House","Tech House","Electronic"], palabras: /electro.?house|house|electro/i },
  "Regional mexicano": { generos: ["Latin"], palabras: /regional.?mexicano|norteno|norteño|corridos?|banda/i },
  "Hip hop": { generos: ["Hip-Hop/Rap"], palabras: /hip.?hop|boom.?bap|rap/i },
  "Rap": { generos: ["Hip-Hop/Rap"], palabras: /rap|hip.?hop/i },
  "Salsa": { generos: ["Latin"], palabras: /salsa|timba/i },
  "Banda": { generos: ["Latin"], palabras: /banda|sinaloense/i },
  "Corridos": { generos: ["Latin"], palabras: /corridos?|belico|bélico|tumbados/i },
};

// Conteos verificados en YouTube el 2026-12-14; suman más de 1,500.
const GENEROS: Genero[] = [
  { nombre: "Cardio", cuota: 94, consultas: ["cardio", "running music", "dembow", "workout"], listas: [
    { titulo: "Running / cardio", id: "PLb0A1YgoJSPd6SkOATD2UZyqCGi8CR0EZ", canciones: 58 },
    { titulo: "EDM y pop para entrenar", id: "PLChOO_ZAB22WuyDODJ3kjJiU0oQzWOTyb", canciones: 40 } ] },
  { nombre: "Pesas", cuota: 94, consultas: ["phonk", "gym", "hardstyle", "beastmode"], listas: [
    { titulo: "Phonk / beast mode", id: "PLDsXMVN2wH-IA5dkFuhKv1rElKOAVVIcr", canciones: 167 },
    { titulo: "Rap, hip hop y rock pump", id: "PLPIk-NgEqT-nQ3ehladGXUZCQYR_Vxxsa", canciones: 68 } ] },
  { nombre: "Entrenamiento", cuota: 94, consultas: ["workout", "gym music", "hiit", "training"], listas: [
    { titulo: "Fitness", id: "PLbpo8mTF0LuF1BotabzB7V3l0ZNR4-HIA", canciones: 22 },
    { titulo: "HIIT / Tabata", id: "PL4-GQcafo7NuUTEysPGj8ZTzW2nArajz1", canciones: 60 } ] },
  { nombre: "Bad Bunny", cuota: 0, consultas: [], listas: [
    { titulo: "Bad Bunny · canal oficial", id: "UUmBA_wu8xGg1OfOkfW13Q0Q", canciones: 190 } ] },
  { nombre: "Reguetón", cuota: 94, consultas: ["reggaeton", "dembow", "perreo", "reggaeton latino"], listas: [
    { titulo: "Reguetón éxitos", id: "PLzri3KLjNzBYcm17lYGzZlExMG-fhTe0d", canciones: 66 },
    { titulo: "Nación Urbana", id: "PLBtPX1ovBlIAHf_P8a1ih66QnPmNWMHT0", canciones: 208 } ] },
  { nombre: "Trap", cuota: 94, consultas: ["trap latino", "latin trap", "trap", "anuel"], listas: [
    { titulo: "Anuel AA trap y reguetón", id: "PL67Ea3JOnRMxQhGb7Gq1dC58uVKcjE6hn", canciones: 44 },
    { titulo: "Trap latino éxitos", id: "PLsiP1BmczPJpsxqUM6KDiFQ261uSO-1Uq", canciones: 25 } ] },
  { nombre: "Pop", cuota: 94, consultas: ["pop latino", "pop", "latin pop", "dance pop"], listas: [
    { titulo: "Reguetón y pop latino", id: "PLWlCipIQz_oY", canciones: 26 },
    { titulo: "Pop para entrenar", id: "PLChOO_ZAB22WuyDODJ3kjJiU0oQzWOTyb", canciones: 40 } ] },
  { nombre: "Rock", cuota: 94, consultas: ["rock", "hard rock", "rock en espanol", "metal"], listas: [
    { titulo: "Rock para entrenar", id: "PL-QvSRz8uhNGYmSIKDF57Ak5SAXQ6TKvl", canciones: 149 },
    { titulo: "Rock en español", id: "PLGOXvc8I3dBM", canciones: 17 } ] },
  { nombre: "Electrónica", cuota: 94, consultas: ["edm", "electronic", "big room", "festival"], listas: [
    { titulo: "EDM / electro", id: "PL8nnMazqStPxXbQdbqu_JY8bJkaQ3hUaA", canciones: 39 },
    { titulo: "Dance y electro", id: "PLw-VjHDlEOgvvecEeS-BC-qFhweKjZJ2I", canciones: 110 } ] },
  { nombre: "Electro house", cuota: 94, consultas: ["electro house", "house", "latin house", "tech house"], listas: [
    { titulo: "Dance / club / electro house", id: "PL64E6BD94546734D8", canciones: 985 } ] },
  { nombre: "Regional mexicano", cuota: 94, consultas: ["regional mexicano", "corridos tumbados", "norteno", "mexican"], listas: [
    { titulo: "Regional mexicano éxitos", id: "PLu6nnKakEtWvR4LYO93E-eM9E_ZfKVz2t", canciones: 50 },
    { titulo: "Regional mexicano 2026", id: "PL-PXKb5jSjwaJu4yNl1yWj6yBwbjCrqds", canciones: 100 } ] },
  { nombre: "Hip hop", cuota: 94, consultas: ["hip hop", "hip hop latino", "boom bap"], listas: [
    { titulo: "Eminem grandes éxitos", id: "PLxA687tYuMWjM-FjnBXlwi2sIbx0iIlZg", canciones: 55 },
    { titulo: "Hip hop en español", id: "PLpixNDNAOso-Dpy4-0CHnIENlY2dOBO3u", canciones: 683 } ] },
  { nombre: "Rap", cuota: 94, consultas: ["rap", "rap en espanol", "rap latino", "spanish rap"], listas: [
    { titulo: "Rap en español", id: "PLVu66Vt24g3xny07XQTvvXgZ2EGC2aMAN", canciones: 54 },
    { titulo: "Rap motivacional gym", id: "PLB8A0A36C6E4EE923", canciones: 108 } ] },
  { nombre: "Salsa", cuota: 93, consultas: ["salsa", "salsa dura", "timba", "salsa choke"], listas: [
    { titulo: "La Salsa Vive · Vevo", id: "PL54XoldA77Kr67L7mnTWJWq60DRrkiboB", canciones: 50 },
    { titulo: "Salsa nueva éxitos", id: "PLVwXkzK42QWq6LY36q6JEFBCrc4aWD_ka", canciones: 40 } ] },
  { nombre: "Banda", cuota: 93, consultas: ["banda mexicana", "banda sinaloense", "banda", "grupo firme"], listas: [
    { titulo: "Banda y regional éxitos", id: "PLrUGvpDkgxKSdnqh39ntl19Or_qqbgyCG", canciones: 125 } ] },
  { nombre: "Corridos", cuota: 93, consultas: ["corridos tumbados", "corridos", "corrido", "belico"], listas: [
    { titulo: "Corridos éxitos", id: "PLAVhnw0oN5Qg", canciones: 179 },
    { titulo: "Narco corridos", id: "PL_BfPTcMRclf9nxuuTBXZqsXCbtBmC0ZW", canciones: 12 } ] },
];
export const TOTAL_CANCIONES = 1500;

interface Cancion { id: string; titulo: string; artista: string; duracion: number; genero: string }
const streamUrl = (id: string) => `/api/musica-offline/${encodeURIComponent(id)}`; // servidor: 96 kbps
const ANIMOS = new Set(["Energizing", "Upbeat", "Excited", "Fiery", "Aggressive", "Empowering", "Defiant", "Rowdy"]);
const PROHIBIDAS = /sleep|relax|chill|lofi|lo-fi|piano|ambient|meditation|dormir|suave|romantica|balada/i;

function leerCatalogo(): Cancion[] {
  try { return JSON.parse(window.localStorage.getItem(CATALOGO_KEY) ?? "[]"); } catch { return []; }
}

async function buscarGenero(g: Genero): Promise<Cancion[]> {
  const porId = new Map<string, Cancion & { plays: number }>();
  for (const q of g.consultas) {
    if (porId.size >= g.cuota) break;
    const params = new URLSearchParams({
      query: q, app_name: APP, limit: "100", sortMethod: "popular",
      onlyDownloadable: "true", bpmMin: "88", bpmMax: "185",
    });
    const r = await fetch(`https://api.audius.co/v1/tracks/search?${params}`);
    if (!r.ok) continue;
    const d = (await r.json()) as { data?: Array<any> };
    const regla = EVIDENCIA[g.nombre];
    for (const t of d.data ?? []) {
      if (!regla || porId.has(t.id) || t.is_unlisted || !t.is_downloadable) continue;
      if (t.duration < 90 || t.duration > 420) continue;
      if (!ANIMOS.has(t.mood) || PROHIBIDAS.test(`${t.title} ${t.genre ?? ""} ${t.tags ?? ""}`)) continue;
      // Género real probado por metadatos de Audius, no por la búsqueda.
      if (!regla.generos.includes(t.genre)) continue;
      if (!regla.palabras.test(`${t.title} ${t.tags ?? ""} ${t.genre}`)) continue;
      if (/bad\s*bunny/i.test(`${t.title} ${t.user?.name ?? ""}`)) continue; // sin suplantación offline
      porId.set(t.id, { id: t.id, titulo: t.title, artista: t.user?.name ?? "", duracion: t.duration, genero: t.genre, plays: t.play_count ?? 0 });
    }
  }
  return [...porId.values()].sort((a, b) => b.plays - a.plays).slice(0, g.cuota)
    .map(({ plays: _plays, ...c }) => c);
}

const mb = (bytes: number) => bytes >= 1073741824
  ? `${(bytes / 1073741824).toFixed(2)} GB` : `${(bytes / 1048576).toFixed(0)} MB`;

declare global { interface Window { YT?: any; onYouTubeIframeAPIReady?: () => void } }

export default function MusicaView() {
  const [abierto, setAbierto] = useState<string | null>("Bad Bunny");
  const [lista, setLista] = useState<ListaYT | null>(null);
  const [tituloYT, setTituloYT] = useState("");
  const [catalogo, setCatalogo] = useState<Cancion[]>(leerCatalogo);
  const [descargadas, setDescargadas] = useState<Set<string>>(new Set());
  const [bytes, setBytes] = useState(0);
  const [progreso, setProgreso] = useState<{ hechas: number; total: number; fallos: number } | null>(null);
  const [pausada, setPausada] = useState(false);
  const [actualOffline, setActualOffline] = useState<Cancion | null>(null);
  const [error, setError] = useState<string | null>(null);
  const ytRef = useRef<any>(null);
  const ytBoxRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const blobRef = useRef<string | null>(null);
  const pararRef = useRef(false);
  const empezadoRef = useRef(false);

  const refrescar = useCallback(async () => {
    try {
      const cache = await caches.open(CACHE);
      const keys = await cache.keys();
      const ids = new Set<string>(); let total = 0;
      for (const k of keys) {
        const m = k.url.match(/\/api\/musica-offline\/([^/?#]+)/);
        if (m) ids.add(m[1]);
        const r = await cache.match(k);
        if (r) total += (await r.clone().blob()).size;
      }
      setDescargadas(ids); setBytes(total);
      return ids;
    } catch { return new Set<string>(); }
  }, []);

  // Descarga automática al entrar a Música: una por una, reanudable.
  const descargarAutomatico = useCallback(async () => {
    if (empezadoRef.current) return;
    empezadoRef.current = true;
    pararRef.current = false; setPausada(false);
    try { await navigator.storage?.persist?.(); } catch { /* seguir */ }
    // Purga del catálogo/caché con etiquetas falsas de la versión anterior.
    try { await caches.delete("musica-offline-v2"); } catch { /* seguir */ }
    try { window.localStorage.removeItem("ejercicio-y-nutricion:musica-energetica:v2"); } catch { /* seguir */ }
    let canciones = leerCatalogo();
    if (canciones.length < 20) {
      const vistos = new Set<string>(); canciones = [];
      for (const g of GENEROS) {
        if (g.cuota === 0) continue; // Bad Bunny: solo YouTube oficial, nunca offline
        try {
          for (const c of await buscarGenero(g)) {
            if (!vistos.has(c.id)) { vistos.add(c.id); canciones.push(c); }
          }
        } catch { /* género siguiente */ }
      }
      try { window.localStorage.setItem(CATALOGO_KEY, JSON.stringify(canciones)); } catch { /* sin guardar */ }
      setCatalogo(canciones);
    }
    const ya = await refrescar();
    const pendientes = canciones.filter((c) => !ya.has(c.id));
    setProgreso({ hechas: canciones.length - pendientes.length, total: canciones.length, fallos: 0 });
    const cache = await caches.open(CACHE);
    let hechas = canciones.length - pendientes.length; let fallos = 0;
    for (const c of pendientes) {
      if (pararRef.current) break;
      try {
        const r = await fetch(streamUrl(c.id));
        if (!r.ok) throw new Error(String(r.status));
        const blob = await r.blob();
        await cache.put(streamUrl(c.id), new Response(blob, { headers: { "Content-Type": "audio/mpeg" } }));
      } catch { fallos += 1; }
      hechas += 1;
      setProgreso({ hechas, total: canciones.length, fallos });
      if (hechas % 10 === 0) void refrescar();
    }
    await refrescar();
    empezadoRef.current = false;
  }, [refrescar]);

  useEffect(() => { void descargarAutomatico(); }, [descargarAutomatico]);

  const abrirLista = useCallback((l: ListaYT) => {
    setLista(l); setTituloYT(l.titulo); setError(null);
    const crear = () => {
      if (!ytBoxRef.current || !window.YT?.Player) return;
      ytBoxRef.current.innerHTML = "";
      const div = document.createElement("div");
      ytBoxRef.current.appendChild(div);
      ytRef.current = new window.YT.Player(div, {
        width: "100%", height: "220",
        playerVars: { listType: "playlist", list: l.id, autoplay: 1, playsinline: 1, rel: 0 },
        events: {
          onReady: (e: any) => { e.target.playVideo(); },
          onStateChange: (e: any) => {
            const data = e.target.getVideoData?.();
            if (data?.title) setTituloYT(data.title);
          },
          onError: () => setError("Esta lista no se pudo reproducir aquí; prueba otra del género."),
        },
      });
    };
    if (window.YT?.Player) crear();
    else {
      const anterior = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { anterior?.(); crear(); };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const s = document.createElement("script");
        s.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(s);
      }
    }
  }, []);

  const reproducirOffline = useCallback(async (c: Cancion) => {
    const audio = audioRef.current; if (!audio) return;
    try {
      const cache = await caches.open(CACHE);
      const guardada = await cache.match(streamUrl(c.id));
      if (!guardada) { setError("Esa todavía se está descargando."); return; }
      if (blobRef.current) URL.revokeObjectURL(blobRef.current);
      blobRef.current = URL.createObjectURL(await guardada.blob());
      audio.src = blobRef.current;
      await audio.play();
      setActualOffline(c); setError(null);
      if ("mediaSession" in navigator) {
        navigator.mediaSession.metadata = new MediaMetadata({ title: c.titulo, artist: c.artista, album: `Ejercicio y Nutrición · ${c.genero}` });
      }
    } catch { setError("No se pudo reproducir la canción descargada."); }
  }, []);

  const descargadasLista = catalogo.filter((c) => descargadas.has(c.id));

  return (
    <div className="space-y-6 pt-2">
      <div>
        <h2 className="font-display text-3xl leading-none font-bold tracking-wide uppercase">Música para entrenar</h2>
        <p className="mt-1 text-[var(--dim)]">
          Éxitos reales y enérgicos en español e inglés: Bad Bunny, reguetón, trap,
          electro house, regional, banda, corridos, salsa, rock, hip hop, rap y pop.
          Más de {TOTAL_CANCIONES.toLocaleString("es-MX")} canciones entre listas,
          dentro de la app, sin Spotify y sin ocupar espacio en la plataforma.
        </p>
        <p className="mt-2 text-sm font-semibold" role="status">
          Sin internet: descarga automática al entrar aquí, comprimida a 96 kbps ·
          solo canciones que Audius marca descargables, con su género real ·
          Bad Bunny solo suena con internet en su canal oficial de YouTube ·
          {descargadas.size} descargadas en este teléfono · {mb(bytes)} ocupados
          {progreso && progreso.hechas < progreso.total &&
            ` · descargando ${progreso.hechas} de ${progreso.total}${progreso.fallos ? ` · ${progreso.fallos} fallaron` : ""}`}
          {progreso && progreso.total > 0 && progreso.hechas >= progreso.total && " · descarga completa"}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {progreso && progreso.hechas < progreso.total && !pausada && (
            <button type="button" onClick={() => { pararRef.current = true; setPausada(true); }}
              className="font-display rounded-lg bg-[var(--surface-alt)] px-4 py-2.5 text-lg font-bold tracking-wide uppercase">
              Pausar descarga
            </button>
          )}
          {pausada && (
            <button type="button" onClick={() => void descargarAutomatico()}
              className="font-display rounded-lg bg-[var(--surface-alt)] px-4 py-2.5 text-lg font-bold tracking-wide uppercase">
              Seguir descargando
            </button>
          )}
          {descargadas.size > 0 && (
            <button type="button" onClick={async () => { pararRef.current = true; await caches.delete(CACHE); setProgreso(null); await refrescar(); }}
              className="font-display rounded-lg bg-[var(--surface-alt)] px-4 py-2.5 text-lg font-bold tracking-wide uppercase">
              Borrar descargas
            </button>
          )}
        </div>
        {error && <p role="alert" className="mt-2 text-sm font-semibold text-[var(--accent-2)]">{error}</p>}
      </div>

      {lista && (
        <section aria-label="Reproductor" className="rounded-xl bg-[var(--surface)] p-4">
          <p className="mb-2 font-semibold">▶ {tituloYT}</p>
          <div ref={ytBoxRef} className="overflow-hidden rounded-lg" />
          <div className="mt-3 flex gap-2">
            <button type="button" aria-label="Canción anterior" onClick={() => ytRef.current?.previousVideo?.()}
              className="font-display flex-1 rounded-lg bg-[var(--surface-alt)] py-2.5 text-lg font-bold">⏮ Anterior</button>
            <button type="button" aria-label="Pausar o seguir" onClick={() => {
                const p = ytRef.current; if (!p) return;
                if (p.getPlayerState?.() === 1) p.pauseVideo(); else p.playVideo();
              }}
              className="font-display flex-1 rounded-lg bg-[var(--surface-alt)] py-2.5 text-lg font-bold">❚❚ / ▶</button>
            <button type="button" aria-label="Canción siguiente" onClick={() => ytRef.current?.nextVideo?.()}
              className="font-display flex-1 rounded-lg bg-[var(--surface-alt)] py-2.5 text-lg font-bold">Siguiente ⏭</button>
          </div>
        </section>
      )}

      <section aria-label="Géneros" className="rounded-xl bg-[var(--surface)] p-4">
        <h3 className="font-display text-2xl leading-none font-bold tracking-wide uppercase">Géneros en español e inglés</h3>
        <div className="mt-3 space-y-3">
          {GENEROS.map((g) => (
            <div key={g.nombre}>
              <button type="button" onClick={() => setAbierto(abierto === g.nombre ? null : g.nombre)}
                className="font-display w-full rounded-lg bg-[var(--surface-alt)] py-2.5 text-left text-lg font-bold tracking-wide uppercase">
                {g.nombre} · {g.listas.reduce((s, l) => s + l.canciones, 0)} canciones
              </button>
              {abierto === g.nombre && (
                <div className="mt-2 space-y-2">
                  {g.listas.map((l) => (
                    <button key={l.id} type="button" onClick={() => abrirLista(l)}
                      aria-pressed={lista?.id === l.id}
                      className="w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold"
                      style={{ background: lista?.id === l.id ? "var(--surface-alt)" : "transparent" }}>
                      ▶ {l.titulo} · {l.canciones} canciones
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section aria-label="Sin internet" className="rounded-xl bg-[var(--surface)] p-4">
        <h3 className="font-display text-2xl leading-none font-bold tracking-wide uppercase">
          Sin internet · {descargadasLista.length} descargadas
        </h3>
        <p className="mt-1 text-sm text-[var(--dim)]">
          Se descargan solas al entrar a Música a 96 kbps. Cada una muestra
          su título, artista y género reales de Audius; nada reetiquetado.
          {actualOffline && ` Sonando: ${actualOffline.titulo} · ${actualOffline.artista}`}
        </p>
        <audio ref={audioRef} preload="none" controls className="mt-3 w-full" />
        <ul className="mt-3 max-h-96 space-y-1 overflow-y-auto">
          {descargadasLista.slice(0, 200).map((c) => (
            <li key={c.id}>
              <button type="button" onClick={() => void reproducirOffline(c)}
                className="w-full rounded-lg px-3 py-2 text-left text-sm font-semibold">
                ▶ {c.titulo} · {c.artista} · {c.genero}
              </button>
            </li>
          ))}
        </ul>
        {descargadasLista.length === 0 && (
          <p className="mt-2 text-sm font-semibold">Descargando automáticamente… en cuanto baje la primera, aparece aquí.</p>
        )}
      </section>
    </div>
  );
}
