import { Directory, Encoding, Filesystem } from "@capacitor/filesystem";

import { FILESYSTEM } from "app_constants";

export function getResultsHistory() {
  return Filesystem.readFile({
    path: FILESYSTEM.RESULTS_HISTORY_PATH,
    directory: Directory.Documents,
    encoding: Encoding.UTF8
  })
    .catch(err => {
      if (err.message.includes("File does not exist")) {
        writeResultsHistory([]);
        return { data: JSON.stringify([]) };
      } else {
        throw err;
      }
    })
    .then(result => {
      return JSON.parse(result.data);
    });
}

export function writeResultsHistory(data) {
  return Filesystem.writeFile({
    path: FILESYSTEM.RESULTS_HISTORY_PATH,
    data: JSON.stringify(data),
    directory: Directory.Documents,
    encoding: Encoding.UTF8
  });
}

export function getResultsHistoryLastEntry() {
  return getResultsHistory().then(resultsHistory => {
    const lastEntry = resultsHistory.at(-1);
    return lastEntry ?? {};
  });
}

export function addResultsHistoryEntry(entry) {
  return getResultsHistory().then(resultsHistory => {
    const updatedResultsHistory = [...resultsHistory, entry];
    return writeResultsHistory(updatedResultsHistory);
  });
}
