// Generador de la dieta: se arma en el dispositivo, sin internet, a partir
// de la evaluación guardada — el IMC y su categoría OMS, las calorías
// según la meta y la proteína diaria que ya calculó la evaluación.
//
// Reparto estándar de un plan de alimentación:
// - Proteína: la que fijó la evaluación según la meta (1.8–2.2 g/kg).
// - Grasas: ~30% de las calorías en mantenimiento o superávit, ~25% en
//   déficit (para dejar más espacio a proteína y carbohidratos que sacian).
// - Carbohidratos: el resto de las calorías.
// - El día se reparte en 5 comidas: desayuno 25%, colación 10%, comida
//   30%, colación 10% y cena 25%.
// Los menús de ejemplo usan alimentos comunes en México y las porciones se
// ajustan a las calorías de cada comida. Son ejemplos educativos con
// cantidades aproximadas, no una dieta clínica: un nutriólogo ajusta el
// plan a gustos, presupuesto, horarios y salud de cada persona.

import type { LocalProfile, Metrics } from "./offline";

export interface DietMeal {
  name: string;
  pct: number;
  calories: number;
  proteinG: number;
  options: string[];
}

export interface DietPlan {
  calories: number;
  proteinG: number;
  fatG: number;
  carbsG: number;
  waterLiters: number;
  bmiNote: string;
  meals: DietMeal[];
  tips: string[];
}

const MEAL_SPLIT: { name: string; pct: number }[] = [
  { name: "Desayuno", pct: 25 },
  { name: "Colación de media mañana", pct: 10 },
  { name: "Comida", pct: 30 },
  { name: "Colación de la tarde", pct: 10 },
  { name: "Cena", pct: 25 },
];

function round5(n: number): number {
  return Math.round(n / 5) * 5;
}

// Porciones de ejemplo según las calorías de la comida: la proteína
// principal se expresa en gramos (pollo/pescado/res cocidos ≈ 30 g de
// proteína por cada 100 g) y los acompañamientos en piezas o tazas.
function proteinGrams(mealProteinG: number): number {
  return Math.max(60, round5((mealProteinG / 30) * 100));
}

function mealOptions(
  mealName: string,
  kcal: number,
  proteinG: number,
  profile: LocalProfile,
): string[] {
  const prot = proteinGrams(proteinG);
  const tortillas = Math.max(1, Math.round(kcal / 300));
  const light = profile.goal === "bajar_grasa";
  switch (mealName) {
    case "Desayuno":
      return [
        `Huevos revueltos (2 piezas) con jitomate y cebolla, ${tortillas} ${tortillas === 1 ? "tortilla" : "tortillas"} de maíz y 1 taza de fruta de temporada.`,
        `Avena cocida (½ taza en seco) con leche, 1 plátano y 1 cucharada de crema de cacahuate${light ? "" : " y 1 cucharada de miel"}.`,
        `Quesadillas de queso panela (${tortillas}) con champiñones y flor de calabaza, más 1 vaso de leche o bebida de soya.`,
      ];
    case "Colación de media mañana":
      return [
        "Yogur natural sin azúcar (1 taza) con ½ taza de frutos rojos o 1 manzana en cubos.",
        "1 puñado de nueces o almendras (30 g) y 1 fruta mediana.",
        light
          ? "Jícama y pepino con limón y chile en polvo, más 1 huevo cocido."
          : "Licuado de leche con avena (2 cucharadas) y ½ plátano.",
      ];
    case "Comida":
      return [
        `${prot} g de pechuga de pollo a la plancha, 1 taza de arroz cocido, verduras cocidas o ensalada grande y ${tortillas} ${tortillas === 1 ? "tortilla" : "tortillas"} de maíz.`,
        `${prot} g de pescado a la plancha o al horno, 1 papa cocida mediana, ensalada de nopales y agua de jamaica sin azúcar.`,
        `${prot} g de carne molida magra guisada con verduras, ¾ taza de frijoles de la olla y ${tortillas} ${tortillas === 1 ? "tortilla" : "tortillas"} de maíz.`,
      ];
    case "Colación de la tarde":
      return [
        "Batido de proteína o 1 vaso grande de leche con 1 cucharada de cocoa sin azúcar.",
        "1 sándwich de pan integral con pechuga de pavo, queso panela, jitomate y aguacate.",
        light
          ? "Gelatina sin azúcar y ½ taza de queso cottage con piña."
          : "2 tostadas horneadas con frijoles refritos y queso rallado.",
      ];
    case "Cena":
      return [
        `Sopa de verduras con ${Math.max(60, prot - 30)} g de pollo deshebrado y 1 tortilla de maíz.`,
        `Tostadas horneadas (2) de atún con verduras picadas${light ? "" : " y 1 cucharada de mayonesa light"}.`,
        "Omelette de 2 huevos con espinacas y queso panela, acompañado de ensalada verde.",
      ];
    default:
      return [];
  }
}

