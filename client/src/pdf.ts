// Generador mínimo de PDF (sin dependencias): texto con fuentes base
// Helvetica / Helvetica-Bold en codificación WinAnsi, que cubre las
// tildes, la ñ y los signos ¿ ¡ del español. Se usa en el dispositivo
// para armar la dieta en PDF sin internet. Es el mismo generador que
// usa la Bitácora de salud para sus PDF mensuales.

export interface PdfLine {
  text: string;
  size?: number;
  bold?: boolean;
  color?: [number, number, number]; // RGB 0..1
  gapBefore?: number; // espacio extra antes de la línea (pt)
  indent?: number; // sangría extra (pt)
}

/** Una serie de la gráfica: un punto por etiqueta; `null` = ese día no se midió. */
export interface PdfChartSeries {
  label: string;
  color: [number, number, number]; // RGB 0..1
  points: (number | null)[];
}

/**
 * Una gráfica de líneas dibujada con vectores del propio PDF (sin imágenes):
 * se ve nítida en cualquier dispositivo y cualquier lector de PDF.
 * `min`, `max` y `ticks` ya vienen calculados desde los datos.
 */
export interface PdfChart {
  title: string;
  labels: string[]; // una etiqueta por día (eje horizontal)
  series: PdfChartSeries[];
  min: number;
  max: number;
  ticks: number[];
  decimals: number; // decimales al escribir los valores del eje
}

/** Un código QR dibujado con rectángulos vectoriales (nítido al
 * imprimir y al escanear desde el papel). `modules` es la matriz
 * (true = módulo oscuro) que da qr.ts. */
export interface PdfQr {
  qr: { modules: boolean[][] };
  size?: number; // lado en puntos (por defecto 150)
  gapBefore?: number;
}

/** Una imagen JPEG incrustada (el membrete del consultorio): se
 * dibuja arriba, con el ancho del contenido. */
export interface PdfImage {
  image: { jpeg: Uint8Array; width: number; height: number };
  height: number; // alto en puntos con el que se dibuja
  gapBefore?: number;
}

/** Un bloque del documento: una línea de texto, una gráfica completa,
 * un QR o una imagen JPEG. */
export type PdfBlock =
  | PdfLine
  | { chart: PdfChart; gapBefore?: number }
  | PdfQr
  | PdfImage;

/** Alto que ocupa una gráfica en la página (título, área, ejes y leyenda). */
const CHART_H = 208;

const PAGE_W = 612; // carta
const PAGE_H = 792;
const MARGIN = 54;
const CONTENT_W = PAGE_W - MARGIN * 2;
const TOP_Y = PAGE_H - MARGIN;
const BOTTOM_Y = MARGIN;

/** Ancho aproximado de un texto en Helvetica (unidades por 1000 de tamaño). */
function textUnits(text: string): number {
  let units = 0;
  for (const ch of text) {
    if ("iljtf.,:;'!|()[] ".includes(ch)) units += 278;
    else if ("mwMW".includes(ch)) units += 889;
    else if (ch >= "A" && ch <= "Z") units += 667;
    else if (ch >= "0" && ch <= "9") units += 556;
    else if ("áéíóúüÁÉÍÓÚÜ".includes(ch)) units += 556;
    else if (ch === "ñ" || ch === "Ñ") units += 611;
    else if (ch === "¿" || ch === "?") units += 472;
    else if (ch === "¡") units += 278;
    else if (ch === "—" || ch === "–") units += 556;
    else if (ch === "·") units += 278;
    else units += 500;
  }
  return units;
}

export function textWidth(text: string, size: number, bold = false): number {
  return (textUnits(text) / 1000) * size * (bold ? 1.04 : 1);
}

