import { Directory, Encoding, Filesystem } from "@capacitor/filesystem";

import { FILESYSTEM } from "app_constants";

export function getHealthConnectData() {
  return Filesystem.readFile({
    path: FILESYSTEM.HEALTH_CONNECT_DATA_PATH,
    directory: Directory.Documents,
    encoding: Encoding.UTF8
  })
    .catch(err => {
      if (err.message.includes("does not exist")) {
        writeHealthConnectData([]);
        return { data: JSON.stringify([]) };
      } else {
        throw err;
      }
    })
    .then(result => {
      return JSON.parse(result.data);
    });
}

export function writeHealthConnectData(data) {
  return Filesystem.writeFile({
    path: FILESYSTEM.HEALTH_CONNECT_DATA_PATH,
    data: JSON.stringify(data),
    directory: Directory.Documents,
    encoding: Encoding.UTF8
  });
}

export function updateHealthConnectData(data) {
  return getHealthConnectData().then(healthConnectData => {
    const newData = data.filter(entry => {
      return !healthConnectData.some(existingEntry => existingEntry.id === entry.id);
    });
    return writeHealthConnectData([...healthConnectData, ...newData]);
  });
}

export function clearHealthConnectData() {
  return writeHealthConnectData([]);
}
