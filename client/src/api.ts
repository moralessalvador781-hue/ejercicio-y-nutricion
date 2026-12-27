// Cliente de acciones del standalone — sustituye al RPC de
// @hatch/space-sdk. Misma superficie que usaba la app en Muse:
// `api.nombreDeLaAccion(args)` hace POST /actions {action, args} al
// servidor Node y devuelve la respuesta JSON; si el servidor responde
// con {error}, se lanza un Error con ese mensaje (la página lo muestra
// junto al control, igual que antes).

type AnyArgs = Record<string, unknown>;
type AnyResult = Record<string, unknown>;

// Entrenadores (0025): rutina plantilla asignada, cliente con su
// avance y mensaje del hilo entrenador–cliente.
export interface TrainerRoutineExerciseOut {
  exerciseId: string;
  name: string;
  sets: number;
  reps: string;
  restSeconds: number;
  suggestedWeightKg: number | null;
  notes: string;
  prescription: string;
}
export interface TrainerRoutineOut {
  id: number;
  assignmentId: number | null;
  trainerId: number;
  name: string;
  focus: string;
  weekday: number | null;
  dayLabel: string;
  warmup: string;
  notes: string;
  exercises: TrainerRoutineExerciseOut[];
  exerciseCount: number;
  updatedAt: string;
}
export interface TrainerClientOut {
  accountId: number;
  userCode: string;
  username: string;
  name: string;
  paid: boolean;
  paymentStatus: string;
  paidUntil: string | null;
  amountDue: number;
  linkedAt: string;
  assignedRoutineIds: number[];
  unreadMessages: number;
  progress: {
    name: string;
    age: number | null;
    sex: string | null;
    goal: string;
    weightKg: number | null;
    heightCm: number | null;
    streak: number;
    bestStreak: number;
    workoutsLast30: number;
    lastWorkoutDate: string | null;
    stepsToday: number;
    stepsHistory: { date: string; steps: number }[];
    caloriesToday: number;
    latestMeasures: Record<string, { value: number; date: string }>;
    weightHistory: { date: string; weightKg: number }[];
    completions: { date: string; routineId: number | null }[];
  } | null;
}
export interface TrainerMessageOut {
  id: number;
  senderRole: string;
  mine: boolean;
  text: string;
  createdAt: string;
}

