import { faLock } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IonButton } from "@ionic/react";
import PropTypes from "prop-types";
import React, { useEffect, useState } from "react";

import { EXERCISES } from "app_constants";
import { getLastExerciseHistoryPointByMode } from "utils/exerciseStats";
import { getExerciseConfigurationField } from "utils/exercises";
import { getAllExercises, getGeneralConfiguration, getNewWorkoutData } from "utils/filesystem";
import { useToast } from "utils/toasts";

import ExercisePreview from "./ExercisePreview";
import ExerciseSelector from "./ExerciseSelector/ExerciseSelector";
import ModeSelector from "./ModeSelector";

const Entrenamientos = props => {
  const { newWorkoutState, updateNewWorkoutState, setIsGlobalScreenLocked } = props;
  const { showErrorToast } = useToast();
  const [workoutData, setWorkoutData] = useState(null);
  const [exercises, setExercises] = useState([]);
  const [selectedExerciseId, setSelectedExerciseId] = useState(null);
  const [selectedMode, setSelectedMode] = useState(null);
  const [generalConfiguration, setGeneralConfiguration] = useState(null);

  const isWorkoutStarted = Boolean(workoutData?.startTime);
  const selectedExercise = exercises?.find(exercise => exercise.id === selectedExerciseId) || {};

  useEffect(() => {
    fetchWorkoutData()
      .then(() => {
        return fetchGeneralConfiguration();
      })
      .then(() => {
        fetchExercises();
      });
  }, []);

  function fetchWorkoutData() {
    return getNewWorkoutData()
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

  function fetchExercises() {
    return getAllExercises()
      .then(data => {
        setExercises(data);
      })
      .catch(error => {
        console.error("Error al recuperar los datos de los ejercicios: ", error);
        showErrorToast("Error al recuperar los datos de los ejercicios");
      });
  }

  function fetchGeneralConfiguration() {
    return getGeneralConfiguration()
      .then(data => {
        setGeneralConfiguration(data);
      })
      .catch(error => {
        console.error("Error al recuperar la configuración general: ", error);
        showErrorToast("Error al recuperar la configuración general");
      });
  }

  function getAvailableModesIds(exerciseId) {
    const exercise = exercises?.find(ex => ex.id === exerciseId);

    const hipertrofiaWeight = getLastExerciseHistoryPointByMode(exercise.history, EXERCISES.MODES.HIPERTROFIA)?.[
      EXERCISES.FIELDS.WEIGHT
    ];
    const tonificacionWeight = getLastExerciseHistoryPointByMode(exercise.history, EXERCISES.MODES.TONIFICACION)?.[
      EXERCISES.FIELDS.WEIGHT
    ];

    return [
      ...hipertrofiaWeight ? [EXERCISES.MODES.HIPERTROFIA] : [],
      ...tonificacionWeight ? [EXERCISES.MODES.TONIFICACION] : []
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

  function handleLockScreenClick() {
    setIsGlobalScreenLocked(true);
  }

  function handleModeSelected(mode) {
    setSelectedMode(mode);
  }

  function handleExerciseStart(exercise) {
    updateNewWorkoutState({
      exercises: [
        ...newWorkoutState.exercises,
        {
          id: selectedExerciseId,
          startTime: Date.now(),
          mode: selectedMode,
          [EXERCISES.FIELDS.NAME]: exercise[EXERCISES.FIELDS.NAME],
          [EXERCISES.FIELDS.MUSCLE_GROUP]: exercise[EXERCISES.FIELDS.MUSCLE_GROUP],
          [EXERCISES.FIELDS.LATERALITY]: exercise[EXERCISES.FIELDS.LATERALITY],
          [EXERCISES.FIELDS.REPETITIONS]: getExerciseConfigurationField({
            exerciseConfiguration: exercise.configuration,
            generalConfiguration,
            mode: selectedMode,
            field: EXERCISES.FIELDS.REPETITIONS
          }),
          [EXERCISES.FIELDS.NUMBER_OF_SETS]: getExerciseConfigurationField({
            exerciseConfiguration: exercise.configuration,
            generalConfiguration,
            mode: selectedMode,
            field: EXERCISES.FIELDS.NUMBER_OF_SETS
          }),
          [EXERCISES.FIELDS.SET_TIME]: getExerciseConfigurationField({
            exerciseConfiguration: exercise.configuration,
            generalConfiguration,
            mode: selectedMode,
            field: EXERCISES.FIELDS.SET_TIME
          }),
          [EXERCISES.FIELDS.REST_TIME]: getExerciseConfigurationField({
            exerciseConfiguration: exercise.configuration,
            generalConfiguration,
            mode: selectedMode,
            field: EXERCISES.FIELDS.REST_TIME
          }),
          [EXERCISES.FIELDS.WEIGHT]: getLastExerciseHistoryPointByMode(exercise.history, selectedMode)?.[
            EXERCISES.FIELDS.WEIGHT
          ]
        }
      ]
    });
  }

  function handleExerciseFinish(numberOfSeriesCompleted) {
    const updatedExercises = newWorkoutState.exercises.map(exercise => {
      if (exercise.id === selectedExerciseId) {
        return {
          ...exercise,
          [EXERCISES.FIELDS.COMPLETED_SETS]: numberOfSeriesCompleted,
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

  const exercisesOptions = exercises
    ?.map(exercise => {
      return {
        id: exercise.id,
        label: exercise[EXERCISES.FIELDS.NAME],
        [EXERCISES.FIELDS.MUSCLE_GROUP]: exercise[EXERCISES.FIELDS.MUSCLE_GROUP]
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
            generalConfiguration={generalConfiguration}
            mode={selectedMode}
            onFinish={handleExerciseFinish}
            onStart={handleExerciseStart}
            startTime={selectedExerciseStartTime}
          />
          {isExerciseStarted ? (
            <IonButton className="la-btn" color="white" fill="clear" onClick={handleLockScreenClick}>
              <FontAwesomeIcon className="mr-2" icon={faLock} />
              Bloquear pantalla
            </IonButton>
          ) : (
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
  setIsGlobalScreenLocked: PropTypes.func.isRequired,
  updateNewWorkoutState: PropTypes.func.isRequired
};

export default Entrenamientos;
