// Descarga de la dieta en PDF: se arma en el dispositivo (sin internet)
// con los datos de la evaluación de la persona y su dieta completa —
// resumen del día, la nota según su IMC, el menú comida por comida con
// sus opciones y los consejos — bien estructurada, lista para guardar
// o compartir. Sin el texto de descargo que Salvador pidió quitar de
// la dieta (2026-11-26): no va ni en pantalla ni en el PDF.

import { buildPdf, dataUrlToJpegBytes, jpegDimensions, wrapText, type PdfBlock } from "./pdf";
import { qrLoginUrl, qrModules } from "./qr";
import { buildDiet, conditionKeys, CONDITION_LABELS, type DietPlan } from "./diet";
import type { LocalProfile, Metrics } from "./offline";

const GOAL_LABELS: Record<LocalProfile["goal"], string> = {
  bajar_grasa: "Bajar de peso",
  subir_peso: "Subir de peso",
  ganar_musculo: "Ganar músculo",
  mantenerse: "Mantenerme en forma",
  diabetes: "Controlar mi diabetes",
  gastrointestinal: "Cuidar mi digestión",
};
const LEVEL_LABELS: Record<LocalProfile["level"], string> = {
  principiante: "Principiante",
  intermedio: "Intermedio",
  avanzado: "Avanzado",
};
const PLACE_LABELS: Record<LocalProfile["place"], string> = {
  gym: "En el gym",
  casa: "En casa",
  ambos: "Gym y casa",
};
const BMI_LABELS: Record<Metrics["bmiCategory"], string> = {
  bajo_peso: "Bajo peso",
  normal: "Peso normal",
  sobrepeso: "Sobrepeso",
  obesidad: "Obesidad",
};

const BODY = 10.5;
const BULLET_INDENT = 14;

function paragraph(
  blocks: PdfBlock[],
  text: string,
  opts: {
    size?: number;
    bold?: boolean;
    gapBefore?: number;
    indent?: number;
    color?: [number, number, number];
  } = {},
): void {
  const size = opts.size ?? BODY;
  const indent = opts.indent ?? 0;
  for (const line of wrapText(text, size, opts.bold ?? false, 504 - indent)) {
    blocks.push({
      text: line,
      size,
      bold: opts.bold ?? false,
      indent,
      gapBefore: opts.gapBefore,
      color: opts.color,
    });
  }
}

function bullet(blocks: PdfBlock[], text: string): void {
  const lines = wrapText(text, BODY, false, 504 - BULLET_INDENT - 10);
  lines.forEach((line, i) => {
    blocks.push({
      text: i === 0 ? `•  ${line}` : line,
      size: BODY,
      indent: BULLET_INDENT,
      gapBefore: i === 0 ? 2 : 0,
    });
  });
}

function section(blocks: PdfBlock[], title: string): void {
  blocks.push({ text: title, size: 14, bold: true, gapBefore: 16 });
}

