import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { loadStripe } from "@stripe/stripe-js";
import type { Stripe, StripeElements, StripePaymentElement } from "@stripe/stripe-js";
import { actionFields } from "./fields";
import {
  currentWatermarkIdentity,
  devToolsOpenBySize,
  isBlockedShortcut,
  isDesktopPointer,
  isEditableTarget,
  shouldShieldOnWindowBlur,
  watermarkLabel,
  WINDOW_BLUR_SHIELD_DELAY_MS,
} from "./antiCopy.ts";
import { InstallAppButton } from "./InstallApp";
import type { Actions } from "../../server/src/actions";
import { api, type ApiResponse } from "./api";
import {
  BodyMeasuresSection,
  ChallengesSection,
  DayMacrosCard,
  FastingSection,
  QuickMealLog,
  SetLogger,
  StreakCard,
  WorkoutVolumeCard,
} from "./FitionFeatures";
import {
  MyTrainerPanel,
  OwnerTrainerPanel,
  TrainerPanel,
  TrainerRegisterForm,
  TrainerTodayCard,
} from "./EntrenadorFeatures";
import {
  ConnectWatchSection,
  LiveCaloriesCard,
  StepsCard,
} from "./StepsFeatures";
import { CAFE_WHATSAPP_URL } from "./cafeQuetzal";
import { applyFixedTable, itemIsExact, type FoodItem } from "./foodTable";
import {
  applyAddWaterGlass,
  applyAwardBadge,
  applyDeleteEvaluation,
  applyDeleteProfile,
  applyMarkDietDone,
  applyMonthlyDietAdjustment,
  applyQuickAdjust,
  applyRemoveWaterGlass,
  applySaveProfile,
  applySetDietCycle,
  applyToggleWorkout,
  computeMetrics,
  glassesForDate,
  guestStateKey,
  loadCachedGuest,
  loadGuestSession,
  loadLocalState,
  loadSession,
  migrateGuestState,
  persistCachedGuest,
  persistGuestSession,
  persistLocalState,
  persistSession,
  isDietStepComplete,
  profileToSaveArgs,
  step1SaveArgs,
  step2SaveArgs,
  useOnlineStatus,
  waterGoalForProfile,
  type DietAdjustment,
  type GuestSession,
  type GuestState,
  type LocalProfile,
  type LocalSession,
  type LocalState,
  type LocalWorkoutLog,
  type Metrics,
  type QuickAdjustPatch,
  type SaveProfileArgs,
} from "./offline";
import {
  BADGE_INFO,
  hasBadge,
  sortBadgesDesc,
  type Badge,
  type BadgeKind,
} from "./badges";
import {
EQUIPMENT_LABELS,
EXERCISES,
EXERCISE_BY_ID,
WOMEN_EXERCISE_IDS,
timerSpecFor,
womenExercise,
disciplineExercises,
PURPOSE_LABELS,
PURPOSE_ORDER,
buildRoutine,
exercisesForGoal,
localDateKey,
purposesOf,
weekdayIndex,
type Discipline,
type Exercise,
type MuscleGroup,
type Purpose,
type RoutineDay,
} from "./catalog";
import {
  LEVELS,
  LEVEL_DESCRIPTIONS,
  LEVEL_LABELS,
  LEVEL_ROUTINE_SUMMARY,
  normalizeLevel,
} from "./levels";
import { ExerciseTimer } from "./ExerciseTimer";
import { WarmupView } from "./WarmupView";
import { GUIA_MARCO, GUIA_VALERIA, guiaEnIdioma, type Guia } from "./guia";
import {
  exigentePresentacion,
  exigenteTecnica,
  isGuiaExigente,
  setGuiaExigente,
  type ExigenteFrase,
} from "./guiaExigente";
import { guiaFraseClip } from "./guiaFrasesClips";
import { speakGuiaPart, stopGuiaSpeech } from "./guiaClipPlayer";
import { exerciseSpeechText } from "./exerciseSpeech";
import { exerciseTtsClip } from "./exerciseTtsClips";
import { exerciseTtsClipExigente } from "./exerciseTtsClipsExigente";
import { speakGeminiText, stopGeminiVoice } from "./geminiVoice";
import {
  PLAYLISTS,
  SPOTIFY_PLAYLISTS,
  SPOTIFY_VERIFICADO_EL,
  type Track,
} from "./music";
import { siguienteCancion } from "./musicPlayback.ts";
import {
  RECETAS,
  type ComidaDelDia,
  type ObjetivoReceta,
  type Receta,
} from "./recipes";
import { RECIPE_YOUTUBE } from "./recipeVideos";
import {
ALL_THEMES,
COLOR_THEMES,
COUNTRIES,
LANGS,
SEASON_THEMES,
UiContext,
applyTheme,
loadTheme,
loadUiPrefs,
persistUiPrefs,
priceFor,
uiText,
useTranslated,
useUi,
type AppTheme,
type Lang,
} from "./i18n";
import { GOAL_GUIDES, GOAL_ORDER } from "./goals";
import {
  buildDiet,
  buildNutritionistAdjustment,
  getDietCycle,
  monthlyDietStatus,
  plateBuilderGroups,
  todayISO,
  type DietCycle,
  type DietPlan,
  type SavedPlate,
} from "./diet";
import {
  CustomPlateCard,
  DietCover,
  DietCyclePanel,
  DishBreakdown,
  KeysStrip,
  MealCard,
  MotivationalFooter,
  PlateBuilder,
  PlateRuleSteps,
} from "./DietaVisual";
import { UniquePhotoPicker } from "./foodPhotos";
import { downloadDietPdf, downloadDoctorDietPdf } from "./dietPdf";
import { CafeQuetzalSection } from "./CafeQuetzalSection";
import {
  clearQrLoginParams,
  qrLoginUrl,
  qrModules,
  readQrLoginParams,
} from "./qr";
import { NutriologoView } from "./NutriologoView";
import { ProgressChart } from "./ProgressChart";
import { CalendarView } from "./CalendarView";
import gymImg from "./assets/gym.jpg";
import casaImg from "./assets/casa.jpg";
import nutriImg from "./assets/nutri.jpg";

// Segundas fotos de sección (Wikimedia Commons, licencia libre): distintas
// de gym.jpg/casa.jpg/nutri.jpg para que ninguna imagen se repita en la app.
const gymImg2 =
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Strong_woman_performs_shoulder_press_exercise_in_fitness_gym_during_afternoon_workout_session.jpg/960px-Strong_woman_performs_shoulder_press_exercise_in_fitness_gym_during_afternoon_workout_session.jpg"; // Foto: Wikimedia Commons · CC BY 2.0
const casaImg2 =
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Woman_exercising_with_pink_dumbbells_on_a_yoga_mat.jpg/960px-Woman_exercising_with_pink_dumbbells_on_a_yoga_mat.jpg"; // Foto: Wikimedia Commons · CC BY 2.0
const nutriImg2 =
  "https://upload.wikimedia.org/wikipedia/commons/1/1e/Brenda_Davis%2C_MS%2C_RD%2C_at_2012_NAVS_Vegetarian_Summerfest_at_UPJ_in_Johnstown%2C_PA.jpg"; // Foto: Wikimedia Commons · CC0

const FIELDS = actionFields<typeof Actions>();

type RemoteState = ApiResponse<typeof api, "getState">;
type Membership = ApiResponse<typeof api, "getSession">["membership"];
type Profile = LocalProfile;

// Convierte lo que hubiera guardado en la cuenta (versión anterior, con
// servidor) al estado local del dispositivo, una sola vez.
function remoteToLocal(remote: RemoteState): LocalState {
  let maxId = 0;
  if (remote.profile) maxId = Math.max(maxId, remote.profile.id);
  for (const e of remote.evaluations) maxId = Math.max(maxId, e.id);
  for (const l of remote.workoutLogs) maxId = Math.max(maxId, l.id);
  // Las insignias del servidor se traen con su fecha y su meta; los
  // vasos de agua del día no viajan (solo viven en el teléfono).
  const badges: Badge[] = (remote.badges ?? [])
    .filter(
      (b): b is { kind: BadgeKind; date: string } =>
        !!b &&
        typeof b === "object" &&
        (b.kind === "entrenamiento" || b.kind === "dieta" || b.kind === "agua") &&
        typeof b.date === "string",
    )
    .map((b) => ({ id: ++maxId, kind: b.kind, date: b.date }));
  return {
    profile: remote.profile,
    evaluations: remote.evaluations,
    workoutLogs: remote.workoutLogs,
    // El espejo del servidor no guarda el historial de ajustes
    // mensuales: en otro dispositivo empieza vacío y la base se toma
    // de la evaluación actual.
    dietAdjustments: [],
    badges,
    waterLogs: [],
    seq: maxId + 1,
  };
}

type Tab = "hoy" | "calendario" | "rutina" | "metas" | "dieta" | "quiero-comer" | "nutriologo" | "mi-nutriologo" | "panel-nutriologo" | "mi-entrenador" | "panel-entrenador" | "panel-gym" | "recetas" | "comida" | "evaluacion" | "hombres" | "casa" | "mujeres" | "jump" | "pilates" | "spinning" | "musica" | "progreso" | "personalizar" | "sugerencias";

const GOAL_LABELS: Record<Profile["goal"], string> = {
  bajar_grasa: "Bajar de peso",
  subir_peso: "Subir de peso",
  ganar_musculo: "Ganar músculo",
  mantenerse: "Mantenerme en forma",
  diabetes: "Controlar mi diabetes",
  gastrointestinal: "Cuidar mi digestión",
};
// Opciones de «Tu nivel» con su frase sencilla: el valor guardado es
// el de siempre; lo que cambia es el nombre que ve la persona
// (Moderado / Experto) y la frase que explica cada nivel.
const LEVEL_OPTIONS: {
  value: Profile["level"];
  label: string;
  desc: string;
}[] = LEVELS.map((value) => ({
  value,
  label: LEVEL_LABELS[value],
  desc: LEVEL_DESCRIPTIONS[value],
}));
const PLACE_LABELS: Record<Profile["place"], string> = {
  gym: "En el gym",
  casa: "En casa",
  ambos: "Gym y casa",
};
const BMI_LABELS: Record<Metrics["bmiCategory"], string> = {
  bajo_peso: "Bajo peso",
  normal: "Peso normal",
  sobrepeso: "Sobrepeso",
  obesidad: "Obesidad",
};

function fmtDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString("es-MX", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// El video de cada ejercicio es una grabación REAL de una persona
// demostrando el ejercicio; ningún ejercicio se queda sin video:
// - Archivo guardado dentro de la app (licencia libre, Creative Commons
//   o dominio público): se reproduce aquí mismo, sin salir y sin
//   internet; el crédito va bajo el video.
// - Video de YouTube embebido (exercise.youtube), para los ejercicios
//   sin grabación con licencia libre: se reproduce DESDE YouTube con el
//   reproductor oficial, con el crédito del creador y el enlace «Ver en
//   YouTube» bajo el video. No está descargado en la app: necesita
//   internet.
function VideoEmbed({ exercise }: { exercise: Exercise }) {
  // Reproducción fluida, sin lag — lo que importa es CÓMO se reproduce,
  // no cuánto pesa el archivo:
  // 1. El reproductor se monta solo cuando está en pantalla o a punto
  //    de entrar (IntersectionObserver), para no saturar el teléfono ni
  //    la computadora con reproductores que nadie está viendo.
  // 2. En cuanto se monta, el archivo se PRECARGA COMPLETO
  //    (preload="auto"): son archivos guardados dentro de la app, así
  //    que cuando la persona toca reproducir el video ya está entero
  //    en memoria y avanza sin esperar descargas — cero atorones a la
  //    mitad. Antes se cargaban solo los metadatos y el video empezaba
  //    a bajar al tocar play: de ahí venía el lag.
  // 3. Mientras el video se llena de colchón se ve un indicador de
  //    carga, nunca un cuadro congelado.
  // 4. Si la reproducción se atora (waiting/stalled) por más de 3
  //    segundos, el reproductor se recupera solo recargando el archivo
  //    y retomando en el mismo segundo; si el archivo marca error, lo
  //    reintenta solo hasta 2 veces y luego ofrece el botón Reintentar.
  // 5. Nunca hay dos videos a la vez: al reproducir uno se pausan los
  //    demás, y el que sale de pantalla se pausa solo para liberar el
  //    decodificador. El video se repite en bucle (loop) sin recargar.
  // Los 59 archivos se verificaron uno por uno: H.264 yuv420p, 30 fps
  // constantes, keyframe cada segundo, faststart (moov al inicio) y
  // decodificación completa sin errores — el formato ya es el que los
  // teléfonos y computadoras reproducen por hardware, sin trabarse.
  const boxRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const retriesRef = useRef(0);
  const stallTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [load, setLoad] = useState(false);
  const [buffering, setBuffering] = useState(true);
  const [failed, setFailed] = useState(false);
  const hasVideo = Boolean(exercise.video);
  // Al cambiar de ejercicio, el reproductor empieza de cero.
  useEffect(() => {
    retriesRef.current = 0;
    setLoad(false);
    setBuffering(true);
    setFailed(false);
  }, [exercise.id]);
  useEffect(() => {
    if (!hasVideo || load) return;
    const el = boxRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setLoad(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setLoad(true);
          obs.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [hasVideo, load, exercise.id]);
  // El video que sale de pantalla se pausa solo: el decodificador del
  // teléfono queda libre para el video que sí se está viendo.
  useEffect(() => {
    if (!load) return;
    const v = videoRef.current;
    if (!v || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => !e.isIntersecting) && !v.paused) v.pause();
      },
      { threshold: 0.2 },
    );
    obs.observe(v);
    return () => obs.disconnect();
  }, [load, exercise.id]);
  // Limpieza del temporizador anti-atorón al desmontar.
  useEffect(
    () => () => {
      if (stallTimerRef.current) clearTimeout(stallTimerRef.current);
    },
    [],
  );
  const clearStallTimer = () => {
    if (stallTimerRef.current) {
      clearTimeout(stallTimerRef.current);
      stallTimerRef.current = null;
    }
  };
  // Recuperación automática: recarga el archivo y retoma en el mismo
  // segundo en el que iba, sin que la persona toque nada.
  const reloadKeepingTime = () => {
    const v = videoRef.current;
    if (!v) return;
    const t = v.currentTime;
    const wasPlaying = !v.paused;
    v.load();
    const restore = () => {
      v.removeEventListener("loadedmetadata", restore);
      try {
        v.currentTime = t;
      } catch {
        // Si el segundo ya no existe, se queda al inicio.
      }
      if (wasPlaying) void v.play().catch(() => {});
    };
    v.addEventListener("loadedmetadata", restore);
  };
  const handleWaiting = () => {
    setBuffering(true);
    clearStallTimer();
    stallTimerRef.current = setTimeout(() => {
      const v = videoRef.current;
      if (v && v.readyState < 3 && !v.paused) reloadKeepingTime();
    }, 3000);
  };
  const handleReady = () => {
    clearStallTimer();
    setBuffering(false);
  };
  const handleError = () => {
    if (retriesRef.current < 2) {
      retriesRef.current += 1;
      reloadKeepingTime();
    } else {
      clearStallTimer();
      setBuffering(false);
      setFailed(true);
    }
  };
  const handleRetry = () => {
    retriesRef.current = 0;
    setFailed(false);
    setBuffering(true);
    reloadKeepingTime();
  };
  // Marca de agua personal del video: lleva el usuario de quien está
  // viendo la app, para que una grabación quede marcada con su origen.
  // Se lee de la sesión guardada en el dispositivo; si no hay sesión,
  // sale el aviso genérico.
  const watermark = watermarkLabel(currentWatermarkIdentity());
  if (exercise.youtube) {
    // El iframe de YouTube carga de inmediato (loading="eager", sin
    // IntersectionObserver de por medio) y la página ya trae la
    // preconexión a youtube-nocookie en index.html: el reproductor
    // empieza a llenar su colchón en cuanto se abre el ejercicio, sin
    // el arranque tardío que dejaba los primeros segundos congelados.
    const yt = exercise.youtube;
    const src =
      `https://www.youtube-nocookie.com/embed/${yt.id}?rel=0&playsinline=1` +
      (yt.start ? `&start=${yt.start}` : "");
    return (
      <div>
        <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black">
          <iframe
            className="h-full w-full"
            src={src}
            title={`Video de YouTube: ${yt.title}`}
            loading="eager"
            allow="accelerometer; encrypted-media; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
          {/* Marca de agua personal también sobre el video de YouTube:
              el iframe es de YouTube, pero esta capa es nuestra y queda
              visible en cualquier captura o grabación. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-2 bottom-8 rounded bg-black/35 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-white/85 select-none"
          >
            {watermark}
          </div>
        </div>
        {exercise.videoNote && (
          <p className="mt-1.5 text-xs text-[var(--dim)]">
            {exercise.videoNote}
          </p>
        )}
        <p className="mt-0.5 text-xs text-[var(--dim)]">{yt.credit}</p>
        <a
          href={`https://www.youtube.com/watch?v=${yt.id}`}
          target="_blank"
          rel="noreferrer"
          className="mt-1 inline-block text-xs font-semibold text-[var(--accent-ink)] underline"
        >
          Ver en YouTube
        </a>
      </div>
    );
  }
  if (!exercise.video) {
    return (
      <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-lg bg-[#101114] px-4 text-center">
        <span className="font-display text-xl font-semibold tracking-wide text-white uppercase">
          {exercise.name}
        </span>
        <span className="max-w-sm text-sm text-white/70">
          {exercise.videoNote ??
            "La técnica escrita paso a paso está aquí abajo."}
        </span>
      </div>
    );
  }
  return (
    <div>
      <div
        ref={boxRef}
        className="relative aspect-video w-full overflow-hidden rounded-lg bg-black"
      >
        {load ? (
          <video
            ref={videoRef}
            className="h-full w-full"
            src={exercise.video}
            controls
            controlsList="nodownload"
            disablePictureInPicture
            disableRemotePlayback
            playsInline
            loop
            preload="auto"
            onPlay={(e) => {
              const self = e.currentTarget;
              document
                .querySelectorAll("video")
                .forEach((v) => {
                  if (v !== self) v.pause();
                });
            }}
            onCanPlayThrough={handleReady}
            onPlaying={handleReady}
            onWaiting={handleWaiting}
            onStalled={handleWaiting}
            onError={handleError}
            onContextMenu={(e) => e.preventDefault()}
            aria-label={`Video de demostración: ${exercise.name}`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center px-4 text-center">
            <span className="font-display text-xl font-semibold tracking-wide text-white uppercase">
              {exercise.name}
            </span>
          </div>
        )}
        {/* Mientras el video se precarga o recupera su colchón se ve
            este indicador: nunca un cuadro congelado sin explicación. */}
        {load && buffering && !failed && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/45"
          >
            <span className="h-8 w-8 animate-spin rounded-full border-[3px] border-white/30 border-t-white" />
            <span className="text-sm font-semibold text-white">
              Cargando el video…
            </span>
          </div>
        )}
        {/* Si tras los reintentos automáticos el video no cargó, la
            persona puede reintentarlo sin salir de la pantalla. */}
        {load && failed && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/70 px-4 text-center">
            <span className="text-sm font-semibold text-white">
              El video no cargó.
            </span>
            <button
              type="button"
              onClick={handleRetry}
              className="font-display rounded-full bg-[var(--accent)] px-4 py-1.5 text-base font-bold tracking-wide text-[#16181d] uppercase"
            >
              Reintentar
            </button>
          </div>
        )}
        {/* Marca de agua visible sobre el video: cualquier captura o
            grabación de pantalla queda marcada como contenido de la app
            y con el usuario que la está viendo. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-2 bottom-8 rounded bg-black/35 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-white/85 select-none"
        >
          {watermark}
        </div>
      </div>
      {exercise.videoNote && (
        <p className="mt-1.5 text-xs text-[var(--dim)]">{exercise.videoNote}</p>
      )}
      {exercise.videoCredit && (
        <p className="mt-0.5 text-xs text-[var(--dim)]">{exercise.videoCredit}</p>
      )}
      {/* GIF corto en bucle con la ejecución, hecho de video con
          licencia libre del ejercicio exacto en casa: se ve de un
          vistazo cómo se hace, sin darle play al video. Es archivo
          local de la app y se precarga para verse sin internet; existe
          también cuando el video es de YouTube. Solo falta cuando no
          existe video libre exacto del ejercicio. */}
      {exercise.gif && (
        <figure className="mt-3">
          <img
            src={exercise.gif}
            alt={`Ejecución de ${exercise.name} en bucle`}
            className="w-full max-w-sm rounded-lg"
            loading="lazy"
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
          />
          <figcaption className="mt-1 text-xs text-[var(--dim)]">
            Así se hace, en bucle: míralo rápido sin darle play al video.
          </figcaption>
        </figure>
      )}
    </div>
  );
}

// Un solo audio suena a la vez en toda la app (guías y música).
let activeAudio: HTMLAudioElement | null = null;
function playExclusive(audio: HTMLAudioElement): void {
  if (activeAudio && activeAudio !== audio) activeAudio.pause();
  activeAudio = audio;
  // Un clip grabado corta cualquier lectura de Gemini que esté sonando.
  stopGeminiVoice();
  void audio.play().catch(() => {});
}

// Corta el clip grabado que esté sonando (si hay uno): lo usa la
// lectura de Gemini para que un solo audio suene a la vez.
function stopExclusiveAudio(): void {
  if (activeAudio) activeAudio.pause();
  activeAudio = null;
}

function GuideAudioButton({
  src,
  label,
}: {
  src: string;
  label: string;
}) {
  const ref = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  // Si el clip no carga (archivo roto, sin internet en la primera
  // carga), se avisa en vez de fallar en silencio.
  const [failed, setFailed] = useState(false);
  const toggle = () => {
    const audio = ref.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      setFailed(false);
      playExclusive(audio);
    }
  };
  return (
    <span className="inline-flex flex-col items-start gap-1">
      <audio
        ref={ref}
        src={src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        className="font-display rounded-full bg-[var(--surface-alt)] px-3 py-1.5 text-base font-bold tracking-wide uppercase"
      >
        {playing ? "❚❚ Pausar" : `▶ ${label}`}
      </button>
      {failed && (
        <span className="text-sm text-[var(--dim)]">
          El audio aún no está guardado en este teléfono: ábrelo una vez
          con internet
        </span>
      )}
    </span>
  );
}

// El mismo botón, pero para los ejercicios SIN clip grabado (25 de
// Marco y 6 de Valeria): lee la técnica escrita con la voz natural
// de Gemini del guía que corresponda (Fenrir, voz de hombre, estilo
// Marco; Kore, voz de mujer, estilo Valeria). Se ve y se comporta
// igual que el de los clips grabados (▶ Escuchar / ❚❚ Pausar,
// segundo toque para parar) y respeta "un solo audio a la vez": al
// empezar corta cualquier clip grabado, y al dar play a un clip
// grabado la lectura se corta (playExclusive llama a
// stopGeminiVoice). La voz generada necesita internet y sesión: sin
// internet no suena nada, solo queda el texto, y se avisa con "Sin
// internet no hay voz" en vez de fallar en silencio. Jamás suena la
// voz del teléfono.
function GeminiGuideAudioButton({
  text,
  token,
  label,
  guia,
}: {
  text: string;
  token?: string;
  label: string;
  guia: "marco" | "valeria";
}) {
  const [speaking, setSpeaking] = useState(false);
  const [failed, setFailed] = useState(false);
  const requestRef = useRef(0);
  const toggle = () => {
    if (speaking) {
      // Segundo toque: parar la lectura (no es un fallo, no se avisa).
      requestRef.current++;
      stopGeminiVoice();
      setSpeaking(false);
      return;
    }
    if (!token || !text.trim()) {
      setFailed(true);
      return;
    }
    const myRequest = ++requestRef.current;
    setFailed(false);
    setSpeaking(true);
    stopExclusiveAudio();
    // En modo exigente, el guía lee la técnica con su tono grosero
    // y sarcástico, siempre (se decide al tocar, así aplica en
    // cuanto se prende el modo, sin recargar).
    const spokenText = isGuiaExigente()
      ? `${exigenteTecnica(guia).text} ${text}`
      : text;
    void speakGeminiText(spokenText, guia, token, () => {
      if (requestRef.current === myRequest) setSpeaking(false);
    }).then((ok) => {
      if (requestRef.current !== myRequest) return;
      if (!ok) {
        // Sin internet, sin sesión o el servidor falló: se avisa.
        setSpeaking(false);
        setFailed(true);
      }
    });
  };
  return (
    <span className="inline-flex flex-col items-start gap-1">
      <span className="inline-flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={toggle}
          aria-pressed={speaking}
          className="font-display rounded-full bg-[var(--surface-alt)] px-3 py-1.5 text-base font-bold tracking-wide uppercase"
        >
          {speaking ? "❚❚ Pausar" : `▶ ${label}`}
        </button>
        <span className="text-xs text-[var(--dim)]">Necesita internet</span>
      </span>
      {failed && (
        <span className="text-sm text-[var(--dim)]">
          Sin internet no hay voz
        </span>
      )}
    </span>
  );
}

// El botón que escucha la presentación del guía en modo exigente:
// grosera desde el saludo. Suena de su clip grabado si existe (sin
// internet) o se lee en línea si no. Sin sesión y sin clip, no hay
// nada que escuchar y no se muestra.
function PresentacionButton({
  guia,
  guiaId,
  token,
  presentacion,
}: {
  guia: Guia;
  guiaId: "marco" | "valeria";
  token?: string;
  presentacion: ExigenteFrase;
}) {
  const [speaking, setSpeaking] = useState(false);
  const requestRef = useRef(0);
  const clip = guiaFraseClip(presentacion.clipKey);
  if (!token && !clip) return null;
  const toggle = () => {
    const myRequest = ++requestRef.current;
    if (speaking) {
      stopGuiaSpeech();
      setSpeaking(false);
      return;
    }
    stopExclusiveAudio();
    setSpeaking(true);
    const isCurrent = () => requestRef.current === myRequest;
    void speakGuiaPart(
      { text: presentacion.text, clip },
      guiaId,
      token,
      isCurrent,
    ).then(() => {
      if (isCurrent()) setSpeaking(false);
    });
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={speaking}
      className="font-display rounded-full bg-[var(--surface-alt)] px-3 py-1.5 text-base font-bold tracking-wide uppercase"
    >
      {speaking ? "❚❚ Parar" : `▶ Escuchar a ${guia.nombre} exigente`}
    </button>
  );
}

// La tarjeta del avatar guía va COLAPSADA: solo el avatar, el nombre
// y un botón "Escuchar a Marco/Valeria" que reproduce el saludo, como
// antes. El resto (bienvenida, consejo y ánimo) sigue ahí, detrás de
// "Ver más": no se quita nada, solo ocupa menos espacio. Marco guía
// la parte general con voz de hombre; Valeria guía la sección de
// mujeres con voz de mujer. En modo exigente, la presentación también
// es grosera: el saludo cambia a la presentación exigente y el botón
// la escucha con ese tono.
function GuideCard({
  guia,
  textoBienvenida,
  mostrarAnimo,
  token,
}: {
  guia: Guia;
  textoBienvenida: string;
  mostrarAnimo?: boolean;
  token?: string;
}) {
  const { lang } = useUi();
  const [open, setOpen] = useState(false);
  // Modo exigente: el mismo guía, pero hablando grosero y burlón
  // para motivar. Se guarda en el teléfono y aplica en cuanto se
  // prende o se apaga, en el calentamiento, los descansos y la cuenta
  // regresiva.
  const [exigente, setExigenteState] = useState(isGuiaExigente());
  const setExigente = (v: boolean) => {
    setGuiaExigente(v);
    setExigenteState(v);
  };
  const guiaId = guia.nombre === "Valeria" ? "valeria" : "marco";
  // La presentación exigente se elige una vez por cada vez que se
  // prende el modo (los insultos suben de nivel al hablar).
  const presentacion = useMemo(
    () => (exigente ? exigentePresentacion(guiaId) : null),
    [exigente, guiaId],
  );
  const shown = guiaEnIdioma(
    guia,
    guia.nombre === "Valeria" ? "valeria" : "marco",
    lang,
  );
  return (
    <section
      aria-label={`Tu guía: ${guia.nombre}`}
      className="rounded-xl bg-[var(--surface)] p-3"
    >
      <div className="flex items-center gap-3">
        <img
          src={guia.avatar}
          alt={`Avatar de ${guia.nombre}, tu guía de entrenamiento`}
          className="h-12 w-12 shrink-0 rounded-full object-cover"
        />
        <div className="min-w-0 flex-1">
          <p className="font-display text-xl leading-none font-bold tracking-wide uppercase">
            {guia.nombre}
            {exigente ? " exigente" : ""}, tu guía
          </p>
          <div className="mt-2">
            {exigente && presentacion ? (
              <PresentacionButton
                guia={guia}
                guiaId={guiaId}
                token={token}
                presentacion={presentacion}
              />
            ) : (
              <GuideAudioButton
                src={shown.bienvenida}
                label={`Escuchar a ${guia.nombre}`}
              />
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="shrink-0 rounded-full bg-[var(--surface-alt)] px-3 py-1.5 text-sm font-bold"
        >
          {open ? "Ver menos" : "Ver más"}
        </button>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold">Modo:</span>
        <button
          type="button"
          aria-pressed={!exigente}
          onClick={() => setExigente(false)}
          className={`font-display rounded-full px-3 py-1.5 text-sm font-bold tracking-wide uppercase ${
            !exigente
              ? "bg-[var(--accent)] text-[#16181d]"
              : "bg-[var(--surface-alt)]"
          }`}
        >
          Normal
        </button>
        <button
          type="button"
          aria-pressed={exigente}
          onClick={() => setExigente(true)}
          className={`font-display rounded-full px-3 py-1.5 text-sm font-bold tracking-wide uppercase ${
            exigente
              ? "bg-[var(--accent)] text-[#16181d]"
              : "bg-[var(--surface-alt)]"
          }`}
        >
          Exigente
        </button>
      </div>
      {exigente && (
        <p className="mt-1 text-xs text-[var(--dim)]">
          {guia.nombre} exigente: te habla grosero, sarcástico y burlón
          para motivarte, en todos los ejercicios, en el calentamiento,
          los descansos y la cuenta regresiva.
        </p>
      )}
      {open && (
        <div className="mt-3">
          <p className="text-sm text-[var(--dim)]">
            {exigente && presentacion ? presentacion.text : textoBienvenida}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {exigente && presentacion ? (
              <PresentacionButton
                guia={guia}
                guiaId={guiaId}
                token={token}
                presentacion={presentacion}
              />
            ) : (
              <>
                <GuideAudioButton src={shown.consejo} label="Un consejo" />
                {mostrarAnimo && (
                  <GuideAudioButton src={shown.animo} label="¡Ánimo!" />
                )}
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}


function ExerciseDetail({
  exercise,
  prescription,
  guia = "marco",
  token,
}: {
  exercise: Exercise;
  prescription?: string;
  guia?: "marco" | "valeria";
  token?: string;
}) {
  const { lang } = useUi();
  const guide = guiaEnIdioma(
    guia === "valeria" ? GUIA_VALERIA : GUIA_MARCO,
    guia,
    lang,
  );
  const guideClip = guide.ejercicios[exercise.id];
  // Clip pregrabado con la voz Gemini del guía (Kore/Fenrir): solo
  // en español, que es el idioma en el que se grabó. En otro idioma
  // la técnica se sigue leyendo en línea con el texto traducido.
  // Con el modo exigente prendido, los clips grabados normales no se
  // usan: el guía lee la técnica con su tono grosero y sarcástico,
  // con su clip exigente si ya está grabado o en línea si no.
  const exigente = isGuiaExigente();
  const fixedTtsClip =
    !exigente && !guideClip && lang === "es"
      ? exerciseTtsClip(exercise.id, guia)
      : null;
  const exigenteClip =
    exigente && lang === "es"
      ? exerciseTtsClipExigente(exercise.id, guia)
      : null;
  // El clip que el temporizador usa para leer la técnica al terminar
  // el descanso: el exigente en modo exigente, el normal si no.
  const techniqueClip = exigente ? exigenteClip : fixedTtsClip;
  const purposeLabels = purposesOf(exercise).map((p) => PURPOSE_LABELS[p]);
  const texts = useTranslated([
    exercise.name,
    exercise.muscles,
    ...exercise.steps,
    exercise.commonError,
    ...purposeLabels,
    ...(exercise.guideCaption ? [exercise.guideCaption] : []),
  ]);
  const tName = texts[0] ?? exercise.name;
  const tMuscles = texts[1] ?? exercise.muscles;
  const tSteps = exercise.steps.map((_, i) => texts[2 + i] ?? "");
  const tError = texts[2 + exercise.steps.length] ?? exercise.commonError;
  const tPurposes = purposeLabels.map(
    (_, i) => texts[3 + exercise.steps.length + i] ?? "",
  );
  const tGuideCaption = exercise.guideCaption
    ? (texts[3 + exercise.steps.length + purposeLabels.length] ??
      exercise.guideCaption)
    : null;
  // El texto que se escucha es el mismo que se lee en pantalla (pasos
  // y error común, en el idioma elegido): solo se usa cuando el guía
  // no tiene clip grabado para este ejercicio, o cuando el modo
  // exigente está prendido (que siempre lee en vivo, en todos los
  // ejercicios).
  const geminiText =
    !guideClip || exigente
      ? exerciseSpeechText({
          name: tName,
          steps: tSteps,
          commonError: tError,
        })
      : "";
  const shown: Exercise = { ...exercise, name: tName };
  return (
    <div className="space-y-3 pt-1">
      <VideoEmbed exercise={shown} />
      {/* Guía con dibujo del músculo (solo en los ejercicios de tríceps
          que tienen su guía): muestra qué cabeza del tríceps trabaja el
          ejercicio y qué otros ejercicios la trabajan. Es imagen local
          de la app y se ve sin internet después de abrirla una vez. */}
      {exercise.guideImage && (
        <figure>
          <img
            src={exercise.guideImage}
            alt="Guía con dibujo del tríceps: qué parte del brazo trabaja este ejercicio"
            className="w-full max-w-sm rounded-lg"
            loading="lazy"
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
          />
          {tGuideCaption && (
            <figcaption className="mt-1 text-xs text-[var(--dim)]">
              {tGuideCaption}
            </figcaption>
          )}
        </figure>
      )}
      <div className="flex flex-wrap items-center gap-2">
        {exigente && exigenteClip ? (
          <GuideAudioButton
            src={exigenteClip}
            label={`${uiText(lang, "escucharGuia")}: ${guide.nombre} exigente`}
          />
        ) : exigente ? (
          <GeminiGuideAudioButton
            text={geminiText}
            token={token}
            label={`${uiText(lang, "escucharGuia")}: ${guide.nombre} exigente`}
            guia={guia}
          />
        ) : guideClip ? (
          <GuideAudioButton
            src={guideClip}
            label={`${uiText(lang, "escucharGuia")}: ${guide.nombre}`}
          />
        ) : fixedTtsClip ? (
          <GuideAudioButton
            src={fixedTtsClip}
            label={`${uiText(lang, "escucharGuia")}: ${guide.nombre}`}
          />
        ) : (
          <GeminiGuideAudioButton
            text={geminiText}
            token={token}
            label={`${uiText(lang, "escucharGuia")}: ${guide.nombre}`}
            guia={guia}
          />
        )}
        <span className="text-sm text-[var(--dim)]">
          Tu guía te explica la técnica con su voz, sin leer.
        </span>
      </div>
      <ExerciseTimer
        spec={timerSpecFor(exercise, prescription)}
        guia={guia}
        token={token}
        techniqueClip={techniqueClip}
        techniqueText={exerciseSpeechText({
          name: tName,
          steps: tSteps,
          commonError: tError,
        })}
      />
      <p className="text-sm text-[var(--dim)]">
        <span className="font-semibold text-[var(--text)]">Trabaja:</span>{" "}
        {tMuscles}
      </p>
      {tPurposes.length > 0 && (
        <p className="text-sm text-[var(--dim)]">
          <span className="font-semibold text-[var(--text)]">Propósito:</span>{" "}
          {tPurposes.join(" · ")}
        </p>
      )}
      <ol className="list-decimal space-y-1 pl-5 text-sm">
        {tSteps.map((stepText, i) => (
          <li key={exercise.steps[i] ?? i}>{stepText}</li>
        ))}
      </ol>
      <p className="rounded-md bg-[var(--surface-alt)] px-3 py-2 text-sm">
        <span className="font-semibold">Error común: </span>
        {tError}
      </p>
      {exercise.source && (
        <p className="text-sm text-[var(--dim)]">
          <span className="font-semibold text-[var(--text)]">Fuente: </span>
          <a
            href={exercise.source.url}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2"
          >
            {exercise.source.label}
          </a>
        </p>
      )}
    </div>
  );
}

function ExerciseRow({
  exercise,
  prescription,
  guia,
  token,
  logSets = false,
}: {
  exercise: Exercise;
  prescription?: string;
  guia?: "marco" | "valeria";
  token?: string;
  // Registro de pesos por serie (mejora tipo Fition): solo en la
  // rutina de hoy, no en el catálogo de ejercicios.
  logSets?: boolean;
}) {
  const { lang } = useUi();
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[var(--border)] py-3 last:border-b-0">
      <button
        type="button"
        className="flex w-full items-center gap-3 text-left"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="min-w-0 flex-1">
          <span className="block font-semibold">{exercise.name}</span>
          <span className="block text-sm text-[var(--dim)]">
            {prescription ?? exercise.muscles}
          </span>
        </span>
        <span className="shrink-0 rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-bold text-[#16181d]">
          {open ? uiText(lang, "cerrarVideo") : uiText(lang, "verVideo")}
        </span>
      </button>
      {logSets && token && (
        <SetLogger
          token={token}
          exerciseId={exercise.id}
          exerciseName={exercise.name}
          prescription={prescription}
        />
      )}
      {open && (
        <div className="pt-3">
          <ExerciseDetail
            exercise={exercise}
            prescription={prescription}
            guia={guia}
            token={token}
          />
        </div>
      )}
    </div>
  );
}
function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-display text-3xl font-semibold tracking-wide uppercase">
      {children}
    </h2>
  );
}

function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-semibold">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-[var(--dim)]">{hint}</span>}
    </label>
  );
}

const inputCls =
  "w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2";

// Código QR de entrada ("Escanea para entrar"): dibuja la matriz del
// QR como SVG, con su zona de silencio en blanco para que escanee
// bien. Se usa en la dieta digital y en el panel del nutriólogo.
function QrImage({
  username,
  code,
  size = 180,
}: {
  username: string;
  code: string;
  size?: number;
}) {
  const modules = useMemo(
    () => qrModules(qrLoginUrl(username, code)),
    [username, code],
  );
  const n = modules.length;
  const quiet = 2; // módulos de silencio alrededor
  const total = n + quiet * 2;
  const m = size / total;
  const rects: ReactNode[] = [];
  for (let r = 0; r < n; r++) {
    const row = modules[r];
    if (!row) continue;
    for (let c = 0; c < n; c++) {
      if (!row[c]) continue;
      rects.push(
        <rect
          key={`${r}-${c}`}
          x={(c + quiet) * m}
          y={(r + quiet) * m}
          width={m + 0.1}
          height={m + 0.1}
          fill="#111"
        />,
      );
    }
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={`Código QR para entrar a la app como ${username}`}
      className="rounded-lg bg-white p-1"
    >
      <rect width={size} height={size} fill="#fff" />
      {rects}
    </svg>
  );
}

// Una foto o logo a membrete JPEG: se achica a 1000 px de ancho como
// mucho y se pasa a JPEG (calidad 0.85) para que pese poco en la base
// y entre en el PDF. Si no se puede convertir, se rechaza.
async function fileToLetterheadJpeg(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("No se pudo leer esa imagen."));
      el.src = url;
    });
    const maxW = 1000;
    const scale = Math.min(1, maxW / img.naturalWidth);
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("No se pudo preparar la imagen.");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
    if (!dataUrl.startsWith("data:image/jpeg;base64,")) {
      throw new Error("No se pudo convertir la imagen a JPG.");
    }
    return dataUrl;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/* ------------------------------ Entrada ------------------------------ */

// La puerta de la página. Quien todavía no tiene usuario entra con el
// código o folio de pago que se le envía a su correo: sin ese código no
// hay acceso, y al escribirlo empieza su prueba gratuita de 24 horas.
// Quien ya creó su usuario (y el creador y las cuentas gratis de por
// vida) entra con su nombre de usuario y contraseña, sin código.
function LandingView({
  onAuthed,
  onGuest,
}: {
  onAuthed: (session: LocalSession, membership: Membership) => void;
  onGuest: (session: GuestSession, guest: GuestState) => void;
}) {
  const [mode, setMode] = useState<"codigo" | "entrar" | "nutriologo" | "entrenador">("codigo");
  const online = useOnlineStatus();
  const { country } = useUi();
  // Oferta para nuevos usuarios (la prende o apaga el creador desde su
  // panel): prendida, el nuevo usuario paga $99 los primeros 2 meses.
  const [offerOn, setOfferOn] = useState<boolean | null>(null);
  useEffect(() => {
    api
      .getPublicPricing()
      .then((r) => setOfferOn(r.newUserOffer))
      .catch(() => {});
  }, []);

  // Flujo del código por correo.
  const [email, setEmail] = useState("");
  const [codeSent, setCodeSent] = useState(false);
  const [hasAccount, setHasAccount] = useState(false);
  const [code, setCode] = useState("");
  const [codeError, setCodeError] = useState<string | null>(null);

  // Flujo de usuario y contraseña.
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [usernameError, setUsernameError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Flujo del registro de nutriólogo: se registra con su cédula
  // profesional (se verifica contra el Registro Nacional de
  // Profesionistas de la SEP) y el creador aprueba su registro. Sin
  // cédula verificada y sin aprobación, su panel no se abre.
  const [nutName, setNutName] = useState("");
  const [nutEmail, setNutEmail] = useState("");
  const [nutCedula, setNutCedula] = useState("");
  const [nutUsername, setNutUsername] = useState("");
  const [nutPassword, setNutPassword] = useState("");
  // Acceso directo de la nutrióloga autorizada: solo nombre y
  // correo, sin contraseña ni código.
  const [fastUsername, setFastUsername] = useState("");
  const [fastEmail, setFastEmail] = useState("");

  async function submitNutritionistFast(e: FormEvent) {
    e.preventDefault();
    if (fastUsername.trim().length < 3 || !fastEmail.includes("@")) {
      setError("Escribe tu nombre y tu correo.");
      return;
    }
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      const res = await api.nutritionistAccessByCode({
        username: fastUsername.trim(),
        email: fastEmail.trim(),
      });
      setNotice(res.message);
      const session = await api.getSession({ token: res.token });
      if (session.membership) {
        onAuthed(
          { token: res.token, username: res.username },
          session.membership as unknown as Membership,
        );
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo entrar. Inténtalo de nuevo.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function submitNutritionist(e: FormEvent) {
    e.preventDefault();
    if (nutName.trim().length < 5) {
      setError("Escribe tu nombre completo.");
      return;
    }
    if (!/^\d{6,8}$/.test(nutCedula.trim())) {
      setError("La cédula son 7 u 8 dígitos, sin letras ni guiones. Si el creador te autorizó, escribe tu código de acceso de 6 dígitos.");
      return;
    }
    if (nutUsername.trim().length < 3 || nutPassword.length < 6) {
      setError("Elige un usuario y una contraseña de al menos 6 caracteres.");
      return;
    }
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      const res = await api.registerNutritionist({
        username: nutUsername.trim(),
        password: nutPassword,
        name: nutName.trim(),
        email: nutEmail.trim(),
        cedula: nutCedula.trim(),
      });
      setNotice(res.message);
      const session = await api.getSession({ token: res.token });
      if (session.membership) {
        onAuthed(
          { token: res.token, username: res.username },
          session.membership as unknown as Membership,
        );
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo registrar tu solicitud. Inténtalo de nuevo.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function submitEmail(e: FormEvent) {
    e.preventDefault();
    if (email.trim() === "") {
      setError("Escribe tu correo electrónico.");
      return;
    }
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      const res = await api.requestAccessCode({ email: email.trim() });
      setCodeSent(true);
      setHasAccount(res.hasAccount);
      setNotice(
        res.hasAccount
          ? "Este correo ya tiene usuario: entra con tu nombre y tu contraseña. O escribe el código para ver tu acceso."
          : "Código enviado: revisa tu correo (también el spam) y escribe el código de 6 dígitos en los próximos 30 minutos. Ahí empieza tu prueba gratis de 24 horas.",
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo enviar el código. Inténtalo de nuevo.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function submitCode(e: FormEvent) {
    e.preventDefault();
    if (code.trim() === "") {
      setCodeError("Escribe el código de 6 dígitos que llegó a tu correo.");
      return;
    }
    setCodeError(null);
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      const res = await api.redeemAccessCode({
        email: email.trim(),
        code: code.trim(),
      });
      onGuest({ email: email.trim().toLowerCase(), guestToken: res.guestToken }, res.guest);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo entrar con ese código. Inténtalo de nuevo.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function submitLogin(e: FormEvent) {
    e.preventDefault();
    let ok = true;
    if (username.trim() === "") {
      setUsernameError("Escribe tu nombre de usuario.");
      ok = false;
    } else {
      setUsernameError(null);
    }
    if (password === "") {
      setPasswordError("Escribe tu contraseña.");
      ok = false;
    } else {
      setPasswordError(null);
    }
    if (!ok) return;
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      const res = await api.login({ username: username.trim(), password });
      onAuthed({ token: res.token, username: res.username }, res.membership);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo entrar. Inténtalo de nuevo.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md px-4 pt-8 pb-16">
      <div className="relative overflow-hidden rounded-xl">
        <img
          src={gymImg}
          alt="Persona haciendo remo con mancuernas en un gimnasio"
          className="h-64 w-full object-cover"
        />
        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/75 via-black/25 to-transparent p-5">
          <span className="mb-2 self-start rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-bold tracking-wide text-[#16181d] uppercase">
            Prueba 24 h gratis
          </span>
          <h1 className="font-display text-4xl leading-none font-bold text-white uppercase">
            Ejercicio y Nutrición
          </h1>
          <p className="mt-1 text-white/90">
            Tu evaluación, tu rutina y tu dieta, según tu meta.
          </p>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="flex items-start gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-[13px] leading-snug font-semibold">
          <svg viewBox="0 0 24 24" fill="none" stroke="var(--accent-ink)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" width="18" height="18" className="mt-0.5 h-[18px] w-[18px] shrink-0"><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l2.5 2.5M16.5 16.5L19 19M19 5l-2.5 2.5M7.5 16.5L5 19"/></svg>
          Rutina personalizada para gym y casa
        </div>
        <div className="flex items-start gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-[13px] leading-snug font-semibold">
          <svg viewBox="0 0 24 24" fill="none" stroke="var(--accent-ink)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" width="18" height="18" className="mt-0.5 h-[18px] w-[18px] shrink-0"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5v13z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>
          Dieta en PDF según tu IMC
        </div>
        <div className="flex items-start gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-[13px] leading-snug font-semibold">
          <svg viewBox="0 0 24 24" fill="none" stroke="var(--accent-ink)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" width="18" height="18" className="mt-0.5 h-[18px] w-[18px] shrink-0"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M10 9l5 3-5 3V9z"/></svg>
          Videos reales de cada ejercicio
        </div>
        <div className="flex items-start gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-[13px] leading-snug font-semibold">
          <svg viewBox="0 0 24 24" fill="none" stroke="var(--accent-ink)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" width="18" height="18" className="mt-0.5 h-[18px] w-[18px] shrink-0"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1" fill="var(--accent-ink)"/></svg>
          Metas con guía y temporizador
        </div>
      </div>

      <div className="mt-3 rounded-xl bg-[#16181d] p-4">
        <p className="font-display text-xl font-bold tracking-wide text-[var(--accent)] uppercase">
          Si te pasa esto, aquí se resuelve
        </p>
        <div className="mt-1 divide-y divide-white/15 text-sm leading-snug text-white">
          <p className="py-1.5"><strong className="text-[var(--accent)]">¿Sin tiempo?</strong> Entrena en casa, a tu hora.</p>
          <p className="py-1.5"><strong className="text-[var(--accent)]">¿Sin internet?</strong> Los videos guardados en la app sí se ven. Los de YouTube necesitan conexión.</p>
          <p className="py-1.5"><strong className="text-[var(--accent)]">¿Sin saber qué comer?</strong> Dieta lista según tus metas.</p>
          <p className="py-1.5"><strong className="text-[var(--accent)]">¿Sin saber por dónde empezar?</strong> Te evaluamos y te guiamos paso a paso.</p>
        </div>
      </div>

      <div className="mt-5">
        <PaisIdiomaSelector />
        {country.code !== "MX" && (
          <p className="mt-2 text-sm text-[var(--dim)]">
            Precio para {country.name}:{" "}
            {offerOn === true ? (
              <>
                por ser nuevo usuario pagas{" "}
                <strong className="text-[var(--text)]">
                  {country.newUserPriceLabel} al mes
                </strong>{" "}
                los primeros 2 meses; desde el tercer mes,{" "}
                <strong className="text-[var(--text)]">
                  {country.priceLabel} al mes
                </strong>
              </>
            ) : (
              <strong className="text-[var(--text)]">
                {country.priceLabel} al mes
              </strong>
            )}{" "}
            (ya incluye la comisión del pago internacional, para que el
            cobro llegue completo). Ya dentro pagas con tarjeta por
            Stripe o por transferencia internacional.
          </p>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
        <p className="font-display text-3xl leading-none font-bold">
          {offerOn === true ? country.newUserPriceLabel : country.priceLabel}
          <span className="font-sans text-base font-semibold"> /mes</span>
        </p>
        <p className="text-right text-[13px] leading-snug text-[var(--dim)]">
          Prueba 24 h gratis.
          <br />
          {country.code === "MX"
            ? "Pago por transferencia a la CLABE o con tarjeta."
            : "Paga con tarjeta por Stripe o transferencia internacional."}
        </p>
      </div>
      {offerOn === true && (
        <p className="mt-2 rounded-lg bg-[var(--surface-alt)] px-3 py-2 text-sm font-semibold">
          Tus primeros 2 meses como nuevo usuario. Después,{" "}
          {country.priceLabel} al mes desde el tercer mes.
        </p>
      )}

      <div
        className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4"
        role="group"
        aria-label="Cómo quieres entrar"
      >
        <button
          type="button"
          aria-pressed={mode === "codigo"}
          onClick={() => setMode("codigo")}
          className={`font-display rounded-lg py-2 text-lg font-bold tracking-wide uppercase ${
            mode === "codigo"
              ? "bg-[var(--text)] text-[var(--bg)]"
              : "bg-[var(--surface-alt)]"
          }`}
        >
          Empezar mi prueba
        </button>
        <button
          type="button"
          aria-pressed={mode === "entrar"}
          onClick={() => setMode("entrar")}
          className={`font-display rounded-lg py-2 text-lg font-bold tracking-wide uppercase ${
            mode === "entrar"
              ? "bg-[var(--text)] text-[var(--bg)]"
              : "bg-[var(--surface-alt)]"
          }`}
        >
          Ya tengo usuario
        </button>
        <button
          type="button"
          aria-pressed={mode === "nutriologo"}
          onClick={() => setMode("nutriologo")}
          className={`font-display rounded-lg py-2 text-lg font-bold tracking-wide uppercase ${
            mode === "nutriologo"
              ? "bg-[var(--text)] text-[var(--bg)]"
              : "bg-[var(--surface-alt)]"
          }`}
        >
          Soy nutriólogo
        </button>
        <button
          type="button"
          aria-pressed={mode === "entrenador"}
          onClick={() => setMode("entrenador")}
          className={`font-display rounded-lg py-2 text-lg font-bold tracking-wide uppercase ${
            mode === "entrenador"
              ? "bg-[var(--text)] text-[var(--bg)]"
              : "bg-[var(--surface-alt)]"
          }`}
        >
          Soy entrenador
        </button>
      </div>

      {!online && (
        <p role="status" className="mt-4 rounded-lg bg-[var(--surface-alt)] px-4 py-2.5 text-sm font-semibold">
          Estás sin internet: necesitas conexión para entrar. Si ya entraste antes, tu sesión se abre sola cuando vuelva.
        </p>
      )}

      {mode === "codigo" && (
        <div className="mt-5">
          <details className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-3">
            <summary className="cursor-pointer font-bold">¿Cómo funciona?</summary>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-[var(--dim)]">
              <li>
                <strong className="text-[var(--text)]">Escribe tu correo</strong>{" "}
                y recibe tu código de acceso.
              </li>
              <li>
                <strong className="text-[var(--text)]">Prueba 24 horas gratis:</strong>{" "}
                pones tus datos, eliges tu meta y se arman tu rutina y tu dieta.
              </li>
              <li>
                {offerOn === true ? (
                  <>
                    <strong className="text-[var(--text)]">
                      Ya dentro, pagas {country.newUserPriceLabel} al mes tus
                      primeros 2 meses
                    </strong>{" "}
                    por transferencia a la CLABE y la app detecta tu pago sola, sin que reportes nada. Después, {country.priceLabel} al mes desde el tercer mes.
                  </>
                ) : (
                  <>
                    <strong className="text-[var(--text)]">Ya dentro, pagas {country.priceLabel} al mes</strong>{" "}
                    por transferencia a la CLABE y la app detecta tu pago sola, sin que reportes nada.
                  </>
                )}
              </li>
            </ol>
          </details>
          <form onSubmit={submitEmail} className="mt-4 space-y-4">
            <Field label="Tu correo electrónico">
              <input
                {...FIELDS.requestAccessCode.email}
                type="email"
                className={inputCls}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nombre@correo.com"
                autoComplete="email"
              />
            </Field>
            <button
              type="submit"
              disabled={busy || !online}
              className="font-display w-full rounded-lg bg-[var(--accent)] py-3 text-2xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
            >
              {busy && !codeSent ? "Enviando…" : codeSent ? "Enviar otro código de acceso" : "Enviar mi código de acceso"}
            </button>
            <p className="text-center text-[13px] text-[var(--dim)]">
              Te llega un código de 6 dígitos. Al escribirlo empieza tu prueba gratis de 24 horas.
            </p>
          </form>

          {codeSent && (
            <form onSubmit={submitCode} className="mt-5 space-y-4 border-t border-[var(--border)] pt-5">
              <Field
                label="Código de 6 dígitos de tu correo"
                hint="Al escribirlo empieza tu prueba gratis de 24 horas."
              >
                <input
                  {...FIELDS.redeemAccessCode.code}
                  inputMode="numeric"
                  className={inputCls}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="000000"
                  autoComplete="one-time-code"
                />
              </Field>
              {codeError && (
                <span role="alert" className="block text-sm font-semibold text-[var(--accent-2)]">
                  {codeError}
                </span>
              )}
              <button
                type="submit"
                disabled={busy || !online}
                className="font-display w-full rounded-lg bg-[var(--text)] py-3 text-2xl font-bold tracking-wide text-[var(--bg)] uppercase disabled:opacity-60"
              >
                {busy ? "Un momento…" : "Entrar y empezar mi prueba"}
              </button>
              {hasAccount && (
                <p className="text-sm text-[var(--dim)]">
                  Este correo ya tiene usuario: si prefieres, entra con tu nombre de usuario y contraseña en «Ya tengo usuario».
                </p>
              )}
            </form>
          )}
        </div>
      )}

      {mode === "entrar" && (
        <form onSubmit={submitLogin} className="mt-5 space-y-4">
          <Field label="Nombre de usuario">
            <input
              {...FIELDS.login.username}
              className={inputCls}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="ejemplo: salvador.mg"
              autoComplete="username"
              autoCapitalize="none"
            />
            {usernameError && (
              <span role="alert" className="mt-1 block text-sm font-semibold text-[var(--accent-2)]">
                {usernameError}
              </span>
            )}
          </Field>
          <Field label="Contraseña">
            <input
              {...FIELDS.login.password}
              type="password"
              className={inputCls}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Tu contraseña"
              autoComplete="current-password"
            />
            {passwordError && (
              <span role="alert" className="mt-1 block text-sm font-semibold text-[var(--accent-2)]">
                {passwordError}
              </span>
            )}
          </Field>
          <button
            type="submit"
            disabled={busy || !online}
            className="font-display w-full rounded-lg bg-[var(--accent)] py-3 text-2xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
          >
            {busy ? "Un momento…" : "Entrar"}
          </button>
          <p className="text-sm text-[var(--dim)]">
            ¿Aún no tienes usuario? Entra con el código de tu correo en «Empezar mi prueba». Ya dentro, con tu pago confirmado, creas tu usuario.
          </p>
        </form>
      )}

      {mode === "entrenador" && (
        <TrainerRegisterForm
          busy={busy}
          online={online}
          onError={(msg) => {
            setError(msg);
            setNotice(null);
          }}
          onRegistered={async (token, username, message) => {
            setError(null);
            setNotice(message);
            try {
              const session = await api.getSession({ token });
              if (session.membership) {
                onAuthed(
                  { token, username },
                  session.membership as unknown as Membership,
                );
              }
            } catch {
              setError("Tu registro quedó guardado. Entra en «Ya tengo usuario».");
            }
          }}
        />
      )}

      {mode === "nutriologo" && (
        <>
        <form onSubmit={submitNutritionistFast} className="mt-5 space-y-4 rounded-xl border border-[var(--border)] p-4">
          <p className="text-sm">
            <strong>¿El creador te autorizó?</strong> Entra directo: solo tu nombre y tu correo, sin contraseña ni código.
          </p>
          <Field label="Nombre de usuario">
            <input
              className={inputCls}
              value={fastUsername}
              onChange={(e) => setFastUsername(e.target.value)}
              placeholder="Ejemplo: fernanda.nut"
              autoComplete="username"
              autoCapitalize="none"
            />
          </Field>
          <Field label="Tu correo electrónico">
            <input
              type="email"
              className={inputCls}
              value={fastEmail}
              onChange={(e) => setFastEmail(e.target.value)}
              placeholder="nombre@correo.com"
              autoComplete="email"
            />
          </Field>
          <button
            type="submit"
            disabled={busy || !online}
            className="font-display w-full rounded-lg bg-[var(--accent)] py-3 text-2xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
          >
            {busy ? "Un momento…" : "Entrar directo"}
          </button>
        </form>
        <form onSubmit={submitNutritionist} className="mt-5 space-y-4">
          <p className="text-sm text-[var(--dim)]">
            ¿Eres nutriólogo? Regístrate con tu cédula: se verifica sola en la SEP y tu panel se abre al instante con tu código, sin aprobación de nadie. Con tu panel sigues a tus pacientes y les haces su dieta.
          </p>
          <Field label="Tu nombre completo">
            <input
              className={inputCls}
              value={nutName}
              onChange={(e) => setNutName(e.target.value)}
              placeholder="Ejemplo: Fernanda Tovar"
              autoComplete="name"
            />
          </Field>
          <Field label="Tu correo electrónico">
            <input
              type="email"
              className={inputCls}
              value={nutEmail}
              onChange={(e) => setNutEmail(e.target.value)}
              placeholder="nombre@correo.com"
              autoComplete="email"
            />
          </Field>
          <Field
            label="Tu cédula profesional o tu código de acceso"
            hint="La cédula se verifica en el Registro Nacional de Profesionistas de la SEP. Si el creador te autorizó, escribe en su lugar tu código de acceso de 6 dígitos, el que llegó a tu correo."
          >
            <input
              className={inputCls}
              value={nutCedula}
              onChange={(e) => setNutCedula(e.target.value.replace(/\D/g, ""))}
              placeholder="Cédula de 7 u 8 dígitos, o código de 6"
              inputMode="numeric"
              autoComplete="off"
            />
          </Field>
          <Field label="Nombre de usuario para entrar">
            <input
              className={inputCls}
              value={nutUsername}
              onChange={(e) => setNutUsername(e.target.value)}
              placeholder="Ejemplo: fernanda.nut"
              autoComplete="username"
              autoCapitalize="none"
            />
          </Field>
          <Field label="Contraseña">
            <input
              type="password"
              className={inputCls}
              value={nutPassword}
              onChange={(e) => setNutPassword(e.target.value)}
              placeholder="Al menos 6 caracteres"
              autoComplete="new-password"
            />
          </Field>
          <button
            type="submit"
            disabled={busy || !online}
            className="font-display w-full rounded-lg bg-[var(--accent)] py-3 text-2xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
          >
            {busy ? "Un momento…" : "Registrarme como nutriólogo"}
          </button>
          <p className="text-sm text-[var(--dim)]">
            Tu cédula se verifica sola en el Registro Nacional de Profesionistas y tu panel se activa automáticamente. Si ya te registraste, entra en «Ya tengo usuario».
          </p>
        </form>
        </>
      )}

      {notice && (
        <p role="status" className="mt-4 font-semibold">
          {notice}
        </p>
      )}
      {error && (
        <p role="alert" className="mt-4 font-semibold text-[var(--accent-2)]">
          {error}
        </p>
      )}
      <p className="mt-4 text-sm text-[var(--dim)]">
        {offerOn === true ? (
          <>
            La membresía cuesta {country.newUserPriceLabel} al mes tus primeros 2 meses; después,{" "}
            {country.priceLabel} al mes desde el tercer mes
          </>
        ) : (
          <>La membresía cuesta {country.priceLabel} al mes</>
        )}. Se paga por transferencia a la CLABE y se activa por 30 días en cuanto se confirma el pago.
      </p>
      <div className="mt-4">
        <InstallAppButton variant="entrada" />
      </div>
    </div>
  );
}

/* --------------------------- Tarjeta de membresía --------------------------- */

// Lo que ve una cuenta sin membresía activa: los datos de cobro, el
// botón «Comprobar mi pago» (corre la detección en ese momento, desde
// la notificación real del banco) y, solo cuando el pago ya está
// confirmado, el respaldo del código por correo. No hay reporte manual
// de pago. Sin pago activo no hay acceso, ni siquiera sin internet: el
// acceso sin conexión solo funciona mientras la membresía esté activa
// y pagada.
function MembershipView({
  session,
  membership,
  onMembership,
  onLogout,
  renewal,
  onClose,
}: {
  session: LocalSession;
  membership: NonNullable<Membership>;
  onMembership: (m: Membership) => void;
  onLogout: () => void;
  renewal?: boolean;
  onClose?: () => void;
}) {
  const online = useOnlineStatus();
  const { country } = useUi();
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  // Sesión de pago con tarjeta creada: su clientSecret monta el
  // formulario DENTRO de la app, sin salir a otra página.
  const [embeddedClientSecret, setEmbeddedClientSecret] = useState<
    string | null
  >(null);

  // El botón de pedir el código de respaldo SOLO aparece cuando el
  // pago ya está confirmado y reflejado: antes de eso no se ofrece,
  // para que nadie intente confirmar un pago que no se ha reflejado.
  const confirmed = membership.paymentStatus === "confirmado";

  // Lo que le toca pagar ahora a esta persona: $99 si va en sus
  // primeros 2 meses con la oferta prendida, $119 en lo demás.
  const expectedMxn = Number(membership.expectedPriceMxn ?? 119);
  const isNewUserPrice =
    membership.newUserOffer === true && expectedMxn === 99;
  const payPrice = priceFor(country, isNewUserPrice);

  async function run(key: string, fn: () => Promise<void>) {
    setBusy(key);
    setError(null);
    setNotice(null);
    try {
      await fn();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo completar. Inténtalo de nuevo.",
      );
    } finally {
      setBusy(null);
    }
  }

  const submitCardIntl = (cardEmail: string) => {
    if (cardEmail === "") {
      setError("Escribe el correo de tu pago.");
      return;
    }
    void run("card", async () => {
      const res = await api.requestCardPayment({
        token: session.token,
        email: cardEmail,
        country: country.name,
        currency: country.currency,
        amount: payPrice.price,
      });
      onMembership(res.membership);
      if (typeof res.clientSecret === "string" && res.clientSecret !== "") {
        // El formulario de tarjeta se abre aquí mismo, en la app.
        setEmbeddedClientSecret(res.clientSecret);
        setNotice(
          "Escribe tu tarjeta aquí mismo, en la app. En cuanto Stripe confirme tu pago, tu membresía se activa sola por 30 días. Después se cobra solo cada mes con tu tarjeta; puedes cancelarlo cuando quieras.",
        );
        return;
      }
      setError("No se pudo abrir el formulario de pago. Inténtalo de nuevo.");
    });
  };

  const submitCancelSubscription = () =>
    void run("cancel-sub", async () => {
      const res = await api.cancelStripeSubscription({
        token: session.token,
      });
      onMembership(res.membership);
      setNotice(
        "Listo: ya no se te vuelve a cobrar. Tu acceso sigue hasta la fecha que tienes.",
      );
    });

  const submitRecheck = () =>
    void run("recheck", async () => {
      const res = await api.recheckPayment({ token: session.token });
      onMembership(res.membership);
      setNotice(
        "Comprobando tu pago. Si ya pagaste y aún no se detecta, espera unos minutos y vuelve a comprobar. No tienes que reportar nada.",
      );
    });

  const submitCodeRequest = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim() === "") {
      setError("Escribe el correo al que llegue el código.");
      return;
    }
    void run("code-request", async () => {
      const res = await api.requestPaymentCode({
        token: session.token,
        email: email.trim(),
      });
      onMembership(res.membership);
      setNotice(
        "El código va a tu correo: revisa también el spam y escríbelo en los próximos 30 minutos.",
      );
    });
  };

  const submitCode = (e: FormEvent) => {
    e.preventDefault();
    if (code.trim() === "") {
      setError("Escribe el código de 6 dígitos que llegó a tu correo.");
      return;
    }
    void run("code-confirm", async () => {
      const res = await api.confirmPaymentCode({
        token: session.token,
        code: code.trim(),
      });
      onMembership(res.membership);
    });
  };

  return (
    <div className="mx-auto w-full max-w-md px-4 pt-6 pb-16">
      <div className="flex flex-wrap items-center gap-2 pt-safe-or-3 text-sm">
        <span className="rounded-full bg-[var(--surface-alt)] px-3 py-2">
          Cuenta: <strong>{session.username}</strong>
        </span>
        {renewal && onClose && (
          <button
            type="button"
            onClick={onClose}
            className="px-2 py-2 font-semibold text-[var(--dim)] underline"
          >
            Volver a la app
          </button>
        )}
        <button
          type="button"
          onClick={onLogout}
          className="ml-auto px-2 py-2 font-semibold text-[var(--dim)] underline"
        >
          Cerrar sesión
        </button>
      </div>

      <div className="mt-5 rounded-xl bg-[var(--surface)] p-5">
        <h1 className="font-display text-3xl leading-none font-bold tracking-wide uppercase">
          {renewal ? "Renueva tu membresía" : "Membresía"}
        </h1>
        {renewal && membership.activeUntil && (
          <p role="status" className="mt-3 rounded-lg bg-[var(--surface-alt)] px-4 py-2.5 text-sm font-semibold">
            Tu membresía sigue activa hasta el{" "}
            {new Date(membership.activeUntil).toLocaleDateString("es-MX", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
            . Si pagas ahora, los 30 días se suman a tu periodo actual en cuanto se detecte tu pago. No pierdes ni un día de acceso.
          </p>
        )}
        <p className="mt-2">
          <strong className="text-xl">
            {payPrice.label} al mes
          </strong>{" "}
          — tu evaluación, tu rutina con videos, tu dieta y tu progreso. La app funciona sin internet mientras tu membresía esté activa (los videos de YouTube sí necesitan conexión).
        </p>
        {isNewUserPrice && (
          <p className="mt-2 rounded-lg bg-[var(--surface-alt)] px-3 py-2 text-sm font-semibold">
            Precio de nuevo usuario: pagas {payPrice.label} este mes y el
            próximo; desde el tercer mes, {country.priceLabel} al mes.
          </p>
        )}

        {!online && !membership.active && (
          <p role="status" className="mt-4 rounded-lg bg-[var(--surface-alt)] px-4 py-2.5 text-sm font-semibold">
            Estás sin internet y tu membresía no está activa. Sin internet solo entras con la membresía activa y pagada. Conéctate para pagar o comprobar tu pago.
          </p>
        )}

        {membership.paymentStatus === "en_revision" && (
          <div className="mt-4 rounded-lg bg-[var(--surface-alt)] px-4 py-3">
            <p className="font-semibold">Tu pago está en comprobación.</p>
            <p className="mt-1 text-sm">
              Buscamos la confirmación real de tu pago (el aviso del banco o el registro de Stripe, según cómo pagaste). En cuanto aparezca, tu membresía se activa sola por 30 días. No tienes que hacer nada más.
            </p>
            <button
              type="button"
              disabled={busy !== null || !online}
              onClick={submitRecheck}
              className="font-display mt-3 rounded-lg bg-[var(--text)] px-4 py-2 text-lg font-bold tracking-wide text-[var(--bg)] uppercase disabled:opacity-60"
            >
              {busy === "recheck" ? "Comprobando…" : "Comprobar mi pago"}
            </button>
          </div>
        )}

        {membership.paymentStatus === "no_encontrado" && (
          <div className="mt-4 rounded-lg bg-[var(--surface-alt)] px-4 py-3">
            <p className="font-semibold">
              Todavía no aparece la notificación de tu pago.
            </p>
            <p className="mt-1 text-sm">
              Revisamos el correo y los mensajes: el aviso del banco no apareció. Si pagaste hace poco, espera unos minutos y vuelve a comprobar. en cuanto tu pago se refleje, tu acceso se activa solo.
              {membership.paymentDetail
                ? ` Detalle: ${membership.paymentDetail}`
                : ""}
            </p>
            <button
              type="button"
              disabled={busy !== null || !online}
              onClick={submitRecheck}
              className="font-display mt-3 rounded-lg bg-[var(--text)] px-4 py-2 text-lg font-bold tracking-wide text-[var(--bg)] uppercase disabled:opacity-60"
            >
              {busy === "recheck" ? "Comprobando…" : "Comprobar mi pago"}
            </button>
          </div>
        )}

        {membership.paymentStatus === "" && (
          <div className="mt-3">
            <p className="text-sm text-[var(--dim)]">
              Haz tu transferencia a la CLABE. No tienes que reportar nada: el servidor detecta tu pago solo, desde el aviso real del banco, y tu acceso se activa por 30 días en cuanto se detecte. Tú solo ves tu estado.
            </p>
            <button
              type="button"
              disabled={busy !== null || !online}
              onClick={submitRecheck}
              className="font-display mt-3 rounded-lg bg-[var(--text)] px-4 py-2 text-lg font-bold tracking-wide text-[var(--bg)] uppercase disabled:opacity-60"
            >
              {busy === "recheck" ? "Comprobando…" : "Comprobar mi pago"}
            </button>
          </div>
        )}

        <PaymentStatusBlock
          status={membership.paymentStatus}
          method={membership.paymentMethod}
          amount={membership.paymentAmount}
          reportedAt={membership.paymentReportedAt}
          detail={membership.paymentDetail}
        />

        {country.code === "MX" ? (
          <>
            <div className="mt-4 space-y-2 rounded-lg bg-[var(--surface-alt)] px-4 py-3 text-sm">
              <p>
                <strong>
                  Por transferencia:{" "}
                  {isNewUserPrice === true
                    ? `${payPrice.label} al mes tus primeros 2 meses; ${country.priceLabel} al mes desde el tercer mes`
                    : `${payPrice.label} al mes`}
                  .
                </strong>
              </p>
              <p>
                <strong>Transferencia</strong> a la CLABE:{" "}
                <strong className="tracking-wide">
                  {membership.paymentClabe || "—"}
                </strong>
                <CopyClabeButton clabe={membership.paymentClabe || ""} />
              </p>
              <p className="font-semibold">
                Al pagar, escribe en el concepto de la transferencia solo la palabra ejercicio o nutrición. Así el servidor detecta tu pago solo, sin que reportes nada.
              </p>
              <p>
                ¿Dudas con tu pago? Escríbeme por WhatsApp:{" "}
                <a href={CAFE_WHATSAPP_URL} target="_blank" rel="noreferrer" className="font-bold underline">
                  998 183 8125
                </a>
              </p>
            </div>
            {!CARD_PAYMENTS_PAUSED && (
              <MxCardBox
                initialEmail=""
                emailEditable
                busy={busy}
                onCard={submitCardIntl}
                isNewUserPrice={isNewUserPrice}
                embeddedClientSecret={embeddedClientSecret}
                onEmbeddedClose={() => setEmbeddedClientSecret(null)}
              />
            )}
          </>
        ) : (
          <IntlPaymentPanel
            clabe={membership.paymentClabe}
            initialEmail=""
            emailEditable
            busy={busy}
            onCard={submitCardIntl}
            payLabel={payPrice.label}
            isNewUserPrice={isNewUserPrice}
            payMxn={expectedMxn}
            embeddedClientSecret={embeddedClientSecret}
            onEmbeddedClose={() => setEmbeddedClientSecret(null)}
          />
        )}

        {membership.subscriptionActive && (
          <div className="mt-4 rounded-lg border border-[var(--border)] px-4 py-3">
            {membership.subscriptionCancelAtPeriodEnd ? (
              <p className="text-sm">
                <strong>Ya cancelaste el cobro automático.</strong> Tu acceso
                sigue hasta{" "}
                {membership.activeUntil
                  ? new Date(membership.activeUntil).toLocaleDateString("es-MX")
                  : "su fecha"}{" "}
                y no se te vuelve a cobrar.
              </p>
            ) : (
              <>
                <p className="text-sm">
                  <strong>Cobro automático activo:</strong> cada mes se cobra
                  solo con tu tarjeta, no tienes que escribirla otra vez.
                </p>
                <button
                  type="button"
                  disabled={busy !== null || !online}
                  onClick={submitCancelSubscription}
                  className="mt-3 w-full rounded-lg border border-[var(--border)] py-2.5 text-lg font-bold disabled:opacity-60"
                >
                  {busy === "cancel-sub"
                    ? "Cancelando…"
                    : "Cancelar cobro automático"}
                </button>
              </>
            )}
          </div>
        )}

        {confirmed && (
          <div className="mt-6 border-t border-[var(--border)] pt-4">
            <h2 className="font-display text-xl font-bold tracking-wide uppercase">
              Respaldo: código por correo
            </h2>
            <p className="mt-1 text-sm text-[var(--dim)]">
              Este código solo se envía cuando tu pago ya está confirmado, nunca antes. Si tu pago ya se confirmó y tu acceso no se abrió, pide el código a tu correo y escríbelo aquí.
            </p>
            <form onSubmit={submitCodeRequest} className="mt-3 space-y-3">
              <Field label="Tu correo">
                <input
                  {...FIELDS.requestPaymentCode.email}
                  type="email"
                  className={inputCls}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nombre@correo.com"
                  autoComplete="email"
                />
              </Field>
              <button
                type="submit"
                disabled={busy !== null || !online}
                className="font-display w-full rounded-lg bg-[var(--surface-alt)] py-2.5 text-xl font-bold tracking-wide uppercase disabled:opacity-60"
              >
                {busy === "code-request"
                  ? "Enviando…"
                  : membership.paymentCodeSentAt
                    ? "Enviar otro código"
                    : "Enviar código a mi correo"}
              </button>
            </form>
            {membership.paymentCodeSentAt && (
              <form onSubmit={submitCode} className="mt-4 space-y-3">
                <Field
                  label="Código de 6 dígitos"
                  hint={`Enviado a ${membership.paymentEmail || "tu correo"}: vence en 30 minutos.`}
                >
                  <input
                    {...FIELDS.confirmPaymentCode.code}
                    inputMode="numeric"
                    className={inputCls}
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="000000"
                    autoComplete="one-time-code"
                  />
                </Field>
                <button
                  type="submit"
                  disabled={busy !== null || !online}
                  className="font-display w-full rounded-lg bg-[var(--accent)] py-2.5 text-xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
                >
                  {busy === "code-confirm" ? "Confirmando…" : "Confirmar código"}
                </button>
              </form>
            )}
          </div>
        )}

        {notice && (
          <p role="status" className="mt-4 font-semibold">
            {notice}
          </p>
        )}
        {error && (
          <p role="alert" className="mt-4 font-semibold text-[var(--accent-2)]">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

/* ----------------- Cuentas gratis de por vida (el creador) ----------------- */

// Solo en la cuenta del creador: la lista de las demás cuentas para
// marcar cuál entra gratis de por vida (la de Chaparrita, cuando se
// registre). Marcarla no le pide pago nunca; desmarcarla le vuelve a
// aplicar la membresía de $119 al mes.
function OwnerFreePanel({ token }: { token: string }) {
  const [accounts, setAccounts] = useState<
    { username: string; freeForever: boolean }[] | null
  >(null);
  const [emails, setEmails] = useState<
    { email: string; freeForever: boolean }[]
  >([]);
  const [emailInput, setEmailInput] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const online = useOnlineStatus();

  useEffect(() => {
    let cancelled = false;
    api
      .getFreeAccessAccounts({ token })
      .then((res) => {
        if (!cancelled) setAccounts(res.accounts);
      })
      .catch(() => {
        if (!cancelled) setAccounts([]);
      });
    api
      .getFreeAccessEmails({ token })
      .then((res) => {
        if (!cancelled) setEmails(res.emails);
      })
      .catch(() => {
        if (!cancelled) setEmails([]);
      });
    return () => {
      cancelled = true;
    };
  }, [token]);

  const toggle = (username: string, free: boolean) => {
    setBusy(username);
    setError(null);
    api
      .setFreeForever({ token, username, free })
      .then((res) => setAccounts(res.accounts))
      .catch((err: unknown) => {
        setError(
          err instanceof Error
            ? err.message
            : "No se pudo guardar el cambio. Inténtalo de nuevo.",
        );
      })
      .finally(() => setBusy(null));
  };

  const toggleEmail = (email: string, free: boolean) => {
    setBusy(`email:${email}`);
    setError(null);
    api
      .setFreeAccessEmail({ token, email, free })
      .then((res) => setEmails(res.emails))
      .catch((err: unknown) => {
        setError(
          err instanceof Error
            ? err.message
            : "No se pudo guardar el cambio. Inténtalo de nuevo.",
        );
      })
      .finally(() => setBusy(null));
  };

  const submitEmail = (e: FormEvent) => {
    e.preventDefault();
    const email = emailInput.trim().toLowerCase();
    if (email === "") {
      setError("Escribe el correo a marcar gratis de por vida.");
      return;
    }
    setEmailInput("");
    toggleEmail(email, true);
  };

  return (
    <section
      aria-label="Cuentas gratis de por vida"
      className="mt-4 rounded-xl bg-[var(--surface)] p-4"
    >
      <h2 className="font-display text-2xl font-semibold tracking-wide uppercase">
        Cuentas gratis de por vida
      </h2>
      <p className="mt-1 text-sm text-[var(--dim)]">
        Marca la cuenta de Chaparrita para que entre gratis de por vida, sin pagar. Primero tiene que registrarse con su usuario; en cuanto exista, aparece en esta lista.
      </p>
      {accounts === null ? (
        <p className="mt-3 text-sm">Cargando las cuentas…</p>
      ) : accounts.length === 0 ? (
        <p className="mt-3 text-sm">
          Todavía no hay otras cuentas registradas.
        </p>
      ) : (
        <ul className="mt-3 divide-y divide-[var(--border)]">
          {accounts.map((a) => (
            <li
              key={a.username}
              className="flex flex-wrap items-center gap-2 py-2.5"
            >
              <span className="font-semibold">{a.username}</span>
              {a.freeForever && (
                <span className="rounded-full bg-[var(--accent)] px-2.5 py-0.5 text-xs font-bold text-[#16181d]">
                  Gratis de por vida
                </span>
              )}
              <button
                type="button"
                disabled={busy !== null || !online}
                onClick={() => toggle(a.username, !a.freeForever)}
                className="font-display ml-auto rounded-lg bg-[var(--surface-alt)] px-3 py-1.5 text-base font-bold tracking-wide uppercase disabled:opacity-60"
              >
                {busy === a.username
                  ? "Guardando…"
                  : a.freeForever
                    ? "Quitar acceso gratis"
                    : "Marcar gratis de por vida"}
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-5 border-t border-[var(--border)] pt-4">
        <h3 className="font-display text-xl font-bold tracking-wide uppercase">
          Correos gratis de por vida
        </h3>
        <p className="mt-1 text-sm text-[var(--dim)]">
          Si Chaparrita aún no crea su usuario, marca aquí su correo: podrá crearlo desde el acceso por correo sin pagar, y su cuenta será gratis de por vida.
        </p>
        <form onSubmit={submitEmail} className="mt-3 flex flex-wrap gap-2">
          <input
            {...FIELDS.setFreeAccessEmail.email}
            type="email"
            className={`${inputCls} min-w-0 flex-1`}
            value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
            placeholder="correo@ejemplo.com"
            aria-label="Correo para marcar gratis de por vida"
            autoComplete="email"
          />
          <button
            type="submit"
            disabled={busy !== null || !online}
            className="font-display rounded-lg bg-[var(--surface-alt)] px-4 py-2 text-base font-bold tracking-wide uppercase disabled:opacity-60"
          >
            Marcar correo gratis
          </button>
        </form>
        {emails.length > 0 && (
          <ul className="mt-3 divide-y divide-[var(--border)]">
            {emails.map((em) => (
              <li
                key={em.email}
                className="flex flex-wrap items-center gap-2 py-2.5"
              >
                <span className="font-semibold">{em.email}</span>
                <span className="rounded-full bg-[var(--accent)] px-2.5 py-0.5 text-xs font-bold text-[#16181d]">
                  Gratis de por vida
                </span>
                <button
                  type="button"
                  disabled={busy !== null || !online}
                  onClick={() => toggleEmail(em.email, false)}
                  className="font-display ml-auto rounded-lg bg-[var(--surface-alt)] px-3 py-1.5 text-base font-bold tracking-wide uppercase disabled:opacity-60"
                >
                  {busy === `email:${em.email}`
                    ? "Guardando…"
                    : "Quitar acceso gratis"}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      {error && (
        <p role="alert" className="mt-3 font-semibold text-[var(--accent-2)]">
          {error}
        </p>
      )}
    </section>
  );
}

/* --------------------- País, idioma, color y temas --------------------- */

// Selector de país e idioma: el país define la moneda y el precio que
// se ve (con la comisión del pago internacional ya incluida, pagada
// por el cliente por encima de los $119 MXN) y el idioma traduce la app.
function PaisIdiomaSelector() {
  const { country, lang, setCountryCode, setLang } = useUi();
  return (
    <div className="grid grid-cols-2 gap-3">
      <Field label={uiText(lang, "pais")}>
        <select
          className={inputCls}
          value={country.code}
          onChange={(e) => setCountryCode(e.target.value)}
          aria-label={uiText(lang, "pais")}
        >
          {COUNTRIES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.name}
            </option>
          ))}
        </select>
      </Field>
      <Field label={uiText(lang, "idioma")}>
        <select
          className={inputCls}
          value={lang}
          onChange={(e) => setLang(e.target.value as Lang)}
          aria-label={uiText(lang, "idioma")}
        >
          {LANGS.map((l) => (
            <option key={l.code} value={l.code}>
              {l.name}
            </option>
          ))}
        </select>
      </Field>
    </div>
  );
}

function ThemePicker() {
  const { lang, theme, setThemeId } = useUi();
  const chip = (t: AppTheme) => (
    <button
      key={t.id}
      type="button"
      aria-pressed={theme.id === t.id}
      onClick={() => setThemeId(t.id)}
      className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold ${
        theme.id === t.id
          ? "bg-[var(--text)] text-[var(--bg)]"
          : "bg-[var(--surface-alt)]"
      }`}
    >
      <span
        aria-hidden
        className="h-4 w-4 shrink-0 rounded-full border border-black/25"
        style={{ background: t.accent }}
      />
      {t.name}
    </button>
  );
  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 text-sm font-semibold">{uiText(lang, "colorFavorito")}</p>
        <div className="flex flex-wrap gap-2">{COLOR_THEMES.map(chip)}</div>
      </div>
      <div>
        <p className="mb-2 text-sm font-semibold">{uiText(lang, "temporadas")}</p>
        <div className="flex flex-wrap gap-2">{SEASON_THEMES.map(chip)}</div>
        <p className="mt-2 text-sm text-[var(--dim)]">
          {theme.detail} · Tu elección se guarda en este teléfono y la
          app se ve siempre con tu color.
        </p>
      </div>
    </div>
  );
}

/* ------------------------------ Recordatorios ---------------------------- */

// Recordatorios de agua y de ejercicio: la persona elige sus horarios
// y los puede apagar. Quedan guardados en el dispositivo, por cuenta.
// La app avisa a esas horas mientras la app está abierta (y con el
// permiso de notificaciones del navegador, también como notificación
// del sistema mientras la app sigue abierta en el dispositivo).
export interface ReminderSettings {
  waterOn: boolean;
  waterStart: string; // "08:00"
  waterEnd: string; // "20:00"
  waterEveryH: number; // cada cuántas horas
  exerciseOn: boolean;
  exerciseTime: string; // "07:00"
}

const REMINDER_DEFAULTS: ReminderSettings = {
  waterOn: true,
  waterStart: "08:00",
  waterEnd: "21:00",
  waterEveryH: 2,
  exerciseOn: true,
  exerciseTime: "07:00",
};

function remindersKey(username: string): string {
  return `ejercicio-y-nutricion:recordatorios:${username}`;
}

export function loadReminders(username: string): ReminderSettings {
  try {
    const raw = window.localStorage.getItem(remindersKey(username));
    if (raw) return { ...REMINDER_DEFAULTS, ...(JSON.parse(raw) as Partial<ReminderSettings>) };
  } catch {
    // Sin almacenamiento: valores por defecto.
  }
  return REMINDER_DEFAULTS;
}

function saveReminders(username: string, s: ReminderSettings): void {
  try {
    window.localStorage.setItem(remindersKey(username), JSON.stringify(s));
  } catch {
    // Sin almacenamiento: el ajuste dura la visita.
  }
}

// Las horas de agua del día: desde waterStart hasta waterEnd, cada
// waterEveryH horas, como minutos desde medianoche.
function waterMinutes(s: ReminderSettings): number[] {
  const toMin = (t: string) => {
    const [h = 0, m = 0] = t.split(":").map(Number);
    return h * 60 + m;
  };
  const out: number[] = [];
  const step = Math.max(1, s.waterEveryH) * 60;
  for (let t = toMin(s.waterStart); t <= toMin(s.waterEnd); t += step) out.push(t);
  return out;
}

// Avisos push con la app cerrada: el endpoint de la suscripción de
// este dispositivo queda guardado aquí para sincronizar los horarios
// cuando cambian.
function pushEndpointKey(username: string): string {
  return `ejercicio-y-nutricion:push-endpoint:${username}`;
}

function loadPushEndpoint(username: string): string | null {
  try {
    return window.localStorage.getItem(pushEndpointKey(username));
  } catch {
    return null;
  }
}

function savePushEndpoint(username: string, endpoint: string): void {
  try {
    window.localStorage.setItem(pushEndpointKey(username), endpoint);
  } catch {
    // Sin almacenamiento: la suscripción se revisa al entrar.
  }
}

function clearPushEndpoint(username: string): void {
  try {
    window.localStorage.removeItem(pushEndpointKey(username));
  } catch {
    // Nada que limpiar.
  }
}

// La clave pública VAPID viene en base64url: así se pasa a bytes
// para suscribirse (pushManager).
function urlBase64ToUint8Array(base64: string): Uint8Array {
  const padding = "=".repeat((4 - (base64.length % 4)) % 4);
  const b64 = (base64 + padding).replace(/-/g, "+").replace(/_/g, "/");
  const raw = window.atob(b64);
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}

// Colaciones de la dieta para los avisos entre comidas: la primera
// opción de cada colación, con su cantidad. Si el plan no trae esa
// colación (p. ej. 3 comidas al día), null.
function snackTextsFromDiet(diet: DietPlan): {
  snackMorning: string | null;
  snackAfternoon: string | null;
} {
  const firstOption = (name: string) => {
    const meal = diet.meals.find((m) => m.name === name);
    return meal && meal.options.length > 0 ? meal.options[0] : null;
  };
  return {
    snackMorning: firstOption("Colación de media mañana"),
    snackAfternoon: firstOption("Colación de la tarde"),
  };
}

function RemindersPanel({ username, token }: { username: string; token: string }) {
  const [s, setS] = useState<ReminderSettings>(() => loadReminders(username));
  const [notice, setNotice] = useState<string | null>(null);
  // Avisos con la app cerrada (push del servidor): se activan aparte.
  const [pushOn, setPushOn] = useState(false);
  const [pushBusy, setPushBusy] = useState(false);
  const [pushNote, setPushNote] = useState<string | null>(null);
  const [pushSupported] = useState(
    () =>
      typeof window !== "undefined" &&
      "serviceWorker" in navigator &&
      "PushManager" in window,
  );
  const update = (patch: Partial<ReminderSettings>) => {
    const next = { ...s, ...patch };
    setS(next);
    saveReminders(username, next);
  };
  // Si los avisos push están activos, el servidor avisa con los
  // horarios nuevos (con un poco de espera para no mandar cada tecla).
  useEffect(() => {
    if (!pushOn) return;
    const endpoint = loadPushEndpoint(username);
    if (!endpoint) return;
    const t = window.setTimeout(() => {
      void api
        .syncPushSubscription({ token, endpoint, settings: s })
        .catch(() => {});
    }, 800);
    return () => window.clearTimeout(t);
  }, [s, pushOn, token, username]);
  // Al entrar, revisar si este dispositivo ya está suscrito.
  useEffect(() => {
    if (!pushSupported) return;
    let cancelled = false;
    navigator.serviceWorker.ready
      .then((reg) => reg.pushManager.getSubscription())
      .then((sub) => {
        if (!cancelled && sub) {
          savePushEndpoint(username, sub.endpoint);
          setPushOn(true);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [pushSupported, username]);
  const enablePush = async () => {
    if (!pushSupported) {
      setPushNote("Este navegador no admite avisos con la app cerrada.");
      return;
    }
    setPushBusy(true);
    try {
      if (!("Notification" in window)) {
        setPushNote("Este navegador no admite notificaciones.");
        return;
      }
      if (Notification.permission === "denied") {
        setPushNote(
          "Las notificaciones están bloqueadas: actívalas en los ajustes del navegador para este sitio.",
        );
        return;
      }
      if (Notification.permission !== "granted") {
        const r = await Notification.requestPermission();
        if (r !== "granted") {
          setPushNote(
            "Sin permiso: los avisos se verán dentro de la app, en una franja arriba.",
          );
          return;
        }
      }
      const { publicKey } = await api.getVapidPublicKey({});
      if (!publicKey) {
        setPushNote(
          "El servidor aún no tiene los avisos con la app cerrada. Inténtalo más tarde.",
        );
        return;
      }
      const reg = await navigator.serviceWorker.ready;
      let sub = await reg.pushManager.getSubscription();
      if (!sub) {
        sub = await reg.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(publicKey),
        });
      }
      await api.savePushSubscription({
        token,
        subscription: sub.toJSON(),
        timezone:
          Intl.DateTimeFormat().resolvedOptions().timeZone || "America/Cancun",
        settings: s,
      });
      savePushEndpoint(username, sub.endpoint);
      setPushOn(true);
      setPushNote("Listo: los avisos llegarán aunque la app esté cerrada.");
    } catch {
      setPushNote("No se pudieron activar los avisos. Inténtalo de nuevo.");
    } finally {
      setPushBusy(false);
    }
  };
  const disablePush = async () => {
    setPushBusy(true);
    try {
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.getSubscription();
      const endpoint = sub?.endpoint ?? loadPushEndpoint(username);
      if (sub) await sub.unsubscribe();
      if (endpoint) {
        await api.deletePushSubscription({ token, endpoint }).catch(() => {});
      }
      clearPushEndpoint(username);
      setPushOn(false);
      setPushNote(
        "Avisos con la app cerrada apagados. Los avisos siguen dentro de la app.",
      );
    } catch {
      setPushNote("No se pudieron apagar los avisos. Inténtalo de nuevo.");
    } finally {
      setPushBusy(false);
    }
  };
  const askPermission = async () => {
    if (!("Notification" in window)) {
      setNotice("Este navegador no admite notificaciones. Los avisos se ven dentro de la app.");
      return;
    }
    const r = await Notification.requestPermission();
    setNotice(
      r === "granted"
        ? "Permiso concedido: los avisos también llegarán por notificación."
        : "Sin permiso: los avisos se verán dentro de la app, en una franja arriba.",
    );
  };
  return (
    <section aria-label="Recordatorios" className="rounded-xl bg-[var(--surface)] p-4">
      <h3 className="font-display text-2xl leading-none font-bold tracking-wide uppercase">
        Recordatorios
      </h3>
      <p className="mt-1 text-sm text-[var(--dim)]">
        La app te avisa para tomar agua, hacer tu ejercicio y comer tu
        colación. Cambia los horarios o apágalos; todo queda guardado
        en este teléfono. Los avisos llegan con la app abierta; con el
        botón de abajo también llegan con la app cerrada.
      </p>
      <div className="mt-3 space-y-4">
        <div>
          <label className="flex items-center gap-2 font-semibold">
            <input
              type="checkbox"
              checked={s.waterOn}
              onChange={(e) => update({ waterOn: e.target.checked })}
              className="h-5 w-5"
            />
            Recordarme tomar agua
          </label>
          {s.waterOn && (
            <div className="mt-2 grid grid-cols-3 gap-2">
              <Field label="Desde">
                <input type="time" className={inputCls} value={s.waterStart} onChange={(e) => update({ waterStart: e.target.value })} aria-label="Hora de inicio del agua" />
              </Field>
              <Field label="Hasta">
                <input type="time" className={inputCls} value={s.waterEnd} onChange={(e) => update({ waterEnd: e.target.value })} aria-label="Hora final del agua" />
              </Field>
              <Field label="Cada cuántas horas">
                <input type="number" min={1} max={6} className={inputCls} value={s.waterEveryH} onChange={(e) => update({ waterEveryH: Number(e.target.value) || 2 })} aria-label="Cada cuántas horas tomar agua" />
              </Field>
            </div>
          )}
        </div>
        <div>
          <label className="flex items-center gap-2 font-semibold">
            <input
              type="checkbox"
              checked={s.exerciseOn}
              onChange={(e) => update({ exerciseOn: e.target.checked })}
              className="h-5 w-5"
            />
            Recordarme mi ejercicio del día
          </label>
          {s.exerciseOn && (
            <div className="mt-2 max-w-44">
              <Field label="Hora del aviso">
                <input type="time" className={inputCls} value={s.exerciseTime} onChange={(e) => update({ exerciseTime: e.target.value })} aria-label="Hora del recordatorio de ejercicio" />
              </Field>
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={askPermission}
          className="font-display rounded-lg bg-[var(--surface-alt)] px-4 py-2 text-lg font-bold tracking-wide uppercase"
        >
          Permitir notificaciones
        </button>
        {notice && (
          <p role="status" className="text-sm font-semibold">
            {notice}
          </p>
        )}
        <div className="rounded-lg border border-[var(--border)] p-3">
          <p className="font-semibold">Avisos con la app cerrada</p>
          <p className="mt-1 text-sm text-[var(--dim)]">
            Con este botón, los avisos de agua y ejercicio llegan aunque la app esté cerrada. En iPhone solo llegan si agregas la app a tu pantalla de inicio (desde Safari: Compartir → Añadir a pantalla de inicio) y tienes iOS 16.4 o más.
          </p>
          {pushOn ? (
            <button
              type="button"
              onClick={disablePush}
              disabled={pushBusy}
              className="font-display mt-2 rounded-lg bg-[var(--surface-alt)] px-4 py-2 text-lg font-bold tracking-wide uppercase"
            >
              Apagar avisos con la app cerrada
            </button>
          ) : (
            <button
              type="button"
              onClick={enablePush}
              disabled={pushBusy || !pushSupported}
              className="font-display mt-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-lg font-bold tracking-wide uppercase text-[#16181d]"
            >
              Activar avisos con la app cerrada
            </button>
          )}
          {pushNote && (
            <p role="status" className="mt-2 text-sm font-semibold">
              {pushNote}
            </p>
          )}
          {!pushSupported && !pushNote && (
            <p role="status" className="mt-2 text-sm font-semibold">
              Este navegador no admite avisos con la app cerrada.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

function PersonalizarView({ username, token }: { username: string; token: string }) {
  const { lang } = useUi();
  return (
    <div className="space-y-6 pt-2">
      <div>
        <SectionTitle>{uiText(lang, "personalizar")}</SectionTitle>
        <p className="mt-1 text-[var(--dim)]">
          Tu país, tu idioma y tu color: todo queda guardado aquí y la app se abre siempre como la dejaste.
        </p>
      </div>
      <section className="rounded-xl bg-[var(--surface)] p-4">
        <PaisIdiomaSelector />
      </section>
      <section className="rounded-xl bg-[var(--surface)] p-4">
        <ThemePicker />
      </section>
      <RemindersPanel username={username} token={token} />
      <RoutineEmailPanel token={token} />
    </div>
  );
}

// Tres puntos de recepción: el paciente deja su número y elige
// dónde recibe su rutina y sus recetas — en la app, por correo
// y/o por WhatsApp. Cada mañana a las 7 sale por los canales
// que eligió.
function RoutineEmailPanel({
  token,
  onlyIfNoNumber = false,
}: {
  token: string;
  onlyIfNoNumber?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  const [hasEmail, setHasEmail] = useState(false);
  const [email, setEmail] = useState("");
  const [whatsappReady, setWhatsappReady] = useState(false);
  const [number, setNumber] = useState("");
  const [hadNumber, setHadNumber] = useState(false);
  const [receiveApp, setReceiveApp] = useState(true);
  const [receiveEmail, setReceiveEmail] = useState(true);
  const [receiveWhatsapp, setReceiveWhatsapp] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  useEffect(() => {
    let cancelled = false;
    api
      .getDeliveryPrefs({ token })
      .then((r) => {
        if (cancelled) return;
        setHasEmail(r.hasEmail);
        setEmail(r.email);
        setWhatsappReady(r.whatsappReady);
        setNumber(r.whatsappNumber);
        setHadNumber(r.whatsappNumber !== "");
        setReceiveApp(r.receiveApp);
        setReceiveEmail(r.receiveEmail);
        setReceiveWhatsapp(r.receiveWhatsapp);
        setLoaded(true);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [token]);
  if (!loaded) return null;
  if (onlyIfNoNumber && hadNumber) return null;
  const save = async () => {
    setBusy(true);
    setNote(null);
    try {
      const r = await api.setDeliveryPrefs({
        token,
        whatsappNumber: number.trim(),
        receiveApp,
        receiveEmail: hasEmail && receiveEmail,
        receiveWhatsapp,
      });
      setNumber(r.whatsappNumber);
      setWhatsappReady(r.whatsappReady);
      const lugares = [
        r.receiveApp ? "en la app" : null,
        r.receiveEmail && hasEmail ? "por correo" : null,
        r.receiveWhatsapp ? "por WhatsApp" : null,
      ].filter(Boolean);
      setNote(
        `Listo: tu rutina y tus recetas te llegan ${lugares.join(", ")}. Cada mañana a las 7 te mandamos tu rutina del día.`,
      );
    } catch (err) {
      setNote(
        err instanceof Error
          ? err.message
          : "No se pudo guardar. Inténtalo de nuevo.",
      );
    } finally {
      setBusy(false);
    }
  };
  return (
    <section
      aria-label="Dónde recibo mi rutina y mis recetas"
      className="rounded-xl bg-[var(--surface)] p-4"
    >
      <h3 className="font-display text-2xl leading-none font-bold tracking-wide uppercase">
        Mi rutina y mis recetas
      </h3>
      <p className="mt-1 text-sm text-[var(--dim)]">
        Elige dónde quieres recibirlas. Puedes elegir los 3 lugares: la app,
        tu correo y tu WhatsApp.
      </p>
      <label className="mt-3 block font-semibold" htmlFor="whatsapp-number">
        Tu número de WhatsApp
      </label>
      <input
        id="whatsapp-number"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="998 123 4567"
        value={number}
        onChange={(e) => {
          setNumber(e.target.value);
          if (e.target.value.trim() !== "") setReceiveWhatsapp(true);
        }}
        className="mt-1 w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2"
      />
      <div className="mt-3 space-y-2">
        <label className="flex items-center gap-2 font-semibold">
          <input
            type="checkbox"
            checked={receiveApp}
            onChange={(e) => setReceiveApp(e.target.checked)}
            className="h-5 w-5"
          />
          En la app
        </label>
        <label className="flex items-center gap-2 font-semibold">
          <input
            type="checkbox"
            checked={hasEmail && receiveEmail}
            disabled={!hasEmail}
            onChange={(e) => setReceiveEmail(e.target.checked)}
            className="h-5 w-5"
          />
          Por correo{hasEmail ? ` (${email})` : " (tu cuenta no tiene correo)"}
        </label>
        <label className="flex items-center gap-2 font-semibold">
          <input
            type="checkbox"
            checked={receiveWhatsapp}
            onChange={(e) => setReceiveWhatsapp(e.target.checked)}
            className="h-5 w-5"
          />
          Por WhatsApp
        </label>
      </div>
      <button
        type="button"
        disabled={busy}
        onClick={() => void save()}
        className="mt-4 rounded-lg bg-[var(--accent)] px-4 py-2 font-bold text-[#16181d] disabled:opacity-50"
      >
        {busy ? "Guardando…" : "Guardar"}
      </button>
      {receiveWhatsapp && !whatsappReady && (
        <p className="mt-2 text-sm text-[var(--dim)]">
          Tu número queda guardado. El envío por WhatsApp se activa en cuanto
          el negocio conecte su llave de WhatsApp.
        </p>
      )}
      {note && <p className="mt-2 text-sm text-[var(--dim)]">{note}</p>}
    </section>
  );
}

/* ------------------------- Estado claro del pago ------------------------- */

// El estado del pago, claro y en todo momento: el método y el
// monto, cuándo se registró y en qué va la comprobación.
function PaymentStatusBlock({
  status,
  method,
  amount,
  reportedAt,
  detail,
}: {
  status: string;
  method: string;
  amount: number | null;
  reportedAt: string | null;
  detail: string;
}) {
  if (!method && !reportedAt) return null;
  const estado =
    status === "en_revision"
      ? "En revisión"
      : status === "confirmado"
        ? "Confirmado"
        : status === "no_encontrado"
          ? "No encontrado todavía"
          : "En espera";
  const metodoLabel =
    method === "deposito"
      ? "Depósito"
      : method === "transferencia"
        ? "Transferencia"
        : method === "tarjeta"
          ? "Tarjeta por Stripe"
          : method === "oxxo"
            ? "Oxxo (efectivo)"
            : method;
  return (
    <div className="mt-4 rounded-lg border border-[var(--border)] px-4 py-3">
      <p className="flex flex-wrap items-center gap-2 font-semibold">
        Tu pago
        <span className="rounded-full bg-[var(--accent)] px-2.5 py-0.5 text-xs font-bold text-[#16181d]">
          {estado}
        </span>
      </p>
      <ul className="mt-1 space-y-0.5 text-sm text-[var(--dim)]">
        {metodoLabel && <li>Método: {metodoLabel}</li>}
        {amount != null && <li>Monto: {amount}</li>}
        {reportedAt && <li>Registrado el {fmtDateTime(reportedAt)}</li>}
        {detail && <li>{detail}</li>}
      </ul>
    </div>
  );
}

/* --------------------- Pago desde otros países --------------------- */

// Fuera de México el depósito local no aplica: se paga con tarjeta por
// Stripe (la app manda el enlace de pago al correo) o por transferencia
// internacional a la CLABE. El precio que se ve ya incluye la comisión
// del pago internacional: la paga el cliente por encima, para que al
// dueño le lleguen los $119 MXN completos. La cuenta receptora es de
// Spin by OXXO, que no tiene un código SWIFT/BIC público: la app lo
// dice tal cual en vez de inventar uno, y ofrece la tarjeta como vía.
/* ----------------- Tarjeta DENTRO de la app ----------------- */

// Formulario de tarjeta con diseño PROPIO de la app (Stripe
// Elements): panel con el monto como una tarjeta, campos de tarjeta
// con el estilo oscuro y verde de la app, y botón PAGAR. El cliente
// escribe su tarjeta sin salir de la app, sin página de Stripe y sin
// enlace por correo. La tarjeta la recibe Stripe directo: la app
// nunca la ve ni la guarda. Al pagar, si su banco no pide nada más,
// el pago queda confirmado aquí mismo; si pide verificación (3-D
// Secure), Stripe lo regresa a la misma app (?pago=confirmado) y el
// acceso se activa solo por webhook/barrido.
function CustomCardCheckout({
  clientSecret,
  amountLabel,
}: {
  clientSecret: string;
  amountLabel: string;
}) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [status, setStatus] = useState<
    "cargando" | "listo" | "pagando" | "pagado" | "error"
  >("cargando");
  const [error, setError] = useState<string | null>(null);
  // Cada reintento vuelve a montar el formulario desde cero.
  const [mountKey, setMountKey] = useState(0);
  // Nombre del titular, como aparece en la tarjeta: Stripe no lo
  // pide en su propio formulario, así que va en un campo nuestro.
  const [holderName, setHolderName] = useState("");
  const stripeRef = useRef<Stripe | null>(null);
  const elementsRef = useRef<StripeElements | null>(null);
  useEffect(() => {
    let alive = true;
    let element: StripePaymentElement | null = null;
    // Si el formulario no termina de cargar en 15 s, avisar en
    // pantalla en vez de dejar el hueco vacío en silencio: el error
    // de Stripe queda escrito para saber qué falló.
    const slowTimer = window.setTimeout(() => {
      if (!alive) return;
      setError(
        "El formulario de pago no terminó de cargar. Revisa tu internet y toca Reintentar.",
      );
      setStatus("error");
    }, 15000);
    void (async () => {
      try {
        const keyRes = await api.getStripePublishableKey();
        if (!keyRes.publishableKey) {
          throw new Error("El pago con tarjeta no está configurado todavía.");
        }
        const stripe = await loadStripe(keyRes.publishableKey);
        if (!stripe) {
          throw new Error(
            "No se pudo cargar el formulario de pago. Revisa tu internet e inténtalo de nuevo.",
          );
        }
        const elements = stripe.elements({
          clientSecret,
          appearance: {
            theme: "night",
            variables: {
              colorPrimary: "#b7e01e",
              colorBackground: "#1e2027",
              colorText: "#ffffff",
              colorDanger: "#e4572e",
              fontFamily: "inherit",
              borderRadius: "8px",
            },
          },
        });
        element = elements.create("payment", { layout: "tabs" });
        stripeRef.current = stripe;
        elementsRef.current = elements;
        if (!alive) {
          element.destroy();
          return;
        }
        // "listo" solo cuando Stripe dice que los campos ya cargaron;
        // si fallan, el error se muestra en pantalla con su motivo.
        element.on("ready", () => {
          if (!alive) return;
          window.clearTimeout(slowTimer);
          setStatus("listo");
        });
        element.on("loaderror", (event) => {
          if (!alive) return;
          window.clearTimeout(slowTimer);
          setError(
            event.error?.message ??
              "El formulario de pago no cargó. Revisa tu internet y toca Reintentar.",
          );
          setStatus("error");
        });
        if (mountRef.current) {
          element.mount(mountRef.current);
        }
      } catch (err) {
        if (alive) {
          window.clearTimeout(slowTimer);
          setError(
            err instanceof Error
              ? err.message
              : "No se pudo abrir el formulario de pago.",
          );
          setStatus("error");
        }
      }
    })();
    return () => {
      alive = false;
      window.clearTimeout(slowTimer);
      element?.destroy();
    };
  }, [clientSecret, mountKey]);
  const pay = async () => {
    const stripe = stripeRef.current;
    const elements = elementsRef.current;
    if (!stripe || !elements) return;
    setStatus("pagando");
    setError(null);
    const res = await stripe.confirmPayment({
      elements,
      clientSecret,
      confirmParams: {
        return_url: `${window.location.origin}/?pago=confirmado`,
        payment_method_data: {
          billing_details: { name: holderName.trim() },
        },
      },
      redirect: "if_required",
    });
    if (res.error) {
      setError(
        res.error.message ??
          "No se pudo completar el pago. Revisa tu tarjeta e inténtalo de nuevo.",
      );
      setStatus("listo");
      return;
    }
    setStatus("pagado");
    window.setTimeout(() => {
      window.location.href = "/?pago=confirmado";
    }, 5000);
  };
  if (status === "error") {
    return (
      <div className="mt-3">
        <p className="rounded-md bg-[var(--surface-alt)] px-3 py-2 text-sm font-semibold">
          {error ?? "No se pudo abrir el formulario de pago."}
        </p>
        <button
          type="button"
          onClick={() => {
            setError(null);
            setStatus("cargando");
            setMountKey((v) => v + 1);
          }}
          className="font-display mt-2 w-full rounded-lg bg-[var(--accent)] py-2.5 text-lg font-bold tracking-wide text-[#16181d] uppercase"
        >
          Reintentar
        </button>
      </div>
    );
  }
  if (status === "pagado") {
    return (
      <div className="mt-3 rounded-xl bg-[var(--surface-alt)] px-4 py-3">
        <p className="font-display text-xl font-bold tracking-wide uppercase">
          ¡Pago confirmado!
        </p>
        <p className="mt-1 text-sm">
          Tu acceso se está activando, en unos segundos entras.
        </p>
        <button
          type="button"
          onClick={() => {
            window.location.href = "/?pago=confirmado";
          }}
          className="font-display mt-3 w-full rounded-lg bg-[var(--accent)] py-2.5 text-lg font-bold tracking-wide text-[#16181d] uppercase"
        >
          Ver mi acceso
        </button>
      </div>
    );
  }
  return (
    <div className="mt-3">
      {/* Panel con el monto, como una tarjeta: lo que paga hoy. */}
      <div className="flex items-center gap-3 rounded-xl bg-[var(--accent)] px-4 py-3 text-[#16181d]">
        <div>
          <p className="text-sm font-semibold">
            Membresía Ejercicio y Nutrición · 1 mes
          </p>
          <p className="font-display text-3xl leading-none font-bold">
            {amountLabel}
          </p>
        </div>
      </div>
      <h4 className="font-display mt-4 text-lg font-bold tracking-wide uppercase">
        Datos de tu tarjeta
      </h4>
      <div className="mt-3">
        <Field label="Nombre del titular">
          <input
            type="text"
            className={inputCls}
            value={holderName}
            onChange={(e) => setHolderName(e.target.value)}
            placeholder="Como aparece en tu tarjeta"
            autoComplete="cc-name"
          />
        </Field>
      </div>
      {status === "cargando" && (
        <p className="mb-2 text-sm text-[var(--dim)]">
          Abriendo el formulario de pago…
        </p>
      )}
      <div ref={mountRef} className="mt-2" />
      {error && (
        <p
          role="alert"
          className="mt-2 text-sm font-semibold text-[var(--accent-2)]"
        >
          {error}
        </p>
      )}
      <button
        type="button"
        disabled={status !== "listo" || holderName.trim() === ""}
        onClick={() => void pay()}
        className="font-display mt-3 w-full rounded-lg bg-[var(--accent)] py-2.5 text-xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
      >
        {status === "pagando" ? "Pagando…" : `Pagar ${amountLabel}`}
      </button>
      <p className="mt-2 text-sm text-[var(--dim)]">
        Se cobra solo cada mes con esta tarjeta. Puedes cancelarlo cuando
        quieras.
      </p>
    </div>
  );
}

/* ----------------- Copiar la CLABE ----------------- */

// Botón para copiar la CLABE: el cliente toca y la CLABE queda en
// su portapapeles para pegarla en su banco, sin escribir los 18
// dígitos a mano ni equivocarse.
function CopyClabeButton({ clabe }: { clabe: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    if (!clabe) return;
    try {
      await navigator.clipboard.writeText(clabe);
    } catch {
      // Sin permiso del portapapeles (navegador viejo): copiar con
      // el método clásico.
      const ta = document.createElement("textarea");
      ta.value = clabe;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      type="button"
      onClick={() => void copy()}
      disabled={!clabe}
      className="ml-2 rounded-md bg-[var(--surface-alt)] px-2 py-0.5 text-xs font-bold uppercase disabled:opacity-60"
    >
      {copied ? "¡Copiado!" : "Copiar"}
    </button>
  );
}

function IntlPaymentPanel({
  clabe,
  initialEmail,
  emailEditable,
  busy,
  onCard,
  payLabel,
  isNewUserPrice,
  payMxn,
  embeddedClientSecret,
  onEmbeddedClose,
}: {
  clabe: string;
  initialEmail: string;
  emailEditable: boolean;
  busy: string | null;
  onCard: (email: string) => void;
  // Lo que le toca pagar ahora a esta persona (regular o de nuevo
  // usuario) y el monto en pesos que le llega íntegro al dueño. Si no
  // se pasan, se muestra el precio regular, como antes.
  payLabel?: string;
  isNewUserPrice?: boolean;
  payMxn?: number;
  // Cuando hay sesión de pago creada, el formulario de tarjeta va
  // incrustado aquí mismo, en la app, en vez del botón.
  embeddedClientSecret?: string | null;
  onEmbeddedClose?: () => void;
}) {
  const { country } = useUi();
  const online = useOnlineStatus();
  const [email, setEmail] = useState(initialEmail);
  return (
    <div className="mt-4 space-y-4">
      <div className="rounded-lg bg-[var(--surface-alt)] px-4 py-3 text-sm">
        <p>
          <strong>
            Precio para {country.name}:{" "}
            {isNewUserPrice === true && payLabel !== undefined ? (
              <>
                {payLabel} al mes tus primeros 2 meses;
                después, {country.priceLabel} al mes desde el tercer mes
              </>
            ) : (
              <>{payLabel ?? country.priceLabel} al mes</>
            )}
            .
          </strong>{" "}
          Ese total ya incluye la comisión del pago internacional, para que el cobro llegue completo (los ${payMxn ?? 119} MXN íntegros). Fuera de México no hay depósito local: paga con tarjeta o por transferencia internacional.
        </p>
      </div>

      <div className="rounded-lg border border-[var(--border)] px-4 py-3">
        <h3 className="font-display text-xl font-bold tracking-wide uppercase">
          Tarjeta, por Stripe
        </h3>
        <p className="mt-1 text-sm text-[var(--dim)]">
          Tu tarjeta se escribe aquí mismo, en la app, sin salir a otra página ni al correo. En cuanto Stripe confirme tu pago, tu acceso se activa solo.
        </p>
        {embeddedClientSecret ? (
          <>
            <CustomCardCheckout
              clientSecret={embeddedClientSecret}
              amountLabel={payLabel ?? country.priceLabel}
            />
            <button
              type="button"
              onClick={onEmbeddedClose}
              className="mt-2 text-sm font-bold underline"
            >
              ← Volver
            </button>
          </>
        ) : (
          <>
            {emailEditable ? (
              <div className="mt-3">
                <Field label="Correo para tu pago">
                  <input
                    type="email"
                    className={inputCls}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nombre@correo.com"
                    autoComplete="email"
                  />
                </Field>
              </div>
            ) : (
              <p className="mt-2 text-sm">
                El comprobante llega a tu correo: <strong>{initialEmail}</strong>
              </p>
            )}
            <button
              type="button"
              disabled={busy !== null || !online}
              onClick={() => onCard(email.trim())}
              className="font-display mt-3 w-full rounded-lg bg-[var(--accent)] py-2.5 text-xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
            >
              {busy === "card" ? "Enviando…" : "Pagar con tarjeta (Stripe)"}
            </button>
          </>
        )}
      </div>

      <div className="rounded-lg border border-[var(--border)] px-4 py-3">
        <h3 className="font-display text-xl font-bold tracking-wide uppercase">
          Transferencia internacional
        </h3>
        <ul className="mt-2 space-y-1 text-sm">
          <li>
            CLABE: <strong className="tracking-wide">{clabe || "—"}</strong>
            <CopyClabeButton clabe={clabe || ""} />
          </li>
          <li>Institución: Spin by OXXO (Compropago)</li>
          <li>
            Código SWIFT/BIC: esta cuenta no tiene uno público. Si tu banco te lo pide para enviar, paga con tarjeta aquí mismo.
          </li>
          <li>Moneda en que pagas: {country.currency} (llega en pesos mexicanos).</li>
        </ul>
        <p className="mt-2 text-sm text-[var(--dim)]">
          Ojo: la transferencia internacional tarda varios días, tu banco puede cobrar comisión (ya va incluida en el precio que ves) y el monto en pesos cambia con el tipo de cambio del día. Esa variación se acepta al confirmar tu monto.
        </p>
        <p className="mt-3 rounded-md bg-[var(--surface-alt)] px-3 py-2 text-sm font-semibold">
          No tienes que reportar nada: en el concepto de la transferencia escribe solo la palabra ejercicio o nutrición. El servidor detecta tu pago solo, desde el aviso real del banco. Tú solo ves tu estado: esperando pago, pago detectado, código enviado e ingreso listo.
        </p>
        <p className="mt-2 text-sm">
          ¿Dudas con tu pago? Escríbeme por WhatsApp:{" "}
          <a href={CAFE_WHATSAPP_URL} target="_blank" rel="noreferrer" className="font-bold underline">
            998 183 8125
          </a>
        </p>
      </div>
    </div>
  );
}

/* ----------------- Tarjeta para México ----------------- */

// Precio con tarjeta en México, YA con la comisión de Stripe
// incluida (3.6% + $3 + IVA 16%): al dueño le llegan $99 netos
// los primeros 2 meses y $119 desde el tercer mes. Por
// transferencia el precio es $99/$119, sin comisión. El cobro
// real lo calcula el servidor (server/src/services/stripe.ts,
// CARD_TOTALS); aquí solo se muestra, nunca se cobra.
const MX_CARD_NEW_USER_MXN = 108;
const MX_CARD_REGULAR_MXN = 129;

// TEMPORAL (2026-12-07): el pago con tarjeta está pausado porque la
// clave pública de Stripe guardada en Render es rechazada por Stripe
// ("Invalid API Key") y los campos de la tarjeta no montan. La
// Formulario de tarjeta de vuelta por orden de Salvador (2026-12-08):
// la caja ya existe (número, nombre, vencimiento, CVC) y Stripe cobra
// directo cualquier banco (Visa/Mastercard/Amex). Los campos solo
// montan cuando STRIPE_PUBLISHABLE_KEY en Render sea válida; sin eso
// Stripe muestra el error de clave. Pendiente restablecer contraseña.
const CARD_PAYMENTS_PAUSED = false;

// La caja de pago con tarjeta para México: el mismo enlace seguro
// de Stripe que ya usaban los demás países. Se usa en la pantalla
// de pago del miembro y en la del invitado.
function MxCardBox({
  initialEmail,
  emailEditable,
  busy,
  onCard,
  isNewUserPrice,
  embeddedClientSecret,
  onEmbeddedClose,
}: {
  initialEmail: string;
  emailEditable: boolean;
  busy: string | null;
  onCard: (email: string) => void;
  isNewUserPrice?: boolean;
  // Cuando hay sesión de pago creada, el formulario de tarjeta va
  // incrustado aquí mismo, en la app, en vez del botón.
  embeddedClientSecret?: string | null;
  onEmbeddedClose?: () => void;
}) {
  const online = useOnlineStatus();
  const [email, setEmail] = useState(initialEmail);
  return (
    <div className="mt-4 rounded-lg border border-[var(--border)] px-4 py-3">
      <h3 className="font-display text-xl font-bold tracking-wide uppercase">
        Tarjeta, por Stripe
      </h3>
      <p className="mt-1 text-sm">
        <strong>
          Por tarjeta:{" "}
          {isNewUserPrice === true
            ? `$${MX_CARD_NEW_USER_MXN} al mes tus primeros 2 meses; $${MX_CARD_REGULAR_MXN} al mes desde el tercer mes`
            : `$${MX_CARD_REGULAR_MXN} al mes`}
          .
        </strong>
      </p>
      {embeddedClientSecret ? (
        <>
          <CustomCardCheckout
            clientSecret={embeddedClientSecret}
            amountLabel={`$${isNewUserPrice === true ? MX_CARD_NEW_USER_MXN : MX_CARD_REGULAR_MXN}`}
          />
          <button
            type="button"
            onClick={onEmbeddedClose}
            className="mt-2 text-sm font-bold underline"
          >
            ← Volver
          </button>
        </>
      ) : (
        <>
          {emailEditable ? (
            <div className="mt-3">
              <Field label="Correo para tu pago">
                <input
                  type="email"
                  className={inputCls}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nombre@correo.com"
                  autoComplete="email"
                />
              </Field>
            </div>
          ) : (
            <p className="mt-2 text-sm">
              El comprobante llega a tu correo: <strong>{initialEmail}</strong>
            </p>
          )}
          <button
            type="button"
            disabled={busy !== null || !online || (emailEditable && email.trim() === "")}
            onClick={() => onCard(email.trim())}
            className="font-display mt-3 w-full rounded-lg bg-[var(--accent)] py-2.5 text-xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
          >
            {busy === "card" ? "Enviando…" : "Pagar con tarjeta (Stripe)"}
          </button>
        </>
      )}
    </div>
  );
}

/* --------------- Flujo exacto del invitado, paso a paso --------------- */

// Los 5 pasos del ingreso del invitado, visibles en todo momento:
// correo registrado → esperando pago → pago detectado → código
// enviado → ingreso listo. El código de confirmación solo se envía
// cuando el pago ya quedó detectado.
function GuestSteps({ guest }: { guest: GuestState }) {
  const paid = guest.paymentStatus === "confirmado" || guest.paidActive;
  const listo = guest.ingresoVerified;
  const done = [true, paid, paid, listo, listo];
  const current = done.findIndex((d) => !d);
  const labels = [
    "Correo registrado",
    "Esperando pago",
    "Pago detectado",
    "Toca «Entrar ahora»",
    "Ingreso listo",
  ];
  return (
    <ol aria-label="Tu avance de ingreso" className="mt-3 space-y-1.5">
      {labels.map((label, i) => (
        <li key={label} className="flex items-center gap-2 text-sm">
          <span
            aria-hidden
            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
              done[i]
                ? "bg-[var(--accent)] text-[#16181d]"
                : i === current
                  ? "bg-[var(--text)] text-[var(--bg)]"
                  : "bg-[var(--surface-alt)] text-[var(--dim)]"
            }`}
          >
            {done[i] ? "✓" : i + 1}
          </span>
          <span
            className={
              done[i]
                ? "font-semibold"
                : i === current
                  ? "font-semibold"
                  : "text-[var(--dim)]"
            }
          >
            {label}
            {i === current && !done[i] ? " · vas aquí" : ""}
          </span>
        </li>
      ))}
    </ol>
  );
}

// El ingreso después de pagar: el pago ya se detectó y se entra con
// un toque, ahí mismo en pantalla. El código que se mandó al correo
// queda de respaldo por si cerró la página.
function IngresoCodeForm({
  guestSession,
  onGuest,
}: {
  guestSession: GuestSession;
  onGuest: (g: GuestState) => void;
}) {
  const online = useOnlineStatus();
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const enterNow = () => {
    setBusy(true);
    setError(null);
    api
      .confirmIngresoOnScreen({
        email: guestSession.email,
        guestToken: guestSession.guestToken,
      })
      .then((res) => onGuest(res.guest))
      .catch((err: unknown) =>
        setError(
          err instanceof Error
            ? err.message
            : "No se pudo entrar. Inténtalo de nuevo.",
        ),
      )
      .finally(() => setBusy(false));
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (code.trim() === "") {
      setError("Escribe el código de respaldo que llegó a tu correo.");
      return;
    }
    setBusy(true);
    setError(null);
    api
      .confirmIngresoCode({
        email: guestSession.email,
        guestToken: guestSession.guestToken,
        code: code.trim(),
      })
      .then((res) => onGuest(res.guest))
      .catch((err: unknown) =>
        setError(
          err instanceof Error
            ? err.message
            : "No se pudo confirmar el código. Inténtalo de nuevo.",
        ),
      )
      .finally(() => setBusy(false));
  };
  return (
    <div className="mt-4 space-y-3">
      <p className="text-sm">
        <strong>Tu pago ya se detectó.</strong> Toca el botón y entras
        ahorita mismo, sin ir a tu correo.
      </p>
      <button
        type="button"
        disabled={busy || !online}
        onClick={enterNow}
        className="font-display w-full rounded-lg bg-[var(--accent)] py-2.5 text-xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
      >
        {busy ? "Entrando…" : "Entrar ahora"}
      </button>
      {error && (
        <p role="alert" className="font-semibold text-[var(--accent-2)]">
          {error}
        </p>
      )}
      <form onSubmit={submit} className="space-y-3">
        <Field
          label="¿Cerraste la página? Código de respaldo"
          hint={`De respaldo te mandamos un código a ${guestSession.email}: escríbelo aquí si lo necesitas. Vence en 30 minutos.`}
        >
          <input
            {...FIELDS.confirmIngresoCode.code}
            inputMode="numeric"
            className={inputCls}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="000000"
            autoComplete="one-time-code"
          />
        </Field>
        <button
          type="submit"
          disabled={busy || !online}
          className="w-full rounded-lg border border-[var(--border)] py-2 font-semibold disabled:opacity-60"
        >
          {busy ? "Confirmando…" : "Entrar con el código del correo"}
        </button>
      </form>
    </div>
  );
}

/* ----------------- Conteo de usuarios (solo el creador) ----------------- */

// Solo la cuenta del creador («salvador») ve este conteo: el servidor
// lo rechaza para cualquier otra cuenta.
function OwnerStatsPanel({ token }: { token: string }) {
  const [stats, setStats] = useState<{
    totalUsers: number;
    activePaid: number;
    inTrial: number;
    freeForever: number;
  } | null>(null);
  useEffect(() => {
    let cancelled = false;
    api
      .getUserStats({ token })
      .then((res) => {
        if (!cancelled) setStats(res);
      })
      .catch(() => {
        // Sin conteo disponible: el panel simplemente no se muestra.
      });
    return () => {
      cancelled = true;
    };
  }, [token]);
  if (!stats) return null;
  const items: { label: string; value: number }[] = [
    { label: "Usuarios registrados", value: stats.totalUsers },
    { label: "Con pago activo", value: stats.activePaid },
    { label: "En prueba de 24 horas", value: stats.inTrial },
    { label: "Gratis de por vida", value: stats.freeForever },
  ];
  return (
    <section
      aria-label="Conteo de usuarios"
      className="mt-4 rounded-xl bg-[var(--surface)] p-4"
    >
      <h2 className="font-display text-2xl font-semibold tracking-wide uppercase">
        Usuarios de la app
      </h2>
      <p className="mt-1 text-sm text-[var(--dim)]">
        Solo tú ves este conteo, como creador.
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {items.map((it) => (
          <div
            key={it.label}
            className="rounded-lg bg-[var(--surface-alt)] px-3 py-2 text-center"
          >
            <p className="font-display text-3xl leading-none font-bold">
              {it.value}
            </p>
            <p className="mt-1 text-xs font-semibold">{it.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ----------------- Conectados ahora (solo el creador) ----------------- */

// Solo la cuenta del creador («salvador») ve quién está conectado en
// tiempo real: el servidor lo rechaza para cualquier otra cuenta.
// "Conectado ahora" = sesión con actividad en los últimos 5 minutos.
type ConnectedUser = ApiResponse<
  typeof api,
  "listConnectedUsers"
>["connected"][number];

function formatConnectedSince(iso: string): string {
  return new Date(iso).toLocaleString("es-MX", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatLastSeen(iso: string | null): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleTimeString("es-MX", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function formatConnectedFor(iso: string): string {
  const mins = Math.max(
    0,
    Math.floor((Date.now() - new Date(iso).getTime()) / 60000),
  );
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60);
  return `${h} h ${mins % 60} min`;
}

function ConnectedNowPanel({ token }: { token: string }) {
  const [connected, setConnected] = useState<ConnectedUser[] | null>(null);
  useEffect(() => {
    let cancelled = false;
    const load = () => {
      api
        .listConnectedUsers({ token })
        .then((res) => {
          if (!cancelled) setConnected(res.connected);
        })
        .catch(() => {
          // Sin lista disponible: el panel simplemente no se muestra.
        });
    };
    load();
    const t = window.setInterval(load, 30000);
    return () => {
      cancelled = true;
      window.clearInterval(t);
    };
  }, [token]);
  if (!connected) return null;
  return (
    <section
      aria-label="Conectados ahora"
      className="mt-4 rounded-xl bg-[var(--surface)] p-4"
    >
      <h2 className="font-display text-2xl font-semibold tracking-wide uppercase">
        Conectados ahora
      </h2>
      <p className="mt-1 text-sm text-[var(--dim)]">
        Solo tú ves quién está conectado, como creador. Se actualiza cada 30 segundos.
      </p>
      {connected.length === 0 ? (
        <p className="mt-3 font-semibold">Nadie conectado ahora.</p>
      ) : (
        <ul className="mt-3 space-y-2">
          {connected.map((u) => (
            <li
              key={u.username}
              className="rounded-lg bg-[var(--surface-alt)] px-3 py-2"
            >
              <p className="font-display text-xl leading-none font-bold">
                {u.username}
              </p>
              <p className="mt-1 text-xs">
                Conectado desde {formatConnectedSince(u.connectedSince)} ·
                última actividad {formatLastSeen(u.lastSeen)} · lleva{" "}
                {formatConnectedFor(u.connectedSince)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/* -------- Paneles del creador: Gimnasios y Usuarios individuales -------- */

// Solo la cuenta del creador («salvador») ve estos paneles: el
// servidor lo rechaza para cualquier otra cuenta. Dos pestañas:
// Gimnasios (crear gyms, confirmar su pago, pausar, ver sus socios)
// y Usuarios individuales (quién pagó y quién no, con su código de
// usuario). Cada pestaña tiene su botón «Descargar Excel»: el archivo
// se genera en el momento desde los datos reales del servidor, así
// que cada usuario nuevo — pague por su cuenta o por su gym — ya sale
// en la siguiente descarga, sin anotar nada a mano. El código de
// usuario (USR-00007 / INV-00007) es estable; el código de acceso de
// 6 dígitos nunca sale en el Excel (vence en 30 minutos y no se
// guarda en claro).

type GymRow = ApiResponse<typeof api, "listGyms">["gyms"][number];
type GymMemberRow = GymRow["members"][number];
type IndividualUserRow = ApiResponse<
  typeof api,
  "listIndividualUsers"
>["users"][number];

function fmtFechaCorta(iso: string | null): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("es-MX", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function gymEstado(g: GymRow): "Pagando" | "Pausado" | "Sin pago" {
  if (g.status === "pausado") return "Pausado";
  if (g.activeUntil && new Date(g.activeUntil).getTime() > Date.now())
    return "Pagando";
  return "Sin pago";
}

// CSV que Excel abre directo (separador ; y BOM para los acentos).
function downloadCsv(
  filename: string,
  header: string[],
  rows: (string | number | null)[][],
) {
  const esc = (v: string | number | null) => {
    const s = v == null ? "" : String(v);
    return `"${s.replace(/"/g, '""')}"`;
  };
  const lines = [
    header.map(esc).join(";"),
    ...rows.map((r) => r.map(esc).join(";")),
  ];
  const blob = new Blob(["﻿" + lines.join("\r\n")], {
    type: "text/csv;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

/* --------------------------- Mi nutriólogo --------------------------- */

// El paciente pone el código que le dio su nutriólogo y acepta
// compartir su avance. Sin ese sí, el nutriólogo no ve nada. El
// paciente puede quitar el vínculo cuando quiera, y elegir si ve la
// dieta de su doctor o la automática.
function MyNutritionistPanel({
  token,
  onChanged,
}: {
  token: string;
  onChanged: () => void;
}) {
  const { lang } = useUi();
  const [links, setLinks] = useState<
    Awaited<ReturnType<typeof api.getMyNutritionist>>["links"]
  >([]);
  const [code, setCode] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const load = useCallback(async () => {
    try {
      const r = await api.getMyNutritionist({ token });
      setLinks(r.links);
    } catch {
      // Sin conexión: se queda como estaba.
    }
  }, [token]);
  useEffect(() => {
    void load();
  }, [load]);

  async function link() {
    if (!code.trim()) {
      setError("Escribe el código que te dio tu nutriólogo.");
      return;
    }
    if (!accepted) {
      setError(
        "Para compartir tu avance, marca la casilla de acuerdo.",
      );
      return;
    }
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      const r = await api.linkNutritionistCode({
        token,
        code: code.trim(),
      });
      setNotice(`Listo: ahora ${r.nutritionistName} puede ver tu avance.`);
      setCode("");
      setAccepted(false);
      await load();
      onChanged();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo ligar el código. Revísalo e inténtalo de nuevo.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function unlink(nutritionistId: number) {
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      await api.unlinkNutritionist({ token, nutritionistId });
      setNotice("Se quitó el vínculo con tu nutriólogo.");
      await load();
      onChanged();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "No se pudo quitar el vínculo.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function changeSource(
    nutritionistId: number,
    source: "automatica" | "doctor",
  ) {
    setError(null);
    setBusy(true);
    try {
      await api.setDietSource({ token, nutritionistId, source });
      await load();
      onChanged();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "No se pudo cambiar la dieta.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6 pt-2">
      <SectionTitle>{uiText(lang, "miDoctor")}</SectionTitle>
      <p className="max-w-prose text-[var(--dim)]">
        Si tu nutriólogo usa la app, te da su código y tú decides compartir tu avance con él. Solo él ve tu peso, entrenamientos, dieta, agua y medidas. Nadie más ve nada. Puedes quitar el vínculo cuando quieras.
      </p>
      {error && <p className="text-red-500">{error}</p>}
      {notice && <p className="text-emerald-600">{notice}</p>}

      <div className="space-y-3 rounded-lg bg-[var(--surface)] p-4">
        <h3 className="font-display text-xl font-semibold tracking-wide uppercase">
          Ligar el código de mi nutriólogo
        </h3>
        <Field label="Código de tu nutriólogo">
          <input
            className={inputCls}
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="Ejemplo: NUT-ABC123"
            autoComplete="off"
          />
        </Field>
        <label className="flex items-start gap-2 text-sm">
          <input
            type="checkbox"
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
            className="mt-1"
          />
          <span>
            Acepto compartir mi avance (peso, entrenamientos, dieta, agua y medidas) con mi nutriólogo para que me ayude.
          </span>
        </label>
        <button
          type="button"
          disabled={busy}
          onClick={link}
          className="font-display rounded-lg bg-[var(--accent)] px-5 py-2.5 text-xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
        >
          {busy ? "Un momento…" : "Compartir mi avance"}
        </button>
      </div>

      {links.length === 0 ? (
        <p className="text-[var(--dim)]">
          Todavía no compartes tu avance con ningún nutriólogo.
        </p>
      ) : (
        <div className="space-y-3">
          {links.map((link) => (
            <div
              key={link.nutritionistId}
              className="space-y-2 rounded-lg bg-[var(--surface)] p-4"
            >
              <p className="font-semibold">{link.name}</p>
              <p className="text-sm text-[var(--dim)]">
                Código {link.code} · Vinculado el{" "}
                {new Date(link.linkedAt).toLocaleDateString("es-MX")}
              </p>
              {!link.paymentActive && (
                <p className="text-sm font-semibold">
                  La dieta de tu doctor está en pausa: tu nutriólogo no tiene el pago activo. Pídele que lo active, o paga tu membresía para seguir usando la app.
                </p>
              )}
              <p className="font-semibold">¿Cuál dieta quieres ver?</p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  aria-pressed={link.dietSource === "automatica"}
                  disabled={busy}
                  onClick={() =>
                    changeSource(link.nutritionistId, "automatica")
                  }
                  className={`font-display rounded-lg px-4 py-2 text-lg font-bold tracking-wide uppercase ${
                    link.dietSource === "automatica"
                      ? "bg-[var(--text)] text-[var(--bg)]"
                      : "bg-[var(--surface-alt)]"
                  }`}
                >
                  La automática
                </button>
                <button
                  type="button"
                  aria-pressed={link.dietSource === "doctor"}
                  disabled={busy || !link.hasDoctorDiet}
                  onClick={() => changeSource(link.nutritionistId, "doctor")}
                  className={`font-display rounded-lg px-4 py-2 text-lg font-bold tracking-wide uppercase ${
                    link.dietSource === "doctor"
                      ? "bg-[var(--text)] text-[var(--bg)]"
                      : "bg-[var(--surface-alt)]"
                  } disabled:opacity-50`}
                  title={
                    link.hasDoctorDiet
                      ? undefined
                      : "Tu nutriólogo todavía no te ha hecho una dieta"
                  }
                >
                  La de mi doctor
                </button>
              </div>
              {!link.hasDoctorDiet && (
                <p className="text-sm text-[var(--dim)]">
                  Tu nutriólogo todavía no te ha hecho una dieta: cuando la tenga, aquí cambias a la dieta de tu doctor.
                </p>
              )}
              <button
                type="button"
                disabled={busy}
                onClick={() => unlink(link.nutritionistId)}
                className="font-display rounded-lg bg-[var(--surface-alt)] px-4 py-2 text-lg font-bold tracking-wide uppercase disabled:opacity-60"
              >
                Quitar vínculo
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ------------------------- Panel de nutriólogo ------------------------- */

// Panel del nutriólogo aprobado: solo ve a SUS pacientes, nunca a los
// de otro nutriólogo, nunca pagos ni el panel del creador. Por paciente
// ve peso y gráfica, entrenamientos, dieta, agua y medidas, su bitácora
// de seguimiento y puede hacerle su dieta y descargar su Excel.
const NUT_MEAL_KEYS = [
  "desayuno",
  "comida",
  "cena",
  "colacion1",
  "colacion2",
] as const;
const NUT_MEAL_LABELS: Record<string, string> = {
  desayuno: "Desayuno",
  comida: "Comida",
  cena: "Cena",
  colacion1: "Colación 1",
  colacion2: "Colación 2",
};
type NutFoodDraft = {
  food: string;
  quantity: string;
  calories: string;
  proteinG: string;
};
type NutMealDraft = { foods: NutFoodDraft[]; notes: string };
function emptyNutDraft(): Record<string, NutMealDraft> {
  return Object.fromEntries(
    NUT_MEAL_KEYS.map((k) => [
      k,
      {
        foods: [
          { food: "", quantity: "", calories: "", proteinG: "" },
          { food: "", quantity: "", calories: "", proteinG: "" },
        ],
        notes: "",
      },
    ]),
  ) as Record<string, NutMealDraft>;
}

function NutritionistPanel({ token }: { token: string }) {
  const [patients, setPatients] = useState<
    Awaited<ReturnType<typeof api.listMyPatients>>["patients"]
  >([]);
  const [nutName, setNutName] = useState("");
  const [nutCode, setNutCode] = useState<string | null>(null);
  const [monthlyTotal, setMonthlyTotal] = useState(0);
  const [priceMxn, setPriceMxn] = useState(119);
  const [paidCount, setPaidCount] = useState(0);
  const [overdueCount, setOverdueCount] = useState(0);
  const [letterhead, setLetterhead] = useState<string | null>(null);
  const [letterheadBusy, setLetterheadBusy] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [followup, setFollowup] = useState<Awaited<
    ReturnType<typeof api.getPatientFollowup>
  > | null>(null);
  const [doctorDiet, setDoctorDiet] = useState<DietPlan | null>(null);
  const [patientQr, setPatientQr] = useState<{
    username: string;
    code: string;
  } | null>(null);
  const [notesDraft, setNotesDraft] = useState("");
  const [draft, setDraft] = useState<Record<string, NutMealDraft>>(
    emptyNutDraft(),
  );
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Fotos sin repetir en la dieta que se muestra del paciente: un
  // solo repartidor para todas sus comidas.
  const dietPhotos = useMemo(() => new UniquePhotoPicker(), []);
  dietPhotos.reset();

  const load = useCallback(async () => {
    try {
      const r = await api.listMyPatients({ token });
      setPatients(r.patients);
      setNutName(r.nutritionist.name);
      setNutCode(r.nutritionist.code);
      setMonthlyTotal(r.monthlyTotal);
      setPriceMxn(r.priceMxn);
      setPaidCount(r.paidCount);
      setOverdueCount(r.overdueCount);
      const s = await api.getMyNutritionistStatus({ token });
      setLetterhead(s.letterhead ?? null);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo cargar tu lista de pacientes.",
      );
    }
  }, [token]);
  useEffect(() => {
    void load();
  }, [load]);

  async function selectPatient(accountId: number) {
    setSelectedId(accountId);
    setFollowup(null);
    setDoctorDiet(null);
    setPatientQr(null);
    const row = patients.find((p) => p.accountId === accountId);
    setNotesDraft((row?.notes as string | undefined) ?? "");
    setDraft(emptyNutDraft());
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      const f = await api.getPatientFollowup({
        token,
        patientAccountId: accountId,
      });
      setFollowup(f);
      setNotesDraft(f.notes ?? "");
      const d = await api.getDoctorDietForPatient({
        token,
        patientAccountId: accountId,
      });
      setDoctorDiet(d.diet as DietPlan | null);
      setPatientQr(d.qr ?? null);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo cargar el seguimiento del paciente.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function uploadLetterhead(file: File) {
    setError(null);
    setNotice(null);
    setLetterheadBusy(true);
    try {
      const dataUrl = await fileToLetterheadJpeg(file);
      await api.setNutritionistLetterhead({ token, image: dataUrl });
      setLetterhead(dataUrl);
      setNotice(
        "Membrete guardado: ya sale en el PDF y en la dieta de tus pacientes.",
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo subir el membrete. Inténtalo de nuevo.",
      );
    } finally {
      setLetterheadBusy(false);
    }
  }

  async function removeLetterhead() {
    setError(null);
    setNotice(null);
    setLetterheadBusy(true);
    try {
      await api.setNutritionistLetterhead({ token, image: "" });
      setLetterhead(null);
      setNotice("Membrete quitado.");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "No se pudo quitar el membrete.",
      );
    } finally {
      setLetterheadBusy(false);
    }
  }

  async function saveNotes() {
    if (selectedId == null) return;
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      await api.savePatientNotes({
        token,
        patientAccountId: selectedId,
        notes: notesDraft,
      });
      setNotice("Notas de la cita guardadas. Solo tú las ves.");
      await load();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudieron guardar las notas.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function regenerateQr() {
    if (selectedId == null) return;
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      const r = await api.regeneratePatientQrCode({
        token,
        patientAccountId: selectedId,
      });
      setPatientQr({ username: r.username, code: r.code });
      setNotice(
        "Código nuevo generado: el QR viejo ya no entra y el nuevo sale en su próxima dieta.",
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo generar un código nuevo.",
      );
    } finally {
      setBusy(false);
    }
  }

  function setFood(
    mealKey: string,
    index: number,
    field: keyof NutFoodDraft,
    value: string,
  ) {
    setDraft((prev) => ({
      ...prev,
      [mealKey]: {
        ...prev[mealKey],
        foods: prev[mealKey].foods.map((f, i) =>
          i === index ? { ...f, [field]: value } : f,
        ),
      },
    }));
  }

  function setMealNotes(mealKey: string, value: string) {
    setDraft((prev) => ({
      ...prev,
      [mealKey]: { ...prev[mealKey], notes: value },
    }));
  }

  async function saveDiet() {
    if (selectedId == null) return;
    // La dieta se guarda en el formato del servidor: por comida,
    // nombre, calorías, proteína y opciones de alimento + cantidad +
    // calorías. La proteína se escribe por alimento para que el
    // resumen del paciente salga completo.
    const meals = NUT_MEAL_KEYS.map((key) => {
      const foods = draft[key].foods.filter((f) => f.food.trim());
      return {
        name: NUT_MEAL_LABELS[key],
        calories: foods.reduce((s, f) => s + (Number(f.calories) || 0), 0),
        proteinG: foods.reduce((s, f) => s + (Number(f.proteinG) || 0), 0),
        options: foods.map(
          (f) =>
            `${f.food.trim()} — ${f.quantity.trim() || "porción"} (${Number(f.calories) || 0} kcal)`,
        ),
      };
    }).filter((m) => m.options.length > 0);
    if (meals.length === 0) {
      setError("Escribe al menos un alimento en alguna comida.");
      return;
    }
    const diet = {
      meals,
      calories: meals.reduce((s, m) => s + m.calories, 0),
      proteinG: meals.reduce((s, m) => s + m.proteinG, 0),
      notes: NUT_MEAL_KEYS.map((k) => draft[k].notes.trim())
        .filter(Boolean)
        .join(" "),
    };
    if (diet.calories < 500) {
      setError(
        "La dieta debe sumar al menos 500 kcal al día: revisa las calorías de cada alimento.",
      );
      return;
    }
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      const saved = await api.saveDoctorDiet({
        token,
        patientAccountId: selectedId,
        diet,
      });
      setPatientQr(saved.qr ?? null);
      setNotice(
        "Dieta guardada. Tu paciente ya la ve en la app y la baja en PDF.",
      );
      const d = await api.getDoctorDietForPatient({
        token,
        patientAccountId: selectedId,
      });
      setDoctorDiet(d.diet as DietPlan | null);
      setPatientQr(d.qr ?? saved.qr ?? null);
      setDraft(emptyNutDraft());
      await load();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo guardar la dieta. Inténtalo de nuevo.",
      );
    } finally {
      setBusy(false);
    }
  }

  function downloadExcel() {
    downloadCsv(
      "pacientes-nutriologo.csv",
      [
        "Usuario",
        "Nombre",
        "Correo",
        "Edad",
        "Sexo",
        "Peso (kg)",
        "Último peso (kg)",
        "Fecha del último peso",
        "Estatura (cm)",
        "Meta",
        "Alergias",
        "Condiciones",
        "No come",
        "Dieta que ve",
        "Entrenamientos últimos 30 días",
        "Comidas registradas últimos 30 días",
        "Vinculado desde",
      ],
      patients.map((p) => [
        p.username,
        p.name,
        p.email,
        p.age,
        p.sex,
        p.weightKg,
        p.latestWeightKg,
        p.latestEvalDate,
        p.heightCm,
        p.goal,
        (p.allergies ?? []).join(", "),
        (p.conditions ?? []).join(", "),
        (p.notEating ?? []).join(", "),
        p.dietSource === "doctor" ? "La del doctor" : "Automática",
        p.workouts30d,
        p.foodLogs30d,
        p.linkedAt,
      ]),
    );
  }

  const selected = patients.find((p) => p.accountId === selectedId) ?? null;
  const timeline = followup
    ? [
        ...followup.evaluations.map((e) => ({
          date: e.date as string,
          kind: "Peso",
          text: `${e.weightKg} kg · IMC ${e.bmi}`,
        })),
        ...followup.workouts.map((w) => ({
          date: w.date as string,
          kind: "Entrenamiento",
          text: `${w.dayLabel} · ${w.focus}`,
        })),
        ...followup.foodLogs.map((f) => ({
          date: f.date as string,
          kind: "Comida",
          text: `${f.detail} · ${f.calories} kcal`,
        })),
      ].sort((a, b) => b.date.localeCompare(a.date))
    : [];

  return (
    <div className="space-y-6 pt-2">
      <SectionTitle>Panel de nutriólogo</SectionTitle>
      <p className="max-w-prose text-[var(--dim)]">
        {nutName ? `Hola, ${nutName}. ` : ""}Aquí ves solo a tus pacientes:
        su peso, sus entrenamientos, su dieta, su agua y sus medidas. Nadie
        más los ve. Tu código es{" "}
        <strong>{nutCode ?? "…"}</strong>: dáselo a cada paciente para que
        te comparta su avance.
      </p>
      {error && <p className="text-red-500">{error}</p>}
      {notice && <p className="text-emerald-600">{notice}</p>}

      <div className="space-y-2 rounded-lg bg-[var(--surface)] p-4">
        <h3 className="font-display text-xl font-semibold tracking-wide uppercase">
          Tu cobro de este mes
        </h3>
        <p className="text-sm">
          Cada paciente te cuesta <strong>${priceMxn} al mes</strong>:
          cobras la app dentro de tu consulta y le pagas al creador
          ${priceMxn} por cada paciente. Tienes {patients.length} paciente
          {patients.length === 1 ? "" : "s"}: {paidCount} pagado
          {paidCount === 1 ? "" : "s"} y {overdueCount} sin pagar.
        </p>
        <p className="text-sm">
          <strong>Te toca pagar este mes: ${monthlyTotal}.</strong>{" "}
          Cuando pagues, el creador confirma cada pago y se activa por 30 días.
          Sin pago confirmado, el paciente pierde su dieta del doctor y no
          lo puedes atender hasta que se confirme.
        </p>
      </div>

      <div className="space-y-3 rounded-lg bg-[var(--surface)] p-4">
        <h3 className="font-display text-xl font-semibold tracking-wide uppercase">
          Membrete de tu consultorio
        </h3>
        <p className="text-sm text-[var(--dim)]">
          Sube la foto o el logo de tu consultorio: sale arriba en el PDF y en la dieta de tus pacientes, como membrete. Solo tú lo ves.
        </p>
        {letterhead && (
          <img
            src={letterhead}
            alt="Membrete de tu consultorio"
            className="max-h-28 w-auto rounded-lg border border-[var(--border)] bg-white"
          />
        )}
        <div className="flex flex-wrap items-center gap-2">
          <label className="font-display cursor-pointer rounded-lg bg-[var(--surface-alt)] px-4 py-2 text-lg font-bold tracking-wide uppercase">
            {letterheadBusy ? "Subiendo…" : "Subir membrete"}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              disabled={letterheadBusy}
              onChange={(e) => {
                const f = e.target.files?.[0];
                e.target.value = "";
                if (f) void uploadLetterhead(f);
              }}
            />
          </label>
          {letterhead && (
            <button
              type="button"
              disabled={letterheadBusy}
              onClick={() => void removeLetterhead()}
              className="font-display rounded-lg bg-[var(--surface-alt)] px-4 py-2 text-lg font-bold tracking-wide uppercase disabled:opacity-60"
            >
              Quitar membrete
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={downloadExcel}
          className="font-display rounded-lg bg-[var(--accent)] px-5 py-2.5 text-xl font-bold tracking-wide text-[#16181d] uppercase"
        >
          Descargar Excel
        </button>
      </div>

      {patients.length === 0 ? (
        <p className="text-[var(--dim)]">
          Todavía no tienes pacientes. Dales tu código para que te
          compartan su avance.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-lg bg-[var(--surface)]">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th className="px-3 py-2">Paciente</th>
                <th className="px-3 py-2">Peso</th>
                <th className="px-3 py-2">Último peso</th>
                <th className="px-3 py-2">Entrenamientos (30 días)</th>
                <th className="px-3 py-2">Comidas (30 días)</th>
                <th className="px-3 py-2">Dieta que ve</th>
                <th className="px-3 py-2">Pago</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((p) => (
                <tr
                  key={p.accountId}
                  className={`cursor-pointer border-b border-[var(--border)] last:border-0 ${
                    p.accountId === selectedId
                      ? "bg-[var(--surface-alt)]"
                      : ""
                  }`}
                  onClick={() => {
                    if (p.paid) {
                      void selectPatient(p.accountId);
                    } else {
                      setError(
                        "Ese paciente no tiene el pago activo: paga sus $119 y el creador lo confirma para que lo sigas atendiendo.",
                      );
                    }
                  }}
                >
                  <td className="px-3 py-2 font-semibold">
                    {p.name || p.username}
                    <span className="block text-xs font-normal text-[var(--dim)]">
                      @{p.username}
                    </span>
                  </td>
                  <td className="px-3 py-2">{p.weightKg} kg</td>
                  <td className="px-3 py-2">
                    {p.latestWeightKg ? `${p.latestWeightKg} kg` : "—"}
                    {p.latestEvalDate && (
                      <span className="block text-xs text-[var(--dim)]">
                        {p.latestEvalDate}
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-2">{p.workouts30d}</td>
                  <td className="px-3 py-2">{p.foodLogs30d}</td>
                  <td className="px-3 py-2">
                    {p.dietSource === "doctor"
                      ? "La del doctor"
                      : "Automática"}
                  </td>
                  <td className="px-3 py-2">
                    {p.paid ? (
                      <>
                        Pagado
                        {p.paidUntil && (
                          <span className="block text-xs text-[var(--dim)]">
                            hasta{" "}
                            {new Date(p.paidUntil).toLocaleDateString("es-MX")}
                          </span>
                        )}
                      </>
                    ) : p.paymentStatus === "vencido" ? (
                      "Vencido · $119"
                    ) : (
                      "Pendiente · $119"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selected && (
        <div className="space-y-6 rounded-lg bg-[var(--surface)] p-4">
          <h3 className="font-display text-2xl font-semibold tracking-wide uppercase">
            {selected.name || selected.username}
          </h3>
          <div className="grid gap-2 text-sm sm:grid-cols-2">
            <p>
              <strong>Edad:</strong> {selected.age} años ·{" "}
              <strong>Sexo:</strong>{" "}
              {selected.sex === "femenino" ? "Femenino" : "Masculino"}
            </p>
            <p>
              <strong>Peso:</strong> {selected.weightKg} kg ·{" "}
              <strong>Estatura:</strong> {selected.heightCm} cm
            </p>
            <p>
              <strong>Meta:</strong> {GOAL_LABELS[selected.goal] ?? selected.goal}
            </p>
            <p>
              <strong>Agua al día:</strong> unos {selected.waterLiters}{" "}
              litros
            </p>
            <p>
              <strong>Alergias:</strong>{" "}
              {(selected.allergies ?? []).join(", ") || "Ninguna"}
            </p>
            <p>
              <strong>Condiciones:</strong>{" "}
              {(selected.conditions ?? []).join(", ") || "Ninguna"}
            </p>
            <p>
              <strong>No come:</strong>{" "}
              {(selected.notEating ?? []).join(", ") || "De todo"}
            </p>
            <p>
              <strong>Dieta que ve:</strong>{" "}
              {selected.dietSource === "doctor"
                ? "La del doctor"
                : "Automática"}
            </p>
          </div>

          {busy && !followup && <p>Cargando seguimiento…</p>}

          {followup && (
            <>
              <section aria-label="Bitácora de seguimiento">
                <h4 className="font-display text-xl font-semibold tracking-wide uppercase">
                  Bitácora de seguimiento
                </h4>
                {timeline.length === 0 ? (
                  <p className="mt-2 text-[var(--dim)]">
                    Este paciente todavía no tiene registros de peso,
                    entrenamientos ni comidas.
                  </p>
                ) : (
                  <ul className="mt-3 space-y-2">
                    {timeline.slice(0, 30).map((t, i) => (
                      <li key={`${t.date}-${t.kind}-${i}`} className="text-sm">
                        <strong>{t.date}</strong> · {t.kind}: {t.text}
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              <section aria-label="Notas de la cita">
                <h4 className="font-display text-xl font-semibold tracking-wide uppercase">
                  Notas de la cita
                </h4>
                <p className="mt-1 text-sm text-[var(--dim)]">
                  Tus notas privadas de este paciente: solo tú las ves.
                </p>
                <textarea
                  className={`${inputCls} mt-3 min-h-24`}
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  placeholder="Qué se habló en la cita, qué sigue, qué vigilar…"
                  maxLength={2000}
                />
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void saveNotes()}
                  className="font-display mt-2 rounded-lg bg-[var(--surface-alt)] px-4 py-2 text-lg font-bold tracking-wide uppercase disabled:opacity-60"
                >
                  Guardar notas
                </button>
              </section>

              {doctorDiet && (
                <section aria-label="Dieta actual del doctor">
                  <h4 className="font-display text-xl font-semibold tracking-wide uppercase">
                    Dieta actual que le hiciste
                  </h4>
                  <div className="mt-3 grid gap-4 lg:grid-cols-2">
                    {doctorDiet.meals.map((meal) => (
                      <MealCard key={meal.name} meal={meal} photos={dietPhotos} />
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-[var(--dim)]">
                    {doctorDiet.calories} kcal · {doctorDiet.proteinG} g de
                    proteína al día. Guardar una dieta nueva reemplaza esta.
                  </p>
                </section>
              )}

              {patientQr && (
                <section aria-label="Código QR de entrada del paciente">
                  <h4 className="font-display text-xl font-semibold tracking-wide uppercase">
                    QR de entrada
                  </h4>
                  <p className="mt-1 text-sm text-[var(--dim)]">
                    Este QR va en cada dieta que le haces: al escanearlo entra directo a la app, solo si su pago está activo.
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    <QrImage
                      username={patientQr.username}
                      code={patientQr.code}
                    />
                    <div className="space-y-2 text-sm">
                      <p className="font-semibold">Escanea para entrar</p>
                      <p>Usuario: {patientQr.username}</p>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => void regenerateQr()}
                        className="font-display rounded-lg bg-[var(--surface-alt)] px-4 py-2 text-lg font-bold tracking-wide uppercase disabled:opacity-60"
                      >
                        Generar código nuevo
                      </button>
                      <p className="text-[var(--dim)]">
                        Si se genera uno nuevo, el QR viejo ya no entra.
                      </p>
                    </div>
                  </div>
                </section>
              )}

              <section aria-label="Hacerle su dieta">
                <h4 className="font-display text-xl font-semibold tracking-wide uppercase">
                  Hacerle su dieta
                </h4>
                <p className="mt-1 text-sm text-[var(--dim)]">
                  Escribe cada comida con alimento, cantidad y calorías. Queda guardada en su app: él la ve con todas las opciones y la baja en PDF para imprimirla.
                </p>
                <div className="mt-4 space-y-5">
                  {NUT_MEAL_KEYS.map((key) => (
                    <div key={key} className="space-y-2">
                      <h5 className="font-semibold">
                        {NUT_MEAL_LABELS[key]}
                      </h5>
                      {draft[key].foods.map((f, i) => (
                        <div
                          key={i}
                          className="grid grid-cols-[1fr_1fr_4rem_4rem] gap-2"
                        >
                          <input
                            className={inputCls}
                            value={f.food}
                            onChange={(e) =>
                              setFood(key, i, "food", e.target.value)
                            }
                            placeholder="Alimento"
                          />
                          <input
                            className={inputCls}
                            value={f.quantity}
                            onChange={(e) =>
                              setFood(key, i, "quantity", e.target.value)
                            }
                            placeholder="Cantidad (ej. 2 piezas)"
                          />
                          <input
                            className={inputCls}
                            value={f.calories}
                            onChange={(e) =>
                              setFood(
                                key,
                                i,
                                "calories",
                                e.target.value.replace(/\D/g, ""),
                              )
                            }
                            placeholder="kcal"
                            inputMode="numeric"
                          />
                          <input
                            className={inputCls}
                            value={f.proteinG}
                            onChange={(e) =>
                              setFood(
                                key,
                                i,
                                "proteinG",
                                e.target.value.replace(/\D/g, ""),
                              )
                            }
                            placeholder="prot. g"
                            inputMode="numeric"
                          />
                        </div>
                      ))}
                      <input
                        className={inputCls}
                        value={draft[key].notes}
                        onChange={(e) => setMealNotes(key, e.target.value)}
                        placeholder="Nota para esta comida (opcional)"
                      />
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  disabled={busy}
                  onClick={saveDiet}
                  className="font-display mt-4 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
                >
                  {busy ? "Guardando…" : "Guardar dieta"}
                </button>
              </section>
            </>
          )}
        </div>
      )}
    </div>
  );
}

/* --------------------- Panel del dueño del gimnasio --------------------- */

// Solo la cuenta del dueño de un gym ve este panel: agrega a cada
// cliente a mano (nombre + apellido) y la página le genera su usuario
// y su contraseña (la contraseña es el código). Cada mes marca quién
// pagó su mes en el gym: al que pagó se le activa el acceso 30 días;
// al que no, se le cierra. El dueño solo ve a sus clientes.
type GymOwnerMemberRow = Awaited<
  ReturnType<typeof api.listMyGymMembers>
>["members"][number];

function GymOwnerPanel({ token }: { token: string }) {
  const [gym, setGym] = useState<Awaited<
    ReturnType<typeof api.listMyGymMembers>
  >["gym"] | null>(null);
  const [members, setMembers] = useState<GymOwnerMemberRow[]>([]);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [created, setCreated] = useState<{
    firstName: string;
    lastName: string;
    username: string;
    password: string;
  } | null>(null);
  const [newPass, setNewPass] = useState<{
    username: string;
    password: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const r = await api.listMyGymMembers({ token });
      setGym(r.gym);
      setMembers(r.members);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo cargar tu panel del gym.",
      );
    }
  }, [token]);
  useEffect(() => {
    void load();
  }, [load]);

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("No se pudo copiar: cópialo a mano.");
    }
  };

  const addMember = async (e: FormEvent) => {
    e.preventDefault();
    if (firstName.trim().length < 2 || lastName.trim().length < 2) {
      setError("Escribe el nombre y el apellido del cliente.");
      return;
    }
    setError(null);
    setNotice(null);
    setCreated(null);
    setNewPass(null);
    setBusy("add");
    try {
      const r = await api.addGymMember({
        token,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
      });
      setCreated({
        firstName: r.firstName,
        lastName: r.lastName,
        username: r.username,
        password: r.password,
      });
      setNotice(
        `Cliente agregado: ${r.firstName} ${r.lastName}. Entrégale su usuario y su contraseña.`,
      );
      setFirstName("");
      setLastName("");
      await load();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "No se pudo agregar al cliente.",
      );
    } finally {
      setBusy(null);
    }
  };

  const setPaid = async (m: GymOwnerMemberRow, paid: boolean) => {
    setError(null);
    setNotice(null);
    setBusy(`paid-${m.accountId}`);
    try {
      await api.setGymMemberPaid({
        token,
        memberAccountId: m.accountId,
        paid,
      });
      setNotice(
        paid
          ? `${m.firstName} ${m.lastName} marcado como pagado: tiene acceso por 30 días.`
          : `${m.firstName} ${m.lastName} sin acceso: no se marcó su pago.`,
      );
      await load();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo cambiar el pago del cliente.",
      );
    } finally {
      setBusy(null);
    }
  };

  const resetPassword = async (m: GymOwnerMemberRow) => {
    setError(null);
    setNotice(null);
    setCreated(null);
    setBusy(`pass-${m.accountId}`);
    try {
      const r = await api.resetGymMemberPassword({
        token,
        memberAccountId: m.accountId,
      });
      setNewPass({ username: r.username, password: r.password });
      setNotice(
        `Nueva contraseña para ${m.firstName} ${m.lastName}: entrégasela, la anterior ya no funciona.`,
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo generar la contraseña nueva.",
      );
    } finally {
      setBusy(null);
    }
  };

  return (
    <section aria-label="Panel del gym" className="mt-4">
      <SectionTitle>Panel del gym</SectionTitle>
      {gym == null ? (
        <p className="mt-2 font-semibold">
          {error ?? "Cargando tu panel…"}
        </p>
      ) : (
        <>
          <p className="mt-1 text-sm text-[var(--dim)]">
            {gym.name} · Código del gym: <strong>{gym.code}</strong> · Tu
            pago a Salvador:{" "}
            <strong>
              {gymEstado({
                status: gym.status,
                activeUntil: gym.activeUntil,
              } as GymRow)}
            </strong>
            {gym.activeUntil
              ? ` · acceso hasta ${fmtFechaCorta(gym.activeUntil)}`
              : ""}
            . Solo tú ves a tus clientes.
          </p>
          <p className="mt-2 text-sm">
            Agrega a cada cliente con su nombre y apellido: la página le da su usuario y su contraseña (la contraseña es el código). Cada mes marca quién pagó en el gym: al que pagó se le activa el acceso por 30 días; al que no, se le cierra.
          </p>
          {error && (
            <p role="alert" className="mt-3 font-semibold text-[var(--accent-2)]">
              {error}
            </p>
          )}
          {notice && (
            <p role="status" className="mt-3 rounded-lg bg-[var(--surface-alt)] px-3 py-2 font-semibold">
              {notice}
            </p>
          )}
          <form
            onSubmit={addMember}
            className="mt-4 flex flex-wrap items-end gap-2 rounded-xl bg-[var(--surface)] p-4"
          >
            <div className="min-w-40 flex-1">
              <Field label="Nombre del cliente">
                <input
                  className={inputCls}
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Ejemplo: María"
                />
              </Field>
            </div>
            <div className="min-w-40 flex-1">
              <Field label="Apellido del cliente">
                <input
                  className={inputCls}
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Ejemplo: García"
                />
              </Field>
            </div>
            <button
              type="submit"
              disabled={busy === "add"}
              className="font-display rounded-lg bg-[var(--accent)] px-4 py-2.5 text-lg font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
            >
              {busy === "add" ? "Agregando…" : "Agregar cliente"}
            </button>
          </form>
          {created && (
            <div
              role="status"
              className="mt-3 rounded-xl bg-[var(--accent)] p-4 text-[#16181d]"
            >
              <p className="font-display text-2xl leading-none font-bold tracking-wide uppercase">
                Datos de {created.firstName} {created.lastName}
              </p>
              <p className="mt-2">
                Usuario: <strong>{created.username}</strong>
              </p>
              <p>
                Contraseña (código): <strong>{created.password}</strong>
              </p>
              <p className="mt-1 text-sm">
                Entrégale estos datos: con ellos entra a la app. La
                contraseña solo se muestra esta vez.
              </p>
              <button
                type="button"
                onClick={() =>
                  void copyText(
                    `Usuario: ${created.username}\nContraseña: ${created.password}`,
                  )
                }
                className="mt-2 rounded-lg bg-black/10 px-3 py-1.5 font-bold"
              >
                {copied ? "Copiado" : "Copiar usuario y contraseña"}
              </button>
            </div>
          )}
          {newPass && (
            <div
              role="status"
              className="mt-3 rounded-xl bg-[var(--accent)] p-4 text-[#16181d]"
            >
              <p className="font-display text-2xl leading-none font-bold tracking-wide uppercase">
                Contraseña nueva
              </p>
              <p className="mt-2">
                Usuario: <strong>{newPass.username}</strong>
              </p>
              <p>
                Contraseña nueva: <strong>{newPass.password}</strong>
              </p>
              <p className="mt-1 text-sm">
                Entrégasela al cliente: la anterior ya no funciona.
              </p>
            </div>
          )}
          {members.length === 0 ? (
            <p className="mt-4 font-semibold">
              Todavía no has agregado clientes. Agrega al primero con su
              nombre y apellido.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {members.map((m) => (
                <li
                  key={m.accountId}
                  className="rounded-lg bg-[var(--surface)] px-3 py-3"
                >
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <p className="font-display text-xl leading-none font-bold">
                      {m.firstName} {m.lastName}
                    </p>
                    <p className="text-sm font-semibold">
                      Usuario: <strong>{m.username}</strong> · {m.userCode}
                    </p>
                    <p className="text-sm font-semibold">
                      Estado:{" "}
                      <strong>
                        {m.accessActive ? "Con acceso" : "Sin acceso"}
                      </strong>
                    </p>
                    <p className="text-sm">
                      Acceso hasta {fmtFechaCorta(m.accessUntil)}
                    </p>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {m.paid ? (
                      <button
                        type="button"
                        disabled={busy === `paid-${m.accountId}`}
                        onClick={() => void setPaid(m, false)}
                        className="font-display rounded-lg bg-[var(--surface-alt)] px-3 py-2 text-base font-bold tracking-wide uppercase disabled:opacity-60"
                      >
                        Quitar acceso
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={busy === `paid-${m.accountId}`}
                        onClick={() => void setPaid(m, true)}
                        className="font-display rounded-lg bg-[var(--accent)] px-3 py-2 text-base font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
                      >
                        Marcar pagado
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={busy === `pass-${m.accountId}`}
                      onClick={() => void resetPassword(m)}
                      className="font-display rounded-lg bg-[var(--surface-alt)] px-3 py-2 text-base font-bold tracking-wide uppercase disabled:opacity-60"
                    >
                      Nueva contraseña
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  );
}

/* --------------------- Aprobación de nutriólogos --------------------- */

// Solo el creador ve esto, junto al panel de gimnasios: revisa cada
// solicitud de nutriólogo, verifica su cédula contra el Registro
// Nacional de Profesionistas de la SEP y la aprueba o la rechaza. Sin
// cédula verificada y sin aprobación, el panel del nutriólogo no se
// abre.
function OwnerNutritionistPanel({ token }: { token: string }) {
  const [apps, setApps] = useState<
    Awaited<ReturnType<typeof api.listNutritionistApplications>>["nutritionists"]
  >([]);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const r = await api.listNutritionistApplications({ token });
      setApps(r.nutritionists);
    } catch {
      // Sin conexión: se queda como estaba.
    }
  }, [token]);
  useEffect(() => {
    void load();
  }, [load]);

  async function run(
    key: string,
    fn: () => Promise<unknown>,
    doneMsg?: string,
  ) {
    setError(null);
    setNotice(null);
    setBusyId(key);
    try {
      await fn();
      if (doneMsg) setNotice(doneMsg);
      await load();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "No se pudo hacer esa acción.",
      );
    } finally {
      setBusyId(null);
    }
  }

  const cedulaLabel: Record<string, string> = {
    verificada: "Verificada",
    pendiente: "Pendiente",
    no_encontrada: "No encontrada",
    nombre_no_coincide: "El nombre no coincide",
    portal_no_responde: "El portal no responde",
    no_valida: "No válida",
  };

  return (
    <div className="space-y-4 rounded-lg bg-[var(--surface)] p-4">
      <h3 className="font-display text-2xl font-semibold tracking-wide uppercase">
        Nutriologos
      </h3>
      <p className="text-sm text-[var(--dim)]">
        Todo automático: el nutriólogo se registra, su cédula se verifica sola en la SEP y su panel se abre con su código, sin que apruebes nada. Aquí solo ves y, si quieres, pausas o rechazas después. El nutriólogo paga $119 al mes por cada paciente: cobra la app dentro de su consulta y te paga a ti $119 por paciente; puede cobrarle al paciente lo que quiera en su consulta. Tú confirmas el pago por paciente y se activa por 30 días. Nadie queda gratis solo: si quieres darle gratis a alguno, márcalo tú a mano.
      </p>
      {error && <p className="text-red-500">{error}</p>}
      {notice && <p className="text-emerald-600">{notice}</p>}
      {apps.length === 0 ? (
        <p className="text-[var(--dim)]">
          No hay solicitudes de nutriólogos.
        </p>
      ) : (
        <div className="space-y-3">
          {apps.map((a) => (
            <div
              key={a.id}
              className="space-y-2 rounded-lg bg-[var(--surface-alt)] p-3"
            >
              <p className="font-semibold">
                {a.name} · @{a.username}
              </p>
              <p className="text-sm text-[var(--dim)]">
                {a.email} · Cédula {a.cedula} ·{" "}
                {cedulaLabel[a.cedulaStatus] ?? a.cedulaStatus}
                {a.cedulaDetail ? ` (${a.cedulaDetail})` : ""}
              </p>
              <p className="text-sm">
                Estado:{" "}
                <strong>
                  {a.status === "aprobado"
                    ? "Aprobado"
                    : a.status === "rechazado"
                      ? "Rechazado"
                      : a.status === "pausado"
                        ? "Pausado"
                        : "Pendiente"}
                </strong>
                {a.code ? ` · Código ${a.code}` : ""}
                {a.freeForever ? " · Gratis de por vida" : ""}
                {a.hasLetterhead ? " · Con membrete" : ""}
              </p>
              {a.status === "aprobado" && (
                <div className="space-y-2 rounded-lg bg-[var(--surface)] p-3 text-sm">
                  <p className="font-semibold">
                    Cobro por paciente: {a.patientsPaid} pagado
                    {a.patientsPaid === 1 ? "" : "s"} ·{" "}
                    {a.patientsOverdue} sin pagar · Te debe este mes: $
                    {a.monthlyTotal}
                  </p>
                  {a.patients.length === 0 ? (
                    <p className="text-[var(--dim)]">
                      Todavía no tiene pacientes ligados.
                    </p>
                  ) : (
                    <ul className="space-y-2">
                      {a.patients.map((p) => (
                        <li
                          key={p.accountId}
                          className="flex flex-wrap items-center gap-2"
                        >
                          <span className="font-semibold">
                            {p.name || p.username}
                          </span>
                          <span className="text-[var(--dim)]">
                            {p.paid
                              ? `Pagado hasta ${p.paidUntil ? new Date(p.paidUntil).toLocaleDateString("es-MX") : "—"}`
                              : p.paymentStatus === "vencido"
                                ? "Vencido"
                                : "Pendiente"}
                          </span>
                          {!p.paid && (
                            <button
                              type="button"
                              disabled={busyId != null}
                              onClick={() =>
                                run(
                                  `pay-${a.id}-${p.accountId}`,
                                  () =>
                                    api.confirmNutritionistPatientPayment({
                                      token,
                                      nutritionistId: a.id,
                                      patientAccountId: p.accountId,
                                      method: "Transferencia",
                                    }),
                                  `Pago confirmado para ${p.name || p.username}: activo por 30 días.`,
                                )
                              }
                              className="rounded-lg bg-[var(--accent)] px-3 py-1 text-sm font-semibold text-[#16181d] disabled:opacity-60"
                            >
                              Confirmar pago $119
                            </button>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={busyId != null}
                  onClick={() =>
                    run(`retry-${a.id}`, () =>
                      api.retryCedulaCheck({ token, nutritionistId: a.id }),
                    )
                  }
                  className="rounded-lg bg-[var(--surface)] px-3 py-1.5 text-sm font-semibold disabled:opacity-60"
                >
                  Verificar cédula
                </button>
                <button
                  type="button"
                  disabled={busyId != null}
                  onClick={() =>
                    run(
                      `manual-${a.id}`,
                      () =>
                        api.verifyCedulaManual({
                          token,
                          nutritionistId: a.id,
                        }),
                      "Cédula verificada a mano.",
                    )
                  }
                  className="rounded-lg bg-[var(--surface)] px-3 py-1.5 text-sm font-semibold disabled:opacity-60"
                >
                  Verificar a mano
                </button>
                <button
                  type="button"
                  disabled={busyId != null}
                  onClick={() =>
                    run(
                      `reject-${a.id}`,
                      () =>
                        api.rejectNutritionist({
                          token,
                          nutritionistId: a.id,
                        }),
                      "Solicitud rechazada.",
                    )
                  }
                  className="rounded-lg bg-[var(--surface)] px-3 py-1.5 text-sm font-semibold disabled:opacity-60"
                >
                  Rechazar
                </button>
                {a.status === "aprobado" && (
                  <button
                    type="button"
                    disabled={busyId != null}
                    onClick={() =>
                      run(`pause-${a.id}`, () =>
                        api.setNutritionistStatus({
                          token,
                          nutritionistId: a.id,
                          status: "pausado",
                        }),
                      )
                    }
                    className="rounded-lg bg-[var(--surface)] px-3 py-1.5 text-sm font-semibold disabled:opacity-60"
                  >
                    Pausar
                  </button>
                )}
                {a.status === "pausado" && (
                  <button
                    type="button"
                    disabled={busyId != null}
                    onClick={() =>
                      run(`resume-${a.id}`, () =>
                        api.setNutritionistStatus({
                          token,
                          nutritionistId: a.id,
                          status: "aprobado",
                        }),
                      )
                    }
                    className="rounded-lg bg-[var(--surface)] px-3 py-1.5 text-sm font-semibold disabled:opacity-60"
                  >
                    Reanudar
                  </button>
                )}
                {a.status === "aprobado" && (
                  <button
                    type="button"
                    disabled={busyId != null}
                    onClick={() =>
                      run(
                        `regen-${a.id}`,
                        () =>
                          api.regenerateNutritionistCode({
                            token,
                            nutritionistId: a.id,
                          }),
                        "Código nuevo generado.",
                      )
                    }
                    className="rounded-lg bg-[var(--surface)] px-3 py-1.5 text-sm font-semibold disabled:opacity-60"
                  >
                    Nuevo código
                  </button>
                )}
                {a.status === "aprobado" && (
                  <button
                    type="button"
                    disabled={busyId != null}
                    onClick={() =>
                      run(
                        `free-${a.id}`,
                        () =>
                          api.setNutritionistFreeForever({
                            token,
                            nutritionistId: a.id,
                            free: !a.freeForever,
                          }),
                        a.freeForever
                          ? "Ya no es gratis de por vida."
                          : "Marcado gratis de por vida.",
                      )
                    }
                    className="rounded-lg bg-[var(--surface)] px-3 py-1.5 text-sm font-semibold disabled:opacity-60"
                  >
                    {a.freeForever ? "Quitar gratis" : "Gratis de por vida"}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function OwnerGymPanels({ token }: { token: string }) {
  const [tab, setTab] = useState<"gyms" | "individuales">("gyms");
  const [gyms, setGyms] = useState<GymRow[] | null>(null);
  const [users, setUsers] = useState<IndividualUserRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [newGymName, setNewGymName] = useState("");
  const [amounts, setAmounts] = useState<Record<number, string>>({});
  const [references, setReferences] = useState<Record<number, string>>({});
  // Dueño de cada gym (solo el creador lo asigna): usuario y
  // contraseña con los que el dueño entra a su propio panel.
  const [ownerUsernames, setOwnerUsernames] = useState<Record<number, string>>({});
  const [ownerPasswords, setOwnerPasswords] = useState<Record<number, string>>({});
  // Interruptor "Oferta para nuevos usuarios" (solo el creador):
  // prendida, los nuevos pagan $99 los primeros 2 meses y $119 desde
  // el tercer mes; apagada, todos pagan $119 desde el primer mes.
  const [offerOn, setOfferOn] = useState<boolean | null>(null);

  const refresh = () => {
    api
      .listGyms({ token })
      .then((r) => setGyms(r.gyms))
      .catch((e) =>
        setError(e instanceof Error ? e.message : "No se pudo cargar los gimnasios."),
      );
    api
      .listIndividualUsers({ token })
      .then((r) => {
        setUsers(r.users);
        setOfferOn(r.newUserOffer);
      })
      .catch((e) =>
        setError(e instanceof Error ? e.message : "No se pudo cargar los usuarios."),
      );
  };
  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const today = new Date().toISOString().slice(0, 10);

  const downloadGymsCsv = () => {
    if (!gyms) return;
    const rows: (string | number | null)[][] = [];
    for (const g of gyms) {
      const pago = gymEstado(g) === "Pagando" ? "sí" : "no";
      if (g.members.length === 0) {
        rows.push([g.name, g.code, "", "", pago, fmtFechaCorta(g.activeUntil)]);
      } else {
        for (const m of g.members) {
          rows.push([
            g.name,
            g.code,
            m.userCode,
            m.email,
            pago,
            fmtFechaCorta(m.activeUntil),
          ]);
        }
      }
    }
    downloadCsv(
      `gimnasios-${today}.csv`,
      ["Gimnasio", "Código del gym", "Socio (código de usuario)", "Correo", "Pagó el gym", "Acceso hasta"],
      rows,
    );
  };

  const downloadUsersCsv = () => {
    if (!users) return;
    downloadCsv(
      `usuarios-individuales-${today}.csv`,
      ["Código de usuario", "Usuario", "Correo", "Pagó", "Mes de membresía", "Acceso hasta", "Fecha de registro"],
      users.map((u) => [
        u.userCode,
        u.username,
        u.email,
        u.pago,
        u.membershipMonth != null ? `Mes ${u.membershipMonth}` : "",
        fmtFechaCorta(u.activeUntil),
        fmtFechaCorta(u.createdAt),
      ]),
    );
  };

  const toggleOffer = async () => {
    if (offerOn === null) return;
    const next = !offerOn;
    setError(null);
    setNotice(null);
    setBusy("offer");
    try {
      const res = await api.setNewUserOffer({ token, on: next });
      setOfferOn(res.newUserOffer);
      setNotice(
        res.newUserOffer
          ? "Oferta prendida: nuevos pagan $99 los primeros 2 meses y $119 desde el tercer mes."
          : "Oferta apagada: todos pagan $119 desde el primer mes.",
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo cambiar la oferta.");
    } finally {
      setBusy(null);
    }
  };

  const createGym = async (e: FormEvent) => {
    e.preventDefault();
    if (newGymName.trim().length < 2) {
      setError("Escribe el nombre del gimnasio.");
      return;
    }
    setError(null);
    setNotice(null);
    setBusy("create");
    try {
      const res = await api.createGym({ token, name: newGymName.trim() });
      setNotice(
        `Gimnasio creado: ${res.gym.name}. Su código es ${res.gym.code}: pásaselo al gym para que sus socios entren.`,
      );
      setNewGymName("");
      refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo crear el gimnasio.");
    } finally {
      setBusy(null);
    }
  };

  const confirmPayment = async (g: GymRow) => {
    const amount = Number(amounts[g.id] ?? "1990");
    if (!Number.isFinite(amount) || amount < 1) {
      setError("Escribe el monto que pagó el gimnasio.");
      return;
    }
    setError(null);
    setNotice(null);
    setBusy(`pay-${g.id}`);
    try {
      const res = await api.confirmGymPayment({
        token,
        gymId: g.id,
        amount,
        reference: references[g.id] ?? "",
        method: "transferencia",
      });
      setNotice(
        `Pago de ${g.name} confirmado: acceso hasta el ${fmtFechaCorta(res.activeUntil)}.`,
      );
      refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo confirmar el pago.");
    } finally {
      setBusy(null);
    }
  };

  const toggleStatus = async (g: GymRow) => {
    const next = g.status === "pausado" ? "activo" : "pausado";
    setError(null);
    setNotice(null);
    setBusy(`status-${g.id}`);
    try {
      await api.setGymStatus({ token, gymId: g.id, status: next });
      setNotice(
        next === "pausado"
          ? `${g.name} pausado: sus socios ya no pueden entrar.`
          : `${g.name} reactivado: sus socios vuelven a entrar.`,
      );
      refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo cambiar el estado.");
    } finally {
      setBusy(null);
    }
  };

  const regenCode = async (g: GymRow) => {
    setError(null);
    setNotice(null);
    setBusy(`code-${g.id}`);
    try {
      const res = await api.regenerateGymCode({ token, gymId: g.id });
      setNotice(`Nuevo código de ${g.name}: ${res.code}. El código anterior ya no funciona.`);
      refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo generar el código.");
    } finally {
      setBusy(null);
    }
  };

  const assignOwner = async (g: GymRow) => {
    const username = (ownerUsernames[g.id] ?? "").trim().toLowerCase();
    const password = ownerPasswords[g.id] ?? "";
    if (username.length < 3) {
      setError("Escribe el usuario del dueño del gimnasio (mínimo 3 caracteres).");
      return;
    }
    if (password.length < 6) {
      setError("La contraseña del dueño: 6 caracteres o más.");
      return;
    }
    setError(null);
    setNotice(null);
    setBusy(`owner-${g.id}`);
    try {
      const res = await api.setGymOwner({ token, gymId: g.id, username, password });
      setNotice(
        `Dueño de ${g.name}: ${res.ownerUsername}. Entrégale su usuario y su contraseña para que entre a su panel.`,
      );
      setOwnerPasswords((prev) => ({ ...prev, [g.id]: "" }));
      refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo asignar al dueño.");
    } finally {
      setBusy(null);
    }
  };

  const tabBtn =
    "font-display rounded-lg px-4 py-2 text-lg font-bold tracking-wide uppercase";
  return (
    <section
      aria-label="Gimnasios y usuarios individuales"
      className="mt-4 rounded-xl bg-[var(--surface)] p-4"
    >
      <h2 className="font-display text-2xl font-semibold tracking-wide uppercase">
        Gimnasios y usuarios
      </h2>
      <p className="mt-1 text-sm text-[var(--dim)]">
        Solo tú ves estos paneles, como creador. El Excel trae los datos de ahorita: cada usuario nuevo ya sale en la siguiente descarga, sin anotar nada a mano.
      </p>
      <div className="mt-3 rounded-lg bg-[var(--surface-alt)] px-3 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-bold">Oferta para nuevos usuarios</p>
          <button
            type="button"
            disabled={busy === "offer" || offerOn === null}
            onClick={() => void toggleOffer()}
            className="font-display rounded-lg bg-[var(--accent)] px-3 py-1.5 text-base font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
          >
            {busy === "offer"
              ? "Guardando…"
              : offerOn === null
                ? "Cargando…"
                : offerOn
                  ? "Prendida"
                  : "Apagada"}
          </button>
        </div>
        <p className="mt-1 text-sm text-[var(--dim)]">
          Precio regular: $119 al mes. Prendida: los nuevos pagan
          $99 los primeros 2 meses y $119 desde el tercer mes. Apagada:
          todos pagan $119 desde el primer mes.
        </p>
      </div>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => setTab("gyms")}
          className={`${tabBtn} ${tab === "gyms" ? "bg-[var(--accent)] text-[#16181d]" : "bg-[var(--surface-alt)]"}`}
        >
          Gimnasios
        </button>
        <button
          type="button"
          onClick={() => setTab("individuales")}
          className={`${tabBtn} ${tab === "individuales" ? "bg-[var(--accent)] text-[#16181d]" : "bg-[var(--surface-alt)]"}`}
        >
          Usuarios individuales
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-3 font-semibold text-[var(--accent-2)]">
          {error}
        </p>
      )}
      {notice && (
        <p role="status" className="mt-3 rounded-lg bg-[var(--surface-alt)] px-3 py-2 font-semibold">
          {notice}
        </p>
      )}

      {tab === "gyms" ? (
        <div className="mt-4">
          <form onSubmit={createGym} className="flex flex-wrap items-end gap-2">
            <div className="min-w-52 flex-1">
              <Field label="Nombre del gimnasio nuevo">
                <input
                  className={inputCls}
                  value={newGymName}
                  onChange={(e) => setNewGymName(e.target.value)}
                  placeholder="Ejemplo: Iron Gym Cancún"
                />
              </Field>
            </div>
            <button
              type="submit"
              disabled={busy === "create"}
              className="font-display rounded-lg bg-[var(--accent)] px-4 py-2.5 text-lg font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
            >
              {busy === "create" ? "Creando…" : "Crear gimnasio"}
            </button>
            <button
              type="button"
              onClick={downloadGymsCsv}
              disabled={!gyms}
              className="font-display rounded-lg bg-[var(--surface-alt)] px-4 py-2.5 text-lg font-bold tracking-wide uppercase disabled:opacity-60"
            >
              Descargar Excel
            </button>
          </form>
          {!gyms ? (
            <p className="mt-4 font-semibold">Cargando gimnasios…</p>
          ) : gyms.length === 0 ? (
            <p className="mt-4 font-semibold">
              Aún no hay gimnasios. Crea el primero y pásale su código para que sus socios entren.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {gyms.map((g) => (
                <li
                  key={g.id}
                  className="rounded-lg bg-[var(--surface-alt)] px-3 py-3"
                >
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <p className="font-display text-xl leading-none font-bold">
                      {g.name}
                    </p>
                    <p className="text-sm font-semibold">
                      Código: <strong>{g.code}</strong>
                    </p>
                    <p className="text-sm font-semibold">
                      Estado: <strong>{gymEstado(g)}</strong>
                    </p>
                    <p className="text-sm">
                      {g.memberCount} {g.memberCount === 1 ? "socio" : "socios"} · desde{" "}
                      {fmtFechaCorta(g.createdAt)}
                      {g.activeUntil
                        ? ` · acceso hasta ${fmtFechaCorta(g.activeUntil)}`
                        : ""}
                    </p>
                  </div>
                  <p className="mt-2 text-sm text-[var(--dim)]">
                    Mensualidad del gimnasio: $1,990 al mes.
                  </p>
                  <div className="mt-3 flex flex-wrap items-end gap-2">
                    <div className="w-28">
                      <Field label="Monto pagado ($)">
                        <input
                          className={inputCls}
                          inputMode="numeric"
                          value={amounts[g.id] ?? "1990"}
                          onChange={(e) =>
                            setAmounts((prev) => ({ ...prev, [g.id]: e.target.value }))
                          }
                        />
                      </Field>
                    </div>
                    <div className="min-w-40 flex-1">
                      <Field label="Referencia (opcional)">
                        <input
                          className={inputCls}
                          value={references[g.id] ?? ""}
                          onChange={(e) =>
                            setReferences((prev) => ({ ...prev, [g.id]: e.target.value }))
                          }
                          placeholder="Lo que viste en tu banco"
                        />
                      </Field>
                    </div>
                    <button
                      type="button"
                      disabled={busy === `pay-${g.id}`}
                      onClick={() => void confirmPayment(g)}
                      className="font-display rounded-lg bg-[var(--accent)] px-3 py-2 text-base font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
                    >
                      {busy === `pay-${g.id}` ? "Confirmando…" : "Confirmar pago"}
                    </button>
                    <button
                      type="button"
                      disabled={busy === `status-${g.id}`}
                      onClick={() => void toggleStatus(g)}
                      className="font-display rounded-lg bg-[var(--surface)] px-3 py-2 text-base font-bold tracking-wide uppercase disabled:opacity-60"
                    >
                      {g.status === "pausado" ? "Reanudar" : "Pausar"}
                    </button>
                    <button
                      type="button"
                      disabled={busy === `code-${g.id}`}
                      onClick={() => void regenCode(g)}
                      className="font-display rounded-lg bg-[var(--surface)] px-3 py-2 text-base font-bold tracking-wide uppercase disabled:opacity-60"
                    >
                      Nuevo código
                    </button>
                  </div>
                  <div className="mt-3 flex flex-wrap items-end gap-2 rounded-lg bg-[var(--surface)] px-3 py-3">
                    <p className="w-full text-sm">
                      Dueño:{" "}
                      <strong>
                        {g.ownerUsername ? g.ownerUsername : "Sin dueño todavía"}
                      </strong>
                      . El dueño entra a su panel para agregar a sus
                      clientes y marcar cada mes quién pagó.
                    </p>
                    <div className="w-44">
                      <Field label="Usuario del dueño">
                        <input
                          className={inputCls}
                          value={ownerUsernames[g.id] ?? g.ownerUsername}
                          onChange={(e) =>
                            setOwnerUsernames((prev) => ({
                              ...prev,
                              [g.id]: e.target.value,
                            }))
                          }
                          placeholder="Ejemplo: gym-hit-fit"
                        />
                      </Field>
                    </div>
                    <div className="w-44">
                      <Field label="Contraseña del dueño">
                        <input
                          className={inputCls}
                          type="password"
                          value={ownerPasswords[g.id] ?? ""}
                          onChange={(e) =>
                            setOwnerPasswords((prev) => ({
                              ...prev,
                              [g.id]: e.target.value,
                            }))
                          }
                          placeholder="Mínimo 6 caracteres"
                        />
                      </Field>
                    </div>
                    <button
                      type="button"
                      disabled={busy === `owner-${g.id}`}
                      onClick={() => void assignOwner(g)}
                      className="font-display rounded-lg bg-[var(--accent)] px-3 py-2 text-base font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
                    >
                      {busy === `owner-${g.id}`
                        ? "Asignando…"
                        : g.ownerUsername
                          ? "Cambiar dueño"
                          : "Asignar dueño"}
                    </button>
                  </div>
                  {g.members.length > 0 && (
                    <table className="mt-3 w-full text-sm">
                      <thead>
                        <tr className="text-left text-[var(--dim)]">
                          <th className="py-1 pr-2">Código</th>
                          <th className="py-1 pr-2">Usuario</th>
                          <th className="py-1 pr-2">Correo</th>
                          <th className="py-1">Acceso hasta</th>
                        </tr>
                      </thead>
                      <tbody>
                        {g.members.map((m: GymMemberRow) => (
                          <tr key={m.userCode} className="border-t border-[var(--border)]">
                            <td className="py-1 pr-2 font-semibold">{m.userCode}</td>
                            <td className="py-1 pr-2">{m.username}</td>
                            <td className="py-1 pr-2">{m.email}</td>
                            <td className="py-1">{fmtFechaCorta(m.activeUntil)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <div className="mt-4">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm text-[var(--dim)]">
              Usuarios que pagan por su cuenta. Los socios de gym están en la
              pestaña de Gimnasios.
            </p>
            <button
              type="button"
              onClick={downloadUsersCsv}
              disabled={!users}
              className="font-display ml-auto rounded-lg bg-[var(--surface-alt)] px-4 py-2.5 text-lg font-bold tracking-wide uppercase disabled:opacity-60"
            >
              Descargar Excel
            </button>
          </div>
          {!users ? (
            <p className="mt-4 font-semibold">Cargando usuarios…</p>
          ) : users.length === 0 ? (
            <p className="mt-4 font-semibold">Todavía no hay usuarios individuales.</p>
          ) : (
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-[var(--dim)]">
                    <th className="py-1 pr-2">Código</th>
                    <th className="py-1 pr-2">Usuario</th>
                    <th className="py-1 pr-2">Correo</th>
                    <th className="py-1 pr-2">Pagó</th>
                    <th className="py-1 pr-2">Mes</th>
                    <th className="py-1 pr-2">Acceso hasta</th>
                    <th className="py-1">Registro</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.userCode} className="border-t border-[var(--border)]">
                      <td className="py-1 pr-2 font-semibold">{u.userCode}</td>
                      <td className="py-1 pr-2">
                        {u.username || "—"}
                        {u.kind === "invitado" ? " (invitado)" : ""}
                      </td>
                      <td className="py-1 pr-2">{u.email}</td>
                      <td className="py-1 pr-2 font-semibold">
                        {u.pago === "pagado"
                          ? "Sí"
                          : u.pago === "gratis"
                            ? "Gratis"
                            : "No"}
                      </td>
                      <td className="py-1 pr-2">
                        {u.membershipMonth != null
                          ? `Mes ${u.membershipMonth}`
                          : "—"}
                      </td>
                      <td className="py-1 pr-2">{fmtFechaCorta(u.activeUntil)}</td>
                      <td className="py-1">{fmtFechaCorta(u.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

/* ------------- Pagos por depósito / transferencia (creador) ------------- */

type PendingDepositPayment = ApiResponse<
  typeof api,
  "listPendingDepositPayments"
>["pending"][number];

// Solo la cuenta del creador («salvador») ve este panel: el servidor
// lo rechaza para cualquier otra cuenta. Es solo un monitor de
// lectura: quién está esperando pago (invitados con su correo y
// miembros por renovar) y cuánto le toca pagar. Nadie confirma nada
// a mano: el aviso real del banco llega solo y el barrido de cada
// 1 minuto activa 30 días y manda el código de acceso por correo.
function OwnerDepositPaymentsPanel({ token }: { token: string }) {
  const [pending, setPending] = useState<PendingDepositPayment[]>([]);
  // Regalo por compra de medio kilo de café: 50 días gratis, no un pago.
  const [giftKind, setGiftKind] = useState<"guest" | "member">("guest");
  const [giftWho, setGiftWho] = useState("");
  const [giftBusy, setGiftBusy] = useState(false);
  const [giftError, setGiftError] = useState<string | null>(null);
  const [giftDone, setGiftDone] = useState<{
    who: string;
    activeUntil: string | null;
    emailSent: boolean;
    code?: string;
  } | null>(null);

  const keyOf = (p: PendingDepositPayment) =>
    p.kind === "guest" ? `guest:${p.email}` : `member:${p.username}`;

  const load = () => {
    api
      .listPendingDepositPayments({ token })
      .then((res) => setPending(res.pending))
      .catch(() => {});
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const giftCoffeeMonth = () => {
    const who = giftWho.trim();
    if (!who) {
      setGiftError("Escribe el correo del invitado o el usuario del miembro.");
      return;
    }
    setGiftBusy(true);
    setGiftError(null);
    setGiftDone(null);
    api
      .giftCoffeeMonth({
        token,
        kind: giftKind,
        ...(giftKind === "guest" ? { email: who } : { username: who }),
      })
      .then((res) => {
        setGiftDone({
          who: res.who as string,
          activeUntil: (res.activeUntil as string | null) ?? null,
          emailSent: res.emailSent as boolean,
          code: res.code as string | undefined,
        });
        setGiftWho("");
        load();
      })
      .catch((err: unknown) =>
        setGiftError(
          err instanceof Error
            ? err.message
            : "No se pudo regalar los 50 días. Inténtalo de nuevo.",
        ),
      )
      .finally(() => setGiftBusy(false));
  };

  return (
    <section
      aria-label="Pagos por transferencia a la CLABE"
      className="mt-4 rounded-xl bg-[var(--surface)] p-4"
    >
      <h2 className="font-display text-2xl font-semibold tracking-wide uppercase">
        Pagos por transferencia · Solo tú
      </h2>
      <p className="mt-1 text-sm text-[var(--dim)]">
        Quién espera pago por transferencia a la CLABE y cuánto le toca pagar. La detección es automática: en cuanto el aviso del banco llega, el acceso se activa solo por 30 días y el código va por correo. Aquí no se confirma nada a mano.
      </p>
      {pending.length === 0 ? (
        <p className="mt-3 text-sm text-[var(--dim)]">
          Nadie esperando pago por transferencia a la CLABE.
        </p>
      ) : (
        <ul className="mt-3 space-y-3">
          {pending.map((p) => {
            const key = keyOf(p);
            return (
              <li
                key={key}
                className="rounded-lg bg-[var(--surface-alt)] p-3"
              >
                <p className="font-semibold">
                  {p.kind === "guest" ? p.email : p.username}
                  <span className="ml-2 text-sm font-normal text-[var(--dim)]">
                    {p.kind === "guest" ? "invitado" : "miembro"}
                    {p.paymentMethod ? ` · ${p.paymentMethod}` : ""}
                    {p.paymentAmount ? ` · pagó $${p.paymentAmount}` : ""}
                    {p.expectedPriceMxn
                      ? ` · le toca $${p.expectedPriceMxn}`
                      : ""}
                  </span>
                </p>
              </li>
            );
          })}
        </ul>
      )}
      <div className="mt-4 border-t border-[var(--border)] pt-3">
        <h3 className="font-display text-lg font-bold tracking-wide uppercase">
          Regalar 50 días por compra de café
        </h3>
        <p className="mt-1 text-sm text-[var(--dim)]">
          El cliente compra medio kilo de Café Quetzal (500 g, $290) y le regalas 50 días gratis de la app. No es un pago: no cuenta como suscripción pagada y es distinto de la prueba de 24 h (una sola vez). Se activan 50 días desde hoy o desde su vencimiento, y se le manda el código de acceso por correo.
        </p>
        <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
          <label className="text-xs font-semibold">
            ¿A quién?
            <select
              className={`${inputCls} mt-1`}
              value={giftKind}
              onChange={(e) =>
                setGiftKind(e.target.value as "guest" | "member")
              }
            >
              <option value="guest">Invitado (por correo)</option>
              <option value="member">Miembro (por usuario)</option>
            </select>
          </label>
          <label className="text-xs font-semibold">
            {giftKind === "guest" ? "Correo del invitado" : "Usuario del miembro"}
            <input
              type="text"
              className={`${inputCls} mt-1`}
              value={giftWho}
              onChange={(e) => setGiftWho(e.target.value)}
              placeholder={
                giftKind === "guest" ? "correo@ejemplo.com" : "usuario"
              }
            />
          </label>
          <div className="flex items-end">
            <button
              type="button"
              disabled={giftBusy}
              onClick={giftCoffeeMonth}
              className="font-display w-full rounded-lg bg-[#a9852e] py-2 text-lg font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
            >
              {giftBusy ? "Regalando…" : "Regalar 50 días"}
            </button>
          </div>
        </div>
        {giftDone && (
          <div role="status" className="mt-3 rounded-lg bg-[var(--surface-alt)] p-3">
            <p className="text-sm font-semibold">
              50 días regalados a {giftDone.who}
              {giftDone.activeUntil
                ? ` · activo hasta ${new Date(giftDone.activeUntil).toLocaleDateString("es-MX")}`
                : ""}
              .
            </p>
            {giftDone.emailSent ? (
              <p className="mt-1 text-sm">
                El código de acceso se envió a su correo.
              </p>
            ) : (
              <p className="mt-1 text-sm font-semibold">
                El correo no se pudo enviar: manda este código por
                WhatsApp:{" "}
                <span className="text-lg tracking-[0.3em]">{giftDone.code}</span>
              </p>
            )}
          </div>
        )}
        {giftError && (
          <p role="alert" className="mt-3 text-sm font-semibold text-[var(--accent-2)]">
            {giftError}
          </p>
        )}
      </div>
    </section>
  );
}

/* ------------- Cobro automático con tarjeta (creador) ------------- */

type ActiveSubscription = ApiResponse<
  typeof api,
  "listActiveSubscriptions"
>["subscriptions"][number];

// Solo la cuenta del creador («salvador») ve este panel: quién tiene
// el cobro automático con tarjeta prendido, cuándo es su próximo
// cobro y si ya pidió cancelarlo. Cancelar no corta el acceso: el
// cliente sigue hasta el fin del mes pagado y no se le vuelve a cobrar.
function OwnerSubscriptionsPanel({ token }: { token: string }) {
  const [subs, setSubs] = useState<ActiveSubscription[]>([]);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const load = () => {
    api
      .listActiveSubscriptions({ token })
      .then((res) => setSubs(res.subscriptions))
      .catch(() => {});
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const cancel = (s: ActiveSubscription) => {
    const key = s.kind === "guest" ? `guest:${s.email}` : `member:${s.username}`;
    setBusy(key);
    setError(null);
    setNotice(null);
    api
      .cancelStripeSubscription({
        token,
        ...(s.kind === "guest" ? { email: s.email } : { username: s.username }),
      })
      .then(() => {
        setNotice(
          `Cobro automático cancelado para ${s.kind === "guest" ? s.email : s.username}. Su acceso sigue hasta el fin del mes pagado.`,
        );
        load();
      })
      .catch((err: unknown) =>
        setError(
          err instanceof Error
            ? err.message
            : "No se pudo cancelar. Inténtalo de nuevo.",
        ),
      )
      .finally(() => setBusy(null));
  };

  return (
    <section
      aria-label="Cobro automático con tarjeta"
      className="mt-4 rounded-xl bg-[var(--surface)] p-4"
    >
      <h2 className="font-display text-2xl font-semibold tracking-wide uppercase">
        Cobro automático con tarjeta · Solo tú
      </h2>
      <p className="mt-1 text-sm text-[var(--dim)]">
        Quién paga con tarjeta en automático cada mes. El cliente no escribe su tarjeta otra vez: Stripe cobra solo. Si cancelas, su acceso sigue hasta el fin del mes pagado.
      </p>
      {subs.length === 0 ? (
        <p className="mt-3 text-sm text-[var(--dim)]">
          Nadie con cobro automático activo.
        </p>
      ) : (
        <ul className="mt-3 space-y-3">
          {subs.map((s) => {
            const key = s.kind === "guest" ? `guest:${s.email}` : `member:${s.username}`;
            return (
              <li
                key={key}
                className="rounded-lg bg-[var(--surface-alt)] p-3"
              >
                <p className="font-semibold">
                  {s.kind === "guest" ? s.email : s.username}
                  <span className="ml-2 text-sm font-normal text-[var(--dim)]">
                    {s.kind === "guest" ? "invitado" : "miembro"}
                    {s.isNewUser ? " · primeros 2 meses" : ""}
                    {s.nextChargeAt
                      ? ` · próximo cobro ${new Date(s.nextChargeAt).toLocaleDateString("es-MX")}`
                      : ""}
                  </span>
                </p>
                {s.cancelAtPeriodEnd ? (
                  <p className="mt-1 text-sm">
                    Ya pidió cancelar: no se le vuelve a cobrar.
                  </p>
                ) : (
                  <button
                    type="button"
                    disabled={busy !== null}
                    onClick={() => cancel(s)}
                    className="mt-2 rounded-lg border border-[var(--border)] px-3 py-1.5 text-sm font-bold disabled:opacity-60"
                  >
                    {busy === key ? "Cancelando…" : "Cancelar cobro automático"}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}
      {notice && (
        <p role="status" className="mt-3 text-sm font-semibold">
          {notice}
        </p>
      )}
      {error && (
        <p role="alert" className="mt-3 text-sm font-semibold text-[var(--accent-2)]">
          {error}
        </p>
      )}
    </section>
  );
}

/* -------------------------------- En casa -------------------------------- */

const HOME_GROUP_ORDER: MuscleGroup[] = [
  "Pecho",
  "Espalda",
  "Piernas",
  "Brazos",
  "Hombros",
  "Abdomen",
  "Glúteos",
];

// Toda la información para ejercitarse en casa, con el mismo orden que
// el resto de la app: ejercicios y videos para casa, un ejemplo por
// cada grupo muscular, con su técnica escrita, su video dentro de la
// app sin internet y su propósito (todo eso vive en el detalle de cada
// ejercicio, igual que en la biblioteca).
function CasaView({ token }: { token?: string }) {
  const home = EXERCISES.filter((e) => e.place !== "gym" && !e.discipline);
  return (
    <div className="space-y-6 pt-2">
      <div className="relative overflow-hidden rounded-xl">
        <img
          src={casaImg}
          alt="Persona entrenando en casa con mancuernas"
          className="h-40 w-full object-cover"
        />
        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/20 to-transparent p-4">
          <h2 className="font-display text-3xl leading-none font-bold text-white uppercase">
            Entrena en casa
          </h2>
          <p className="mt-1 text-sm text-white/90">
            Sin salir de la app: técnica paso a paso, temporizador y
            video real en cada ejercicio.
          </p>
        </div>
      </div>
      <p className="text-[var(--dim)]">
        Todos los ejercicios para hacer en casa, por grupo muscular: pecho, espalda, piernas, brazos, hombros, abdomen y glúteos. Toca uno para ver cómo se hace, para qué sirve, su temporizador y su video: guardado en la app o desde YouTube.
      </p>
      <WarmupView groups={home.map((e) => e.group)} token={token} />
      {HOME_GROUP_ORDER.map((g) => {
        const list = home.filter((e) => e.group === g);
        if (list.length === 0) return null;
        return (
          <section key={g} aria-label={`Ejercicios de ${g} en casa`}>
            <SectionTitle>{g}</SectionTitle>
            <div className="mt-2 rounded-xl bg-[var(--surface)] px-4">
              {list.map((e) => (
                <ExerciseRow key={e.id} exercise={e} token={token} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

/* ------------------------------ Disciplinas ------------------------------ */

// Cada disciplina (Jump, Pilates, Spinning) tiene su propia sección, sin
// mezclarse con la biblioteca general: su equipo, su propósito, su
// técnica escrita, su video guardado en la app (sin internet) y su
// temporizador, ejercicio por ejercicio.
const DISCIPLINE_INTRO: Record<
  Discipline,
  { titulo: string; equipo: string; proposito: string; descripcion: string }
> = {
  jump: {
    titulo: "Jump · Mini trampolín",
    equipo: "Mini trampolín (fitness rebounder)",
    proposito:
      "Cardio suave para bajar de peso, mejorar tu equilibrio y mover la sangre, sin lastimar tus rodillas.",
    descripcion:
      "Todo el Jump: el rebote básico, los pasos, la técnica y las rutinas en el mini trampolín. Empieza siempre con el rebote básico y sube poco a poco.",
  },
  pilates: {
    titulo: "Pilates",
    equipo: "Tapete (sin equipo)",
    proposito:
      "Fortalece el abdomen de adentro, mejora tu postura, tu respiración y cómo se mueve tu espalda, con movimientos lentos y con control.",
    descripcion:
      "Todo el Pilates en su propia sección: el cien, el roll up, el criss cross y la plancha, con la respiración en cada ejercicio. Hazlo bien, no rápido.",
  },
  spinning: {
    titulo: "Spinning · Ciclismo indoor",
    equipo: "Bicicleta estática de spinning",
    proposito:
      "Cardio fuerte para bajar de peso y fortalecer piernas y glúteos: escalada, sprints y descanso activo, sin golpear tus rodillas.",
    descripcion:
      "Todo el ciclismo en bici fija: cómo ajustar la bici, el pedaleo sentado, la escalada de pie, los sprints y el descanso activo. Pon el asiento a la altura de tu cadera antes de empezar.",
  },
};

function DisciplineView({
  discipline,
  token,
}: {
  discipline: Discipline;
  token?: string;
}) {
  const intro = DISCIPLINE_INTRO[discipline];
  const list = disciplineExercises(discipline);
  return (
    <div className="space-y-6 pt-2">
      <div>
        <SectionTitle>{intro.titulo}</SectionTitle>
        <p className="mt-1 text-[var(--dim)]">{intro.descripcion}</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <p className="rounded-lg bg-[var(--surface)] px-3 py-2 text-sm">
            <span className="font-semibold">Equipo: </span>
            {intro.equipo}
          </p>
          <p className="rounded-lg bg-[var(--surface)] px-3 py-2 text-sm">
            <span className="font-semibold">Propósito: </span>
            {intro.proposito}
          </p>
        </div>
      </div>
      <section aria-label={`Ejercicios de ${intro.titulo}`}>
        <div className="rounded-xl bg-[var(--surface)] px-4">
          {list.map((e) => (
            <ExerciseRow key={e.id} exercise={e} token={token} />
          ))}
        </div>
        <p className="mt-2 text-sm text-[var(--dim)]">
          Toca un ejercicio para ver cómo se hace, para qué sirve, su temporizador y su video: guardado en la app (sin internet) o desde YouTube.
        </p>
      </section>
    </div>
  );
}

/* --------------------------------- Música --------------------------------- */

// Las canciones de una lista guardada, sonando en orden: al terminar
// una pone sola la siguiente; al llegar a la última vuelve a la
// primera (la lista se repite sola).
//
// Ligero para iPhone: UN solo <audio> por lista (antes había uno por
// canción: 1,132 reproductores al abrir la sección y Safari la
// congelaba, «no abre la sección») y solo se pintan las primeras
// canciones, con «Ver más» para el resto. Ninguna canción se quita:
// todas siguen en la lista y suenan en orden aunque no estén
// pintadas todavía.
const CANCIONES_POR_TANDA = 30;
function PlaylistTracks({ tracks }: { tracks: Track[] }) {
  const ref = useRef<HTMLAudioElement | null>(null);
  const reintentos = useRef(0);
  const [current, setCurrent] = useState<number | null>(null);
  const [visibles, setVisibles] = useState(CANCIONES_POR_TANDA);
  const [failed, setFailed] = useState(false);

  const sonar = (i: number) => {
    const audio = ref.current;
    if (!audio) return;
    reintentos.current = 0;
    setFailed(false);
    // El play sale directo del toque (iPhone): se pone la canción y
    // se reproduce en el mismo gesto, no después en un efecto.
    if (audio.dataset.indice !== String(i)) {
      audio.src = tracks[i].src;
      audio.dataset.indice = String(i);
    }
    playExclusive(audio);
  };
  const tocar = (i: number) => {
    if (current === i) {
      ref.current?.pause();
      setCurrent(null);
      return;
    }
    setCurrent(i);
    sonar(i);
  };
  const alTerminar = () => {
    if (current === null) return;
    const siguiente = siguienteCancion(current, tracks.length);
    setCurrent(siguiente);
    setVisibles((v) => Math.max(v, siguiente + 1));
    sonar(siguiente);
  };
  const reintentar = () => {
    const audio = ref.current;
    if (!audio || current === null) return;
    if (reintentos.current >= 3) {
      setFailed(true);
      setCurrent(null);
      return;
    }
    reintentos.current += 1;
    const src = tracks[current].src;
    window.setTimeout(() => {
      if (!ref.current) return;
      ref.current.src = `${src}${src.includes("?") ? "&" : "?"}r=${Date.now()}`;
      ref.current.load();
      playExclusive(ref.current);
    }, 600 * reintentos.current);
  };
  return (
    <div className="mt-1">
      <audio
        ref={ref}
        preload="none"
        onEnded={alTerminar}
        onError={reintentar}
        onPause={() => {
          // Otro audio de la app cortó este: la lista deja de
          // marcar la canción como sonando.
          const audio = ref.current;
          if (
            audio &&
            !audio.ended &&
            !audio.error &&
            audio.currentTime > 0 &&
            current !== null &&
            activeAudio !== audio
          ) {
            setCurrent(null);
          }
        }}
      />
      {tracks.slice(0, visibles).map((t, i) => (
        <button
          key={t.titulo}
          type="button"
          onClick={() => tocar(i)}
          aria-pressed={current === i}
          aria-label={`${current === i ? "Pausar" : "Reproducir"} ${t.titulo}`}
          className={`flex w-full items-center gap-3 border-b border-[var(--border)] py-2.5 text-left last:border-b-0 ${current === i ? "rounded-lg bg-[var(--surface-alt)] px-2" : ""}`}
        >
          <span className="font-display shrink-0 rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-base font-bold text-[#16181d]">
            {current === i ? "❚❚" : "▶"}
          </span>
          <span className="min-w-0 flex-1 truncate font-semibold">{t.titulo}</span>
          <span className="shrink-0 text-sm text-[var(--dim)]">{t.duracion}</span>
        </button>
      ))}
      {failed && (
        <p className="pb-2 text-sm text-[var(--dim)]">
          No sonó el audio: revisa tu internet y toca otra vez
        </p>
      )}
      {visibles < tracks.length && (
        <button
          type="button"
          onClick={() =>
            setVisibles((v) => Math.min(tracks.length, v + 50))
          }
          className="font-display mt-3 w-full rounded-lg bg-[var(--surface-alt)] py-2.5 text-lg font-bold tracking-wide uppercase"
        >
          Ver más canciones ({tracks.length - visibles} restantes)
        </button>
      )}
      <p className="pt-2 text-sm text-[var(--dim)]">
        Suena en orden: al terminar una canción empieza sola la
        siguiente, y al final de la lista vuelve a empezar.
      </p>
    </div>
  );
}

/* --------------------- Foto de comida y calorías --------------------- */

type FoodEntry = ApiResponse<typeof api, "getFoodLog">["entries"][number];

// Convierte la foto elegida a JPEG (máx. 1024 px) antes de analizarla:
// el análisis acepta JPG o PNG y así la foto pesa poco al enviarla.
function fileToJpeg(
  file: File,
): Promise<{ dataBase64: string; mimeType: string; preview: string }> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const scale = Math.min(1, 1024 / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("no-canvas");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
        URL.revokeObjectURL(url);
        resolve({
          dataBase64: dataUrl.split(",")[1] ?? "",
          mimeType: "image/jpeg",
          preview: dataUrl,
        });
      } catch (e) {
        reject(e instanceof Error ? e : new Error("img"));
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("img"));
    };
    img.src = url;
  });
}

// La sección de foto de comida: la persona le toma una foto a su
// comida y la app calcula las calorías por porción (el análisis es
// con internet). También puede escribir con detalle qué comió —
// platillo, ingredientes, porciones y cómo está preparado — para
// que el cálculo salga lo más acertado posible. Cada resultado se
// revisa porción por porción antes de guardarse en su registro
// diario de calorías, con el total del día frente a su meta.
// Proteína del día: va de 0 a 500 g como máximo. Es una sugerencia,
// no una obligación: lo que su nutriólogo le sugiere al día viene de
// su evaluación, y el máximo es 500 g. Cada comida y colación que
// registra suma aquí.
const DAILY_PROTEIN_MAX_G = 500;

function ComidaView({ token }: { token: string }) {
  const online = useOnlineStatus();
  const today = localDateKey(new Date());
  const [entries, setEntries] = useState<FoodEntry[]>([]);
  const [dayCalories, setDayCalories] = useState(0);
  const [dayProteinG, setDayProteinG] = useState(0);
  const [proteinTarget, setProteinTarget] = useState<number | null>(null);
  const [target, setTarget] = useState<number | null>(null);
  const [image, setImage] = useState<{
    dataBase64: string;
    mimeType: string;
    preview: string;
  } | null>(null);
  const [detail, setDetail] = useState("");
  const [manualCalories, setManualCalories] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  // Desglose por porción sin guardar todavía: lo que devolvió la
  // estimación, y la copia que la persona corrige (gramos y
  // calorías por porción) antes de guardar en su registro.
  const [estimate, setEstimate] = useState<{
    dish: string;
    items: FoodItem[];
    calories: number;
    notes: string;
    cached: boolean;
  } | null>(null);
  const [items, setItems] = useState<FoodItem[]>([]);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const cameraRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    api
      .getFoodLog({ token, date: today })
      .then((res) => {
        if (cancelled) return;
        setEntries(res.entries);
        setDayCalories(res.dayCalories);
        setDayProteinG(res.dayProteinG);
        setProteinTarget(res.targetProteinG);
        setTarget(res.targetCalories);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [token, today]);

  const onFile = (f: File | undefined) => {
    if (!f) return;
    setError(null);
    fileToJpeg(f)
      .then(setImage)
      .catch(() =>
        setError("No se pudo leer esa foto. Prueba con otra."),
      );
  };

  const submit = () => {
    if (!image && detail.trim() === "" && manualCalories.trim() === "") {
      setError(
        "Tómale foto a tu comida o escribe qué comiste. También puedes anotar las calorías a mano.",
      );
      return;
    }
    setBusy(true);
    setError(null);
    setNote(null);
    if (manualCalories.trim() !== "" && Number(manualCalories) > 0) {
      // Entrada manual: se guarda directo, como antes.
      api
        .analyzeFood({
          token,
          date: today,
          detail: detail.trim(),
          manualCalories: Math.round(Number(manualCalories)),
        })
        .then((res) => {
          setEntries((prev) => [...prev, res.entry]);
          setDayCalories(res.dayCalories);
          setDayProteinG(res.dayProteinG);
          setNote(res.note);
          setImage(null);
          setDetail("");
          setManualCalories("");
          if (fileRef.current) fileRef.current.value = "";
          if (cameraRef.current) cameraRef.current.value = "";
        })
        .catch((err: unknown) =>
          setError(
            err instanceof Error
              ? err.message
              : "No se pudo calcular. Inténtalo de nuevo.",
          ),
        )
        .finally(() => setBusy(false));
      return;
    }
    // Foto o detalle: primero se estima por porción, SIN guardar.
    // La persona revisa el desglose y escribe los gramos exactos
    // antes de guardarlo en su registro.
    api
      .estimateFood({
        token,
        detail: detail.trim(),
        ...(image
          ? { image: { dataBase64: image.dataBase64, mimeType: image.mimeType } }
          : {}),
      })
      .then((res) => {
        setEstimate(res.estimate);
        setItems(res.estimate.items);
        setNote(res.estimate.notes || null);
      })
      .catch((err: unknown) =>
        setError(
          err instanceof Error
            ? err.message
            : "No se pudo calcular. Inténtalo de nuevo.",
        ),
      )
      .finally(() => setBusy(false));
  };

  // Guarda el desglose ya revisado: el servidor vuelve a calcular
  // las kcal con la tabla fija, así que lo que se guarda es exacto
  // cuando la persona puso los gramos.
  const saveEstimate = () => {
    if (!estimate) return;
    setBusy(true);
    setError(null);
    api
      .analyzeFood({
        token,
        date: today,
        detail: detail.trim(),
        dish: estimate.dish,
        items,
      })
      .then((res) => {
        setEntries((prev) => [...prev, res.entry]);
        setDayCalories(res.dayCalories);
        setDayProteinG(res.dayProteinG);
        setNote(res.note);
        setEstimate(null);
        setItems([]);
        setImage(null);
        setDetail("");
        setManualCalories("");
        if (fileRef.current) fileRef.current.value = "";
        if (cameraRef.current) cameraRef.current.value = "";
      })
      .catch((err: unknown) =>
        setError(
          err instanceof Error
            ? err.message
            : "No se pudo guardar. Inténtalo de nuevo.",
        ),
      )
      .finally(() => setBusy(false));
  };

  // La persona escribe los gramos exactos de una porción: sus kcal
  // se recalculan exactas con la tabla fija. Si el alimento no
  // está en la tabla, las kcal se ajustan en proporción al peso y
  // la porción sigue marcada como aproximado.
  const changeGrams = (index: number, grams: number) => {
    const next = items.map((it, i) => {
      if (i !== index) return it;
      const updated: FoodItem = { ...it, grams, gramsByUser: true };
      // La etiqueta de la porción mostraba la medida original ("200 g")
      // aunque ya se hubieran cambiado los gramos: si la medida es en
      // gramos, se actualiza con los gramos nuevos ("1 taza", "1 pieza"
      // se dejan como están).
      if (/^\s*\d+(\.\d+)?\s*g\s*$/i.test(it.measure ?? "")) {
        updated.measure = `${grams} g`;
      }
      if (it.estimated && it.grams > 0 && grams > 0) {
        const scale = grams / it.grams;
        updated.kcal = Math.max(0, Math.round(it.kcal * scale));
        updated.proteinG =
          it.proteinG == null ? null : Math.max(0, Math.round(it.proteinG * scale));
        updated.carbsG =
          it.carbsG == null ? null : Math.max(0, Math.round(it.carbsG * scale));
        updated.fatG =
          it.fatG == null ? null : Math.max(0, Math.round(it.fatG * scale));
      }
      return updated;
    });
    setItems(applyFixedTable(next).items);
  };

  // Solo para porciones fuera de la tabla (aproximado): la persona
  // corrige las calorías a mano. En las porciones de la tabla las
  // kcal salen solas de los gramos y no se escriben.
  const changeKcal = (index: number, kcal: number) => {
    setItems(items.map((it, i) => (i === index ? { ...it, kcal } : it)));
  };

  const estimateTotal = items.reduce((acc, it) => acc + it.kcal, 0);

  const remove = (id: number) => {
    api
      .deleteFoodLog({ token, id })
      .then(() =>
        api.getFoodLog({ token, date: today }).then((res) => {
          setEntries(res.entries);
          setDayCalories(res.dayCalories);
          setDayProteinG(res.dayProteinG);
          setProteinTarget(res.targetProteinG);
          setTarget(res.targetCalories);
        }),
      )
      .catch(() => {});
  };

  const remaining = target != null ? target - dayCalories : null;

  return (
    <div className="space-y-6 pt-2">
      <QuickMealLog
        token={token}
        onSaved={() => {
          api
            .getFoodLog({ token, date: today })
            .then((res) => {
              setEntries(res.entries);
              setDayCalories(res.dayCalories);
              setDayProteinG(res.dayProteinG);
            })
            .catch(() => {});
        }}
      />
      <div>
        <SectionTitle>Foto de comida y calorías</SectionTitle>
        <p className="mt-1 text-[var(--dim)]">
          Tómale una foto a tu comida y la app calcula sus calorías.
          Revisa las porciones, pon los gramos exactos si los sabes y
          guárdala en tu registro.
        </p>
      </div>

      <section
        aria-label="Calcular las calorías de una comida"
        className="rounded-xl bg-[var(--surface)] p-4"
      >
        <div>
          <span className="mb-1 block text-sm font-semibold">
            Foto de tu comida
          </span>
          <div className="space-y-3">
            <div>
              <span className="mb-1 block text-sm">Tomar foto</span>
              <input
                ref={cameraRef}
                type="file"
                accept="image/*"
                capture="environment"
                aria-label="Tomar foto de tu comida"
                onChange={(e) => onFile(e.target.files?.[0])}
                className={inputCls}
              />
              <span className="mt-1 block text-xs text-[var(--dim)]">
                Abre la cámara y tómala ahora.
              </span>
            </div>
            <div>
              <span className="mb-1 block text-sm">Cargar foto</span>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                aria-label="Cargar foto de tu comida"
                onChange={(e) => onFile(e.target.files?.[0])}
                className={inputCls}
              />
              <span className="mt-1 block text-xs text-[var(--dim)]">
                Sube una foto que ya tengas guardada.
              </span>
            </div>
          </div>
        </div>
        {image && (
          <img
            src={image.preview}
            alt="Foto de tu comida lista para analizar"
            className="mt-3 max-h-64 w-full rounded-lg object-cover"
          />
        )}
        <div className="mt-3">
          <Field
            label="¿Qué comiste? (opcional, mejora el cálculo)"
            hint="Escribe el platillo, qué lleva y cómo está preparado. Ejemplo: «2 tacos de pollo con tortilla de maíz y 1 cucharada de crema». Entre más detalle, mejor sale el cálculo."
          >
            <textarea
              {...FIELDS.analyzeFood.detail}
              className={inputCls}
              rows={3}
              value={detail}
              onChange={(e) => setDetail(e.target.value)}
              placeholder="Escribe aquí el detalle de tu comida…"
            />
          </Field>
        </div>
        <div className="mt-3">
          <Field
            label="Calorías que calculaste (opcional)"
            hint="Si ya sabes las calorías (por la etiqueta o una tabla), anótalas aquí. Se guardan sin calcular."
          >
            <input
              type="number"
              inputMode="numeric"
              min={1}
              max={6000}
              className={inputCls}
              value={manualCalories}
              onChange={(e) => setManualCalories(e.target.value)}
              placeholder="Ej.: 450"
            />
          </Field>
        </div>
        {!online && (
          <p role="status" className="mt-3 text-sm font-semibold">
            Estás sin internet: el análisis de la foto necesita conexión. Tu registro de hoy sí se ve abajo.
          </p>
        )}
        <button
          type="button"
          disabled={busy || !online}
          onClick={submit}
          className="font-display mt-4 w-full rounded-lg bg-[var(--accent)] py-2.5 text-xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
        >
          {busy ? "Calculando…" : "Calcular calorías"}
        </button>
        {estimate && (
          <div
            aria-label="Porciones de tu comida, revísalas antes de guardar"
            className="mt-4 rounded-xl border border-[var(--border)] p-3"
          >
            <h3 className="font-display text-xl leading-none font-bold tracking-wide uppercase">
              {estimate.dish}
            </h3>
            <p className="mt-2 text-sm">
              Es un estimado: la foto no pesa la comida. Si sabes el
              peso exacto de una porción, escríbelo en gramos y sus
              calorías salen exactas. Con el peso de la foto, es un
              aproximado.
            </p>
            {estimate.cached && (
              <p className="mt-1 text-sm text-[var(--dim)]">
                Esta foto ya se había calculado antes: es el mismo
                resultado de la vez anterior.
              </p>
            )}
            <ul className="mt-3 space-y-3">
              {items.map((it, i) => (
                <li
                  key={`${it.name}-${i}`}
                  className="border-t border-[var(--border)] pt-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-semibold">
                      {it.name}
                      {it.measure ? ` · ${it.measure}` : ""}
                    </span>
                    <span className="shrink-0 text-sm font-semibold">
                      {itemIsExact(it) ? "Exacto" : "Aproximado"}
                    </span>
                  </div>
                  <div className="mt-2 flex items-end gap-3">
                    <label className="block text-sm">
                      Gramos
                      <input
                        type="number"
                        inputMode="numeric"
                        min={0}
                        max={2000}
                        className={inputCls}
                        value={it.grams}
                        onChange={(e) =>
                          changeGrams(i, Math.max(0, Number(e.target.value) || 0))
                        }
                        aria-label={`Gramos de ${it.name}`}
                      />
                    </label>
                    {it.estimated ? (
                      <label className="block text-sm">
                        Calorías
                        <input
                          type="number"
                          inputMode="numeric"
                          min={0}
                          max={6000}
                          className={inputCls}
                          value={it.kcal}
                          onChange={(e) =>
                            changeKcal(i, Math.max(0, Number(e.target.value) || 0))
                          }
                          aria-label={`Calorías de ${it.name}`}
                        />
                      </label>
                    ) : (
                      <span className="pb-2 text-lg font-bold">
                        {it.kcal} kcal
                      </span>
                    )}
                  </div>
                  {it.estimated && (
                    <p className="mt-1 text-xs text-[var(--dim)]">
                      Este alimento no está en la tabla: sus calorías
                      son un aproximado.
                    </p>
                  )}
                </li>
              ))}
            </ul>
            <p className="font-display mt-3 text-2xl leading-none font-bold tracking-wide uppercase">
              Total: {estimateTotal} kcal
            </p>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                disabled={busy}
                onClick={saveEstimate}
                className="font-display flex-1 rounded-lg bg-[var(--accent)] py-2.5 text-lg font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
              >
                {busy ? "Guardando…" : "Guardar en mi registro"}
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  setEstimate(null);
                  setItems([]);
                }}
                className="rounded-lg border border-[var(--border)] px-4 py-2.5 text-sm font-semibold"
              >
                Descartar
              </button>
            </div>
          </div>
        )}
        {note && (
          <p role="status" className="mt-3 text-sm font-semibold">
            {note}
          </p>
        )}
        {error && (
          <p role="alert" className="mt-3 text-sm font-semibold text-[var(--accent-2)]">
            {error}
          </p>
        )}
      </section>

      <section
        aria-label="Tu registro de calorías de hoy"
        className="rounded-xl bg-[var(--surface)] p-4"
      >
        <h3 className="font-display text-2xl leading-none font-bold tracking-wide uppercase">
          Hoy: {dayCalories} kcal
        </h3>
        {target != null && (
          <p className="mt-1 text-sm text-[var(--dim)]">
            Tu meta diaria es {target} kcal:{" "}
            {remaining != null && remaining >= 0
              ? `te quedan ${remaining} kcal.`
              : `ya la pasaste por ${Math.abs(remaining ?? 0)} kcal.`}
          </p>
        )}
        <div className="mt-3">
          <p className="text-sm font-semibold">
            Proteína hoy: {dayProteinG} g de {DAILY_PROTEIN_MAX_G} g como
            máximo
          </p>
          <div
            className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[var(--surface-alt)]"
            role="progressbar"
            aria-valuenow={Math.min(dayProteinG, DAILY_PROTEIN_MAX_G)}
            aria-valuemin={0}
            aria-valuemax={DAILY_PROTEIN_MAX_G}
            aria-label="Proteína de hoy"
          >
            <div
              className="h-full rounded-full bg-[var(--accent)]"
              style={{
                width: `${Math.min(100, (dayProteinG / DAILY_PROTEIN_MAX_G) * 100)}%`,
              }}
            />
          </div>
          <p className="mt-1 text-sm text-[var(--dim)]">
            {proteinTarget != null
              ? `Tu nutriólogo te sugiere ${proteinTarget} g al día. `
              : ""}
            El máximo es {DAILY_PROTEIN_MAX_G} g, pero no tienes que
            llegar: si comes 120 g en el desayuno, 140 g en la comida y
            120 g en la cena, vas bien. Cada comida y colación que
            registras suma aquí.
          </p>
        </div>
        {entries.length === 0 ? (
          <p className="mt-2 text-sm text-[var(--dim)]">
            Aún no registras comidas hoy. Calcula la primera con su foto o su descripción.
          </p>
        ) : (
          <ul className="mt-3 space-y-3">
            {entries.map((e) => (
              <li
                key={e.id}
                className="flex items-start gap-3 border-t border-[var(--border)] pt-3"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{e.detail}</p>
                  <p className="text-sm text-[var(--dim)]">
                    {e.calories} kcal
                    {e.proteinG != null &&
                      ` · ${e.proteinG} g proteína · ${e.carbsG} g carbos · ${e.fatG} g grasa`}
                    {" · "}
                    {e.source === "foto"
                      ? "desde la foto"
                      : e.source === "foto_detalle"
                        ? "foto y descripción"
                        : e.source === "manual"
                          ? "anotadas a mano"
                          : "desde tu descripción"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => remove(e.id)}
                  aria-label={`Borrar ${e.detail}`}
                  className="shrink-0 font-semibold text-[var(--dim)] underline"
                >
                  Borrar
                </button>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-3 text-sm text-[var(--dim)]">
          Las calorías son una estimación a partir de tu foto y tu descripción: sirven para tu conteo diario, no sustituyen la valoración de un nutriólogo.
        </p>
      </section>
    </div>
  );
}

type Suggestion = ApiResponse<typeof api, "getMySuggestions">["suggestions"][number];

const SUGGESTION_STATUS_LABELS: Record<Suggestion["status"], string> = {
  pendiente: "En revisión",
  aplicada: "Aplicada solo para ti",
  no_aplica: "No se pudo aplicar",
};

type PendingSuggestion = ApiResponse<
  typeof api,
  "listPendingSuggestions"
>["pending"][number];

// El panel de revisión del creador: solo lo ve la cuenta «salvador»
// dentro de su propia sección «Sugerencias». Lista las sugerencias
// pendientes de los clientes (cada una con la cuenta que la pidió) y
// anota el resultado de la revisión — «aplicada» o «no_aplica», con
// su nota — para que cada cliente lo vea en su cuenta. Las acciones
// del servidor solo aceptan la sesión del creador: nadie más puede
// ver ni anotar esta lista.
function OwnerReviewPanel({ token }: { token: string }) {
  const [pending, setPending] = useState<PendingSuggestion[]>([]);
  const [notes, setNotes] = useState<Record<number, string>>({});
  const [busyId, setBusyId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [doneMsg, setDoneMsg] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    api
      .listPendingSuggestions({ token })
      .then((res) => {
        if (!cancelled) setPending(res.pending);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [token]);

  const review = (item: PendingSuggestion, result: "aplicada" | "no_aplica") => {
    setBusyId(item.id);
    setError(null);
    setDoneMsg(null);
    api
      .saveSuggestionReview({
        token,
        username: item.username,
        suggestionId: item.id,
        result,
        note: (notes[item.id] ?? "").trim(),
      })
      .then(() => {
        setPending((prev) => prev.filter((p) => p.id !== item.id));
        setDoneMsg(
          result === "aplicada"
            ? `La sugerencia de ${item.username} quedó aplicada solo en su cuenta.`
            : `La sugerencia de ${item.username} quedó como no aplicable, con tu nota en su cuenta.`,
        );
      })
      .catch((err: unknown) =>
        setError(
          err instanceof Error
            ? err.message
            : "No se pudo guardar el resultado. Inténtalo de nuevo.",
        ),
      )
      .finally(() => setBusyId(null));
  };

  return (
    <section
      aria-label="Revisión de sugerencias de los clientes"
      className="rounded-xl bg-[var(--surface)] p-4"
    >
      <h3 className="font-display text-2xl leading-none font-bold tracking-wide uppercase">
        Revisión de sugerencias · Solo tú
      </h3>
      <p className="mt-1 text-sm text-[var(--dim)]">
        Las sugerencias pendientes de los clientes. Cada una se aplica solo en la cuenta de quien la pidió. Aquí anotas el resultado para que la persona lo vea.
      </p>
      {doneMsg && (
        <p role="status" className="mt-3 text-sm font-semibold">
          {doneMsg}
        </p>
      )}
      {error && (
        <p role="alert" className="mt-3 text-sm font-semibold text-[var(--accent-2)]">
          {error}
        </p>
      )}
      {pending.length === 0 ? (
        <p className="mt-2 text-sm text-[var(--dim)]">
          No hay sugerencias pendientes de revisión.
        </p>
      ) : (
        <ul className="mt-3 space-y-3">
          {pending.map((s) => (
            <li key={s.id} className="border-t border-[var(--border)] pt-3">
              <p className="font-semibold">{s.text}</p>
              <p className="mt-0.5 text-sm text-[var(--dim)]">
                Cuenta: <strong>{s.username}</strong> ·{" "}
                {new Date(s.createdAt).toLocaleDateString("es-MX", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </p>
              <label className="mt-2 block text-sm font-semibold">
                Nota para el cliente (opcional)
                <input
                  {...FIELDS.saveSuggestionReview.note}
                  className={`${inputCls} mt-1`}
                  value={notes[s.id] ?? ""}
                  onChange={(e) =>
                    setNotes((prev) => ({ ...prev, [s.id]: e.target.value }))
                  }
                  placeholder="Qué se hizo o por qué no se pudo…"
                />
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={busyId === s.id}
                  onClick={() => review(s, "aplicada")}
                  aria-label={`Marcar como aplicada la sugerencia de ${s.username}`}
                  className="font-display rounded-lg bg-[var(--accent)] px-4 py-2 text-lg font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
                >
                  Ya se aplicó
                </button>
                <button
                  type="button"
                  disabled={busyId === s.id}
                  onClick={() => review(s, "no_aplica")}
                  aria-label={`Marcar como no aplicable la sugerencia de ${s.username}`}
                  className="font-display rounded-lg bg-[var(--surface-alt)] px-4 py-2 text-lg font-bold tracking-wide uppercase disabled:opacity-60"
                >
                  No aplica
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

// La sección de sugerencias: la persona pide cambios para SU app
// (por ejemplo «agregar más ejercicios») y la orden le llega al
// equipo de la app, que la revisa periódicamente y la aplica SOLO en
// su cuenta: lo que pida aquí no cambia nada para los demás usuarios.
// Sus sugerencias y el resultado de cada revisión se guardan en su
// cuenta y se ven aquí mismo.
function SugerenciasView({
  token,
  isOwner,
}: {
  token: string;
  isOwner?: boolean;
}) {
  const online = useOnlineStatus();
  const [items, setItems] = useState<Suggestion[]>([]);
  const [text, setText] = useState("");
  const [textError, setTextError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    api
      .getMySuggestions({ token })
      .then((res) => {
        if (!cancelled) setItems(res.suggestions);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [token]);

  const examples = [
    "Agregar más ejercicios",
    "Quiero una rutina más corta",
    "Más recetas en mi dieta",
  ];

  const submit = () => {
    if (text.trim().length < 3) {
      setTextError(
        "Escribe qué quieres que cambie en tu app.",
      );
      return;
    }
    setTextError(null);
    setBusy(true);
    setError(null);
    setNote(null);
    api
      .submitSuggestion({ token, text: text.trim() })
      .then((res) => {
        setItems((prev) => [res.suggestion, ...prev]);
        setText("");
        setNote(
          "Tu sugerencia quedó guardada y ya le llegó al equipo. Si se aplica, el cambio se hace solo en tu cuenta.",
        );
      })
      .catch((err: unknown) =>
        setError(
          err instanceof Error
            ? err.message
            : "No se pudo enviar tu sugerencia. Inténtalo de nuevo.",
        ),
      )
      .finally(() => setBusy(false));
  };

  return (
    <div className="space-y-6 pt-2">
      <div>
        <SectionTitle>Sugerencias: la app a tu manera</SectionTitle>
        <p className="mt-1 text-[var(--dim)]">
          Pide el cambio que quieras para tu app y esa orden le llega
          al equipo. Se revisa cada cierto tiempo y se aplica{" "}
          <strong>solo en tu cuenta</strong>: no cambia nada para los
          demás.
        </p>
      </div>

      <section
        aria-label="Enviar una sugerencia"
        className="rounded-xl bg-[var(--surface)] p-4"
      >
        <Field
          label="¿Qué quieres que cambie en tu app?"
          hint="Escríbelo con tus palabras: qué agregar, quitar o ajustar. Solo se aplica a tu cuenta."
        >
          <textarea
            {...FIELDS.submitSuggestion.text}
            className={inputCls}
            rows={3}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Ejemplo: agregar más ejercicios de pierna para hacer en casa…"
          />
        </Field>
        {textError && (
          <p role="alert" className="mt-2 text-sm font-semibold text-[var(--accent-2)]">
            {textError}
          </p>
        )}
        <div className="mt-3 flex flex-wrap gap-2">
          {examples.map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => setText(ex)}
              className="rounded-full bg-[var(--surface-alt)] px-3 py-1.5 text-sm font-semibold"
            >
              {ex}
            </button>
          ))}
        </div>
        {!online && (
          <p role="status" className="mt-3 text-sm font-semibold">
            Estás sin internet: para enviar tu sugerencia necesitas conexión. Tus sugerencias anteriores se ven abajo.
          </p>
        )}
        <button
          type="button"
          disabled={busy || !online}
          onClick={submit}
          className="font-display mt-4 w-full rounded-lg bg-[var(--accent)] py-2.5 text-xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
        >
          {busy ? "Enviando…" : "Enviar mi sugerencia"}
        </button>
        {note && (
          <p role="status" className="mt-3 text-sm font-semibold">
            {note}
          </p>
        )}
        {error && (
          <p role="alert" className="mt-3 text-sm font-semibold text-[var(--accent-2)]">
            {error}
          </p>
        )}
      </section>

      <section
        aria-label="Mis sugerencias"
        className="rounded-xl bg-[var(--surface)] p-4"
      >
        <h3 className="font-display text-2xl leading-none font-bold tracking-wide uppercase">
          Mis sugerencias
        </h3>
        {items.length === 0 ? (
          <p className="mt-2 text-sm text-[var(--dim)]">
            Aún no envías ninguna sugerencia. La primera que mandes
            queda guardada aquí.
          </p>
        ) : (
          <ul className="mt-3 space-y-3">
            {items.map((s) => (
              <li
                key={s.id}
                className="border-t border-[var(--border)] pt-3"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <p className="min-w-0 flex-1 font-semibold">{s.text}</p>
                  <span
                    className={`rounded-full px-3 py-1 text-sm font-semibold ${
                      s.status === "aplicada"
                        ? "bg-[var(--accent)] text-[#16181d]"
                        : "bg-[var(--surface-alt)]"
                    }`}
                  >
                    {SUGGESTION_STATUS_LABELS[s.status]}
                  </span>
                </div>
                <p className="mt-1 text-sm text-[var(--dim)]">
                  Enviada el{" "}
                  {new Date(s.createdAt).toLocaleDateString("es-MX", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                  {s.status === "pendiente" &&
                    " · se revisa pronto"}
                </p>
                {s.reviewNote && (
                  <p className="mt-1 text-sm">
                    <strong>Resultado:</strong> {s.reviewNote}
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      {isOwner && <OwnerReviewPanel token={token} />}
    </div>
  );
}

const SPOTIFY_KEY = "ejercicio-y-nutricion:spotify:v1";

// La sección de música, con las dos opciones en el mismo lugar:
// (1) música libre de derechos guardada dentro de la app, que suena
// sin internet, en listas para entrenar; (2) tu Spotify: pegas el
// enlace de tu lista y la escuchas aquí con tu cuenta (sí necesita
// internet).
function MusicaView() {
  const online = useOnlineStatus();
  const [link, setLink] = useState(() => {
    try {
      return window.localStorage.getItem(SPOTIFY_KEY) ?? "";
    } catch {
      return "";
    }
  });
  const [saved, setSaved] = useState(link);
  const [notice, setNotice] = useState<string | null>(null);
  // Los reproductores de Spotify solo cargan al tocarlos: cargar los
  // 9 de golpe al abrir la sección congelaba Safari en iPhone.
  const [spotifyAbierta, setSpotifyAbierta] = useState<string | null>(null);
  const [tuSpotifyAbierta, setTuSpotifyAbierta] = useState(false);
  const embed = useMemo(() => {
    const m = saved.match(
      /open\.spotify\.com\/(?:intl-[a-z-]+\/)?(playlist|album|track|episode|show)\/([A-Za-z0-9]+)/,
    );
    return m ? `https://open.spotify.com/embed/${m[1]}/${m[2]}` : null;
  }, [saved]);
  const saveLink = () => {
    const value = link.trim();
    try {
      window.localStorage.setItem(SPOTIFY_KEY, value);
    } catch {
      // Sin almacenamiento: el enlace dura la visita.
    }
    setSaved(value);
    setNotice(
      value === ""
        ? "Enlace borrado."
        : "Tu lista de Spotify quedó guardada aquí.",
    );
  };
  const totalGuardadas = PLAYLISTS.reduce((n, pl) => n + pl.tracks.length, 0);
  const totalSpotify = SPOTIFY_PLAYLISTS.reduce((n, pl) => n + pl.canciones, 0);
  return (
    <div className="space-y-6 pt-2">
      <div>
        <SectionTitle>Música para entrenar</SectionTitle>
        <p className="mt-1 text-[var(--dim)]">
          Dos opciones en un solo lugar: las listas guardadas suenan
          sin internet, y con Spotify escuchas listas para entrenar y
          las tuyas, con tu cuenta.
        </p>
      </div>

      <section aria-label="Listas guardadas en la app" className="space-y-4">
        {PLAYLISTS.map((pl) => (
          <div key={pl.id} className="rounded-xl bg-[var(--surface)] p-4">
            <h3 className="font-display text-2xl leading-none font-bold tracking-wide uppercase">
              {pl.nombre} · {pl.tracks.length} canciones
            </h3>
            <p className="mt-1 text-sm text-[var(--dim)]">{pl.descripcion}</p>
            <PlaylistTracks tracks={pl.tracks} />
          </div>
        ))}
        <p className="text-sm text-[var(--dim)]">
          {totalGuardadas} canciones guardadas en la app, de cientos de
          artistas (NEFFEX, Antti Luode, LEMMiNO, Sascha Ende, Kevin
          MacLeod, Stellardrone y artistas del Free Music Archive,
          Jamendo y Wikimedia Commons, entre otros), todas con licencia
          libre de uso comercial (CC BY, CC BY-SA, CC0 o dominio
          público). Están dentro de la app y suenan sin internet.
          Cada lista trae la intensidad de su entrenamiento.
        </p>
      </section>

      <section
        aria-label="Listas de Spotify para entrenar"
        className="rounded-xl bg-[var(--surface)] p-4"
      >
        <h3 className="font-display text-2xl leading-none font-bold tracking-wide uppercase">
          Listas de Spotify para entrenar
        </h3>
        <p className="mt-1 text-sm text-[var(--dim)]">
          {totalSpotify} canciones en {SPOTIFY_PLAYLISTS.length} listas
          de Spotify, por intensidad: alta para cardio, media
          para fuerza y baja para estirar y enfriar. Suenan con tu
          cuenta de Spotify y necesitan internet. Conteos verificados
          el {SPOTIFY_VERIFICADO_EL}.
        </p>
        <div className="mt-3 space-y-4">
          {(["alta", "media", "baja"] as const).map((banda) => {
            const listas = SPOTIFY_PLAYLISTS.filter(
              (p) => p.banda === banda,
            );
            const nombreBanda =
              PLAYLISTS.find((pl) => pl.id === banda)?.nombre ?? banda;
            const totalBanda = listas.reduce((n, p) => n + p.canciones, 0);
            return (
              <div key={banda}>
                <p className="mb-2 font-semibold">
                  {nombreBanda} · {totalBanda} canciones
                </p>
                {listas.map((sp) => (
                  <div key={sp.id} className="mb-4">
                    <p className="mb-1 font-semibold">
                      {sp.nombre} · Spotify ({sp.canciones} canciones)
                    </p>
                    <p className="mb-1 text-sm text-[var(--dim)]">
                      {sp.descripcion}
                    </p>
                    {online && spotifyAbierta === sp.id ? (
                      <iframe
                        title={`Lista ${sp.nombre} de Spotify`}
                        src={`https://open.spotify.com/embed/playlist/${sp.id}`}
                        className="h-[352px] w-full rounded-xl"
                        loading="lazy"
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      />
                    ) : online ? (
                      <button
                        type="button"
                        onClick={() => setSpotifyAbierta(sp.id)}
                        className="font-display w-full rounded-lg bg-[var(--surface-alt)] py-2.5 text-lg font-bold tracking-wide uppercase"
                      >
                        ▶ Escuchar {sp.nombre} aquí
                      </button>
                    ) : (
                      <p role="status" className="text-sm font-semibold">
                        Estás sin internet: esta lista necesita conexión.
                      </p>
                    )}
                    <p className="mt-1 text-sm">
                      <a
                        href={`https://open.spotify.com/playlist/${sp.id}`}
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold underline underline-offset-2"
                      >
                        Abrir {sp.nombre} en Spotify
                      </a>
                    </p>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </section>

      <section
        aria-label="Tu Spotify"
        className="rounded-xl bg-[var(--surface)] p-4"
      >
        <h3 className="font-display text-2xl leading-none font-bold tracking-wide uppercase">
          Tu Spotify
        </h3>
        <p className="mt-1 text-sm text-[var(--dim)]">
          Pega el enlace de tu lista de Spotify y escúchala aquí mismo, con tu cuenta. Sí necesita internet.
        </p>
        <div className="mt-3 space-y-3">
          <Field label="Enlace de tu lista de Spotify">
            <input
              className={inputCls}
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="https://open.spotify.com/playlist/…"
              inputMode="url"
            />
          </Field>
          <button
            type="button"
            onClick={saveLink}
            className="font-display w-full rounded-lg bg-[var(--surface-alt)] py-2.5 text-xl font-bold tracking-wide uppercase"
          >
            Guardar mi lista
          </button>
          {notice && (
            <p role="status" className="text-sm font-semibold">
              {notice}
            </p>
          )}
        </div>
        {saved !== "" && !embed && (
          <p role="alert" className="mt-3 text-sm font-semibold text-[var(--accent-2)]">
            Ese enlace no parece de Spotify: copia el enlace de una lista
            desde tu app de Spotify («Compartir» → «Copiar enlace»).
          </p>
        )}
        {embed && online && !tuSpotifyAbierta && (
          <button
            type="button"
            onClick={() => setTuSpotifyAbierta(true)}
            className="font-display mt-4 w-full rounded-lg bg-[var(--surface-alt)] py-2.5 text-xl font-bold tracking-wide uppercase"
          >
            ▶ Escuchar mi lista aquí
          </button>
        )}
        {embed && online && tuSpotifyAbierta && (
          <div className="mt-4">
            <iframe
              title="Tu lista de Spotify"
              src={embed}
              className="h-[352px] w-full rounded-xl"
              loading="lazy"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            />
            <p className="mt-2 text-sm">
              <a
                href={saved}
                target="_blank"
                rel="noreferrer"
                className="font-semibold underline underline-offset-2"
              >
                Abrir en Spotify
              </a>{" "}
              con tu cuenta, para escuchar las canciones completas.
            </p>
          </div>
        )}
        {embed && !online && (
          <p role="status" className="mt-3 text-sm font-semibold">
            Estás sin internet: tu lista de Spotify necesita conexión. Las listas guardadas en la app sí suenan.
          </p>
        )}
      </section>
    </div>
  );
}

/* -------------------------------- Recetas -------------------------------- */

// Recetas fitness con foto real de comida: desayuno, comida, cena y
// snacks, con ingredientes en medidas caseras, preparación en pasos
// cortos, calorías y macros. Filtros por comida del día y por objetivo.
// Las fotos son de Unsplash (licencia libre) y necesitan internet; la
// receta en texto siempre está disponible, también sin internet.
const COMIDA_LABELS: Record<ComidaDelDia, string> = {
  desayuno: "Desayuno",
  comida: "Comida",
  cena: "Cena",
  snack: "Snacks",
};
const OBJETIVO_LABELS: Record<ObjetivoReceta, string> = {
  bajar: "Bajar de peso",
  ganar: "Ganar músculo",
  mantenerse: "Mantenerse",
};

function RecetaCard({ receta }: { receta: Receta }) {
  const [abierta, setAbierta] = useState(false);
  return (
    <article className="overflow-hidden rounded-xl bg-[var(--surface)]">
      {receta.foto ? (
        <img
          src={receta.foto}
          alt={receta.nombre}
          className="h-44 w-full object-cover"
          loading="lazy"
          draggable={false}
          onContextMenu={(e) => e.preventDefault()}
        />
      ) : null}
      <div className="p-4">
        <h3 className="font-display text-xl leading-tight font-bold tracking-wide uppercase">
          {receta.nombre}
        </h3>
        <p className="mt-1 text-sm font-semibold">
          {receta.kcal} kcal · P {receta.proteina} g · C{" "}
          {receta.carbohidratos} g · G {receta.grasas} g
        </p>
        <p className="mt-0.5 text-sm text-[var(--dim)]">
          {COMIDA_LABELS[receta.comida]} · {receta.tiempo}
          {receta.porciones > 1 ? ` · ${receta.porciones} porciones` : ""}
        </p>
        <button
          type="button"
          onClick={() => setAbierta((v) => !v)}
          aria-expanded={abierta}
          className="font-display mt-3 rounded-full bg-[var(--surface-alt)] px-4 py-1.5 text-base font-bold tracking-wide uppercase"
        >
          {abierta ? "Cerrar receta" : "Ver receta"}
        </button>
        {abierta && (
          <div className="mt-3 space-y-3">
            <div>
              <p className="font-semibold">Ingredientes</p>
              <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm">
                {receta.ingredientes.map((ing) => (
                  <li key={ing}>{ing}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-semibold">Preparación</p>
              <ol className="mt-1 list-decimal space-y-0.5 pl-5 text-sm">
                {receta.preparacion.map((paso, i) => (
                  <li key={i}>{paso}</li>
                ))}
              </ol>
            </div>
            {RECIPE_YOUTUBE[receta.id] ? (
              <div>
                <p className="font-semibold">Mira cómo se prepara</p>
                <div className="relative mt-2 aspect-video w-full overflow-hidden rounded-lg bg-black">
                  <iframe
                    className="h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${RECIPE_YOUTUBE[receta.id].id}?rel=0&playsinline=1`}
                    title={`Video de YouTube: ${RECIPE_YOUTUBE[receta.id].title}`}
                    loading="lazy"
                    allow="accelerometer; encrypted-media; picture-in-picture"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-2 bottom-8 rounded bg-black/35 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-white/85 select-none"
                  >
                    {watermarkLabel(currentWatermarkIdentity())}
                  </div>
                </div>
                <p className="mt-1.5 text-xs text-[var(--dim)]">
                  {RECIPE_YOUTUBE[receta.id].credit}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[var(--accent-ink)]">
                  Este video necesita internet.
                </p>
                <a
                  href={`https://www.youtube.com/watch?v=${RECIPE_YOUTUBE[receta.id].id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-0.5 inline-block text-xs font-semibold underline"
                >
                  Ver en YouTube
                </a>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </article>
  );
}

function RecetasView() {
  const online = useOnlineStatus();
  const [comida, setComida] = useState<"todas" | ComidaDelDia>("todas");
  const [objetivo, setObjetivo] = useState<"todos" | ObjetivoReceta>("todos");
  const filtradas = useMemo(
    () =>
      RECETAS.filter(
        (r) =>
          (comida === "todas" || r.comida === comida) &&
          (objetivo === "todos" || r.objetivos.includes(objetivo)),
      ),
    [comida, objetivo],
  );
  const pill = (active: boolean) =>
    `font-display shrink-0 rounded-full px-4 py-1.5 text-base font-semibold tracking-wide uppercase ${
      active
        ? "bg-[var(--text)] text-[var(--bg)]"
        : "bg-[var(--surface-alt)] text-[var(--text)]"
    }`;
  return (
    <div className="space-y-6 pt-2">
      <div>
        <SectionTitle>Recetas fitness</SectionTitle>
        <p className="mt-1 text-[var(--dim)]">
          {RECETAS.filter((r) => r.foto).length} recetas con foto real: desayuno, comida, cena y snacks, con ingredientes en medidas caseras, pasos cortos, calorías y macros. Filtra por comida del día y por tu objetivo.
        </p>
        {!online && (
          <p role="status" className="mt-2 text-sm font-semibold">
            Estás sin internet: las fotos no se ven, pero las recetas en texto sí están.
          </p>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Comida del día">
          <button type="button" onClick={() => setComida("todas")} aria-pressed={comida === "todas"} className={pill(comida === "todas")}>
            Todas
          </button>
          {(Object.keys(COMIDA_LABELS) as ComidaDelDia[]).map((c) => (
            <button key={c} type="button" onClick={() => setComida(c)} aria-pressed={comida === c} className={pill(comida === c)}>
              {COMIDA_LABELS[c]}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Objetivo">
          <button type="button" onClick={() => setObjetivo("todos")} aria-pressed={objetivo === "todos"} className={pill(objetivo === "todos")}>
            Todos
          </button>
          {(Object.keys(OBJETIVO_LABELS) as ObjetivoReceta[]).map((o) => (
            <button key={o} type="button" onClick={() => setObjetivo(o)} aria-pressed={objetivo === o} className={pill(objetivo === o)}>
              {OBJETIVO_LABELS[o]}
            </button>
          ))}
        </div>
        <p className="text-sm font-semibold" role="status">
          {filtradas.length} {filtradas.length === 1 ? "receta" : "recetas"}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtradas.map((r) => (
          <RecetaCard key={r.id} receta={r} />
        ))}
      </div>
      <p className="text-sm text-[var(--dim)]">
        Fotos: Unsplash, Wikimedia Commons, Pexels, Flickr y WordPress Photo Directory (libres); 7 imágenes hechas con IA. Las fotos de internet necesitan internet; la receta en texto siempre está.
      </p>
    </div>
  );
}

/* -------------------------------- Mujeres -------------------------------- */

const WOMEN_GROUP_ORDER: MuscleGroup[] = [
  "Pecho",
  "Espalda",
  "Piernas",
  "Brazos",
  "Hombros",
  "Abdomen",
  "Glúteos",
];

const WOMEN_GOAL_NOTES: Record<string, string> = {
  bajar_grasa:
    "Para ti: tu plan es de unas 1600 kcal al día, según lo que quemas: primero proteína, luego carbohidratos y después grasas: tilapia, atún en agua, pollo sin piel, claras, jamón de pavo y res, con tortilla, arroz, tostadas y elote, verduras, fruta y grasas buenas. La proteína del menú va según tu meta del día. El cuerpo de la mujer guarda más la grasa por las hormonas: lo que manda es no parar, y bajar mucho de golpe sale caro. Si tu ciclo te cambia la energía, entrena fuerte en tus semanas buenas y baja el ritmo sin parar en los días difíciles.",
  ganar_musculo:
    "Para ti: a la mujer le va muy bien ir subiendo el peso poco a poco, sobre todo en pierna y glúteo. Come suficiente proteína y no le tengas miedo a las pesas: quedas firme y fuerte, no grande.",
  mantenerse:
    "Para ti: mantenerte es moverte seguido y cuidar tu suelo pélvico (los músculos que sostienen la vejiga). Si notas presión o escapes al saltar o cargar peso, baja el impacto y fortalece el abdomen de adentro con planchas y respiración.",
  subir_peso:
    "Para ti: subir de peso sanamente es subir músculo, no solo kilos. Come suficiente en cada comida y ve subiendo el peso poco a poco; si tu ciclo te quita el apetito, come colaciones con proteína.",
  diabetes:
    "Para ti: con diabetes, come a tus horas y reparte los carbohidratos para que el azúcar se mantenga estable. Lleva este plan con tu médico o nutriólogo.",
  gastrointestinal:
    "Para ti: come poco y seguido, y evita lo que te irrita; si cargar peso te da presión o malestar, baja la carga y fortalece el abdomen de adentro con planchas y respiración.",
};

// La sección dedicada a mujeres, con la misma estructura de la parte
// general: ejercicios, videos, dieta, metas con sus guías y
// temporizador — todo adaptado para ellas. TODOS los videos de esta
// sección muestran a mujeres demostrando cada ejercicio, y Valeria,
// la guía con voz de mujer, explica la técnica de cada uno.
function MujeresView({
  profile,
  metrics,
  goEval,
  goDieta,
  token,
  username,
  hasDoctorDiet,
}: {
  profile: LocalProfile | null;
  metrics: Metrics | null;
  goEval: () => void;
  goDieta: () => void;
  token: string;
  username: string;
  hasDoctorDiet: boolean;
}) {
  const women = WOMEN_EXERCISE_IDS.map((id) => EXERCISE_BY_ID.get(id))
    .filter((e): e is Exercise => e != null)
    .map(womenExercise);
  return (
    <div className="space-y-6 pt-2">
      <div>
        <SectionTitle>Para mujeres</SectionTitle>
        <p className="mt-1 text-[var(--dim)]">
          Tu espacio: los mismos ejercicios, videos, dieta, metas y temporizador, adaptados para ti. Cada video lo muestra una mujer, y tu guía Valeria te explica cómo se hace con su voz.
        </p>
      </div>

      <GuideCard
        guia={GUIA_VALERIA}
        textoBienvenida="Este es tu espacio. Escucha mi saludo y dale play a cualquier ejercicio: te explico cómo se hace con mi voz."
        mostrarAnimo
        token={token}
      />

      <WarmupView
        groups={women.map((e) => e.group)}
        token={token}
        guia="valeria"
      />

      <section aria-label="Ejercicios para mujeres" className="space-y-5">
        {WOMEN_GROUP_ORDER.map((g) => {
          const list = women.filter((e) => e.group === g);
          if (list.length === 0) return null;
          return (
            <div key={g}>
              <SectionTitle>{g}</SectionTitle>
              <div className="mt-2 rounded-xl bg-[var(--surface)] px-4">
                {list.map((e) => (
                  <ExerciseRow key={e.id} exercise={e} guia="valeria" token={token} />
                ))}
              </div>
            </div>
          );
        })}
      </section>

      <section aria-label="Tu dieta">
        <SectionTitle>Tu dieta</SectionTitle>
        <div className="mt-2 rounded-xl bg-[var(--surface-alt)] px-4 py-3 text-sm">
          <p className="font-semibold">Pensando en ti:</p>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            <li>
              Hierro: en edad fértil se pierde hierro cada mes. Come carne, frijoles o lentejas con algo con vitamina C para que tu cuerpo lo aproveche mejor.
            </li>
            <li>
              Calcio: lácteos o alternativas fortificadas, para cuidar
              tus huesos hoy y siempre.
            </li>
            <li>
              Si estás embarazada o en lactancia, tu dieta y tu
              entrenamiento los debe ajustar tu médico.
            </li>
          </ul>
        </div>
        {profile && metrics ? (
          <div className="mt-3">
            <DietaView
              profile={profile}
              metrics={metrics}
              goEval={goEval}
              token={token}
              username={username}
              hasDoctorDiet={hasDoctorDiet}
            />
          </div>
        ) : (
          <p className="mt-3 text-sm text-[var(--dim)]">
            Haz tu evaluación y tu dieta se genera con tus datos, igual
            que en la parte general.{" "}
            <button
              type="button"
              onClick={goEval}
              className="font-semibold text-[var(--text)] underline"
            >
              Hacer mi evaluación
            </button>
          </p>
        )}
      </section>

      <section aria-label="Tus metas y guías" className="space-y-4">
        <SectionTitle>Tus metas, con su guía</SectionTitle>
        {GOAL_ORDER.map((goal) => {
          const guide = GOAL_GUIDES[goal];
          return (
            <article key={goal} className="rounded-xl bg-[var(--surface)] p-4">
              <h3 className="font-display text-2xl leading-none font-bold tracking-wide uppercase">
                {guide.title}
              </h3>
              <p className="mt-1 text-sm font-semibold text-[var(--dim)]">
                {guide.short}
              </p>
              <p className="mt-2 text-sm">{guide.intro}</p>
              <p className="mt-2 rounded-md bg-[var(--surface-alt)] px-3 py-2 text-sm">
                {WOMEN_GOAL_NOTES[goal]}
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold">Cómo se entrena</p>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">
                    {guide.entrenamiento.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-semibold">Cómo se come</p>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">
                    {guide.alimentacion.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="mt-3 text-sm">
                <span className="font-semibold">Tu semana: </span>
                {guide.semana}
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                {guide.consejos.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </article>
          );
        })}
        <button
          type="button"
          onClick={goDieta}
          className="font-display w-full rounded-lg bg-[var(--surface-alt)] py-2.5 text-xl font-bold tracking-wide uppercase"
        >
          Ver mi dieta según mi meta
        </button>
      </section>
    </div>
  );
}

/* --------------------------------- App --------------------------------- */

const MEMBERSHIP_CACHE_KEY = "ejercicio-y-nutricion:membresia:v1";

function loadCachedMembership(username: string): Membership {
  try {
    const raw = window.localStorage.getItem(`${MEMBERSHIP_CACHE_KEY}:${username}`);
    if (!raw) return null;
    return JSON.parse(raw) as Membership;
  } catch {
    return null;
  }
}

function persistCachedMembership(username: string, m: Membership): void {
  try {
    if (m) {
      window.localStorage.setItem(
        `${MEMBERSHIP_CACHE_KEY}:${username}`,
        JSON.stringify(m),
      );
    }
  } catch {
    // Sin almacenamiento: la membresía se vuelve a pedir al servidor.
  }
}

// Membresía sin datos todavía (recién abierta la sesión y sin copia
// guardada en el dispositivo): se muestra la tarjeta de membresía
// mientras el servidor confirma el estado real.
const UNKNOWN_ACCESS: NonNullable<Membership> = {
  priceMxn: 119,
  paymentCardNumber: "",
  paymentClabe: "",
  active: false,
  activeUntil: null,
  isOwner: false,
  freeForever: false,
  paymentStatus: "",
  paymentMethod: "",
  paymentReference: "",
  payerName: "",
  paymentDetail: "",
  paymentReportedAt: null,
  paymentAmount: null,
  paymentEmail: "",
  paymentCodeSentAt: null,
};

// El acceso se decide en el dispositivo con el estado guardado de la
// membresía: gratis de por vida (dueño o cuenta marcada) siempre entra;
// la membresía pagada entra solo mientras su periodo siga vigente
// (activeUntil en el futuro). Así, sin internet el suscriptor sigue
// viendo sus ejercicios con sus datos del dispositivo, pero solo
// mientras su suscripción esté activa y pagada: si ya venció, ni con
// los datos guardados hay acceso hasta renovar.
function localAccess(m: Membership): NonNullable<Membership> | null {
  if (!m) return null;
  const active =
    m.isOwner ||
    m.freeForever ||
    (m.activeUntil != null && new Date(m.activeUntil).getTime() > Date.now());
  return { ...m, active };
}

/* --------------------- Acceso por correo (invitado) --------------------- */

// El acceso del invitado se decide en el dispositivo con el estado
// guardado, igual que la membresía: la prueba de 24 horas entra
// mientras trialEndsAt siga en el futuro y el periodo pagado mientras
// activeUntil siga vigente. Así también abre sin internet dentro de su
// prueba o de su periodo pagado, y fuera de ellos no hay acceso.
function localGuestAccess(g: GuestState | null): GuestState | null {
  if (!g) return null;
  const now = Date.now();
  return {
    ...g,
    trialActive:
      g.trialEndsAt != null && new Date(g.trialEndsAt).getTime() > now,
    paidActive:
      g.activeUntil != null && new Date(g.activeUntil).getTime() > now,
  };
}

function fmtDateTime(iso: string): string {
  return new Date(iso).toLocaleString("es-MX", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}

// Los formularios de pago del invitado: datos de cobro, el botón
// «Comprobar mi pago» (la detección corre en ese momento, desde la
// notificación real del banco) y, solo con el pago ya confirmado, el
// respaldo del código por correo. Es el mismo flujo de la membresía,
// antes de tener usuario.
function GuestPaymentForms({
  guest,
  guestSession,
  onGuest,
}: {
  guest: GuestState;
  guestSession: GuestSession;
  onGuest: (g: GuestState) => void;
}) {
  const online = useOnlineStatus();
  const { country } = useUi();
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  // Sesión de pago con tarjeta creada: su clientSecret monta el
  // formulario DENTRO de la app, sin salir a otra página.
  const [embeddedClientSecret, setEmbeddedClientSecret] = useState<
    string | null
  >(null);

  // El botón de pedir el código de respaldo SOLO aparece cuando el
  // pago ya está confirmado y reflejado: antes de eso no se ofrece,
  // para que nadie intente confirmar un pago que no se ha reflejado.
  const confirmed = guest.paymentStatus === "confirmado";

  // Lo que le toca pagar ahora a esta persona: $99 si va en sus
  // primeros 2 meses con la oferta prendida, $119 en lo demás.
  const expectedMxn = Number(guest.expectedPriceMxn ?? 119);
  const isNewUserPrice = guest.newUserOffer === true && expectedMxn === 99;
  const payPrice = priceFor(country, isNewUserPrice);

  async function run(key: string, fn: () => Promise<void>) {
    setBusy(key);
    setError(null);
    setNotice(null);
    try {
      await fn();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo completar. Inténtalo de nuevo.",
      );
    } finally {
      setBusy(null);
    }
  }

  const submitCardIntl = () =>
    void run("card", async () => {
      const res = await api.requestGuestCardPayment({
        email: guestSession.email,
        guestToken: guestSession.guestToken,
        country: country.name,
        currency: country.currency,
        amount: payPrice.price,
      });
      onGuest(res.guest);
      if (typeof res.clientSecret === "string" && res.clientSecret !== "") {
        // El formulario de tarjeta se abre aquí mismo, en la app.
        setEmbeddedClientSecret(res.clientSecret);
        setNotice(
          "Escribe tu tarjeta aquí mismo, en la app. En cuanto Stripe confirme tu pago, se detecta solo y te llega tu código para crear tu usuario. Después se cobra solo cada mes con tu tarjeta; puedes cancelarlo cuando quieras.",
        );
        return;
      }
      setError("No se pudo abrir el formulario de pago. Inténtalo de nuevo.");
    });

  const submitCancelSubscription = () =>
    void run("cancel-sub", async () => {
      const res = await api.cancelStripeSubscription({
        email: guestSession.email,
        guestToken: guestSession.guestToken,
      });
      onGuest(res.guest);
      setNotice(
        "Listo: ya no se te vuelve a cobrar. Tu acceso sigue hasta la fecha que tienes.",
      );
    });

  const submitRecheck = () =>
    void run("recheck", async () => {
      const res = await api.recheckGuestPayment({
        email: guestSession.email,
        guestToken: guestSession.guestToken,
      });
      onGuest(res.guest);
      setNotice(
        "Comprobando tu pago. Si ya pagaste y aún no se detecta, espera unos minutos y vuelve a comprobar. No tienes que reportar nada.",
      );
    });

  const submitCodeRequest = () =>
    void run("code-request", async () => {
      const res = await api.requestGuestPaymentCode({
        email: guestSession.email,
        guestToken: guestSession.guestToken,
      });
      onGuest(res.guest);
      setNotice(
        "El código va a tu correo: escríbelo en los próximos 30 minutos para confirmar tu pago.",
      );
    });

  const submitCode = (e: FormEvent) => {
    e.preventDefault();
    if (code.trim() === "") {
      setError("Escribe el código de 6 dígitos que llegó a tu correo.");
      return;
    }
    void run("code-confirm", async () => {
      const res = await api.confirmGuestPaymentCode({
        email: guestSession.email,
        guestToken: guestSession.guestToken,
        code: code.trim(),
      });
      onGuest(res.guest);
    });
  };

  return (
    <div>
      {guest.paymentStatus === "en_revision" && (
        <div className="mt-4 rounded-lg bg-[var(--surface-alt)] px-4 py-3">
          <p className="font-semibold">Tu pago está en comprobación.</p>
          <p className="mt-1 text-sm">
            Buscamos la confirmación real de tu pago (el aviso del banco o el registro de Stripe, según cómo pagaste). En cuanto aparezca, tu pago se confirma solo por 30 días y podrás crear tu usuario. No tienes que hacer nada más.
          </p>
          <button
            type="button"
            disabled={busy !== null || !online}
            onClick={submitRecheck}
            className="font-display mt-3 rounded-lg bg-[var(--text)] px-4 py-2 text-lg font-bold tracking-wide text-[var(--bg)] uppercase disabled:opacity-60"
          >
            {busy === "recheck" ? "Comprobando…" : "Comprobar mi pago"}
          </button>
        </div>
      )}

      {guest.paymentStatus === "no_encontrado" && (
        <div className="mt-4 rounded-lg bg-[var(--surface-alt)] px-4 py-3">
          <p className="font-semibold">
            Todavía no aparece la notificación de tu pago.
          </p>
          <p className="mt-1 text-sm">
            Revisamos el correo y los mensajes: el aviso del banco no apareció. Si pagaste hace poco, espera unos minutos y vuelve a comprobar. en cuanto tu pago se refleje, queda confirmado solo.
            {guest.paymentDetail ? ` Detalle: ${guest.paymentDetail}` : ""}
          </p>
          <button
            type="button"
            disabled={busy !== null || !online}
            onClick={submitRecheck}
            className="font-display mt-3 rounded-lg bg-[var(--text)] px-4 py-2 text-lg font-bold tracking-wide text-[var(--bg)] uppercase disabled:opacity-60"
          >
            {busy === "recheck" ? "Comprobando…" : "Comprobar mi pago"}
          </button>
        </div>
      )}

      {guest.paymentStatus === "" && (
        <div className="mt-3">
          <p className="text-sm text-[var(--dim)]">
            Haz tu transferencia a la CLABE. No tienes que reportar nada: el servidor detecta tu pago solo, desde el aviso real del banco. En cuanto se detecte, te llega tu código y podrás crear tu usuario, con tu acceso activo por 30 días.
          </p>
          <button
            type="button"
            disabled={busy !== null || !online}
            onClick={submitRecheck}
            className="font-display mt-3 rounded-lg bg-[var(--text)] px-4 py-2 text-lg font-bold tracking-wide text-[var(--bg)] uppercase disabled:opacity-60"
          >
            {busy === "recheck" ? "Comprobando…" : "Comprobar mi pago"}
          </button>
        </div>
      )}

      <PaymentStatusBlock
        status={guest.paymentStatus}
        method={guest.paymentMethod}
        amount={guest.paymentAmount}
        reportedAt={guest.paymentReportedAt}
        detail={guest.paymentDetail}
      />

      {country.code === "MX" ? (
        <>
          <div className="mt-4 space-y-2 rounded-lg bg-[var(--surface-alt)] px-4 py-3 text-sm">
            <p>
              <strong>
                Por transferencia:{" "}
                {isNewUserPrice === true
                  ? `${payPrice.label} al mes tus primeros 2 meses; ${country.priceLabel} al mes desde el tercer mes`
                  : `${payPrice.label} al mes`}
                .
              </strong>
            </p>
            <p>
              <strong>Transferencia</strong> a la CLABE:{" "}
              <strong className="tracking-wide">{guest.paymentClabe || "—"}</strong>
              <CopyClabeButton clabe={guest.paymentClabe || ""} />
            </p>
            <p className="font-semibold">
              Al pagar, escribe en el concepto de la transferencia solo la palabra ejercicio o nutrición. Así el servidor detecta tu pago solo, sin que reportes nada.
            </p>
            <p>
              ¿Dudas con tu pago? Escríbeme por WhatsApp:{" "}
              <a href={CAFE_WHATSAPP_URL} target="_blank" rel="noreferrer" className="font-bold underline">
                998 183 8125
              </a>
            </p>
          </div>
          {!CARD_PAYMENTS_PAUSED && (
            <MxCardBox
              initialEmail={guestSession.email}
              emailEditable={false}
              busy={busy}
              onCard={() => submitCardIntl()}
              isNewUserPrice={isNewUserPrice}
              embeddedClientSecret={embeddedClientSecret}
              onEmbeddedClose={() => setEmbeddedClientSecret(null)}
            />
          )}
        </>
      ) : (
        <IntlPaymentPanel
          clabe={guest.paymentClabe}
          initialEmail={guestSession.email}
          emailEditable={false}
          busy={busy}
          onCard={() => submitCardIntl()}
          payLabel={payPrice.label}
          isNewUserPrice={isNewUserPrice}
          payMxn={expectedMxn}
          embeddedClientSecret={embeddedClientSecret}
          onEmbeddedClose={() => setEmbeddedClientSecret(null)}
        />
      )}

      {guest.subscriptionActive && (
        <div className="mt-4 rounded-lg border border-[var(--border)] px-4 py-3">
          {guest.subscriptionCancelAtPeriodEnd ? (
            <p className="text-sm">
              <strong>Ya cancelaste el cobro automático.</strong> Tu acceso
              sigue hasta{" "}
              {guest.activeUntil
                ? new Date(guest.activeUntil).toLocaleDateString("es-MX")
                : "su fecha"}{" "}
              y no se te vuelve a cobrar.
            </p>
          ) : (
            <>
              <p className="text-sm">
                <strong>Cobro automático activo:</strong> cada mes se cobra
                solo con tu tarjeta, no tienes que escribirla otra vez.
              </p>
              <button
                type="button"
                disabled={busy !== null || !online}
                onClick={submitCancelSubscription}
                className="mt-3 w-full rounded-lg border border-[var(--border)] py-2.5 text-lg font-bold disabled:opacity-60"
              >
                {busy === "cancel-sub"
                  ? "Cancelando…"
                  : "Cancelar cobro automático"}
              </button>
            </>
          )}
        </div>
      )}

      {confirmed && (
        <div className="mt-6 border-t border-[var(--border)] pt-4">
          <h3 className="font-display text-xl font-bold tracking-wide uppercase">
            Respaldo: código por correo
          </h3>
          <p className="mt-1 text-sm text-[var(--dim)]">
            Este código solo se envía cuando tu pago ya está confirmado en la cuenta, nunca antes. Si tu pago ya se
            confirmó y tu acceso no se abrió, pide el código a tu correo
            ({guestSession.email}) y escríbelo aquí.
          </p>
          <button
            type="button"
            disabled={busy !== null || !online}
            onClick={submitCodeRequest}
            className="font-display mt-3 w-full rounded-lg bg-[var(--surface-alt)] py-2.5 text-xl font-bold tracking-wide uppercase disabled:opacity-60"
          >
            {busy === "code-request"
              ? "Enviando…"
              : guest.paymentCodeSentAt
                ? "Enviar otro código"
                : "Enviar código a mi correo"}
          </button>
          {guest.paymentCodeSentAt && (
            <form onSubmit={submitCode} className="mt-4 space-y-3">
              <Field
                label="Código de 6 dígitos"
                hint="Enviado a tu correo: vence en 30 minutos."
              >
                <input
                  {...FIELDS.confirmGuestPaymentCode.code}
                  inputMode="numeric"
                  className={inputCls}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="000000"
                  autoComplete="one-time-code"
                />
              </Field>
              <button
                type="submit"
                disabled={busy !== null || !online}
                className="font-display w-full rounded-lg bg-[var(--accent)] py-2.5 text-xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
              >
                {busy === "code-confirm" ? "Confirmando…" : "Confirmar código"}
              </button>
            </form>
          )}
        </div>
      )}

      {notice && (
        <p role="status" className="mt-4 font-semibold">
          {notice}
        </p>
      )}
      {error && (
        <p role="alert" className="mt-4 font-semibold text-[var(--accent-2)]">
          {error}
        </p>
      )}
    </div>
  );
}

// Crear el usuario ya dentro y con el pago confirmado: el periodo
// pagado pasa a la membresía de la cuenta y lo capturado en la prueba
// se queda, ahora bajo el nombre de usuario.
function CreateAccountForm({
  guestSession,
  onAuthed,
  inTrial,
}: {
  guestSession: GuestSession;
  onAuthed: (session: LocalSession, membership: Membership) => void;
  // En prueba de 24 horas: crea su usuario y contraseña ahora, sin
  // esperar al pago. Si paga, sigue entrando con los mismos datos.
  inTrial?: boolean;
}) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [usernameError, setUsernameError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const online = useOnlineStatus();

  async function submit(e: FormEvent) {
    e.preventDefault();
    let ok = true;
    if (username.trim() === "") {
      setUsernameError("Escribe tu nombre de usuario.");
      ok = false;
    } else {
      setUsernameError(null);
    }
    if (password === "") {
      setPasswordError("Escribe tu contraseña.");
      ok = false;
    } else {
      setPasswordError(null);
    }
    if (!ok) return;
    setError(null);
    setBusy(true);
    try {
      const res = inTrial
        ? await api.createAccountInTrial({
            email: guestSession.email,
            guestToken: guestSession.guestToken,
            username: username.trim(),
            password,
          })
        : await api.createAccountAfterPayment({
            email: guestSession.email,
            guestToken: guestSession.guestToken,
            username: username.trim(),
            password,
          });
      onAuthed({ token: res.token, username: res.username }, res.membership);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo crear tu usuario. Inténtalo de nuevo.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-4 space-y-4">
      <Field
        label="Nombre de usuario"
        hint="Con este nombre entrarás siempre, sin código. Debe ser único: si ya está en uso, elige otro."
      >
        <input
          {...FIELDS.createAccountAfterPayment.username}
          className={inputCls}
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="ejemplo: salvador.mg"
          autoComplete="username"
          autoCapitalize="none"
        />
        {usernameError && (
          <span role="alert" className="mt-1 block text-sm font-semibold text-[var(--accent-2)]">
            {usernameError}
          </span>
        )}
      </Field>
      <Field
        label="Contraseña"
        hint="Mínimo 6 caracteres. Guárdala: con ella entras desde cualquier dispositivo."
      >
        <input
          {...FIELDS.createAccountAfterPayment.password}
          type="password"
          className={inputCls}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Tu contraseña"
          autoComplete="new-password"
        />
        {passwordError && (
          <span role="alert" className="mt-1 block text-sm font-semibold text-[var(--accent-2)]">
            {passwordError}
          </span>
        )}
      </Field>
      {error && (
        <p role="alert" className="font-semibold text-[var(--accent-2)]">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={busy || !online}
        className="font-display w-full rounded-lg bg-[var(--accent)] py-3 text-2xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
      >
        {busy ? "Creando…" : "Crear mi usuario"}
      </button>
    </form>
  );
}

// Entrar con el código del gimnasio: el socio no paga los $119, su
// acceso depende del pago del gym. Al ligar el código, el panel de
// arriba cambia solo para crear su usuario.
function JoinGymForm({
  guestSession,
  onGuest,
}: {
  guestSession: GuestSession;
  onGuest: (g: GuestState) => void;
}) {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const online = useOnlineStatus();

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (code.trim() === "") {
      setError("Escribe el código de tu gimnasio.");
      return;
    }
    setError(null);
    setBusy(true);
    try {
      const res = await api.joinGym({
        email: guestSession.email,
        guestToken: guestSession.guestToken,
        gymCode: code.trim(),
      });
      onGuest(res.guest as unknown as GuestState);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo ligar tu código de gimnasio. Inténtalo de nuevo.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-6 border-t border-[var(--border)] pt-4">
      <h3 className="font-display text-xl font-bold tracking-wide uppercase">
        ¿Eres socio de un gimnasio?
      </h3>
      <p className="mt-1 text-sm text-[var(--dim)]">
        Si tu gimnasio ya paga la app, escribe su código y entras sin pagar nada: te lo da tu gimnasio.
      </p>
      <form onSubmit={submit} className="mt-3 space-y-3">
        <Field label="Código del gimnasio" hint="Empieza con GYM-, por ejemplo: GYM-AB12CD.">
          <input
            className={inputCls}
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="GYM-XXXXXX"
            autoCapitalize="characters"
            autoComplete="off"
          />
        </Field>
        {error && (
          <p role="alert" className="font-semibold text-[var(--accent-2)]">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={busy || !online}
          className="font-display w-full rounded-lg bg-[var(--accent)] py-2.5 text-xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
        >
          {busy ? "Ligando…" : "Entrar con el código de mi gimnasio"}
        </button>
      </form>
    </div>
  );
}

// Entrar con el código del nutriólogo: su nutriólogo paga $119 al mes
// por él y lo cobra dentro de su consulta. Al ligar el código, el
// panel de arriba cambia solo para crear su usuario.
function JoinNutritionistForm({
  guestSession,
  onGuest,
}: {
  guestSession: GuestSession;
  onGuest: (g: GuestState) => void;
}) {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const online = useOnlineStatus();

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (code.trim() === "") {
      setError("Escribe el código de tu nutriólogo.");
      return;
    }
    setError(null);
    setBusy(true);
    try {
      const res = await api.joinNutritionist({
        email: guestSession.email,
        guestToken: guestSession.guestToken,
        code: code.trim(),
      });
      onGuest(res.guest as unknown as GuestState);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo ligar tu código de nutriólogo. Inténtalo de nuevo.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-6 border-t border-[var(--border)] pt-4">
      <h3 className="font-display text-xl font-bold tracking-wide uppercase">
        ¿Tu nutriólogo te atiende con la app?
      </h3>
      <p className="mt-1 text-sm text-[var(--dim)]">
        Si tu nutriólogo usa la app, escribe su código y entras sin pagar nada: él paga por ti cada mes y lo cobra en su consulta. El código te lo da tu nutriólogo.
      </p>
      <form onSubmit={submit} className="mt-3 space-y-3">
        <Field label="Código de tu nutriólogo" hint="Empieza con NUT-, por ejemplo: NUT-AB12CD.">
          <input
            className={inputCls}
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="NUT-XXXXXX"
            autoCapitalize="characters"
            autoComplete="off"
          />
        </Field>
        {error && (
          <p role="alert" className="font-semibold text-[var(--accent-2)]">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={busy || !online}
          className="font-display w-full rounded-lg bg-[var(--accent)] py-3 text-2xl font-bold tracking-wide text-[#16181d] uppercase disabled:opacity-60"
        >
          {busy ? "Ligando…" : "Ligar mi código"}
        </button>
      </form>
    </div>
  );
}

// La raíz del acceso por correo: con la prueba activa (o el periodo
// pagado vigente) la persona usa la app completa con sus datos
// guardados bajo su correo, con el panel de su acceso arriba (pagar y,
// ya pagado, crear su usuario). Sin prueba ni pago activo, solo ve la
// tarjeta para pagar y crear su usuario en cuanto se confirme.
function GuestRoot({
  guestSession,
  onAuthed,
  onExit,
}: {
  guestSession: GuestSession;
  onAuthed: (session: LocalSession, membership: Membership) => void;
  onExit: () => void;
}) {
  const { country } = useUi();
  const [guest, setGuest] = useState<GuestState | null>(() =>
    loadCachedGuest(guestSession.email),
  );
  const online = useOnlineStatus();

  const handleGuest = (g: GuestState) => {
    setGuest(g);
    persistCachedGuest(guestSession.email, g);
  };

  const handleExit = () => {
    persistGuestSession(null);
    persistCachedGuest(guestSession.email, null);
    onExit();
  };

  const handleAuthed = (s: LocalSession, m: Membership) => {
    // Lo capturado en la prueba pasa a la cuenta nueva y el acceso por
    // correo se cierra: de aquí en adelante entra con su usuario.
    migrateGuestState(guestSession.email, s.username);
    persistGuestSession(null);
    persistCachedGuest(guestSession.email, null);
    onAuthed(s, m);
  };

  // Al abrir (y al volver la conexión) se confirma el acceso con el
  // servidor: si el token ya no es válido, se sale solo.
  useEffect(() => {
    if (!online) return;
    let cancelled = false;
    api
      .getGuestState({
        email: guestSession.email,
        guestToken: guestSession.guestToken,
      })
      .then((res) => {
        if (cancelled) return;
        if (!res.guest) {
          handleExit();
          return;
        }
        handleGuest(res.guest);
      })
      .catch(() => {
        // Sin respuesta: manda el estado guardado en el dispositivo.
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [guestSession, online]);

  // Mientras se espera un pago (en comprobación o todavía sin
  // detectar), el estado se vuelve a pedir cada 15 segundos: en cuanto
  // se confirma, el panel se abre solo para crear el usuario, en ese
  // momento y sin esperar ningún barrido.
  useEffect(() => {
    if (
      !online ||
      !guest ||
      guest.paidActive ||
      guest.freeForever ||
      guest.hasAccount
    )
      return;
    const t = window.setInterval(() => {
      api
        .getGuestState({
          email: guestSession.email,
          guestToken: guestSession.guestToken,
        })
        .then((res) => {
          if (res.guest) handleGuest(res.guest);
        })
        .catch(() => {});
    }, 15000);
    return () => window.clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [guestSession, online, guest]);

  const access = localGuestAccess(guest);

  // Lo que le toca pagar ahora a esta persona: $99 si va en sus
  // primeros 2 meses con la oferta prendida, $119 en lo demás.
  const guestExpectedMxn = Number(access?.expectedPriceMxn ?? 119);
  const guestIsNewUserPrice =
    access?.newUserOffer === true && guestExpectedMxn === 99;
  const guestPayPrice = priceFor(country, guestIsNewUserPrice);

  if (access?.hasAccount) {
    return (
      <div className="mx-auto w-full max-w-md px-4 pt-10 pb-16">
        <div className="rounded-xl bg-[var(--surface)] p-5">
          <h1 className="font-display text-3xl leading-none font-bold tracking-wide uppercase">
            Ya tienes tu usuario
          </h1>
          <p className="mt-2">
            El correo <strong>{guestSession.email}</strong> ya creó su
            usuario. Sal y entra con tu nombre de usuario y contraseña en
            «Ya tengo usuario».
          </p>
          <button
            type="button"
            onClick={handleExit}
            className="font-display mt-4 w-full rounded-lg bg-[var(--accent)] py-3 text-2xl font-bold tracking-wide text-[#16181d] uppercase"
          >
            Salir y entrar con mi usuario
          </button>
        </div>
      </div>
    );
  }

  if (access && (access.trialActive || access.paidActive)) {
    const pseudoSession: LocalSession = {
      token: guestSession.guestToken,
      username: guestStateKey(guestSession.email),
    };
    const guestMembership: NonNullable<Membership> = {
      priceMxn: access.priceMxn,
      paymentCardNumber: access.paymentCardNumber,
      paymentClabe: access.paymentClabe,
      active: true,
      activeUntil: access.paidActive ? access.activeUntil : null,
      isOwner: false,
      freeForever: access.freeForever,
      paymentStatus: "",
      paymentMethod: "",
      paymentReference: "",
      payerName: "",
      paymentDetail: "",
      paymentReportedAt: null,
      paymentAmount: null,
      paymentEmail: "",
      paymentCodeSentAt: null,
    };
    return (
      <div>
        <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
          <section
            aria-label="Tu acceso"
            className="mt-4 rounded-xl bg-[var(--surface)] p-4"
          >
            <h2 className="font-display text-2xl font-semibold tracking-wide uppercase">
              {access.canCreateAccount
                ? "Tu pago está confirmado: crea tu usuario"
                : access.paidActive
                  ? "Tu acceso está pagado"
                  : "Estás en tu prueba gratuita"}
            </h2>
            {access.freeForever ? (
              <p className="mt-1 text-sm text-[var(--dim)]">
                Tu correo es gratis de por vida: crea tu usuario y entras siempre sin pagar.
              </p>
            ) : access.paidActive && access.activeUntil ? (
              <p className="mt-1 text-sm text-[var(--dim)]">
                Tu pago está activo hasta el{" "}
                {new Date(access.activeUntil).toLocaleDateString("es-MX", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
                . Crea tu usuario para entrar de aquí en adelante con tu
                nombre y contraseña, sin código.
              </p>
            ) : access.trialEndsAt ? (
              <p className="mt-1 text-sm text-[var(--dim)]">
                Tu prueba gratuita de 24 horas termina el{" "}
                {fmtDateTime(access.trialEndsAt)}. Pon tus datos en tu
                evaluación, define tu meta y tu rutina y tu dieta se
                generan solas. Crea tu usuario y tu contraseña ahora
                mismo aquí abajo: así entras siempre sin código. Si
                pagas, sigues entrando con los mismos datos; si no
                pagas, al terminar tus 24 horas ya no entras hasta que
                pagues.
              </p>
            ) : null}
            <GuestSteps guest={access} />
            {access.canCreateAccount &&
            access.ingresoCodeSentAt &&
            !access.ingresoVerified ? (
              <IngresoCodeForm
                guestSession={guestSession}
                onGuest={handleGuest}
              />
            ) : access.canCreateAccount ? (
              <CreateAccountForm
                guestSession={guestSession}
                onAuthed={handleAuthed}
              />
            ) : (
              <>
                {access.trialActive && !access.hasAccount && (
                  <div className="mt-4 rounded-lg border border-[var(--border)] px-4 py-3">
                    <h3 className="font-display text-xl font-bold tracking-wide uppercase">
                      Crea tu usuario y tu contraseña
                    </h3>
                    <p className="mt-1 text-sm text-[var(--dim)]">
                      Pon tu apodo y tu contraseña: así entras siempre
                      sin código. Si pagas, sigues entrando con los
                      mismos datos. Si no pagas, al terminar tus 24
                      horas ya no entras hasta que pagues.
                    </p>
                    <CreateAccountForm
                      guestSession={guestSession}
                      onAuthed={handleAuthed}
                      inTrial
                    />
                  </div>
                )}
                <GuestPaymentForms
                  guest={access}
                  guestSession={guestSession}
                  onGuest={handleGuest}
                />
              </>
            )}
          </section>
        </div>
        <AccountApp
          key={pseudoSession.username}
          session={pseudoSession}
          membership={guestMembership}
          onLogout={handleExit}
        />
      </div>
    );
  }

  // Sin prueba activa ni pago vigente: solo la tarjeta de pago.
  return (
    <div className="mx-auto w-full max-w-md px-4 pt-6 pb-16">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="rounded-full bg-[var(--surface-alt)] px-3 py-1">
          Correo: <strong>{guestSession.email}</strong>
        </span>
        <button
          type="button"
          onClick={handleExit}
          className="ml-auto font-semibold text-[var(--dim)] underline"
        >
          Salir
        </button>
      </div>

      <div className="mt-5 rounded-xl bg-[var(--surface)] p-5">
        <h1 className="font-display text-3xl leading-none font-bold tracking-wide uppercase">
          {access?.canCreateAccount
            ? "Crea tu usuario"
            : "Tu prueba terminó"}
        </h1>
        {access?.canCreateAccount ? (
          <>
            <p className="mt-2">
              Tu acceso ya está pagado y activo
              {access.activeUntil
                ? ` hasta el ${new Date(access.activeUntil).toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" })}`
                : ""}
              . Crea tu usuario para entrar de aquí en adelante con tu
              nombre y contraseña, sin código.
            </p>
            <GuestSteps guest={access} />
            {access.ingresoCodeSentAt && !access.ingresoVerified ? (
              <IngresoCodeForm
                guestSession={guestSession}
                onGuest={handleGuest}
              />
            ) : (
              <CreateAccountForm
                guestSession={guestSession}
                onAuthed={handleAuthed}
              />
            )}
          </>
        ) : (
          <>
            <p className="mt-2">
              <strong className="text-xl">
                {guestPayPrice.label} al mes
              </strong>{" "}
              — para seguir
              usando tu evaluación, tu rutina con videos, tu dieta y tu
              progreso necesitas el pago activo.
            </p>
            {!online && (
              <p role="status" className="mt-4 rounded-lg bg-[var(--surface-alt)] px-4 py-2.5 text-sm font-semibold">
                Estás sin internet y tu prueba ya terminó: conéctate para pagar o comprobar tu pago.
              </p>
            )}
            {access ? (
              <GuestPaymentForms
                guest={access}
                guestSession={guestSession}
                onGuest={handleGuest}
              />
            ) : (
              <p role="status" className="mt-4 text-sm font-semibold">
                {online
                  ? "Cargando el estado de tu acceso…"
                  : "Estás sin internet y tu acceso no está guardado en este teléfono: conéctate para seguir."}
              </p>
            )}
            <JoinGymForm guestSession={guestSession} onGuest={handleGuest} />
            <JoinNutritionistForm
              guestSession={guestSession}
              onGuest={handleGuest}
            />
          </>
        )}
      </div>
    </div>
  );
}

export function App() {
  const [uiPrefs, setUiPrefs] = useState(loadUiPrefs);
  const [theme, setTheme] = useState<AppTheme>(() => loadTheme());
  useEffect(() => {
    applyTheme(theme);
  }, [theme]);
  const uiCountry =
    COUNTRIES.find((c) => c.code === uiPrefs.countryCode) ?? COUNTRIES[0]!;
  const uiValue = useMemo(
    () => ({
      country: uiCountry,
      lang: uiPrefs.lang,
      setCountryCode: (code: string) => {
        const c = COUNTRIES.find((x) => x.code === code);
        if (!c) return;
        // Al cambiar de país, la app pasa al idioma de ese país (la
        // persona puede cambiarlo después con el selector de idioma).
        persistUiPrefs(code, c.lang);
        setUiPrefs({ countryCode: code, lang: c.lang });
      },
      setLang: (lang: Lang) => {
        persistUiPrefs(uiPrefs.countryCode, lang);
        setUiPrefs({ countryCode: uiPrefs.countryCode, lang });
      },
      theme,
      setThemeId: (id: string) => {
        const t = ALL_THEMES.find((x) => x.id === id);
        if (t) setTheme(t);
      },
    }),
    [uiCountry, uiPrefs, theme],
  );
  const withUi = (node: ReactNode) => (
    <UiContext.Provider value={uiValue}>{node}</UiContext.Provider>
  );
  const [session, setSession] = useState<LocalSession | null>(() => loadSession());
  const [guestSession, setGuestSession] = useState<GuestSession | null>(() =>
    loadGuestSession(),
  );
  const [membership, setMembership] = useState<Membership>(() => {
    const s = loadSession();
    return s ? loadCachedMembership(s.username) : null;
  });
  const [renewing, setRenewing] = useState(false);
  const online = useOnlineStatus();
  const [qrBusy, setQrBusy] = useState(false);
  const [qrError, setQrError] = useState<string | null>(null);

  // Entrada por QR de la dieta: al abrir la app desde el QR ("Escanea
  // para entrar"), entra directo con el usuario y el código del
  // paciente. Solo si está activo; si el pago está vencido, el QR no
  // abre la puerta y se le dice por qué.
  useEffect(() => {
    if (session) return;
    const params = readQrLoginParams();
    if (!params) return;
    setQrBusy(true);
    api
      .loginWithQrCode({ username: params.username, code: params.code })
      .then((res) => {
        clearQrLoginParams();
        handleAuthed(
          { token: res.token, username: res.username },
          res.membership as Membership,
        );
      })
      .catch((err) => {
        clearQrLoginParams();
        setQrError(
          err instanceof Error
            ? err.message
            : "No se pudo entrar con ese código QR.",
        );
      })
      .finally(() => setQrBusy(false));
    // Solo al abrir: no se reintenta al cambiar la sesión.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Al abrir (y al volver la conexión) se confirma la sesión con el
  // servidor: si la sesión ya no es válida, se cierra sola.
  useEffect(() => {
    if (!session || !online) return;
    let cancelled = false;
    api
      .getSession({ token: session.token })
      .then((res) => {
        if (cancelled) return;
        if (!res.username) {
          persistSession(null);
          setSession(null);
          setMembership(null);
          return;
        }
        setMembership(res.membership);
        persistCachedMembership(res.username, res.membership);
      })
      .catch(() => {
        // Sin respuesta: manda el estado guardado en el dispositivo.
      });
    return () => {
      cancelled = true;
    };
  }, [session, online]);

  // Latido de presencia: cada 60 segundos, con la página visible, se
  // avisa al servidor que esta sesión sigue activa, para que el
  // creador vea quién está conectado en tiempo real. Un latido al
  // entrar y se para al cerrar sesión.
  useEffect(() => {
    if (!session || !online) return;
    const beat = () => {
      if (document.visibilityState !== "visible") return;
      void api.heartbeat({ token: session.token }).catch(() => {});
    };
    beat();
    const t = window.setInterval(beat, 60000);
    return () => window.clearInterval(t);
  }, [session, online]);

  // Mientras se espera un pago (en comprobación o todavía sin
  // detectar), el estado se vuelve a pedir cada 15 segundos: en cuanto
  // la notificación real del banco o Stripe confirma el pago, la
  // membresía se activa sola en ese momento y la app se abre sin que
  // la persona haga nada más ni espere ningún barrido.
  useEffect(() => {
    if (
      !session ||
      !online ||
      !membership ||
      membership.active ||
      membership.freeForever
    )
      return;
    const t = window.setInterval(() => {
      api
        .getSession({ token: session.token })
        .then((res) => {
          if (!res.username) return;
          setMembership(res.membership);
          persistCachedMembership(res.username, res.membership);
        })
        .catch(() => {});
    }, 15000);
    return () => window.clearInterval(t);
  }, [session, online, membership]);

  const handleAuthed = (s: LocalSession, m: Membership) => {
    // Al entrar con usuario se cierra cualquier acceso por correo que
    // hubiera en este dispositivo: la cuenta manda.
    persistGuestSession(null);
    setGuestSession(null);
    persistSession(s);
    persistCachedMembership(s.username, m);
    setSession(s);
    setMembership(m);
  };

  if (!session && guestSession) {
    return withUi(
      <GuestRoot
        key={guestSession.email}
        guestSession={guestSession}
        onAuthed={handleAuthed}
        onExit={() => setGuestSession(null)}
      />,
    );
  }

  if (!session) {
    return withUi(
      <div>
        {qrBusy && (
          <p className="p-4 text-center font-semibold">
            Entrando con tu código QR…
          </p>
        )}
        {qrError && (
          <p
            role="alert"
            className="mx-4 mt-4 rounded-lg bg-[var(--surface)] p-4 text-center font-semibold"
          >
            {qrError}
          </p>
        )}
        <LandingView
          onAuthed={handleAuthed}
          onGuest={(gs, g) => {
            persistGuestSession(gs);
            persistCachedGuest(gs.email, g);
            setGuestSession(gs);
          }}
        />
      </div>,
    );
  }

  const handleLogout = () => {
    const token = session.token;
    persistSession(null);
    setSession(null);
    setMembership(null);
    void api.logout({ token }).catch(() => {});
  };

  const handleMembership = (m: Membership) => {
    setMembership(m);
    persistCachedMembership(session.username, m);
  };

  const access = localAccess(membership);
  if (!access || !access.active) {
    return withUi(
      <MembershipView
        session={session}
        membership={access ?? UNKNOWN_ACCESS}
        onMembership={handleMembership}
        onLogout={handleLogout}
      />,
    );
  }

  // Renovación anticipada: la persona paga con los mismos métodos
  // (tarjeta, transferencia u Oxxo) y los 30 días se suman a su
  // periodo actual en cuanto el pago se detecta, sin perder acceso.
  if (renewing) {
    return withUi(
      <MembershipView
        session={session}
        membership={access}
        onMembership={handleMembership}
        onLogout={handleLogout}
        renewal
        onClose={() => setRenewing(false)}
      />,
    );
  }

  return withUi(
    <AccountApp
      key={session.username}
      session={session}
      membership={access}
      onLogout={handleLogout}
      onRenew={() => setRenewing(true)}
    />,
  );
}

// La app de siempre (hoy, rutina, dieta, evaluación, ejercicios, progreso),
// ya dentro de una cuenta con la membresía activa (pagada y vigente, o
// gratis de por vida). Los datos se guardan en el dispositivo (funciona
// sin internet mientras la membresía esté activa) y se respaldan en el
// servidor, bajo la cuenta de la sesión.
function AccountApp({
  session,
  membership,
  onLogout,
  onRenew,
}: {
  session: LocalSession;
  membership: NonNullable<Membership>;
  onLogout: () => void;
  onRenew?: () => void;
}) {
  const { lang } = useUi();
  const [tab, setTab] = useState<Tab>("hoy");
  // Menú hamburguesa (☰): lista TODAS las secciones del arreglo
  // `tabs`, con los mismos nombres y en el mismo orden. Es la única
  // forma de cambiar de sección: la barra de arriba solo lleva el
  // botón ☰.
  const [menuOpen, setMenuOpen] = useState(false);
  // Nutriología: estado de mi registro como nutriólogo (si lo tengo) y
  // la dieta que me dejó mi doctor, si compartí mi avance con uno.
  // La dieta del doctor solo se activa con su código y con mi sí; sin
  // código, se activa la automática.
  const [nutStatus, setNutStatus] = useState<{
    applied: boolean;
    name?: string;
    cedulaStatus?: string;
    cedulaDetail?: string;
    status?: string;
    code?: string | null;
  } | null>(null);
  const [doctorDietState, setDoctorDietState] = useState<{
    diet: DietPlan | null;
    nutritionistName: string | null;
    dietSource: "automatica" | "doctor";
    hasDoctorDiet: boolean;
    letterhead: string | null;
    qr: { username: string; code: string } | null;
  } | null>(null);
  const [myNutriLinks, setMyNutriLinks] = useState<
    Awaited<ReturnType<typeof api.getMyNutritionist>>["links"]
  >([]);
  // Aviso cuando cambiar entre la dieta automática y la del doctor
  // no se guardó (sin vínculo o sin conexión): sin esto el botón
  // no hacía nada en silencio.
  const [dietSourceNote, setDietSourceNote] = useState<string | null>(null);
  const refreshNutritionistData = useCallback(async () => {
    setPanelCheckFailed(false);
    try {
      const s = await api.getMyNutritionistStatus({ token: session.token });
      setNutStatus(s);
    } catch {
      // Sin conexión: se queda como estaba.
      setPanelCheckFailed(true);
    }
    try {
      const l = await api.getMyNutritionist({ token: session.token });
      setMyNutriLinks(l.links);
    } catch {
      // Sin conexión: se queda como estaba.
      setPanelCheckFailed(true);
    }
    try {
      const d = await api.getDoctorDiet({ token: session.token });
      setDoctorDietState({
        diet: d.diet as DietPlan | null,
        nutritionistName: d.nutritionistName,
        dietSource: (d.dietSource || "automatica") as "automatica" | "doctor",
        hasDoctorDiet: d.hasDoctorDiet,
        letterhead: d.letterhead ?? null,
        qr: d.qr ?? null,
      });
    } catch {
      // Sin conexión: se queda como estaba.
      setPanelCheckFailed(true);
    }
  }, [session.token]);
  // Dueño de gimnasio: si la cuenta que entró es dueña de un gym, ve
  // su pestaña "Panel del gym" para agregar a sus clientes y marcar
  // cada mes quién pagó. Solo ve a sus clientes.
  const [gymOwnerStatus, setGymOwnerStatus] = useState<{
    isGymOwner: boolean;
    gym: { id: number; name: string } | null;
  } | null>(null);
  // Si no se pudo comprobar el estado de los paneles (nutriólogo o
  // gym), se avisa: sin esto las pestañas simplemente no aparecían
  // y nada explicaba que era un problema de conexión.
  const [panelCheckFailed, setPanelCheckFailed] = useState(false);
  // Entrenador: si la cuenta se registró (o es el creador, que puede
  // activarse sin contraseña), ve su pestaña "Panel de entrenador".
  const [trainerStatus, setTrainerStatus] = useState<{
    applied: boolean;
    status?: string;
    isOwner?: boolean;
  } | null>(null);
  const refreshTrainerStatus = useCallback(async () => {
    try {
      const s = await api.getMyTrainerStatus({ token: session.token });
      setTrainerStatus(s);
    } catch {
      // Sin conexión: se queda como estaba.
    }
  }, [session.token]);
  const refreshGymOwnerStatus = useCallback(async () => {
    setPanelCheckFailed(false);
    try {
      const s = await api.getMyGymOwnerStatus({ token: session.token });
      setGymOwnerStatus(s);
    } catch {
      // Sin conexión: se queda como estaba.
      setPanelCheckFailed(true);
    }
  }, [session.token]);
  useEffect(() => {
    void refreshNutritionistData();
    void refreshGymOwnerStatus();
    void refreshTrainerStatus();
  }, [refreshNutritionistData, refreshGymOwnerStatus, refreshTrainerStatus]);
  // Candado anticopia y anticaptura: el contenido no se puede
  // seleccionar ni copiar (los campos de texto sí se pueden editar), el
  // menú contextual queda desactivado sobre el contenido, y cuando la
  // ventana pierde el foco de verdad o la pestaña se oculta —como pasa
  // al abrir herramientas de captura— el contenido se tapa con el aviso
  // de contenido protegido. Ojo: tocar un video de YouTube incrustado
  // también dispara blur en la ventana, pero el foco queda dentro del
  // iframe, que es parte de la página: en ese caso el usuario sigue
  // dentro de la app y el escudo NO se tapa, para que el video se pueda
  // reproducir. Además: los atajos para abrir las herramientas del
  // navegador y ver el código fuente están bloqueados, imprimir deja
  // la hoja en blanco, y si las herramientas se abren acopladas (la
  // ventana interior se achica) el contenido también se tapa. Los
  // videos llevan además marca de agua visible con el usuario y el
  // botón de descarga desactivado. Nada de esto es imposible de rodear
  // en una app web —el navegador tiene que bajar el código para que
  // funcione— pero lo pone muy difícil y cualquier grabación queda
  // marcada con quién la hizo.
  const [shielded, setShielded] = useState(false);
  const [devToolsOpen, setDevToolsOpen] = useState(false);
  useEffect(() => {
    const onVis = () => setShielded(document.hidden);
    // Al tocar un video de YouTube incrustado la ventana dispara blur,
    // pero el documento sigue con el foco (el iframe es parte de la
    // página): el usuario sigue dentro de la app y el escudo no debe
    // tapar el video ni impedir que se reproduzca. Se espera un
    // instante a que el foco se asiente y solo se tapa si el documento
    // de verdad lo perdió (cambio de ventana o de aplicación). Si el
    // foco vuelve a la ventana antes de ese instante, el escudo
    // pendiente se cancela. El cambio de pestaña lo cubre
    // visibilitychange, que no depende del foco.
    let blurTimer: number | undefined;
    const onBlur = () => {
      blurTimer = window.setTimeout(() => {
        if (shouldShieldOnWindowBlur(document.hasFocus()))
          setShielded(true);
      }, WINDOW_BLUR_SHIELD_DELAY_MS);
    };
    const onFocus = () => {
      if (blurTimer !== undefined) window.clearTimeout(blurTimer);
      setShielded(false);
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("blur", onBlur);
    window.addEventListener("focus", onFocus);
    return () => {
      if (blurTimer !== undefined) window.clearTimeout(blurTimer);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("focus", onFocus);
    };
  }, []);
  // Candados a nivel de documento (cubren todas las pantallas de la
  // cuenta): menú contextual, copiar y cortar bloqueados salvo en los
  // campos de texto; atajos de herramientas, código fuente, impresión
  // y guardado bloqueados; al imprimir, el contenido se tapa y el CSS
  // de impresión deja la hoja en blanco.
  useEffect(() => {
    const onContextMenu = (e: MouseEvent) => {
      if (!isEditableTarget(e.target)) e.preventDefault();
    };
    const onCopy = (e: ClipboardEvent) => {
      if (!isEditableTarget(e.target)) e.preventDefault();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (isBlockedShortcut(e)) e.preventDefault();
    };
    const onBeforePrint = () => setShielded(true);
    const onAfterPrint = () => setShielded(false);
    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("copy", onCopy);
    document.addEventListener("cut", onCopy);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("beforeprint", onBeforePrint);
    window.addEventListener("afterprint", onAfterPrint);
    return () => {
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("copy", onCopy);
      document.removeEventListener("cut", onCopy);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("beforeprint", onBeforePrint);
      window.removeEventListener("afterprint", onAfterPrint);
    };
  }, []);
  // Herramientas del desarrollador acopladas: si la ventana interior se
  // achica mucho frente a la exterior, se tapa el contenido. Solo en
  // computadora: en el teléfono el teclado virtual achica la ventana y
  // daría falsos positivos.
  useEffect(() => {
    if (!isDesktopPointer()) return;
    const check = () =>
      setDevToolsOpen(
        devToolsOpenBySize(
          window.outerWidth,
          window.innerWidth,
          window.outerHeight,
          window.innerHeight,
        ),
      );
    check();
    const t = window.setInterval(check, 2000);
    window.addEventListener("resize", check);
    return () => {
      window.clearInterval(t);
      window.removeEventListener("resize", check);
    };
  }, []);
  const [initial] = useState(() => loadLocalState(session.username));
  const [local, setLocal] = useState<LocalState>(initial.state);
  // "hydrated": ya sabemos que el estado local es el bueno — porque ya
  // había datos de esta cuenta en este dispositivo, porque ya se trajo lo
  // guardado en el servidor, o porque la persona ya empezó a capturar aquí.
  const [hydrated, setHydrated] = useState(initial.stored);
  const online = useOnlineStatus();

  const profile = local.profile;
  const metrics = useMemo(
    () => (profile ? computeMetrics(profile) : null),
    [profile],
  );

  // Cada cambio se guarda al momento en este dispositivo.
  useEffect(() => {
    if (hydrated) persistLocalState(session.username, local);
  }, [local, hydrated, session.username]);

  // Primera vez de esta cuenta en este dispositivo: si en el servidor ya
  // había datos suyos, se traen una sola vez y quedan guardados aquí.
  useEffect(() => {
    if (hydrated || !online) return;
    let cancelled = false;
    api
      .getState({ token: session.token })
      .then((remote) => {
        if (cancelled) return;
        if (remote.profile) setLocal(remoteToLocal(remote));
        setHydrated(true);
      })
      .catch(() => {
        // Sin respuesta: se reintenta cuando vuelva la conexión.
      });
    return () => {
      cancelled = true;
    };
  }, [hydrated, online, session.token]);

  // Espejo en el servidor: con conexión, una copia del estado queda
  // guardada bajo la cuenta. Sin internet no pasa nada: el dispositivo
  // manda y la copia se actualiza cuando vuelva la conexión.
  useEffect(() => {
    if (!hydrated || !online) return;
    const t = window.setTimeout(() => {
      void api
        .syncOfflineState({ token: session.token, state: JSON.stringify(local) })
        .catch(() => {});
    }, 600);
    return () => window.clearTimeout(t);
  }, [local, hydrated, online, session.token]);

  // Horas de comida para la colación dentro de la app: se traen del
  // servidor al entrar (las aprende de sus registros; si no hay, las
  // de por defecto). Sin ellas la colación no saldría con la app
  // abierta, porque el push del servidor no sale con la app abierta.
  const mealTimesRef = useRef<{ breakfast: string; lunch: string; dinner: string }>({
    breakfast: "09:00",
    lunch: "15:00",
    dinner: "20:00",
  });
  useEffect(() => {
    let cancelled = false;
    void api
      .getPushMealTimes({ token: session.token })
      .then((r) => {
        if (!cancelled) {
          mealTimesRef.current = {
            breakfast: r.breakfastTime,
            lunch: r.lunchTime,
            dinner: r.dinnerTime,
          };
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [session.token]);

  // Vigilante de recordatorios: revisa la hora cada 30 segundos y
  // avisa cuando toca agua, la hora de ejercicio (y una hora antes)
  // o la colación, una vez por aviso y día. La franja solo sale con
  // la app visible: si la app está cerrada o en segundo plano, el
  // aviso llega por push del servidor. Antes de mostrar la franja se
  // marca el aviso como entregado en el servidor, así el push no
  // sale después y hay un solo aviso por evento. Sin conexión, la
  // franja sale igual (es el respaldo local). La ventana de gracia
  // es de 10 minutos: si se abrió la app unos minutos tarde, el
  // aviso sale igual.
  const [reminderMsg, setReminderMsg] = useState<string | null>(null);
  const firedRef = useRef<Set<string>>(new Set());
  useEffect(() => {
    const check = () => {
      if (document.visibilityState !== "visible") return;
      const s = loadReminders(session.username);
      const now = new Date();
      const mins = now.getHours() * 60 + now.getMinutes();
      const day = localDateKey(now);
      const toMin = (t: string) => {
        const [h = 0, m = 0] = t.split(":").map(Number);
        return h * 60 + m;
      };
      const inWindow = (t: number) => {
        const late = mins - t;
        return late >= 0 && late < 10;
      };
      const fire = async (key: string, msg: string) => {
        const k = `${day}:${key}`;
        if (firedRef.current.has(k)) return;
        firedRef.current.add(k);
        let claimed = true;
        try {
          const r = await api.markReminderShown({
            token: session.token,
            kind: key,
            dayKey: day,
          });
          claimed = r.claimed;
        } catch {
          // Sin conexión: la franja sale igual.
          claimed = true;
        }
        if (!claimed) return;
        setReminderMsg(msg);
        if ("Notification" in window && Notification.permission === "granted") {
          try {
            new Notification("Ejercicio y Nutrición", { body: msg });
          } catch {
            // La franja dentro de la app ya muestra el aviso.
          }
        }
      };
      // Colación entre comidas: mismo cálculo que el servidor (punto
      // medio entre comidas, hueco de 3 h o más, redondeado a la media
      // hora). La colación es de su dieta, con su cantidad. Si cae en
      // el mismo minuto que el agua, sale un solo aviso (la colación,
      // que ya incluye el agua), igual que en el servidor.
      const snackMidpoint = (a: string, b: string): number | null => {
        const gap = toMin(b) - toMin(a);
        if (gap < 180) return null;
        return Math.round((toMin(a) + toMin(b)) / 2 / 30) * 30;
      };
      const snackMinutes = new Set<number>();
      const snackSlots: {
        kind: string;
        label: string;
        minute: number;
        snack: string | null;
      }[] = [];
      if (profile && metrics) {
        const snacks = snackTextsFromDiet(buildDiet(profile, metrics));
        const mt = mealTimesRef.current;
        const slots: {
          kind: string;
          label: string;
          from: string;
          to: string;
          snack: string | null;
        }[] = [
          {
            kind: "colacion-manana",
            label: "colación de media mañana",
            from: mt.breakfast,
            to: mt.lunch,
            snack: snacks.snackMorning,
          },
          {
            kind: "colacion-tarde",
            label: "colación de la tarde",
            from: mt.lunch,
            to: mt.dinner,
            snack: snacks.snackAfternoon,
          },
        ];
        for (const slot of slots) {
          const mid = snackMidpoint(slot.from, slot.to);
          if (mid === null) continue;
          snackMinutes.add(mid);
          snackSlots.push({
            kind: slot.kind,
            label: slot.label,
            minute: mid,
            snack: slot.snack,
          });
        }
      }
      if (s.waterOn) {
        for (const t of waterMinutes(s)) {
          if (snackMinutes.has(t)) continue;
          if (inWindow(t)) {
            void fire(
              `agua-${t}`,
              "Es hora de tomar agua: un vaso ahora te ayuda a rendir mejor.",
            );
          }
        }
      }
      if (s.exerciseOn) {
        const ex = toMin(s.exerciseTime);
        if (inWindow(ex - 60)) {
          void fire(
            "pre-ejercicio",
            "Tu hora de entrenar está cerca: en una hora te toca. Prepárate.",
          );
        }
        if (inWindow(ex)) {
          void fire(
            "ejercicio",
            "Es tu hora de ejercitarte: revisa tu rutina de hoy.",
          );
        }
      }
      for (const slot of snackSlots) {
        if (!inWindow(slot.minute)) continue;
        void fire(
          slot.kind,
          slot.snack
            ? `Tómate un vaso de agua. Para tu ${slot.label}: ${slot.snack}.`
            : "Tómate un vaso de agua: un vaso ahora te ayuda a rendir mejor en el día.",
        );
      }
    };
    check();
    const id = window.setInterval(check, 30_000);
    return () => window.clearInterval(id);
  }, [session.username, session.token]);

  // Colaciones de la dieta al servidor: cuando cambia la dieta (peso,
  // meta, comidas al día), se mandan las colaciones nuevas para los
  // avisos entre comidas. Solo si los avisos push están activos en
  // este dispositivo, y solo cuando el texto cambia.
  const lastSnacksRef = useRef("");
  useEffect(() => {
    if (!profile || !metrics || !online) return;
    const endpoint = loadPushEndpoint(session.username);
    if (!endpoint) return;
    const snacks = snackTextsFromDiet(buildDiet(profile, metrics));
    const key = JSON.stringify(snacks);
    if (key === lastSnacksRef.current) return;
    lastSnacksRef.current = key;
    void api
      .syncPushSubscription({ token: session.token, endpoint, snacks })
      .catch(() => {});
  }, [profile, metrics, online, session.token, session.username]);

  const update = (fn: (prev: LocalState) => LocalState) => {
    setHydrated(true);
    setLocal(fn);
  };
  const handleSaveProfile = (args: SaveProfileArgs) =>
    update((prev) => applySaveProfile(prev, args));
  // Cambio de nivel desde MI RUTINA: guarda el perfil completo con el
  // nivel nuevo (servidor y local, igual que la evaluación) sin tocar
  // nada más y sin agregar otra evaluación si las medidas no cambiaron.
  const handleChangeLevel = (level: Profile["level"]) => {
    if (!profile) return;
    handleSaveProfile({
      ...profileToSaveArgs(profile, localDateKey(new Date())),
      level,
    });
  };
  // ¿El perfil guardado venía sin nivel? Se le pide elegirlo en la
  // evaluación y en la rutina; mientras tanto usa Moderado.
  const needsLevel = profile != null && local.levelMissing === true;
  const handleDeleteProfile = () => update((prev) => applyDeleteProfile(prev));
  // Ajuste en tiempo real desde la tarjeta "Tu ajuste": cambia solo
  // lo tocado (complicación, meta o preferencias) y la dieta y el
  // ajuste se recalculan solos al momento, con el mismo guardado
  // local y respaldo de la evaluación completa.
  const handleQuickAdjust = (patch: QuickAdjustPatch) =>
    update((prev) => applyQuickAdjust(prev, patch));
  // Felicitación al terminar de entrenar: solo al marcar el día como
  // hecho (no al desmarcar). Queda visible en la rutina de hoy. Al
  // marcarlo se gana también la insignia de entrenamiento de ese día
  // (una sola vez por día).
  const [cheer, setCheer] = useState<string | null>(null);
  const handleToggleWorkout = (args: {
    date: string;
    dayLabel: string;
    focus: string;
  }) => {
    const wasDone = local.workoutLogs.some((l) => l.date === args.date);
    const hadBadge = hasBadge(local.badges ?? [], "entrenamiento", args.date);
    update((prev) => {
      const toggled = applyToggleWorkout(prev, args);
      if (wasDone) return toggled;
      return applyAwardBadge(toggled, "entrenamiento", args.date);
    });
    setCheer(
      wasDone
        ? null
        : hadBadge
          ? "¡Bien hecho! Entrenaste hoy."
          : "¡Felicidades! Ganaste una insignia: terminaste tu rutina de hoy.",
    );
  };
  // Agua de hoy: cada vaso suma uno; al llegar a la meta del día se
  // gana la insignia de agua (una sola vez por día). Quitar un vaso
  // nunca quita una insignia ya ganada.
  const [waterCheer, setWaterCheer] = useState<string | null>(null);
  const handleAddWaterGlass = () => {
    const today = todayISO();
    const goal = waterGoalForProfile(profile);
    const before = glassesForDate(local, today);
    update((prev) =>
      applyAddWaterGlass(prev, { date: today, goalGlasses: goal }),
    );
    if (before + 1 >= goal) {
      setWaterCheer(
        "¡Felicidades! Ganaste una insignia: tomaste toda tu agua de hoy.",
      );
    }
  };
  const handleRemoveWaterGlass = () => {
    update((prev) => applyRemoveWaterGlass(prev, todayISO()));
    setWaterCheer(null);
  };
  // "Seguí mi dieta hoy": gana la insignia de dieta de ese día (una
  // sola vez por día). La felicitación se ve en la pestaña de dieta.
  const handleMarkDietDone = () => {
    update((prev) => applyMarkDietDone(prev, todayISO()));
  };
  const handleDeleteEvaluation = (id: number) =>
    update((prev) => applyDeleteEvaluation(prev, id));
  const handleSetDietCycle = (cycle: DietCycle) =>
    update((prev) => applySetDietCycle(prev, { cycle, today: todayISO() }));
  const handleMonthlyDietUpdate = () =>
    update((prev) => applyMonthlyDietAdjustment(prev, { today: todayISO() }));

  const tabs: { id: Tab; label: string }[] = [
    // La evaluación sigue primera en el menú, antes de "Hoy"; pero
    // al entrar a la app lo primero que se ve es "Hoy".
    { id: "evaluacion", label: uiText(lang, "evaluacion") },
    { id: "hoy", label: uiText(lang, "hoy") },
    // "Calendario" es sección propia, justo debajo de "Hoy": el
    // calendario mensual completo (qué días toca entrenar, cuáles ya
    // se hicieron y detalle por día). Antes se abría solo con el botón
    // de Hoy o de Progreso; ahora también vive en el menú.
    { id: "calendario", label: uiText(lang, "calendario") },
    // "Hombres" es el catálogo general (la antigua "Biblioteca de
    // ejercicios"), guiado por Marco; va junto a "Mujeres", que es
    // el catálogo de mujeres guiado por Valeria. Los tres van justo
    // después de "Hoy": Hombres, Mujeres y Música.
    { id: "hombres", label: uiText(lang, "hombres") },
    { id: "mujeres", label: uiText(lang, "mujeres") },
    { id: "musica", label: uiText(lang, "musica") },
    { id: "rutina", label: uiText(lang, "rutina") },
    { id: "metas", label: uiText(lang, "metas") },
    { id: "dieta", label: uiText(lang, "dieta") },
    // "Quiero comer…" es pestaña propia, justo después de MI DIETA:
    // antes vivía escondida abajo dentro de MI DIETA y no se veía.
    { id: "quiero-comer", label: "Quiero comer…" },
    { id: "mi-nutriologo", label: uiText(lang, "miDoctor") },
    ...(nutStatus?.applied && nutStatus.status === "aprobado"
      ? [{ id: "panel-nutriologo" as Tab, label: "Panel de nutriólogo" }]
      : []),
    { id: "mi-entrenador", label: "Mi entrenador" },
    ...(trainerStatus?.applied || membership.isOwner
      ? [{ id: "panel-entrenador" as Tab, label: "Panel de entrenador" }]
      : []),
    ...(gymOwnerStatus?.isGymOwner
      ? [{ id: "panel-gym" as Tab, label: "Panel del gym" }]
      : []),
    { id: "nutriologo", label: uiText(lang, "preguntaNutriologo") },
    { id: "recetas", label: uiText(lang, "recetas") },
    { id: "comida", label: uiText(lang, "comida") },
    { id: "casa", label: uiText(lang, "casa") },
    { id: "jump", label: "Jump" },
    { id: "pilates", label: "Pilates" },
    { id: "spinning", label: "Spinning" },
    { id: "progreso", label: uiText(lang, "progreso") },
    { id: "personalizar", label: uiText(lang, "personalizar") },
    { id: "sugerencias", label: "Sugerencias" },
  ];

  return (
    <div
      className="relative mx-auto w-full max-w-5xl px-4 pb-16 select-none sm:px-6 [&_input]:select-text [&_textarea]:select-text"
      onCopy={(e) => {
        const t = e.target as HTMLElement;
        if (t.tagName !== "INPUT" && t.tagName !== "TEXTAREA") e.preventDefault();
      }}
      onContextMenu={(e) => {
        const t = e.target as HTMLElement;
        if (t.tagName !== "INPUT" && t.tagName !== "TEXTAREA") e.preventDefault();
      }}
    >
      {shielded || devToolsOpen ? (
        <div
          role="alert"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-2 bg-[var(--bg)] px-6 text-center"
        >
          <p className="font-display text-3xl font-bold tracking-wide uppercase">
            Contenido protegido
          </p>
          <p className="max-w-sm text-sm text-[var(--dim)]">
            Las rutinas, dietas, textos y videos de Ejercicio y Nutrición solo se ven dentro de la app: no se pueden copiar, descargar ni capturar. Vuelve a esta ventana para seguir viéndolos.
          </p>
        </div>
      ) : null}
      {/* Marca de agua personal fija: siempre visible sobre cualquier
          pantalla de contenido, para que una grabación o captura quede
          marcada con el usuario que la hizo. No estorba: no recibe
          toques y es pequeña y semitransparente. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-2 bottom-2 z-40 rounded bg-black/40 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-white/85 select-none"
      >
        {watermarkLabel(session.username)}
      </div>
      {/* Franja superior libre: las opciones (cuenta, membresía,
      instalar, cerrar sesión) quedan debajo del borde del teléfono
      (notch / barra de estado), con espacio para picarlas fácil. */}
      <div className="flex flex-wrap items-center gap-2 pt-safe-or-3 text-sm">
        <span className="rounded-full bg-[var(--surface-alt)] px-3 py-2">
          Cuenta: <strong>{session.username}</strong>
        </span>
        {membership.isOwner ? (
          <span className="rounded-full bg-[var(--accent)] px-3 py-2 font-semibold text-[#16181d]">
            Acceso libre de por vida · Creador
          </span>
        ) : membership.freeForever ? (
          <span className="rounded-full bg-[var(--accent)] px-3 py-2 font-semibold text-[#16181d]">
            Acceso libre de por vida
          </span>
        ) : membership.activeUntil ? (
          <span className="rounded-full bg-[var(--accent)] px-3 py-2 font-semibold text-[#16181d]">
            Membresía activa hasta el{" "}
            {new Date(membership.activeUntil).toLocaleDateString("es-MX", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </span>
        ) : null}
        <InstallAppButton variant="menu" />
        <button
          type="button"
          onClick={onLogout}
          className="ml-auto px-2 py-2 font-semibold text-[var(--dim)] underline"
        >
          Cerrar sesión
        </button>
      </div>
      {reminderMsg && (
        <div
          role="alert"
          className="mt-3 flex items-center gap-3 rounded-xl bg-[var(--accent)] px-4 py-3 font-semibold text-[#16181d]"
        >
          <span className="flex-1">{reminderMsg}</span>
          <button
            type="button"
            onClick={() => setReminderMsg(null)}
            aria-label="Cerrar recordatorio"
            className="rounded-full bg-black/10 px-3 py-1"
          >
            Entendido
          </button>
        </div>
      )}
      {membership.isOwner && <OwnerFreePanel token={session.token} />}
      {membership.isOwner && <OwnerStatsPanel token={session.token} />}
      {membership.isOwner && <OwnerGymPanels token={session.token} />}
      {membership.isOwner && (
        <OwnerNutritionistPanel token={session.token} />
      )}
      {membership.isOwner && <OwnerTrainerPanel token={session.token} />}
      {membership.isOwner && <ConnectedNowPanel token={session.token} />}
      {membership.isOwner && (
        <OwnerDepositPaymentsPanel token={session.token} />
      )}
      {membership.isOwner && (
        <OwnerSubscriptionsPanel token={session.token} />
      )}
      {(() => {
        // Aviso de renovación: 5 días antes de que venza el mes, la
        // app avisa para renovar a tiempo y no perder el acceso.
        const daysLeft =
          membership.activeUntil &&
          !membership.freeForever &&
          !membership.isOwner &&
          membership.gymId == null
            ? Math.ceil(
                (new Date(membership.activeUntil).getTime() - Date.now()) /
                  86400000,
              )
            : null;
        if (daysLeft == null || daysLeft < 0 || daysLeft > 5 || !onRenew) return null;
        return (
          <div className="mt-3 rounded-xl bg-[var(--accent)] p-4 text-[#16181d]">
            <p className="font-display text-2xl leading-none font-bold tracking-wide uppercase">
              Tu membresía vence{" "}
              {daysLeft === 0
                ? "hoy"
                : daysLeft === 1
                  ? "mañana"
                  : `en ${daysLeft} días`}
            </p>
            <p className="mt-1 text-sm">
              Renueva a tiempo para no perder tu acceso: paga por transferencia a la CLABE y se activa de inmediato. Suma 30 días a tu periodo actual.
            </p>
            <button
              type="button"
              onClick={onRenew}
              className="font-display mt-3 rounded-lg bg-[#16181d] px-4 py-2 text-lg font-bold tracking-wide text-white uppercase"
            >
              Renovar ahora
            </button>
          </div>
        );
      })()}
      {tab !== "mujeres" && (
        <div className="mt-3">
          <GuideCard
            guia={GUIA_MARCO}
            textoBienvenida="Te recibo en tu entrenamiento. Escucha mi saludo y en cada ejercicio dale play: te explico cómo se hace con mi voz, sin que tengas que leer."
            mostrarAnimo={tab === "progreso"}
            token={session.token}
          />
        </div>
      )}
      <nav
        aria-label={uiText(lang, "secciones")}
        className="sticky top-0 z-20 -mx-4 overflow-x-auto bg-[var(--bg)]/95 px-4 pt-safe-or-3 pb-3 backdrop-blur sm:-mx-6 sm:px-6"
      >
        <div className="flex gap-2">
          {/* La barra solo lleva el botón del menú hamburguesa (☰):
          abre el panel con todas las secciones. Siempre a la vista,
          arriba, en teléfono y computadora. */}
          <button
            type="button"
            aria-label={uiText(lang, "menu")}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
            className="font-display shrink-0 rounded-full bg-[var(--surface-alt)] px-4 py-2.5 text-lg font-semibold tracking-wide text-[var(--text)] uppercase"
          >
            ☰
          </button>
        </div>
      </nav>

      {/* Panel del menú hamburguesa: las mismas secciones de `tabs`,
      en el mismo orden. Al picar una se navega a ella y el menú se
      cierra; también se cierra con la X o al picar fuera del panel. */}
      {menuOpen && (
        <div
          role="dialog"
          aria-label={uiText(lang, "menu")}
          className="fixed inset-0 z-40"
        >
          <button
            type="button"
            aria-label={uiText(lang, "cerrarMenu")}
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-black/50"
          />
          <aside className="absolute top-0 left-0 h-full w-72 max-w-[85vw] overflow-y-auto bg-[var(--bg)] px-4 pt-safe-or-4 pb-4 shadow-xl">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xl leading-none font-bold tracking-wide uppercase">
                {uiText(lang, "secciones")}
              </h2>
              <button
                type="button"
                aria-label={uiText(lang, "cerrarMenu")}
                onClick={() => setMenuOpen(false)}
                className="font-display shrink-0 rounded-full bg-[var(--surface-alt)] px-3 py-1 text-lg font-bold text-[var(--text)]"
              >
                ✕
              </button>
            </div>
            <ul className="mt-3 space-y-1">
              {tabs.map((t) => (
                <li key={t.id}>
                  <button
                    type="button"
                    aria-pressed={tab === t.id}
                    onClick={() => {
                      setTab(t.id);
                      setMenuOpen(false);
                    }}
                    className={`font-display block w-full rounded-full px-4 py-2 text-left text-lg font-semibold tracking-wide uppercase ${
                      tab === t.id
                        ? "bg-[var(--text)] text-[var(--bg)]"
                        : "bg-[var(--surface-alt)] text-[var(--text)]"
                    }`}
                  >
                    {t.label}
                  </button>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      )}

      {panelCheckFailed && (
        <p
          role="status"
          className="mt-3 rounded-lg bg-[var(--surface-alt)] px-4 py-2.5 text-sm font-semibold"
        >
          No se pudo cargar parte de tu información: revisa tu internet y recarga la app.
        </p>
      )}
      {!online && (
        <p
          role="status"
          className="mt-3 rounded-lg bg-[var(--surface-alt)] px-4 py-2.5 text-sm font-semibold"
        >
          Estás sin internet: la app sigue funcionando y tus datos están guardados en este dispositivo; se respaldan en tu cuenta cuando vuelva la conexión. Los videos y la música guardados en la app también funcionan sin internet; los videos de YouTube y Spotify necesitan conexión.
        </p>
      )}

      <>
      {tab === "calendario" && (
        <CalendarView
          profile={profile}
          logs={local.workoutLogs}
          onBack={() => setTab("hoy")}
        />
      )}
      {tab === "hoy" && (
        <HoyView
          profile={profile}
          metrics={metrics}
          logs={local.workoutLogs}
          onToggle={handleToggleWorkout}
          cheer={cheer}
          badges={local.badges ?? []}
          waterGlasses={glassesForDate(local, todayISO())}
          waterGoalGlasses={waterGoalForProfile(profile)}
          waterCheer={waterCheer}
          onAddWaterGlass={handleAddWaterGlass}
          onRemoveWaterGlass={handleRemoveWaterGlass}
          goEval={() => setTab("evaluacion")}
          goRutina={() => setTab("rutina")}
          goCalendario={() => setTab("calendario")}
          doctorActive={doctorDietState?.dietSource === "doctor"}
          goDieta={() => setTab("dieta")}
          onQuickAdjust={handleQuickAdjust}
          token={session.token}
        />
      )}
      {tab === "rutina" && (
        <RutinaView
          profile={profile}
          goEval={() => setTab("evaluacion")}
          token={session.token}
          onChangeLevel={handleChangeLevel}
          needsLevel={needsLevel}
        />
      )}
      {tab === "metas" && (
        <MetasView
          profile={profile}
          metrics={metrics}
          goEval={() => setTab("evaluacion")}
          goRutina={() => setTab("rutina")}
          goDieta={() => setTab("dieta")}
          token={session.token}
        />
      )}
      {tab === "dieta" && (
        <DietaView
          profile={profile}
          metrics={metrics}
          evaluations={local.evaluations}
          dietAdjustments={local.dietAdjustments ?? []}
          onSetDietCycle={handleSetDietCycle}
          onMonthlyDietUpdate={handleMonthlyDietUpdate}
          dietDoneToday={hasBadge(local.badges ?? [], "dieta", todayISO())}
          onMarkDietDone={handleMarkDietDone}
          goEval={() => setTab("evaluacion")}
          doctorDiet={doctorDietState?.diet ?? null}
          dietSource={doctorDietState?.dietSource ?? "automatica"}
          nutritionistName={doctorDietState?.nutritionistName ?? null}
          letterhead={doctorDietState?.letterhead ?? null}
          doctorQr={doctorDietState?.qr ?? null}
          token={session.token}
          username={session.username}
          hasDoctorDiet={doctorDietState?.hasDoctorDiet ?? false}
          dietSourceNote={dietSourceNote}
          onSetDietSource={async (source) => {
            const link =
              myNutriLinks.find(
                (l) => l.name === doctorDietState?.nutritionistName,
              ) ?? myNutriLinks[0];
            if (!link) {
              setDietSourceNote(
                "No se pudo cambiar la dieta: revisa tu internet e inténtalo de nuevo.",
              );
              return;
            }
            try {
              await api.setDietSource({
                token: session.token,
                nutritionistId: link.nutritionistId,
                source,
              });
              setDietSourceNote(null);
              await refreshNutritionistData();
            } catch {
              setDietSourceNote(
                "No se pudo cambiar la dieta: revisa tu internet e inténtalo de nuevo.",
              );
            }
          }}
        />
      )}
      {tab === "quiero-comer" && (
        <QuieroComerView
          profile={profile}
          metrics={metrics}
          dietAdjustments={local.dietAdjustments ?? []}
          goEval={() => setTab("evaluacion")}
          doctorDiet={doctorDietState?.diet ?? null}
          token={session.token}
          username={session.username}
          hasDoctorDiet={doctorDietState?.hasDoctorDiet ?? false}
        />
      )}
      {tab === "mi-nutriologo" && (
        <MyNutritionistPanel
          token={session.token}
          onChanged={refreshNutritionistData}
        />
      )}
      {tab === "panel-nutriologo" && <NutritionistPanel token={session.token} />}
      {tab === "mi-entrenador" && <MyTrainerPanel token={session.token} />}
      {tab === "panel-entrenador" && <TrainerPanel token={session.token} />}
      {tab === "panel-gym" && <GymOwnerPanel token={session.token} />}
      {tab === "nutriologo" && (
        <NutriologoView
          token={session.token}
          profile={profile}
          metrics={metrics}
          goEval={() => setTab("evaluacion")}
        />
      )}
      {tab === "recetas" && <RecetasView />}
      {tab === "evaluacion" && (
        <EvaluacionView
          profile={profile}
          metrics={metrics}
          onSaveProfile={handleSaveProfile}
          onDeleteProfile={handleDeleteProfile}
          onSaved={() => setTab("hoy")}
          needsLevel={needsLevel}
        />
      )}
      {tab === "hombres" && <EjerciciosView token={session.token} />}
      {tab === "casa" && <CasaView token={session.token} />}
      {tab === "mujeres" && (
        <MujeresView
          profile={profile}
          metrics={metrics}
          goEval={() => setTab("evaluacion")}
          goDieta={() => setTab("dieta")}
          token={session.token}
          username={session.username}
          hasDoctorDiet={doctorDietState?.hasDoctorDiet ?? false}
        />
      )}
      {tab === "comida" && <ComidaView token={session.token} />}
      {tab === "jump" && <DisciplineView discipline="jump" token={session.token} />}
      {tab === "pilates" && <DisciplineView discipline="pilates" token={session.token} />}
      {tab === "spinning" && <DisciplineView discipline="spinning" token={session.token} />}
      {tab === "musica" && <MusicaView />}
      {tab === "personalizar" && <PersonalizarView username={session.username} token={session.token} />}
      {tab === "sugerencias" && (
        <SugerenciasView token={session.token} isOwner={membership.isOwner} />
      )}
      {tab === "progreso" && (
        <ProgresoView
          token={session.token}
          evaluations={local.evaluations}
          logs={local.workoutLogs}
          badges={local.badges ?? []}
          hasProfile={profile != null}
          profile={profile}
          level={profile ? normalizeLevel(profile.level) : null}
          onDeleteEvaluation={handleDeleteEvaluation}
          goEval={() => setTab("evaluacion")}
          goRutina={() => setTab("rutina")}
          goCalendario={() => setTab("calendario")}
        />
      )}
      </>
    </div>
  );
}

/* --------------------------------- Metas --------------------------------- */

// La sección de metas y objetivos: cada meta con su guía completa
// (cómo se entrena, cómo se come, cómo se organiza la semana y sus
// consejos) y los ejercicios adecuados para esa meta, con su video y
// su técnica escrita. La meta de la persona —la que definió en su
// evaluación— va primero con sus números personales: su rutina y su
// dieta ya se generan desde esa meta.
function MetasView({
  profile,
  metrics,
  goEval,
  goRutina,
  goDieta,
  token,
}: {
  profile: Profile | null;
  metrics: Metrics | null;
  goEval: () => void;
  goRutina: () => void;
  goDieta: () => void;
  token?: string;
}) {
  const [openGoal, setOpenGoal] = useState<Profile["goal"] | null>(
    profile?.goal ?? null,
  );

  // Sin evaluación todavía no hay lugar ni equipo conocidos: los
  // ejercicios de cada meta se muestran con un perfil general (gym y
  // casa) y la guía invita a hacer la evaluación para personalizar.
  // Sin nivel guardado, Moderado (ver client/src/levels.ts).
  const baseProfile = {
    level: normalizeLevel(profile?.level),
    place: profile?.place ?? ("ambos" as const),
    homeEquipment: profile?.homeEquipment ?? null,
    daysPerWeek: profile?.daysPerWeek ?? 3,
  };

  return (
    <div className="space-y-8 pt-2">
      <div>
        <SectionTitle>Metas y objetivos</SectionTitle>
        <p className="mt-1 max-w-prose text-[var(--dim)]">
          Cada meta se entrena y se come distinto. Aquí tienes la guía de cada una y sus ejercicios, con la técnica escrita y su video. Al poner tus datos y tu meta en tu evaluación, tu rutina y tu dieta se arman para esa meta.
        </p>
      </div>

      {profile && metrics ? (
        <section
          aria-label="Tu meta actual"
          className="rounded-xl bg-[var(--surface)] p-5"
        >
          <p className="text-sm font-semibold text-[var(--dim)]">
            Tu meta actual
          </p>
          <h3 className="font-display mt-1 text-3xl leading-none font-bold tracking-wide uppercase">
            {GOAL_GUIDES[profile.goal].title}
          </h3>
          <p className="mt-2 max-w-prose">
            {GOAL_GUIDES[profile.goal].short}. Con tus datos, tu plan es:{" "}
            <strong>{metrics.targetCalories} kcal al día</strong>,{" "}
            <strong>{metrics.proteinG} g de proteína</strong>, entrenando{" "}
            <strong>
              {profile.daysPerWeek}{" "}
              {profile.daysPerWeek === 1 ? "día" : "días"} por semana
            </strong>{" "}
            en {PLACE_LABELS[profile.place].toLowerCase()}.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={goRutina}
              className="font-display rounded-lg bg-[var(--accent)] px-4 py-2 text-lg font-bold tracking-wide text-[#16181d] uppercase"
            >
              Ver mi rutina de esta meta
            </button>
            <button
              type="button"
              onClick={goDieta}
              className="font-display rounded-lg bg-[var(--surface-alt)] px-4 py-2 text-lg font-bold tracking-wide uppercase"
            >
              Ver mi dieta de esta meta
            </button>
            <button
              type="button"
              onClick={goEval}
              className="font-display rounded-lg bg-[var(--surface-alt)] px-4 py-2 text-lg font-bold tracking-wide uppercase"
            >
              Cambiar mi meta
            </button>
          </div>
        </section>
      ) : (
        <section
          aria-label="Define tu meta"
          className="rounded-xl bg-[var(--surface)] p-5"
        >
          <h3 className="font-display text-3xl leading-none font-bold tracking-wide uppercase">
            Primero define tu meta
          </h3>
          <p className="mt-2 max-w-prose">
            Haz tu evaluación, elige tu meta y la app te arma tu rutina y tu dieta para esa meta, con tus datos. Mientras tanto, revisa aquí la guía de cada meta y sus ejercicios.
          </p>
          <button
            type="button"
            onClick={goEval}
            className="font-display mt-4 rounded-lg bg-[var(--accent)] px-4 py-2 text-lg font-bold tracking-wide text-[#16181d] uppercase"
          >
            Hacer mi evaluación y definir mi meta
          </button>
        </section>
      )}

      {GOAL_ORDER.map((goalId) => {
        const guide = GOAL_GUIDES[goalId];
        const isOpen = openGoal === goalId;
        const isMine = profile?.goal === goalId;
        const exercises = exercisesForGoal(goalId, {
          ...baseProfile,
          goal: goalId,
        });
        return (
          <section
            key={goalId}
            aria-label={`Guía: ${guide.title}`}
            className="rounded-xl bg-[var(--surface)] p-5"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenGoal(isOpen ? null : goalId)}
              className="flex w-full items-start gap-3 text-left"
            >
              <span className="min-w-0 flex-1">
                <span className="font-display block text-3xl leading-none font-bold tracking-wide uppercase">
                  {guide.title}
                  {isMine && (
                    <span className="ml-2 align-middle rounded-full bg-[var(--accent)] px-2.5 py-0.5 font-sans text-xs font-bold text-[#16181d]">
                      Tu meta
                    </span>
                  )}
                </span>
                <span className="mt-1 block text-[var(--dim)]">
                  {guide.short}
                </span>
              </span>
              <span className="font-display shrink-0 rounded-full bg-[var(--surface-alt)] px-3 py-1 text-base font-bold tracking-wide uppercase">
                {isOpen ? "Cerrar guía" : "Ver guía"}
              </span>
            </button>

            {isOpen && (
              <div className="mt-4 space-y-5">
                <p className="max-w-prose">{guide.intro}</p>

                <div>
                  <h4 className="font-display text-xl font-bold tracking-wide uppercase">
                    Cómo se entrena
                  </h4>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5">
                    {guide.entrenamiento.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display text-xl font-bold tracking-wide uppercase">
                    Cómo se come
                  </h4>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5">
                    {guide.alimentacion.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display text-xl font-bold tracking-wide uppercase">
                    Tu semana
                  </h4>
                  <p className="mt-2 max-w-prose">{guide.semana}</p>
                </div>

                <div>
                  <h4 className="font-display text-xl font-bold tracking-wide uppercase">
                    Consejos que sí funcionan
                  </h4>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5">
                    {guide.consejos.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display text-xl font-bold tracking-wide uppercase">
                    Ejercicios adecuados para esta meta
                  </h4>
                  <p className="mt-1 text-sm text-[var(--dim)]">
                    {profile
                      ? "Ya filtrados para tu lugar y tu equipo, con las series y repeticiones de esta meta. Toca uno para ver cómo se hace y su video."
                      : "Toca un ejercicio para ver cómo se hace y su video. Al hacer tu evaluación, esta lista se ajusta a tu lugar y tu equipo."}
                  </p>
                  <div className="mt-1">
                    {exercises.map((re) => (
                      <ExerciseRow
                        key={re.exercise.id}
                        exercise={re.exercise}
                        prescription={re.prescription}
                        token={token}
                      />
                    ))}
                    {exercises.length === 0 && (
                      <p className="py-4 text-[var(--dim)]">
                        Con tu lugar y equipo no hay ejercicios de esta lista: ajusta tu equipo en tu evaluación.
                      </p>
                    )}
                  </div>
                </div>

                {!isMine && (
                  <button
                    type="button"
                    onClick={goEval}
                    className="font-display rounded-lg bg-[var(--surface-alt)] px-4 py-2 text-lg font-bold tracking-wide uppercase"
                  >
                    {profile
                      ? "Cambiar mi meta a esta"
                      : "Definir esta como mi meta"}
                  </button>
                )}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}

/* ---------------------------------- Hoy ---------------------------------- */

/* ------------------------------ Tu ajuste ------------------------------ */

// "Tu ajuste": lo primero que ve la persona al entrar a la app, ANTES
// de la sección "Hoy". La tarjeta muestra el reajuste que su
// nutriólogo virtual le hizo a su dieta según su evaluación (sus
// complicaciones y su objetivo): qué alimentos se quitan o se ponen,
// qué porciones cambian y por qué, en palabras sencillas. El
// nutriólogo virtual actúa también como médico internista de la
// salud: mira a la persona completa —sus padecimientos y su estado
// general (su IMC, su edad, si toma medicinas)— y suma los cambios
// pertinentes de sus HÁBITOS (horarios, caminar, agua, descanso).
// Cada quien ve solo su propio ajuste: se calcula con su perfil, que
// vive en su cuenta. Esto no sustituye a su médico: no inventa
// diagnósticos ni promete curar nada, y la tarjeta lo dice claro.
//
// Ajuste en tiempo real: desde la misma tarjeta la persona marca o
// quita una complicación, cambia su meta o sus preferencias, y su
// dieta y su ajuste se actualizan al momento, sin volver a hacer
// toda la evaluación. Si su nutriólogo de verdad ya le hizo dieta y
// está activa, la del doctor manda y la tarjeta lo dice, con el
// botón a Mi dieta (los controles se esconden: la automática no es
// la que está viendo).
function TuAjusteCard({
  profile,
  metrics,
  doctorActive,
  goDieta,
  onAdjust,
}: {
  profile: Profile;
  metrics: Metrics | null;
  doctorActive: boolean;
  goDieta?: () => void;
  onAdjust?: (patch: QuickAdjustPatch) => void;
}) {
  const [showControls, setShowControls] = useState(false);
  const [allergies, setAllergies] = useState(profile.allergies ?? "");
  const [dislikes, setDislikes] = useState(profile.dislikes ?? "");
  const [medications, setMedications] = useState(profile.medications ?? "");
  useEffect(() => {
    setAllergies(profile.allergies ?? "");
  }, [profile.allergies]);
  useEffect(() => {
    setDislikes(profile.dislikes ?? "");
  }, [profile.dislikes]);
  useEffect(() => {
    setMedications(profile.medications ?? "");
  }, [profile.medications]);

  if (doctorActive) {
    return (
      <section
        aria-label="Tu ajuste"
        className="rounded-xl bg-[var(--surface)] p-4 sm:p-5"
      >
        <h2 className="font-display text-2xl font-bold tracking-wide uppercase">
          Tu ajuste
        </h2>
        <p className="mt-2 max-w-prose">
          Tu nutriólogo te hizo una dieta y esa es la que vale.
        </p>
        {goDieta && (
          <button
            type="button"
            onClick={goDieta}
            className="mt-3 rounded-lg bg-[var(--surface-alt)] px-5 py-2.5 font-semibold"
          >
            Ver mi dieta
          </button>
        )}
      </section>
    );
  }
  const adjustment = buildNutritionistAdjustment(profile, metrics);
  const parsedCond = parseConditions(profile.conditions);
  const textOrNull = (v: string) =>
    v.trim() === "" ? null : v.trim().slice(0, 200);
  return (
    <section
      aria-label="Tu ajuste"
      className="rounded-xl border-2 border-[var(--accent-ink)] bg-[var(--surface)] p-4 sm:p-5"
    >
      <h2 className="font-display text-2xl font-bold tracking-wide uppercase">
        Tu ajuste
      </h2>
      <p className="mt-1 font-semibold">{adjustment.title}</p>
      <p className="mt-1 max-w-prose text-[var(--dim)]">
        {adjustment.summary}
      </p>
      <h3 className="mt-4 font-display text-xl font-bold tracking-wide uppercase">
        Tu comida
      </h3>
      <ul className="mt-2 space-y-2">
        {adjustment.changes.map((c) => (
          <li key={c.text} className="max-w-prose">
            <span className="font-semibold">{c.text}</span>{" "}
            <span className="text-[var(--dim)]">{c.why}</span>
          </li>
        ))}
      </ul>
      {adjustment.habits.length > 0 && (
        <>
          <h3 className="mt-4 font-display text-xl font-bold tracking-wide uppercase">
            Tus hábitos
          </h3>
          <ul className="mt-2 space-y-2">
            {adjustment.habits.map((h) => (
              <li key={h.text} className="max-w-prose">
                <span className="font-semibold">{h.text}</span>{" "}
                <span className="text-[var(--dim)]">{h.why}</span>
              </li>
            ))}
          </ul>
        </>
      )}
      <p className="mt-3 text-sm font-semibold">
        Esto no sustituye a tu médico: es una guía de comida y hábitos,
        no un tratamiento ni una cura. Si algo te duele o te sientes
        mal, pregúntale a tu médico.
      </p>
      {goDieta && (
        <button
          type="button"
          onClick={goDieta}
          className="font-display mt-3 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-xl font-bold tracking-wide text-[#16181d] uppercase"
        >
          Ver mi dieta
        </button>
      )}
      {onAdjust && (
        <div className="mt-4">
          <button
            type="button"
            aria-expanded={showControls}
            onClick={() => setShowControls((v) => !v)}
            className="rounded-lg bg-[var(--surface-alt)] px-5 py-2.5 font-semibold"
          >
            {showControls
              ? "Cerrar el ajuste"
              : "Ajustar mi dieta ahora"}
          </button>
          {showControls && (
            <div className="mt-3 space-y-4 rounded-lg bg-[var(--surface-alt)] p-4">
              <p className="text-sm text-[var(--dim)]">
                Marca o quita una complicación, cambia tu meta o tus gustos: tu dieta y tu ajuste se actualizan al momento, sin hacer otra vez toda la evaluación.
              </p>
              <fieldset>
                <legend className="font-semibold">
                  Mis complicaciones
                </legend>
                <div className="mt-2 space-y-2">
                  {CONDITION_OPTIONS.map((c) => (
                    <label
                      key={c.key}
                      className="flex items-center gap-2"
                    >
                      <input
                        type="checkbox"
                        checked={parsedCond.keys.includes(c.key)}
                        onChange={() => {
                          const next = parsedCond.keys.includes(c.key)
                            ? parsedCond.keys.filter((k) => k !== c.key)
                            : [...parsedCond.keys, c.key];
                          onAdjust({
                            conditions: joinConditions(
                              next,
                              parsedCond.other,
                            ),
                          });
                        }}
                      />
                      {c.label}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div>
                <label
                  htmlFor="tu-ajuste-meta"
                  className="font-semibold"
                >
                  Mi meta
                </label>
                <select
                  id="tu-ajuste-meta"
                  value={profile.goal}
                  onChange={(e) =>
                    onAdjust({
                      goal: e.target.value as Profile["goal"],
                    })
                  }
                  className="mt-1 block w-full rounded-lg border border-[var(--text)]/20 bg-[var(--surface)] px-3 py-2.5"
                >
                  {(
                    Object.entries(GOAL_LABELS) as [
                      Profile["goal"],
                      string,
                    ][]
                  ).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="tu-ajuste-alergias"
                  className="font-semibold"
                >
                  Mis alergias
                </label>
                <input
                  id="tu-ajuste-alergias"
                  value={allergies}
                  onChange={(e) => setAllergies(e.target.value)}
                  onBlur={() => {
                    if (textOrNull(allergies) !== (profile.allergies ?? null))
                      onAdjust({ allergies: textOrNull(allergies) });
                  }}
                  placeholder="Ej.: lactosa, nuez"
                  className="mt-1 block w-full rounded-lg border border-[var(--text)]/20 bg-[var(--surface)] px-3 py-2.5"
                />
              </div>
              <div>
                <label
                  htmlFor="tu-ajuste-no-como"
                  className="font-semibold"
                >
                  Lo que no como
                </label>
                <input
                  id="tu-ajuste-no-como"
                  value={dislikes}
                  onChange={(e) => setDislikes(e.target.value)}
                  onBlur={() => {
                    if (textOrNull(dislikes) !== (profile.dislikes ?? null))
                      onAdjust({ dislikes: textOrNull(dislikes) });
                  }}
                  placeholder="Ej.: aguacate, champiñones"
                  className="mt-1 block w-full rounded-lg border border-[var(--text)]/20 bg-[var(--surface)] px-3 py-2.5"
                />
              </div>
              <div>
                <label
                  htmlFor="tu-ajuste-medicinas"
                  className="font-semibold"
                >
                  Mis medicinas
                </label>
                <input
                  id="tu-ajuste-medicinas"
                  value={medications}
                  onChange={(e) => setMedications(e.target.value)}
                  onBlur={() => {
                    if (
                      textOrNull(medications) !==
                      (profile.medications ?? null)
                    )
                      onAdjust({ medications: textOrNull(medications) });
                  }}
                  placeholder="Ej.: metformina"
                  className="mt-1 block w-full rounded-lg border border-[var(--text)]/20 bg-[var(--surface)] px-3 py-2.5"
                />
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

function HoyView({
  profile,
  metrics,
  logs,
  onToggle,
  cheer,
  badges,
  waterGlasses,
  waterGoalGlasses,
  waterCheer,
  onAddWaterGlass,
  onRemoveWaterGlass,
  goEval,
  goRutina,
  goCalendario,
  doctorActive,
  goDieta,
  onQuickAdjust,
  token,
}: {
  profile: Profile | null;
  metrics: Metrics | null;
  logs: LocalWorkoutLog[];
  onToggle: (args: { date: string; dayLabel: string; focus: string }) => void;
  cheer: string | null;
  badges: Badge[];
  waterGlasses: number;
  waterGoalGlasses: number;
  waterCheer: string | null;
  onAddWaterGlass: () => void;
  onRemoveWaterGlass: () => void;
  goEval: () => void;
  goRutina: () => void;
  goCalendario: () => void;
  doctorActive: boolean;
  goDieta: () => void;
  onQuickAdjust: (patch: QuickAdjustPatch) => void;
  token?: string;
}) {

  if (!profile || !metrics) {
    return (
      <div className="space-y-8 pt-2">
        <div className="relative overflow-hidden rounded-xl">
          <img
            src={gymImg2}
            alt="Mujer haciendo press de hombro en un gimnasio"
            className="h-64 w-full object-cover sm:h-80"
          />
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/75 via-black/25 to-transparent p-5">
            <h1 className="font-display text-4xl leading-none font-bold text-white uppercase sm:text-5xl">
              Tu rutina, hecha a tu medida
            </h1>
            <p className="mt-2 max-w-md text-white/90">
              Te evaluamos como un nutriólogo: tu IMC, tu grasa y tus calorías. Y te armamos tu rutina para el gym o para tu casa, con videos reales y la técnica de cada ejercicio.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={goEval}
          className="font-display w-full rounded-lg bg-[var(--accent)] py-3 text-2xl font-bold tracking-wide text-[#16181d] uppercase"
        >
          Hacer mi evaluación
        </button>
        <div className="grid gap-4 sm:grid-cols-2">
          <figure>
            <img
              src={casaImg2}
              alt="Mujer entrenando en casa con mancuernas rosas sobre un tapete" 
              className="h-44 w-full rounded-lg object-cover"
            />
            <figcaption className="pt-2 font-semibold">
              En casa, sin aparatos: con tu peso corporal, mancuernas o bandas.
            </figcaption>
          </figure>
          <figure>
            <img
              src={nutriImg}
              alt="Nutrióloga midiendo una manzana con cinta métrica durante una consulta"
              className="h-44 w-full rounded-lg object-cover"
            />
            <figcaption className="pt-2 font-semibold">
              El mismo proceso de evaluación que sigue un nutriólogo, paso a
              paso.
            </figcaption>
          </figure>
        </div>
      </div>
    );
  }

  const routine = buildRoutine(profile);
  const todayIdx = weekdayIndex(new Date());
  const todayKey = localDateKey(new Date());
  const todayDay = routine.find((d) => d.weekday === todayIdx) ?? null;
  const doneToday = logs.some((l) => l.date === todayKey);
  const nextDay = routine.find((d) => d.weekday > todayIdx) ?? routine[0] ?? null;

  return (
    <div className="space-y-8 pt-2">
      {/* Tu ajuste va primero, ANTES de la sección "Hoy": al entrar a
      la app, lo primero que se ve es el ajuste personal del
      nutriólogo, y después el saludo y la rutina de hoy. */}
      <TuAjusteCard
        profile={profile}
        metrics={metrics}
        doctorActive={doctorActive}
        goDieta={goDieta}
        onAdjust={onQuickAdjust}
      />

      {/* Si el paso 2 sigue sin completarse, se avisa aquí también y
      el botón lleva a la evaluación, al paso 2. Se quita solo cuando
      ya están las medidas con cinta. */}
      {!isDietStepComplete(profile) && (
        <div
          role="alert"
          className="rounded-xl border border-[var(--accent-ink)] bg-[var(--surface)] p-5"
        >
          <p className="font-display text-2xl font-semibold tracking-wide uppercase">
            Te falta completar tu dieta
          </p>
          <p className="mt-1 max-w-prose">
            Con tus medidas con cinta, tu % de grasa sale exacto y tu dieta queda mejor. Es rápido y opcional.
          </p>
          <button
            type="button"
            onClick={goEval}
            className="mt-3 rounded-lg bg-[var(--accent)] px-4 py-2 font-semibold text-[#16181d]"
          >
            Completar mi dieta
          </button>
        </div>
      )}

      <header>
        <p className="text-[var(--dim)]">
          {new Date().toLocaleDateString("es-MX", {
            weekday: "long",
            day: "numeric",
            month: "long",
          })}
        </p>
        <h1 className="font-display text-4xl leading-none font-bold uppercase">
          Hola, {(profile.name ?? "").split(" ")[0]}
        </h1>
        <div className="mt-3 flex flex-wrap gap-2 text-sm">
          <span className="rounded-full bg-[var(--surface-alt)] px-3 py-1">
            IMC <strong>{metrics.bmi}</strong> · {BMI_LABELS[metrics.bmiCategory]}
          </span>
          <span className="rounded-full bg-[var(--surface-alt)] px-3 py-1">
            Meta: <strong>{GOAL_LABELS[profile.goal]}</strong>
          </span>
          <span className="rounded-full bg-[var(--surface-alt)] px-3 py-1">
            <strong>{metrics.targetCalories}</strong> kcal al día
          </span>
          <span className="rounded-full bg-[var(--surface-alt)] px-3 py-1">
            {PLACE_LABELS[profile.place]} · {profile.daysPerWeek}{" "}
            {profile.daysPerWeek === 1 ? "día" : "días"} por semana
          </span>
        </div>
        {/* Tus insignias de hoy: una por cada meta del día. */}
        <p className="mt-3 text-sm">
          <span className="font-semibold">Tus insignias de hoy: </span>
          {(["entrenamiento", "dieta", "agua"] as BadgeKind[]).map((kind) => (
            <span
              key={kind}
              className="mr-2 inline-block rounded-full bg-[var(--surface-alt)] px-3 py-1"
            >
              {hasBadge(badges, kind, todayKey)
                ? `★ ${BADGE_INFO[kind].title}`
                : `○ ${BADGE_INFO[kind].title}`}
            </span>
          ))}
        </p>
      </header>

      {token && <RoutineEmailPanel token={token} onlyIfNoNumber />}

      {token && <TrainerTodayCard token={token} />}

      {token && <LiveCaloriesCard token={token} />}

      {token && <StepsCard token={token} />}

      {token && <DayMacrosCard token={token} />}

      {token && <StreakCard token={token} />}

      {token && <ConnectWatchSection token={token} />}

      {token && <FastingSection token={token} />}

      {todayDay ? (
        <section aria-label="Rutina de hoy">
          <SectionTitle>Hoy toca: {todayDay.focus}</SectionTitle>
          <p className="mt-1 text-[var(--dim)]">
            Toca un ejercicio para ver cómo se hace y su video.
          </p>
          {/* El calentamiento va arriba de la rutina de hoy, igual que
          en "Mi rutina": el mismo de 5 minutos. */}
          <div className="mt-3">
            <WarmupView
              groups={todayDay.exercises.map((re) => re.exercise.group)}
              token={token}
              guia={profile?.sex === "femenino" ? "valeria" : "marco"}
            />
          </div>
          <div className="mt-2">
            {todayDay.exercises.map((re) => (
              <ExerciseRow
                key={re.exercise.id}
                exercise={re.exercise}
                prescription={re.prescription}
                logSets
                token={token}
              />
            ))}
          </div>
          {token && <WorkoutVolumeCard token={token} />}
          <button
            type="button"
            onClick={() =>
              onToggle({
                date: todayKey,
                dayLabel: todayDay.dayLabel,
                focus: todayDay.focus,
              })
            }
            className={`font-display mt-4 w-full rounded-lg py-3 text-2xl font-bold tracking-wide uppercase ${
              doneToday
                ? "bg-[var(--surface-alt)] text-[var(--text)]"
                : "bg-[var(--accent)] text-[#16181d]"
            }`}
          >
            {doneToday
              ? "✓ Hecho (desmarcar)"
              : "Marcar como hecho"}
          </button>
          {cheer && doneToday && (
            <p
              role="status"
              className="mt-3 rounded-lg bg-[var(--accent)] px-4 py-3 text-center text-xl font-bold text-[#16181d]"
            >
              {cheer}
            </p>
          )}
        </section>
      ) : (
        <section aria-label="Día de descanso">
          <SectionTitle>Hoy toca descansar</SectionTitle>
          <p className="mt-1 max-w-prose text-[var(--dim)]">
            Descansar también es parte del plan: el músculo se recupera y crece entre sesiones.{" "}
            {nextDay && (
              <>
                Tu próximo entrenamiento es el{" "}
                <strong className="text-[var(--text)]">
                  {nextDay.dayLabel.toLowerCase()}
                </strong>
                : {nextDay.focus.toLowerCase()}.
              </>
            )}
          </p>
          <button
            type="button"
            onClick={goRutina}
            className="mt-4 rounded-lg bg-[var(--surface-alt)] px-5 py-2.5 font-semibold"
          >
            Ver mi semana completa
          </button>
        </section>
      )}

      {/* Calendario del mes: qué días toca entrenar, cuáles ya se
      hicieron (✓) y cuáles son descanso. Se abre sin salir de Hoy. */}
      <button
        type="button"
        onClick={goCalendario}
        className="font-display w-full rounded-lg bg-[var(--surface-alt)] py-3 text-2xl font-bold tracking-wide uppercase"
      >
        Calendario
      </button>

      {/* Agua de hoy: cada vaso suma uno. Al llegar a la meta del día
      se gana la insignia de agua. */}
      <section aria-label="Agua de hoy">
        <SectionTitle>Agua de hoy</SectionTitle>
        <p className="mt-1 text-[var(--dim)]">
          Tu meta de hoy: {waterGoalGlasses} vasos de 250 ml. Cada vaso que tomes, súmalo aquí.
        </p>
        <p className="mt-3 text-xl font-bold">
          {waterGlasses} de {waterGoalGlasses} vasos
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onAddWaterGlass}
            className="font-display rounded-lg bg-[var(--accent)] px-5 py-2.5 text-xl font-bold tracking-wide text-[#16181d] uppercase"
          >
            + 1 vaso de agua
          </button>
          <button
            type="button"
            onClick={onRemoveWaterGlass}
            disabled={waterGlasses <= 0}
            className="rounded-lg bg-[var(--surface-alt)] px-5 py-2.5 font-semibold disabled:opacity-50"
          >
            Quitar un vaso
          </button>
        </div>
        {waterCheer && (
          <p
            role="status"
            className="mt-3 rounded-lg bg-[var(--accent)] px-4 py-3 text-center text-xl font-bold text-[#16181d]"
          >
            {waterCheer}
          </p>
        )}
      </section>
    </div>
  );
}

/* -------------------------------- Rutina --------------------------------- */

function RutinaView({
  profile,
  goEval,
  token,
  onChangeLevel,
  needsLevel,
}: {
  profile: Profile | null;
  goEval: () => void;
  token?: string;
  onChangeLevel: (level: Profile["level"]) => void;
  needsLevel: boolean;
}) {
  const [levelSaved, setLevelSaved] = useState(false);
  if (!profile) {
    return (
      <div className="space-y-4 pt-6">
        <SectionTitle>Mi rutina</SectionTitle>
        <p className="max-w-prose text-[var(--dim)]">
          Tu rutina se arma con tus datos: objetivo, nivel, dónde entrenas y días por semana. Primero haz tu evaluación.
        </p>
        <button
          type="button"
          onClick={goEval}
          className="font-display rounded-lg bg-[var(--accent)] px-6 py-3 text-2xl font-bold tracking-wide text-[#16181d] uppercase"
        >
          Hacer mi evaluación
        </button>
      </div>
    );
  }
  const routine = buildRoutine(profile);
  const todayIdx = weekdayIndex(new Date());
  return (
    <div className="space-y-6 pt-2">
      <div>
        <SectionTitle>Mi rutina semanal</SectionTitle>
        <p className="mt-1 text-[var(--dim)]">
          Generada según tu evaluación: {GOAL_LABELS[profile.goal].toLowerCase()},
          nivel {LEVEL_LABELS[profile.level].toLowerCase()},{" "}
          {PLACE_LABELS[profile.place].toLowerCase()}, {profile.daysPerWeek}{" "}
          {profile.daysPerWeek === 1 ? "día" : "días"} por semana. Si un día no
          puedes, muévelo: lo importante es completar la semana.
        </p>
      </div>
      {/* Tu nivel, cambiable aquí mismo: se guarda en tu cuenta (y en
      este dispositivo) y la rutina se rearma sola con el nivel nuevo:
      Principiante más suave, Moderado la estándar, Experto más duro. */}
      <section
        aria-label="Tu nivel"
        className="rounded-xl bg-[var(--surface)] p-5"
      >
        {needsLevel && (
          <p className="mb-3 rounded-md bg-[var(--surface-alt)] px-3 py-2 text-sm font-semibold">
            Elige tu nivel para que tu rutina se ajuste a ti. Mientras tanto
            tu rutina usa el nivel Moderado.
          </p>
        )}
        <Field label="Tu nivel">
          <select
            className={inputCls}
            value={profile.level}
            onChange={(e) => {
              onChangeLevel(e.target.value as Profile["level"]);
              setLevelSaved(true);
              window.setTimeout(() => setLevelSaved(false), 3000);
            }}
          >
            {LEVEL_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label} — {o.desc}
              </option>
            ))}
          </select>
        </Field>
        <p className="mt-2 text-sm text-[var(--dim)]">
          Con tu nivel {LEVEL_LABELS[profile.level]}:{" "}
          {LEVEL_ROUTINE_SUMMARY[profile.level]}
          {levelSaved && (
            <span className="ml-2 font-semibold text-[var(--accent-ink)]">
              Nivel guardado.
            </span>
          )}
        </p>
      </section>
      {routine.map((day) => (
        <RoutineDayBlock
          key={day.weekday}
          day={day}
          isToday={day.weekday === todayIdx}
          token={token}
        />
      ))}
    </div>
  );
}

function RoutineDayBlock({
  day,
  isToday,
  token,
}: {
  day: RoutineDay;
  isToday: boolean;
  token?: string;
}) {
  const [open, setOpen] = useState(isToday);
  return (
    <section
      className={`rounded-lg border p-4 ${
        isToday
          ? "border-[var(--accent-ink)] bg-[var(--surface)]"
          : "border-[var(--border)] bg-[var(--surface)]"
      }`}
      aria-label={`Rutina del ${day.dayLabel}`}
    >
      <button
        type="button"
        className="flex w-full items-baseline gap-3 text-left"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="font-display text-2xl font-bold tracking-wide uppercase">
          {day.dayLabel}
        </span>
        <span className="min-w-0 flex-1 truncate text-[var(--dim)]">{day.focus}</span>
        {isToday && (
          <span className="shrink-0 rounded-full bg-[var(--accent)] px-2.5 py-0.5 text-xs font-bold text-[#16181d]">
            HOY
          </span>
        )}
        <span aria-hidden className="text-[var(--dim)]">
          {open ? "−" : "+"}
        </span>
      </button>
      {open && (
        <div className="mt-1 space-y-3">
          <WarmupView
            groups={day.exercises.map((re) => re.exercise.group)}
            token={token}
            guia={profile?.sex === "femenino" ? "valeria" : "marco"}
          />
          {day.exercises.map((re) => (
            <ExerciseRow
              key={re.exercise.id}
              exercise={re.exercise}
              prescription={re.prescription}
              logSets={isToday}
              token={token}
            />
          ))}
        </div>
      )}
    </section>
  );
}

/* --------------------------------- Dieta --------------------------------- */

// La dieta se genera con los datos de la evaluación: el IMC y su categoría,
// las calorías según la meta y la proteína diaria. En modo semanal se
// recalcula sola cada vez que la persona actualiza su evaluación; en
// modo mensual se ajusta una sola vez al mes con su progreso, con el
// peso del último ajuste mensual.
/* --------------------------- Quiero comer… ------------------------------ */
// Pestaña propia de "Quiero comer…": el buscador de platillos con su
// desglose por ingrediente, su video y la recomendación del chef.
// Antes vivía escondida abajo dentro de MI DIETA y no se veía al
// entrar. Es la misma sección que tenía DietaView, con sus mismos
// datos (perfil efectivo y platos guardados); MI DIETA ya no la
// muestra, para que haya un solo lugar.
function QuieroComerView({
  profile,
  metrics,
  dietAdjustments = [],
  goEval,
  doctorDiet = null,
  token,
  username = "",
  hasDoctorDiet = false,
}: {
  profile: Profile | null;
  metrics: Metrics | null;
  dietAdjustments?: DietAdjustment[];
  goEval: () => void;
  doctorDiet?: DietPlan | null;
  token?: string;
  username?: string;
  hasDoctorDiet?: boolean;
}) {
  // Platos armados del usuario: se cargan del servidor y se guardan
  // en el teléfono, para que se vean también sin internet. Solo los
  // ve su dueño: el servidor los filtra por su cuenta.
  const [customPlates, setCustomPlates] = useState<SavedPlate[]>([]);
  const platesCacheKey = `ejercicio-y-nutricion:platos:${username}`;
  useEffect(() => {
    let cancelled = false;
    try {
      const raw = window.localStorage.getItem(platesCacheKey);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const cached = parsed.filter(
            (p): p is SavedPlate =>
              !!p &&
              typeof p === "object" &&
              typeof (p as SavedPlate).mealName === "string" &&
              Array.isArray((p as SavedPlate).items),
          );
          if (cached.length > 0) setCustomPlates(cached);
        }
      }
    } catch {
      // Sin almacenamiento: se sigue con lo del servidor.
    }
    // Sin sesión no hay platos que cargar del servidor: se queda lo
    // guardado en el teléfono (si lo hay).
    if (!token) return;
    api
      .getCustomPlates({ token })
      .then((res) => {
        if (cancelled) return;
        const plates: SavedPlate[] = (res.plates ?? []).map((p) => ({
          mealName: String(p.mealName),
          name: String(p.name),
          items: Array.isArray(p.items)
            ? (p.items as unknown as SavedPlate["items"])
            : [],
          calories: Number(p.calories) || 0,
          proteinG: Number(p.proteinG) || 0,
        }));
        setCustomPlates(plates);
        try {
          window.localStorage.setItem(platesCacheKey, JSON.stringify(plates));
        } catch {
          // Sin almacenamiento: se siguen viendo en memoria.
        }
      })
      .catch(() => {
        // Sin conexión: se queda lo guardado en el teléfono.
      });
    return () => {
      cancelled = true;
    };
  }, [token, platesCacheKey]);

  const persistPlates = (next: SavedPlate[]) => {
    setCustomPlates(next);
    try {
      window.localStorage.setItem(platesCacheKey, JSON.stringify(next));
    } catch {
      // Sin almacenamiento: se siguen viendo en memoria.
    }
  };

  const handleSavePlate = async (mealName: string, plate: SavedPlate) => {
    const res = await api.saveCustomPlate({
      token,
      mealName,
      name: plate.name,
      items: plate.items,
    });
    const returned = res.plate as unknown as Partial<SavedPlate> | null;
    const saved: SavedPlate = {
      mealName,
      name:
        typeof returned?.name === "string" && returned.name
          ? returned.name
          : plate.name,
      items: plate.items,
      calories:
        typeof returned?.calories === "number"
          ? returned.calories
          : plate.calories,
      proteinG:
        typeof returned?.proteinG === "number"
          ? returned.proteinG
          : plate.proteinG,
    };
    persistPlates([
      ...customPlates.filter((p) => p.mealName !== mealName),
      saved,
    ]);
  };

  const handleRemovePlate = async (mealName: string) => {
    await api.deleteCustomPlate({ token, mealName });
    persistPlates(customPlates.filter((p) => p.mealName !== mealName));
  };

  if (!profile || !metrics) {
    return (
      <div className="space-y-4 pt-6">
        <SectionTitle>Quiero comer…</SectionTitle>
        <p className="max-w-prose text-[var(--dim)]">
          Tu dieta se hace con tu evaluación: tu IMC, tus calorías según tu meta y tu proteína diaria. Primero haz tu evaluación.
        </p>
        <button
          type="button"
          onClick={goEval}
          className="font-display rounded-lg bg-[var(--accent)] px-6 py-3 text-2xl font-bold tracking-wide text-[#16181d] uppercase"
        >
          Hacer mi evaluación
        </button>
      </div>
    );
  }
  const cycle = getDietCycle(profile);
  const status = monthlyDietStatus(profile, dietAdjustments, todayISO());
  // En mensual, la dieta se arma con el peso del último ajuste; en
  // semanal, con el peso actual del perfil. Igual que en DietaView.
  const effectiveProfile =
    cycle === "mensual"
      ? { ...profile, weightKg: status.basisWeightKg }
      : profile;
  const effectiveMetrics =
    cycle === "mensual" ? computeMetrics(effectiveProfile) : metrics;
  const diet = buildDiet(effectiveProfile, effectiveMetrics);
  return (
    <div className="space-y-8 pt-6">
      <section aria-label="Quiero comer">
        <h3 className="font-display text-2xl font-semibold tracking-wide uppercase">
          Quiero comer…
        </h3>
        <p className="mt-1 max-w-prose text-[var(--dim)]">
          ¿Se te antoja algo en especial? Escríbelo y te digo qué lleva, con las cantidades para ti y sus calorías y proteína. Si te gusta, guárdalo como tu comida.
        </p>
        <div className="mt-4">
          <DishBreakdown
            profile={effectiveProfile}
            meals={diet.meals.map((m) => ({
              name: m.name,
              calories: m.calories,
              proteinG: m.proteinG,
            }))}
            savedPlates={customPlates}
            doctorActive={hasDoctorDiet}
            doctorDiet={doctorDiet}
            onSave={handleSavePlate}
            onRemove={handleRemovePlate}
            token={token}
          />
        </div>
      </section>
    </div>
  );
}

function DietaView({
  profile,
  metrics,
  evaluations = [],
  dietAdjustments = [],
  onSetDietCycle = () => {},
  onMonthlyDietUpdate = () => {},
  dietDoneToday = false,
  onMarkDietDone = () => {},
  goEval,
  doctorDiet = null,
  dietSource = "automatica",
  nutritionistName = null,
  letterhead = null,
  doctorQr = null,
  onSetDietSource = () => {},
  dietSourceNote = null,
  token = "",
  username = "",
  hasDoctorDiet = false,
}: {
  profile: Profile | null;
  metrics: Metrics | null;
  evaluations?: LocalState["evaluations"];
  dietAdjustments?: DietAdjustment[];
  onSetDietCycle?: (cycle: DietCycle) => void;
  onMonthlyDietUpdate?: () => void;
  // ¿Ya marcó que siguió su dieta hoy? Al marcarlo gana la
  // insignia de dieta de ese día (una sola vez por día).
  dietDoneToday?: boolean;
  onMarkDietDone?: () => void;
  goEval: () => void;
  doctorDiet?: DietPlan | null;
  dietSource?: "automatica" | "doctor";
  nutritionistName?: string | null;
  letterhead?: string | null;
  doctorQr?: { username: string; code: string } | null;
  onSetDietSource?: (source: "automatica" | "doctor") => void;
  dietSourceNote?: string | null;
  token?: string;
  username?: string;
  hasDoctorDiet?: boolean;
}) {
  // Platos armados del usuario: se cargan del servidor y se guardan
  // en el teléfono, para que se vean también sin internet. Solo los
  // ve su dueño: el servidor los filtra por su cuenta.
  const [customPlates, setCustomPlates] = useState<SavedPlate[]>([]);
  const platesCacheKey = `ejercicio-y-nutricion:platos:${username}`;
  useEffect(() => {
    let cancelled = false;
    try {
      const raw = window.localStorage.getItem(platesCacheKey);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const cached = parsed.filter(
            (p): p is SavedPlate =>
              !!p &&
              typeof p === "object" &&
              typeof (p as SavedPlate).mealName === "string" &&
              Array.isArray((p as SavedPlate).items),
          );
          if (cached.length > 0) setCustomPlates(cached);
        }
      }
    } catch {
      // Sin almacenamiento: se sigue con lo del servidor.
    }
    // Sin sesión no hay platos que cargar del servidor: se queda lo
    // guardado en el teléfono (si lo hay).
    if (!token) return;
    api
      .getCustomPlates({ token })
      .then((res) => {
        if (cancelled) return;
        const plates: SavedPlate[] = (res.plates ?? []).map((p) => ({
          mealName: String(p.mealName),
          name: String(p.name),
          items: Array.isArray(p.items)
            ? (p.items as unknown as SavedPlate["items"])
            : [],
          calories: Number(p.calories) || 0,
          proteinG: Number(p.proteinG) || 0,
        }));
        setCustomPlates(plates);
        try {
          window.localStorage.setItem(platesCacheKey, JSON.stringify(plates));
        } catch {
          // Sin almacenamiento: se siguen viendo en memoria.
        }
      })
      .catch(() => {
        // Sin conexión: se queda lo guardado en el teléfono.
      });
    return () => {
      cancelled = true;
    };
  }, [token, platesCacheKey]);

  const persistPlates = (next: SavedPlate[]) => {
    setCustomPlates(next);
    try {
      window.localStorage.setItem(platesCacheKey, JSON.stringify(next));
    } catch {
      // Sin almacenamiento: se siguen viendo en memoria.
    }
  };

  const handleSavePlate = async (mealName: string, plate: SavedPlate) => {
    const res = await api.saveCustomPlate({
      token,
      mealName,
      name: plate.name,
      items: plate.items,
    });
    const returned = res.plate as unknown as Partial<SavedPlate> | null;
    const saved: SavedPlate = {
      mealName,
      name:
        typeof returned?.name === "string" && returned.name
          ? returned.name
          : plate.name,
      items: plate.items,
      calories:
        typeof returned?.calories === "number"
          ? returned.calories
          : plate.calories,
      proteinG:
        typeof returned?.proteinG === "number"
          ? returned.proteinG
          : plate.proteinG,
    };
    persistPlates([
      ...customPlates.filter((p) => p.mealName !== mealName),
      saved,
    ]);
  };

  const handleRemovePlate = async (mealName: string) => {
    await api.deleteCustomPlate({ token, mealName });
    persistPlates(customPlates.filter((p) => p.mealName !== mealName));
  };

  if (!profile || !metrics) {
    return (
      <div className="space-y-4 pt-6">
        <SectionTitle>Mi dieta</SectionTitle>
        <p className="max-w-prose text-[var(--dim)]">
          Tu dieta se hace con tu evaluación: tu IMC, tus calorías según tu meta y tu proteína diaria. Primero haz tu evaluación.
        </p>
        <button
          type="button"
          onClick={goEval}
          className="font-display rounded-lg bg-[var(--accent)] px-6 py-3 text-2xl font-bold tracking-wide text-[#16181d] uppercase"
        >
          Hacer mi evaluación
        </button>
      </div>
    );
  }
  const cycle = getDietCycle(profile);
  const status = monthlyDietStatus(profile, dietAdjustments, todayISO());
  // En mensual, la dieta se arma con el peso del último ajuste; en
  // semanal, con el peso actual del perfil. El PDF usa estos mismos
  // datos, así que refleja la dieta que se ve en pantalla.
  const effectiveProfile =
    cycle === "mensual"
      ? { ...profile, weightKg: status.basisWeightKg }
      : profile;
  const effectiveMetrics =
    cycle === "mensual" ? computeMetrics(effectiveProfile) : metrics;
  const diet = buildDiet(effectiveProfile, effectiveMetrics);
  // Fotos sin repetir en toda la vista de dieta: un solo repartidor
  // para la portada, las comidas, la regla del plato y "Arma tu
  // plato". Cada foto sale una sola vez; lo que ya no tiene foto
  // propia se muestra sin foto, nunca repetida.
  const dietPhotos = useMemo(() => new UniquePhotoPicker(), []);
  dietPhotos.reset();
  const latestEval =
    evaluations.length > 0
      ? [...evaluations].sort((a, b) =>
          a.date < b.date ? -1 : a.date > b.date ? 1 : 0,
        )[evaluations.length - 1]
      : undefined;
  const latestWeightKg = latestEval ? latestEval.weightKg : profile.weightKg;
  // La dieta del doctor manda sobre la automática cuando está activa:
  // el paciente compartió su avance con su nutriólogo y eligió ver la
  // dieta que su doctor le hizo. Se ve igual que la automática (foto,
  // cantidades, cambios de comida) y se puede bajar en PDF para
  // imprimirla. La automática no se quita: el paciente cambia cuando
  // quiera.
  if (doctorDiet && dietSource === "doctor") {
    return (
      <div className="space-y-8 pt-2">
        {letterhead && (
          <img
            src={letterhead}
            alt={`Membrete del consultorio de ${nutritionistName ?? "tu nutriólogo"}`}
            className="max-h-28 w-auto rounded-lg bg-white"
          />
        )}
        <DietCover
          goalLabel={`Dieta de ${nutritionistName ?? "tu nutriólogo"}`}
          intro={`Hecha por ${nutritionistName ?? "tu nutriólogo"} solo para ti. ${doctorDiet.bmiNote}`}
          photos={dietPhotos}
        />
        <div className="space-y-2">
          <p className="font-semibold">¿Cuál dieta quieres ver?</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={true}
              onClick={() => onSetDietSource("doctor")}
              className="font-display rounded-lg bg-[var(--text)] px-4 py-2 text-lg font-bold tracking-wide text-[var(--bg)] uppercase"
            >
              La de mi doctor
            </button>
            <button
              type="button"
              aria-pressed={false}
              onClick={() => onSetDietSource("automatica")}
              className="font-display rounded-lg bg-[var(--surface-alt)] px-4 py-2 text-lg font-bold tracking-wide uppercase"
            >
              La automática
            </button>
          </div>
          <p className="text-sm text-[var(--dim)]">
            La dieta de tu doctor es la que ves mientras esté activa. Cambia cuando quieras.
          </p>
          {dietSourceNote && (
            <p role="status" className="text-sm font-semibold">
              {dietSourceNote}
            </p>
          )}
        </div>
        <div>
          <button
            type="button"
            onClick={() =>
              downloadDoctorDietPdf(
                profile,
                doctorDiet,
                nutritionistName ?? "tu nutriólogo",
                { letterhead, qr: doctorQr },
              )
            }
            className="font-display rounded-lg bg-[var(--accent)] px-5 py-2.5 text-xl font-bold tracking-wide text-[#16181d] uppercase"
          >
            Descargar mi dieta en PDF
          </button>
        </div>

        {doctorQr && (
          <section aria-label="Código QR de entrada">
            <h3 className="font-display text-2xl font-semibold tracking-wide uppercase">
              Escanea para entrar
            </h3>
            <p className="mt-1 text-[var(--dim)]">
              Escanea este código con tu teléfono y entras directo a la app, solo si tu pago está activo.
            </p>
            <div className="mt-3">
              <QrImage username={doctorQr.username} code={doctorQr.code} />
            </div>
            <p className="mt-2 text-sm">Usuario: {doctorQr.username}</p>
          </section>
        )}

        <section aria-label="Resumen de tu día">
          <h3 className="font-display text-2xl font-semibold tracking-wide uppercase">
            Resumen de tu día
          </h3>
          <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Stat
              label="Calorías al día"
              value={`${doctorDiet.calories} kcal`}
              hint={GOAL_LABELS[profile.goal]}
            />
            <Stat
              label="Proteína"
              value={`${doctorDiet.proteinG} g`}
              hint={`Repartida en las ${doctorDiet.meals.length} comidas`}
            />
            <Stat
              label="Carbohidratos"
              value={`${doctorDiet.carbsG} g`}
              hint="El resto de tu energía del día"
            />
            <Stat
              label="Grasas"
              value={`${doctorDiet.fatG} g`}
              hint="Prefiere aguacate, nueces y aceites vegetales"
            />
          </div>
        </section>

        <KeysStrip waterLiters={doctorDiet.waterLiters} />

        <section aria-label="Menú de ejemplo del día">
          <h3 className="font-display text-2xl font-semibold tracking-wide uppercase">
            Tu día, comida por comida
          </h3>
          <p className="mt-1 text-[var(--dim)]">
            Agua simple en el día: unos {doctorDiet.waterLiters} litros.
            Cada comida trae las opciones que te dejó tu nutriólogo; las
            porciones ya son para ti.
          </p>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {doctorDiet.meals.map((meal) => (
              <MealCard key={meal.name} meal={meal} photos={dietPhotos} />
            ))}
          </div>
        </section>

        <section aria-label="Recomendación de tu nutriólogo">
          <h3 className="font-display text-2xl font-semibold tracking-wide uppercase">
            Recomendación de tu nutriólogo
          </h3>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            {doctorDiet.tips.map((t) => (
              <li key={t} className="max-w-prose">
                {t}
              </li>
            ))}
          </ul>
        </section>
      </div>
    );
  }
  return (
    <div className="space-y-8 pt-2">
      <DietCover
        goalLabel={GOAL_LABELS[profile.goal]}
        intro={
          cycle === "mensual"
            ? `IMC ${effectiveMetrics.bmi} (${BMI_LABELS[effectiveMetrics.bmiCategory].toLowerCase()}), ${effectiveMetrics.targetCalories} kcal al día. Tu dieta se ajusta una vez al mes con tu progreso.`
            : `IMC ${metrics.bmi} (${BMI_LABELS[metrics.bmiCategory].toLowerCase()}), ${metrics.targetCalories} kcal al día. Si cambias tu peso o tu meta en la evaluación, la dieta se hace sola de nuevo.`
        }
        photos={dietPhotos}
      />
      <DietCyclePanel
        cycle={cycle}
        lastDate={status.lastDate}
        nextDate={status.nextDate}
        due={status.due}
        latestWeightKg={latestWeightKg}
        lastAdjustment={status.lastAdjustment}
        onSetCycle={onSetDietCycle}
        onUpdate={onMonthlyDietUpdate}
      />
      {doctorDiet && (
        <div className="space-y-2 rounded-lg bg-[var(--surface)] p-4">
          <p className="font-semibold">
            Tu nutriólogo {nutritionistName ?? ""} te hizo una dieta
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={dietSource === "automatica"}
              onClick={() => onSetDietSource("automatica")}
              className="font-display rounded-lg bg-[var(--text)] px-4 py-2 text-lg font-bold tracking-wide text-[var(--bg)] uppercase"
            >
              La automática
            </button>
            <button
              type="button"
              aria-pressed={dietSource === "doctor"}
              onClick={() => onSetDietSource("doctor")}
              className="font-display rounded-lg bg-[var(--surface-alt)] px-4 py-2 text-lg font-bold tracking-wide uppercase"
            >
              La de mi doctor
            </button>
          </div>
          <p className="text-sm text-[var(--dim)]">
            Estás viendo la dieta automática. Si quieres, cambia a la de tu doctor: esa es la que vale mientras esté activa.
          </p>
          {dietSourceNote && (
            <p role="status" className="text-sm font-semibold">
              {dietSourceNote}
            </p>
          )}
        </div>
      )}
      <div>
        <button
          type="button"
          onClick={() => downloadDietPdf(effectiveProfile, effectiveMetrics)}
          className="font-display rounded-lg bg-[var(--accent)] px-5 py-2.5 text-xl font-bold tracking-wide text-[#16181d] uppercase"
        >
          Descargar mi dieta en PDF
        </button>
      </div>

      <section aria-label="Resumen de tu día">
        <h3 className="font-display text-2xl font-semibold tracking-wide uppercase">
          Resumen de tu día
        </h3>
        <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Stat
            label="Calorías al día"
            value={`${diet.calories} kcal`}
            hint={GOAL_LABELS[profile.goal]}
          />
          <Stat
            label="Proteína"
            value={`${diet.proteinG} g`}
            hint={`Repartida en las ${diet.meals.length} comidas`}
          />
          <Stat
            label="Carbohidratos"
            value={`${diet.carbsG} g`}
            hint="El resto de tu energía del día"
          />
          <Stat
            label="Grasas"
            value={`${diet.fatG} g`}
            hint="Prefiere aguacate, nueces y aceites vegetales"
          />
        </div>
      </section>

      <KeysStrip waterLiters={diet.waterLiters} />

      <p className="max-w-prose rounded-lg bg-[var(--surface)] p-4">
        <strong>Según tu IMC: </strong>
        {diet.bmiNote}
      </p>

      <section aria-label="Menú de ejemplo del día">
        <h3 className="font-display text-2xl font-semibold tracking-wide uppercase">
          Tu día, comida por comida
        </h3>
        <p className="mt-1 text-[var(--dim)]">
          Agua simple en el día: unos {diet.waterLiters} litros. Cada comida
          trae opciones para variar; las porciones ya son para tus
          calorías.
        </p>
        <button
          type="button"
          onClick={onMarkDietDone}
          disabled={dietDoneToday}
          className={`font-display mt-3 rounded-lg px-5 py-2.5 text-xl font-bold tracking-wide uppercase ${
            dietDoneToday
              ? "bg-[var(--surface-alt)] text-[var(--text)]"
              : "bg-[var(--accent)] text-[#16181d]"
          }`}
        >
          {dietDoneToday
            ? "✓ Seguí mi dieta hoy"
            : "Seguí mi dieta hoy"}
        </button>
        {dietDoneToday && (
          <p
            role="status"
            className="mt-3 max-w-prose rounded-lg bg-[var(--accent)] px-4 py-3 text-center text-xl font-bold text-[#16181d]"
          >
            ¡Felicidades! Ganaste una insignia: seguiste tu dieta hoy.
          </p>
        )}
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {diet.meals.map((meal) => {
            const saved = customPlates.find(
              (p) => p.mealName === meal.name,
            );
            return saved ? (
              <CustomPlateCard
                key={meal.name}
                plate={saved}
                onRemove={() => void handleRemovePlate(meal.name)}
              />
            ) : (
              <MealCard key={meal.name} meal={meal} photos={dietPhotos} />
            );
          })}
        </div>
      </section>

      <section aria-label="Arma tu plato">
        <h3 className="font-display text-2xl font-semibold tracking-wide uppercase">
          Arma tu plato
        </h3>
        <p className="mt-1 max-w-prose text-[var(--dim)]">
          ¿No te gusta el menú del día? Arma tu plato con lo que tengas: toca cada ingrediente y se agrega a tu plato, con sus calorías y su proteína. Las opciones de un grupo valen parecido, así que cualquier combinación te sirve.
        </p>
        <PlateRuleSteps steps={diet.plateRule} photos={dietPhotos} />
        <p className="mt-3 max-w-prose text-[var(--dim)]">
          {diet.plateExtra}
        </p>
        <div className="mt-4">
          <PlateBuilder
            photos={dietPhotos}
            groups={plateBuilderGroups(
              effectiveProfile,
              (diet.meals.find((m) => m.name === "Comida") ?? diet.meals[0])
                ?.proteinG ?? Math.round(effectiveMetrics.proteinG / 3),
            )}
            meals={diet.meals.map((m) => ({
              name: m.name,
              calories: m.calories,
              proteinG: m.proteinG,
            }))}
            savedPlates={customPlates}
            doctorActive={hasDoctorDiet}
            onSave={handleSavePlate}
            onRemove={handleRemovePlate}
          />
        </div>
      </section>

      <section aria-label="Consejos para tu dieta">
        <h3 className="font-display text-2xl font-semibold tracking-wide uppercase">
          Para que funcione
        </h3>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {diet.tips.map((t) => (
            <li key={t} className="max-w-prose">
              {t}
            </li>
          ))}
        </ul>
      </section>

      <CafeQuetzalSection />

      <MotivationalFooter
        onDownloadPdf={() => downloadDietPdf(profile, metrics)}
      />
    </div>
  );
}

/* ------------------------------ Evaluación ------------------------------- */

function BmiScale({ bmi }: { bmi: number }) {
  const pct = Math.min(100, Math.max(0, (bmi / 40) * 100));
  return (
    <div aria-label={`Tu IMC es ${bmi}`} className="pt-1">
      <div className="relative flex h-3 overflow-hidden rounded-full">
        <div style={{ width: "46.25%", background: "#7fb2d9" }} />
        <div style={{ width: "16.25%", background: "#8bc34a" }} />
        <div style={{ width: "12.5%", background: "#f2b234" }} />
        <div style={{ width: "25%", background: "#e4572e" }} />
      </div>
      <div
        className="relative h-0"
        aria-hidden
      >
        <div
          className="absolute -top-4 h-5 w-1 -translate-x-1/2 rounded bg-[var(--text)]"
          style={{ left: `${pct}%` }}
        />
      </div>
      <div className="mt-2 flex justify-between text-xs text-[var(--dim)]">
        <span>Bajo peso &lt;18.5</span>
        <span>Normal 18.5–24.9</span>
        <span>Sobrepeso 25–29.9</span>
        <span>Obesidad ≥30</span>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="rounded-lg bg-[var(--surface)] p-4">
      <p className="text-sm text-[var(--dim)]">{label}</p>
      <p className="font-display text-4xl font-bold">{value}</p>
      {hint && <p className="mt-1 text-sm text-[var(--dim)]">{hint}</p>}
    </div>
  );
}

function EvaluacionView({
  profile,
  metrics,
  onSaveProfile,
  onDeleteProfile,
  onSaved,
  needsLevel,
}: {
  profile: Profile | null;
  metrics: Metrics | null;
  onSaveProfile: (args: SaveProfileArgs) => void;
  onDeleteProfile: () => void;
  onSaved: () => void;
  needsLevel: boolean;
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);

  const steps: { title: string; body: string; yours?: string }[] = [
    {
      title: "1. Historia clínica y hábitos",
      body: "El nutriólogo primero pregunta: tu salud, tus medicinas, tus horarios, cómo comes hoy, cuánto te mueves y qué quieres lograr. Sin esto, cualquier plan es adivinar.",
      yours: profile
        ? `Tu objetivo declarado: ${GOAL_LABELS[profile.goal].toLowerCase()}, entrenando ${profile.daysPerWeek} ${profile.daysPerWeek === 1 ? "día" : "días"} por semana ${PLACE_LABELS[profile.place].toLowerCase()}.`
        : undefined,
    },
    {
      title: "2. Peso y estatura",
      body: "Te pesas sin zapatos y con ropa ligera, y te mides la estatura. Con esos dos datos se calcula casi todo.",
      yours: profile
        ? `Tus datos: ${profile.weightKg} kg y ${profile.heightCm} cm.`
        : undefined,
    },
    {
      title: "3. Índice de masa corporal (IMC)",
      body: "IMC = peso (kg) ÷ estatura (m)². La OMS lo clasifica así: bajo peso, menos de 18.5; normal, 18.5–24.9; sobrepeso, 25–29.9; y obesidad, desde 30. Es solo un primer filtro, no un diagnóstico: no distingue músculo de grasa. Por eso sigue el paso 4.",
      yours: metrics
        ? `Tu IMC: ${metrics.bmi} (${BMI_LABELS[metrics.bmiCategory].toLowerCase()}). Para tu estatura, el rango de peso normal es ${metrics.healthyWeightMinKg}–${metrics.healthyWeightMaxKg} kg.`
        : undefined,
    },
    {
      title: "4. Composición corporal",
      body: "Para saber cuánto de tu peso es grasa y cuánto es músculo se usan pliegues, bioimpedancia o la cinta. Aquí tu % de grasa se calcula con el método de la Marina de EE. UU.: cuello y cintura (y cadera en mujeres).",
      yours: metrics
        ? metrics.bodyFatPct != null
          ? `Tu grasa corporal estimada: ${metrics.bodyFatPct}% (unos ${metrics.fatMassKg} kg de grasa y ${metrics.leanMassKg} kg de masa magra).`
          : "Agrega cuello y cintura (y cadera si eres mujer) en el formulario para calcularla."
        : undefined,
    },
    {
      title: "5. Gasto de energía",
      body: "Se calcula tu metabolismo basal (lo que quemas en reposo) con la fórmula de Mifflin-St Jeor. Se multiplica por tu actividad y salen tus calorías de mantenimiento (TDEE).",
      yours: metrics
        ? `Tu metabolismo basal: ${metrics.bmr} kcal. Tu gasto total estimado: ${metrics.tdee} kcal al día.`
        : undefined,
    },
    {
      title: "6. Plan y seguimiento",
      body: "Con todo esto se fijan tus calorías según tu meta (menos calorías para bajar grasa — unas 1600 kcal en mujeres y unas 1900 kcal en hombres, ajustadas a cada persona —, un poco más para ganar músculo) y tu proteína diaria, que protege el músculo. Después se revisa cada cierto tiempo: pesarse y medirse de nuevo, y ajustar.",
      yours: metrics
        ? `Tu meta diaria: ${metrics.targetCalories} kcal y ${metrics.proteinG} g de proteína. Tu rutina de la semana ya está armada con estos datos, y tu dieta también: revísala en la pestaña «Mi dieta».`
        : undefined,
    },
  ];

  return (
    <div className="space-y-10 pt-2">
      {/* Si el paso 2 sigue sin completarse, se avisa aquí mismo y
      el botón baja directo a "Completa tu dieta". El aviso se quita
      solo cuando ya están las medidas con cinta. */}
      {profile && !isDietStepComplete(profile) && (
        <div
          role="alert"
          className="rounded-xl border border-[var(--accent-ink)] bg-[var(--surface)] p-5"
        >
          <p className="font-display text-2xl font-semibold tracking-wide uppercase">
            Te falta completar tu dieta
          </p>
          <p className="mt-1 max-w-prose">
            Con tus medidas con cinta, tu % de grasa sale exacto y tu dieta queda mejor. Es rápido y opcional.
          </p>
          <a
            href="#paso-2-dieta"
            className="mt-3 inline-block rounded-lg bg-[var(--accent)] px-4 py-2 font-semibold text-[#16181d]"
          >
            Completar mi dieta
          </a>
        </div>
      )}
      {/* El formulario va primero, ANTES de los artículos de "Así
      evalúa un nutriólogo": al entrar a la evaluación se llenan o se
      revisan los datos, y abajo queda la explicación. */}
      <ProfileForm
        key={profile ? `${profile.id}-${profile.updatedAt}` : "nuevo"}
        profile={profile}
        onSave={onSaveProfile}
        onSaved={onSaved}
      />
      {profile && metrics && (
        <section aria-label="Resultados de tu evaluación">
          <SectionTitle>Tus resultados</SectionTitle>
          <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <div className="col-span-2 rounded-lg bg-[var(--surface)] p-4">
              <p className="text-sm text-[var(--dim)]">Índice de masa corporal</p>
              <p className="font-display text-6xl leading-none font-bold">
                {metrics.bmi}
                <span className="ml-2 align-middle text-xl font-semibold text-[var(--accent-ink)]">
                  {BMI_LABELS[metrics.bmiCategory]}
                </span>
              </p>
              <div className="mt-3">
                <BmiScale bmi={metrics.bmi} />
              </div>
            </div>
            <Stat
              label="Grasa corporal estimada"
              value={metrics.bodyFatPct != null ? `${metrics.bodyFatPct}%` : "—"}
              hint={
                metrics.bodyFatPct != null
                  ? `${metrics.fatMassKg} kg de grasa · ${metrics.leanMassKg} kg de masa magra`
                  : "Faltan medidas de cinta (cuello y cintura)"
              }
            />
            <Stat
              label="Peso normal para tu estatura"
              value={`${metrics.healthyWeightMinKg}–${metrics.healthyWeightMaxKg} kg`}
              hint={`Hoy pesas ${profile.weightKg} kg`}
            />
            <Stat
              label="Metabolismo basal (TMB)"
              value={`${metrics.bmr} kcal`}
              hint="Lo que tu cuerpo quema en reposo"
            />
            <Stat
              label="Gasto total (TDEE)"
              value={`${metrics.tdee} kcal`}
              hint="Tus calorías de mantenimiento al día"
            />
            <Stat
              label="Calorías según tu meta"
              value={`${metrics.targetCalories} kcal`}
              hint={GOAL_LABELS[profile.goal]}
            />
            <Stat
              label="Proteína diaria"
              value={`${metrics.proteinG} g`}
              hint="Repartida en tus comidas del día"
            />
          </div>
        </section>
      )}

      <section aria-label="Cómo evalúa un nutriólogo">
        <div className="relative overflow-hidden rounded-xl">
          <img
            src={nutriImg2}
            alt="Nutrióloga Brenda Davis, MS, RD, en una charla de nutrición"
            className="h-44 w-full object-cover sm:h-56"
          />
          <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 to-transparent p-5">
            <h2 className="font-display text-3xl font-semibold tracking-wide text-white uppercase">
              Así evalúa un nutriólogo
            </h2>
          </div>
        </div>
        <div className="mt-4 space-y-4">
          {/* Los 6 artículos van colapsados: se abren con un toque.
          Ninguno se elimina, solo ocupan menos espacio. */}
          {steps.map((s) => (
            <details
              key={s.title}
              className="rounded-lg bg-[var(--surface)] p-4"
            >
              <summary className="font-display cursor-pointer text-2xl font-semibold tracking-wide">
                {s.title}
              </summary>
              <p className="mt-1 max-w-prose">{s.body}</p>
              {s.yours && (
                <p className="mt-2 rounded-md bg-[var(--surface-alt)] px-3 py-2 text-sm">
                  <strong>En tu caso: </strong>
                  {s.yours}
                </p>
              )}
            </details>
          ))}
        </div>
        <p className="mt-4 text-sm text-[var(--dim)]">
          Todo aquí son cálculos aproximados con las fórmulas estándar. No sustituyen a un nutriólogo o a un médico, sobre todo si tienes alguna condición de salud.
        </p>
      </section>

      {/* Si el perfil guardado venía sin nivel (evaluación hecha
      antes de que el nivel existiera), se pide aquí mismo al entrar,
      sin borrar nada: un toque lo guarda y la rutina se ajusta.
      Mientras tanto la rutina usa el nivel Moderado. */}
      {needsLevel && profile && (
        <section
          aria-label="Elige tu nivel"
          className="rounded-xl border border-[var(--accent-ink)] bg-[var(--surface)] p-5"
        >
          <h3 className="font-display text-2xl font-semibold tracking-wide uppercase">
            Elige tu nivel
          </h3>
          <p className="mt-1 max-w-prose">
            Tu evaluación ya está guardada. Solo falta tu nivel para ajustar tu rutina. Toca uno y queda guardado:
          </p>
          <div className="mt-3 flex flex-col gap-2">
            {LEVEL_OPTIONS.map((o) => (
              <button
                key={o.value}
                type="button"
                onClick={() =>
                  onSaveProfile({
                    ...profileToSaveArgs(profile, localDateKey(new Date())),
                    level: o.value,
                  })
                }
                className="rounded-lg bg-[var(--surface-alt)] px-4 py-3 text-left font-semibold"
              >
                {o.label} — {o.desc}
              </button>
            ))}
          </div>
        </section>
      )}

      {profile && (
        <section aria-label="Borrar mis datos" className="border-t border-[var(--border)] pt-6">
          {confirmDelete ? (
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-semibold">
                ¿Borrar tu perfil, tu historial y tus entrenamientos?
              </p>
              <button
                type="button"
                onClick={() => {
                  onDeleteProfile();
                  setConfirmDelete(false);
                }}
                className="rounded-lg bg-[var(--accent-2)] px-4 py-2 font-semibold text-white"
              >
                Sí, borrar todo
              </button>
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="rounded-lg bg-[var(--surface-alt)] px-4 py-2 font-semibold"
              >
                Cancelar
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="font-semibold text-[var(--accent-2)] underline"
            >
              Borrar mi perfil y mis datos
            </button>
          )}
        </section>
      )}
    </div>
  );
}

function parseNum(v: string): number | null {
  const n = Number(v.replace(",", "."));
  return v.trim() === "" || Number.isNaN(n) ? null : n;
}

// Condiciones de salud del formulario: se guardan como claves
// coma-separadas y, si escribió otra, "otra: <texto>".
const CONDITION_OPTIONS = [
  { key: "diabetes", label: "Diabetes" },
  { key: "hipertension", label: "Hipertensión" },
  { key: "colesterol", label: "Colesterol alto" },
  { key: "gastritis", label: "Gastritis o reflujo" },
  { key: "renal", label: "Enfermedad renal" },
] as const;

function parseConditions(raw: string | null | undefined): {
  keys: string[];
  other: string;
} {
  const keys: string[] = [];
  let other = "";
  if (raw) {
    for (const part of raw.split(",")) {
      const p = part.trim();
      if (p.toLowerCase().startsWith("otra:")) other = p.slice(5).trim();
      else if (p) keys.push(p);
    }
  }
  return { keys, other };
}

function joinConditions(keys: string[], other: string): string | null {
  const parts = [...keys];
  if (other.trim()) parts.push(`otra: ${other.trim()}`);
  return parts.length > 0 ? parts.join(", ") : null;
}

function ProfileForm({
  profile,
  onSave,
  onSaved,
}: {
  profile: Profile | null;
  onSave: (args: SaveProfileArgs) => void;
  onSaved: () => void;
}) {
  const [name, setName] = useState(profile?.name ?? "");
  const [sex, setSex] = useState<Profile["sex"]>(profile?.sex ?? "masculino");
  const [age, setAge] = useState(profile ? String(profile.age) : "");
  const [weight, setWeight] = useState(profile ? String(profile.weightKg) : "");
  const [height, setHeight] = useState(profile ? String(profile.heightCm) : "");
  const [waist, setWaist] = useState(profile?.waistCm != null ? String(profile.waistCm) : "");
  const [neck, setNeck] = useState(profile?.neckCm != null ? String(profile.neckCm) : "");
  const [hip, setHip] = useState(profile?.hipCm != null ? String(profile.hipCm) : "");
  const [goal, setGoal] = useState<Profile["goal"]>(profile?.goal ?? "bajar_grasa");
  const [level, setLevel] = useState<Profile["level"]>(normalizeLevel(profile?.level));
  const [place, setPlace] = useState<Profile["place"]>(profile?.place ?? "gym");
  const [homeEq, setHomeEq] = useState<NonNullable<Profile["homeEquipment"]>>(
    profile?.homeEquipment ?? "ninguno",
  );
  const [days, setDays] = useState(profile?.daysPerWeek ?? 3);
  const [error, setError] = useState<string | null>(null);
  const [error2, setError2] = useState<string | null>(null);
  // Datos que completan la dieta (opcionales).
  const parsedCond = parseConditions(profile?.conditions);
  const [allergies, setAllergies] = useState(profile?.allergies ?? "");
  const [condKeys, setCondKeys] = useState<string[]>(parsedCond.keys);
  const [condOther, setCondOther] = useState(parsedCond.other);
  const [medications, setMedications] = useState(profile?.medications ?? "");
  const [dislikes, setDislikes] = useState(profile?.dislikes ?? "");
  const [budget, setBudget] = useState<"economico" | "normal" | "sin_limite">(
    profile?.budget ?? "normal",
  );
  const [mealsPerDay, setMealsPerDay] = useState(profile?.mealsPerDay ?? 5);

  // Paso 1: solo lo indispensable. Al guardar, la rutina y la
  // dieta ya se arman; lo del paso 2 que ya tenga guardado se
  // conserva tal cual.
  function submitStep1(e: FormEvent) {
    e.preventDefault();
    const ageN = parseNum(age);
    const weightN = parseNum(weight);
    const heightN = parseNum(height);
    if (name.trim() === "") return setError("Escribe tu nombre.");
    if (ageN == null || ageN < 10 || ageN > 100)
      return setError("La edad debe estar entre 10 y 100 años.");
    if (weightN == null || weightN < 25 || weightN > 350)
      return setError("El peso debe estar entre 25 y 350 kg.");
    if (heightN == null || heightN < 100 || heightN > 250)
      return setError("La estatura debe estar entre 100 y 250 cm.");
    setError(null);
    onSave(
      step1SaveArgs(
        profile,
        {
          name: name.trim(),
          sex,
          age: Math.round(ageN),
          weightKg: weightN,
          heightCm: heightN,
          goal,
          level,
          place,
          homeEquipment: place === "gym" ? null : homeEq,
          daysPerWeek: days,
        },
        localDateKey(new Date()),
      ),
    );
    onSaved();
  }

  // Paso 2: afina la dieta. Solo se valida el rango de las medidas
  // con cinta cuando se escriben; todo lo demás es opcional. Guarda
  // sobre el perfil sin tocar nada del paso 1.
  function submitStep2(e: FormEvent) {
    e.preventDefault();
    if (!profile) return;
    const waistN = parseNum(waist);
    const neckN = parseNum(neck);
    const hipN = parseNum(hip);
    if (waistN != null && (waistN < 40 || waistN > 250))
      return setError2("La cintura debe estar entre 40 y 250 cm.");
    if (neckN != null && (neckN < 20 || neckN > 80))
      return setError2("El cuello debe estar entre 20 y 80 cm.");
    if (hipN != null && (hipN < 50 || hipN > 250))
      return setError2("La cadera debe estar entre 50 y 250 cm.");
    setError2(null);
    const textOrNull = (v: string) =>
      v.trim() === "" ? null : v.trim().slice(0, 200);
    onSave(
      step2SaveArgs(
        profile,
        {
          waistCm: waistN,
          neckCm: neckN,
          hipCm: hipN,
          allergies: textOrNull(allergies),
          conditions: joinConditions(condKeys, condOther),
          medications: textOrNull(medications),
          dislikes: textOrNull(dislikes),
          budget,
          mealsPerDay,
        },
        localDateKey(new Date()),
      ),
    );
    onSaved();
  }

  return (
    <section aria-label="Formulario de evaluación">
      <SectionTitle>{profile ? "Actualizar mi evaluación" : "Tu evaluación"}</SectionTitle>
      <p className="mt-1 max-w-prose text-[var(--dim)]">
        Paso 1: lo básico para empezar. Con estos datos sacamos tu IMC y tus calorías, y armamos tu rutina y tu dieta. Tus datos se guardan en tu cuenta y en este teléfono, para usar la app aunque no tengas internet.
      </p>
      <form onSubmit={submitStep1} className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field label="Nombre">
          <input
            {...FIELDS.saveProfile.name}
            className={inputCls}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Tu nombre"
            autoComplete="name"
          />
        </Field>
        <Field label="Sexo">
          <select
            className={inputCls}
            value={sex}
            onChange={(e) => setSex(e.target.value as Profile["sex"])}
          >
            <option value="masculino">Masculino</option>
            <option value="femenino">Femenino</option>
          </select>
        </Field>
        <Field label="Edad (años)">
          <input
            {...FIELDS.saveProfile.age}
            className={inputCls}
            inputMode="numeric"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="35"
          />
        </Field>
        <Field label="Peso (kg)">
          <input
            {...FIELDS.saveProfile.weightKg}
            className={inputCls}
            inputMode="decimal"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="82.5"
          />
        </Field>
        <Field label="Estatura (cm)">
          <input
            {...FIELDS.saveProfile.heightCm}
            className={inputCls}
            inputMode="decimal"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="175"
          />
        </Field>
        <Field label="¿Cuál es tu objetivo?">
          <select
            className={inputCls}
            value={goal}
            onChange={(e) => setGoal(e.target.value as Profile["goal"])}
          >
            <option value="bajar_grasa">Bajar de peso</option>
            <option value="subir_peso">Subir de peso</option>
            <option value="ganar_musculo">Ganar músculo</option>
            <option value="mantenerse">Mantenerme en forma</option>
            <option value="diabetes">Controlar mi diabetes</option>
            <option value="gastrointestinal">Cuidar mi digestión</option>
          </select>
        </Field>
        <Field label="Tu nivel">
          <select
            className={inputCls}
            value={level}
            onChange={(e) => setLevel(e.target.value as Profile["level"])}
          >
            {LEVEL_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label} — {o.desc}
              </option>
            ))}
          </select>
        </Field>
        <Field label="¿Dónde vas a entrenar?">
          <select
            className={inputCls}
            value={place}
            onChange={(e) => setPlace(e.target.value as Profile["place"])}
          >
            <option value="gym">En el gym</option>
            <option value="casa">En casa</option>
            <option value="ambos">Gym y casa</option>
          </select>
        </Field>
        {place !== "gym" && (
          <Field label="¿Qué tienes en casa?">
            <select
              className={inputCls}
              value={homeEq}
              onChange={(e) =>
                setHomeEq(e.target.value as NonNullable<Profile["homeEquipment"]>)
              }
            >
              <option value="ninguno">Nada, solo mi peso corporal</option>
              <option value="mancuernas">Mancuernas</option>
              <option value="bandas">Bandas elásticas</option>
              <option value="mancuernas_bandas">Mancuernas y bandas</option>
              <option value="pesa_rusa">Pesa rusa</option>
            </select>
          </Field>
        )}
        <Field label="¿Cuántos días por semana puedes entrenar?">
          <select
            className={inputCls}
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
          >
            {[1, 2, 3, 4, 5, 6].map((d) => (
              <option key={d} value={d}>
                {d} {d === 1 ? "día" : "días"}
              </option>
            ))}
          </select>
        </Field>
        {error && (
          <p role="alert" className="font-semibold text-[var(--accent-2)] sm:col-span-2">
            {error}
          </p>
        )}
        <div className="sm:col-span-2">
          <button
            type="submit"
            className="font-display w-full rounded-lg bg-[var(--accent)] py-3 text-2xl font-bold tracking-wide text-[#16181d] uppercase"
          >
            {profile ? "Guardar y recalcular" : "Calcular y crear mi rutina"}
          </button>
        </div>
      </form>
      {/* Paso 2 (opcional): afina la dieta. Solo se muestra cuando ya
      hay perfil (después de guardar el paso 1): el paso 2 guarda
      sobre ese perfil sin tocar nada del paso 1. */}
      {profile && (
        <div id="paso-2-dieta" className="mt-8">
          <p className="font-display text-xl font-semibold tracking-wide uppercase">
            Completa tu dieta (opcional)
          </p>
          <p className="mt-1 text-sm text-[var(--dim)]">
            Con esto, tu dieta quita lo que no puedes o no quieres comer, te da consejos según tu salud y se ajusta a tu presupuesto y a cuántas veces comes al día. Las medidas con cinta son opcionales, pero sin ellas no se calcula tu % de grasa. Si lo dejas en blanco, tu dieta se arma igual.
          </p>
          <form onSubmit={submitStep2} className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field label="Cintura (cm, opcional)" hint="A la altura del ombligo, sin apretar la cinta.">
          <input
            {...FIELDS.saveProfile.waistCm}
            className={inputCls}
            inputMode="decimal"
            value={waist}
            onChange={(e) => setWaist(e.target.value)}
            placeholder="90"
          />
        </Field>
        <Field label="Cuello (cm, opcional)" hint="Justo debajo de la nuez de Adán.">
          <input
            {...FIELDS.saveProfile.neckCm}
            className={inputCls}
            inputMode="decimal"
            value={neck}
            onChange={(e) => setNeck(e.target.value)}
            placeholder="38"
          />
        </Field>
        <Field
          label="Cadera (cm, opcional)"
          hint={sex === "femenino" ? "Para tu % de grasa: mídela en la parte más ancha." : "En hombres no se usa para el % de grasa."}
        >
          <input
            {...FIELDS.saveProfile.hipCm}
            className={inputCls}
            inputMode="decimal"
            value={hip}
            onChange={(e) => setHip(e.target.value)}
            placeholder="100"
          />
        </Field>
        <Field
          label="Alergias o intolerancias (opcional)"
          hint="Tu dieta quita esos alimentos del menú."
        >
          <input
            className={inputCls}
            value={allergies}
            maxLength={200}
            onChange={(e) => setAllergies(e.target.value)}
            placeholder="Ej. nuez, lactosa, gluten"
          />
        </Field>
        <Field label="¿Tienes alguna condición de salud? (opcional)">
          <div className="flex flex-col gap-2 pt-1">
            {CONDITION_OPTIONS.map((c) => (
              <label key={c.key} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={condKeys.includes(c.key)}
                  onChange={(e) =>
                    setCondKeys(
                      e.target.checked
                        ? [...condKeys, c.key]
                        : condKeys.filter((k) => k !== c.key),
                    )
                  }
                />
                {c.label}
              </label>
            ))}
            <input
              className={inputCls}
              value={condOther}
              maxLength={100}
              onChange={(e) => setCondOther(e.target.value)}
              placeholder="Otra condición (opcional)"
            />
          </div>
        </Field>
        <Field
          label="Medicamentos que tomas (opcional)"
          hint="Tu dieta no cambia por esto, pero tu médico debe saberlo."
        >
          <input
            className={inputCls}
            value={medications}
            maxLength={200}
            onChange={(e) => setMedications(e.target.value)}
            placeholder="Ej. metformina"
          />
        </Field>
        <Field
          label="Alimentos que no te gustan o no comes (opcional)"
          hint="La dieta quita esos alimentos del menú."
        >
          <input
            className={inputCls}
            value={dislikes}
            maxLength={200}
            onChange={(e) => setDislikes(e.target.value)}
            placeholder="Ej. aguacate, frijoles"
          />
        </Field>
        <Field label="¿Cuál es tu presupuesto para comer?">
          <select
            className={inputCls}
            value={budget}
            onChange={(e) =>
              setBudget(e.target.value as "economico" | "normal" | "sin_limite")
            }
          >
            <option value="economico">Económico (proteínas baratas primero)</option>
            <option value="normal">Normal</option>
            <option value="sin_limite">Sin límite</option>
          </select>
        </Field>
        <Field label="¿Cuántas comidas haces al día?">
          <select
            className={inputCls}
            value={mealsPerDay}
            onChange={(e) => setMealsPerDay(Number(e.target.value))}
          >
            <option value={5}>5 comidas (con 2 colaciones)</option>
            <option value={4}>4 comidas (con 1 colación)</option>
            <option value={3}>3 comidas (sin colaciones)</option>
          </select>
        </Field>
        {error2 && (
          <p role="alert" className="font-semibold text-[var(--accent-2)] sm:col-span-2">
            {error2}
          </p>
        )}
        <div className="sm:col-span-2">
          <button
            type="submit"
            className="font-display w-full rounded-lg bg-[var(--accent)] py-3 text-2xl font-bold tracking-wide text-[#16181d] uppercase"
          >
            Guardar y afinar mi dieta
          </button>
        </div>
          </form>
        </div>
      )}
    </section>
  );
}

/* ------------------------------ Ejercicios ------------------------------- */

const GROUPS: ("Todos" | MuscleGroup)[] = [
  "Todos",
  "Piernas",
  "Glúteos",
  "Pecho",
  "Espalda",
  "Hombros",
  "Brazos",
  "Abdomen",
];

function EjerciciosView({ token }: { token?: string }) {
  const [placeFilter, setPlaceFilter] = useState<"todos" | "gym" | "casa">("todos");
  const [group, setGroup] = useState<(typeof GROUPS)[number]>("Todos");
  const [purpose, setPurpose] = useState<Purpose | "todos">("todos");

  const filtered = useMemo(
    () =>
      EXERCISES.filter((e) => {
        if (e.discipline) return false;
        if (placeFilter === "gym" && e.place === "casa") return false;
        if (placeFilter === "gym" && e.place !== "gym" && e.place !== "ambos") return false;
        if (placeFilter === "casa" && e.place === "gym") return false;
        if (group !== "Todos" && e.group !== group) return false;
        if (purpose !== "todos" && !purposesOf(e).includes(purpose)) return false;
        return true;
      }),
    [placeFilter, group, purpose],
  );

  return (
    <div className="space-y-5 pt-2">
      <div>
        <SectionTitle>Hombres</SectionTitle>
        <p className="mt-1 text-[var(--dim)]">
          El catálogo general de ejercicios, con tu guía Marco: cada ejercicio con su propósito, los pasos de la técnica, su temporizador y el error más común; y con video real, que se ve aquí mismo, sin salir de la app: guardado en la app (sin internet) cuando hay grabación con licencia libre y desde YouTube en los demás. Filtra por propósito, por dónde entrenas o por grupo muscular.
        </p>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por propósito">
        <button
          type="button"
          aria-pressed={purpose === "todos"}
          onClick={() => setPurpose("todos")}
          className={`rounded-full px-4 py-1.5 font-semibold ${
            purpose === "todos"
              ? "bg-[var(--text)] text-[var(--bg)]"
              : "bg-[var(--surface-alt)]"
          }`}
        >
          Todos los propósitos
        </button>
        {PURPOSE_ORDER.map((p) => (
          <button
            key={p}
            type="button"
            aria-pressed={purpose === p}
            onClick={() => setPurpose(p)}
            className={`rounded-full px-4 py-1.5 font-semibold ${
              purpose === p
                ? "bg-[var(--text)] text-[var(--bg)]"
                : "bg-[var(--surface-alt)]"
            }`}
          >
            {PURPOSE_LABELS[p]}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por lugar">
        {(
          [
            ["todos", "Todos"],
            ["gym", "Gym"],
            ["casa", "Casa"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={placeFilter === id}
            onClick={() => setPlaceFilter(id)}
            className={`rounded-full px-4 py-1.5 font-semibold ${
              placeFilter === id
                ? "bg-[var(--text)] text-[var(--bg)]"
                : "bg-[var(--surface-alt)]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por grupo muscular">
        {GROUPS.map((g) => (
          <button
            key={g}
            type="button"
            aria-pressed={group === g}
            onClick={() => setGroup(g)}
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              group === g
                ? "bg-[var(--accent)] text-[#16181d]"
                : "bg-[var(--surface-alt)]"
            }`}
          >
            {g}
          </button>
        ))}
      </div>
      <WarmupView
        groups={EXERCISES.filter((e) => !e.discipline).map((e) => e.group)}
        token={token}
      />
      <div>
        {filtered.map((e) => (
          <div key={e.id} className="border-b border-[var(--border)]">
            <ExerciseRow exercise={e} token={token} />
            <p className="-mt-2 pb-1 text-xs text-[var(--dim)]">
              {e.group} ·{" "}
              {e.place === "gym" ? "Gym" : e.place === "casa" ? "Casa" : "Gym y casa"} ·{" "}
              {e.equipment.map((eq) => EQUIPMENT_LABELS[eq]).join(" + ")}
              {purposesOf(e).length > 0 &&
                ` · ${purposesOf(e)
                  .map((p) => PURPOSE_LABELS[p])
                  .join(", ")}`}
            </p>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="py-6 text-[var(--dim)]">
            No hay ejercicios con ese filtro todavía.
          </p>
        )}
      </div>
    </div>
  );
}

/* ------------------------------- Progreso -------------------------------- */

function ProgresoView({
  token,
  evaluations,
  logs,
  badges,
  hasProfile,
  profile,
  level,
  onDeleteEvaluation,
  goEval,
  goRutina,
  goCalendario,
}: {
  token?: string;
  evaluations: LocalState["evaluations"];
  logs: LocalWorkoutLog[];
  badges: Badge[];
  hasProfile: boolean;
  profile: LocalProfile | null;
  level: Profile["level"] | null;
  onDeleteEvaluation: (id: number) => void;
  goEval: () => void;
  goRutina: () => void;
  goCalendario: () => void;
}) {

  if (!hasProfile) {
    return (
      <div className="space-y-4 pt-6">
        <SectionTitle>Progreso</SectionTitle>
        <p className="max-w-prose text-[var(--dim)]">
          Aquí ves cómo cambia tu peso con cada evaluación, y cuántas rutinas terminas por semana. Primero haz tu evaluación.
        </p>
        <button
          type="button"
          onClick={goEval}
          className="font-display rounded-lg bg-[var(--accent)] px-6 py-3 text-2xl font-bold tracking-wide text-[#16181d] uppercase"
        >
          Hacer mi evaluación
        </button>
      </div>
    );
  }

  const first = evaluations[0];
  const last = evaluations[evaluations.length - 1];
  const weightDelta =
    first && last && evaluations.length > 1
      ? Math.round((last.weightKg - first.weightKg) * 10) / 10
      : null;

  return (
    <div className="space-y-8 pt-2">
      <section aria-label="Gráfica de progreso">
        <SectionTitle>Tu progreso</SectionTitle>
        <div className="mt-3 flex flex-wrap gap-2 text-sm">
          {level && (
            <span className="rounded-full bg-[var(--surface-alt)] px-3 py-1">
              Tu nivel: <strong>{LEVEL_LABELS[level]}</strong>{" "}
              <button
                type="button"
                onClick={goRutina}
                className="font-semibold underline"
              >
                Cambiar
              </button>
            </span>
          )}
          <span className="rounded-full bg-[var(--surface-alt)] px-3 py-1">
            Entrenamientos completados: <strong>{logs.length}</strong>
          </span>
          {weightDelta != null && (
            <span className="rounded-full bg-[var(--surface-alt)] px-3 py-1">
              Cambio de peso:{" "}
              <strong>
                {weightDelta > 0 ? "+" : ""}
                {weightDelta} kg
              </strong>{" "}
              desde tu primera evaluación
            </span>
          )}
          <span className="rounded-full bg-[var(--surface-alt)] px-3 py-1">
            Evaluaciones guardadas: <strong>{evaluations.length}</strong>
          </span>
          <span className="rounded-full bg-[var(--surface-alt)] px-3 py-1">
            Insignias ganadas: <strong>{badges.length}</strong>
          </span>
        </div>
        <button
          type="button"
          onClick={goCalendario}
          className="font-display mt-3 w-full rounded-lg bg-[var(--surface-alt)] py-3 text-2xl font-bold tracking-wide uppercase"
        >
          Calendario
        </button>
        {/* Gráfica de avances: línea del peso en el tiempo y barras
        de rutinas terminadas por semana, dibujadas con SVG propio.
        Se actualiza sola con cada evaluación nueva o rutina marcada,
        porque se alimenta del estado local de la cuenta. */}
        <ProgressChart evaluations={evaluations} logs={logs} />
      </section>

      {token && <BodyMeasuresSection token={token} />}

      {token && <ChallengesSection token={token} />}

      {/* Mis insignias: una por cada meta diaria cumplida, con su
      fecha. Se guardan en tu cuenta, así no se pierden. */}
      <section aria-label="Mis insignias">
        <h3 className="font-display text-2xl font-semibold tracking-wide uppercase">
          Mis insignias
        </h3>
        <p className="mt-1 text-[var(--dim)]">
          Ganas una insignia cada día que cumples una meta: entrenar, seguir
          tu dieta o tomar toda tu agua.
        </p>
        <div className="mt-2 divide-y divide-[var(--border)]">
          {sortBadgesDesc(badges).map((b) => (
            <p key={b.id} className="py-2.5">
              <span className="font-semibold">
                {BADGE_INFO[b.kind].symbol} {BADGE_INFO[b.kind].title}
              </span>{" "}
              <span className="text-[var(--dim)]">
                · {fmtDate(b.date)} — {BADGE_INFO[b.kind].text}
              </span>
            </p>
          ))}
          {badges.length === 0 && (
            <p className="py-4 text-[var(--dim)]">
              Aún no tienes insignias. Termina tu rutina, sigue tu dieta o
              toma toda tu agua de un día y ganas una.
            </p>
          )}
        </div>
      </section>

      <section aria-label="Historial de evaluaciones">
        <h3 className="font-display text-2xl font-semibold tracking-wide uppercase">
          Historial de evaluaciones
        </h3>
        <div className="mt-2 divide-y divide-[var(--border)]">
          {[...evaluations].reverse().map((e) => (
            <div key={e.id} className="flex items-center gap-3 py-3">
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{fmtDate(e.date)}</p>
                <p className="text-sm text-[var(--dim)]">
                  {e.weightKg} kg · IMC {e.bmi}
                  {e.bodyFatPct != null ? ` · Grasa ${e.bodyFatPct}%` : ""} ·{" "}
                  {e.targetCalories} kcal · {e.proteinG} g proteína
                </p>
              </div>
              <button
                type="button"
                aria-label={`Borrar evaluación del ${fmtDate(e.date)}`}
                onClick={() => onDeleteEvaluation(e.id)}
                className="shrink-0 rounded-lg bg-[var(--surface-alt)] px-3 py-1.5 text-sm font-semibold"
              >
                Borrar
              </button>
            </div>
          ))}
          {evaluations.length === 0 && (
            <p className="py-4 text-[var(--dim)]">Aún no hay evaluaciones guardadas.</p>
          )}
        </div>
      </section>

      <section aria-label="Entrenamientos completados">
        <h3 className="font-display text-2xl font-semibold tracking-wide uppercase">
          Entrenamientos completados
        </h3>
        <div className="mt-2 divide-y divide-[var(--border)]">
          {logs.slice(0, 12).map((l) => (
            <p key={l.id} className="py-2.5">
              <span className="font-semibold">{fmtDate(l.date)}</span>{" "}
              <span className="text-[var(--dim)]">
                · {l.dayLabel} — {l.focus}
              </span>
            </p>
          ))}
          {logs.length === 0 && (
            <p className="py-4 text-[var(--dim)]">
              Aún no marcas ningún entrenamiento. En «Hoy» puedes marcar el de hoy cuando lo termines.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
