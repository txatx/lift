import PropTypes from "prop-types";
import React from "react";

import { EXERCISES } from "app_constants";
import ExerciseHistoryOverviewBox from "components/Boxes/ExerciseHistoryOverviewBox";
import { getExerciseEntriesByMode } from "utils/exerciseStats";
import { getWorkoutsByExerciseIdAndMode } from "utils/workoutStats";

const Overview = props => {
  const { exerciseHistory, exerciseId, workoutHistory } = props;

  const hipertrofiaEntries = getExerciseEntriesByMode(exerciseHistory, EXERCISES.EXERCISE_MODES.HIPERTROFIA);
  const tonificacionEntries = getExerciseEntriesByMode(exerciseHistory, EXERCISES.EXERCISE_MODES.TONIFICACION);
  const hipertrofiaWorkouts = getWorkoutsByExerciseIdAndMode(
    workoutHistory,
    exerciseId,
    EXERCISES.EXERCISE_MODES.HIPERTROFIA
  );
  const tonificacionWorkouts = getWorkoutsByExerciseIdAndMode(
    workoutHistory,
    exerciseId,
    EXERCISES.EXERCISE_MODES.TONIFICACION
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

  return (
    <React.Fragment>
      {hipertrofiaLastEntry && (
        <ExerciseHistoryOverviewBox
          mode={EXERCISES.EXERCISE_MODES.HIPERTROFIA}
          totalProgress={hipertrofiaTotalProgress}
          variation={hipertrofiaVariation}
          workouts={hipertrofiaWorkouts.length}
        />
      )}
      {tonificacionLastEntry && (
        <ExerciseHistoryOverviewBox
          mode={EXERCISES.EXERCISE_MODES.TONIFICACION}
          totalProgress={tonificacionTotalProgress}
          variation={tonificacionVariation}
          workouts={tonificacionWorkouts.length}
        />
      )}
    </React.Fragment>
  );
};

Overview.propTypes = {
  exerciseHistory: PropTypes.arrayOf(
    PropTypes.shape({
      date: PropTypes.string.isRequired,
      data: PropTypes.object.isRequired
    })
  ),
  exerciseId: PropTypes.string,
  workoutHistory: PropTypes.array
};

export default Overview;
