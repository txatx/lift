export function getExercisePointsByMode(exerciseHistory = [], mode) {
  const points = exerciseHistory
    .filter(point => point?.mode === mode)
    .sort((a, b) => (new Date(a.date) <= new Date(b.date) ? -1 : 1));

  return points;
}

export function getLastExerciseHistoryPointByMode(exerciseHistory = [], mode) {
  const lastExerciseHistoryPoint = getExercisePointsByMode(exerciseHistory, mode).at(-1);

  return lastExerciseHistoryPoint || {};
}
