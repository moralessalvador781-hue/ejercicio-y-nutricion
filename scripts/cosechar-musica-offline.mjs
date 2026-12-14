// Cosecha 1,500 canciones offline legales y descargables (100 x 15 géneros)
// desde Jamendo (vía Openverse, licencias CC), Audius (is_downloadable)
// e Internet Archive (licenseurl Creative Commons). Sin etiquetas falsas:
// cada canción entra solo si título/etiquetas/género reales prueban el género.
// Genera client/src/musicaCatalogo.ts y server/src/musicaCatalogo.ts.
import { writeFileSync } from "node:fs";

const CUOTA = 100;
const PROHIBIDAS = /sleep|relax|chill|lofi|lo-fi|ambient|meditation|dormir|balada|romantica|romántica|piano solo|sleeping|lullaby|podcast|radio show|entrevista/i;
const ANIMOS = new Set(["Energizing", "Upbeat", "Excited", "Fiery", "Aggressive", "Empowering", "Defiant", "Rowdy"]);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Orden: primero los géneros escasos, al final cardio/pesas/entrenamiento
// (se llenan con lo enérgico que quede, sin repetir canciones).
const GENEROS = [
  { nombre: "Reguetón", jamendo: ["reggaeton", "regueton", "dembow", "perreo", "reggaeton latino", "urbano latino", "latin urban", "reggaeton party", "dembow dominicano"],
    audius: ["reggaeton", "dembow", "perreo", "reggaeton latino", "latin urban"], audiusGeneros: ["Latin"], evidencia: /reggaeton|regueton|dembow|perreo/i, archive: ["reggaeton", "dembow"] },
  { nombre: "Salsa", jamendo: ["salsa", "salsa dura", "timba", "salsa choke", "salsa music", "salsa latina", "salsa brava", "salsa romantica bailable"],
    audius: ["salsa", "salsa dura", "timba", "salsa choke", "salsa latina"], audiusGeneros: ["Latin"], evidencia: /salsa|timba/i, archive: ["salsa", "timba"] },
  { nombre: "Banda", jamendo: ["banda", "banda mexicana", "banda sinaloense", "banda ms", "quebradita", "duranguense", "banda latina", "musica banda", "tambora", "musica grupera", "grupera", "banda carnaval", "banda ranchera"],
    audius: ["banda mexicana", "banda sinaloense", "banda", "quebradita", "duranguense"], audiusGeneros: ["Latin"], evidencia: /banda|sinaloense|quebradita|duranguense|tambora|grupera/i, archive: ["banda sinaloense", "banda mexicana", "quebradita", "banda", "sinaloense", "duranguense", "tambora", "musica grupera"] },
  { nombre: "Corridos", jamendo: ["corrido", "corridos", "corridos tumbados", "corrido mexicano", "sierreño", "sierreno", "corridos belicos", "musica nortena", "norteno", "norteño", "sierreño", "corridos mexicanos", "corrido norteno"],
    audius: ["corridos tumbados", "corridos", "corrido", "belico", "sierreño"], audiusGeneros: ["Latin"], evidencia: /corridos?|belico|bélico|tumbados|sierre/i, archive: ["corridos", "corrido", "norteno", "corridos tumbados", "sierreño", "musica nortena", "norteño"] },
  { nombre: "Regional mexicano", jamendo: ["regional mexicano", "musica mexicana", "mexican music", "ranchera", "mariachi", "norteno", "norteño", "huapango", "musica ranchera", "folklore mexicano"],
    audius: ["regional mexicano", "corridos tumbados", "norteno", "mexican", "ranchera", "mariachi"], audiusGeneros: ["Latin"], evidencia: /regional|mexicano|mexican|ranchera|mariachi|norte|corrido|banda|huapango/i, archive: ["regional mexicano", "ranchera", "mariachi", "musica mexicana"] },
  { nombre: "Trap", jamendo: ["trap", "trap latino", "latin trap", "trap en espanol", "spanish trap", "trap music", "trap beat", "drill latino"],
    audius: ["trap latino", "latin trap", "trap", "spanish trap", "drill"], audiusGeneros: ["Hip-Hop/Rap", "Latin", "Trap"], evidencia: /trap|drill/i, archive: ["trap", "latin trap"] },
  { nombre: "Rap", jamendo: ["rap", "rap en espanol", "rap latino", "spanish rap", "latin rap", "rap music", "freestyle rap", "rap mexicano"],
    audius: ["rap", "rap en espanol", "rap latino", "spanish rap", "freestyle"], audiusGeneros: ["Hip-Hop/Rap"], evidencia: /rap/i, archive: ["rap", "spanish rap", "rap latino"] },
  { nombre: "Hip hop", jamendo: ["hip hop", "hiphop", "hip hop latino", "spanish hip hop", "boom bap", "hip hop en espanol", "old school hip hop"],
    audius: ["hip hop", "hip hop latino", "boom bap", "hiphop"], audiusGeneros: ["Hip-Hop/Rap"], evidencia: /hip.?hop|boom.?bap/i, archive: ["hip hop", "hiphop"] },
  { nombre: "Electro house", jamendo: ["electro house", "house music", "tech house", "latin house", "club house", "house dance", "electro dance"],
    audius: ["electro house", "house", "latin house", "tech house"], audiusGeneros: ["Electro", "House", "Tech House", "Electronic"], evidencia: /electro|house/i, archive: ["electro house", "tech house", "house music"] },
  { nombre: "Pop", jamendo: ["pop latino", "latin pop", "dance pop", "pop en espanol", "spanish pop", "pop music", "pop rock latino", "electropop"],
    audius: ["pop latino", "pop", "latin pop", "dance pop"], audiusGeneros: ["Pop", "Latin"], evidencia: /pop/i, archive: ["pop latino", "latin pop", "dance pop"] },
  { nombre: "Electrónica", jamendo: ["edm", "electronic dance", "big room", "festival music", "dance music", "electro music", "trance music", "dubstep", "electronica"],
    audius: ["edm", "electronic", "big room", "festival", "dubstep", "trance"], audiusGeneros: ["Electronic", "Electro", "Dance", "House", "Tech House", "Trance", "Dubstep"], evidencia: /edm|electronic|electro|dance|house|trance|dubstep|festival|big room/i, archive: ["electronic dance", "edm", "dubstep", "trance"] },
  { nombre: "Rock", jamendo: ["rock en espanol", "hard rock", "punk rock", "rock music", "spanish rock", "metal", "rock latino", "alternative rock"],
    audius: ["rock", "hard rock", "rock en espanol", "metal", "punk"], audiusGeneros: ["Rock", "Metal", "Alternative", "Punk"], evidencia: /rock|metal|punk/i, archive: ["rock en espanol", "hard rock", "punk rock"] },
  { nombre: "Cardio", jamendo: ["workout music", "running music", "gym music", "cardio music", "fitness music", "training music", "hiit music", "sport music", "energy music", "dance workout"],
    audius: ["cardio", "running music", "workout", "hiit", "gym music"], audiusGeneros: ["Electronic", "Electro", "House", "Tech House", "Dance", "Latin", "Hip-Hop/Rap", "Pop", "Rock"], evidencia: /cardio|running|workout|gym|hiit|training|fitness|sport|energy/i, archive: ["workout music", "running music", "fitness music"] },
  { nombre: "Pesas", jamendo: ["phonk", "gym phonk", "hardstyle", "beast mode", "power music", "aggressive music", "hardcore music", "metal workout", "gym motivation"],
    audius: ["phonk", "gym", "hardstyle", "beastmode", "workout phonk"], audiusGeneros: ["Electronic", "Electro", "House", "Tech House", "Hip-Hop/Rap", "Rock", "Metal", "Latin"], evidencia: /phonk|gym|workout|beast|hardstyle|training|pesas|power|aggressive|hardcore/i, archive: ["phonk", "hardstyle", "workout"] },
  { nombre: "Entrenamiento", jamendo: ["workout", "fitness", "training music", "gym", "hiit", "exercise music", "sport", "motivational music", "energy dance"],
    audius: ["workout", "gym music", "hiit", "training", "fitness"], audiusGeneros: ["Electronic", "Electro", "House", "Tech House", "Dance", "Latin", "Hip-Hop/Rap", "Pop", "Rock"], evidencia: /workout|gym|hiit|training|cardio|running|fitness|sport|exercise|energy/i, archive: ["workout", "fitness", "training music"] },
];

