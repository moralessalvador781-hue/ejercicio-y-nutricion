// Prueba de la vista visual de la dieta (solo presentación).
// Uso: npx tsx scripts/test-dieta-visual.ts
// Verifica: cada opción del menú real (plan de Fernanda y genérico,
// con y sin filtros) se divide en alimentos con cantidad exacta, y
// cada alimento tiene foto real; cada grupo de "Arma tu plato" igual;
// las fotos tienen licencia y URL https; hay foto principal para
// cada comida y portada. Y que NINGUNA foto se repita en la vista de
// dieta de un usuario: un solo repartidor (UniquePhotoPicker) para la
// portada, las comidas, la regla del plato y "Arma tu plato", con
// variantes cuando un alimento sale varias veces. No toca la lógica
// de buildDiet: solo lee lo que genera y lo que el parser visual
// entiende.
import { computeMetrics as clientMetrics } from "../client/src/offline.ts";
import { buildDiet, plateBuilderGroups } from "../client/src/diet.ts";
import {
  FOOD_PHOTOS,
  DIET_COVER,
  UniquePhotoPicker,
  findFoodPhoto,
  foodVariants,
  groupPhoto,
  groupPhotoKey,
  mealHeroPhoto,
  parseOptionItems,
} from "../client/src/foodPhotos.ts";
import { RECETAS } from "../client/src/recipes.ts";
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
    goal: "bajar_grasa",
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

// Alimentos que no tienen foto propia y se muestran solo como texto:
// bebidas, condimentos y suplementos que no son un platillo.
const TEXT_ONLY = new Set([
  "Agua de jamaica sin azúcar",
  "Batido de proteína",
  "Mayonesa light",
]);

function checkOptions(tag: string, options: string[]) {
  for (const o of options) {
    const items = parseOptionItems(o);
    check(`${tag}: opción con alimentos`, items.length > 0, o);
    for (const it of items) {
      check(`${tag}: "${it.label}" con cantidad o texto`, it.label.length > 0, o);
      if (!it.photo) {
        check(
          `${tag}: "${it.label}" sin foto pero en lista de solo-texto`,
          TEXT_ONLY.has(it.label),
          o,
        );
      }
    }
  }
}

const cases: [string, LocalProfile][] = [
  ["Fernanda mujer 70 kg bajar 5 comidas", profile({})],
  [
    "Fernanda hombre 124 kg bajar 3 comidas",
    profile({
      sex: "masculino",
      age: 33,
      weightKg: 124,
      heightCm: 186,
      mealsPerDay: 3,
      budget: "economico",
    }),
  ],
  [
    "Genérico hombre ganar músculo",
    profile({ sex: "masculino", goal: "ganar_musculo", weightKg: 85, mealsPerDay: 4 }),
  ],
  [
    "Genérico mujer mantenerse con alergia a lactosa",
    profile({ goal: "mantenerse", allergies: "lactosa" }),
  ],
  [
    "Fernanda mujer diabetes",
    profile({ goal: "diabetes", conditions: "diabetes" }),
  ],
];

for (const [tag, p] of cases) {
  const metrics = clientMetrics(p);
  const diet = buildDiet(p, metrics);
  console.log(`\n${tag} (${diet.calories} kcal, ${diet.proteinG} g proteína):`);
  for (const meal of diet.meals) {
    checkOptions(`${tag} · ${meal.name}`, meal.options);
  }
  for (const g of diet.foodGroups) {
    checkOptions(`${tag} · plato ${g.name}`, g.options);
  }
}

// Catálogo de fotos: único, https, con licencia.
const keys = new Set<string>();
let dupes = 0;
for (const f of FOOD_PHOTOS) {
  if (keys.has(f.key)) dupes++;
  keys.add(f.key);
  check(`foto ${f.key}: URL https`, f.photo.startsWith("https://"));
  check(`foto ${f.key}: con licencia`, f.credit.length > 0, f.credit);
}
check("fotos sin claves duplicadas", dupes === 0);

// Portada y foto principal por comida.
check("portada existe", !!DIET_COVER && DIET_COVER.photo.startsWith("https://"));
for (const name of [
  "Desayuno",
  "Colación de media mañana",
  "Comida",
  "Colación de la tarde",
  "Cena",
]) {
  const hero = mealHeroPhoto(name);
  check(`foto principal de ${name}`, !!hero && hero.photo.startsWith("https://"));
}
for (const g of ["Proteínas", "Carbohidratos", "Verduras", "Frutas", "Grasas buenas", "Lácteos"]) {
  check(`foto de grupo ${g}`, !!groupPhoto(g));
}

