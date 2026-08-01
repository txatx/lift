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

export function getLastValidTimestamp(swimmingEntry) {
  const segments = swimmingEntry?.segments || [];
  const lastValidSegment = segments
    .filter(segment => segment.endDate)
    .sort((a, b) => new Date(b.endDate) - new Date(a.endDate))[0];
  return lastValidSegment ? new Date(lastValidSegment.endDate).getTime() : null;
}

export function getHeartRateData(swimmingEntry) {
  const lastValidTimestamp = getLastValidTimestamp(swimmingEntry);
  return swimmingEntry?.heartRate?.filter(entry => new Date(entry.timestamp).getTime() <= lastValidTimestamp);
}

export function getAverageHeartRate(swimmingEntry) {
  const heartRateData = getHeartRateData(swimmingEntry);
  return heartRateData?.length
    ? Math.round(heartRateData.reduce((acc, val) => acc + val.bpm, 0) / heartRateData.length)
    : null;
}

export function getMaxHeartRate(swimmingEntry) {
  const heartRateData = getHeartRateData(swimmingEntry);
  const heartRateValues = heartRateData?.map(entry => entry.bpm) || [];
  return heartRateValues.length > 0 ? Math.max(...heartRateValues) : null;
}

export function getSegmentSwolf(swimmingSegment) {
  const startDate = new Date(swimmingSegment.startDate).getTime();
  const endDate = new Date(swimmingSegment.endDate).getTime();
  const durationInSeconds = (endDate - startDate) / 1000;
  const strokes = swimmingSegment.repetitions || 0;
  const swolf = durationInSeconds + strokes;
  return swolf;
}

export function getAverageSwolf(swimmingEntry) {
  const swolfValues = swimmingEntry?.segments?.map(getSegmentSwolf) || [];

  const totalSwolf = swolfValues.reduce((acc, val) => acc + val, 0);
  return swolfValues.length > 0 ? (totalSwolf / swolfValues.length).toFixed(2) : null;
}

export function getSegmentPace(swimmingSegment) {
  const startDate = new Date(swimmingSegment.startDate).getTime();
  const endDate = new Date(swimmingSegment.endDate).getTime();
  const durationInSeconds = (endDate - startDate) / 1000;
  const multiplicationFactor = 100 / HEALTH_CONNECT.SWIMMING_SEGMENT_DISTANCE;
  const pace = durationInSeconds * multiplicationFactor;
  return pace;
}

export function getAveragePace(swimmingEntry) {
  const paceValues = swimmingEntry?.segments?.map(getSegmentPace) || [];

  const totalPace = paceValues.reduce((acc, val) => acc + val, 0);
  return paceValues.length > 0 ? (totalPace / paceValues.length).toFixed(2) : null;
}
