import { faChartSimple, faPlay, faPlus } from "@fortawesome/free-solid-svg-icons";
import { IonContent, useIonViewWillEnter } from "@ionic/react";
import PropTypes from "prop-types";
import { useState } from "react";

import { ROUTER } from "app_constants";
import BigChoice from "components/BigChoice";
import PageTitle from "components/PageTitle";
import PageWithHeader from "components/PageWithHeader";
import Tabs from "components/Tabs";
import { getNewWorkoutData } from "utils/filesystem";
import { getPageUrl } from "utils/router";
import { useToast } from "utils/toasts";

const Entrenamientos = props => {
  const { showErrorToast } = useToast();
  const [workoutData, setWorkoutData] = useState(null);

  const isWorkoutStarted = Boolean(workoutData?.startTime);

  useIonViewWillEnter(() => {
    fetchData();
  });

  function fetchData() {
    getNewWorkoutData()
      .then(data => {
        setWorkoutData(data);
      })
      .catch(error => {
        console.error("Error al recuperar los datos del entrenamiento: ", error);
        showErrorToast("Error al recuperar los datos del entrenamiento");
      });
  }

  const options = [
    {
      icon: faChartSimple,
      label: "Ver estadísticas",
      routerLink: ""
    },
    ...isWorkoutStarted
      ? [
        {
          icon: faPlay,
          label: "Continuar entrenamiento",
          routerLink: getPageUrl(ROUTER.TABS.ENTRENAMIENTOS, ROUTER.PAGES_IDS.ENTRENAMIENTOS_NUEVO)
        }
      ]
      : [
        {
          icon: faPlus,
          label: "Nuevo entrenamiento",
          routerLink: getPageUrl(ROUTER.TABS.ENTRENAMIENTOS, ROUTER.PAGES_IDS.ENTRENAMIENTOS_NUEVO)
        }
      ]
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
