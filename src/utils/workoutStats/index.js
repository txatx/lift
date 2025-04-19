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
