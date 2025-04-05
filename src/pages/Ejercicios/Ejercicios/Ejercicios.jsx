import { IonButton, IonContent, useIonViewWillEnter } from "@ionic/react";
import PropTypes from "prop-types";
import React, { useEffect, useState } from "react";
import { generatePath } from "react-router";

import { ROUTER } from "app_constants";
import { DYNAMIC_PARAMETERS } from "app_constants/router";
import ExerciseOverviewBox from "components/Boxes/ExerciseOverviewBox";
import PageWithHeader from "components/PageWithHeader";
import Tabs from "components/Tabs";
import { getExercisesData } from "utils/filesystem";
import { getPageUrl } from "utils/router";
import { useToast } from "utils/toasts";

const Ejercicios = props => {
  const { setCurrentPageId } = props;
  const { showErrorToast } = useToast();
  const [exercisesData, setExercisesData] = useState([]);

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.EJERCICIOS);
  }, []);

  useIonViewWillEnter(() => {
    retrieveExercisesData();
  });

  function retrieveExercisesData() {
    getExercisesData()
      .then(data => {
        setExercisesData(data);
      })
      .catch(error => {
        showErrorToast("Error retrieving exercise data");
        console.error("Error retrieving exercise data:", error);
      });
  }

  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        {exercisesData.map(exercise => (
          <ExerciseOverviewBox
            key={exercise.id}
            data={exercise.data}
            id={exercise.id}
            muscleGroup={exercise.muscleGroup}
            name={exercise.name}
          />
        ))}

        <IonButton
          className="la-btn"
          color="primary"
          routerLink={generatePath(getPageUrl(ROUTER.TABS.EJERCICIOS, ROUTER.PAGES_IDS.EDITAR_EJERCICIO), {
            [DYNAMIC_PARAMETERS.ID_EJERCICIO]: "new"
          })}
        >
          Nuevo ejercicio
        </IonButton>
      </IonContent>
      <Tabs />
    </PageWithHeader>
  );
};

Ejercicios.propTypes = {
  setCurrentPageId: PropTypes.func.isRequired
};

export default Ejercicios;
