import { Directory, Encoding, Filesystem } from "@capacitor/filesystem";

import { FILESYSTEM } from "app_constants";

export function getAllExercises() {
  return Filesystem.readFile({
    path: FILESYSTEM.EXERCISES_PATH,
    directory: Directory.Documents,
    encoding: Encoding.UTF8
  })
    .catch(err => {
      if (err.message.includes("File does not exist")) {
        writeAllExercises([]);
        return { data: JSON.stringify([]) };
      } else {
        throw err;
      }
    })
    .then(result => {
      return JSON.parse(result.data);
    });
}

export function writeAllExercises(data) {
  return Filesystem.writeFile({
    path: FILESYSTEM.EXERCISES_PATH,
    data: JSON.stringify(data),
    directory: Directory.Documents,
    encoding: Encoding.UTF8
  });
}

export function getExercise(exerciseId) {
  return getAllExercises().then(allExercises => {
    const exercise = allExercises.find(item => item.id === exerciseId);
    return exercise || {};
  });
}

export function addNewExercise(newExercise) {
  return getAllExercises().then(allExercises => {
    const updatedAllExercises = [...allExercises, newExercise];
    return writeAllExercises(updatedAllExercises);
  });
}

export function updateExercise(exerciseId, updatedExercise) {
  return getAllExercises().then(allExercises => {
    const updatedAllExercises = allExercises.map(item => {
      if (item.id === exerciseId) {
        return { ...item, ...updatedExercise };
      }
      return item;
    });
    return writeAllExercises(updatedAllExercises);
  });
}

export function deleteExercise(exerciseId) {
  return getAllExercises().then(allExercises => {
    const updatedAllExercises = allExercises.filter(item => item.id !== exerciseId);
    return writeAllExercises(updatedAllExercises);
  });
}

export function getLastExerciseHistoryPoint(exerciseId) {
  return getExercise(exerciseId).then(exercise => {
    const lastExerciseHistoryPoint = exercise?.history
      ?.sort((a, b) => (new Date(a.date) > new Date(b.date) ? -1 : 1))
      ?.at(0);
    return lastExerciseHistoryPoint || {};
  });
}

export function addExerciseHistoryPoint(exerciseId, historyPoint) {
  return getExercise(exerciseId).then(exercise => {
    const updatedExercise = {
      ...exercise,
      history: [...exercise.history, historyPoint]
    };
    return updateExercise(exerciseId, updatedExercise);
  });
}

export function updateExerciseHistoryPoint(exerciseId, historyPointId, updatedHistoryPoint) {
  return getExercise(exerciseId).then(exercise => {
    const updatedExercise = {
      ...exercise,
      history: exercise.history.map(item => {
        if (item.id === historyPointId) {
          return { ...item, ...updatedHistoryPoint };
        }
        return item;
      })
    };
    return updateExercise(exerciseId, updatedExercise);
  });
}

export function deleteExerciseHistoryPoint(exerciseId, historyPointId) {
  return getExercise(exerciseId).then(exercise => {
    const updatedExercise = {
      ...exercise,
      history: exercise.history.filter(item => item.id !== historyPointId)
    };
    return updateExercise(exerciseId, updatedExercise);
  });
}
