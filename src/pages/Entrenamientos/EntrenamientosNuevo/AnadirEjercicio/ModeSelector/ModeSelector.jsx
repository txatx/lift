import { faHandFist, faHeartPulse, faWeight, faWeightHanging } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IonImg, IonRippleEffect, IonText } from "@ionic/react";
import PropTypes from "prop-types";

import { EXERCISES } from "app_constants";

const ModeSelector = props => {
  const { onSelected } = props;

  function handleClick(optionId) {
    onSelected(optionId);
  }

  const options = [
    {
      id: EXERCISES.EXERCISE_MODES.HIPERTROFIA,
      label: EXERCISES.EXERCISE_MODES_LABELS[EXERCISES.EXERCISE_MODES.HIPERTROFIA],
      icon: faWeightHanging
    },
    {
      id: EXERCISES.EXERCISE_MODES.TONIFICACION,
      label: EXERCISES.EXERCISE_MODES_LABELS[EXERCISES.EXERCISE_MODES.TONIFICACION],
      icon: faHeartPulse
    }
  ];

  return (
    <div className="la-exercise-selector">
      {options.map(option => {
        const icon = EXERCISES.MUSCLE_GROUPS_ICON_PATHS[EXERCISES.MUSCLE_GROUPS[option.muscleGroup]];
        return (
          <div
            key={option.id}
            className="la-exercise-selector-option ion-activatable"
            onClick={() => handleClick(option.id)}
          >
            <IonRippleEffect style={{ color: "var(--ripple-color)" }} />
            <div className="la-exercise-selector-option-content">
              <FontAwesomeIcon icon={option.icon} />
              <IonText>{option.label}</IonText>
            </div>
          </div>
        );
      })}
    </div>
  );
};

ModeSelector.propTypes = {
  onSelected: PropTypes.func
};

export default ModeSelector;
