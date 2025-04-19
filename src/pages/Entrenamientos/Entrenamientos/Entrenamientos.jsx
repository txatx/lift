import { faChartSimple, faPlay, faPlus } from "@fortawesome/free-solid-svg-icons";
import { IonContent } from "@ionic/react";
import PropTypes from "prop-types";

import { ROUTER } from "app_constants";
import BigChoice from "components/BigChoice";
import PageTitle from "components/PageTitle";
import PageWithHeader from "components/PageWithHeader";
import Tabs from "components/Tabs";
import { getPageUrl } from "utils/router";

const Entrenamientos = props => {
  const { newWorkoutState } = props;

  const isWorkoutStarted = Boolean(newWorkoutState?.startTime);

  const options = [
    {
      icon: faChartSimple,
      label: "Ver estadísticas",
      routerLink: getPageUrl(ROUTER.TABS.ENTRENAMIENTOS, ROUTER.PAGES_IDS.ENTRENAMIENTOS_ESTADISTICAS)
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

Entrenamientos.propTypes = {
  newWorkoutState: PropTypes.object.isRequired
};

export default Entrenamientos;
