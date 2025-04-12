import { IonButton, IonContent } from "@ionic/react";
import PropTypes from "prop-types";

import PageTitle from "components/PageTitle";
import PageWithHeader from "components/PageWithHeader";
import Tabs from "components/Tabs";

const Natacion = props => {
  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        <PageTitle title="Natación" />
        <IonButton className="la-btn" color="primary">
          Nadar
        </IonButton>
      </IonContent>
      <Tabs />
    </PageWithHeader>
  );
};

Natacion.propTypes = {};

export default Natacion;
