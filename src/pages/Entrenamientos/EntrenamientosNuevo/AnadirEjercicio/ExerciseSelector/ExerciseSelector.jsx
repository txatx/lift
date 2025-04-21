import { IonRippleEffect, IonText } from "@ionic/react";
import PropTypes from "prop-types";

import MuscleGroupIcon from "components/MuscleGroupIcon/MuscleGroupIcon";

const ExerciseSelector = props => {
  const { onSelected, options = [] } = props;

  function handleClick(optionId) {
    onSelected(optionId);
  }

  return (
    <div className="la-exercise-selector">
      {options.map(option => {
        return (
          <div
            key={option.id}
            className="la-exercise-selector-option ion-activatable"
            onClick={() => handleClick(option.id)}
          >
            <IonRippleEffect style={{ color: "var(--ripple-color)" }} />
            <div className="la-exercise-selector-option-content">
              <MuscleGroupIcon muscleGroup={option.muscleGroup} />
              <IonText>{option.label}</IonText>
            </div>
          </div>
        );
      })}
    </div>
  );
};

ExerciseSelector.propTypes = {
  onSelected: PropTypes.func,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      muscleGroup: PropTypes.string.isRequired
    })
  )
};

export default ExerciseSelector;
