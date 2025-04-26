import { EXERCISES } from "app_constants";

export function getWorkoutsByExerciseId(workoutHistory, exerciseId) {
  const filteredWorkouts = workoutHistory.filter(workout => {
    const exerciseIds = workout.exercises.map(exercise => exercise.id);
    return exerciseIds.includes(exerciseId);
  });

  return filteredWorkouts;
}

export function getWorkoutsByExerciseIdAndMode(workoutHistory, exerciseId, mode) {
  const filteredWorkouts = workoutHistory.filter(workout => {
    const exerciseIds = workout.exercises.map(exercise => exercise.id);
    return exerciseIds.includes(exerciseId) && workout.exercises.some(exercise => exercise.mode === mode);
  });

  return filteredWorkouts;
}

export function getWorkoutTotalWeight(workout) {
  const totalWeight = workout?.exercises?.reduce((acc, exercise) => {
    const weightPerExercise = getWorkoutTotalWeightByExerciseId(workout, exercise.id);
    return acc + weightPerExercise;
  }, 0);

  return totalWeight;
}

export function getWorkoutTotalWeightByExerciseId(workout, exerciseId) {
  const exercise = workout?.exercises?.find(ex => ex.id === exerciseId);
  if (!exercise) return 0;

  const weight = exercise[EXERCISES.EXERCISE_FIELDS.WEIGHT] || 0;
  const repetitions = exercise[EXERCISES.EXERCISE_FIELDS.REPETITIONS] || 0;
  const repetitionMultiplier =
    exercise[EXERCISES.EXERCISE_FIELDS.LATERALITY] === EXERCISES.EXERCISE_LATERALITY.UNILATERAL ? 2 : 1;
  const series = exercise.numberOfSeriesCompleted || 0;
  const weightPerExercise = weight * repetitions * repetitionMultiplier * series;

  return weightPerExercise;
}