export function downloadDietPdf(profile: LocalProfile, metrics: Metrics): void {
  const diet = buildDiet(profile, metrics);
  const today = new Date().toLocaleDateString("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const blocks: PdfBlock[] = [];

  blocks.push({ text: "Mi dieta personalizada", size: 21, bold: true });
  blocks.push({
    text: `Ejercicio y Nutrición · Generada el ${today}`,
    size: 10,
    color: [0.42, 0.45, 0.42],
    gapBefore: 4,
  });

  section(blocks, "Tus datos");
  paragraph(blocks, `Nombre: ${profile.name}`);
  paragraph(
    blocks,
    `Edad: ${profile.age} años · Sexo: ${profile.sex === "femenino" ? "Femenino" : "Masculino"}`,
  );
  paragraph(
    blocks,
    `Peso: ${profile.weightKg} kg · Estatura: ${profile.heightCm} cm`,
  );
  paragraph(
    blocks,
    `IMC: ${metrics.bmi} (${BMI_LABELS[metrics.bmiCategory]}) · Peso saludable para tu estatura: de ${metrics.healthyWeightMinKg} a ${metrics.healthyWeightMaxKg} kg`,
  );
  paragraph(
    blocks,
    `Meta: ${GOAL_LABELS[profile.goal]} · Nivel: ${LEVEL_LABELS[profile.level]} · Entrenas ${profile.daysPerWeek} días por semana, ${PLACE_LABELS[profile.place].toLowerCase()}`,
  );
  paragraph(
    blocks,
    `Tu cuerpo gasta unas ${metrics.tdee} kcal al día (tu metabolismo en reposo es de ${metrics.bmr} kcal).`,
  );

  // Datos nuevos de la dieta: solo se muestra la sección si el usuario
  // llenó algo de esto o cambió el presupuesto o las comidas al día.
  const conditionsText = conditionKeys(profile)
    .map((k) =>
      k.startsWith("otra:")
        ? k.slice(5).trim()
        : (CONDITION_LABELS[k] ?? k),
    )
    .filter(Boolean)
    .join(", ");
  const budgetLabel =
    profile.budget === "economico"
      ? "Económico"
      : profile.budget === "sin_limite"
        ? "Sin límite"
        : "Normal";
  const mealsPerDay = profile.mealsPerDay ?? 5;
  const hasDietData =
    !!profile.allergies ||
    !!profile.conditions ||
    !!profile.medications ||
    !!profile.dislikes ||
    profile.budget === "economico" ||
    profile.budget === "sin_limite" ||
    mealsPerDay !== 5;
  if (hasDietData) {
    section(blocks, "Tus datos para esta dieta");
    if (profile.allergies)
      paragraph(blocks, `Alergias o intolerancias: ${profile.allergies}`);
    if (conditionsText)
      paragraph(blocks, `Condiciones de salud: ${conditionsText}`);
    if (profile.medications)
      paragraph(blocks, `Medicamentos: ${profile.medications}`);
    if (profile.dislikes)
      paragraph(blocks, `Alimentos que no comes: ${profile.dislikes}`);
    if (profile.budget && profile.budget !== "normal")
      paragraph(blocks, `Presupuesto: ${budgetLabel}`);
    if (mealsPerDay !== 5)
      paragraph(blocks, `Comidas al día: ${mealsPerDay}`);
    for (const note of diet.conditionNotes) paragraph(blocks, note);
  }

  section(blocks, "Tu resumen de cada día");
  paragraph(blocks, `Calorías: ${diet.calories} kcal`, { bold: true });
  paragraph(
    blocks,
    `Proteína: ${diet.proteinG} g, repartida en las ${diet.meals.length} comidas`,
  );
  paragraph(blocks, `Carbohidratos: ${diet.carbsG} g`);
  paragraph(blocks, `Grasas: ${diet.fatG} g (prefiere aguacate, nueces y aceites vegetales)`);
  paragraph(blocks, `Agua simple: unos ${diet.waterLiters} litros al día`);

  section(blocks, "Según tu IMC");
  paragraph(blocks, diet.bmiNote);

  section(blocks, "Tu día, comida por comida");
  paragraph(
    blocks,
    "Cada comida trae opciones para variar; las porciones ya están ajustadas a tus calorías.",
    { color: [0.42, 0.45, 0.42] },
  );
  for (const meal of diet.meals) {
    blocks.push({
      text: `${meal.name} — aprox. ${meal.calories} kcal · ${meal.proteinG} g de proteína`,
      size: 12,
      bold: true,
      gapBefore: 12,
    });
    for (const option of meal.options) bullet(blocks, option);
  }

  section(blocks, "Arma tu plato");
  paragraph(
    blocks,
    "¿No te gusta el menú del día? Arma tu plato con lo que tengas: elige una opción de cada grupo. Todas las opciones de un grupo valen parecido, así que cualquier combinación te sirve.",
  );
  diet.plateRule.forEach((step, i) =>
    paragraph(blocks, `${i + 1}. ${step}`),
  );
  paragraph(blocks, diet.plateExtra);
  for (const group of diet.foodGroups) {
    blocks.push({
      text: group.name,
      size: 12,
      bold: true,
      gapBefore: 12,
    });
    paragraph(blocks, group.blurb, { color: [0.42, 0.45, 0.42] });
    for (const option of group.options) bullet(blocks, option);
  }

  section(blocks, "Para que funcione");
  // Las notas por condición ya van en "Tus datos para esta dieta": aquí
  // no se repiten.
  for (const tip of diet.tips.filter(
    (t) => !diet.conditionNotes.includes(t),
  ))
    bullet(blocks, tip);

  const bytes = buildPdf(blocks, "Ejercicio y Nutrición — Mi dieta");
  const blob = new Blob([bytes.buffer as ArrayBuffer], {
    type: "application/pdf",
  });
  const url = URL.createObjectURL(blob);
  const slug =
    profile.name
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "mi-dieta";
  const a = document.createElement("a");
  a.href = url;
  a.download = `dieta-${slug}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 5000);
}

// Descarga de la dieta hecha por el nutriólogo del paciente, en
// físico (PDF para imprimir o guardar): la misma dieta que ve en
// digital en la app, con el nombre de quien la hizo. La dieta
// automática sigue en downloadDietPdf; esta es solo la del doctor.
// Arriba va el membrete del consultorio (si el nutriólogo subió su
// imagen) y al final el QR de entrada ("Escanea para entrar") con el
// usuario y el código del paciente para entrar directo a la app.
export function downloadDoctorDietPdf(
  profile: LocalProfile,
  doctorDiet: DietPlan,
  nutritionistName: string,
  opts: {
    letterhead?: string | null;
    qr?: { username: string; code: string } | null;
  } = {},
): void {
  const today = new Date().toLocaleDateString("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const blocks: PdfBlock[] = [];

  // Membrete del consultorio arriba, como membrete: la imagen del
  // nutriólogo (siempre JPEG). Alto máximo 110 pt, con su proporción.
  if (opts.letterhead) {
    const bytes = dataUrlToJpegBytes(opts.letterhead);
    const dims = bytes ? jpegDimensions(bytes) : null;
    if (bytes && dims) {
      const height = Math.min(110, (504 * dims.height) / dims.width);
      blocks.push({
        image: { jpeg: bytes, width: dims.width, height: dims.height },
        height,
        gapBefore: 0,
      });
    }
  }

  blocks.push({ text: "Mi dieta hecha por mi nutriólogo", size: 21, bold: true });
  blocks.push({
    text: `Ejercicio y Nutrición · Hecha por ${nutritionistName} · ${today}`,
    size: 10,
    color: [0.42, 0.45, 0.42],
    gapBefore: 4,
  });

  section(blocks, "Tus datos");
  paragraph(blocks, `Nombre: ${profile.name}`);
  paragraph(
    blocks,
    `Edad: ${profile.age} años · Sexo: ${profile.sex === "femenino" ? "Femenino" : "Masculino"}`,
  );
  paragraph(
    blocks,
    `Peso: ${profile.weightKg} kg · Estatura: ${profile.heightCm} cm`,
  );
  paragraph(
    blocks,
    `Meta: ${GOAL_LABELS[profile.goal]} · Nivel: ${LEVEL_LABELS[profile.level]} · Entrenas ${profile.daysPerWeek} días por semana, ${PLACE_LABELS[profile.place].toLowerCase()}`,
  );

  section(blocks, "Tu resumen de cada día");
  paragraph(blocks, `Calorías: ${doctorDiet.calories} kcal`, { bold: true });
  paragraph(
    blocks,
    `Proteína: ${doctorDiet.proteinG} g, repartida en las ${doctorDiet.meals.length} comidas`,
  );
  paragraph(blocks, `Carbohidratos: ${doctorDiet.carbsG} g`);
  paragraph(blocks, `Grasas: ${doctorDiet.fatG} g`);
  paragraph(blocks, `Agua simple: unos ${doctorDiet.waterLiters} litros al día`);

  section(blocks, "Tu día, comida por comida");
  paragraph(
    blocks,
    "Cada comida trae las opciones que te dejó tu nutriólogo; las porciones ya están ajustadas a ti.",
    { color: [0.42, 0.45, 0.42] },
  );
  for (const meal of doctorDiet.meals) {
    blocks.push({
      text: `${meal.name} — aprox. ${meal.calories} kcal · ${meal.proteinG} g de proteína`,
      size: 12,
      bold: true,
      gapBefore: 12,
    });
    for (const option of meal.options) bullet(blocks, option);
  }

  section(blocks, "Recomendación de tu nutriólogo");
  for (const tip of doctorDiet.tips) paragraph(blocks, tip);

  // QR de entrada al final de la dieta: se emite siempre, en cada
  // dieta nueva. Codifica el usuario y el código del paciente para
  // entrar directo a la app al escanearlo. Solo entra si el paciente
  // está activo (el QR no abre la puerta si el pago está vencido).
  if (opts.qr) {
    section(blocks, "Escanea para entrar");
    paragraph(
      blocks,
      "Escanea este código con tu teléfono y entras directo a la app.",
    );
    blocks.push({
      qr: { modules: qrModules(qrLoginUrl(opts.qr.username, opts.qr.code)) },
      size: 150,
      gapBefore: 8,
    });
    paragraph(blocks, `Usuario: ${opts.qr.username}`, { gapBefore: 8 });
  }

  const bytes = buildPdf(blocks, "Ejercicio y Nutrición — Mi dieta del doctor");
  const blob = new Blob([bytes.buffer as ArrayBuffer], {
    type: "application/pdf",
  });
  const url = URL.createObjectURL(blob);
  const slug =
    profile.name
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "mi-dieta";
  const a = document.createElement("a");
  a.href = url;
  a.download = `dieta-doctor-${slug}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 5000);
}
