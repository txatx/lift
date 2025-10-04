import { HEALTH_CONNECT } from "app_constants";

export function getLatestDataDate(healthConnectData) {
  const lastDate = healthConnectData.map(entry => entry.endDate).sort((a, b) => new Date(b) - new Date(a))[0];
  return lastDate ? new Date(lastDate) : null;
}

export function getSwimmingData(healthConnectData) {
  return healthConnectData
    .filter(entry => entry.workoutType === HEALTH_CONNECT.WORKOUT_TYPES.SWIMMING)
    .filter(entry => entry.duration > 120)
    .map(entry => ({
      ...entry,
      distance: entry.segments.length * HEALTH_CONNECT.SWIMMING_SEGMENT_DISTANCE
    }));
}

export function getAverageSwolf(swimmingEntry) {
  const swolfValues =
    swimmingEntry?.segments?.map(segment => {
      const startDate = new Date(segment.startDate).getTime();
      const endDate = new Date(segment.endDate).getTime();
      const durationInSeconds = (endDate - startDate) / 1000;
      const strokes = segment.repetitions || 0;
      const swolf = durationInSeconds + strokes;
      return swolf;
    }) || [];

  console.log("swolfValues: ", swolfValues);

  const totalSwolf = swolfValues.reduce((acc, val) => acc + val, 0);
  return swolfValues.length > 0 ? (totalSwolf / swolfValues.length).toFixed(2) : null;
}

export function getAveragePace(swimmingEntry) {
  const paceValues =
    swimmingEntry?.segments?.map(segment => {
      const startDate = new Date(segment.startDate).getTime();
      const endDate = new Date(segment.endDate).getTime();
      const durationInSeconds = (endDate - startDate) / 1000;
      const multiplicationFactor = 100 / HEALTH_CONNECT.SWIMMING_SEGMENT_DISTANCE;
      const pace = durationInSeconds * multiplicationFactor;
      return pace;
    }) || [];

  console.log("paceValues: ", paceValues);

  const totalPace = paceValues.reduce((acc, val) => acc + val, 0);
  return paceValues.length > 0 ? (totalPace / paceValues.length).toFixed(2) : null;
}
