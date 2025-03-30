import { IonContent } from "@ionic/react";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import API from "API";
import { ROUTER } from "app_constants";
import FieldList from "components/FieldList";
import PageWithHeader from "components/PageWithHeader";
import { formatCurrency } from "utils/formatters";

const MiPlanPrevision = props => {
  const { setCurrentPageId } = props;
  const [isLoading, setIsLoading] = useState(true);
  const [miPlanPrevisionData, setMiPlanPrevisionData] = useState({});
  const { t, i18n } = useTranslation();

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.MI_PLAN_PREVISION);
  }, []);

  useEffect(() => {
    fetchData();
  }, [i18n.language]);

  function fetchData() {
    setIsLoading(true);
    API.get({
      entity: API.ENTITIES.AROGESTION.ESTADO,
      params: {
        idioma: i18n.language
      },
      onSuccess: response => {
        setMiPlanPrevisionData(response);
      },
      onError: () => {
        console.error("Error fetching mis datos");
      },
      onFinally: () => {
        return setTimeout(() => {
          console.warn("Simulating slow API response");
          setIsLoading(false);
        }, 2000);
      }
    });
  }

  const fields = [
    {
      label: t("Tipo de plan"),
      value: miPlanPrevisionData.tipoPlan
    },
    {
      label: miPlanPrevisionData.textAportacionesSocioProtector,
      value: formatCurrency(miPlanPrevisionData.aportacionesSocioProtector)
    },
    {
      label: miPlanPrevisionData.textAportacionesSocioIndividual,
      value: formatCurrency(miPlanPrevisionData.aportacionesSocioIndividual)
    },
    {
      label: miPlanPrevisionData.textPrestaciones,
      value: formatCurrency(miPlanPrevisionData.prestaciones)
    },
    {
      label: miPlanPrevisionData.textTraspasosInternos,
      value: formatCurrency(miPlanPrevisionData.traspasosInternos)
    },
    {
      label: miPlanPrevisionData.textTraspasosEpsvs,
      value: formatCurrency(miPlanPrevisionData.traspasosEpsvs)
    },
    {
      label: miPlanPrevisionData.textRendimientos,
      value: formatCurrency(miPlanPrevisionData.rendimientos)
    },
    {
      label: miPlanPrevisionData.textDerechosAcumulados,
      value: formatCurrency(miPlanPrevisionData.derechosAcumulados)
    },
    {
      label: t("Fecha"),
      value: miPlanPrevisionData.fecha
    }
  ];

  return (
    <PageWithHeader>
      <IonContent className="ion-padding">
        <h1>{t("Mi plan de previsión")}</h1>
        <FieldList fields={fields} isLoading={isLoading} />
      </IonContent>
    </PageWithHeader>
  );
};

MiPlanPrevision.propTypes = {
  setCurrentPageId: PropTypes.func.isRequired
};

export default MiPlanPrevision;
