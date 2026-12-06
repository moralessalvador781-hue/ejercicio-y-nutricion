// Caché de voces TTS en el servidor: cada voz generada con Gemini
// se guarda y la segunda vez se devuelve sin llamar a Gemini y sin
// gastar cuota.
//
// Por qué hace falta: el cliente pide POST /api/tts cada vez que
// suena una voz (chef, nutriólogo en preguntas libres, botón
// "Escuchar a tu guía" de ejercicios sin clip grabado) y el audio no
// se guardaba en ningún lado: cada escucha volvía a gastar cuota.
// El 2026-12-06 la cuota gratis se acabó a media tarde en parte
// porque las generaciones en lote usaron la misma llave que la app.
//
// Cómo funciona:
//   - Clave = SHA-256 del texto normalizado + la voz. El modelo NO
//     entra en la clave: la voz es la misma (Kore/Fenrir, mismo
//     estilo) genere el audio el modelo que sea; dos modelos pueden
//     dar bytes distintos para el mismo texto, pero los dos dicen lo
//     mismo con la misma voz y cualquiera vale.
//   - Índice en Postgres (tabla tts_cache, migración 0017) y audio
//     WAV en el almacenamiento de medios (B2 primero cuando está
//     configurado; lo viejo sigue en Neon), bajo
//     assets/tts-cache/<clave>.wav.
//   - Solo se guardan generaciones exitosas: un fallo (429, 401,
//     error del modelo) lanza antes de guardar y no deja nada.
//   - Tope: 150 MB en total y 200 audios como máximo. El bucket de
//     Neon está al ~99% (4713 MB de 5 GB), así que el tope es
//     conservador: un audio WAV de 24 kHz mono ocupa ~48 KB por
//     segundo (una guía del chef de 60-90 s son 3-4 MB), con 150 MB
//     caben unas 40-50 voces largas o más de 100 cortas. Al pasar el
//     tope se borra la voz menos usada primero (last_used_at). Si un
//     solo audio ya pasa los 150 MB, no se guarda.
//   - El caché es un extra, nunca un obstáculo: si no hay
//     almacenamiento configurado, si la base falla o si guardar
//     falla, la voz se genera igual y se devuelve; solo se registra
//     el fallo en el log. La cadena de modelos y la autenticación
//     por token (requireAccount) no se tocan: este módulo solo envuelve
//     a synthesizeSpeech.

import { createHash } from "node:crypto";
import { asc, eq } from "drizzle-orm";
import { ttsCache } from "../../../db/schema.js";
import { deleteMediaObject, getMediaObject, putMediaObject, storageConfigured } from "./media.js";
import { limitTtsText, synthesizeSpeech, type TtsVoice } from "./tts.js";

// Tope del caché (ver encabezado): 150 MB y 200 audios. Al pasar
// cualquiera de los dos se borra la voz menos usada primero.
export const TTS_CACHE_MAX_BYTES = 150 * 1024 * 1024;
export const TTS_CACHE_MAX_ENTRIES = 200;

// Clave del caché: hash del texto normalizado + la voz. Se usa la
// misma normalización que synthesizeSpeech (limitTtsText), así la
// clave corresponde exactamente al texto que se genera.
export function ttsCacheKey(text: string, voice: TtsVoice): string {
  const clean = limitTtsText(text);
  return createHash("sha256").update(`${voice}:${clean}`).digest("hex");
}

// Objeto del audio en el almacenamiento de medios. La ruta empieza
// por assets/ para que el /media/* del servidor la acepte si algún
// día se sirve por ahí.
export function ttsCacheObjectKey(key: string): string {
  return `assets/tts-cache/${key}.wav`;
}

export interface TtsCacheRow {
  key: string;
  objectKey: string;
  bytes: number;
  lastUsedAt: Date;
}

// Qué filas borrar para que quepa un audio nuevo sin pasar los
// topes. Las filas vienen ordenadas de la menos usada a la más
// usada; se borra en ese orden hasta que quepan el tamaño y el
// número de audios. Función pura para poder probarla sin base.
export function planEviction(
  rowsOldestFirst: TtsCacheRow[],
  newBytes: number,
  maxBytes: number = TTS_CACHE_MAX_BYTES,
  maxEntries: number = TTS_CACHE_MAX_ENTRIES,
): TtsCacheRow[] {
  let total = rowsOldestFirst.reduce((acc, r) => acc + r.bytes, 0);
  let count = rowsOldestFirst.length;
  const victims: TtsCacheRow[] = [];
  for (const row of rowsOldestFirst) {
    if (total + newBytes <= maxBytes && count + 1 <= maxEntries) break;
    victims.push(row);
    total -= row.bytes;
    count -= 1;
  }
  return victims;
}

