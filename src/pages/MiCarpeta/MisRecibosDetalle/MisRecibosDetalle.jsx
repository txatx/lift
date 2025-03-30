import { IonContent } from "@ionic/react";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router";

import API from "API";
import { ROUTER } from "app_constants";
import FieldList from "components/FieldList";
import PageWithHeader from "components/PageWithHeader";
import { formatDate } from "utils/dates";
import { formatCurrency, formatPercentage } from "utils/formatters";

const MisRecibosDetalle = props => {
  const { setCurrentPageId } = props;
  const [isLoading, setIsLoading] = useState(true);
  const [reciboData, setReciboData] = useState([]);
  const { t, i18n } = useTranslation();
  const { [ROUTER.DYNAMIC_PARAMETERS.ID_RECIBO]: reciboId } = useParams();

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.MIS_RECIBOS);
  }, []);

  useEffect(() => {
    fetchData();
  }, [i18n.language]);

  function fetchData() {
    setIsLoading(true);
    API.get({
      entity: API.ENTITIES.MIS_RECIBOS.ALL,
      params: {
        idioma: i18n.language
      },
      onSuccess: response => {
        const currentReciboData = response[reciboId];
        setReciboData(currentReciboData);
      },
      onError: error => {
        console.error("Error fetching mis recibos detalle");
      },
      onFinally: () => {
        return setTimeout(() => {
          console.warn("Simulating slow API response");
          setIsLoading(false);
        }, 2000);
      }
    });
  }

  const reciboFields = [
    {
      label: t("Beneficiario"),
      value: reciboData.nombre
    },
    {
      label: t("Fecha"),
      value: formatDate(reciboData.fecha, i18n.language)
    },
    {
      label: t("Centro / Especialista"),
      value: reciboData.centroEspecialista
    },
    {
      label: t("Concepto"),
      value: reciboData.concepto
    },
    {
      label: t("Importe"),
      value: formatCurrency(reciboData.importe)
    },
    {
      label: t("Compensación"),
      value: formatPercentage(reciboData.porcentajeCompensacion)
    },
    {
      label: t("A pagar"),
      value: formatCurrency(reciboData.aPagar)
    }
  ];

  return (
    <PageWithHeader>
      <IonContent className="ion-padding">
        <h1>{t("Detalle del recibo")}</h1>
        <FieldList fields={reciboFields} isLoading={isLoading} />
      </IonContent>
    </PageWithHeader>
  );
};

MisRecibosDetalle.propTypes = {
  setCurrentPageId: PropTypes.func.isRequired
};

export default MisRecibosDetalle;
