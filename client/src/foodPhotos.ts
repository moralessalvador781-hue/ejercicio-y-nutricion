// Fotos reales de comida con licencia libre (Wikimedia Commons y
// Openverse/Flickr) para la vista de dieta. Las fotos se cargan por
// URL: no van dentro del paquete, no cuestan nada y ninguna se generó
// con IA. Si una foto no carga, el componente muestra el texto sin
// foto. Cada foto trae su licencia en `credit`.
import { FOOD_PHOTO_VARIANTS } from "./foodPhotoVariants";

export interface FoodPhoto {
  key: string;
  label: string;
  photo: string;
  credit: string;
}

// key, label, palabras que delatan el alimento en el texto del menú
// (sin tildes, en minúsculas), foto y licencia. `variants` son más
// fotos reales del mismo alimento (también con licencia libre, en
// foodPhotoVariants.ts): cuando el mismo alimento sale varias veces
// en una vista, cada aparición usa una foto distinta en vez de
// repetir la primera.
const FOOD: {
  key: string;
  label: string;
  words: string[];
  photo: string;
  credit: string;
}[] = [
  { key: "cacahuate", label: "Crema de cacahuate", words: ["cacahuate"], photo: "https://live.staticflickr.com/6163/6230975487_206a131c91.jpg", credit: "CC BY · Openverse / Flickr" },
  { key: "aceite", label: "Aceite de oliva", words: ["aceite"], photo: "https://live.staticflickr.com/7078/7083621931_c1b4d9f8d1_b.jpg", credit: "CC BY · Openverse / Flickr" },
  { key: "aguacate", label: "Aguacate", words: ["aguacate"], photo: "https://live.staticflickr.com/7789/29470913426_65a4a75bf4_b.jpg", credit: "CC BY-SA · Openverse / Flickr" },
  { key: "arroz", label: "Arroz", words: ["arroz"], photo: "https://live.staticflickr.com/596/22728324083_c7ef888a4e.jpg", credit: "CC BY · Openverse / Flickr" },
  { key: "atun", label: "Atún", words: ["atun"], photo: "https://live.staticflickr.com/8223/8372222471_662acd24f6.jpg", credit: "CC BY · Openverse / Flickr" },
  { key: "avena", label: "Avena", words: ["avena"], photo: "https://live.staticflickr.com/8322/7891841502_d21c253279.jpg", credit: "CC BY-SA · Openverse / Flickr" },
  { key: "brocoli", label: "Brócoli", words: ["brocoli"], photo: "https://live.staticflickr.com/5055/5478500913_a364fe642e_b.jpg", credit: "CC BY-SA · Openverse / Flickr" },
  { key: "calabacita", label: "Calabacita", words: ["calabacita","calabaza"], photo: "https://live.staticflickr.com/3199/4563947944_ebf0dd4fbe_b.jpg", credit: "CC BY-SA · Openverse / Flickr" },
  { key: "cebolla", label: "Cebolla", words: ["cebolla"], photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Mixed_onions.jpg/960px-Mixed_onions.jpg", credit: "CC BY-SA 3.0 · Wikimedia Commons" },
  { key: "champinones", label: "Champiñones", words: ["champinon","champinones","hongo","hongos"], photo: "https://live.staticflickr.com/65535/51727023964_7b240b82f2_b.jpg", credit: "CC BY-SA · Openverse / Flickr" },
  { key: "chayote", label: "Chayote", words: ["chayote"], photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Chayote_%285194455316%29.jpg/960px-Chayote_%285194455316%29.jpg", credit: "Foto: Chayote (5194455316) · CC BY 2.0 · Wikimedia Commons · Wikimedia Commons" },
  { key: "cocoa", label: "Cocoa", words: ["cocoa"], photo: "https://live.staticflickr.com/45/116882818_6538079fb3_b.jpg", credit: "CC BY · Openverse / Flickr" },
  { key: "cottage", label: "Queso cottage", words: ["queso cottage","cottage"], photo: "https://upload.wikimedia.org/wikipedia/commons/a/a1/Cottage_Cheese.jpg", credit: "CC BY-SA 2.0 · Wikimedia Commons" },
  { key: "cover", label: "Portada", words: [], photo: "https://live.staticflickr.com/1815/44040185371_ef1d25ae62_b.jpg", credit: "CC BY · Openverse / Flickr" },
  { key: "crema", label: "Crema", words: ["crema"], photo: "https://live.staticflickr.com/7260/7521189416_1c62648e6a_b.jpg", credit: "CC BY · Openverse / Flickr" },
  { key: "elote", label: "Elote", words: ["elote"], photo: "https://live.staticflickr.com/4089/5024820968_4ed71d5664_b.jpg", credit: "CC BY-SA · Openverse / Flickr" },
  { key: "ensalada", label: "Ensalada", words: ["ensalada","verduras","vegetales"], photo: "https://live.staticflickr.com/4067/4475822392_47c4746e93_b.jpg", credit: "CC BY-SA · Openverse / Flickr" },
  { key: "espinaca", label: "Espinaca", words: ["espinaca","espinacas"], photo: "https://live.staticflickr.com/3133/2417204473_a22e22e41a_b.jpg", credit: "CC BY · Openverse / Flickr" },
  { key: "florcalabaza", label: "Flor de calabaza", words: ["flor de calabaza"], photo: "https://live.staticflickr.com/69/167587131_4eae1146c9_b.jpg", credit: "CC BY-SA · Openverse / Flickr" },
  { key: "fresas", label: "Fresas", words: ["fresa","fresas","fruta"], photo: "https://live.staticflickr.com/3113/2842525085_6bedcbe623_b.jpg", credit: "CC BY · Openverse / Flickr" },
  { key: "frijoles", label: "Frijoles", words: ["frijol","frijoles"], photo: "https://live.staticflickr.com/7003/6734016371_5ab91dac73_b.jpg", credit: "CC BY · Openverse / Flickr" },
  { key: "frutosrojos", label: "Frutos rojos", words: ["frutos rojos","mora","moras","frambuesa","zarzamora","arandano"], photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Berries_%28USDA_ARS%29.jpg/960px-Berries_%28USDA_ARS%29.jpg", credit: "Foto: Berries (USDA ARS) · Public domain · Wikimedia Commons · Wikimedia Commons" },
  { key: "gelatina", label: "Gelatina", words: ["gelatina"], photo: "https://live.staticflickr.com/4738/27564445039_ca90134440_b.jpg", credit: "CC BY-SA · Openverse / Flickr" },
  { key: "hero-cena", label: "Cena", words: [], photo: "https://live.staticflickr.com/3266/2910954294_b6b4b54eb1.jpg", credit: "CC BY · Openverse / Flickr" },
  { key: "hero-colacion", label: "Colación", words: [], photo: "https://live.staticflickr.com/2579/3705717858_40e6d33ed2_b.jpg", credit: "CC BY · Openverse / Flickr" },
  // La colación de la tarde tenía la misma foto que la de la mañana:
  // ahora lleva una propia (fruta picada con yogur, foto real).
  { key: "hero-colacion-tarde", label: "Colación de la tarde", words: [], photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Mid-day_snack.JPG/960px-Mid-day_snack.JPG", credit: "CC BY-SA 4.0 · Wikimedia Commons" },
  { key: "hero-comida", label: "Comida", words: [], photo: "https://live.staticflickr.com/7545/26860723501_a6f990a999_b.jpg", credit: "CC BY · Openverse / Flickr" },
  { key: "hero-desayuno", label: "Desayuno", words: [], photo: "https://live.staticflickr.com/8727/16555285093_a84e3599b0_b.jpg", credit: "CC BY · Openverse / Flickr" },
  { key: "huevo", label: "Huevo", words: ["huevo","huevos","clara","claras","omelette"], photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Boiled_Egg_-_Crossection.jpg/960px-Boiled_Egg_-_Crossection.jpg", credit: "CC BY-SA 2.0 · Wikimedia Commons" },
  { key: "jamon", label: "Jamón de pavo", words: ["jamon"], photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Glazed_Christmas_ham_with_orange_slices_1.jpg/960px-Glazed_Christmas_ham_with_orange_slices_1.jpg", credit: "CC BY-SA 2.0 · Wikimedia Commons" },
  { key: "jicama", label: "Jícama", words: ["jicama"], photo: "https://upload.wikimedia.org/wikipedia/commons/3/3d/JicaletasVenadosDF.JPG", credit: "CC BY-SA · Openverse / Flickr" },
  { key: "jitomate", label: "Jitomate", words: ["jitomate","tomate"], photo: "https://upload.wikimedia.org/wikipedia/commons/d/d2/Tomatoes_plain_and_sliced.jpg", credit: "CC BY-SA 3.0 · Wikimedia Commons" },
  { key: "leche", label: "Leche", words: ["leche","bebida de soya"], photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/A_carton_of_mik_and_cup_on_a_table_at_home.jpg/960px-A_carton_of_mik_and_cup_on_a_table_at_home.jpg", credit: "Foto: A carton of mik and cup on a table at home · CC BY-SA 4.0 · Wikimedia Commons · Wikimedia Commons" },
  { key: "lentejas", label: "Lentejas", words: ["lenteja","lentejas"], photo: "https://live.staticflickr.com/5022/5605874635_78c7590b76_b.jpg", credit: "CC BY-SA · Openverse / Flickr" },
  { key: "licuado", label: "Licuado", words: ["licuado","batido"], photo: "https://live.staticflickr.com/3413/3311066815_2011119ce5_b.jpg", credit: "CC BY · Openverse / Flickr" },
  { key: "mandarina", label: "Mandarina", words: ["mandarina","mandarinas"], photo: "https://live.staticflickr.com/2456/4079430848_ac593bd582.jpg", credit: "CC BY · Openverse / Flickr" },
  { key: "manzana", label: "Manzana", words: ["manzana"], photo: "https://live.staticflickr.com/2256/2233974193_1c5c6ca527_b.jpg", credit: "CC BY-SA · Openverse / Flickr" },
  { key: "melon", label: "Melón", words: ["melon"], photo: "https://live.staticflickr.com/42/74795064_8a83512fbc_b.jpg", credit: "CC BY-SA · Openverse / Flickr" },
  { key: "miel", label: "Miel", words: ["miel"], photo: "https://live.staticflickr.com/130/411317929_1a62e5343d_b.jpg", credit: "CC BY-SA · Openverse / Flickr" },
  { key: "naranja", label: "Naranja", words: ["naranja"], photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Ambersweet_oranges.jpg/960px-Ambersweet_oranges.jpg", credit: "Public domain · Wikimedia Commons" },
  { key: "nopales", label: "Nopales", words: ["nopal","nopales"], photo: "https://live.staticflickr.com/3579/3829036499_a78507aa86_b.jpg", credit: "CC BY · Openverse / Flickr" },
  { key: "nueces", label: "Nueces o almendras", words: ["nuez","nueces","almendra","almendras"], photo: "https://live.staticflickr.com/65535/52873381214_f5e902bc7c_b.jpg", credit: "CC BY · Openverse / Flickr" },
  { key: "pan", label: "Pan integral", words: ["pan"], photo: "https://live.staticflickr.com/4009/4451489113_62ae7dc169_b.jpg", credit: "CC BY · Openverse / Flickr" },
  { key: "panela", label: "Queso panela", words: ["queso panela","panela","queso"], photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/WikiCheese_-_Queso_Panela_02.jpg/960px-WikiCheese_-_Queso_Panela_02.jpg", credit: "CC BY-SA 4.0 · Wikimedia Commons" },
  { key: "papa", label: "Papa", words: ["papa"], photo: "https://live.staticflickr.com/2617/3897872846_577a358ee4_b.jpg", credit: "CC BY · Openverse / Flickr" },
  { key: "papaya", label: "Papaya", words: ["papaya"], photo: "https://live.staticflickr.com/4096/4755783029_f2f16744e5_b.jpg", credit: "CC BY · Openverse / Flickr" },
  { key: "pavo", label: "Pechuga de pavo", words: ["pavo"], photo: "https://live.staticflickr.com/7188/6967850057_d80726d233_b.jpg", credit: "CC BY · Openverse / Flickr" },
  { key: "pepino", label: "Pepino", words: ["pepino"], photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Cucumber_Slices.JPG/960px-Cucumber_Slices.JPG", credit: "Foto: Cucumber Slices · CC BY-SA 4.0 · Wikimedia Commons · Wikimedia Commons" },
  { key: "pera", label: "Pera", words: ["pera"], photo: "https://live.staticflickr.com/4096/4791921361_9f28aefe6b.jpg", credit: "CC BY · Openverse / Flickr" },
  { key: "pina", label: "Piña", words: ["pina"], photo: "https://live.staticflickr.com/1008/1420343003_13eeb0f9f3.jpg", credit: "CC BY · Openverse / Flickr" },
  { key: "platano", label: "Plátano", words: ["platano","banana"], photo: "https://live.staticflickr.com/7013/6612824761_3f66a93c71_b.jpg", credit: "CC BY-SA · Openverse / Flickr" },
  { key: "pollo", label: "Pechuga de pollo", words: ["pollo","pechuga"], photo: "https://live.staticflickr.com/218/444240498_79109dc853.jpg", credit: "CC BY-SA · Openverse / Flickr" },
  { key: "res", label: "Filete de res", words: ["res","carne"], photo: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Steak_auf_Grill.jpg", credit: "Public domain · Wikimedia Commons" },
  { key: "salmon", label: "Salmón", words: ["salmon"], photo: "https://live.staticflickr.com/7447/8932924786_3646a153ed.jpg", credit: "CC BY · Openverse / Flickr" },
  { key: "sandwich", label: "Sándwich", words: ["sandwich"], photo: "https://live.staticflickr.com/27/45557161_f1c4bf9146_b.jpg", credit: "CC BY-SA · Openverse / Flickr" },
  { key: "sopa", label: "Sopa de verduras", words: ["sopa"], photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Vegetable_soup_6.jpg/960px-Vegetable_soup_6.jpg", credit: "CC BY-SA 4.0 · Wikimedia Commons" },
  { key: "tilapia", label: "Pescado / tilapia", words: ["tilapia","pescado"], photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Grilled_tilapia_fillet.jpg/960px-Grilled_tilapia_fillet.jpg", credit: "CC BY-SA 4.0 · Wikimedia Commons" },
  { key: "tortilla", label: "Tortillas de maíz", words: ["tortilla","tortillas"], photo: "https://live.staticflickr.com/6239/6306095903_78a665890e_b.jpg", credit: "CC BY · Openverse / Flickr" },
  { key: "tostadas", label: "Tostadas horneadas", words: ["tostada","tostadas"], photo: "https://live.staticflickr.com/8526/8605721158_d564e9fc61_b.jpg", credit: "CC BY-SA · Openverse / Flickr" },
  { key: "yogur", label: "Yogur griego", words: ["yogur","yogurt"], photo: "https://live.staticflickr.com/2481/3604928038_4e76a107bb_b.jpg", credit: "CC BY · Openverse / Flickr" },
  { key: "zanahoria", label: "Zanahoria", words: ["zanahoria"], photo: "https://live.staticflickr.com/3034/2336528175_4087c9a948.jpg", credit: "CC BY · Openverse / Flickr" },
];

export const FOOD_PHOTOS: FoodPhoto[] = FOOD.map((f) => ({
  key: f.key,
  label: f.label,
  photo: f.photo,
  credit: f.credit,
}));

// Variantes por alimento: más fotos reales del mismo alimento, cada
// una con su licencia. Las trae foodPhotoVariants.ts (generado con
// fotos verificadas de Openverse/Flickr); si un alimento no tiene
// variantes, su lista es vacía.
export function foodVariants(key: string): FoodPhoto[] {
  const list = FOOD_PHOTO_VARIANTS[key] ?? [];
  const base = FOOD_PHOTOS.find((f) => f.key === key);
  return list
    .filter((v) => v.photo !== base?.photo)
    .map((v) => ({ key, label: base?.label ?? key, photo: v.photo, credit: v.credit }));
}

// -------------------- Fotos sin repetir en una vista --------------------
// Un repartidor por vista de dieta: cada foto (por su URL) sale una
// sola vez en esa vista. La primera vez que aparece un alimento usa
// su foto principal; si vuelve a aparecer, usa una variante distinta;
// si ya no quedan variantes, devuelve null y ese alimento se muestra
// sin foto (mejor sin foto que repetida). La vista llama a reset()
// al inicio de cada render, así un re-render reparte las fotos de
// nuevo en el mismo orden y ninguna tarjeta pierde su foto.
export class UniquePhotoPicker {
  private used = new Set<string>();

  reset(): void {
    this.used.clear();
  }

  // Aparta una foto para un hueco grande (portada o foto principal de
  // una comida): si esa URL ya salió en la vista, devuelve null.
  claim(photo: FoodPhoto): FoodPhoto | null {
    if (this.used.has(photo.photo)) return null;
    this.used.add(photo.photo);
    return photo;
  }

  // Foto de un alimento por su clave (p. ej. el encabezado de un grupo).
  pickKey(key: string): FoodPhoto | null {
    const base = byKey(key);
    if (!base) return null;
    for (const c of [base, ...foodVariants(key)]) {
      if (!this.used.has(c.photo)) {
        this.used.add(c.photo);
        return c;
      }
    }
    return null;
  }

  // Foto de un alimento por el texto que lo menciona.
  pick(text: string): FoodPhoto | null {
    const base = findFoodPhoto(text);
    if (!base) return null;
    return this.pickKey(base.key);
  }
}

function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

function byKey(key: string): FoodPhoto | null {
  return FOOD_PHOTOS.find((f) => f.key === key) ?? null;
}

// Foto de portada de la vista de dieta.
export const DIET_COVER: FoodPhoto = byKey("cover")!;

// Foto principal de cada comida del día.
const MEAL_HERO: Record<string, string> = {
  Desayuno: "hero-desayuno",
  "Colación de media mañana": "hero-colacion",
  Comida: "hero-comida",
  "Colación de la tarde": "hero-colacion-tarde",
  Cena: "hero-cena",
};

export function mealHeroPhoto(mealName: string): FoodPhoto {
  return byKey(MEAL_HERO[mealName] ?? "cover") ?? DIET_COVER;
}

// Foto de encabezado de cada grupo de "Arma tu plato".
const GROUP_PHOTO: Record<string, string> = {
  "Proteínas": "pollo",
  Carbohidratos: "arroz",
  Verduras: "ensalada",
  Frutas: "fresas",
  "Grasas buenas": "aguacate",
  "Lácteos": "leche",
};

export function groupPhoto(groupName: string): FoodPhoto | null {
  const key = GROUP_PHOTO[groupName];
  return key ? byKey(key) : null;
}

// Clave de la foto de encabezado de un grupo, para pedirla al
// repartidor de fotos sin repetir (UniquePhotoPicker) en vez de
// tomarla directa y repetirla en los chips del mismo grupo.
export function groupPhotoKey(groupName: string): string | null {
  return GROUP_PHOTO[groupName] ?? null;
}

// Busca la foto de un alimento por el texto que lo menciona. Gana la
// palabra que aparece primero en el texto (que "pan" no robe el
// sándwich ni "res" robe las fresas); "crema de cacahuate" es
// cacahuate, no crema.
export function findFoodPhoto(text: string): FoodPhoto | null {
  const t = norm(text);
  if (t.includes("crema de cacahuate")) return byKey("cacahuate");
  let best: { pos: number; len: number; key: string } | null = null;
  for (const f of FOOD) {
    for (const w of f.words) {
      const padded = " " + t.replace(/[^a-z0-9 ]+/g, " ") + " ";
      const needle = " " + w + " ";
      const pos = padded.indexOf(needle);
      if (pos < 0) continue;
      if (!best || pos < best.pos || (pos === best.pos && w.length > best.len)) {
        best = { pos, len: w.length, key: f.key };
      }
    }
  }
  return best ? byKey(best.key) : null;
}

export interface FoodItem {
  label: string;
  qty: string;
  photo: FoodPhoto | null;
}

const LEAD_AMOUNT =
  /^(\d+(?:[.,]\d+)?)\s*(g|kg|taza|tazas|pieza|piezas|pza|pzas|rebanada|rebanadas|reb|cucharada|cucharadas|cda|cdas|cucharadita|cdita|vaso|puñado|litro|ml)\b\s*(?:de\s+)?(.*)$/;
const LEAD_FRACTION =
  /^([½¼¾])\s*(taza|tazas|cucharada|cucharadas)?\s*(?:de\s+)?(.*)$/;
const LEAD_SLASH_FRACTION =
  /^(\d+\/\d+)\s*(taza|tazas|cucharada|cucharadas)?\s*(?:de\s+)?(.*)$/;
const LEAD_COUNT = /^(\d+)\s+(.+)$/;
const PREP_TAIL =
  /\s+(a la plancha|al horno|cocido|cocida|cocidos|cocidas|guisada|guisado|revueltos|revuelto|revueltas|picadas|picados|picada|picado|en cubos|deshebrado|deshebrada|refritos|refritas|rallado|rallada)$/;

function cleanLabel(raw: string): string {
  let s = raw.replace(/[()]/g, "").trim();
  s = s.replace(/^de\s+/, "");
  s = s.replace(PREP_TAIL, "");
  s = s.replace(/\s+/g, " ").trim();
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

function parseSegment(seg: string, picker?: UniquePhotoPicker | null): FoodItem | null {
  const s = seg.trim().replace(/\.$/, "").trim();
  if (!s) return null;
  let label = s;
  let qty = "";
  const paren = s.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  if (paren) {
    label = paren[1].trim();
    qty = paren[2].trim();
    const lead = label.match(LEAD_AMOUNT);
    if (lead) {
      qty = lead[1] + " " + lead[2] + " (" + qty + ")";
      label = lead[3] || "";
    }
  } else {
    const frac = s.match(LEAD_FRACTION) ?? s.match(LEAD_SLASH_FRACTION);
    const amt = !frac ? s.match(LEAD_AMOUNT) : null;
    const cnt = !frac && !amt ? s.match(LEAD_COUNT) : null;
    if (frac) {
      qty = frac[1] + (frac[2] ? " " + frac[2] : "");
      label = frac[3] || "";
    } else if (amt) {
      qty = amt[1] + " " + amt[2];
      label = amt[3] || "";
    } else if (cnt) {
      qty = cnt[1];
      label = cnt[2];
    }
  }
  label = cleanLabel(label);
  if (!label) return null;
  // Con repartidor, la foto sale sin repetir en la vista; sin él, la
  // foto principal del alimento (como antes).
  return { label, qty, photo: picker ? picker.pick(s) : findFoodPhoto(s) };
}

// Divide una opción del menú en alimentos con su cantidad exacta.
// "Filete de pollo sin piel (115 g), ... con arroz (1/4 de taza)"
// → [Pollo 115 g, Arroz 1/4 de taza, ...]. Las cantidades ya vienen
// en el texto del menú y los chips las muestran tal cual.
export function parseOptionItems(option: string, picker?: UniquePhotoPicker | null): FoodItem[] {
  const parts = option
    .replace(/\s+con\s+/g, " | ")
    .split(/,|\||\s+y\s+/)
    .map((p) => p.trim())
    .filter(Boolean);
  const items: FoodItem[] = [];
  for (const p of parts) {
    const item = parseSegment(p, picker);
    if (item) items.push(item);
  }
  return items;
}
