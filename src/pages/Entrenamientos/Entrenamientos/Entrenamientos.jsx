import { faChartSimple, faPlus } from "@fortawesome/free-solid-svg-icons";
import { IonButton, IonContent } from "@ionic/react";
import PropTypes from "prop-types";

import BigChoice from "components/BigChoice";
import PageTitle from "components/PageTitle";
import PageWithHeader from "components/PageWithHeader";
import Tabs from "components/Tabs";

const Entrenamientos = props => {
  const options = [
    {
      icon: faChartSimple,
      label: "Ver estadísticas",
      routerLink: ""
    },
    {
      icon: faPlus,
      label: "Nuevo entrenamiento",
      routerLink: ""
    }
  ];

  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        <PageTitle label="Entrenamientos" />
        <div className="la-flex la-flex-grow">
          <BigChoice options={options} />
        </div>
      </IonContent>
      <Tabs />
    </PageWithHeader>
  );
};

Entrenamientos.propTypes = {};

export default Entrenamientos;