// -------------------- Fotos sin repetir en la vista --------------------
// Simula la vista de dieta tal como la renderiza la app: portada,
// fotos principales de las comidas, chips de cada opción, regla del
// plato y "Arma tu plato" (encabezados y opciones), todo con UN solo
// repartidor. Ninguna URL puede salir dos veces; lo que ya no tiene
// foto propia se cuenta como sin foto (mejor sin foto que repetida).
function simulateDietView(tag: string, p: LocalProfile) {
  const metrics = clientMetrics(p);
  const diet = buildDiet(p, metrics);
  const picker = new UniquePhotoPicker();
  picker.reset();
  const seen = new Map<string, string>();
  let slots = 0;
  let withPhoto = 0;
  const use = (where: string, photo: { photo: string } | null) => {
    slots++;
    if (!photo) return;
    withPhoto++;
    const prev = seen.get(photo.photo);
    check(`${tag}: foto sin repetir (${where})`, !prev, prev ? `repetida en ${prev} y ${where}` : "");
    seen.set(photo.photo, where);
  };
  use("portada", picker.claim(DIET_COVER));
  for (const meal of diet.meals) {
    use(`foto principal de ${meal.name}`, picker.claim(mealHeroPhoto(meal.name)));
    for (const o of meal.options) {
      for (const it of parseOptionItems(o, picker)) {
        use(`${meal.name} · ${it.label}`, it.photo);
      }
    }
  }
  for (const g of ["Verduras", "Proteínas", "Carbohidratos"]) {
    const key = groupPhotoKey(g);
    use(`regla del plato · ${g}`, key ? picker.pickKey(key) : null);
  }
  const groups = plateBuilderGroups(
    p,
    diet.meals.find((m) => m.name === "Comida")?.proteinG ?? 30,
  );
  for (const g of groups) {
    const key = groupPhotoKey(g.name);
    use(`arma tu plato · encabezado ${g.name}`, key ? picker.pickKey(key) : null);
    for (const o of g.options) {
      use(`arma tu plato · ${g.name} · ${o.label}`, picker.pick(`${o.label} ${o.qty}`));
    }
  }
  // La misma simulación con los grupos de diet.foodGroups (los datos
  // de PlateGroupCard): también sin repetir.
  const picker2 = new UniquePhotoPicker();
  picker2.reset();
  const seen2 = new Set<string>();
  let dup2 = 0;
  for (const g of diet.foodGroups) {
    const key = groupPhotoKey(g.name);
    const head = key ? picker2.pickKey(key) : null;
    if (head) {
      if (seen2.has(head.photo)) dup2++;
      seen2.add(head.photo);
    }
    for (const o of g.options) {
      for (const it of parseOptionItems(o, picker2)) {
        if (it.photo) {
          if (seen2.has(it.photo.photo)) dup2++;
          seen2.add(it.photo.photo);
        }
      }
    }
  }
  check(`${tag}: grupos de la dieta sin repetir`, dup2 === 0, `${dup2} repetidas`);
  console.log(`  ${tag}: vista con ${withPhoto}/${slots} huecos con foto, ${slots - withPhoto} sin foto`);
}

for (const [tag, p] of cases) {
  simulateDietView(tag, p);
}

// Las dos colaciones llevan foto principal distinta.
check(
  "colaciones con foto principal distinta",
  mealHeroPhoto("Colación de media mañana").photo !==
    mealHeroPhoto("Colación de la tarde").photo,
);
// Portada distinta de las fotos principales.
{
  const heroes = [
    "Desayuno",
    "Colación de media mañana",
    "Comida",
    "Colación de la tarde",
    "Cena",
  ].map((n) => mealHeroPhoto(n).photo);
  check(
    "portada distinta de las fotos principales",
    !heroes.includes(DIET_COVER.photo),
  );
  check(
    "fotos principales distintas entre sí",
    new Set(heroes).size === heroes.length,
  );
}

