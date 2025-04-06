import { Directory, Encoding, Filesystem } from "@capacitor/filesystem";

import { FILESYSTEM } from "app_constants";

export function getAllExercisesHistory() {
  return Filesystem.readFile({
    path: FILESYSTEM.EXERCISE_HISTORY_PATH,
    directory: Directory.Documents,
    encoding: Encoding.UTF8
  })
    .catch(err => {
      if (err.message.includes("File does not exist")) {
        writeExerciseHistory([]);
        return { data: JSON.stringify([]) };
      } else {
        throw err;
      }
    })
    .then(result => {
      return JSON.parse(result.data);
    });
}

export function getExerciseHistory(exerciseId) {
  return getAllExercisesHistory().then(exercisesData => {
    const exerciseHistory = exercisesData.find(exercise => exercise.id === exerciseId);
    return exerciseHistory ? exerciseHistory.history : [];
  });
}

export function writeAllExercisesHistory(data) {
  return Filesystem.writeFile({
    path: FILESYSTEM.EXERCISE_HISTORY_PATH,
    data: JSON.stringify(data),
    directory: Directory.Documents,
    encoding: Encoding.UTF8
  });
}

export function writeExerciseHistory(exerciseId, history) {
  return getAllExercisesHistory().then(allExercisesHistory => {
    const isExerciseExists = allExercisesHistory.some(exercise => exercise.id === exerciseId);

    let updatedAllExercisesHistory;
    if (!isExerciseExists) {
      updatedAllExercisesHistory = [...allExercisesHistory, { id: exerciseId, history }];
    } else {
      updatedAllExercisesHistory = allExercisesHistory.map(exercise => {
        if (exercise.id === exerciseId) {
          return { ...exercise, history };
        }
        return exercise;
      });
    }

    return writeAllExercisesHistory(updatedAllExercisesHistory);
  });
}

export function deleteExerciseHistory(exerciseId) {
  return getAllExercisesHistory().then(allExercisesHistory => {
    const updatedAllExercisesHistory = allExercisesHistory.filter(exercise => exercise.id !== exerciseId);
    return writeExerciseHistory(updatedAllExercisesHistory);
  });
}

export function getExerciseHistoryLastEntry(exerciseId) {
  return getExerciseHistory(exerciseId).then(exerciseHistory => {
    const last =
      [...exerciseHistory]
        .sort((a, b) => {
          const dateA = new Date(a.date);
          const dateB = new Date(b.date);
          return dateB - dateA;
        })
        ?.at(0) ?? {};

    return last;
  });
}

export function addNewExerciseHistoryEntry(exerciseId, newHistoryEntry) {
  return getExerciseHistory(exerciseId).then(exerciseHistory => {
    const updatedExerciseHistory = [...exerciseHistory, newHistoryEntry];
    return writeExerciseHistory(exerciseId, updatedExerciseHistory);
  });
}
