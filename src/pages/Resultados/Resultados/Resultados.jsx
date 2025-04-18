import { IonContent } from "@ionic/react";
import PropTypes from "prop-types";

import PageTitle from "components/PageTitle";
import PageWithHeader from "components/PageWithHeader";

const Resultados = props => {
  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        <PageTitle label="Resultados" />
        HOLA
      </IonContent>
    </PageWithHeader>
  );
};

Resultados.propTypes = {};

export default Resultados;
