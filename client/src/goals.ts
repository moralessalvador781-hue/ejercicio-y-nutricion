// Guía de cada meta: qué busca, cómo se entrena, cómo se come y cómo se
// organiza la semana. Los números de calorías y proteína son los mismos
// que calcula la evaluación de la app (déficit de ~400 kcal y 2.0 g/kg
// para bajar grasa; superávit de ~300 kcal y 2.2 g/kg para ganar
// músculo; mantenimiento y 1.8 g/kg para mantenerse), para que la guía y
// el plan personal de cada quien digan lo mismo.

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
    title: "Bajar grasa",
    short: "Perder grasa cuidando el músculo",
    intro:
      "La meta es bajar la grasa corporal sin perder el músculo que ya tienes. Eso se logra con un déficit moderado de calorías, proteína suficiente y entrenamiento de fuerza: el músculo es lo que mantiene tu gasto diario alto y lo que hace que el cambio se note.",
    entrenamiento: [
      "Fuerza primero: los ejercicios grandes (sentadilla, remo, flexiones, peso muerto rumano) gastan más y protegen el músculo.",
      "Series de 12 a 15 repeticiones con descansos cortos de 45 segundos: el ritmo alto suma gasto sin dejar de trabajar fuerza.",
      "Cierra cada sesión con abdomen (plancha) y muévete durante el día: caminar más es el gasto que no se nota y más suma en la semana.",
    ],
    alimentacion: [
      "Tu dieta se genera con unas 400 kcal menos que tu gasto diario (TDEE): un déficit moderado que se puede sostener.",
      "Proteína alta: 2.0 g por kilo de tu peso al día, repartida en las comidas, para no perder músculo mientras bajas.",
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
};

export const GOAL_ORDER: Goal[] = ["bajar_grasa", "ganar_musculo", "mantenerse"];
