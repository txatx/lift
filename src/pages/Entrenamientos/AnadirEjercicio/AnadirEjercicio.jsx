import { IonButton, IonContent, useIonViewWillEnter } from "@ionic/react";
import PropTypes from "prop-types";
import React, { useState } from "react";

import { EXERCISES } from "app_constants";
import PageWithHeader from "components/PageWithHeader";
import Stopwatch from "components/Stopwatch";
import { getAllExercisesData, getExerciseHistoryLastEntry, getNewWorkoutData } from "utils/filesystem";
import { useToast } from "utils/toasts";

import ExercisePreview from "./ExercisePreview";
import ExerciseSelector from "./ExerciseSelector/ExerciseSelector";
import ModeSelector from "./ModeSelector";

const Entrenamientos = props => {
  const { showErrorToast } = useToast();
  const [workoutData, setWorkoutData] = useState(null);
  const [exercisesCompleteData, setExercisesCompleteData] = useState(null);
  const [selectedExerciseId, setSelectedExerciseId] = useState(null);
  const [selectedMode, setSelectedMode] = useState(null);

  const isWorkoutStarted = Boolean(workoutData?.startTime);
  const selectedExercise = exercisesCompleteData?.find(exercise => exercise.id === selectedExerciseId);

  useIonViewWillEnter(() => {
    fetchWorkoutData();
    fetchExercisesData();
  });

  function fetchWorkoutData() {
    getNewWorkoutData()
      .then(data => {
        setWorkoutData(data);
      })
      .catch(error => {
        console.error("Error al recuperar los datos del entrenamiento: ", error);
        showErrorToast("Error al recuperar los datos del entrenamiento");
      });
  }

  function fetchExercisesData() {
    getAllExercisesData()
      .then(exercisesData => {
        const exercisesIds = exercisesData.map(exercise => exercise.id);
        const exercisesHistroyLastEntry = Promise.all(
          exercisesIds.map(exerciseId => getExerciseHistoryLastEntry(exerciseId))
        );

        return Promise.all([exercisesData, exercisesHistroyLastEntry]);
      })
      .then(([exercisesData, exercisesHistroyLastEntry]) => {
        const data = exercisesData.map((exercise, index) => {
          const lastEntry = exercisesHistroyLastEntry[index];
          return {
            ...exercise,
            lastEntry
          };
        });
        setExercisesCompleteData(data);
      })
      .catch(error => {
        console.error("Error al recuperar los datos de los ejercicios: ", error);
        showErrorToast("Error al recuperar los datos de los ejercicios");
      });
  }

  function getAvailableModesIds(exerciseId) {
    const exercise = exercisesCompleteData?.find(ex => ex.id === exerciseId);
    const hipertrofiaWeight =
      exercise?.lastEntry?.data?.[EXERCISES.EXERCISE_MODES.HIPERTROFIA]?.[EXERCISES.EXERCISE_FIELDS.WEIGHT];
    const tonificacionWeight =
      exercise?.lastEntry?.data?.[EXERCISES.EXERCISE_MODES.TONIFICACION]?.[EXERCISES.EXERCISE_FIELDS.WEIGHT];

    return [
      ...hipertrofiaWeight ? [EXERCISES.EXERCISE_MODES.HIPERTROFIA] : [],
      ...tonificacionWeight ? [EXERCISES.EXERCISE_MODES.TONIFICACION] : []
    ];
  }

  function handleExerciseSelected(exerciseId) {
    setSelectedExerciseId(exerciseId);
    const availableModes = getAvailableModesIds(exerciseId);
    if (availableModes.length === 1) {
      setSelectedMode(availableModes[0]);
    }
  }

  function handleModeCancelClick() {
    setSelectedExerciseId(null);
    setSelectedMode(null);
  }

  function handleModeSelected(mode) {
    setSelectedMode(mode);
  }

  const exercisesOptions = exercisesCompleteData?.map(exercise => {
    return {
      id: exercise.id,
      label: exercise.name,
      muscleGroup: exercise.muscleGroup
    };
  });

  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        <div className="la-flex la-flex-grow la-flex-column la-justify-content-space-between la-flex-gap">
          <Stopwatch />
          {!selectedExerciseId && <ExerciseSelector onSelected={handleExerciseSelected} options={exercisesOptions} />}
          {Boolean(selectedExerciseId) && !selectedMode && (
            <React.Fragment>
              <ModeSelector onSelected={handleModeSelected} />
              <IonButton color="secondary" fill="clear" onClick={handleModeCancelClick}>
                Cancelar
              </IonButton>
            </React.Fragment>
          )}
          {Boolean(selectedExerciseId) && Boolean(selectedMode) && (
            <ExercisePreview exercise={selectedExercise} mode={selectedMode} />
          )}
        </div>
      </IonContent>
    </PageWithHeader>
  );
};

Entrenamientos.propTypes = {};

export default Entrenamientos;
