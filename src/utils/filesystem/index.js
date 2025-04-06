import { Directory, Encoding, Filesystem } from "@capacitor/filesystem";

import { FILESYSTEM } from "app_constants";

export function getExercisesData() {
  return Filesystem.readFile({
    path: FILESYSTEM.EXERCISE_DATA_PATH,
    directory: Directory.Documents,
    encoding: Encoding.UTF8
  })
    .catch(err => {
      if (err.message.includes("File does not exist")) {
        writeExercisesData([]);
        return { data: JSON.stringify([]) };
      } else {
        throw err;
      }
    })
    .then(result => {
      return JSON.parse(result.data);
    });
}

export function addNewExerciseData(newExerciseData) {
  return getExercisesData().then(exercisesData => {
    const updatedExercisesData = [...exercisesData, newExerciseData];
    return writeExercisesData(updatedExercisesData);
  });
}

export function updateExerciseData(idExercise, updatedExerciseData) {
  return getExercisesData().then(exercisesData => {
    const updatedExercisesData = exercisesData.map(exercise => {
      if (exercise.id === idExercise) {
        return { ...exercise, ...updatedExerciseData };
      }
      return exercise;
    });
    return writeExercisesData(updatedExercisesData);
  });
}

export function writeExercisesData(data) {
  return Filesystem.writeFile({
    path: FILESYSTEM.EXERCISE_DATA_PATH,
    data: JSON.stringify(data),
    directory: Directory.Documents,
    encoding: Encoding.UTF8
  });
}

export function deleteExerciseData(idExercise) {
  return getExercisesData().then(exercisesData => {
    const updatedExercisesData = exercisesData.filter(exercise => exercise.id !== idExercise);
    return writeExercisesData(updatedExercisesData);
  });
}
