import { IonContent, IonLabel, IonText, useIonViewWillEnter } from "@ionic/react";
import PropTypes from "prop-types";
import { useState } from "react";

import { ROUTER } from "app_constants";
import PageTitle from "components/PageTitle";
import PageWithHeader from "components/PageWithHeader";
import { getHealthConnectData } from "utils/filesystem";
import { formatDate, formatPace, formatSwimTime } from "utils/formatters";
import { getAveragePace, getAverageSwolf, getSwimmingData } from "utils/healthConnectStats";

import HeartRateSection from "./HeartRateSection";

const NatacionDetalle = props => {
  const { match } = props;
  const [swim, setSwim] = useState(null);
  const workoutId = match.params[ROUTER.DYNAMIC_PARAMETERS.ID_ENTRENAMIENTO];

  useIonViewWillEnter(() => {
    fetchData();
  });

  function fetchData() {
    getHealthConnectData().then(data => {
      const filteredData = getSwimmingData(data);

      const thisWorkout = filteredData.find(entry => entry.id === workoutId);
      setSwim(thisWorkout);
    });
  }

  const date = formatDate(swim?.startDate);
  const duration = formatSwimTime(swim?.duration);
  const distance = swim?.distance ? `${(swim.distance / 1000).toFixed(2)} km` : "N/A";
  const averageSwolf = getAverageSwolf(swim);
  const laps = swim?.segments?.length || 0;
  const pace = formatPace(getAveragePace(swim));

  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        <PageTitle label="Natación detalle" />
        <div className="la-workout-detail-header">
          <div>
            <IonLabel>Fecha</IonLabel>
            <IonText>{date}</IonText>
          </div>
          <div>
            <IonLabel>Tiempo</IonLabel>
            <IonText>{duration}</IonText>
          </div>
          <div>
            <IonLabel>Distancia</IonLabel>
            <IonText>{distance}</IonText>
          </div>
          <div>
            <IonLabel>SWOLF medio</IonLabel>
            <IonText>{averageSwolf}</IonText>
          </div>
          <div>
            <IonLabel>Vueltas</IonLabel>
            <IonText>{laps}</IonText>
          </div>
          <div>
            <IonLabel>Ritmo medio</IonLabel>
            <IonText>{pace}</IonText>
          </div>
        </div>
        <HeartRateSection swim={swim} />
      </IonContent>
    </PageWithHeader>
  );
};

NatacionDetalle.propTypes = {
  match: PropTypes.object.isRequired
};

export default NatacionDetalle;
