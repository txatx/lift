import { IonImg, IonRippleEffect } from "@ionic/react";
import PropTypes from "prop-types";
import { Link, generatePath } from "react-router-dom";

import { EXERCISES, ROUTER } from "app_constants";
import { DYNAMIC_PARAMETERS } from "app_constants/router";
import { getPageUrl } from "utils/router";

const ExerciseOverviewBox = props => {
  const { data, name, muscleGroup, variant = "default", id } = props;

  const iconPath = EXERCISES.MUSCLE_GROUPS_ICON_PATHS[muscleGroup];

  console.log("id: ", id);

  return (
    <Link
      className="la-exercise-overview-box ion-activatable"
      to={generatePath(getPageUrl(ROUTER.TABS.EJERCICIOS, ROUTER.PAGES_IDS.EDITAR_EJERCICIO), {
        [DYNAMIC_PARAMETERS.ID_EJERCICIO]: id ?? "new"
      })}
    >
      <IonRippleEffect style={{ color: "var(--ripple-color)" }} />
      <div className="la-exercise-overview-box-content">
        <div className="la-exercise-overview-box-icon">
          <IonImg src={iconPath} />
        </div>
        <div className="la-exercise-overview-box-name">{name}</div>
        {variant === "default" && (
          <div className="la-exercise-overview-box-details">
            {data.map((item, index) => (
              <div key={index} className="la-exercise-overview-box-details-item">
                <div className="la-mode">{item.mode}</div>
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
            {data.map((item, index) => (
              <div key={index} className="la-exercise-overview-box-details-item">
                <div className="la-mode">{item.mode}</div>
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
  data: PropTypes.array.isRequired,
  id: PropTypes.string.isRequired,
  muscleGroup: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  variant: PropTypes.oneOf(["default", "advanced"])
};

export default ExerciseOverviewBox;
