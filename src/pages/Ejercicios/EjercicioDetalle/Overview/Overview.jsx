import PropTypes from "prop-types";
import React from "react";

import { EXERCISES } from "app_constants";
import ExerciseHistoryOverviewBox from "components/Boxes/ExerciseHistoryOverviewBox";
import { getExercisePointsByMode } from "utils/exerciseStats";
import { getWorkoutsByExerciseIdAndMode } from "utils/workoutStats";

const Overview = props => {
  const { exerciseHistory, exerciseId, workoutHistory } = props;

  const hipertrofiaEntries = getExercisePointsByMode(exerciseHistory, EXERCISES.MODES.HIPERTROFIA);
  const tonificacionEntries = getExercisePointsByMode(exerciseHistory, EXERCISES.MODES.TONIFICACION);
  const hipertrofiaWorkouts = getWorkoutsByExerciseIdAndMode(workoutHistory, exerciseId, EXERCISES.MODES.HIPERTROFIA);
  const tonificacionWorkouts = getWorkoutsByExerciseIdAndMode(workoutHistory, exerciseId, EXERCISES.MODES.TONIFICACION);

  const hipertrofiaLastEntry = hipertrofiaEntries.at(-1);
  const tonificacionLastEntry = tonificacionEntries.at(-1);

  const hipertrofiaPenultimateEntry = hipertrofiaEntries.at(-2);
  const tonificacionPenultimateEntry = tonificacionEntries.at(-2);

  const hipertrofiaFirstEntry = hipertrofiaEntries.at(0);
  const tonificacionFirstEntry = tonificacionEntries.at(0);

  const hipertrofiaVariation =
    Number(hipertrofiaLastEntry?.[EXERCISES.FIELDS.WEIGHT]) -
    Number(hipertrofiaPenultimateEntry?.[EXERCISES.FIELDS.WEIGHT]);
  const tonificacionVariation =
    Number(tonificacionLastEntry?.[EXERCISES.FIELDS.WEIGHT]) -
    Number(tonificacionPenultimateEntry?.[EXERCISES.FIELDS.WEIGHT]);

  const hipertrofiaTotalProgress =
    Number(hipertrofiaLastEntry?.[EXERCISES.FIELDS.WEIGHT]) - Number(hipertrofiaFirstEntry?.[EXERCISES.FIELDS.WEIGHT]);
  const tonificacionTotalProgress =
    Number(tonificacionLastEntry?.[EXERCISES.FIELDS.WEIGHT]) -
    Number(tonificacionFirstEntry?.[EXERCISES.FIELDS.WEIGHT]);

  return (
    <React.Fragment>
      {hipertrofiaLastEntry && (
        <ExerciseHistoryOverviewBox
          mode={EXERCISES.MODES.HIPERTROFIA}
          totalProgress={hipertrofiaTotalProgress}
          variation={hipertrofiaVariation}
          workouts={hipertrofiaWorkouts.length}
        />
      )}
      {tonificacionLastEntry && (
        <ExerciseHistoryOverviewBox
          mode={EXERCISES.MODES.TONIFICACION}
          totalProgress={tonificacionTotalProgress}
          variation={tonificacionVariation}
          workouts={tonificacionWorkouts.length}
        />
      )}
    </React.Fragment>
  );
};

Overview.propTypes = {
  exerciseHistory: PropTypes.arrayOf(PropTypes.object),
  exerciseId: PropTypes.string,
  workoutHistory: PropTypes.array
};

export default Overview;