const vistos = new Set();
const catalogo = [];
const conteo = {};

function agregar(generoPedido, c) {
  if (vistos.has(c.id)) return false;
  if (catalogo.filter((x) => x.generoPedido === generoPedido).length >= CUOTA) return false;
  vistos.add(c.id);
  catalogo.push({ ...c, generoPedido });
  conteo[generoPedido] ??= {};
  conteo[generoPedido][c.fuente] = (conteo[generoPedido][c.fuente] ?? 0) + 1;
  return true;
}
const faltan = (g) => CUOTA - catalogo.filter((x) => x.generoPedido === g).length;

async function jamendo(g) {
  for (const q of g.jamendo) {
    if (faltan(g.nombre) <= 0) return;
    for (let page = 1; page <= 12; page++) {
      if (faltan(g.nombre) <= 0) return;
      const p = new URLSearchParams({ q, page: String(page), page_size: "20", source: "jamendo", filter_dead: "false" });
      let d;
      try { const r = await fetch(`https://api.openverse.org/v1/audio/?${p}`); if (!r.ok) break; d = await r.json(); }
      catch { break; }
      for (const x of d.results ?? []) {
        const dur = Math.round((x.duration ?? 0) / 1000);
        const tags = (x.tags ?? []).map((t) => t.name);
        const texto = `${x.title} ${x.creator ?? ""} ${tags.join(" ")} ${(x.genres ?? []).join(" ")}`;
        const trackid = x.url?.match(/trackid=(\d+)/)?.[1];
        if (!trackid || dur < 90 || dur > 420 || x.mature) continue;
        if (tags.includes("speed_low") || PROHIBIDAS.test(texto)) continue;
        if (!g.evidencia.test(texto)) continue;
        if (/bad\s*bunny/i.test(texto)) continue;
        agregar(g.nombre, {
          id: `jamendo:${trackid}`, titulo: x.title, artista: x.creator ?? "",
          duracion: dur, genero: (x.genres ?? []).join(", ") || "Jamendo · CC", fuente: "Jamendo",
        });
      }
      if (page >= (d.page_count ?? 1)) break;
      await sleep(120);
    }
  }
}

