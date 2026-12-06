// Prueba del desglose de platillos ("Quiero comer…").
// Uso: npx tsx scripts/test-dish-breakdown.ts
// Pruebas puras, sin base de datos: la búsqueda, el catálogo, el
// ajuste de cantidades a la meta de la comida y los filtros médicos
// viven en client/src/diet.ts. El guardado reutiliza saveCustomPlate
// (misma tabla custom_plates que "Arma tu plato") y el freno de la
// dieta del doctor vive en el servidor.
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { computeMetrics as clientMetrics } from "../client/src/offline.ts";
import {
  buildDiet,
  dishCatalogCount,
  dishOriginBadge,
  dishVideoCounts,
  formatDishQty,
  plateSaveBlockedReason,
  scaleDish,
  searchDishes,
  sumPlate,
  type DishRecipe,
} from "../client/src/diet.ts";
import {
  CAFE_FACTS,
  CAFE_FACEBOOK_URL,
  CAFE_GIFT_DAYS,
  CAFE_GIFT_PROMO,
  CAFE_INSTAGRAM_URL,
  CAFE_PHOTOS,
  CAFE_PRESENTATIONS,
  CAFE_QUETZAL_LINE,
  CAFE_VS_ENERGY_REASONS,
  CAFE_VS_ENERGY_TITLE,
  CAFE_WHATSAPP_URL,
} from "../client/src/cafeQuetzal.ts";
import type { LocalProfile } from "../client/src/offline.ts";

let pass = 0;
let fail = 0;
function check(name: string, cond: boolean, extra?: string) {
  if (cond) {
    pass++;
    console.log(`  PASS ${name}`);
  } else {
    fail++;
    console.log(`  FAIL ${name}${extra ? ` — ${extra}` : ""}`);
  }
}

function profile(over: Partial<LocalProfile>): LocalProfile {
  return {
    id: 1,
    name: "Prueba",
    sex: "femenino",
    age: 30,
    weightKg: 70,
    heightCm: 165,
    waistCm: 80,
    neckCm: 32,
    hipCm: 100,
    goal: "ganar_musculo",
    level: "principiante",
    place: "casa",
    homeEquipment: "ninguno",
    daysPerWeek: 4,
    allergies: null,
    conditions: null,
    medications: null,
    dislikes: null,
    budget: "normal",
    mealsPerDay: 5,
    updatedAt: new Date().toISOString(),
    ...over,
  };
}

function findDish(list: DishRecipe[], id: string): DishRecipe {
  const d = list.find((x) => x.id === id);
  if (!d) throw new Error(`Sin platillo ${id}`);
  return d;
}

// Proteína de la comida, como la usa buildDiet.
function comidaTarget(p: LocalProfile): { kcal: number; proteinG: number } {
  const diet = buildDiet(p, clientMetrics(p));
  const m = diet.meals.find((x) => x.name === "Comida") ?? diet.meals[0];
  return { kcal: m.calories, proteinG: m.proteinG };
}

const p = profile({});
const all = searchDishes("", p);
const alambre = findDish(all, "alambre");

/* ------------------------- Catálogo ------------------------- */

check(
  "el catálogo lleva 1151 platillos (26 base con carne asada + 1125)",
  dishCatalogCount() === 1151,
  `${dishCatalogCount()} platillos`,
);
check(
  "no hay IDs duplicados en el catálogo",
  new Set(all.map((d) => d.id)).size === all.length,
);

/* ------------------------- Videos ------------------------- */

const videoCounts = dishVideoCounts();
check(
  "16 platillos llevan video sin internet (5 base + 11 mexicanos, auditoría 2026-12-06)",
  videoCounts.offline === 16,
  `${videoCounts.offline} sin internet`,
);
check(
  "1122 platillos llevan video de YouTube (1103 de la auditoría + 19 locales que pasaron a YouTube)",
  videoCounts.youtube === 1122,
  `${videoCounts.youtube} de YouTube`,
);
// Regla nueva (auditoría 2026-12-06): todo video presente debe ser de
// preparación real; los platillos sin video de preparación real quedan
// sin video y la app lo maneja. La lista de los 13 es cerrada: si un
// platillo nuevo queda sin video, hay que agregarlo aquí a conciencia,
// no por descuido.
const PLATILLOS_SIN_VIDEO = [
  "bangers-mash-pollo",
  "banh-mi-atun",
  "calabacitas-queso",
  "desayuno-de-huevo",
  "enchiladas-verdes",
  "estofado-cerdo-cn",
  "full-english-salmon",
  "kaisen-salad",
  "korokke-pollo",
  "linguine-alfredo",
  "pabellon-pollo",
  "pasta-fettuccine-a-la-puttanesca",
  "pasta-penne-ai-funghi",
];
const sinVideo = all
  .filter((d) => !d.video && !d.youtube)
  .map((d) => d.id)
  .sort();
