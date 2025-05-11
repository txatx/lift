import { IonButton, IonContent, IonText, useIonRouter, useIonViewWillEnter } from "@ionic/react";
import PropTypes from "prop-types";
import { useState } from "react";

import { EXERCISES, ROUTER } from "app_constants";
import MuscleGroupIcon from "components/MuscleGroupIcon/MuscleGroupIcon";
import PageTitle from "components/PageTitle";
import PageWithHeader from "components/PageWithHeader";
import ParamField from "components/ParamField";
import { getExercise, getWorkoutHistory, updateWorkoutHistoryEntry } from "utils/filesystem";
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
            return getExercise(exercise.id);
          })
        ]);
      })
      .then(response => {
        const [thisWorkout, ...exercises] = response;

        const exercisesComplete = thisWorkout.exercises.map(exercise => {
          const thisExercise = exercises.find(item => item.id === exercise.id);
          return {
            ...exercise,
            [EXERCISES.FIELDS.NAME]: thisExercise[EXERCISES.FIELDS.NAME],
            [EXERCISES.FIELDS.MUSCLE_GROUP]: thisExercise[EXERCISES.FIELDS.MUSCLE_GROUP]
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
    updateWorkoutHistoryEntry(workoutId, workoutData)
      .then(() => {
        showSuccessToast("Entrenamiento editado correctamente");
        ionRouter.goBack();
      })
      .catch(err => {
        console.error("Error updating workout data: ", err);
        showErrorToast("Error updating workout data");
      });
  }

  function handleCancelClick() {
    ionRouter.goBack();
  }

  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        <PageTitle label="Entrenamientos detalle editar" />
        <div className="la-workout-exercise-list">
          {workoutData?.exercises?.map(exercise => {
            const originalExerciseData = originalWorkoutData.exercises.find(item => item.id === exercise.id);
            const originalWeight = originalExerciseData?.[EXERCISES.FIELDS.WEIGHT];
            const originalRepetitions = originalExerciseData?.[EXERCISES.FIELDS.REPETITIONS];
            const originalNumberOfSeriesCompleted = originalExerciseData?.[EXERCISES.FIELDS.COMPLETED_SETS];

            return (
              <div key={exercise.id} className="la-workout-exercise-item">
                <div className="la-workout-exercise-item-header">
                  <MuscleGroupIcon muscleGroup={exercise[EXERCISES.FIELDS.MUSCLE_GROUP]} />
                  <IonText>{exercise[EXERCISES.FIELDS.NAME]}</IonText>
                </div>
                <div className="la-workout-exercise-item-content la-form">
                  <ParamField
                    className={originalWeight !== exercise[EXERCISES.FIELDS.WEIGHT] ? "la-changed" : ""}
                    data={exercise}
                    field={EXERCISES.FIELDS.WEIGHT}
                    mode={exercise.mode}
                    onChange={(mode, field, value) => handleInputChange(exercise.id, field, value)}
                    wrapperClassName="la-flex-evenly"
                  />
                  <ParamField
                    className={originalRepetitions !== exercise[EXERCISES.FIELDS.REPETITIONS] ? "la-changed" : ""}
                    data={exercise}
                    field={EXERCISES.FIELDS.REPETITIONS}
                    mode={exercise.mode}
                    onChange={(mode, field, value) => handleInputChange(exercise.id, field, value)}
                    wrapperClassName="la-flex-evenly"
                  />
                  <ParamField
                    className={
                      originalNumberOfSeriesCompleted !== exercise[EXERCISES.FIELDS.COMPLETED_SETS] ? "la-changed" : ""
                    }
                    data={exercise}
                    field={EXERCISES.FIELDS.COMPLETED_SETS}
                    mode={exercise.mode}
                    onChange={(mode, field, value) => handleInputChange(exercise.id, field, value)}
                    wrapperClassName="la-flex-evenly"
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
