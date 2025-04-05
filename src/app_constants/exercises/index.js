export const EXERCISE_MODES = {
  HIPERTROFIA: "HIPERTROFIA",
  TONIFICACION: "TONIFICACION"
};

export const EXERCISE_MODES_LABELS = {
  [EXERCISE_MODES.HIPERTROFIA]: "Hipertrofia",
  [EXERCISE_MODES.TONIFICACION]: "Tonificación"
};

export const EXERCISE_FIELDS = {
  WEIGHT: "WEIGHT",
  LATERALIRY: "LATERALITY",
  REPETITIONS: "REPETITIONS",
  REST: "REST"
};

export const EXERCISE_FIELDS_LABELS = {
  [EXERCISE_FIELDS.WEIGHT]: "Peso",
  [EXERCISE_FIELDS.LATERALIRY]: "Lateralidad",
  [EXERCISE_FIELDS.REPETITIONS]: "Repeticiones",
  [EXERCISE_FIELDS.REST]: "Descanso"
};
export const EXERCISE_FIELDS_UNITS = {
  [EXERCISE_FIELDS.WEIGHT]: "kg",
  [EXERCISE_FIELDS.LATERALIRY]: "",
  [EXERCISE_FIELDS.REPETITIONS]: "reps",
  [EXERCISE_FIELDS.REST]: "s"
};

export const EXERCISE_LATERALITY = {
  UNILATERAL: "UNILATERAL",
  BILATERAL: "BILATERAL"
};

export const EXERCISE_LATERALITY_LABELS = {
  [EXERCISE_LATERALITY.UNILATERAL]: "Unilateral",
  [EXERCISE_LATERALITY.BILATERAL]: "Bilateral"
};

export const EXERCISE_DATA_DEFAULT_VALUES = [
  {
    mode: EXERCISE_MODES.HIPERTROFIA,
    laterality: EXERCISE_LATERALITY.BILATERAL,
    weight: 0,
    repetitions: 7,
    rest: 120
  },
  {
    mode: EXERCISE_MODES.TONIFICACION,
    laterality: EXERCISE_LATERALITY.BILATERAL,
    weight: 0,
    repetitions: 15,
    rest: 90
  }
];

export const MUSCLE_GROUPS = {
  ABDOMINALES: "ABDOMINALES",
  ABDUCTORES: "ABDUCTORES",
  ANTEBRAZOS: "ANTEBRAZOS",
  BICEPS: "BICEPS",
  CUADRICEPS: "CUADRICEPS",
  CUELLO: "CUELLO",
  ESPALDA: "ESPALDA",
  HOMBROS: "HOMBROS",
  GLUTEOS: "GLUTEOS",
  LUMBARES: "LUMBARES",
  OBLICUOS: "OBLICUOS",
  PECHO: "PECHO",
  TRAPECIOS: "TRAPECIOS",
  TRICEPS: "TRICEPS"
};

export const MUSCLE_GROUPS_LABELS = {
  [MUSCLE_GROUPS.ABDOMINALES]: "Abdominales",
  [MUSCLE_GROUPS.ABDUCTORES]: "Abductores",
  [MUSCLE_GROUPS.ANTEBRAZOS]: "Antebrazos",
  [MUSCLE_GROUPS.BICEPS]: "Bíceps",
  [MUSCLE_GROUPS.CUADRICEPS]: "Cuádriceps",
  [MUSCLE_GROUPS.CUELLO]: "Cuello",
  [MUSCLE_GROUPS.ESPALDA]: "Espalda",
  [MUSCLE_GROUPS.HOMBROS]: "Hombros",
  [MUSCLE_GROUPS.GLUTEOS]: "Glúteos",
  [MUSCLE_GROUPS.LUMBARES]: "Lumbares",
  [MUSCLE_GROUPS.OBLICUOS]: "Oblicuos",
  [MUSCLE_GROUPS.PECHO]: "Pecho",
  [MUSCLE_GROUPS.TRAPECIOS]: "Trapecios",
  [MUSCLE_GROUPS.TRICEPS]: "Tríceps"
};

export const MUSCLE_GROUPS_ICON_PATHS = {
  [MUSCLE_GROUPS.ABDOMINALES]: "/icons/muscles/abdominales.png",
  [MUSCLE_GROUPS.ABDUCTORES]: "/icons/muscles/abductores.png",
  [MUSCLE_GROUPS.ANTEBRAZOS]: "/icons/muscles/antebrazos.png",
  [MUSCLE_GROUPS.BICEPS]: "/icons/muscles/biceps.png",
  [MUSCLE_GROUPS.CUADRICEPS]: "/icons/muscles/cuadriceps.png",
  [MUSCLE_GROUPS.CUELLO]: "/icons/muscles/cuello.png",
  [MUSCLE_GROUPS.ESPALDA]: "/icons/muscles/espalda.png",
  [MUSCLE_GROUPS.HOMBROS]: "/icons/muscles/hombros.png",
  [MUSCLE_GROUPS.GLUTEOS]: "/icons/muscles/gluteos.png",
  [MUSCLE_GROUPS.LUMBARES]: "/icons/muscles/lumbares.png",
  [MUSCLE_GROUPS.OBLICUOS]: "/icons/muscles/oblicuos.png",
  [MUSCLE_GROUPS.PECHO]: "/icons/muscles/pecho.png",
  [MUSCLE_GROUPS.TRAPECIOS]: "/icons/muscles/trapecios.png",
  [MUSCLE_GROUPS.TRICEPS]: "/icons/muscles/triceps.png"
};
