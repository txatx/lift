import { IonLabel, IonText } from "@ionic/react";
import PropTypes from "prop-types";
import { useState } from "react";

import { EXERCISES } from "app_constants";
import MuscleGroupIcon from "components/MuscleGroupIcon/MuscleGroupIcon";

import ExerciseAction from "./ExerciseAction";

const ExercisePreview = props => {
  const { exercise, mode, onStart, onFinish, startTime } = props;
  const [numberOfSeriesCompleted, setNumberOfSeriesCompleted] = useState(0);

  function handleNumberOfSeriesCompletedChange(newValue) {
    setNumberOfSeriesCompleted(newValue);
  }

  const isExerciseStarted = Boolean(startTime);
  const modeLabel = EXERCISES.EXERCISE_MODES_LABELS[mode];
  const exerciseData = exercise?.lastEntry?.data?.[mode];

  const fields = [
    EXERCISES.EXERCISE_FIELDS.WEIGHT,
    EXERCISES.EXERCISE_FIELDS.LATERALITY,
    EXERCISES.EXERCISE_FIELDS.REPETITIONS,
    EXERCISES.EXERCISE_FIELDS.REST
  ];

  return (
    <div className="la-exercise-preview">
      <div className="la-exercise-preview-header">
        <MuscleGroupIcon muscleGroup={exercise.muscleGroup} />
        <IonText>{exercise.name}</IonText>
      </div>
      <div className="la-exercise-preview-body">
        <IonText>{modeLabel}</IonText>
        {isExerciseStarted ? (
          <div className="la-exercise-preview-active">
            <div className="la-exercise-preview-active-item">
              <IonLabel>{EXERCISES.EXERCISE_FIELDS_LABELS[EXERCISES.EXERCISE_FIELDS.WEIGHT]}</IonLabel>
              <IonText>
                {exerciseData?.[EXERCISES.EXERCISE_FIELDS.WEIGHT]}{" "}
                {EXERCISES.EXERCISE_FIELDS_UNITS[EXERCISES.EXERCISE_FIELDS.WEIGHT]}
              </IonText>
            </div>
            <div className="la-exercise-preview-active-item">
              <IonLabel>Series</IonLabel>
              <IonText>{numberOfSeriesCompleted} / 4</IonText>
            </div>
          </div>
        ) : (
          <div className="la-exercise-preview-fields">
            {fields.map(field => {
              const label = EXERCISES.EXERCISE_FIELDS_LABELS[field];
              const value = exerciseData?.[field] || 0;
              const unit = EXERCISES.EXERCISE_FIELDS_UNITS[field];

              return (
                <div key={field} className="la-exercise-preview-field">
                  <IonLabel>{label}</IonLabel>
                  <IonText>
                    {value} {unit}
                  </IonText>
                </div>
              );
            })}
          </div>
        )}
      </div>
      <div className="la-exercise-preview-footer">
        <ExerciseAction
          exerciseData={exerciseData}
          mode={mode}
          onFinish={onFinish}
          onNumberOfSeriesCompletedChange={handleNumberOfSeriesCompletedChange}
          onStart={onStart}
          startTime={startTime}
        />
      </div>
    </div>
  );
};

ExercisePreview.propTypes = {
  exercise: PropTypes.object,
  mode: PropTypes.string,
  onFinish: PropTypes.func,
  onStart: PropTypes.func,
  startTime: PropTypes.number
};

export default ExercisePreview;