// Almacén del caché: lo que speakWithCache necesita. La
// implementación real (Postgres + medios) está en
// createServerTtsCacheStore; en las pruebas se usa un doble en
// memoria con esta misma forma.
export interface TtsCacheStore {
  get(key: string): Promise<Buffer | null>;
  put(key: string, voice: TtsVoice, audio: Buffer): Promise<void>;
}

// Almacén real: índice en Postgres, audio en el almacenamiento de
// medios. La base se importa en diferido para que este módulo se
// pueda importar en pruebas sin DATABASE_URL.
export async function createServerTtsCacheStore(): Promise<TtsCacheStore> {
  const { db } = await import("../db.js");
  return {
    async get(key) {
      const rows = await db
        .select()
        .from(ttsCache)
        .where(eq(ttsCache.key, key))
        .limit(1);
      if (rows.length === 0) return null;
      const audio = await getMediaObject(rows[0].objectKey);
      if (!audio) {
        // Fila huérfana (el objeto ya no está): se borra y es fallo.
        await db.delete(ttsCache).where(eq(ttsCache.key, key));
        return null;
      }
      await db
        .update(ttsCache)
        .set({ lastUsedAt: new Date() })
        .where(eq(ttsCache.key, key));
      return audio;
    },
    async put(key, voice, audio) {
      if (!storageConfigured()) return;
      // Un solo audio que ya pasa el tope no se guarda (el
      // orquestador también lo filtra; aquí queda por si el almacén
      // se usa directo).
      if (audio.length > TTS_CACHE_MAX_BYTES) return;
      const rows = await db
        .select()
        .from(ttsCache)
        .orderBy(asc(ttsCache.lastUsedAt));
      if (rows.some((r) => r.key === key)) return;
      const victims = planEviction(
        rows.map((r) => ({
          key: r.key,
          objectKey: r.objectKey,
          bytes: r.bytes,
          lastUsedAt: r.lastUsedAt,
        })),
        audio.length,
      );
      for (const victim of victims) {
        await deleteMediaObject(victim.objectKey).catch(() => {});
        await db.delete(ttsCache).where(eq(ttsCache.key, victim.key));
      }
      await putMediaObject(ttsCacheObjectKey(key), audio, "audio/wav");
      await db
        .insert(ttsCache)
        .values({
          key,
          voice,
          objectKey: ttsCacheObjectKey(key),
          bytes: audio.length,
        })
        .onConflictDoNothing();
    },
  };
}

// El almacén real se crea una sola vez; si la creación falla, se
// reintenta en la siguiente petición (no se queda roto para
// siempre). El endpoint lo usa así: si no hay almacén, la voz se
// genera directo, sin caché.
let storePromise: Promise<TtsCacheStore> | null = null;
export function serverTtsCacheStore(): Promise<TtsCacheStore> {
  if (!storePromise) {
    storePromise = createServerTtsCacheStore().catch((err) => {
      storePromise = null;
      throw err;
    });
  }
  return storePromise;
}

// Genera la voz con caché: si el audio ya está guardado, se
// devuelve sin llamar a Gemini; si no, se genera y se guarda (solo
// si salió bien). Un audio que solo ya pasa el tope de MB no se
// guarda. El fallo del almacén nunca tumba la voz: si leer o
// guardar falla, se genera directo.
export async function speakWithCache(args: {
  text: string;
  voice: TtsVoice;
  store: TtsCacheStore;
  synthesize?: (args: { text: string; voice: TtsVoice }) => Promise<Buffer>;
}): Promise<Buffer> {
  const key = ttsCacheKey(args.text, args.voice);
  const cached = await args.store.get(key).catch(() => null);
  if (cached) return cached;
  const synthesize = args.synthesize ?? synthesizeSpeech;
  const audio = await synthesize({ text: args.text, voice: args.voice });
  if (audio.length <= TTS_CACHE_MAX_BYTES) {
    await args.store.put(key, args.voice, audio).catch((err) => {
      console.error("[tts-cache] no se pudo guardar la voz:", err);
    });
  }
  return audio;
}
