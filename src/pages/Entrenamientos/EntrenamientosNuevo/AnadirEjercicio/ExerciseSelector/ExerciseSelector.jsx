import { IonRippleEffect, IonText } from "@ionic/react";
import PropTypes from "prop-types";
import React from "react";

import { EXERCISES } from "app_constants";
import MuscleGroupIcon from "components/MuscleGroupIcon/MuscleGroupIcon";
import SectionTitle from "components/SectionTitle";

const ExerciseSelector = props => {
  const { onSelected, options = [] } = props;

  function handleClick(optionId) {
    onSelected(optionId);
  }

  function renderExercises() {
    return Object.values(EXERCISES.MUSCLE_GROUP_CATEGORIES).map(category => {
      const exercisesInCategory = options
        .filter(exercise => {
          return Object.values(EXERCISES.MUSCLE_GROUP_CATEGORIES_VALUES[category]).includes(
            exercise[EXERCISES.FIELDS.MUSCLE_GROUP]
          );
        })
        .sort((exerciseA, exerciseB) => {
          return (
            EXERCISES.MUSCLE_GROUP_CATEGORIES_VALUES[category].indexOf(exerciseA[EXERCISES.FIELDS.MUSCLE_GROUP]) -
            EXERCISES.MUSCLE_GROUP_CATEGORIES_VALUES[category].indexOf(exerciseB[EXERCISES.FIELDS.MUSCLE_GROUP])
          );
        });

      return (
        <React.Fragment key={category}>
          <SectionTitle label={EXERCISES.MUSCLE_GROUP_CATEGORIES_LABELS[category]} />
          <div className="la-exercise-selector">
            {exercisesInCategory.map(exercise => (
              <div
                key={exercise.id}
                className="la-exercise-selector-option ion-activatable"
                onClick={() => handleClick(exercise.id)}
              >
                <IonRippleEffect style={{ color: "var(--ripple-color)" }} />
                <div className="la-exercise-selector-option-content">
                  <MuscleGroupIcon muscleGroup={exercise[EXERCISES.FIELDS.MUSCLE_GROUP]} />
                  <IonText>{exercise.label}</IonText>
                </div>
              </div>
            ))}
          </div>
        </React.Fragment>
      );
    });
  }

  return renderExercises();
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
