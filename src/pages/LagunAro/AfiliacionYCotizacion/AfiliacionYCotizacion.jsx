import { IonContent } from "@ionic/react";
import { informationCircleOutline } from "ionicons/icons";
import PropTypes from "prop-types";
import React, { useEffect, useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import API from "API";
import { ROUTER } from "app_constants";
import InfoBox from "components/Boxes/InfoBox";
import NavigationBox from "components/Boxes/NavigationBox";
import ExternalLink from "components/ExternalLink";
import FieldList from "components/FieldList";
import PageWithHeader from "components/PageWithHeader";
import Table from "components/Table";
import { formatDate } from "utils/dates";
import { formatCurrency } from "utils/formatters";

const AfiliacionYCotizacion = props => {
  const { setCurrentPageId } = props;
  const { t, i18n } = useTranslation();
  const [misDatosData, setMisDatosData] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.AFILIACION_Y_COTIZACION);
  }, []);

  useEffect(() => {
    fetchData();
  }, [i18n.language]);

  function fetchData() {
    setIsLoading(true);
    API.get({
      entity: API.ENTITIES.MIS_DATOS.ALL,
      params: {
        idioma: i18n.language
      },
      onSuccess: response => {
        setMisDatosData(response);
      },
      onError: error => {
        console.error("Error fetching mis datos", error);
      },
      onFinally: () => {
        setTimeout(() => {
          console.log("Simulating slow API response");
          setIsLoading(false);
        }, 2000);
      }
    });
  }

  const afiliacionTableColumns = [
    {
      id: "date",
      label: t("Fecha"),
      size: 4
    },
    {
      id: "situation",
      label: t("Situación"),
      size: 8
    }
  ];

  const afiliacionTableRows =
    misDatosData.afiliaciones?.map(item => {
      return {
        date: formatDate(item.fecha, i18n.language),
        situation: (
          <React.Fragment>
            <strong>{item.situacion}</strong>
            <br />
            {item.cooperativa}
          </React.Fragment>
        )
      };
    }) || [];

  const cotizacionFields = [
    { label: t("Tarifa"), value: misDatosData.cotizacion?.tarifa },
    {
      label: t("Índice LagunAro"),
      value: `${misDatosData.cotizacion?.indice} ${t("(desde {{- fecha}})", { fecha: formatDate(misDatosData.cotizacion?.fechaIndice, i18n.language) })}`
    },
    {
      label: t("Base RETA"),
      value: `${formatCurrency(misDatosData.cotizacion?.base)} ${t("(desde {{- fecha}})", { fecha: formatDate(misDatosData.cotizacion?.fechaBase, i18n.language) })}`
    }
  ];

  return (
    <PageWithHeader>
      <IonContent className="ion-padding">
        <h1>{t("Afiliación y cotización")}</h1>
        <h4 className="mt-3 mb-1">{t("Afiliación")}</h4>
        <Table columns={afiliacionTableColumns} isLoading={isLoading} rows={afiliacionTableRows} />
        <h4 className="mt-3 mb-1">{t("Cotización")}</h4>
        <FieldList fields={cotizacionFields} isLoading={isLoading} />

        <InfoBox
          className="mt-3"
          icon={informationCircleOutline}
          text={
            <Trans>
              Puedes obtener información más detallada de tu historial de cotización en el área privada de la{" "}
              <ExternalLink to="https://www.lagunaro.com/">web de LagunAro</ExternalLink>.
            </Trans>
          }
        />
      </IonContent>
    </PageWithHeader>
  );
};

AfiliacionYCotizacion.propTypes = {
  setCurrentPageId: PropTypes.func.isRequired
};

export default AfiliacionYCotizacion;
