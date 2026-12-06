// Nivel de entrenamiento: Principiante / Moderado / Experto.
//
// El valor guardado (servidor y local) sigue siendo el de siempre —
// principiante | intermedio | avanzado — así no cambia nada de lo ya
// guardado. Lo que cambia es el nombre que ve la persona: Intermedio
// se muestra como «Moderado» y Avanzado como «Experto».
//
// El nivel SÍ cambia la rutina (client/src/catalog.ts, prescription):
// Principiante entrena más suave (menos series y repeticiones, más
// descanso), Moderado es la rutina estándar de hoy, sin cambios, y
// Experto entrena más duro (más series y repeticiones, menos
// descanso). La tabla vive aquí, sin imports, para poder probarla
// sola (scripts/test-nivel.ts) sin cargar los videos del catálogo.

export type Level = "principiante" | "intermedio" | "avanzado";

export type RoutineGoal =
  | "bajar_grasa"
  | "subir_peso"
  | "ganar_musculo"
  | "mantenerse"
  | "diabetes"
  | "gastrointestinal";

export const LEVELS: Level[] = ["principiante", "intermedio", "avanzado"];

export function isValidLevel(value: unknown): value is Level {
  return (
    value === "principiante" || value === "intermedio" || value === "avanzado"
  );
}

// Sin nivel guardado (perfiles hechos antes de que el nivel existiera
// o datos viejos en el dispositivo) el nivel es Moderado: ni tan
// suave que no rete, ni tan duro que lastime. La app avisa para que
// la persona elija el suyo, pero mientras tanto la rutina ya se arma
// con este.
export function normalizeLevel(value: unknown): Level {
  return isValidLevel(value) ? value : "intermedio";
}

export const LEVEL_LABELS: Record<Level, string> = {
  principiante: "Principiante",
  intermedio: "Moderado",
  avanzado: "Experto",
};

// Una frase sencilla por nivel, como se muestra en la evaluación.
export const LEVEL_DESCRIPTIONS: Record<Level, string> = {
  principiante: "Estoy empezando o llevo tiempo sin entrenar",
  intermedio: "Ya entreno con regularidad",
  avanzado: "Entreno fuerte desde hace años",
};

// Series base por nivel (plancha y lagartijas usan esta misma base).
export const LEVEL_SERIES: Record<Level, number> = {
  principiante: 2,
  intermedio: 3,
  avanzado: 4,
};

// Segundos que se aguanta la plancha por serie, según el nivel.
export const LEVEL_HOLD_SECONDS: Record<Level, number> = {
  principiante: 30,
  intermedio: 45,
  avanzado: 60,
};

export interface LevelPrescription {
  series: number;
  reps: string;
  rest: string;
}

// Series, repeticiones y descanso de un ejercicio general según la
// meta y el nivel. Moderado (intermedio) es EXACTAMENTE lo estándar
// de hoy, sin tocarle nada: 3 series (4 si la meta es fuerza),
// 12–15 repeticiones para bajar grasa, 6–8 en el primer ejercicio
// de fuerza, 8–12 en los demás, 10–12 en el resto, 45 s de descanso
// para bajar grasa y 60–90 s en lo demás. Principiante baja un
// escalón en todo (2 series, menos repeticiones, más descanso) y
// Experto sube uno (4 series, 5 en fuerza, más repeticiones, menos
// descanso). El texto sale ya en el formato que lee el temporizador
// («N series × … · NN s de descanso»).
export function levelPrescription(
  goal: RoutineGoal,
  level: Level,
  slot: number,
): LevelPrescription {
  const strengthGoal = goal === "ganar_musculo" || goal === "subir_peso";
  const series =
    level === "principiante"
      ? 2
      : level === "avanzado"
        ? strengthGoal
          ? 5
          : 4
        : strengthGoal
          ? 4
          : 3;
  const reps =
    level === "principiante"
      ? goal === "bajar_grasa"
        ? "10–12 repeticiones"
        : strengthGoal
          ? slot === 0
            ? "6–8 repeticiones"
            : "8–10 repeticiones"
          : "8–10 repeticiones"
      : level === "avanzado"
        ? goal === "bajar_grasa"
          ? "15–20 repeticiones"
          : strengthGoal
            ? slot === 0
              ? "8–10 repeticiones"
              : "10–12 repeticiones"
            : "12–15 repeticiones"
        : goal === "bajar_grasa"
          ? "12–15 repeticiones"
          : strengthGoal
            ? slot === 0
              ? "6–8 repeticiones"
              : "8–12 repeticiones"
            : "10–12 repeticiones";
  const rest =
    level === "principiante"
      ? goal === "bajar_grasa"
        ? "60 s de descanso"
        : "90 s de descanso"
      : level === "avanzado"
        ? goal === "bajar_grasa"
          ? "30 s de descanso"
          : "45–60 s de descanso"
        : goal === "bajar_grasa"
          ? "45 s de descanso"
          : "60–90 s de descanso";
  return { series, reps, rest };
}

// Texto corto de lo que cambia en la rutina con cada nivel, para
// mostrarlo junto al selector de MI RUTINA.
export const LEVEL_ROUTINE_SUMMARY: Record<Level, string> = {
  principiante:
    "2 series por ejercicio, menos repeticiones y más descanso entre series.",
  intermedio:
    "3 series por ejercicio con el descanso habitual (la rutina estándar).",
  avanzado:
    "4 series por ejercicio, más repeticiones y menos descanso entre series.",
};
