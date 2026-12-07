// Calentamiento de 5 minutos antes de la rutina.
//
// Catálogo de estiramientos suaves por grupo muscular, en lenguaje
// sencillo (como para un niño de 12 años): cada uno con su nombre, la
// técnica escrita paso a paso, su duración y a qué grupo sirve.
//
// Información real y sencilla, sin promesas médicas: el calentamiento
// prepara los músculos para la rutina, no promete evitar lesiones ni
// curar nada. Si algo duele, se para y se sigue con el siguiente.
//
// Este archivo NO importa catalog.ts a propósito: catalog.ts importa
// videos y GIFs que solo resuelve el plugin de medios de vite, y este
// catálogo se prueba con tsx (scripts/test-warmup.ts). El tipo
// MuscleGroup se repite aquí con los mismos 7 valores que en
// catalog.ts; como son los mismos literales, los valores de catalog.ts
// se pueden pasar tal cual a buildWarmup().
export type MuscleGroup =
  | "Piernas"
  | "Glúteos"
  | "Pecho"
  | "Espalda"
  | "Hombros"
  | "Brazos"
  | "Abdomen";

export interface WarmupStretch {
  id: string;
  name: string;
  // "General" es el estiramiento de inicio y los de relleno, que sirven
  // para todo el cuerpo y no pertenecen a un solo grupo.
  group: MuscleGroup | "General";
  // A qué músculos sirve, en palabras sencillas.
  serves: string;
  // 2 = se hace un lado y luego el otro (la duración se reparte a la
  // mitad por lado); 1 = se hace con los dos lados a la vez.
  sides: 1 | 2;
  steps: string[];
}

export interface WarmupItem {
  stretch: WarmupStretch;
  // Duración total de este estiramiento dentro del plan, en segundos.
  seconds: number;
}

export interface WarmupPlan {
  items: WarmupItem[];
  totalSeconds: number; // siempre WARMUP_TOTAL_SECONDS (300)
}

// El calentamiento dura 5 minutos exactos: 300 segundos.
export const WARMUP_TOTAL_SECONDS = 300;
// El estiramiento general de inicio dura 1 minuto.
export const WARMUP_GENERAL_SECONDS = 60;

// Estiramiento general suave de inicio: abre siempre el calentamiento.
export const GENERAL_OPENER: WarmupStretch = {
  id: "marcha-sitio",
  name: "Marcha en el sitio",
  group: "General",
  serves: "Todo el cuerpo: piernas, brazos y cadera",
  sides: 1,
  steps: [
    "Párate derecho, con los pies al ancho de los hombros y los brazos sueltos a los lados.",
    "Levanta una rodilla y luego la otra, como si caminaras sin avanzar, a un ritmo tranquilo.",
    "Mueve los brazos al mismo tiempo, adelante y atrás, sin forzar.",
    "Respira normal, sin aguantar el aire, hasta que termine el minuto.",
  ],
};

// Estiramientos generales suaves de relleno: se usan cuando la rutina
// del día tiene pocos grupos y hacen falta piezas para completar los
// 5 minutos.
const GENERAL_FILLERS: WarmupStretch[] = [
  {
    id: "circulos-brazos",
    name: "Círculos de brazos suaves",
    group: "General",
    serves: "Hombros y brazos",
    sides: 1,
    steps: [
      "Párate derecho y abre los brazos a los lados, como una T.",
      "Haz círculos pequeños hacia adelante, despacio, 10 veces.",
      "Luego haz 10 círculos hacia atrás, igual de despacio.",
      "Si te cansas, baja los brazos un momento y sigue.",
    ],
  },
  {
    id: "circulos-cadera",
    name: "Círculos de cadera",
    group: "General",
    serves: "Cadera y espalda baja",
    sides: 1,
    steps: [
      "Párate con las manos en la cintura y los pies al ancho de los hombros.",
      "Mueve la cadera en círculos despacio, 10 veces hacia un lado.",
      "Cambia de sentido y haz 10 círculos hacia el otro lado.",
      "No muevas los pies: solo gira la cadera, suave.",
    ],
  },
  {
    id: "respiracion-brazos-arriba",
    name: "Respiración con brazos arriba",
    group: "General",
    serves: "Pecho, hombros y espalda",
    sides: 1,
    steps: [
      "Párate derecho y deja los brazos sueltos a los lados.",
      "Al tomar aire, sube los brazos por los lados hasta arriba de la cabeza.",
      "Al soltar el aire, baja los brazos despacio hasta los lados.",
      "Repite despacio, sin prisa, hasta que termine el tiempo.",
    ],
  },
  {
    id: "circulos-tobillos",
    name: "Círculos de tobillos",
    group: "General",
    serves: "Tobillos y pantorrillas",
    sides: 1,
    steps: [
      "Siéntate en una silla con un pie levantado del suelo.",
      "Haz círculos despacio con el tobillo, 10 veces hacia un lado.",
      "Cambia de sentido y haz 10 círculos hacia el otro lado.",
      "Luego cambia de pie y repite lo mismo.",
    ],
  },
];