// Variantes: URL https, con licencia, distintas entre sí y de las
// principales; ninguna variante repite la foto principal de su alimento.
{
  const allUrls = new Set(FOOD_PHOTOS.map((f) => f.photo));
  let variantCount = 0;
  for (const f of FOOD_PHOTOS) {
    for (const v of foodVariants(f.key)) {
      variantCount++;
      check(`variante ${f.key}: URL https`, v.photo.startsWith("https://"));
      check(`variante ${f.key}: con licencia`, v.credit.length > 0);
      check(`variante ${f.key}: URL distinta`, !allUrls.has(v.photo), v.photo);
      allUrls.add(v.photo);
    }
  }
  console.log(`  variantes en total: ${variantCount}`);
}

// -------------------- Recetas: una foto por receta --------------------
// Regla (2026-12-05): la foto debe mostrar EXACTAMENTE el platillo del
// título. TODA receta debe tener foto única con https y crédito.
// Excepción (2026-12-06, ronda 3): quedan 7 sin foto real del platillo
// con licencia libre tras agotar Pexels, Pixabay (bloqueado por política),
// Unsplash (bloqueado), Flickr CC, Wikimedia Commons, Openverse y
// WordPress Photo Directory. Van sin foto — mejor sin foto que una que
// no es — hasta que aparezcan o el usuario las tome con su teléfono:
// - tostadas-de-requeson: no existe foto de tostada de maíz con requesón.
// - pina-con-queso-cottage y pina-en-cubos-con-queso-cottage: el único
//   ejemplar exacto (Flickr 96212740) ya está usado por
//   queso-cottage-con-pina y no se puede repetir. Pista sin verificar:
//   Pixabay 3366480.
// - durazno-con-queso-cottage: el único ejemplar exacto (Flickr 51341168)
//   ya está usado por queso-cottage-con-durazno.
// - queso-cottage-con-manzana y mango-con-queso-cottage: no existe
//   ninguna foto real del platillo con licencia libre en ninguna fuente.
// - pera-en-cubos-con-yogur-griego: la única foto de cubos de pera en
//   yogur (Pexels 1590137) ya está usada por
//   yogur-griego-con-pera-y-granola.
// Si una receta de esta lista consigue foto, hay que SACARLA de la lista
// (el test falla si la lista queda obsoleta).
const RECETAS_SIN_FOTO_PENDIENTES = new Set([
  "tostadas-de-requeson",
  "pina-con-queso-cottage",
  "durazno-con-queso-cottage",
  "pina-en-cubos-con-queso-cottage",
  "queso-cottage-con-manzana",
  "mango-con-queso-cottage",
  "pera-en-cubos-con-yogur-griego",
]);
{
  const urls = new Set<string>();
  let dupes = 0;
  let noPhoto = 0;
  for (const r of RECETAS) {
    if (RECETAS_SIN_FOTO_PENDIENTES.has(r.id)) {
      noPhoto++;
      check(`receta ${r.id}: pendiente, sin foto ni crédito`, r.foto === "" && r.fotoCredito === "", r.nombre);
      continue;
    }
    check(`receta ${r.id}: foto https`, r.foto.startsWith("https://"));
    check(`receta ${r.id}: con crédito`, r.fotoCredito.length > 0, r.nombre);
    if (urls.has(r.foto)) dupes++;
    urls.add(r.foto);
  }
  check("recetas: 300 en total", RECETAS.length === 300, `${RECETAS.length}`);
  check("recetas: fotos distintas", dupes === 0, `${dupes} repetidas`);
  check("recetas: pendientes sin foto", noPhoto === RECETAS_SIN_FOTO_PENDIENTES.size, `${noPhoto} sin foto, lista ${RECETAS_SIN_FOTO_PENDIENTES.size}`);
  console.log(`  recetas con foto propia: ${urls.size}/${RECETAS.length} (${noPhoto} sin foto, pendientes)`);
}

// Casos que el parser no debe confundir.
check(
  "crema de cacahuate es cacahuate, no crema",
  findFoodPhoto("1 cucharada de crema de cacahuate")?.key === "cacahuate",
);
check(
  "sándwich no se confunde con pan",
  findFoodPhoto("1 sándwich de pan integral")?.key === "sandwich",
);
check(
  "queso panela no se confunde con pan",
  findFoodPhoto("queso panela")?.key === "panela",
);
check(
  "fresas no se confunden con res",
  findFoodPhoto("fresas (8 pzas)")?.key === "fresas",
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
