import { IonContent } from "@ionic/react";
import PropTypes from "prop-types";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

import { ROUTER } from "app_constants";
import PageWithHeader from "components/PageWithHeader";

const MisTarjetasAsistenciaSanitaria = props => {
  const { setCurrentPageId } = props;
  const { t } = useTranslation();

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.MIS_TARJETAS_ASISTENCIA_SANITARIA);
  }, []);

  return (
    <PageWithHeader>
      <IonContent className="ion-padding">
        <h1>{t("Mis tarjetas de asistencia sanitaria")}</h1>
      </IonContent>
    </PageWithHeader>
  );
};

MisTarjetasAsistenciaSanitaria.propTypes = {
  setCurrentPageId: PropTypes.func.isRequired
};

export default MisTarjetasAsistenciaSanitaria;