// Dos estiramientos por grupo muscular. Entre los dos cubren los
// músculos que la tarea pide para cada grupo.
export const WARMUP_STRETCHES: WarmupStretch[] = [
  {
    id: "cuadriceps-pie",
    name: "Cuádriceps de pie",
    group: "Piernas",
    serves: "Cuádriceps (parte de adelante del muslo) y cadera",
    sides: 2,
    steps: [
      "Párate junto a una pared o una silla y apóyate con una mano para no perder el equilibrio.",
      "Dobla una rodilla y agárrate ese pie por detrás con la mano del mismo lado.",
      "Acerca el talón al glúteo con las rodillas juntas, sin doblar la espalda hacia atrás.",
      "Quédate ahí respirando tranquilo y luego cambia de pierna.",
    ],
  },
  {
    id: "isquiotibiales-gemelos-pared",
    name: "Isquiotibiales y gemelos en la pared",
    group: "Piernas",
    serves: "Isquiotibiales (parte de atrás del muslo), gemelos (pantorrilla) y cadera",
    sides: 2,
    steps: [
      "Párate frente a una pared, con las manos apoyadas en ella y un pie adelante doblado.",
      "El pie de atrás queda estirado, con el talón pegado al suelo.",
      "Empuja la cadera despacio hacia la pared hasta sentir el estirón detrás del muslo y en la pantorrilla.",
      "Quédate ahí respirando tranquilo y luego cambia de pierna.",
    ],
  },
  {
    id: "figura-4-acostado",
    name: "Figura 4 acostado",
    group: "Glúteos",
    serves: "Glúteos y cadera",
    sides: 2,
    steps: [
      "Acuéstate boca arriba con las rodillas dobladas y los pies en el suelo.",
      "Cruza un tobillo sobre la rodilla contraria, como un número 4.",
      "Pasa las manos por detrás del muslo de la pierna de abajo y jálala despacio hacia tu pecho.",
      "Quédate ahí respirando tranquilo y luego cambia de pierna.",
    ],
  },
  {
    id: "mariposa-sentado",
    name: "Mariposa sentado",
    group: "Glúteos",
    serves: "Glúteos y cadera",
    sides: 1,
    steps: [
      "Siéntate en el suelo con la espalda derecha.",
      "Junta las plantas de los pies y deja caer las rodillas hacia los lados, como las alas de una mariposa.",
      "Agárrate los pies con las manos y empuja las rodillas despacio hacia el suelo, sin rebotar.",
      "Quédate ahí respirando tranquilo.",
    ],
  },
  {
    id: "pecho-pared",
    name: "Apertura de pecho en la pared",
    group: "Pecho",
    serves: "Pecho y hombros",
    sides: 2,
    steps: [
      "Párate junto a una pared, de lado, y apoya la mano en la pared con el codo a la altura del hombro.",
      "Gira el cuerpo despacio hacia el lado contrario hasta sentir el estirón en el pecho.",
      "No muevas el brazo de la pared: solo gira el cuerpo.",
      "Quédate ahí respirando tranquilo y luego cambia de lado.",
    ],
  },
  {
    id: "pecho-manos-atras",
    name: "Pecho con manos entrelazadas atrás",
    group: "Pecho",
    serves: "Pecho y hombros",
    sides: 1,
    steps: [
      "Párate derecho con los pies al ancho de los hombros.",
      "Entrelaza las manos detrás de la espalda, con las palmas juntas.",
      "Levanta las manos despacio hacia arriba, sin doblar la espalda, y abre el pecho.",
      "Quédate ahí respirando tranquilo.",
    ],
  },
  {
    id: "gato-vaca",
    name: "Gato-vaca a cuatro patas",
    group: "Espalda",
    serves: "Espalda alta, espalda baja y abdomen",
    sides: 1,
    steps: [
      "Ponte a cuatro patas, con las manos debajo de los hombros y las rodillas debajo de la cadera.",
      "Al soltar el aire, redondea la espalda hacia arriba como un gato asustado y mete la cabeza.",
      "Al tomar aire, baja la panza despacio y levanta la cabeza, sin forzar.",
      "Repite despacio, siguiendo tu respiración.",
    ],
  },
  {
    id: "dorsales-lateral-pie",
    name: "Dorsales de pie, de lado a lado",
    group: "Espalda",
    serves: "Espalda alta y espalda baja",
    sides: 2,
    steps: [
      "Párate derecho y entrelaza las manos arriba de la cabeza, con las palmas hacia arriba.",
      "Inclínate despacio hacia un lado hasta sentir el estirón en el costado de la espalda.",
      "Vuelve al centro y luego inclínate hacia el otro lado.",
      "Cambia de lado despacio, sin rebotar.",
    ],
  },
  {
    id: "hombro-cruzado",
    name: "Brazo cruzado al frente",
    group: "Hombros",
    serves: "Hombros",
    sides: 2,
    steps: [
      "Párate derecho y estira un brazo frente a ti, cruzándolo sobre el pecho.",
      "Con la otra mano, jala el brazo despacio hacia tu cuerpo, agarrándolo por el codo o el antebrazo.",
      "Mantén el hombro del brazo estirado abajo, lejos de la oreja.",
      "Quédate ahí respirando tranquilo y luego cambia de brazo.",
    ],
  },
  {
    id: "oreja-hombro",
    name: "Oreja al hombro",
    group: "Hombros",
    serves: "Hombros y trapecio (cuello)",
    sides: 2,
    steps: [
      "Siéntate o párate derecho, con los brazos sueltos a los lados.",
      "Baja una oreja despacio hacia el hombro de ese lado, sin levantar el hombro.",
      "Deja caer el brazo de ese lado, como si pesara, para sentir el estirón en el cuello.",
      "Quédate ahí respirando tranquilo y luego cambia de lado.",
    ],
  },
  {
    id: "triceps-cabeza",
    name: "Tríceps detrás de la cabeza",
    group: "Brazos",
    serves: "Tríceps (parte de atrás del brazo)",
    sides: 2,
    steps: [
      "Párate derecho y sube un brazo, doblándolo por detrás de la cabeza.",
      "Con la otra mano, empuja el codo despacio hacia abajo y hacia atrás.",
      "Mantén la cabeza derecha y no dobles la espalda hacia atrás.",
      "Quédate ahí respirando tranquilo y luego cambia de brazo.",
    ],
  },
  {
    id: "biceps-antebrazo-pared",
    name: "Bíceps y antebrazo en la pared",
    group: "Brazos",
    serves: "Bíceps y antebrazos",
    sides: 2,
    steps: [
      "Párate junto a una pared, de lado, y apoya la palma en la pared con los dedos hacia atrás.",
      "Con el brazo estirado, gira el cuerpo despacio hacia el lado contrario.",
      "Para cuando sientas el estirón en la parte de adelante del brazo y en el antebrazo.",
      "Quédate ahí respirando tranquilo y luego cambia de brazo.",
    ],
  },
  {
    id: "cobra-suave",
    name: "Cobra suave",
    group: "Abdomen",
    serves: "Abdomen y lumbares",
    sides: 1,
    steps: [
      "Acuéstate boca abajo con las manos a los lados del pecho y los codos pegados al cuerpo.",
      "Levanta el pecho despacio empujando el suelo con las manos, sin estirar los brazos del todo.",
      "Mantén la cadera pegada al suelo y no fuerces el cuello hacia atrás.",
      "Quédate ahí respirando tranquilo.",
    ],
  },
  {
    id: "oblicuos-pie",
    name: "Oblicuos de pie",
    group: "Abdomen",
    serves: "Abdomen (los costados) y espalda baja",
    sides: 2,
    steps: [
      "Párate derecho con los pies al ancho de los hombros y los brazos arriba de la cabeza.",
      "Inclínate despacio hacia un lado hasta sentir el estirón en el costado.",
      "No te dobles hacia adelante: el movimiento es solo hacia el lado.",
      "Vuelve al centro y cambia de lado.",
    ],
  },
];

