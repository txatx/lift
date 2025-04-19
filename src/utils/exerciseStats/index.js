import { EXERCISES } from "app_constants";

export function getExerciseEntriesByMode(exerciseHistory, mode) {
  const [hipertrofiaEntries, tonificacionEntries] = exerciseHistory
    .sort((a, b) => (new Date(a.date) < new Date(b.date) ? -1 : 1))
    .filter((entry, index, array) => {
      const formattedDate = new Date(entry.date).toISOString().split("T")[0];
      const isDuplicate =
        array.findIndex(e => new Date(e.date).toISOString().split("T")[0] === formattedDate) !== index;
      return !isDuplicate;
    })
    .sort((a, b) => (new Date(a.date) < new Date(b.date) ? -1 : 1))
    .reduce(
      (acc, entry) => {
        const { date, data } = entry;
        const formattedDate = new Date(date).toISOString().split("T")[0];

        const lastHipertrofiaPoint = acc[0].at(-1);
        const lastTonificacionPoint = acc[1].at(-1);

        const hipertrofiaWeight = data[EXERCISES.EXERCISE_MODES.HIPERTROFIA]?.[EXERCISES.EXERCISE_FIELDS.WEIGHT] ?? 0;
        const tonificacionWeight = data[EXERCISES.EXERCISE_MODES.TONIFICACION]?.[EXERCISES.EXERCISE_FIELDS.WEIGHT] ?? 0;

        const isHipertrofiaPointValid =
          hipertrofiaWeight > 0 && lastHipertrofiaPoint?.[EXERCISES.EXERCISE_FIELDS.WEIGHT] !== hipertrofiaWeight;

        const isTonificacionPointValid =
          tonificacionWeight > 0 && lastTonificacionPoint?.[EXERCISES.EXERCISE_FIELDS.WEIGHT] !== tonificacionWeight;

        return [
          [
            ...acc.at(0),
            ...isHipertrofiaPointValid
              ? [{ date: formattedDate, [EXERCISES.EXERCISE_FIELDS.WEIGHT]: hipertrofiaWeight }]
              : []
          ],
          [
            ...acc.at(1),
            ...isTonificacionPointValid
              ? [{ date: formattedDate, [EXERCISES.EXERCISE_FIELDS.WEIGHT]: tonificacionWeight }]
              : []
          ]
        ];
      },
      [[], []]
    );

  if (mode === EXERCISES.EXERCISE_MODES.HIPERTROFIA) {
    return hipertrofiaEntries;
  } else if (mode === EXERCISES.EXERCISE_MODES.TONIFICACION) {
    return tonificacionEntries;
  } else {
    return [];
  }
}
