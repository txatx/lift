import { IonContent } from "@ionic/react";
import PropTypes from "prop-types";

import PageTitle from "components/PageTitle";
import PageWithHeader from "components/PageWithHeader";

import EntrenamientosList from "./EntrenamientosList";

const EntrenamientosEstadisticas = props => {
  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        <PageTitle label="Entrenamientos Estadísticas" />

        <EntrenamientosList />
      </IonContent>
    </PageWithHeader>
  );
};

EntrenamientosEstadisticas.propTypes = {};

export default EntrenamientosEstadisticas;
