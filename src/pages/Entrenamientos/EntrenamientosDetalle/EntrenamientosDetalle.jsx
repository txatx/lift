import { faEquals, faPencil, faTrash, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IonContent, IonLabel, IonText, useIonRouter, useIonViewWillEnter } from "@ionic/react";
import PropTypes from "prop-types";
import { useRef, useState } from "react";
import { generatePath } from "react-router";

import { EXERCISES, ROUTER } from "app_constants";
import ConfirmationModal from "components/ConfirmationModal";
import MuscleGroupIcon from "components/MuscleGroupIcon/MuscleGroupIcon";
import PageTitle from "components/PageTitle";
import PageWithHeader from "components/PageWithHeader";
import { deleteWorkoutHistoryEntry, getExercise, getWorkoutHistory } from "utils/filesystem";
import { formatDate, formatWeight, formatWorkoutTime } from "utils/formatters";
import { getPageUrl } from "utils/router";
import { useToast } from "utils/toasts";
import { getWorkoutTotalWeight, getWorkoutTotalWeightByExerciseId } from "utils/workoutStats";

const EntrenamientosDetalle = props => {
  const { match } = props;
  const ionRouter = useIonRouter();
  const { showSuccessToast, showErrorToast } = useToast();
  const [workoutData, setWorkoutData] = useState([]);
  const confirmationModalRef = useRef(null);

  const workoutId = match.params[ROUTER.DYNAMIC_PARAMETERS.ID_ENTRENAMIENTO];

  useIonViewWillEnter(() => {
    fetchData();
  });

  function fetchData() {
    getWorkoutHistory()
      .then(data => {
        const thisWorkout = data.find(workout => workout.id === workoutId);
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
            [EXERCISES.FIELDS.NAME]: thisExercise?.[EXERCISES.FIELDS.NAME],
            [EXERCISES.FIELDS.MUSCLE_GROUP]: thisExercise?.[EXERCISES.FIELDS.MUSCLE_GROUP]
          };
        });

        const completeWorkout = {
          ...thisWorkout,
          exercises: exercisesComplete
        };

        setWorkoutData(completeWorkout);
      });
  }

  function handleDeleteClick() {
    confirmationModalRef.current.present();
  }

  function handleDeleteConfirmationClick() {
    confirmationModalRef.current.dismiss();
    deleteWorkoutHistoryEntry(workoutId)
      .then(() => {
        showSuccessToast("Entrenamiento eliminado correctamente");
        ionRouter.push(getPageUrl(ROUTER.TABS.ENTRENAMIENTOS, ROUTER.PAGES_IDS.ENTRENAMIENTOS));
      })
      .catch(err => {
        console.error("Error deleting workout data: ", err);
        showErrorToast("Error deleting workout data");
      });
  }

  const menuOptions = [
    {
      label: "Editar entrenamiento",
      icon: faPencil,
      onClick: () => {
        ionRouter.push(
          generatePath(getPageUrl(ROUTER.TABS.ENTRENAMIENTOS, ROUTER.PAGES_IDS.ENTRENAMIENTOS_DETALLE_EDITAR), {
            [ROUTER.DYNAMIC_PARAMETERS.ID_ENTRENAMIENTO]: workoutId
          })
        );
      }
    },
    {
      label: "Eliminar entrenamiento",
      icon: faTrash,
      color: "danger",
      onClick: handleDeleteClick
    }
  ];

  const confirmationModalOptions = [
    {
      label: "Cancelar",
      onClick: () => {
        confirmationModalRef.current.dismiss();
      }
    },
    {
      label: "Eliminar",
      color: "danger",
      onClick: handleDeleteConfirmationClick
    }
  ];

  const formattedDate = formatDate(workoutData?.startTime);
  const formattedWorkoutTime = formatWorkoutTime(workoutData?.startTime, workoutData?.finishTime);
  const totalWeight = formatWeight(getWorkoutTotalWeight(workoutData));
  const numberOfExercises = workoutData?.exercises?.length;

  return (
    <PageWithHeader options={menuOptions}>
      <IonContent className="la-inicio ion-padding">
        <PageTitle label="Entrenamientos detalle" />
        <div className="la-workout-detail-header">
          <div>
            <IonLabel>Fecha</IonLabel>
            <IonText>{formattedDate}</IonText>
          </div>
          <div>
            <IonLabel>Tiempo</IonLabel>
            <IonText>{formattedWorkoutTime}</IonText>
          </div>
          <div>
            <IonLabel>Peso total</IonLabel>
            <IonText>{totalWeight}</IonText>
          </div>
          <div>
            <IonLabel>Ejercicios</IonLabel>
            <IonText>{numberOfExercises}</IonText>
          </div>
        </div>
        <div className="la-workout-detail-list">
          {workoutData?.exercises?.map(exercise => {
            const totalExerciseWeight = formatWeight(getWorkoutTotalWeightByExerciseId(workoutData, exercise.id));
            return (
              <div key={exercise.id} className="la-workout-detail-list-item">
                <div className="la-item-header">
                  <MuscleGroupIcon muscleGroup={exercise[EXERCISES.FIELDS.MUSCLE_GROUP]} />
                  <IonText>{exercise[EXERCISES.FIELDS.NAME]}</IonText>
                </div>
                <div className="la-item-content">
                  <IonLabel>Peso total (Peso x Repeticiones x Lateralidad x Series)</IonLabel>
                  <IonText>
                    {formatWeight(exercise[EXERCISES.FIELDS.WEIGHT])} <FontAwesomeIcon icon={faXmark} />
                    {exercise[EXERCISES.FIELDS.REPETITIONS]}
                    <FontAwesomeIcon icon={faXmark} />
                    {exercise[EXERCISES.FIELDS.LATERALITY] === EXERCISES.LATERALITIES.BILATERAL ? "1" : "2"}
                    <FontAwesomeIcon icon={faXmark} />
                    {exercise[EXERCISES.FIELDS.COMPLETED_SETS]}
                    <FontAwesomeIcon icon={faEquals} />
                    {totalExerciseWeight}
                  </IonText>
                </div>
              </div>
            );
          })}
        </div>
      </IonContent>
      <ConfirmationModal
        ref={confirmationModalRef}
        options={confirmationModalOptions}
        title="¿Estás seguro de eliminar el entrenamiento?"
      />
    </PageWithHeader>
  );
};

EntrenamientosDetalle.propTypes = {
  match: PropTypes.object.isRequired
};

export default EntrenamientosDetalle;
