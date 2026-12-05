-- Ejercicio y Nutrición — migración 0013: cobro por paciente del nutriólogo, membrete, notas de la cita y credenciales QR.
-- El panel del nutriólogo ya NO es gratis: paga $119 al mes por cada paciente vinculado. El nutriólogo cobra la app dentro de su consulta (el paciente le paga a él) y él le paga a Salvador $119 por paciente al mes; puede cobrarle al paciente lo que quiera en su consulta por encima de esos $119.
-- El creador confirma el pago por paciente desde su panel: activa 30 días y queda registrado quién lo confirmó y hasta cuándo cubre. Sin pago confirmado, el paciente pierde la dieta del doctor y el vínculo; solo sigue si paga su propia membresía directo en la app, y entonces ve solo su dieta automática.
-- Ningún nutriólogo queda gratis de forma automática, ni siquiera Fernanda: si Salvador quiere darle algo gratis, lo marca él a mano (nutritionists.free_forever).
-- Membrete: imagen del consultorio del nutriólogo (siempre JPEG, convertida al subir), sale en el PDF de la dieta y en la dieta digital de sus pacientes.
-- Notas de la cita: notas privadas del nutriólogo por paciente, solo él las ve; el paciente nunca las ve.
-- Credenciales QR: usuario y código de acceso del paciente para entrar a la app escaneando el QR de su dieta. El código es aleatorio y revocable (se regenera); solo entra si el paciente está activo (membresía propia, gym o pago confirmado del nutriólogo).
-- El invitado puede ligarse a su nutriólogo con el código antes de crear su usuario (access_codes.nutritionist_id), igual que el socio del gym: así crea su cuenta sin pagar y el nutriólogo lo ve como pendiente de pago.
-- Idempotente: IF NOT EXISTS en todo.
ALTER TABLE nutritionists ADD COLUMN IF NOT EXISTS free_forever integer NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE nutritionists ADD COLUMN IF NOT EXISTS letterhead text NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE patient_nutritionist_links ADD COLUMN IF NOT EXISTS payment_status text NOT NULL DEFAULT 'pendiente';
--> statement-breakpoint
ALTER TABLE patient_nutritionist_links ADD COLUMN IF NOT EXISTS paid_until timestamptz;
--> statement-breakpoint
ALTER TABLE patient_nutritionist_links ADD COLUMN IF NOT EXISTS notes text NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE access_codes ADD COLUMN IF NOT EXISTS nutritionist_id integer;
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_access_codes_nutritionist ON access_codes (nutritionist_id);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS nutritionist_patient_payments (
  id serial PRIMARY KEY,
  link_id integer NOT NULL,
  nutritionist_id integer NOT NULL,
  patient_account_id integer NOT NULL,
  amount_mxn integer NOT NULL DEFAULT 119,
  payment_method text NOT NULL DEFAULT '',
  confirmed_by integer,
  confirmed_at timestamptz NOT NULL DEFAULT now(),
  covers_until timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_nut_payments_link ON nutritionist_patient_payments (link_id);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_nut_payments_nutritionist ON nutritionist_patient_payments (nutritionist_id);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_nut_payments_patient ON nutritionist_patient_payments (patient_account_id);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS patient_qr_credentials (
  id serial PRIMARY KEY,
  account_id integer NOT NULL UNIQUE,
  code text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  last_used_at timestamptz
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS idx_patient_qr_account ON patient_qr_credentials (account_id);
