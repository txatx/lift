import { IonButton, IonContent, useIonViewWillEnter } from "@ionic/react";
import PropTypes from "prop-types";
import { useState } from "react";
import { generatePath } from "react-router";

import { EXERCISES, ROUTER } from "app_constants";
import { DYNAMIC_PARAMETERS } from "app_constants/router";
import MuscleGroupIcon from "components/MuscleGroupIcon/MuscleGroupIcon";
import PageWithHeader from "components/PageWithHeader";
import ProgressGraph from "components/ProgressGraph";
import { getExercise, getWorkoutHistory } from "utils/filesystem";
import { getPageUrl } from "utils/router";

import Overview from "./Overview";

const EjercicioDetalle = props => {
  const { match } = props;
  const [exercise, setExercise] = useState({});
  const [workoutHistory, setWorkoutHistory] = useState([]);

  const exerciseId = match.params[DYNAMIC_PARAMETERS.ID_EJERCICIO];

  useIonViewWillEnter(() => {
    fetchData();
  });

  function fetchData() {
    getExercise(exerciseId)
      .then(data => {
        setExercise(data);
        return getWorkoutHistory();
      })
      .then(workouts => {
        setWorkoutHistory(workouts);
      })
      .catch(error => {
        console.error("Error fetching exercise data: ", error);
      });
  }

  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        <div className="la-page-title">
          <MuscleGroupIcon muscleGroup={exercise[EXERCISES.FIELDS.MUSCLE_GROUP]} />
          {exercise[EXERCISES.FIELDS.NAME]}
        </div>
        <Overview exerciseHistory={exercise.history} exerciseId={exerciseId} workoutHistory={workoutHistory} />
        <ProgressGraph exerciseHistory={exercise.history} />

        <IonButton
          className="la-btn"
          color="primary"
          routerLink={generatePath(getPageUrl(ROUTER.TABS.EJERCICIOS, ROUTER.PAGES_IDS.EDITAR_EJERCICIO), {
            [DYNAMIC_PARAMETERS.ID_EJERCICIO]: exerciseId
          })}
        >
          Editar ejercicio
        </IonButton>
      </IonContent>
    </PageWithHeader>
  );
};

EjercicioDetalle.propTypes = {
  match: PropTypes.object
};

export default EjercicioDetalle;
