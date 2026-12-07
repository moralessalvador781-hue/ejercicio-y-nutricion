// Barrido del correo diario de la rutina (y del correo de ánimo
// de la noche), cada 1 minuto DENTRO del proceso, igual que
// payments-sweep.ts. server/src/index.ts lo programa al arrancar y
// GET /api/cron/sweep también lo corre, para que salga aunque
// Render se haya dormido. El barrido solo actúa en su ventana:
// 07:00–07:59 hora de Cancún (rutina del día) y 20:00–20:59
// (ánimo si no entrenó); fuera de esas horas no hace nada.
import { runDailyEmailSweep } from "./services/dailyEmail.js";

export async function runDailyEmailSweepJob(): Promise<void> {
  try {
    await runDailyEmailSweep();
  } catch (err) {
    console.error("[correo-rutina] Barrido:", err);
  }
}

export function startDailyEmailSweep(): void {
  const ONE_MINUTE = 60 * 1000;
  setTimeout(() => void runDailyEmailSweepJob(), 60 * 1000);
  setInterval(() => void runDailyEmailSweepJob(), ONE_MINUTE);
  console.log("[correo-rutina] Correo diario 07:00 y ánimo 20:00 (Cancún): activo.");
}
