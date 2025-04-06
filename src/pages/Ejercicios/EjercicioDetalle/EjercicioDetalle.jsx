import { IonButton, IonContent, IonImg, useIonViewWillEnter } from "@ionic/react";
import PropTypes from "prop-types";
import { useState } from "react";
import { generatePath } from "react-router";

import { EXERCISES, ROUTER } from "app_constants";
import { DYNAMIC_PARAMETERS } from "app_constants/router";
import ExerciseHistoryOverviewBox from "components/Boxes/ExerciseHistoryOverviewBox";
import PageWithHeader from "components/PageWithHeader";
import ProgressGraph from "components/ProgressGraph";
import { getExerciseData, getExerciseHistory, writeAllExercisesHistory } from "utils/filesystem";
import { getPageUrl } from "utils/router";

import Overview from "./Overview";

const EjercicioDetalle = props => {
  const { match } = props;
  const [exerciseData, setExerciseData] = useState({});
  const [exerciseHistory, setExerciseHistory] = useState([]);

  const exerciseId = match.params[DYNAMIC_PARAMETERS.ID_EJERCICIO];
  const iconPath = EXERCISES.MUSCLE_GROUPS_ICON_PATHS[exerciseData.muscleGroup];

  useIonViewWillEnter(() => {
    fetchData();
  });

  function fetchData() {
    getExerciseData(exerciseId)
      .then(data => {
        setExerciseData(data);
        return getExerciseHistory(exerciseId);
      })
      .then(history => {
        setExerciseHistory(history);
      })
      .catch(error => {
        console.error("Error fetching exercise data: ", error);
      });
  }

  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        <div className="la-page-title">
          <IonImg src={iconPath} />
          {exerciseData.name}
        </div>
        <Overview exerciseHistory={exerciseHistory} />
        <ProgressGraph exerciseHistory={exerciseHistory} />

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