check(
  "solo los 13 platillos auditados quedan sin video (16 sin internet + 1122 de YouTube + 13 sin video = 1151)",
  videoCounts.none === 13 &&
    JSON.stringify(sinVideo) === JSON.stringify([...PLATILLOS_SIN_VIDEO].sort()),
  `${videoCounts.none} sin video: ${sinVideo.join(", ")}`,
);
check(
  "la carne asada está en el catálogo base y lleva video sin internet",
  !!findDish(all, "carne-asada").video,
  findDish(all, "carne-asada").video ?? "sin video",
);
check(
  "la pechuga con nopales ya tiene video de YouTube (visto en la página)",
  !findDish(all, "pechuga-nopales").video &&
    !!findDish(all, "pechuga-nopales").youtube,
);
// Cada video sin internet tiene que existir de verdad en
// client/public/cocina: si la ruta está mal escrita, el platillo
// se quedaría sin video en la app.
const cocinaPublicDir = join(dirname(fileURLToPath(import.meta.url)), "..", "client", "public");
const missingVideos = all
  .filter((d) => d.video)
  .filter((d) => !existsSync(join(cocinaPublicDir, d.video.replace(/^\//, ""))))
  .map((d) => `${d.id} -> ${d.video}`);
check(
  "todos los videos sin internet existen en client/public/cocina",
  missingVideos.length === 0,
  missingVideos.join(", "),
);
// Cada video de YouTube lleva un id válido de YouTube (11 caracteres,
// letras, números, guion y guion bajo): nada de enlaces inventados.
const badYoutube = all
  .filter((d) => d.youtube)
  .filter((d) => !/^[A-Za-z0-9_-]{11}$/.test(d.youtube.id))
  .map((d) => `${d.id} -> ${d.youtube.id}`);
check(
  "todos los videos de YouTube llevan un id válido",
  badYoutube.length === 0,
  badYoutube.join(", "),
);
check(
  "no hay nombres duplicados (sin acentos ni mayúsculas)",
  new Set(
    all.map((d) =>
      d.name
        .toLowerCase()
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, ""),
    ),
  ).size === all.length,
);
const perCuisine: Record<string, number> = {};
for (const d of all) perCuisine[d.cuisine] = (perCuisine[d.cuisine] ?? 0) + 1;
check(
  "cada cocina lleva sus platillos (16 cocinas)",
  Object.keys(perCuisine).length === 16 &&
    (perCuisine.mx ?? 0) >= 100 &&
    (perCuisine.it ?? 0) >= 100 &&
    (perCuisine.jp ?? 0) >= 90 &&
    (perCuisine.cn ?? 0) >= 90 &&
    (perCuisine.de ?? 0) >= 30 &&
    (perCuisine.gb ?? 0) >= 30,
  JSON.stringify(perCuisine),
);
check(
  "cada platillo lleva al menos 3 ingredientes y una proteína principal",
  all.every(
    (d) =>
      d.ingredients.length >= 3 &&
      d.ingredients.some((i) => i.role === "proteina"),
  ),
);
check(
  "cada platillo suma kcal y proteína en su receta base",
  all.every((d) => {
    const t = d.ingredients.reduce(
      (s, i) => ({ kcal: s.kcal + i.kcal, prot: s.prot + i.proteinG }),
      { kcal: 0, prot: 0 },
    );
    return t.kcal > 0 && t.prot > 0;
  }),
);

/* ------------------------- Búsqueda ------------------------- */

check(
  "buscar 'alambre' encuentra el Alambre de res",
  searchDishes("alambre", p).some((d) => d.id === "alambre"),
);
check(
  "buscar 'ALAMBRE' (mayúsculas) lo encuentra",
  searchDishes("ALAMBRE", p).some((d) => d.id === "alambre"),
);
check(
  "buscar 'álambre' (con acento) lo encuentra",
  searchDishes("álambre", p).some((d) => d.id === "alambre"),
);
check(
  "buscar 'alambre de res' lo encuentra",
  searchDishes("alambre de res", p).some((d) => d.id === "alambre"),
);
check(
  "buscar 'ceviche' encuentra el Ceviche de pescado",
  searchDishes("ceviche", p).some((d) => d.id === "ceviche-pescado"),
);
check(
  "buscar 'xyz' no encuentra nada",
  searchDishes("xyz", p).length === 0,
);
check(
  "sin texto se muestran todos los platillos",
  searchDishes("", p).length === dishCatalogCount(),
);
check(
  "buscar 'pozole' encuentra el Pozole de pollo",
  searchDishes("pozole", p).some((d) => d.id === "pozole-pollo"),
);
check(
  "buscar 'pasta' encuentra platillos (italianos y más)",
  searchDishes("pasta", p).length > 10,
  `${searchDishes("pasta", p).length} resultados`,
);
check(
  "buscar 'salmón' encuentra platillos de salmón",
  searchDishes("salmón", p).length > 5 &&
    searchDishes("salmón", p).every((d) =>
      `${d.name} ${d.keywords.join(" ")}`
        .toLowerCase()
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .includes("salmon"),
    ),
  `${searchDishes("salmón", p).length} resultados`,
);

/* ------------- Orden por país y etiquetas de origen ------------- */

const firstMx = searchDishes("", p, "MX")[0];
check(
  "con país México, el primer platillo es mexicano",
  firstMx?.cuisine === "mx",
  firstMx?.name,
);
const itResults = searchDishes("", p, "IT");
const firstNonMx = itResults.find((d) => d.cuisine !== "mx");
check(
  "con país Italia, los mexicanos van primero y luego los italianos",
  itResults[0]?.cuisine === "mx" && firstNonMx?.cuisine === "it",
  `primero: ${itResults[0]?.name} · primer no mexicano: ${firstNonMx?.name}`,
);
const tacoMx = findDish(all, "tacos-res");
const pizzaIt = findDish(all, "pizza-margarita");
const burgerUs = findDish(all, "hamburguesa-clasica");
check(
  "la etiqueta del mexicano es 'De México' en cualquier país",
  dishOriginBadge(tacoMx, "IT") === "De México" &&
    dishOriginBadge(tacoMx, "MX") === "De México",
);
check(
  "la etiqueta del italiano es 'De tu país' si la persona es de Italia",
  dishOriginBadge(pizzaIt, "IT") === "De tu país",
);
check(
  "el italiano no lleva etiqueta si la persona es de México",
  dishOriginBadge(pizzaIt, "MX") === null,
);
check(
  "el estadounidense no lleva etiqueta si la persona es de Italia",
  dishOriginBadge(burgerUs, "IT") === null,
);

/* ------------- Muestra de cada cocina: suma y ajuste ------------- */

const SAMPLES: [string, string][] = [
  ["mx", "tacos-res"],
  ["it", "pasta-spaghetti-a-la-bolonesa"],
  ["jp", "ramen-shoyu"],
  ["cn", "arroz-frito-pollo"],
  ["th", "th-curry-verde-pollo"],
  ["in", "in-curry-tikka-masala-pollo"],
  ["us", "hamburguesa-clasica"],
  ["med", "souvlaki-pollo"],
  ["es", "paella-mariscos"],
  ["fr", "coq-au-vin"],
  ["kr", "bibimbap"],
  ["vn", "pho-res"],
  ["lat", "lomo-saltado"],
  ["me", "shawarma-pollo-me"],
  ["de", "schnitzel-pollo"],
  ["gb", "fish-chips"],
];
for (const [cuisine, id] of SAMPLES) {
  const dish = findDish(all, id);
  check(
    `muestra ${cuisine} (${id}): el desglose suma bien y se ajusta a la meta`,
    (() => {
      if (dish.cuisine !== cuisine) return false;
      const s = scaleDish(dish, 700, 60, p);
      const sum2 = sumPlate(s.items);
      return (
        s.items.length === dish.ingredients.length &&
        sum2.calories === s.totals.calories &&
        sum2.proteinG === s.totals.proteinG &&
        s.totals.proteinG >= 60 * 0.5 &&
        s.totals.proteinG <= 60 * 1.3 &&
        s.totals.calories >= 700 * 0.5 &&
        s.totals.calories <= 700 * 1.3 &&
        // Ningún ingrediente proteico pasa su tope (200 g en general).
        s.items.every((it) => {
          const m = it.qty.match(/^(\d+)\s*g$/);
          return !m || Number(m[1]) <= 200;
        })
      );
    })(),
    `${dish.name}: ${scaleDish(dish, 700, 60, p).totals.calories} kcal · ${scaleDish(dish, 700, 60, p).totals.proteinG} g`,
  );
}

/* ------------- Desglose: suma y ajuste a la persona ------------- */

const t = comidaTarget(p);
const scaled = scaleDish(alambre, t.kcal, t.proteinG, p);
const sum = sumPlate(scaled.items);
check(
  "el desglose suma las kcal y proteínas de sus ingredientes",
  sum.calories === scaled.totals.calories &&
    sum.proteinG === scaled.totals.proteinG,
  `${sum.calories} kcal · ${sum.proteinG} g`,
);
check(
  "el desglose trae todos los ingredientes del alambre",
  scaled.items.length === alambre.ingredients.length &&
    scaled.items.every((it) => it.qty.length > 0),
  scaled.items.map((it) => `${it.label} ${it.qty}`).join(" | "),
);
check(
  "las kcal de cada ingrediente son enteras (lo que pide el servidor)",
  scaled.items.every((it) => Number.isInteger(it.kcal)),
);
check(
  "la proteína del desglose queda cerca de la meta de la comida",
  scaled.totals.proteinG >= t.proteinG * 0.7 &&
    scaled.totals.proteinG <= t.proteinG * 1.3,
  `meta ${t.proteinG} g · total ${scaled.totals.proteinG} g`,
);
check(
  "las kcal del desglose quedan cerca de la meta de la comida",
  scaled.totals.calories >= t.kcal * 0.7 &&
    scaled.totals.calories <= t.kcal * 1.3,
  `meta ${t.kcal} kcal · total ${scaled.totals.calories} kcal`,
);

// Dos perfiles distintos: meta alta y meta baja de proteína.
const high = scaleDish(alambre, 700, 60, p);
check(
  "meta alta (60 g): la proteína queda cerca",
  high.totals.proteinG >= 60 * 0.7 && high.totals.proteinG <= 60 * 1.3,
  `${high.totals.proteinG} g · ${high.totals.calories} kcal`,
);
const low = scaleDish(alambre, 400, 25, p);
check(
  "meta baja (25 g): la proteína queda cerca",
  low.totals.proteinG >= 25 * 0.7 && low.totals.proteinG <= 25 * 1.3,
  `${low.totals.proteinG} g · ${low.totals.calories} kcal`,
);
check(
  "meta alta lleva más carne que la meta baja",
  (() => {
    const meat = (s: ReturnType<typeof scaleDish>) =>
      s.items.find((i) => i.label.includes("res"))?.qty ?? "";
    return meat(high) !== meat(low);
  })(),
  `${high.items.find((i) => i.label.includes("res"))?.qty} vs ${low.items.find((i) => i.label.includes("res"))?.qty}`,
);

/* ------------------- Cantidades en medidas caseras ------------------- */

check(
  "1.5 tazas se escribe '1 ½ tazas'",
  formatDishQty(1.5, "taza") === "1 ½ tazas",
  formatDishQty(1.5, "taza"),
);
check(
  "0.25 piezas se escribe '¼ pza'",
  formatDishQty(0.25, "pza") === "¼ pza",
  formatDishQty(0.25, "pza"),
);
check(
  "180 g se escribe '180 g'",
  formatDishQty(180, "g") === "180 g",
  formatDishQty(180, "g"),
);
check(
  "2 piezas se escribe '2 pzas'",
  formatDishQty(2, "pza") === "2 pzas",
  formatDishQty(2, "pza"),
);

/* ------------------- Filtros médicos y alergias ------------------- */

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
const labelsOf = (s: ReturnType<typeof scaleDish>) =>
  norm(s.items.map((i) => i.label).join(" "));

const diabetes = profile({ goal: "diabetes" });
const dia = scaleDish(alambre, 550, 35, diabetes);
check(
  "diabetes: el desglose no trae azúcar, miel, refresco ni jugo",
  !["azucar", "miel", "refresco", "jugo"].some((k) =>
    labelsOf(dia).includes(k),
  ),
);

const gastro = profile({ goal: "gastrointestinal" });
const huevos = findDish(searchDishes("", gastro), "huevos-mexicana");
const gas = scaleDish(huevos, 400, 25, gastro);
check(
  "digestivo: los huevos a la mexicana pierden el chile",
  !labelsOf(gas).includes("chile") &&
    gas.removed.some((r) => norm(r).includes("chile")),
  `quitados: ${gas.removed.join(", ")}`,
);

const lactosa = profile({ allergies: "lactosa" });
const lac = scaleDish(alambre, 550, 35, lactosa);
check(
  "alergia a la lactosa: el alambre pierde el queso y lo avisa",
  !labelsOf(lac).includes("queso") &&
    lac.removed.some((r) => norm(r).includes("queso")),
  `quitados: ${lac.removed.join(", ")}`,
);
check(
  "alergia a la lactosa: no se ofrecen platillos con queso de proteína",
  !searchDishes("", lactosa).some((d) =>
    ["calabacitas-queso", "quesadillas-champinones", "sopa-tortilla"].includes(
      d.id,
    ),
  ),
  searchDishes("", lactosa)
    .map((d) => d.id)
    .join(", "),
);

/* ------------- Plan de Fernanda: tope por alimento ------------- */

const pf = profile({ goal: "bajar_grasa", sex: "femenino" });
const fer = scaleDish(alambre, 700, 60, pf);
const meatQty = fer.items.find((i) => i.label.includes("res"))?.qty ?? "";
const meatGrams = Number((meatQty.match(/^(\d+)\s*g$/) ?? [])[1] ?? 0);
check(
  "Fernanda: la carne no pasa de 150 g aunque la meta sea alta",
  meatGrams > 0 && meatGrams <= 150,
  `carne: ${meatQty}`,
);

/* ------------------- Dieta del doctor: bloqueo ------------------- */

check(
  "con dieta del doctor activa no se puede guardar (hay motivo)",
  plateSaveBlockedReason(true) !== null,
);
check(
  "con dieta del doctor el desglose se sigue calculando (para practicar)",
  scaleDish(alambre, 550, 35, p).items.length > 0,
);

/* ------------------- Sección de Café Quetzal ------------------- */

check(
  "la línea de acompañamiento del café es la exacta",
  CAFE_QUETZAL_LINE ===
    "Acompaña este platillo con Café Quetzal — El despertar de un Dios",
);
check(
  "los precios del café son los exactos (250 g $185, 500 g $290, 1 kg $549, 2 kg $1080)",
  CAFE_PRESENTATIONS.length === 4 &&
    CAFE_PRESENTATIONS[0]?.label === "250 g" &&
    CAFE_PRESENTATIONS[0]?.priceMxn === 185 &&
    CAFE_PRESENTATIONS[1]?.label === "500 g" &&
    CAFE_PRESENTATIONS[1]?.priceMxn === 290 &&
    CAFE_PRESENTATIONS[2]?.label === "1 kg" &&
    CAFE_PRESENTATIONS[2]?.priceMxn === 549 &&
    CAFE_PRESENTATIONS[3]?.label === "2 kg" &&
    CAFE_PRESENTATIONS[3]?.priceMxn === 1080,
);
check(
  "los datos del café son los reales (Arábica, 87.25 SCA, El Soconusco)",
  CAFE_FACTS.includes("Variedad Arábica") &&
    CAFE_FACTS.includes("87.25 puntos SCA") &&
    CAFE_FACTS.includes("Región El Soconusco") &&
    CAFE_FACTS.includes("Sin defectos") &&
    CAFE_FACTS.includes("Tueste medio"),
);
check(
  "los tres enlaces de contacto son los exactos",
  CAFE_WHATSAPP_URL === "https://wa.me/529981838125" &&
    CAFE_INSTAGRAM_URL ===
      "https://www.instagram.com/el_despertar_de_un_dios" &&
    CAFE_FACEBOOK_URL === "https://www.facebook.com/1190056137515574",
);
check(
  "la promoción es de 50 días gratis por medio kilo (500 g, $290)",
  CAFE_GIFT_DAYS === 50 &&
    CAFE_GIFT_PROMO.includes("50 días") &&
    CAFE_GIFT_PROMO.includes("500 g") &&
    CAFE_GIFT_PROMO.includes("$290") &&
    CAFE_GIFT_PROMO.includes("1 mes") === false,
);
check(
  "el bloque contra energizantes tiene su gancho y sus razones",
  CAFE_VS_ENERGY_TITLE === "¿Por qué café y no energizante?" &&
    CAFE_VS_ENERGY_REASONS.length >= 5 &&
    CAFE_VS_ENERGY_REASONS.some((r) =>
      r.toLowerCase().includes("sin azúcar"),
    ) &&
    CAFE_VS_ENERGY_REASONS.some((r) =>
      r.toLowerCase().includes("sin taurina"),
    ),
);
const publicDir = join(dirname(fileURLToPath(import.meta.url)), "..", "client", "public");
check(
  "las 4 fotos reales de la sección existen en client/public/cafe-quetzal/",
  CAFE_PHOTOS.length === 4 &&
    CAFE_PHOTOS.every((ph) => existsSync(join(publicDir, ph.src))),
  CAFE_PHOTOS.map((ph) => ph.src).join(", "),
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail > 0 ? 1 : 0);
