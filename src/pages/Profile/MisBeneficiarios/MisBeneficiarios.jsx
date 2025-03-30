import { IonContent } from "@ionic/react";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import API from "API";
import { ROUTER } from "app_constants";
import PageWithHeader from "components/PageWithHeader";
import Table from "components/Table";

const MisBeneficiarios = props => {
  const { setCurrentPageId } = props;
  const { t, i18n } = useTranslation();
  const [misBeneficiariosData, setMisBeneficiariosData] = useState([]);

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.MIS_BENEFICIARIOS);
  }, []);

  useEffect(() => {
    fetchData();
  }, [i18n.language]);

  function fetchData() {
    API.get({
      entity: API.ENTITIES.MIS_BENEFICIARIOS.ALL,
      params: {
        idioma: i18n.language
      },
      onSuccess: response => {
        setMisBeneficiariosData(response);
      }
    });
  }

  const columns = [
    {
      id: "name",
      size: 7,
      label: t("Nombre")
    },
    {
      id: "cardNumber",
      size: 5,
      label: t("Nº Tarjeta")
    }
  ];

  const rows = misBeneficiariosData.map(beneficiario => {
    return {
      id: beneficiario.codigoBeneficiario,
      name: beneficiario.nombre,
      cardNumber: beneficiario.numeroTarjeta
    };
  });

  return (
    <PageWithHeader>
      <IonContent className="ion-padding">
        <h1>{t("Mis beneficiarios")}</h1>
        <Table columns={columns} rows={rows} />
      </IonContent>
    </PageWithHeader>
  );
};

MisBeneficiarios.propTypes = {
  setCurrentPageId: PropTypes.func.isRequired
};

export default MisBeneficiarios;
