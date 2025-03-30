import { IonContent } from "@ionic/react";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { generatePath } from "react-router";

import API from "API";
import { ROUTER } from "app_constants";
import MonthYearPicker from "components/MonthYearPicker";
import PageWithHeader from "components/PageWithHeader";
import Table from "components/Table";
import { formatDate } from "utils/dates";
import { formatCurrency } from "utils/formatters";
import { getPageUrl } from "utils/router";

const MisRecibos = props => {
  const { setCurrentPageId } = props;
  const { t, i18n } = useTranslation();
  const [isLoading, setIsLoading] = useState(true);
  const [misRecibosData, setMisRecibosData] = useState([]);
  const [selectedPeriod, setSelectedPeriod] = useState({});

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.MIS_RECIBOS);
  }, []);

  useEffect(() => {
    fetchData();
  }, [i18n.language]);

  useEffect(() => {
    const now = new Date();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();
    setSelectedPeriod({ month, year });
  }, []);

  function fetchData() {
    setIsLoading(true);
    API.get({
      entity: API.ENTITIES.MIS_RECIBOS.ALL,
      params: {
        idioma: i18n.language
      },
      onSuccess: response => {
        const data = response.map((recibo, index) => {
          return {
            ...recibo,
            id: index
          };
        });
        setMisRecibosData(data);
      },
      onError: error => {
        console.error("Error fetching mis recibos");
      },
      onFinally: () => {
        return setTimeout(() => {
          console.warn("Simulating slow API response");
          setIsLoading(false);
        }, 2000);
      }
    });
  }

  const columns = [
    {
      id: "date",
      size: 4,
      label: t("Fecha")
    },
    {
      id: "concept",
      size: 5,
      label: t("Concepto")
    },
    {
      id: "amount",
      size: 3,
      label: t("Importe"),
      justifyValues: "end",
      justifyHeader: "end"
    }
  ];

  const minYear = misRecibosData.reduce((acc, recibo) => {
    const reciboDate = new Date(recibo.fecha);
    return reciboDate.getFullYear() < acc ? reciboDate.getFullYear() : acc;
  }, new Date().getFullYear());

  const selectedPeriodRecibosData = misRecibosData.filter(recibo => {
    const reciboDate = new Date(recibo.fecha);
    return reciboDate.getMonth() + 1 === selectedPeriod.month && reciboDate.getFullYear() === selectedPeriod.year;
  });

  const rows = selectedPeriodRecibosData.map(recibo => {
    return {
      date: formatDate(recibo.fecha, i18n.language),
      concept: recibo.concepto,
      amount: formatCurrency(recibo.aPagar),
      routerLink: generatePath(getPageUrl(ROUTER.TABS.MI_CARPETA, ROUTER.PAGES_IDS.MIS_RECIBOS_DETALLE), {
        [ROUTER.DYNAMIC_PARAMETERS.ID_RECIBO]: recibo.id
      })
    };
  });

  const totalAmount = selectedPeriodRecibosData.reduce((acc, recibo) => acc + recibo.aPagar, 0);

  const totalRow = {
    label: t("Total"),
    value: formatCurrency(totalAmount)
  };

  return (
    <PageWithHeader>
      <IonContent className="ion-padding">
        <h1>{t("Mis recibos")}</h1>
        <MonthYearPicker
          className="mb-2"
          minYear={minYear}
          month={selectedPeriod.month}
          onChange={period => setSelectedPeriod(period)}
          year={selectedPeriod.year}
        />
        <Table columns={columns} isLoading={isLoading} rows={rows} totalRow={totalRow} />
      </IonContent>
    </PageWithHeader>
  );
};

MisRecibos.propTypes = {
  setCurrentPageId: PropTypes.func.isRequired
};

export default MisRecibos;
