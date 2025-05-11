import { faCirclePause, faPersonRunning, faRepeat, faWeightHanging } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IonRippleEffect } from "@ionic/react";
import PropTypes from "prop-types";
import React from "react";
import { Link, generatePath } from "react-router-dom";

import { EXERCISES, ROUTER } from "app_constants";
import { DYNAMIC_PARAMETERS } from "app_constants/router";
import MuscleGroupIcon from "components/MuscleGroupIcon/MuscleGroupIcon";
import { getLastExerciseHistoryPointByMode } from "utils/exerciseStats";
import { getDefaultValue } from "utils/generalConfiguration";
import { getPageUrl } from "utils/router";

const ExerciseOverviewBox = props => {
  const { exercise, generalConfiguration } = props;

  const hipertrofiaPointWeight =
    getLastExerciseHistoryPointByMode(exercise?.history, EXERCISES.MODES.HIPERTROFIA)?.[EXERCISES.FIELDS.WEIGHT] ?? "-";
  const tonificacionPointWeight =
    getLastExerciseHistoryPointByMode(exercise?.history, EXERCISES.MODES.TONIFICACION)?.[EXERCISES.FIELDS.WEIGHT] ??
    "-";
  const hipertrofiaConfiguration = exercise?.configuration?.[EXERCISES.MODES.HIPERTROFIA];
  const tonificacionConfiguration = exercise?.configuration?.[EXERCISES.MODES.TONIFICACION];

  function getIsConfigurationModified(mode, field) {
    const configuration = mode === EXERCISES.MODES.HIPERTROFIA ? hipertrofiaConfiguration : tonificacionConfiguration;
    const defaultValue = getDefaultValue(generalConfiguration, mode, field);

    return Boolean(configuration?.[field]) && configuration?.[field] !== defaultValue;
  }

  function renderDetails(mode) {
    const weight = mode === EXERCISES.MODES.HIPERTROFIA ? hipertrofiaPointWeight : tonificacionPointWeight;
    const configuration = mode === EXERCISES.MODES.HIPERTROFIA ? hipertrofiaConfiguration : tonificacionConfiguration;

    return (
      <div className="la-exercise-overview-box-details-item">
        <div className="la-mode">{EXERCISES.MODES_LABELS[mode]}</div>
        {weight === "-" ? (
          <div className="la-info">-</div>
        ) : (
          <React.Fragment>
            <div className="la-info">
              <FontAwesomeIcon icon={faWeightHanging} />
              {weight} {EXERCISES.FIELDS_UNITS[EXERCISES.FIELDS.WEIGHT]}
            </div>
            {getIsConfigurationModified(mode, EXERCISES.FIELDS.REPETITIONS) && (
              <div className="la-info">
                <FontAwesomeIcon icon={faRepeat} />
                {configuration?.[EXERCISES.FIELDS.REPETITIONS]} {EXERCISES.FIELDS_UNITS[EXERCISES.FIELDS.REPETITIONS]}
              </div>
            )}
            {getIsConfigurationModified(mode, EXERCISES.FIELDS.SET_TIME) && (
              <div className="la-info">
                <FontAwesomeIcon icon={faPersonRunning} />
                {configuration?.[EXERCISES.FIELDS.SET_TIME]} {EXERCISES.FIELDS_UNITS[EXERCISES.FIELDS.SET_TIME]}
              </div>
            )}
            {getIsConfigurationModified(mode, EXERCISES.FIELDS.REST_TIME) && (
              <div className="la-info">
                <FontAwesomeIcon icon={faCirclePause} />
                {configuration?.[EXERCISES.FIELDS.REST_TIME]} {EXERCISES.FIELDS_UNITS[EXERCISES.FIELDS.REST_TIME]}
              </div>
            )}
          </React.Fragment>
        )}
      </div>
    );
  }

  return (
    <Link
      className="la-exercise-overview-box ion-activatable"
      to={generatePath(getPageUrl(ROUTER.TABS.EJERCICIOS, ROUTER.PAGES_IDS.EJERCICIO_DETALLE), {
        [DYNAMIC_PARAMETERS.ID_EJERCICIO]: exercise.id ?? "new"
      })}
    >
      <IonRippleEffect style={{ color: "var(--ripple-color)" }} />
      <div className="la-exercise-overview-box-content">
        <div className="la-exercise-overview-box-icon mr-1">
          <MuscleGroupIcon muscleGroup={exercise[EXERCISES.FIELDS.MUSCLE_GROUP]} />
        </div>
        <div className="la-exercise-overview-box-name">{exercise[EXERCISES.FIELDS.NAME]}</div>
        <div className="la-exercise-overview-box-details-advanced">
          {renderDetails(EXERCISES.MODES.HIPERTROFIA)}
          {renderDetails(EXERCISES.MODES.TONIFICACION)}
        </div>
      </div>
    </Link>
  );
};

ExerciseOverviewBox.propTypes = {
  exercise: PropTypes.object.isRequired,
  generalConfiguration: PropTypes.object.isRequired
};

export default ExerciseOverviewBox;
