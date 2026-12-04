// Guía de cada meta: qué busca, cómo se entrena, cómo se come y cómo se
// organiza la semana. Los números de calorías y proteína son los mismos
// que calcula la evaluación de la app, para que la guía y el plan
// personal de cada quien digan lo mismo:
// - bajar de peso: referencia de 1600 kcal en mujeres y 1900 kcal en
//   hombres, ajustada a cada paciente (lo menor entre la referencia y
//   TDEE − 400, con piso de 1200 kcal); proteína 2.0 g/kg en ambos y
//   el menú ajusta la proteína a la meta diaria de cada quien;
// - subir de peso: superávit de ~300 kcal y 2.0 g/kg;
// - ganar músculo: superávit de ~300 kcal y 2.2 g/kg;
// - mantenerse, diabetes y digestión: mantenimiento (TDEE) y 1.8 g/kg.
// Las guías de diabetes y digestión son orientación general y segura:
// la dieta aconseja, no receta, y siempre remiten al médico o
// nutriólogo de la persona.

import type { Goal } from "./catalog";

export interface GoalGuide {
  id: Goal;
  title: string;
  short: string;
  intro: string;
  entrenamiento: string[];
  alimentacion: string[];
  semana: string;
  consejos: string[];
}

export const GOAL_GUIDES: Record<Goal, GoalGuide> = {
  bajar_grasa: {
    id: "bajar_grasa",
    title: "Bajar de peso",
    short: "Perder grasa cuidando el músculo",
    intro:
      "La meta es bajar la grasa corporal sin perder el músculo que ya tienes. Eso se logra con un déficit moderado de calorías, proteína suficiente y entrenamiento de fuerza: el músculo es lo que mantiene tu gasto diario alto y lo que hace que el cambio se note.",
    entrenamiento: [
      "Fuerza primero: los ejercicios grandes (sentadilla, remo, flexiones, peso muerto rumano) gastan más y protegen el músculo.",
      "Series de 12 a 15 repeticiones con descansos cortos de 45 segundos: el ritmo alto suma gasto sin dejar de trabajar fuerza.",
      "Cierra cada sesión con abdomen (plancha) y muévete durante el día: caminar más es el gasto que no se nota y más suma en la semana.",
    ],
    alimentacion: [
      "Tu dieta se genera con un déficit moderado: la referencia es de unas 1600 kcal al día en mujeres y unas 1900 kcal en hombres, ajustada a tu gasto (nunca por arriba de tu gasto menos el déficit, con piso de 1200 kcal); la proteína va primero y se ajusta a tu meta diaria.",
      "Proteína alta: 2.0 g por kilo de tu peso al día, repartida en las comidas, para no perder músculo mientras bajas.",
      "Los alimentos sugeridos son tilapia, atún en agua, pollo sin piel, claras, jamón de pavo y res, con tortilla, arroz, tostadas y elote, verduras, fruta y grasas buenas en las porciones de tu dieta, ajustadas a tu meta de proteína.",
      "Llena la mitad del plato con verduras y proteína; los carbohidratos se ajustan a tus calorías, no se eliminan.",
      "Agua: cerca de 35 ml por kilo de tu peso al día; muchas veces la 'hambre' entre comidas es sed.",
    ],
    semana:
      "Entrena fuerza los días de tu rutina y descansa los demás: en déficit, el descanso también es parte del plan porque el cuerpo se recupera con menos energía. Pésate 2 o 3 veces por semana, en ayunas, y fíjate en el promedio, no en un solo día.",
    consejos: [
      "Un ritmo sano es bajar de forma constante, sin prisa: lo que se baja sosteniendo el plan no rebota.",
      "Si una semana no baja la báscula pero la ropa queda mejor, vas bien: la cintura manda más que un solo pesaje.",
      "Duerme 7 a 9 horas: con mal sueño da más hambre y se antoja lo dulce.",
    ],
  },
  ganar_musculo: {
    id: "ganar_musculo",
    title: "Ganar músculo",
    short: "Subir masa muscular con fuerza y comida suficiente",
    intro:
      "El músculo se construye con tres piezas: entrenamiento de fuerza progresivo, comer un poco más de lo que gastas y proteína suficiente todos los días. Sin comida suficiente, el entrenamiento no tiene con qué construir.",
    entrenamiento: [
      "Los ejercicios básicos mandan: sentadilla, peso muerto, press de banca, remo y dominadas son la base de tu rutina.",
      "El primer ejercicio del día va pesado: 4 series de 6 a 8 repeticiones; el resto, de 8 a 12 para acumular trabajo.",
      "Progresión: cuando completes todas las series con buena técnica, sube un poco el peso la siguiente semana. Anota tus marcas en tu progreso.",
      "Descansos de 60 a 90 segundos entre series: el músculo crece entrenando fuerte y recuperándote entre series.",
    ],
    alimentacion: [
      "Tu dieta se genera con unas 300 kcal más que tu gasto diario (TDEE): un superávit pequeño, para subir músculo sin acumular grasa de más.",
      "Proteína: 2.2 g por kilo de tu peso al día, repartida en 4 o 5 comidas.",
      "No te saltes comidas: si te cuesta comer más, agrega una colación con proteína (yogur, huevos, licuado de leche con avena y plátano).",
      "Agua: cerca de 35 ml por kilo de tu peso al día, y un poco más los días de entrenamiento.",
    ],
    semana:
      "Entrena cada grupo muscular con intensidad los días de tu rutina y deja al menos un día de descanso entre sesiones del mismo grupo. El crecimiento pasa fuera del gym: durmiendo y comiendo.",
    consejos: [
      "Sube de peso poco a poco: si la báscula sube muy rápido, casi todo es grasa; si no sube en 2 o 3 semanas, agrega una colación.",
      "La constancia gana: 4 semanas seguidas del plan valen más que una semana perfecta y dos de abandono.",
      "Duerme 7 a 9 horas: la mayor parte de la recuperación muscular pasa de noche.",
    ],
  },
  mantenerse: {
    id: "mantenerse",
    title: "Mantenerme en forma",
    short: "Conservar peso, fuerza y condición",
    intro:
      "Mantenerse no es quedarse quieto: es conservar el peso, la fuerza y la condición con un plan que puedas sostener todo el año. Comes lo que gastas, entrenas con regularidad y el cuerpo se mantiene trabajando bien.",
    entrenamiento: [
      "Mezcla equilibrada: fuerza de todo el cuerpo con series de 10 a 12 repeticiones y descansos de 60 a 90 segundos.",
      "Varía los ejercicios entre sesiones para trabajar todos los grupos: pierna, empuje, tirón, glúteo y abdomen.",
      "Suma movimiento diario fuera de la rutina: caminar, escaleras, jugar con tus hijos; la condición se mantiene usándola.",
    ],
    alimentacion: [
      "Tu dieta se genera con las calorías de tu gasto diario (TDEE): ni déficit ni superávit, comes lo que gastas.",
      "Proteína: 1.8 g por kilo de tu peso al día, para cuidar el músculo que ya tienes.",
      "La regla del plato: mitad verduras, un cuarto de proteína y un cuarto de carbohidratos; funciona sin contar cada bocado.",
      "Agua: cerca de 35 ml por kilo de tu peso al día.",
    ],
    semana:
      "Cumple los días de tu rutina cada semana y descansa los demás. Revisa tu evaluación una vez al mes: si el peso se mueve más de 2 kg para algún lado, ajusta tu meta y tu dieta se regenera sola.",
    consejos: [
      "La clave es la regularidad: mejor 3 días por semana todo el año que 6 días por un mes.",
      "Si una semana fallas, retoma en la siguiente sesión: no se pierde lo ganado por unos días de pausa.",
      "Varía el lugar si te aburres: tu rutina puede ser en el gym, en casa o en ambos, con el equipo que tengas.",
    ],
  },
  subir_peso: {
    id: "subir_peso",
    title: "Subir de peso",
    short: "Subir de peso sano, con músculo y comida suficiente",
    intro:
      "Subir de peso de forma sana es subir músculo, no solo kilos: comer un poco más de lo que gastas, proteína suficiente todos los días y entrenamiento de fuerza progresivo. Si comes poco, el cuerpo no tiene con qué construir.",
    entrenamiento: [
      "Los ejercicios básicos mandan: sentadilla, peso muerto, press de banca, remo y dominadas son la base de tu rutina.",
      "El primer ejercicio del día va pesado: 4 series de 6 a 8 repeticiones; el resto, de 8 a 12 para acumular trabajo.",
      "Progresión: cuando completes todas las series con buena técnica, sube un poco el peso la siguiente semana. Anota tus marcas en tu progreso.",
      "Descansos de 60 a 90 segundos entre series: el músculo crece entrenando fuerte y recuperándote entre series.",
    ],
    alimentacion: [
      "Tu dieta se genera con unas 300 kcal más que tu gasto diario (TDEE): un superávit pequeño, para subir sin acumular grasa de más.",
      "Proteína: 2.0 g por kilo de tu peso al día, repartida en 4 o 5 comidas.",
      "No te saltes comidas: si te cuesta comer más, agrega una colación con proteína (yogur, huevos, licuado de leche con avena y plátano).",
      "Agua: cerca de 35 ml por kilo de tu peso al día, y un poco más los días de entrenamiento.",
    ],
    semana:
      "Entrena cada grupo muscular con intensidad los días de tu rutina y deja al menos un día de descanso entre sesiones del mismo grupo. El aumento pasa fuera del gym: durmiendo y comiendo.",
    consejos: [
      "Sube de peso poco a poco: si la báscula sube muy rápido, casi todo es grasa; si no sube en 2 o 3 semanas, agrega una colación.",
      "La constancia gana: 4 semanas seguidas del plan valen más que una semana perfecta y dos de abandono.",
      "Duerme 7 a 9 horas: la mayor parte de la recuperación muscular pasa de noche.",
    ],
  },
  diabetes: {
    id: "diabetes",
    title: "Controlar mi diabetes",
    short: "Comer y moverse para cuidar el azúcar",
    intro:
      "Con diabetes, el objetivo es que el azúcar en sangre se mantenga lo más estable posible: comer en horarios parecidos, repartir los carbohidratos en las comidas, moverse todos los días y cuidar las porciones. Este plan es educativo: llévalo con tu médico o nutriólogo.",
    entrenamiento: [
      "Actividad regular y moderada todos los días: fuerza de todo el cuerpo con series de 10 a 12 repeticiones y descansos de 60 a 90 segundos.",
      "Camina después de comer: es el movimiento más sencillo y ayuda a que el azúcar no suba tanto después de la comida.",
      "Si tomas medicamento para el azúcar, pregúntale a tu médico a qué hora te conviene entrenar y qué hacer si te sientes mareado.",
    ],
    alimentacion: [
      "Tu dieta se genera con las calorías de tu gasto diario (TDEE): comes lo que gastas, sin déficit ni superávit.",
      "Proteína: 1.8 g por kilo de tu peso al día, repartida en tus comidas.",
      "Reparte los carbohidratos en tus comidas en porciones parecidas, sin concentrarlos en una sola comida: así el azúcar sube menos de golpe.",
      "Sin azúcar, miel ni refrescos; prefiere la fruta entera y no en jugos, y cuida las porciones de arroz, tortilla y pan.",
      "Agua: cerca de 35 ml por kilo de tu peso al día; el agua simple es la base, no las bebidas azucaradas.",
    ],
    semana:
      "Entrena los días de tu rutina y camina los demás días: la regularidad vale más que un solo día intenso. Revisa tu evaluación una vez al mes y lleva tus números a tu médico o nutriólogo.",
    consejos: [
      "No te saltes comidas: comer a tus horas ayuda a que el azúcar no suba ni baje de más.",
      "Si al entrenar te sientes mareado o con sudor frío, para y descansa, y coméntalo con tu médico.",
      "Lleva este plan con tu médico o nutriólogo: ellos conocen tus medicamentos y tus estudios.",
    ],
  },
  gastrointestinal: {
    id: "gastrointestinal",
    title: "Cuidar mi digestión",
    short: "Comer suave y en porciones pequeñas",
    intro:
      "Con el estómago o el intestino sensible, la meta es comer sin que la comida te caiga pesada: porciones pequeñas y frecuentes, comida suave, masticar despacio y evitar lo que irrita. Este plan es educativo: llévalo con tu médico o nutriólogo.",
    entrenamiento: [
      "Actividad suave y de bajo impacto: fuerza de todo el cuerpo con series de 10 a 12 repeticiones y descansos de 60 a 90 segundos, sin cargar muy pesado.",
      "Evita los esfuerzos que aprietan mucho el abdomen: si un ejercicio te cae mal, cámbialo por otro suave.",
      "Camina después de comer: ayuda a la digestión y es el movimiento más sencillo.",
    ],
    alimentacion: [
      "Tu dieta se genera con las calorías de tu gasto diario (TDEE): comes lo que gastas, sin déficit ni superávit.",
      "Proteína: 1.8 g por kilo de tu peso al día, repartida en tus comidas.",
      "Comidas pequeñas y frecuentes: las comidas del día en porciones chicas, sin dejar pasar muchas horas entre una y otra.",
      "Evita el picante, el café y los cítricos en ayunas, y las frituras y las grasas; prefiere la comida cocida, a la plancha o al horno.",
      "Agua en sorbos durante el día, cerca de 35 ml por kilo de tu peso, sin tomar grandes cantidades de golpe con la comida.",
    ],
    semana:
      "Entrena suave los días de tu rutina y descansa los demás. Anota qué comidas te caen bien y cuáles no, para ajustar tu menú con lo que tu cuerpo te dice.",
    consejos: [
      "Come despacio y mastica bien: la digestión empieza en la boca.",
      "No te acuestes recién comido: deja pasar un rato después de cenar.",
      "Lleva este plan con tu médico o nutriólogo: ellos conocen tu caso y lo que te cae mal.",
    ],
  },
};

export const GOAL_ORDER: Goal[] = [
  "bajar_grasa",
  "subir_peso",
  "ganar_musculo",
  "mantenerse",
  "diabetes",
  "gastrointestinal",
];
