export function getLatestDataDate(healthConnectData) {
  const lastDate = healthConnectData.map(entry => entry.endDate).sort((a, b) => new Date(b) - new Date(a))[0];
  return lastDate ? new Date(lastDate) : null;
}
