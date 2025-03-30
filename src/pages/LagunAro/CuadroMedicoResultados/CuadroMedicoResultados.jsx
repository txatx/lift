import { IonLabel, IonSegment, IonSegmentButton } from "@ionic/react";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import API from "API";
import { CUADRO_MEDICO, ROUTER } from "app_constants";
import PageWithHeader from "components/PageWithHeader";

import ListView from "./ListView";
import MapView from "./MapView";

const CuadroMedicoResultados = props => {
  const { location, setCurrentPageId } = props;
  const { t, i18n } = useTranslation();
  const SEGMENTS = {
    LIST: "LIST",
    MAP: "MAP"
  };
  const urlParams = new URLSearchParams(location.search);
  const queryParams = Object.fromEntries(urlParams.entries());

  const [selectedSegment, setSelectedSegment] = useState(SEGMENTS.LIST);
  const [cuadroMedicoData, setCuadroMedicoData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.CUADRO_MEDICO_RESULTADOS);
  }, []);

  useEffect(() => {
    fetchData();
  }, [i18n.language]);

  function fetchData() {
    setIsLoading(true);
    API.get({
      entity: API.ENTITIES.CUADRO_MEDICO.QUERY,
      params: {
        idioma: i18n.language,
        especialidad:
          queryParams?.[CUADRO_MEDICO.QUERY_PARAMS.ESPECIALIDAD] === CUADRO_MEDICO.ALL_VALUE
            ? ""
            : queryParams?.[CUADRO_MEDICO.QUERY_PARAMS.ESPECIALIDAD],
        provincia:
          queryParams?.[CUADRO_MEDICO.QUERY_PARAMS.PROVINCIA] === CUADRO_MEDICO.ALL_VALUE
            ? ""
            : queryParams?.[CUADRO_MEDICO.QUERY_PARAMS.PROVINCIA],
        municipio:
          queryParams?.[CUADRO_MEDICO.QUERY_PARAMS.MUNICIPIO] === CUADRO_MEDICO.ALL_VALUE
            ? ""
            : queryParams?.[CUADRO_MEDICO.QUERY_PARAMS.MUNICIPIO],
        medicoCentro: queryParams?.[CUADRO_MEDICO.QUERY_PARAMS.MEDICO_CENTRO]
      },
      onSuccess: response => {
        const data = response.map((item, index) => {
          return {
            ...item,
            id: index
          };
        });
        setCuadroMedicoData(data);
      },
      onError: error => {
        console.error("Error fetching cuadro medico", error);
      },
      onFinally: () => {
        setTimeout(() => {
          console.warn("Simulating slow API response");
          setIsLoading(false);
        }, 2000);
      }
    });
  }

  function handleSegmentChange(e) {
    const value = e.detail.value;
    setSelectedSegment(value);
  }

  return (
    <PageWithHeader
      className="la-with-google-maps"
      headerChildren={
        <IonSegment className="la-segment" onIonChange={handleSegmentChange} value={selectedSegment}>
          <IonSegmentButton value={SEGMENTS.LIST}>
            <IonLabel>{t("Listado")}</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value={SEGMENTS.MAP}>
            <IonLabel>{t("Mapa")}</IonLabel>
          </IonSegmentButton>
        </IonSegment>
      }
    >
      {selectedSegment === SEGMENTS.LIST && (
        <ListView data={cuadroMedicoData} isLoading={isLoading} queryParams={queryParams} />
      )}
      {selectedSegment === SEGMENTS.MAP && (
        <MapView data={cuadroMedicoData} isLoading={isLoading} queryParams={queryParams} />
      )}
    </PageWithHeader>
  );
};

CuadroMedicoResultados.propTypes = {
  location: PropTypes.object.isRequired,
  setCurrentPageId: PropTypes.func.isRequired
};

export default CuadroMedicoResultados;
