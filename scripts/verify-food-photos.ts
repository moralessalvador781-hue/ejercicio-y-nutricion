// Verifica que TODAS las fotos de comida carguen de verdad
// (HEAD 200 + image/*): las de la vista de dieta (principales,
// portada y variantes), las de las 300 recetas y las de los héroes.
// Uso: npx tsx scripts/verify-food-photos.ts
// Necesita internet; no es parte de las pruebas sin red.
import { FOOD_PHOTOS, DIET_COVER, foodVariants, mealHeroPhoto } from "../client/src/foodPhotos.ts";
import { RECETAS } from "../client/src/recipes.ts";

const UA = { "User-Agent": "EjercicioNutricion/1.0 (verificacion de fotos libres)" };

const targets: { where: string; url: string }[] = [];
const seen = new Set<string>();
const add = (where: string, url: string) => {
  if (!url || seen.has(url)) return;
  seen.add(url);
  targets.push({ where, url });
};
add("portada", DIET_COVER.photo);
for (const n of ["Desayuno", "Colación de media mañana", "Comida", "Colación de la tarde", "Cena"]) {
  add(`foto principal de ${n}`, mealHeroPhoto(n).photo);
}
for (const f of FOOD_PHOTOS) {
  add(`foto de ${f.key}`, f.photo);
  for (const v of foodVariants(f.key)) add(`variante de ${f.key}`, v.photo);
}
for (const r of RECETAS) add(`receta ${r.id}`, r.foto);

console.log(`${targets.length} URLs únicas a verificar...`);
let ok = 0;
let fail = 0;
const failed: string[] = [];
for (let i = 0; i < targets.length; i += 12) {
  const batch = await Promise.all(
    targets.slice(i, i + 12).map(async (t) => {
      try {
        const res = await fetch(t.url, {
          method: "HEAD",
          headers: UA,
          redirect: "follow",
          signal: AbortSignal.timeout(15000),
        });
        const ct = res.headers.get("content-type") ?? "";
        return res.ok && ct.startsWith("image/") ? { ...t, good: true } : { ...t, good: false, detail: `HTTP ${res.status} ${ct}` };
      } catch (e) {
        return { ...t, good: false, detail: String(e).slice(0, 80) };
      }
    }),
  );
  for (const b of batch) {
    if (b.good) ok++;
    else {
      fail++;
      failed.push(`${b.where}: ${b.url} (${b.detail})`);
    }
  }
  if (i % 120 === 0) console.log(`  ${Math.min(i + 12, targets.length)}/${targets.length}`);
}
console.log(`\nCargan: ${ok}, fallan: ${fail}`);
for (const f of failed) console.log(`  FAIL ${f}`);
process.exit(fail ? 1 : 0);
