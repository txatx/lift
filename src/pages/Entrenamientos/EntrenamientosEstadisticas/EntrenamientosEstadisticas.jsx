import { IonContent, useIonViewWillEnter } from "@ionic/react";
import PropTypes from "prop-types";
import { useState } from "react";

import PageTitle from "components/PageTitle";
import PageWithHeader from "components/PageWithHeader";
import { getWorkoutHistory } from "utils/filesystem";

import EntrenamientosList from "./EntrenamientosList";

const EntrenamientosEstadisticas = props => {
  const [workoutHistory, setWorkoutHistory] = useState([]);

  useIonViewWillEnter(() => {
    getWorkoutHistory().then(data => {
      setWorkoutHistory(data);
    });
  });

  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        <PageTitle label="Entrenamientos Estadísticas" />

        <EntrenamientosList workoutHistory={workoutHistory} />
      </IonContent>
    </PageWithHeader>
  );
};

EntrenamientosEstadisticas.propTypes = {};

export default EntrenamientosEstadisticas;