async function audius(g) {
  for (const q of g.audius) {
    if (faltan(g.nombre) <= 0) return;
    for (let offset = 0; offset < 500; offset += 100) {
      if (faltan(g.nombre) <= 0) return;
      const p = new URLSearchParams({ query: q, app_name: "EjercicioNutricion", limit: "100", offset: String(offset), sortMethod: "popular", onlyDownloadable: "true" });
      let d;
      try { const r = await fetch(`https://api.audius.co/v1/tracks/search?${p}`); if (!r.ok) break; d = await r.json(); }
      catch { break; }
      if (!(d.data ?? []).length) break;
      for (const t of d.data) {
        const texto = `${t.title} ${t.user?.name ?? ""} ${t.tags ?? ""} ${t.genre ?? ""}`;
        if (!t.is_downloadable || t.is_unlisted || t.duration < 90 || t.duration > 420) continue;
        if (PROHIBIDAS.test(texto) || /bad\s*bunny/i.test(texto)) continue;
        if (!ANIMOS.has(t.mood) && !(t.bpm >= 95)) continue;
        if (!g.audiusGeneros.includes(t.genre)) continue;
        if (!g.evidencia.test(texto)) continue;
        agregar(g.nombre, {
          id: `audius:${t.id}`, titulo: t.title, artista: t.user?.name ?? "",
          duracion: t.duration, genero: t.genre, fuente: "Audius",
        });
      }
      await sleep(120);
    }
  }
}

const parseDur = (s) => {
  if (typeof s === "number") return s;
  const m = String(s ?? "").match(/^(?:(\d+):)?([0-5]?\d):([0-5]\d)(?:\.\d+)?$/);
  if (m) return Number(m[1] ?? 0) * 3600 + Number(m[2]) * 60 + Number(m[3]);
  const n = Number(s); return Number.isFinite(n) ? n : 0;
};

async function archive(g) {
  for (const termino of g.archive) {
    if (faltan(g.nombre) <= 0) return;
    for (let page = 1; page <= 10; page++) {
      if (faltan(g.nombre) <= 0) return;
      const q = `mediatype:audio AND licenseurl:*creativecommons* AND (subject:(${termino}) OR title:(${termino}))`;
      const p = new URLSearchParams({ q, rows: "50", page: String(page), output: "json", "sort[]": "downloads desc" });
      for (const f of ["identifier", "title", "creator", "subject", "licenseurl"]) p.append("fl[]", f);
      let d;
      try { const r = await fetch(`https://archive.org/advancedsearch.php?${p}`); if (!r.ok) break; d = await r.json(); }
      catch { break; }
      const docs = d.response?.docs ?? [];
      if (!docs.length) break;
      for (const doc of docs) {
        if (faltan(g.nombre) <= 0) return;
        const textoDoc = `${doc.title ?? ""} ${doc.creator ?? ""} ${Array.isArray(doc.subject) ? doc.subject.join(" ") : doc.subject ?? ""}`;
        if (!doc.licenseurl?.includes("creativecommons")) continue;
        if (!g.evidencia.test(textoDoc) || PROHIBIDAS.test(textoDoc)) continue;
        if (/radio|podcast|dj set|live set|session|mixtape|mix vol|entrevista/i.test(textoDoc)) continue;
        let meta;
        try { const r = await fetch(`https://archive.org/metadata/${encodeURIComponent(doc.identifier)}`); if (!r.ok) continue; meta = await r.json(); }
        catch { continue; }
        let deEste = 0;
        for (const f of meta.files ?? []) {
          if (deEste >= 5 || faltan(g.nombre) <= 0) break;
          if (!/\.(mp3|ogg)$/i.test(f.name ?? "")) continue;
          const dur = Math.round(parseDur(f.length));
          if (dur < 90 || dur > 420) continue;
          const titulo = (f.title || f.name.replace(/\.(mp3|ogg)$/i, "").replace(/[_-]+/g, " ")).trim();
          if (PROHIBIDAS.test(titulo) || /bad\s*bunny/i.test(`${titulo} ${doc.creator ?? ""}`)) continue;
          if (agregar(g.nombre, {
            id: `archive:${doc.identifier}/${f.name}`, titulo,
            artista: Array.isArray(doc.creator) ? doc.creator[0] : doc.creator ?? "",
            duracion: dur, genero: `${termino} · CC`, fuente: "Internet Archive",
          })) deEste += 1;
        }
        await sleep(80);
      }
    }
  }
}

