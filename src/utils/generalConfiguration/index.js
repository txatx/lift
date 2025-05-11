import { EXERCISES, GENERAL_CONFIGURATION } from "app_constants";

export function getDefaultValue(generalConfiguration, mode, field) {
  let defaultValue;
  switch (field) {
    case EXERCISES.FIELDS.REPETITIONS:
      defaultValue =
        mode === EXERCISES.MODES.HIPERTROFIA
          ? generalConfiguration?.[GENERAL_CONFIGURATION.PARAMETERS.HIPERTROPHY_REPETITIONS]
          : generalConfiguration?.[GENERAL_CONFIGURATION.PARAMETERS.TONIFICATION_REPETITIONS];
      break;
    case EXERCISES.FIELDS.NUMBER_OF_SETS:
      defaultValue =
        mode === EXERCISES.MODES.HIPERTROFIA
          ? generalConfiguration?.[GENERAL_CONFIGURATION.PARAMETERS.HIPERTROPHY_SETS]
          : generalConfiguration?.[GENERAL_CONFIGURATION.PARAMETERS.TONIFICATION_SETS];
      break;
    case EXERCISES.FIELDS.SET_TIME:
      defaultValue =
        mode === EXERCISES.MODES.HIPERTROFIA
          ? generalConfiguration?.[GENERAL_CONFIGURATION.PARAMETERS.HIPERTROPHY_SET_TIME]
          : generalConfiguration?.[GENERAL_CONFIGURATION.PARAMETERS.TONIFICATION_SET_TIME];
      break;
    case EXERCISES.FIELDS.REST_TIME:
      defaultValue =
        mode === EXERCISES.MODES.HIPERTROFIA
          ? generalConfiguration?.[GENERAL_CONFIGURATION.PARAMETERS.HIPERTROPHY_REST_TIME]
          : generalConfiguration?.[GENERAL_CONFIGURATION.PARAMETERS.TONIFICATION_REST_TIME];
      break;
    default:
      break;
  }

  return defaultValue;
}