const BMI_NOTES: Record<Metrics["bmiCategory"], string> = {
  bajo_peso:
    "Tu IMC está en bajo peso: el plan suma un superávit moderado sobre tu gasto diario y reparte la comida en 5 tiempos para que sea más fácil comer lo suficiente. Prioriza alimentos con energía y proteína en cada comida (huevo, leche, queso, aguacate, crema de cacahuate) y no te saltes las colaciones.",
  normal:
    "Tu IMC está en el rango normal: el plan mantiene tus calorías cerca de tu gasto diario y cuida la proteína para conservar o ganar músculo según tu objetivo, sin subir grasa de más.",
  sobrepeso:
    "Tu IMC está en sobrepeso: el plan usa un déficit moderado (unas 400 kcal menos que tu gasto) con proteína alta para cuidar el músculo mientras bajas grasa. Las verduras y la fibra de cada comida ayudan a sentirte satisfecho con menos calorías.",
  obesidad:
    "Tu IMC está en obesidad: el plan usa un déficit moderado con proteína alta y comidas con mucha verdura y fibra para saciar. Bajar de forma gradual y constante funciona mejor que las dietas extremas; si tienes presión alta, diabetes u otra condición, lleva este plan con un médico o nutriólogo.",
};

export function buildDiet(profile: LocalProfile, metrics: Metrics): DietPlan {
  const calories = metrics.targetCalories;
  const proteinG = metrics.proteinG;
  const fatPct = profile.goal === "bajar_grasa" ? 0.25 : 0.3;
  const fatG = Math.round((calories * fatPct) / 9);
  const carbsG = Math.max(
    0,
    Math.round((calories - proteinG * 4 - fatG * 9) / 4),
  );
  // Agua: ~35 ml por kilo de peso al día.
  const waterLiters = Math.round(profile.weightKg * 0.035 * 10) / 10;

  const meals: DietMeal[] = MEAL_SPLIT.map((m) => {
    const mealKcal = Math.round((calories * m.pct) / 100);
    const mealProtein = Math.round((proteinG * m.pct) / 100);
    return {
      name: m.name,
      pct: m.pct,
      calories: mealKcal,
      proteinG: mealProtein,
      options: mealOptions(m.name, mealKcal, mealProtein, profile),
    };
  });

  const tips: string[] = [
    "Reparte la proteína del día entre las 5 comidas: así se aprovecha mejor para mantener y crear músculo.",
    "En comida y cena, llena la mitad del plato con verduras, un cuarto con proteína y un cuarto con cereales o leguminosas (el método del plato).",
    profile.goal === "bajar_grasa"
      ? "Evita las calorías líquidas: refresco, jugos y aguas azucaradas suman sin saciar. Agua simple es la base."
      : "Si te cuesta llegar a tus calorías, agrega una colación más o suma aguacate, aceite de oliva o frutos secos a las comidas.",
    "Pésate una vez por semana, el mismo día y a la misma hora, y actualiza tu evaluación: la dieta se recalcula sola con tus datos nuevos.",
    "Cocina con poca grasa añadida (a la plancha, al horno, cocido) y mide el aceite: una cucharada tiene unas 120 kcal.",
  ];

  return {
    calories,
    proteinG,
    fatG,
    carbsG,
    waterLiters,
    bmiNote: BMI_NOTES[metrics.bmiCategory],
    meals,
    tips,
  };
}
