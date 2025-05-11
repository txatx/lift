import { getDefaultValue } from "utils/generalConfiguration";

export function getExerciseConfigurationField({ exerciseConfiguration, generalConfiguration, mode, field }) {
  const defaultValue = getDefaultValue(generalConfiguration, mode, field);
  return exerciseConfiguration?.[mode]?.[field] || defaultValue;
}
