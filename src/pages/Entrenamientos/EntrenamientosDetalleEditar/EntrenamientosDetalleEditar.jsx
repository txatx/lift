import { IonButton, IonContent, IonText, useIonRouter, useIonViewWillEnter } from "@ionic/react";
import PropTypes from "prop-types";
import { useState } from "react";
import { generatePath } from "react-router";

import { EXERCISES, ROUTER } from "app_constants";
import Biselect from "components/Biselect";
import FormInput, { INPUT_TYPES } from "components/FormInput";
import MuscleGroupIcon from "components/MuscleGroupIcon/MuscleGroupIcon";
import PageTitle from "components/PageTitle";
import PageWithHeader from "components/PageWithHeader";
import { getExerciseData, getWorkoutHistory, updateWorkoutHistoryEntry } from "utils/filesystem";
import { getPageUrl } from "utils/router";
import { useToast } from "utils/toasts";

const EntrenamientosDetalleEditar = props => {
  const { match } = props;
  const ionRouter = useIonRouter();
  const { showSuccessToast, showErrorToast } = useToast();
  const [originalWorkoutData, setOriginalWorkoutData] = useState([]);
  const [workoutData, setWorkoutData] = useState([]);

  const workoutId = match.params[ROUTER.DYNAMIC_PARAMETERS.ID_ENTRENAMIENTO];

  useIonViewWillEnter(() => {
    fetchData();
  });

  function fetchData() {
    getWorkoutHistory()
      .then(data => {
        const thisWorkout = data.find(workout => workout.id === workoutId);
        setOriginalWorkoutData(thisWorkout);
        return thisWorkout;
      })
      .then(data => {
        return Promise.all([
          data,
          ...data.exercises.map(exercise => {
            return getExerciseData(exercise.id);
          })
        ]);
      })
      .then(response => {
        const [thisWorkout, ...exercisesData] = response;

        const exercisesComplete = thisWorkout.exercises.map(exercise => {
          const exerciseData = exercisesData.find(item => item.id === exercise.id);
          return {
            ...exercise,
            name: exerciseData.name,
            muscleGroup: exerciseData.muscleGroup
          };
        });

        const completeWorkout = {
          ...thisWorkout,
          exercises: exercisesComplete
        };

        setWorkoutData(completeWorkout);
      });
  }

  function handleInputChange(exerciseId, field, value) {
    const updatedWorkoutExercises = workoutData.exercises.map(exercise => {
      if (exercise.id === exerciseId) {
        return {
          ...exercise,
          [field]: value
        };
      }
      return exercise;
    });
    setWorkoutData({
      ...workoutData,
      exercises: updatedWorkoutExercises
    });
  }

  function handleSaveClick() {
    const cleanedWorkoutData = {
      ...workoutData,
      exercises: workoutData.exercises.map(exercise => {
        const { name, muscleGroup, ...rest } = exercise;
        return rest;
      })
    };

    updateWorkoutHistoryEntry(workoutId, cleanedWorkoutData)
      .then(() => {
        showSuccessToast("Entrenamiento editado correctamente");
        ionRouter.push(
          generatePath(getPageUrl(ROUTER.TABS.ENTRENAMIENTOS, ROUTER.PAGES_IDS.ENTRENAMIENTOS_DETALLE), {
            [ROUTER.DYNAMIC_PARAMETERS.ID_ENTRENAMIENTO]: workoutId
          })
        );
      })
      .catch(err => {
        console.error("Error updating workout data: ", err);
        showErrorToast("Error updating workout data");
      });
  }

  function handleCancelClick() {
    ionRouter.push(
      generatePath(getPageUrl(ROUTER.TABS.ENTRENAMIENTOS, ROUTER.PAGES_IDS.ENTRENAMIENTOS_DETALLE), {
        [ROUTER.DYNAMIC_PARAMETERS.ID_ENTRENAMIENTO]: workoutId
      })
    );
  }

  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        <PageTitle label="Entrenamientos detalle editar" />
        <div className="la-workout-exercise-list">
          {workoutData?.exercises?.map(exercise => {
            const originalExerciseData = originalWorkoutData.exercises.find(item => item.id === exercise.id);
            const originalWeight = originalExerciseData?.[EXERCISES.EXERCISE_FIELDS.WEIGHT];
            const originalRepetitions = originalExerciseData?.[EXERCISES.EXERCISE_FIELDS.REPETITIONS];
            const originalNumberOfSeriesCompleted = originalExerciseData?.numberOfSeriesCompleted;
            const originalMode = originalExerciseData?.mode;

            return (
              <div key={exercise.id} className="la-workout-exercise-item">
                <div className="la-workout-exercise-item-header">
                  <MuscleGroupIcon muscleGroup={exercise.muscleGroup} />
                  <IonText>{exercise.name}</IonText>
                </div>
                <div className="la-workout-exercise-item-content la-form">
                  <FormInput
                    className={originalWeight !== exercise[EXERCISES.EXERCISE_FIELDS.WEIGHT] ? "la-changed" : ""}
                    inputType={INPUT_TYPES.TEXT}
                    label={EXERCISES.EXERCISE_FIELDS_LABELS[EXERCISES.EXERCISE_FIELDS.WEIGHT]}
                    onIonInput={ev =>
                      handleInputChange(exercise.id, EXERCISES.EXERCISE_FIELDS.WEIGHT, Number(ev.target.value))
                    }
                    type="number"
                    units={EXERCISES.EXERCISE_FIELDS_UNITS[EXERCISES.EXERCISE_FIELDS.WEIGHT]}
                    value={exercise[EXERCISES.EXERCISE_FIELDS.WEIGHT]}
                    wrapperClassName="la-flex-evenly"
                  />
                  <FormInput
                    className={
                      originalRepetitions !== exercise[EXERCISES.EXERCISE_FIELDS.REPETITIONS] ? "la-changed" : ""
                    }
                    inputType={INPUT_TYPES.TEXT}
                    label={EXERCISES.EXERCISE_FIELDS_LABELS[EXERCISES.EXERCISE_FIELDS.REPETITIONS]}
                    onIonInput={ev =>
                      handleInputChange(exercise.id, EXERCISES.EXERCISE_FIELDS.REPETITIONS, Number(ev.target.value))
                    }
                    type="number"
                    value={exercise[EXERCISES.EXERCISE_FIELDS.REPETITIONS]}
                    wrapperClassName="la-flex-evenly"
                  />
                  <FormInput
                    className={originalNumberOfSeriesCompleted !== exercise.numberOfSeriesCompleted ? "la-changed" : ""}
                    inputType={INPUT_TYPES.TEXT}
                    label="Series"
                    onIonInput={ev =>
                      handleInputChange(exercise.id, "numberOfSeriesCompleted", Number(ev.target.value))
                    }
                    type="number"
                    value={exercise.numberOfSeriesCompleted}
                    wrapperClassName="la-flex-evenly"
                  />
                  <Biselect
                    className={originalMode !== exercise.mode ? "la-changed" : ""}
                    label="Modo"
                    onChange={value => handleInputChange(exercise.id, "mode", value)}
                    options={[
                      {
                        label: EXERCISES.EXERCISE_MODES_LABELS[EXERCISES.EXERCISE_MODES.HIPERTROFIA],
                        value: EXERCISES.EXERCISE_MODES.HIPERTROFIA
                      },
                      {
                        label: EXERCISES.EXERCISE_MODES_LABELS[EXERCISES.EXERCISE_MODES.TONIFICACION],
                        value: EXERCISES.EXERCISE_MODES.TONIFICACION
                      }
                    ]}
                    value={exercise.mode}
                  />
                </div>
              </div>
            );
          })}
        </div>
        <div className="w-100">
          <IonButton className="la-btn w-100 mb-1" onClick={handleSaveClick}>
            Guardar
          </IonButton>
          <IonButton className="la-btn w-100" color="white" fill="clear" onClick={handleCancelClick}>
            Cancelar
          </IonButton>
        </div>
      </IonContent>
    </PageWithHeader>
  );
};

EntrenamientosDetalleEditar.propTypes = {
  match: PropTypes.object
};

export default EntrenamientosDetalleEditar;
