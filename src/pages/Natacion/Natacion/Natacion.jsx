import { IonButton, IonContent } from "@ionic/react";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";

import PageTitle from "components/PageTitle";
import PageWithHeader from "components/PageWithHeader";
import Tabs from "components/Tabs";
import { getHealthConnectData } from "utils/filesystem";
import { getSwimmingData } from "utils/healthConnectStats";

import NatacionList from "./NatacionList";

const Natacion = props => {
  const [swimmingData, setSwimmingData] = useState([]);
  useEffect(() => {
    fetchHealthConnectData();
  }, []);

  function fetchHealthConnectData() {
    getHealthConnectData().then(data => {
      const filteredData = getSwimmingData(data);
      setSwimmingData(filteredData);
    });
  }

  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        <PageTitle title="Natación" />
        <NatacionList swimmingData={swimmingData} />
      </IonContent>
      <Tabs />
    </PageWithHeader>
  );
};

Natacion.propTypes = {};

export default Natacion;