export interface ActionResults {
  getState: {
    profile: AnyResult | null;
    metrics: AnyResult | null;
    evaluations: AnyResult[];
    workoutLogs: AnyResult[];
    badges: AnyResult[];
  };
  getSession: {
    username: string | null;
    membership: AnyResult | null;
    newUserOffer?: boolean;
  };
  getPublicPricing: {
    newUserOffer: boolean;
    regularPriceMxn: number;
    newUserPriceMxn: number;
  };
  getNewUserOffer: { newUserOffer: boolean };
  setNewUserOffer: { newUserOffer: boolean };
  getFoodLog: {
    entries: AnyResult[];
    dayCalories: number;
    dayProteinG: number;
    targetProteinG: number | null;
    targetCalories: number | null;
  };
  estimateFood: {
    estimate: {
      dish: string;
      items: {
        name: string;
        grams: number;
        measure: string;
        kcal: number;
        proteinG: number | null;
        carbsG: number | null;
        fatG: number | null;
        estimated: boolean;
        gramsByUser: boolean;
      }[];
      calories: number;
      proteinG: number | null;
      carbsG: number | null;
      fatG: number | null;
      notes: string;
      cached: boolean;
    };
    cached: boolean;
  };
  analyzeFood: {
    entry: AnyResult;
    note: string;
    dayCalories: number;
    dayProteinG: number;
    items?: {
      name: string;
      grams: number;
      measure: string;
      kcal: number;
      proteinG: number | null;
      carbsG: number | null;
      fatG: number | null;
      estimated: boolean;
      gramsByUser: boolean;
    }[];
  };
  getMySuggestions: { suggestions: AnyResult[] };
  listPendingSuggestions: { pending: AnyResult[] };
  heartbeat: { ok: boolean };
  listConnectedUsers: {
    connected: { username: string; connectedSince: string; lastSeen: string | null }[];
  };
  listPendingDepositPayments: {
    pending: {
      kind: "guest" | "member";
      email: string;
      username: string;
      paymentStatus: string;
      paymentMethod: string;
      paymentReference: string;
      paymentAmount: number | null;
      payerName: string;
      paymentReportedAt: string | null;
      trialEndsAt: string | null;
      activeUntil: string | null;
      expectedPriceMxn: number;
    }[];
  };
  giftCoffeeMonth: {
    gifted: boolean;
    kind: string;
    who: string;
    days: number;
    activeUntil: string | null;
    emailSent: boolean;
    code?: string;
  };
  listGyms: {
    gyms: {
      id: number;
      name: string;
      code: string;
      ownerUsername: string;
      status: string;
      paymentStatus: string;
      paymentMethod: string;
      paymentReference: string;
      paymentDetail: string;
      paymentAmount: number | null;
      activeUntil: string | null;
      createdAt: string;
      memberCount: number;
      members: {
        userCode: string;
        username: string;
        email: string;
        firstName: string;
        lastName: string;
        activeUntil: string | null;
        paid: boolean;
      }[];
    }[];
  };
  getMyGymOwnerStatus: {
    isGymOwner: boolean;
    gym: {
      id: number;
      name: string;
      code: string;
      status: string;
      paymentStatus: string;
      activeUntil: string | null;
    } | null;
  };
  setGymOwner: { gymId: number; ownerUsername: string };
  listMyGymMembers: {
    gym: {
      id: number;
      name: string;
      code: string;
      status: string;
      paymentStatus: string;
      activeUntil: string | null;
    };
    members: {
      accountId: number;
      userCode: string;
      firstName: string;
      lastName: string;
      username: string;
      paid: boolean;
      paidUntil: string | null;
      accessActive: boolean;
      accessUntil: string | null;
      createdAt: string;
    }[];
  };
  addGymMember: {
    accountId: number;
    userCode: string;
    firstName: string;
    lastName: string;
    username: string;
    password: string;
  };
  setGymMemberPaid: {
    ok: boolean;
    accountId: number;
    paid: boolean;
    paidUntil: string | null;
  };
  resetGymMemberPassword: {
    accountId: number;
    username: string;
    password: string;
  };
  createGym: {
    gym: {
      id: number;
      name: string;
      code: string;
      status: string;
      paymentStatus: string;
      activeUntil: string | null;
      createdAt: string;
      memberCount: number;
      members: unknown[];
    };
  };
  setGymStatus: { ok: boolean; status: string };
  confirmGymPayment: {
    confirmed: boolean;
    gymId: number;
    name: string;
    activeUntil: string;
  };
  regenerateGymCode: { ok: boolean; code: string };
  listIndividualUsers: {
    users: {
      userCode: string;
      username: string;
      email: string;
      kind: "miembro" | "invitado";
      pago: "pagado" | "no pagado" | "gratis";
      activeUntil: string | null;
      createdAt: string;
      gymName: string | null;
      membershipMonth: number | null;
    }[];
    newUserOffer: boolean;
  };
  joinGym: { guest: AnyResult };
  linkGymCode: { membership: AnyResult };
  requestCardPayment: { membership: AnyResult; clientSecret?: string };
  requestGuestCardPayment: { guest: AnyResult; clientSecret?: string };
  requestPublicCardPayment: { clientSecret?: string; message?: string };
  createAccountAfterPayment: { token: string; username: string; membership: AnyResult };
  createAccountInTrial: { token: string; username: string; membership: AnyResult };
  getStripePublishableKey: { publishableKey: string | null };
  getVapidPublicKey: { publicKey: string | null };
  getPushMealTimes: {
    breakfastTime: string;
    lunchTime: string;
    dinnerTime: string;
  };
  savePushSubscription: { ok: boolean };
  syncPushSubscription: { ok: boolean };
  deletePushSubscription: { ok: boolean };
  getRoutineEmailOpt: { hasEmail: boolean; optedOut: boolean };
  setRoutineEmailOpt: { ok: boolean };
  getDeliveryPrefs: {
    hasEmail: boolean;
    email: string;
    whatsappReady: boolean;
    whatsappNumber: string;
    receiveApp: boolean;
    receiveEmail: boolean;
    receiveWhatsapp: boolean;
  };
  setDeliveryPrefs: {
    ok: boolean;
    whatsappReady: boolean;
    whatsappNumber: string;
    receiveApp: boolean;
    receiveEmail: boolean;
    receiveWhatsapp: boolean;
  };
  markReminderShown: { claimed: boolean };
  nutritionistStatus: { configured: boolean };
  askNutritionist: {
    configured: boolean;
    medical: boolean;
    answer: string | null;
  };
  askChef: {
    configured: boolean;
    guide: {
      prepMinutes: number;
      cookMinutes: number;
      tip: string;
      steps: string[];
    } | null;
  };
  scheduleChefReady: { ok: boolean; id: number | null };
  cancelChefReady: { ok: boolean; cancelled: number };
  registerNutritionist: { token: string; username: string; message: string };
  getMyNutritionistStatus: {
    applied: boolean;
    name?: string;
    email?: string;
    cedula?: string;
    cedulaStatus?: string;
    cedulaDetail?: string;
    status?: string;
    code?: string | null;
    createdAt?: string;
    freeForever?: boolean;
    hasLetterhead?: boolean;
    letterhead?: string | null;
  };
  listNutritionistApplications: {
    nutritionists: {
      id: number;
      username: string;
      name: string;
      email: string;
      cedula: string;
      cedulaStatus: string;
      cedulaDetail: string;
      cedulaAttempts: number;
      cedulaCheckedAt: string | null;
      status: string;
      code: string | null;
      createdAt: string;
      freeForever: boolean;
      hasLetterhead: boolean;
      patients: {
        accountId: number;
        username: string;
        name: string;
        paymentStatus: string;
        paidUntil: string | null;
        paid: boolean;
        amountDue: number;
        linkedAt: string;
      }[];
      patientsPaid: number;
      patientsOverdue: number;
      monthlyTotal: number;
    }[];
  };
  retryCedulaCheck: { cedulaStatus: string; cedulaDetail: string };
  verifyCedulaManual: { cedulaStatus: string };
  approveNutritionist: { ok: boolean; code: string };
  rejectNutritionist: { ok: boolean };
  setNutritionistStatus: { ok: boolean; status: string };
  regenerateNutritionistCode: { ok: boolean; code: string };
  confirmNutritionistPatientPayment: {
    ok: boolean;
    paidUntil: string;
    amountMxn: number;
  };
  setNutritionistFreeForever: { ok: boolean; freeForever: boolean };
  setNutritionistLetterhead: { ok: boolean; hasLetterhead: boolean };
  savePatientNotes: { ok: boolean };
  joinNutritionist: { guest: AnyResult };
  loginWithQrCode: {
    token: string;
    username: string;
    membership: AnyResult;
  };
  regeneratePatientQrCode: { username: string; code: string };
  linkNutritionistCode: { nutritionistName: string; code: string | null };
  unlinkNutritionist: { ok: boolean };
  getMyNutritionist: {
    links: {
      nutritionistId: number;
      name: string;
      code: string;
      dietSource: string;
      hasDoctorDiet: boolean;
      paymentActive: boolean;
      linkedAt: string;
    }[];
  };
  setDietSource: { ok: boolean; dietSource: string };
  getDoctorDiet: {
    diet: AnyResult | null;
    nutritionistName: string | null;
    dietSource: string;
    hasDoctorDiet: boolean;
    letterhead: string | null;
    qr: { username: string; code: string } | null;
  };
  getCustomPlates: {
    plates: {
      mealName: string;
      name: string;
      items: AnyResult[];
      calories: number;
      proteinG: number;
      updatedAt: string;
    }[];
  };
  saveCustomPlate: { ok: boolean; plate: AnyResult };
  deleteCustomPlate: { ok: boolean };
  listMyPatients: {
    nutritionist: {
      id: number;
      name: string;
      code: string | null;
      freeForever: boolean;
      hasLetterhead: boolean;
    };
    patients: AnyResult[];
    monthlyTotal: number;
    priceMxn: number;
    paidCount: number;
    overdueCount: number;
  };
  getPatientFollowup: {
    patient: AnyResult;
    dietSource: string;
    linkedAt: string;
    paymentStatus: string;
    paidUntil: string | null;
    notes: string;
    evaluations: AnyResult[];
    workouts: AnyResult[];
    foodLogs: AnyResult[];
    doctorDiet: AnyResult | null;
  };
  saveDoctorDiet: {
    ok: boolean;
    dietId: number;
    qr: { username: string; code: string };
  };
  getDoctorDietForPatient: {
    diet: AnyResult | null;
    letterhead: string | null;
    qr: { username: string; code: string } | null;
  };
  // Mejoras tipo Fition (0022): pesos por serie, medidas del
  // cuerpo, macros del día y registro rápido de comidas.
  getSetLogs: {
    sets: {
      id: number;
      exerciseId: string;
      exerciseName: string;
      setIndex: number;
      weightKg: number;
      reps: number;
      done: boolean;
    }[];
    lastTime: Record<
      string,
      {
        date: string;
        sets: { setIndex: number; weightKg: number; reps: number }[];
      }
    >;
    volumeKg: number;
  };
  saveSetLog: {
    set: {
      id: number;
      exerciseId: string;
      setIndex: number;
      weightKg: number;
      reps: number;
      done: boolean;
    } | null;
    volumeKg: number;
  };
  deleteSetLog: { ok: boolean };
  getBodyMeasures: {
    measures: { date: string; measure: string; value: number }[];
    goals: Record<string, number>;
  };
  saveBodyMeasures: {
    measures: { date: string; measure: string; value: number }[];
    goals: Record<string, number>;
  };
  getDayMacros: {
    entries: AnyResult[];
    consumed: {
      calories: number;
      proteinG: number;
      carbsG: number;
      fatG: number;
    };
    target: {
      calories: number | null;
      proteinG: number | null;
      carbsG: number | null;
      fatG: number | null;
    };
  };
  quickAddFood: { entry: AnyResult; exact: boolean };
  lookupBarcode: {
    found: boolean;
    product: {
      code: string;
      name: string;
      brand: string;
      kcal100: number;
      protein100: number | null;
      carbs100: number | null;
      fat100: number | null;
      servingGrams: number | null;
      source: string;
    } | null;
  };
  saveManualBarcode: { product: AnyResult };
  addBarcodeFood: { entry: AnyResult };
  voiceAddFood: { entry: AnyResult; items: AnyResult[] };
  getFasting: {
    current: {
      id: number;
      plan: string;
      targetHours: number;
      startedAt: string;
      endsAt: string;
      endedAt: string | null;
      completed: boolean;
    } | null;
    history: {
      id: number;
      plan: string;
      targetHours: number;
      startedAt: string;
      endsAt: string;
      endedAt: string | null;
      completed: boolean;
    }[];
  };
  startFasting: { current: AnyResult };
  endFasting: { completed: boolean; hours: number; plan: string };
  getChallenges: {
    monthKey: string;
    optedIn: boolean;
    my: { trainDays: number; foodDays: number };
    goals: { trainDays: number; foodDays: number };
    board: {
      username: string;
      trainDays: number;
      foodDays: number;
      score: number;
      likes: number;
      likedByMe: boolean;
      isMe: boolean;
    }[];
    streak: {
      current: number;
      best: number;
      activeToday: boolean;
      medals: { days: number; earned: boolean }[];
    };
  };
  setChallengeOptIn: { optedIn: boolean };
  likeChallengeUser: { liked: boolean };
  getSteps: {
    date: string;
    steps: number;
    goal: number;
    remindersOn: boolean;
    source: string;
    caloriesBurned: number;
    distanceKm: number;
    history: { date: string; steps: number; goal: number }[];
    connections: {
      provider: string;
      label: string;
      note: string;
      configured: boolean;
      connected: boolean;
      athleteName: string;
      lastSyncAt: string | null;
    }[];
  };
  saveSteps: {
    steps: number;
    goal: number;
    goalReached: boolean;
    justReached: boolean;
    caloriesBurned: number;
    distanceKm: number;
  };
  setStepGoal: { goal: number };
  setStepReminders: { remindersOn: boolean };
  getDayCalories: {
    consumed: number;
    target: number | null;
    remaining: number | null;
    burned: number;
    burnedSteps: number;
    burnedActivities: number;
    steps: number;
    net: number;
    activities: {
      provider: string;
      type: string;
      name: string;
      distanceKm: number;
      calories: number;
    }[];
  };
  disconnectProvider: { connections: AnyResult[] };
  syncConnected: {
    imported: number;
    message: string;
    connections: AnyResult[];
  };
  // Entrenadores (0025): rutinas como Harbiz, espejo de nutriólogos.
  registerTrainer: {
    token: string;
    username: string;
    message: string;
    registrationPriceMxn: number;
    registrationCardTotalMxn: number;
    registrationConcept: string;
    paymentClabe: string;
  };
  requestTrainerRegistrationCardPayment: {
    alreadyPaid: boolean;
    code?: string | null;
    clientSecret?: string;
    amountLabel?: string;
  };
  recheckTrainerRegistrationPayment: {
    status: string;
    code: string | null;
    registrationPaid: boolean;
    registrationPaymentStatus: string;
    registrationPaidUntil: string | null;
  };
  confirmTrainerRegistrationPayment: { ok: boolean; code: string | null };
  becomeTrainerAsOwner: { ok: boolean; code: string; message: string };
  getMyTrainerStatus: {
    applied: boolean;
    isOwner?: boolean;
    name?: string;
    email?: string;
    specialty?: string;
    experienceYears?: number;
    city?: string;
    status?: string;
    code?: string | null;
    createdAt?: string;
    freeForever?: boolean;
    registrationPaid?: boolean;
    registrationPaymentStatus?: string;
    registrationPaidUntil?: string | null;
    registrationPriceMxn?: number;
    registrationCardTotalMxn?: number;
    registrationConcept?: string;
    paymentClabe?: string;
    priceMxn?: number;
    monthlyTotal?: number;
    paidCount?: number;
    overdueCount?: number;
  };
  listTrainerApplications: {
    trainers: {
      id: number;
      username: string;
      name: string;
      email: string;
      specialty: string;
      experienceYears: number;
      city: string;
      status: string;
      code: string | null;
      createdAt: string;
      freeForever: boolean;
      registrationPaid: boolean;
      registrationPaymentStatus: string;
      registrationPaidUntil: string | null;
      registrationPaymentMethod: string;
      clients: {
        accountId: number;
        username: string;
        name: string;
        paymentStatus: string;
        paidUntil: string | null;
        paid: boolean;
        amountDue: number;
        linkedAt: string;
      }[];
      clientsPaid: number;
      clientsOverdue: number;
      monthlyTotal: number;
    }[];
  };
  approveTrainer: { ok: boolean; code: string };
  rejectTrainer: { ok: boolean };
  setTrainerStatus: { ok: boolean; status: string };
  regenerateTrainerCode: { ok: boolean; code: string };
  confirmTrainerClientPayment: {
    ok: boolean;
    paidUntil: string;
    amountMxn: number;
  };
  setTrainerFreeForever: { ok: boolean; freeForever: boolean };
  joinTrainer: { guest: AnyResult };
  linkTrainerCode: { trainerName: string; code: string | null };
  unlinkTrainer: { ok: boolean };
  getMyTrainer: {
    links: {
      trainerId: number;
      name: string;
      code: string;
      specialty: string;
      paymentActive: boolean;
      routineCount: number;
      linkedAt: string;
    }[];
  };
  getMyTrainerRoutines: {
    trainerName: string | null;
    paymentActive: boolean;
    today: TrainerRoutineOut[];
    week: TrainerRoutineOut[];
  };
  completeTrainerWorkout: { ok: boolean; alreadyDone: boolean };
  listMyTrainerClients: {
    trainer: {
      id: number;
      name: string;
      code: string | null;
      freeForever: boolean;
    };
    clients: TrainerClientOut[];
    monthlyTotal: number;
    priceMxn: number;
    paidCount: number;
    overdueCount: number;
  };
  listMyTrainerRoutines: {
    routines: (TrainerRoutineOut & { assignedClientIds: number[] })[];
  };
  saveTrainerRoutine: { routine: TrainerRoutineOut };
  deleteTrainerRoutine: { ok: boolean };
  assignTrainerRoutine: { ok: boolean; assignedClientIds: number[] };
  getTrainerMessages: { messages: TrainerMessageOut[] };
  sendTrainerMessage: { message: TrainerMessageOut };
  [action: string]: unknown;
}

export type ApiResponse<_Client, K extends keyof ActionResults> =
  ActionResults[K];
export type ApiRequest<_Client, _K> = AnyArgs;

async function call(action: string, args: AnyArgs): Promise<AnyResult> {
  const res = await fetch("/actions", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ action, args }),
  });
  const data = (await res.json().catch(() => ({}))) as AnyResult & {
    error?: string;
  };
  if (!res.ok || typeof data.error === "string") {
    throw new Error(
      typeof data.error === "string"
        ? data.error
        : "No se pudo hacer. Inténtalo de nuevo.",
    );
  }
  return data;
}

export const api = new Proxy(
  {},
  {
    get(_target, prop) {
      if (typeof prop !== "string") return undefined;
      return (args: AnyArgs = {}) => call(prop, args);
    },
  },
) as {
  [K in keyof ActionResults]: (args?: AnyArgs) => Promise<ActionResults[K]>;
};
