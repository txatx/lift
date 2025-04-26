import { IonButton } from "@ionic/react";
import PropTypes from "prop-types";
import React, { useEffect, useState } from "react";

import { EXERCISES } from "app_constants";
import { getAllExercisesData, getExerciseHistoryLastEntry, getNewWorkoutData } from "utils/filesystem";
import { useToast } from "utils/toasts";

import ExercisePreview from "./ExercisePreview";
import ExerciseSelector from "./ExerciseSelector/ExerciseSelector";
import ModeSelector from "./ModeSelector";

const Entrenamientos = props => {
  const { newWorkoutState, updateNewWorkoutState } = props;
  const { showErrorToast } = useToast();
  const [workoutData, setWorkoutData] = useState(null);
  const [exercisesCompleteData, setExercisesCompleteData] = useState(null);
  const [selectedExerciseId, setSelectedExerciseId] = useState(null);
  const [selectedMode, setSelectedMode] = useState(null);

  const isWorkoutStarted = Boolean(workoutData?.startTime);
  const selectedExercise = exercisesCompleteData?.find(exercise => exercise.id === selectedExerciseId) || {};

  useEffect(() => {
    fetchWorkoutData();
    fetchExercisesData();
  }, []);

  function fetchWorkoutData() {
    getNewWorkoutData()
      .then(data => {
        setWorkoutData(data);
        if (data?.exercises?.length > 0) {
          const lastExercise = data.exercises[data.exercises.length - 1];
          if (!lastExercise.finishTime) {
            setSelectedExerciseId(lastExercise.id);
            setSelectedMode(lastExercise.mode);
          }
        }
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

  function handleSelectionCancelClick() {
    setSelectedExerciseId(null);
    setSelectedMode(null);
  }

  function handleModeSelected(mode) {
    setSelectedMode(mode);
  }

  function handleExerciseStart(exerciseData) {
    updateNewWorkoutState({
      exercises: [
        ...newWorkoutState.exercises,
        {
          id: selectedExerciseId,
          startTime: Date.now(),
          mode: selectedMode,
          ...exerciseData
        }
      ]
    });
  }

  function handleExerciseFinish(numberOfSeriesCompleted) {
    const updatedExercises = newWorkoutState.exercises.map(exercise => {
      if (exercise.id === selectedExerciseId) {
        return {
          ...exercise,
          numberOfSeriesCompleted,
          finishTime: Date.now()
        };
      }
      return exercise;
    });

    updateNewWorkoutState({
      exercises: updatedExercises
    });

    setSelectedExerciseId(null);
    setSelectedMode(null);
  }

  const exercisesOptions = exercisesCompleteData
    ?.map(exercise => {
      return {
        id: exercise.id,
        label: exercise.name,
        muscleGroup: exercise.muscleGroup
      };
    })
    .filter(exercise => {
      const isExerciseAlreadyAdded = newWorkoutState?.exercises?.some(
        addedExercise => addedExercise.id === exercise.id
      );
      return !isExerciseAlreadyAdded;
    });

  const selectedExerciseStartTime = newWorkoutState?.exercises?.find(
    exercise => exercise.id === selectedExerciseId
  )?.startTime;

  const isExerciseStarted = Boolean(selectedExerciseStartTime);

  return (
    <React.Fragment>
      {!selectedExerciseId && <ExerciseSelector onSelected={handleExerciseSelected} options={exercisesOptions} />}
      {Boolean(selectedExerciseId) && !selectedMode && (
        <React.Fragment>
          <ModeSelector onSelected={handleModeSelected} />
          <IonButton className="la-btn" color="white" fill="clear" onClick={handleSelectionCancelClick}>
            Cancelar
          </IonButton>
        </React.Fragment>
      )}
      {Boolean(selectedExerciseId) && Boolean(selectedMode) && (
        <React.Fragment>
          <ExercisePreview
            exercise={selectedExercise}
            mode={selectedMode}
            onFinish={handleExerciseFinish}
            onStart={handleExerciseStart}
            startTime={selectedExerciseStartTime}
          />
          {!isExerciseStarted && (
            <IonButton className="la-btn w-100" color="white" fill="clear" onClick={handleSelectionCancelClick}>
              Cancelar
            </IonButton>
          )}
        </React.Fragment>
      )}
    </React.Fragment>
  );
};

Entrenamientos.propTypes = {
  newWorkoutState: PropTypes.object.isRequired,
  updateNewWorkoutState: PropTypes.func.isRequired
};

export default Entrenamientos;
