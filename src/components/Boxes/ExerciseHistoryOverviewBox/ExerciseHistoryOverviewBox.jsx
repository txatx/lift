import { IonIcon } from "@ionic/react";
import { caretDownSharp, caretUpSharp } from "ionicons/icons";
import PropTypes from "prop-types";

import { EXERCISES } from "app_constants";

const ExerciseHistoryOverviewBox = props => {
  const { mode, totalProgress, variation, workouts } = props;

  const displayVariation = variation ? Math.abs(variation) : 0;
  const displayWorkouts = workouts ? workouts : 0;
  const displayTotalProgress = totalProgress ? Math.abs(totalProgress) : 0;

  const isVariationPositive = variation > 0;
  const isVariationNegative = variation < 0;

  const isTotalProgressPositive = totalProgress > 0;
  const isTotalProgressNegative = totalProgress < 0;

  return (
    <div className="la-exercise-history-overview-box">
      <div className="la-box-title">{EXERCISES.EXERCISE_MODES_LABELS[mode]}</div>
      <div className="la-box-content">
        <div className="la-box-item">
          <div className="la-box-label">Última variación</div>
          <div className="la-box-value">
            {isVariationPositive && <IonIcon className="mr-1" color="success" icon={caretUpSharp} />}
            {isVariationNegative && <IonIcon className="mr-1" color="danger" icon={caretDownSharp} />}
            {displayVariation} {EXERCISES.EXERCISE_FIELDS_UNITS[EXERCISES.EXERCISE_FIELDS.WEIGHT]}
          </div>
        </div>
        <div className="la-box-item">
          <div className="la-box-label">Entrenamientos</div>
          <div className="la-box-value">{displayWorkouts}</div>
        </div>
        <div className="la-box-item">
          <div className="la-box-label">Progreso total</div>
          <div className="la-box-value">
            {isTotalProgressPositive && <IonIcon className="mr-1" color="success" icon={caretUpSharp} />}
            {isTotalProgressNegative && <IonIcon className="mr-1" color="danger" icon={caretDownSharp} />}
            {displayTotalProgress} {EXERCISES.EXERCISE_FIELDS_UNITS[EXERCISES.EXERCISE_FIELDS.WEIGHT]}
          </div>
        </div>
      </div>
    </div>
  );
};

ExerciseHistoryOverviewBox.propTypes = {
  mode: PropTypes.string.isRequired,
  totalProgress: PropTypes.number,
  variation: PropTypes.number,
  workouts: PropTypes.number
};

export default ExerciseHistoryOverviewBox;
