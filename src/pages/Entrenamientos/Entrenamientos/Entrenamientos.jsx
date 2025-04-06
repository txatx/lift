import { IonButton, IonContent } from "@ionic/react";
import PropTypes from "prop-types";

import PageWithHeader from "components/PageWithHeader";
import Tabs from "components/Tabs";

const Entrenamientos = props => {
  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        <h1>Entrenamientos</h1>
        <IonButton className="la-btn" color="primary">
          Nuevo entrenamiento
        </IonButton>
      </IonContent>
      <Tabs />
    </PageWithHeader>
  );
};

Entrenamientos.propTypes = {};

export default Entrenamientos;
