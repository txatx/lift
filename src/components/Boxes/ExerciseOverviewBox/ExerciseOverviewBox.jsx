import { IonRippleEffect } from "@ionic/react";
import PropTypes from "prop-types";
import { Link, generatePath } from "react-router-dom";

import { EXERCISES, ROUTER } from "app_constants";
import { DYNAMIC_PARAMETERS } from "app_constants/router";
import MuscleGroupIcon from "components/MuscleGroupIcon/MuscleGroupIcon";
import { getPageUrl } from "utils/router";

const ExerciseOverviewBox = props => {
  const { historyEntry, name, muscleGroup, variant = "default", id } = props;

  return (
    <Link
      className="la-exercise-overview-box ion-activatable"
      to={generatePath(getPageUrl(ROUTER.TABS.EJERCICIOS, ROUTER.PAGES_IDS.EJERCICIO_DETALLE), {
        [DYNAMIC_PARAMETERS.ID_EJERCICIO]: id ?? "new"
      })}
    >
      <IonRippleEffect style={{ color: "var(--ripple-color)" }} />
      <div className="la-exercise-overview-box-content">
        <div className="la-exercise-overview-box-icon mr-1">
          <MuscleGroupIcon muscleGroup={muscleGroup} />
        </div>
        <div className="la-exercise-overview-box-name">{name}</div>
        {variant === "default" && (
          <div className="la-exercise-overview-box-details">
            {Object.entries(historyEntry?.data ?? {}).map(([mode, item], index) => (
              <div key={index} className="la-exercise-overview-box-details-item">
                <div className="la-mode">
                  {EXERCISES.EXERCISE_MODES_LABELS[mode] ? EXERCISES.EXERCISE_MODES_LABELS[mode] : mode}
                </div>
                <div className="la-info">
                  {item?.[EXERCISES.EXERCISE_FIELDS.WEIGHT] ? item?.[EXERCISES.EXERCISE_FIELDS.WEIGHT] : "-"}{" "}
                  {EXERCISES.EXERCISE_FIELDS_UNITS[EXERCISES.EXERCISE_FIELDS.WEIGHT]}
                </div>
              </div>
            ))}
          </div>
        )}
        {variant === "advanced" && (
          <div className="la-exercise-overview-box-details-advanced">
            {Object.entries(historyEntry?.data ?? {}).map(([mode, item], index) => (
              <div key={index} className="la-exercise-overview-box-details-item">
                <div className="la-mode">
                  {EXERCISES.EXERCISE_MODES_LABELS[mode] ? EXERCISES.EXERCISE_MODES_LABELS[mode] : mode}
                </div>
                <div className="la-info">
                  <i className="fa-solid fa-weight-hanging" />
                  {item?.[EXERCISES.EXERCISE_FIELDS.WEIGHT] ? item?.[EXERCISES.EXERCISE_FIELDS.WEIGHT] : "-"}{" "}
                  {EXERCISES.EXERCISE_FIELDS_UNITS[EXERCISES.EXERCISE_FIELDS.WEIGHT]}
                </div>
                <div className="la-info">
                  <i className="fa-solid fa-repeat" /> {item?.[EXERCISES.EXERCISE_FIELDS.REPETITIONS]}{" "}
                  {EXERCISES.EXERCISE_FIELDS_UNITS[EXERCISES.EXERCISE_FIELDS.REPETITIONS]}
                </div>
                <div className="la-info">
                  <i className="fa-solid fa-hourglass-start" /> {item?.[EXERCISES.EXERCISE_FIELDS.REST]}{" "}
                  {EXERCISES.EXERCISE_FIELDS_UNITS[EXERCISES.EXERCISE_FIELDS.REST]}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
};

ExerciseOverviewBox.propTypes = {
  historyEntry: PropTypes.object.isRequired,
  id: PropTypes.string.isRequired,
  muscleGroup: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  variant: PropTypes.oneOf(["default", "advanced"])
};

export default ExerciseOverviewBox;
