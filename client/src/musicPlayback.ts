// Avance secuencial de la música guardada en la app: al terminar
// una canción empieza sola la siguiente de la misma lista, y al
// llegar a la última vuelve a la primera (la lista se repite sola,
// como en el gym). No hay aleatorio: siempre suena en el orden de
// la lista. Sin imports: este módulo lo pueden probar los scripts
// con tsx sin cargar los mp3 (music.ts no se puede importar
// directo, sus imports de mp3 solo los resuelve el plugin de
// medios de vite).
export function siguienteCancion(
  indiceActual: number,
  total: number,
): number {
  if (total <= 0) return 0;
  if (indiceActual < 0 || indiceActual >= total) return 0;
  return (indiceActual + 1) % total;
}
