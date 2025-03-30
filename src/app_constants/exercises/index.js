export const EXERCISE_MODES = {
  HIPERTROFIA: "HIPERTROFIA",
  TONIFICACION: "TONIFICACION"
};

export const EXERCISE_MODES_LABELS = {
  [EXERCISE_MODES.HIPERTROFIA]: "Hipertrofia",
  [EXERCISE_MODES.TONIFICACION]: "Tonificación"
};

export const EXERCISE_DATA_DEFAULT_VALUES = [
  {
    mode: EXERCISE_MODES.HIPERTROFIA,
    weight: 0,
    repetitions: 7,
    rest: 120
  },
  {
    mode: EXERCISE_MODES.TONIFICACION,
    weight: 0,
    repetitions: 15,
    rest: 90
  }
];