export const ALL_WARMUP_STRETCHES: WarmupStretch[] = [
  GENERAL_OPENER,
  ...WARMUP_STRETCHES,
  ...GENERAL_FILLERS,
];

export function stretchesOfGroup(group: MuscleGroup): WarmupStretch[] {
  return WARMUP_STRETCHES.filter((s) => s.group === group);
}

// Grupos distintos de la rutina del día, en el orden en que aparecen.
export function uniqueGroups(groups: MuscleGroup[]): MuscleGroup[] {
  return [...new Set(groups)];
}

// Texto de la duración que se ve en pantalla: "30 s por lado" cuando
// el estiramiento se hace un lado y luego el otro, o "60 s" cuando se
// hace con los dos lados a la vez.
export function warmupItemLabel(item: WarmupItem): string {
  if (item.stretch.sides === 2) return `${item.seconds / 2} s por lado`;
  return `${item.seconds} s`;
}

// Arma el calentamiento de la rutina del día: 1 minuto general + los
// estiramientos de ESOS grupos, sumando 5 minutos exactos (300 s).
// - 4 grupos o menos: 4 estiramientos de 60 s (uno por grupo y, si
//   hacen falta piezas, el segundo estiramiento de esos grupos o un
//   estiramiento general suave de relleno).
// - Más de 4 grupos: un estiramiento por grupo y los 240 s se reparten
//   en partes de 10 s, para que cada grupo quede cubierto y la suma
//   siga dando 300 s exactos.
export function buildWarmup(groups: MuscleGroup[]): WarmupPlan {
  const unique = uniqueGroups(groups);
  const items: WarmupItem[] = [
    { stretch: GENERAL_OPENER, seconds: WARMUP_GENERAL_SECONDS },
  ];
  const budget = WARMUP_TOTAL_SECONDS - WARMUP_GENERAL_SECONDS; // 240 s
  const firsts = unique.map((g) => stretchesOfGroup(g)[0]!);
  if (firsts.length === 0) {
    // Sin grupos (rutina vacía): solo estiramientos generales suaves.
    const fillers = GENERAL_FILLERS.slice(0, 4);
    for (const f of fillers) items.push({ stretch: f, seconds: 60 });
    return { items, totalSeconds: WARMUP_TOTAL_SECONDS };
  }
  if (firsts.length <= 4) {
    const picks: WarmupStretch[] = [...firsts];
    // Completar hasta 4 piezas: segundos estiramientos de los grupos
    // del día, en orden, y luego rellenos generales.
    let round = 1;
    while (picks.length < 4) {
      let added = false;
      for (const g of unique) {
        if (picks.length >= 4) break;
        const next = stretchesOfGroup(g)[round];
        if (next && !picks.includes(next)) {
          picks.push(next);
          added = true;
        }
      }
      if (!added) break;
      round++;
    }
    for (const f of GENERAL_FILLERS) {
      if (picks.length >= 4) break;
      picks.push(f);
    }
    for (const s of picks) items.push({ stretch: s, seconds: 60 });
    return { items, totalSeconds: WARMUP_TOTAL_SECONDS };
  }
  // Más de 4 grupos: repartir los 240 s en partes de 10 s (todas
  // pares, para que "por lado" siga siendo un número entero).
  const n = firsts.length;
  const base = Math.floor(budget / n / 10) * 10;
  let remainder = budget - base * n;
  for (let i = 0; i < n; i++) {
    let seconds = base;
    if (remainder >= 10) {
      seconds += 10;
      remainder -= 10;
    }
    items.push({ stretch: firsts[i]!, seconds });
  }
  return { items, totalSeconds: WARMUP_TOTAL_SECONDS };
}
