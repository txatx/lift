import { IonLabel, IonText } from "@ionic/react";
import PropTypes from "prop-types";
import { useState } from "react";

import { EXERCISES } from "app_constants";
import MuscleGroupIcon from "components/MuscleGroupIcon/MuscleGroupIcon";
import { getLastExerciseHistoryPointByMode } from "utils/exerciseStats";
import { getExerciseConfigurationField } from "utils/exercises";

import ExerciseAction from "./ExerciseAction";

const ExercisePreview = props => {
  const { exercise, mode, onStart, onFinish, startTime, generalConfiguration } = props;
  const [completedSets, setCompletedSets] = useState(0);

  function handleCompletedSetsChange(newValue) {
    setCompletedSets(newValue);
  }

  const isExerciseStarted = Boolean(startTime);
  const weight = getLastExerciseHistoryPointByMode(exercise.history, mode)?.[EXERCISES.FIELDS.WEIGHT];
  const goalSets = getExerciseConfigurationField({
    exerciseConfiguration: exercise.configuration,
    generalConfiguration,
    mode,
    field: EXERCISES.FIELDS.NUMBER_OF_SETS
  });

  const fields = [
    {
      label: EXERCISES.FIELDS_LABELS[EXERCISES.FIELDS.WEIGHT],
      value: weight,
      unit: EXERCISES.FIELDS_UNITS[EXERCISES.FIELDS.WEIGHT]
    },
    {
      label: EXERCISES.FIELDS_LABELS[EXERCISES.FIELDS.LATERALITY],
      value: exercise?.[EXERCISES.FIELDS.LATERALITY],
      unit: ""
    },
    {
      label: EXERCISES.FIELDS_LABELS[EXERCISES.FIELDS.REPETITIONS],
      value: getExerciseConfigurationField({
        exerciseConfiguration: exercise.configuration,
        generalConfiguration,
        mode,
        field: EXERCISES.FIELDS.REPETITIONS
      }),
      unit: ""
    },
    {
      label: EXERCISES.FIELDS_LABELS[EXERCISES.FIELDS.REST_TIME],
      value: getExerciseConfigurationField({
        exerciseConfiguration: exercise.configuration,
        generalConfiguration,
        mode,
        field: EXERCISES.FIELDS.REST_TIME
      }),
      unit: EXERCISES.FIELDS_UNITS[EXERCISES.FIELDS.REST_TIME]
    }
  ];

  return (
    <div className="la-exercise-preview">
      <div className="la-exercise-preview-header">
        <MuscleGroupIcon muscleGroup={exercise[EXERCISES.FIELDS.MUSCLE_GROUP]} />
        <IonText>{exercise[EXERCISES.FIELDS.NAME]}</IonText>
      </div>
      <div className="la-exercise-preview-body">
        <IonText>{EXERCISES.MODES_LABELS[mode]}</IonText>
        {isExerciseStarted ? (
          <div className="la-exercise-preview-active">
            <div className="la-exercise-preview-active-item">
              <IonLabel>{EXERCISES.FIELDS_LABELS[EXERCISES.FIELDS.WEIGHT]}</IonLabel>
              <IonText>
                {weight} {EXERCISES.FIELDS_UNITS[EXERCISES.FIELDS.WEIGHT]}
              </IonText>
            </div>
            <div className="la-exercise-preview-active-item">
              <IonLabel>{EXERCISES.FIELDS_LABELS[EXERCISES.FIELDS.COMPLETED_SETS]}</IonLabel>
              <IonText>
                {completedSets} / {goalSets}
              </IonText>
            </div>
          </div>
        ) : (
          <div className="la-exercise-preview-fields">
            {fields.map(field => {
              return (
                <div key={field.label} className="la-exercise-preview-field">
                  <IonLabel>{field.label}</IonLabel>
                  <IonText>
                    {field.value} {field.unit}
                  </IonText>
                </div>
              );
            })}
          </div>
        )}
      </div>
      <div className="la-exercise-preview-footer">
        <ExerciseAction
          exercise={exercise}
          generalConfiguration={generalConfiguration}
          mode={mode}
          onCompletedSetsChange={handleCompletedSetsChange}
          onFinish={onFinish}
          onStart={onStart}
          startTime={startTime}
        />
      </div>
    </div>
  );
};

ExercisePreview.propTypes = {
  exercise: PropTypes.object,
  generalConfiguration: PropTypes.object,
  mode: PropTypes.string,
  onFinish: PropTypes.func,
  onStart: PropTypes.func,
  startTime: PropTypes.number
};

export default ExercisePreview;
