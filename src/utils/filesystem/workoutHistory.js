import { Directory, Encoding, Filesystem } from "@capacitor/filesystem";

import { FILESYSTEM } from "app_constants";

export function getWorkoutHistory() {
  return Filesystem.readFile({
    path: FILESYSTEM.WORKOUT_HISTORY_PATH,
    directory: Directory.Documents,
    encoding: Encoding.UTF8
  })
    .catch(err => {
      if (err.message.includes("File does not exist")) {
        writeWorkoutHistory([]);
        return { data: JSON.stringify([]) };
      } else {
        throw err;
      }
    })
    .then(result => {
      return JSON.parse(result.data);
    });
}

export function writeWorkoutHistory(data) {
  return Filesystem.writeFile({
    path: FILESYSTEM.WORKOUT_HISTORY_PATH,
    data: JSON.stringify(data),
    directory: Directory.Documents,
    encoding: Encoding.UTF8
  });
}

export function getWorkoutHistoryLastEntry() {
  return getWorkoutHistory().then(workoutHistory => {
    const lastEntry = workoutHistory.at(-1);
    return lastEntry ?? {};
  });
}

export function addNewWorkoutHistoryEntry(entry) {
  return getWorkoutHistory().then(workoutHistory => {
    const updatedWorkoutHistory = [...workoutHistory, entry];
    return writeWorkoutHistory(updatedWorkoutHistory);
  });
}

export function updateWorkoutHistoryEntry(entryId, updatedEntry) {
  return getWorkoutHistory().then(workoutHistory => {
    const updatedWorkoutHistory = workoutHistory.map(entry =>
      entry.id === entryId ? { ...entry, ...updatedEntry } : entry
    );
    return writeWorkoutHistory(updatedWorkoutHistory);
  });
}

export function deleteWorkoutHistoryEntry(entryId) {
  return getWorkoutHistory().then(workoutHistory => {
    const updatedWorkoutHistory = workoutHistory.filter(entry => entry.id !== entryId);
    return writeWorkoutHistory(updatedWorkoutHistory);
  });
}
