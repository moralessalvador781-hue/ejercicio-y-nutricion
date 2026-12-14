-- Tres puntos de recepción (orden de Salvador 2026-12-13): el
-- paciente deja su número y elige dónde recibe su rutina y sus
-- recetas: en la app, por correo y/o por WhatsApp.
CREATE TABLE IF NOT EXISTS routine_delivery_prefs (
  account_id integer PRIMARY KEY,
  whatsapp_number text NOT NULL DEFAULT '',
  receive_app integer NOT NULL DEFAULT 1,
  receive_email integer NOT NULL DEFAULT 1,
  receive_whatsapp integer NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now()
);