/** Parte un párrafo en líneas que caben en el ancho del contenido. */
export function wrapText(
  text: string,
  size: number,
  bold = false,
  maxWidth = CONTENT_W,
): string[] {
  const words = text.split(/\s+/).filter((w) => w.length > 0);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (textWidth(candidate, size, bold) <= maxWidth || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.length > 0 ? lines : [""];
}

function escapePdfText(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

/** Signos tipográficos fuera de Latin-1 y su byte en Windows-1252. */
const WINANSI_EXTRA: Record<number, number> = {
  0x20ac: 0x80, // €
  0x2026: 0x85, // …
  0x2013: 0x96, // –
  0x2014: 0x97, // —
  0x2018: 0x91, // '
  0x2019: 0x92, // '
  0x201c: 0x93, // "
  0x201d: 0x94, // "
  0x2022: 0x95, // •
};

/** Codifica un texto JS a bytes WinAnsi (cubre el español y sus signos). */
function toWinAnsiBytes(text: string): Uint8Array {
  const bytes = new Uint8Array(text.length);
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    bytes[i] = code <= 0xff ? code : (WINANSI_EXTRA[code] ?? 0x3f);
  }
  return bytes;
}

interface PageItem {
  x: number;
  y: number;
  size: number;
  bold: boolean;
  color: [number, number, number];
  text: string;
}

interface PageChart {
  chart: PdfChart;
  top: number; // coordenada Y del borde superior del bloque de la gráfica
}

interface PageQr {
  modules: boolean[][];
  size: number;
  top: number; // coordenada Y del borde superior del QR
}

interface PageImage {
  jpeg: Uint8Array;
  width: number;
  height: number;
  heightPt: number; // alto en puntos con el que se dibuja
  top: number; // coordenada Y del borde superior de la imagen
}

interface BuiltPage {
  items: PageItem[];
  charts: PageChart[];
  qrs: PageQr[];
  images: PageImage[];
}

/**
 * Construye el PDF completo a partir de bloques (líneas de texto y
 * gráficas), paginando solo. `header` se repite arriba de cada página y
 * el pie lleva el número.
 */
export function buildPdf(blocks: PdfBlock[], header: string): Uint8Array {
  const pages: BuiltPage[] = [];
  let page: BuiltPage = { items: [], charts: [], qrs: [], images: [] };
  let y = TOP_Y;

  const newPage = () => {
    pages.push(page);
    page = { items: [], charts: [], qrs: [], images: [] };
    y = TOP_Y;
  };

  for (const block of blocks) {
    if ("chart" in block) {
      y -= block.gapBefore ?? 8;
      if (y - CHART_H < BOTTOM_Y) newPage();
      page.charts.push({ chart: block.chart, top: y });
      y -= CHART_H;
      continue;
    }
    if ("qr" in block) {
      const size = block.size ?? 150;
      y -= block.gapBefore ?? 8;
      if (y - size < BOTTOM_Y) newPage();
      page.qrs.push({ modules: block.qr.modules, size, top: y });
      y -= size;
      continue;
    }
    if ("image" in block) {
      y -= block.gapBefore ?? 8;
      if (y - block.height < BOTTOM_Y) newPage();
      page.images.push({
        jpeg: block.image.jpeg,
        width: block.image.width,
        height: block.image.height,
        heightPt: block.height,
        top: y,
      });
      y -= block.height;
      continue;
    }
    const line = block;
    const size = line.size ?? 10.5;
    const lineHeight = size * 1.45;
    y -= line.gapBefore ?? 0;
    if (y - lineHeight < BOTTOM_Y) newPage();
    y -= lineHeight;
    page.items.push({
      x: MARGIN + (line.indent ?? 0),
      y,
      size,
      bold: line.bold ?? false,
      color: line.color ?? [0.1, 0.12, 0.11],
      text: line.text,
    });
  }
  pages.push(page);

  // Imágenes JPEG del documento (normalmente una: el membrete): cada
  // una es un objeto XObject con su propio número, después de las
  // páginas y sus contenidos.
  const docImages: { jpeg: Uint8Array; width: number; height: number }[] = [];
  const imageObjNum = new Map<Uint8Array, number>();
  for (const p of pages) {
    for (const img of p.images) {
      if (!imageObjNum.has(img.jpeg)) {
        imageObjNum.set(img.jpeg, 5 + pages.length * 2 + docImages.length);
        docImages.push({
          jpeg: img.jpeg,
          width: img.width,
          height: img.height,
        });
      }
    }
  }

  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];
  let length = 0;
  const push = (data: Uint8Array) => {
    chunks.push(data);
    length += data.length;
  };
  const pushText = (s: string) => push(encoder.encode(s));

  // Objetos: 1 catálogo, 2 páginas, 3 fuente normal, 4 fuente negrita,
  // y por cada página: objeto de página + su flujo de contenido, y
  // después un objeto por cada imagen JPEG del documento.
  const pageObjNums: number[] = [];
  const contentObjNums: number[] = [];
  pages.forEach((_, i) => {
    pageObjNums.push(5 + i * 2);
    contentObjNums.push(6 + i * 2);
  });
  const totalObjs = 4 + pages.length * 2 + docImages.length;
  const offsets = new Array<number>(totalObjs + 1).fill(0);

  pushText("%PDF-1.4\n");
  const writeObj = (num: number, body: () => void) => {
    offsets[num] = length;
    pushText(`${num} 0 obj\n`);
    body();
    pushText("\nendobj\n");
  };

  writeObj(1, () => pushText("<< /Type /Catalog /Pages 2 0 R >>"));
  writeObj(2, () =>
    pushText(
      `<< /Type /Pages /Kids [${pageObjNums.map((n) => `${n} 0 R`).join(" ")}] /Count ${pages.length} >>`,
    ),
  );
  writeObj(3, () =>
    pushText(
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    ),
  );
  writeObj(4, () =>
    pushText(
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
    ),
  );

  pages.forEach((built, i) => {
    const pageNum = pageObjNums[i] ?? 0;
    const contentNum = contentObjNums[i] ?? 0;
    const xrefs = built.images
      .map((img) => imageObjNum.get(img.jpeg))
      .filter((n): n is number => n != null);
    const xobj =
      xrefs.length > 0
        ? ` /XObject << ${xrefs.map((n) => `/Im${n} ${n} 0 R`).join(" ")} >>`
        : "";
    writeObj(pageNum, () =>
      pushText(
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >>${xobj} >> /Contents ${contentNum} 0 R >>`,
      ),
    );

    const streamChunks: Uint8Array[] = [];
    let streamLen = 0;
    const spush = (data: Uint8Array) => {
      streamChunks.push(data);
      streamLen += data.length;
    };
    const spushText = (s: string) => spush(encoder.encode(s));
    const drawText = (
      x: number,
      yy: number,
      size: number,
      bold: boolean,
      color: [number, number, number],
      text: string,
    ) => {
      spushText(
        `BT /${bold ? "F2" : "F1"} ${size} Tf ${color[0]} ${color[1]} ${color[2]} rg 1 0 0 1 ${x.toFixed(1)} ${yy.toFixed(1)} Tm (`,
      );
      spush(toWinAnsiBytes(escapePdfText(text)));
      spushText(") Tj ET\n");
    };

    /** Dibuja un QR centrado: cada módulo oscuro es un rectángulo
     * relleno. Un poco de solape (0.1 pt) evita líneas claras entre
     * módulos al imprimir. `top` es el borde superior del QR. */
    const drawQr = (modules: boolean[][], size: number, top: number) => {
      const n = modules.length;
      if (n === 0) return;
      const m = size / n;
      const x0 = MARGIN + (CONTENT_W - size) / 2;
      spushText("0 0 0 rg\n");
      for (let r = 0; r < n; r++) {
        const row = modules[r];
        if (!row) continue;
        for (let c = 0; c < n; c++) {
          if (!row[c]) continue;
          const x = x0 + c * m;
          const y = top - (r + 1) * m;
          spushText(
            `${f1(x)} ${f1(y)} ${f1(m + 0.1)} ${f1(m + 0.1)} re f\n`,
          );
        }
      }
    };

    /** Dibuja una imagen JPEG con su proporción: el alto lo fija el
     * bloque y el ancho sale de la proporción real de la imagen,
     * centrada en el contenido. `top` es el borde superior. */
    const drawImage = (img: PageImage, objNum: number) => {
      const w = Math.min(CONTENT_W, img.heightPt * (img.width / img.height));
      const h = img.heightPt;
      const x = MARGIN + (CONTENT_W - w) / 2;
      const y = img.top - h;
      spushText(
        `q ${f1(w)} 0 0 ${f1(h)} ${f1(x)} ${f1(y)} cm /Im${objNum} Do Q\n`,
      );
    };

    const f1 = (n: number) => n.toFixed(1);
    const fmtTick = (v: number, dec: number) =>
      dec > 0
        ? v.toFixed(dec)
        : String(Math.round(v));

    /** Círculo relleno (punto de la gráfica) con curvas Bézier. */
    const drawDot = (cx: number, cy: number, r: number, color: [number, number, number]) => {
      const k = r * 0.5523;
      spushText(
        `${color[0]} ${color[1]} ${color[2]} rg ` +
          `${f1(cx - r)} ${f1(cy)} m ` +
          `${f1(cx - r)} ${f1(cy + k)} ${f1(cx - k)} ${f1(cy + r)} ${f1(cx)} ${f1(cy + r)} c ` +
          `${f1(cx + k)} ${f1(cy + r)} ${f1(cx + r)} ${f1(cy + k)} ${f1(cx + r)} ${f1(cy)} c ` +
          `${f1(cx + r)} ${f1(cy - k)} ${f1(cx + k)} ${f1(cy - r)} ${f1(cx)} ${f1(cy - r)} c ` +
          `${f1(cx - k)} ${f1(cy - r)} ${f1(cx - r)} ${f1(cy - k)} ${f1(cx - r)} ${f1(cy)} c f\n`,
      );
    };

    /** Dibuja una gráfica completa dentro de su bloque (título, ejes, líneas, leyenda). */
    const drawChart = (chart: PdfChart, top: number) => {
      const ink: [number, number, number] = [0.11, 0.16, 0.14];
      const dim: [number, number, number] = [0.4, 0.45, 0.42];
      const grid: [number, number, number] = [0.87, 0.84, 0.76];
      drawText(MARGIN, top - 14, 13, true, ink, chart.title);

      const plotLeft = MARGIN + 40;
      const plotRight = PAGE_W - MARGIN;
      const plotTop = top - 40;
      const plotH = 128;
      const plotBottom = plotTop - plotH;
      const span = chart.max - chart.min || 1;
      const yOf = (v: number) => plotBottom + ((v - chart.min) / span) * plotH;
      const n = chart.labels.length;
      const xOf = (idx: number) =>
        n <= 1
          ? (plotLeft + plotRight) / 2
          : plotLeft + (idx / (n - 1)) * (plotRight - plotLeft);

      // Rejilla horizontal y valores del eje vertical.
      for (const t of chart.ticks) {
        const yy = yOf(t);
        spushText(
          `${grid[0]} ${grid[1]} ${grid[2]} RG 0.5 w [3 3] 0 d ${f1(plotLeft)} ${f1(yy)} m ${f1(plotRight)} ${f1(yy)} l S [] 0 d\n`,
        );
        const label = fmtTick(t, chart.decimals);
        drawText(
          plotLeft - 5 - textWidth(label, 9),
          yy - 3,
          9,
          false,
          dim,
          label,
        );
      }
      // Eje inferior.
      spushText(
        `${dim[0]} ${dim[1]} ${dim[2]} RG 0.8 w ${f1(plotLeft)} ${f1(plotBottom)} m ${f1(plotRight)} ${f1(plotBottom)} l S\n`,
      );

      // Etiquetas del eje horizontal: todas si son pocas; si son muchas,
      // unas siete repartidas, siempre con la primera y la última.
      const labelIdx: number[] = [];
      if (n <= 8) {
        for (let i = 0; i < n; i++) labelIdx.push(i);
      } else {
        const step = Math.ceil(n / 7);
        for (let i = 0; i < n; i += step) labelIdx.push(i);
        if (labelIdx[labelIdx.length - 1] !== n - 1) labelIdx.push(n - 1);
      }
      for (const idx of labelIdx) {
        const label = chart.labels[idx] ?? "";
        const w = textWidth(label, 9);
        const cx = xOf(idx);
        const x = Math.min(Math.max(cx - w / 2, plotLeft - 32), plotRight - w);
        drawText(x, plotBottom - 14, 9, false, dim, label);
      }

      // Líneas y puntos de cada serie; un día sin dato corta la línea.
      for (const s of chart.series) {
        let pen = false;
        let path = "";
        s.points.forEach((v, idx) => {
          if (v === null) {
            pen = false;
            return;
          }
          path += `${f1(xOf(idx))} ${f1(yOf(v))} ${pen ? "l" : "m"} `;
          pen = true;
        });
        if (path) {
          spushText(
            `${s.color[0]} ${s.color[1]} ${s.color[2]} RG 2.4 w ${path}S\n`,
          );
        }
        s.points.forEach((v, idx) => {
          if (v === null) return;
          const cx = xOf(idx);
          const cy = yOf(v);
          drawDot(cx, cy, 3.2, s.color);
          const label = fmtTick(v, chart.decimals);
          const w = textWidth(label, 9, true);
          const lx = Math.min(Math.max(cx - w / 2, plotLeft - 34), plotRight - w);
          const ly = Math.min(cy + 9, plotTop + 1);
          drawText(lx, ly, 9, true, s.color, label);
        });
      }

      // Leyenda bajo la gráfica: tramo de línea y nombre de cada serie.
      let lx = MARGIN;
      const legendY = plotBottom - 34;
      for (const s of chart.series) {
        spushText(
          `${s.color[0]} ${s.color[1]} ${s.color[2]} RG 2.4 w ${f1(lx)} ${f1(legendY + 3)} m ${f1(lx + 16)} ${f1(legendY + 3)} l S\n`,
        );
        drawText(lx + 20, legendY, 9.5, false, ink, s.label);
        lx += 20 + textWidth(s.label, 9.5) + 20;
      }
    };

    // Encabezado y pie de cada página.
    drawText(MARGIN, PAGE_H - 36, 8.5, false, [0.45, 0.48, 0.45], header);
    const footer = `Página ${i + 1} de ${pages.length}`;
    drawText(
      PAGE_W - MARGIN - textWidth(footer, 8.5),
      34,
      8.5,
      false,
      [0.45, 0.48, 0.45],
      footer,
    );
    for (const pc of built.charts) {
      drawChart(pc.chart, pc.top);
    }
    for (const item of built.items) {
      drawText(item.x, item.y, item.size, item.bold, item.color, item.text);
    }
    for (const pq of built.qrs) {
      drawQr(pq.modules, pq.size, pq.top);
    }
    for (const pi of built.images) {
      const objNum = imageObjNum.get(pi.jpeg);
      if (objNum != null) drawImage(pi, objNum);
    }

    writeObj(contentNum, () => {
      pushText(`<< /Length ${streamLen} >>\nstream\n`);
      for (const c of streamChunks) push(c);
      pushText("endstream");
    });
  });

  // Objetos de imagen JPEG (membrete): XObject con los bytes tal cual.
  docImages.forEach((img, i) => {
    const num = 5 + pages.length * 2 + i;
    writeObj(num, () => {
      pushText(
        `<< /Type /XObject /Subtype /Image /Width ${img.width} /Height ${img.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.jpeg.length} >>\nstream\n`,
      );
      push(img.jpeg);
      pushText("\nendstream");
    });
  });

  const xrefPos = length;
  let xref = `xref\n0 ${totalObjs + 1}\n0000000000 65535 f \n`;
  for (let n = 1; n <= totalObjs; n++) {
    xref += `${String(offsets[n] ?? 0).padStart(10, "0")} 00000 n \n`;
  }
  pushText(xref);
  pushText(
    `trailer\n<< /Size ${totalObjs + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`,
  );

  const out = new Uint8Array(length);
  let pos = 0;
  for (const c of chunks) {
    out.set(c, pos);
    pos += c.length;
  }
  return out;
}

/** Ancho y alto de un JPEG (marcador SOF0/SOF2), o null si no es un
 * JPEG válido. Se usa para incrustar el membrete en el PDF. */
export function jpegDimensions(
  bytes: Uint8Array,
): { width: number; height: number } | null {
  if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) return null;
  let pos = 2;
  while (pos + 9 < bytes.length) {
    if (bytes[pos] !== 0xff) return null;
    const marker = bytes[pos + 1] ?? 0;
    if (marker === 0xd9 || marker === 0xda) return null; // fin o inicio de datos
    const len = ((bytes[pos + 2] ?? 0) << 8) | (bytes[pos + 3] ?? 0);
    if (len < 2) return null;
    if (marker === 0xc0 || marker === 0xc2) {
      const height = ((bytes[pos + 5] ?? 0) << 8) | (bytes[pos + 6] ?? 0);
      const width = ((bytes[pos + 7] ?? 0) << 8) | (bytes[pos + 8] ?? 0);
      if (width > 0 && height > 0) return { width, height };
      return null;
    }
    pos += 2 + len;
  }
  return null;
}

/** De una data URL "data:image/jpeg;base64,..." a sus bytes, o null
 * si no es un JPEG en base64. */
export function dataUrlToJpegBytes(dataUrl: string): Uint8Array | null {
  const m = /^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/.exec(
    dataUrl.trim(),
  );
  if (!m) return null;
  const bin = atob(m[1] ?? "");
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
