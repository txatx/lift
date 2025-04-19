import { IonContent } from "@ionic/react";
import PropTypes from "prop-types";

import PageTitle from "components/PageTitle";
import PageWithHeader from "components/PageWithHeader";

const EntrenamientosEstadisticas = props => {
  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        <PageTitle label="Entrenamientos Estadísticas" />
      </IonContent>
    </PageWithHeader>
  );
};

EntrenamientosEstadisticas.propTypes = {};

export default EntrenamientosEstadisticas;
