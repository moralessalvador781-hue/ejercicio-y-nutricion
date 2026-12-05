// Prueba del constructor de platos ("Arma tu plato" interactivo).
// Uso: npx tsx scripts/test-plate-builder.ts
// Pruebas puras, sin base de datos: la suma de kcal/proteína, el
// nombre del platillo, el filtro por alergias y condiciones, y el
// bloqueo cuando la dieta del doctor está activa viven en
// client/src/diet.ts. El guardado por usuario (un plato por cuenta y
// comida, solo su dueño lo ve) vive en las acciones saveCustomPlate /
// getCustomPlates y se verifica contra la base con el Data API aparte
// (la VM no abre el puerto 5432).
import { computeMetrics as clientMetrics } from "../client/src/offline.ts";
import {
  buildDiet,
  namePlate,
  plateBuilderGroups,
  plateSaveBlockedReason,
  sumPlate,
  type PlateItem,
} from "../client/src/diet.ts";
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

// Proteína principal de la comida, como la usa buildDiet.
function mainProteinG(p: LocalProfile): number {
  const diet = buildDiet(p, clientMetrics(p));
  return (
    diet.meals.find((m) => m.name === "Comida")?.proteinG ??
    diet.meals[0].proteinG
  );
}

function findOption(
  groups: ReturnType<typeof plateBuilderGroups>,
  id: string,
) {
  for (const g of groups) {
    const o = g.options.find((x) => x.id === id);
    if (o) return o;
  }
  return null;
}

function toItem(
  groups: ReturnType<typeof plateBuilderGroups>,
  id: string,
  portions = 1,
): PlateItem {
  const o = findOption(groups, id);
  if (!o) throw new Error(`Sin opción ${id}`);
  return {
    optionId: o.id,
    group: o.group,
    label: o.label,
    qty: o.qty,
    dish: o.dish,
    short: o.short,
    kcal: o.kcal,
    proteinG: o.proteinG,
    portions,
  };
}

/* ------------------------- Suma y nombre ------------------------- */
// Perfil genérico (ganar músculo): no es el plan de Fernanda, así
// que las porciones son las generales en medidas caseras.
const p = profile({ goal: "ganar_musculo" });
const groups = plateBuilderGroups(p, mainProteinG(p));

const pollo = toItem(groups, "proteinas-pollo");
const arroz = toItem(groups, "carbohidratos-arroz");
const ensalada = toItem(groups, "verduras-ensalada");
const total3 = sumPlate([pollo, arroz, ensalada]);
check(
  "suma de 3 ingredientes: kcal y proteína",
  total3.calories === pollo.kcal + arroz.kcal + ensalada.kcal &&
    total3.proteinG ===
      Math.round((pollo.proteinG + arroz.proteinG + ensalada.proteinG) * 10) /
        10,
  `total=${total3.calories} kcal · ${total3.proteinG} g`,
);
check(
  "suma con porciones: 2 porciones de pollo duplican sus números",
  sumPlate([toItem(groups, "proteinas-pollo", 2)]).calories ===
    pollo.kcal * 2 &&
    sumPlate([toItem(groups, "proteinas-pollo", 2)]).proteinG ===
      pollo.proteinG * 2,
);
check("suma vacía: 0 kcal y 0 g", sumPlate([]).calories === 0 && sumPlate([]).proteinG === 0);

check(
  "nombre: pollo + arroz + ensalada",
  namePlate([pollo, arroz, ensalada]) ===
    "Pollo a la plancha con arroz y ensalada",
  namePlate([pollo, arroz, ensalada]),
);
check(
  "nombre: solo pollo",
  namePlate([pollo]) === "Pollo a la plancha",
  namePlate([pollo]),
);
check(
  "nombre: solo arroz",
  namePlate([arroz]) === "Arroz",
  namePlate([arroz]),
);
check("nombre: plato vacío", namePlate([]) === "Tu plato");
check(
  "nombre: pollo + ensalada (sin carbohidrato)",
  namePlate([pollo, ensalada]) === "Pollo a la plancha y ensalada",
  namePlate([pollo, ensalada]),
);