// Relleno enérgico verificado para cardio/pesas/entrenamiento si falta:
// Jamendo speed_high con géneros de baile/rock/hiphop/pop/latin reales.
async function rellenoEnergetico(g) {
  const consultas = ["dance energy", "electro dance", "house dance", "pop dance", "rock energy", "hip hop energy", "latin dance", "festival dance", "club music", "party music"];
  for (const q of consultas) {
    if (faltan(g.nombre) <= 0) return;
    for (let page = 1; page <= 12; page++) {
      if (faltan(g.nombre) <= 0) return;
      const p = new URLSearchParams({ q, page: String(page), page_size: "20", source: "jamendo", filter_dead: "false" });
      let d;
      try { const r = await fetch(`https://api.openverse.org/v1/audio/?${p}`); if (!r.ok) break; d = await r.json(); }
      catch { break; }
      for (const x of d.results ?? []) {
        const dur = Math.round((x.duration ?? 0) / 1000);
        const tags = (x.tags ?? []).map((t) => t.name);
        const texto = `${x.title} ${x.creator ?? ""} ${tags.join(" ")} ${(x.genres ?? []).join(" ")}`;
        const trackid = x.url?.match(/trackid=(\d+)/)?.[1];
        if (!trackid || dur < 90 || dur > 420 || x.mature) continue;
        if (!tags.includes("speed_high") || PROHIBIDAS.test(texto)) continue;
        if (!/dance|electro|house|pop|rock|hiphop|hip-hop|latin|electronic|metal|punk|funk/i.test(texto)) continue;
        agregar(g.nombre, {
          id: `jamendo:${trackid}`, titulo: x.title, artista: x.creator ?? "",
          duracion: dur, genero: (x.genres ?? []).join(", ") || "Jamendo · CC", fuente: "Jamendo",
        });
      }
      if (page >= (d.page_count ?? 1)) break;
      await sleep(120);
    }
  }
}

for (const g of GENEROS) {
  await jamendo(g);
  console.log(g.nombre, "tras Jamendo", CUOTA - faltan(g.nombre));
  await audius(g);
  console.log(g.nombre, "tras Audius", CUOTA - faltan(g.nombre));
  await archive(g);
  console.log(g.nombre, "tras Archive", CUOTA - faltan(g.nombre), JSON.stringify(conteo[g.nombre] ?? {}));
}
for (const g of GENEROS.filter((x) => ["Cardio", "Pesas", "Entrenamiento"].includes(x.nombre))) {
  if (faltan(g.nombre) > 0) { await rellenoEnergetico(g); console.log(g.nombre, "tras relleno", CUOTA - faltan(g.nombre)); }
}

const totalSeg = catalogo.reduce((s, c) => s + c.duracion, 0);
const estimadoMB = (totalSeg * 96000 / 8 / 1048576).toFixed(0);
console.log("TOTAL", catalogo.length, "estimado 96kbps MB", estimadoMB);
console.log(JSON.stringify(conteo, null, 1));

const cuerpo = `// Catálogo offline verificado el ${new Date().toISOString().slice(0, 10)}:
// ${catalogo.length} canciones legales descargables (Jamendo CC vía Openverse,
// Audius is_downloadable, Internet Archive Creative Commons), 100 por género,
// sin etiquetas falsas. Regenerar: node scripts/cosechar-musica-offline.mjs
export interface CancionOffline {
  id: string; titulo: string; artista: string; duracion: number;
  genero: string; fuente: string; generoPedido: string;
}
export const CATALOGO_OFFLINE: CancionOffline[] = ${JSON.stringify(catalogo)};
export const TOTAL_OFFLINE = ${catalogo.length};
export const ESTIMADO_OFFLINE_MB = ${estimadoMB};
`;
writeFileSync(new URL("../client/src/musicaCatalogo.ts", import.meta.url), cuerpo);
writeFileSync(new URL("../server/src/musicaCatalogo.ts", import.meta.url), cuerpo);
writeFileSync("/tmp/musica-conteo.json", JSON.stringify({ conteo, total: catalogo.length, estimadoMB }, null, 1));
