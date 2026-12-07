-- Ejercicio y Nutrición — migración 0019: caché de análisis de
-- comida por foto.
-- Una fila por foto analizada: la clave es el hash SHA-256 de los
-- bytes de la imagen + el detalle escrito, y el resultado es el
-- desglose por porción (cada alimento con sus gramos y sus kcal,
-- total como suma de las porciones). Así la misma foto da siempre
-- el mismo resultado sin volver a llamar a Gemini y sin gastar
-- cuota. Solo se guardan análisis exitosos: un fallo no deja fila.
-- El código degrada si la tabla no existe (el análisis se hace
-- directo, sin caché); el tope no hace falta porque cada resultado
-- es un JSON de ~1 KB. Idempotente: IF NOT EXISTS.
CREATE TABLE IF NOT EXISTS food_estimates_cache (
  key text PRIMARY KEY,
  result jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
