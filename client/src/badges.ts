// Insignias por cada meta diaria cumplida.
//
// Una insignia por meta y por día: entrenar, seguir la dieta del día
// o tomar toda el agua del día. La insignia se gana solo al completar
// de verdad la meta (nunca al abrir la pantalla) y queda guardada por
// usuario: en el teléfono y en el servidor (tabla `badges`, migración
// 0016), para que no se pierda al cerrar la app ni al cambiar de
// dispositivo. Los vasos de agua del día solo viven en el teléfono
// (la insignia es lo que viaja al servidor).
//
// Lenguaje sencillo, como para un niño de 12 años. Sin diagnósticos
// ni promesas: solo celebrar lo que la persona ya hizo.

export type BadgeKind = "entrenamiento" | "dieta" | "agua";

export interface Badge {
  id: number;
  kind: BadgeKind;
  date: string; // YYYY-MM-DD local
}

export const BADGE_KINDS: BadgeKind[] = ["entrenamiento", "dieta", "agua"];

// Qué dice cada insignia en la colección y en el aviso de
// felicitación. Texto corto y claro, sin palabras difíciles.
export const BADGE_INFO: Record<
  BadgeKind,
  { title: string; text: string; symbol: string }
> = {
  entrenamiento: {
    title: "Entrenaste hoy",
    text: "Terminaste tu rutina de hoy.",
    symbol: "★",
  },
  dieta: {
    title: "Seguiste tu dieta hoy",
    text: "Comiste como dice tu dieta de hoy.",
    symbol: "★",
  },
  agua: {
    title: "Tomaste toda tu agua",
    text: "Tomaste todos tus vasos de agua de hoy.",
    symbol: "★",
  },
};

// Un vaso son 250 ml. La meta de agua del día es la misma de la
// dieta: unos 35 ml por kilo de peso (diet.ts).
export const GLASS_ML = 250;

export function waterLitersFor(weightKg: number): number {
  return Math.round(weightKg * 0.035 * 10) / 10;
}

export function waterGoalGlasses(weightKg: number): number {
  return Math.max(1, Math.ceil((waterLitersFor(weightKg) * 1000) / GLASS_ML));
}

export function hasBadge(
  badges: Badge[],
  kind: BadgeKind,
  date: string,
): boolean {
  return badges.some((b) => b.kind === kind && b.date === date);
}

// Gana la insignia si no la tiene ya ese día. Devuelve la lista
// nueva y la insignia ganada, o null si ya la tenía (así nunca se
// gana dos veces la misma meta el mismo día).
export function awardBadge(
  badges: Badge[],
  kind: BadgeKind,
  date: string,
  nextId: number,
): { badges: Badge[]; awarded: Badge | null } {
  if (hasBadge(badges, kind, date)) return { badges, awarded: null };
  const awarded: Badge = { id: nextId, kind, date };
  return { badges: [...badges, awarded], awarded };
}

// La colección, de la más nueva a la más vieja.
export function sortBadgesDesc(badges: Badge[]): Badge[] {
  return [...badges].sort((a, b) =>
    a.date < b.date ? 1 : a.date > b.date ? -1 : a.id - b.id,
  );
}
