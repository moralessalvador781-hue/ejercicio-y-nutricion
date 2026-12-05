-- Ejercicio y Nutrición — migración 0010: ajustes del servidor.
-- Tabla clave/valor para los interruptores del creador. El primero:
-- "new_user_offer" — oferta para nuevos usuarios: $99 los 2 primeros
-- meses de membresía y $119 desde el tercer mes. '1' = prendida,
-- '0' = apagada. Sin fila, la oferta se toma como prendida.
-- Idempotente: IF NOT EXISTS en todo.
CREATE TABLE IF NOT EXISTS settings (
  key text PRIMARY KEY,
  value text NOT NULL DEFAULT ''
);
--> statement-breakpoint
INSERT INTO settings (key, value) VALUES ('new_user_offer', '1')
ON CONFLICT (key) DO NOTHING;