/* ---------------- Plan de Fernanda: porciones exactas ---------------- */

const pf = profile({ goal: "bajar_grasa", sex: "femenino" });
const groupsF = plateBuilderGroups(pf, mainProteinG(pf));
const tilapia = toItem(groupsF, "proteinas-tilapia");
const chayote = toItem(groupsF, "verduras-chayote");
check(
  "Fernanda: tilapia 40 g con 10 g de proteína por porción",
  tilapia.qty === "40 g" && tilapia.proteinG === 10,
  `${tilapia.label} ${tilapia.qty} · ${tilapia.proteinG} g`,
);
check(
  "nombre Fernanda: tilapia + chayote",
  namePlate([tilapia, chayote]) === "Tilapia a la plancha y chayote",
  namePlate([tilapia, chayote]),
);
check(
  "Fernanda: el pollo permite hasta 5 porciones (150 g)",
  (findOption(groupsF, "proteinas-pollo")?.maxPortions ?? 0) === 5,
);
check(
  "Fernanda: las claras permiten hasta 2 porciones (4 pzas)",
  (findOption(groupsF, "proteinas-claras")?.maxPortions ?? 0) === 2,
);

/* ------------------- Filtros médicos y alergias ------------------- */

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
const allLabels = (gs: ReturnType<typeof plateBuilderGroups>) =>
  gs.flatMap((g) => g.options.map((o) => `${o.label} ${o.qty}`));

const diabetes = plateBuilderGroups(profile({ goal: "diabetes" }), 30);
const diabetesText = norm(allLabels(diabetes).join(" "));
check(
  "diabetes: ningún ingrediente con azúcar, miel, refresco o jugo",
  !["azucar", "miel", "refresco", "jugo"].some((k) =>
    diabetesText.includes(k),
  ),
);

const gastro = plateBuilderGroups(
  profile({ goal: "gastrointestinal" }),
  30,
);
const gastroText = norm(allLabels(gastro).join(" "));
check(
  "digestivo: ningún ingrediente con picante, café, cítricos o frituras",
  !["chile", "picante", "cafe", "limon", "fritura", "frito"].some((k) =>
    gastroText.includes(k),
  ),
);

const lactosa = plateBuilderGroups(profile({ allergies: "lactosa" }), 30);
const lactosaText = norm(allLabels(lactosa).join(" "));
check(
  "alergia a la lactosa: sin lácteos en las opciones (la soya sí vale)",
  !["leche descremada", "yogur griego", "yogur natural", "queso", "panela", "cottage", "1 vaso de leche"].some((k) =>
    lactosaText.includes(k),
  ),
  lactosaText.slice(0, 120),
);

/* ------------- El constructor cubre lo mismo que se ve ------------- */

const diet = buildDiet(p, clientMetrics(p));
const displayGroups = diet.foodGroups;
check(
  "mismos 6 grupos que 'Arma tu plato' en pantalla",
  groups.map((g) => g.name).join("|") ===
    displayGroups.map((g) => g.name).join("|"),
);
check(
  "cada grupo del constructor tiene las mismas opciones que en pantalla",
  groups.every((g, i) => g.options.length === displayGroups[i].options.length),
  groups.map((g, i) => `${g.name}:${g.options.length}/${displayGroups[i].options.length}`).join(" "),
);

/* ------------------- Dieta del doctor: bloqueo ------------------- */

check(
  "con dieta del doctor activa no se puede guardar (hay motivo)",
  plateSaveBlockedReason(true) !== null &&
    (plateSaveBlockedReason(true) ?? "").includes("manda"),
);
check(
  "sin dieta del doctor se puede guardar (sin motivo)",
  plateSaveBlockedReason(false) === null,
);

console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail > 0 ? 1 : 0);
