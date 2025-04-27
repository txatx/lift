import { Directory, Encoding, Filesystem } from "@capacitor/filesystem";

import { FILESYSTEM, GENERAL_CONFIGURATION } from "app_constants";

export function getGeneralConfiguration() {
  return Filesystem.readFile({
    path: FILESYSTEM.GENERAL_CONFIGURATION_PATH,
    directory: Directory.Documents,
    encoding: Encoding.UTF8
  })
    .catch(err => {
      if (err.message.includes("File does not exist")) {
        const initialConfiguration = {
          [GENERAL_CONFIGURATION.PARAMETERS.VIBRATION_ENABLED]: true,
          [GENERAL_CONFIGURATION.PARAMETERS.SOUND_ENABLED]: true,
          [GENERAL_CONFIGURATION.PARAMETERS.SMART_REST_TIME]: false,
          [GENERAL_CONFIGURATION.PARAMETERS.SHOW_SET_TIME]: true,
          [GENERAL_CONFIGURATION.PARAMETERS.PREPARATION_TIME]: 15,
          [GENERAL_CONFIGURATION.PARAMETERS.CHANGE_TIME]: 15,
          [GENERAL_CONFIGURATION.PARAMETERS.HIPERTROPHY_REPS]: 7,
          [GENERAL_CONFIGURATION.PARAMETERS.HIPERTROPHY_SETS]: 4,
          [GENERAL_CONFIGURATION.PARAMETERS.HIPERTROPHY_SERIES_TIME]: 30,
          [GENERAL_CONFIGURATION.PARAMETERS.HIPERTROPHY_REST_TIME]: 105,
          [GENERAL_CONFIGURATION.PARAMETERS.TONIFICATION_REPS]: 15,
          [GENERAL_CONFIGURATION.PARAMETERS.TONIFICATION_SETS]: 4,
          [GENERAL_CONFIGURATION.PARAMETERS.TONIFICATION_SERIES_TIME]: 40,
          [GENERAL_CONFIGURATION.PARAMETERS.TONIFICATION_REST_TIME]: 75
        };
        writeGeneralConfiguration(initialConfiguration);
        return { data: JSON.stringify(initialConfiguration) };
      } else {
        throw err;
      }
    })
    .then(result => {
      return JSON.parse(result.data);
    });
}

export function writeGeneralConfiguration(data) {
  return Filesystem.writeFile({
    path: FILESYSTEM.GENERAL_CONFIGURATION_PATH,
    data: JSON.stringify(data),
    directory: Directory.Documents,
    encoding: Encoding.UTF8
  });
}

export function getGeneralConfigurationParameter(parameter) {
  return getGeneralConfiguration().then(generalConfiguration => {
    return generalConfiguration[parameter] ?? "";
  });
}

export function writeGeneralConfigurationParameter(parameter, value) {
  return getGeneralConfiguration().then(generalConfiguration => {
    const updatedGeneralConfiguration = { ...generalConfiguration, [parameter]: value };
    return writeGeneralConfiguration(updatedGeneralConfiguration);
  });
}
