-- Ejercicio y Nutrición — migración 0017: caché de voces TTS en el servidor.
-- Una fila por voz generada: la clave es el hash SHA-256 del texto
-- normalizado + la voz (valeria/marco), y el audio WAV vive en el
-- almacenamiento de medios (Neon Object Storage primero, B2 después)
-- bajo assets/tts-cache/<clave>.wav. Así la segunda vez que alguien
-- pide la misma voz (el chef con el mismo platillo, el nutriólogo con
-- la misma respuesta, el botón "Escuchar a tu guía" de un ejercicio
-- sin clip grabado) el servidor devuelve el audio guardado sin llamar
-- a Gemini y sin gastar cuota. Solo se guardan generaciones exitosas:
-- un fallo (429, 401, error del modelo) no deja fila. El tope lo pone
-- el código (150 MB y 200 audios, borrado del más viejo primero):
-- la tabla solo es el índice. Idempotente: IF NOT EXISTS.
CREATE TABLE IF NOT EXISTS tts_cache (
  key text PRIMARY KEY,
  voice text NOT NULL CHECK (voice IN ('valeria', 'marco')),
  object_key text NOT NULL,
  bytes integer NOT NULL CHECK (bytes > 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  last_used_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_tts_cache_last_used ON tts_cache (last_used_at);
