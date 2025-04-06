import { Directory, Encoding, Filesystem } from "@capacitor/filesystem";

import { FILESYSTEM } from "app_constants";

export function getAllExercisesData() {
  return Filesystem.readFile({
    path: FILESYSTEM.EXERCISE_DATA_PATH,
    directory: Directory.Documents,
    encoding: Encoding.UTF8
  })
    .catch(err => {
      if (err.message.includes("File does not exist")) {
        writeAllExercisesData([]);
        return { data: JSON.stringify([]) };
      } else {
        throw err;
      }
    })
    .then(result => {
      return JSON.parse(result.data);
    });
}

export function writeAllExercisesData(data) {
  return Filesystem.writeFile({
    path: FILESYSTEM.EXERCISE_DATA_PATH,
    data: JSON.stringify(data),
    directory: Directory.Documents,
    encoding: Encoding.UTF8
  });
}

export function getExerciseData(exerciseId) {
  return getAllExercisesData().then(allExercisesData => {
    const exerciseData = allExercisesData.find(exercise => exercise.id === exerciseId);
    return exerciseData || {};
  });
}

export function addNewExerciseData(newExerciseData) {
  return getAllExercisesData().then(allExercisesData => {
    const updatedAllExercisesData = [...allExercisesData, newExerciseData];
    return writeAllExercisesData(updatedAllExercisesData);
  });
}

export function updateExerciseData(exerciseId, updatedExerciseData) {
  return getAllExercisesData().then(allExercisesData => {
    const updatedAllExercisesData = allExercisesData.map(exercise => {
      if (exercise.id === exerciseId) {
        return { ...exercise, ...updatedExerciseData };
      }
      return exercise;
    });
    return writeAllExercisesData(updatedAllExercisesData);
  });
}

export function deleteExerciseData(exerciseId) {
  return getAllExercisesData().then(allExercisesData => {
    const updatedAllExercisesData = allExercisesData.filter(exercise => exercise.id !== exerciseId);
    return writeAllExercisesData(updatedAllExercisesData);
  });
}
