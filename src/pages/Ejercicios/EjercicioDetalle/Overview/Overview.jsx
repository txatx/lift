import PropTypes from "prop-types";
import React from "react";

import { EXERCISES } from "app_constants";
import ExerciseHistoryOverviewBox from "components/Boxes/ExerciseHistoryOverviewBox";

const Overview = props => {
  const { exerciseHistory } = props;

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

  const hipertrofiaLastEntry = hipertrofiaEntries.at(-1);
  const tonificacionLastEntry = tonificacionEntries.at(-1);

  const hipertrofiaPenultimateEntry = hipertrofiaEntries.at(-2);
  const tonificacionPenultimateEntry = tonificacionEntries.at(-2);

  const hipertrofiaFirstEntry = hipertrofiaEntries.at(0);
  const tonificacionFirstEntry = tonificacionEntries.at(0);

  const hipertrofiaVariation =
    Number(hipertrofiaLastEntry?.[EXERCISES.EXERCISE_FIELDS.WEIGHT]) -
    Number(hipertrofiaPenultimateEntry?.[EXERCISES.EXERCISE_FIELDS.WEIGHT]);
  const tonificacionVariation =
    Number(tonificacionLastEntry?.[EXERCISES.EXERCISE_FIELDS.WEIGHT]) -
    Number(tonificacionPenultimateEntry?.[EXERCISES.EXERCISE_FIELDS.WEIGHT]);

  const hipertrofiaTotalProgress =
    Number(hipertrofiaLastEntry?.[EXERCISES.EXERCISE_FIELDS.WEIGHT]) -
    Number(hipertrofiaFirstEntry?.[EXERCISES.EXERCISE_FIELDS.WEIGHT]);
  const tonificacionTotalProgress =
    Number(tonificacionLastEntry?.[EXERCISES.EXERCISE_FIELDS.WEIGHT]) -
    Number(tonificacionFirstEntry?.[EXERCISES.EXERCISE_FIELDS.WEIGHT]);

  console.log("hipertrofiaEntries: ", hipertrofiaEntries);
  console.log("hipertrofiaLastEntry: ", hipertrofiaLastEntry);
  console.log("hipertrofiaPenultimateEntry: ", hipertrofiaPenultimateEntry);
  console.log("hipertrofiaFirstEntry: ", hipertrofiaFirstEntry);
  console.log("hipertrofiaVariation: ", hipertrofiaVariation);
  console.log("hipertrofiaTotalProgress: ", hipertrofiaTotalProgress);

  return (
    <React.Fragment>
      <ExerciseHistoryOverviewBox
        mode={EXERCISES.EXERCISE_MODES.HIPERTROFIA}
        totalProgress={hipertrofiaTotalProgress}
        variation={hipertrofiaVariation}
        workouts={12}
      />
      <ExerciseHistoryOverviewBox
        mode={EXERCISES.EXERCISE_MODES.TONIFICACION}
        totalProgress={tonificacionTotalProgress}
        variation={tonificacionVariation}
        workouts={0}
      />
    </React.Fragment>
  );
};

Overview.propTypes = {
  exerciseHistory: PropTypes.arrayOf(
    PropTypes.shape({
      date: PropTypes.string.isRequired,
      data: PropTypes.object.isRequired
    })
  )
};

export default Overview;
