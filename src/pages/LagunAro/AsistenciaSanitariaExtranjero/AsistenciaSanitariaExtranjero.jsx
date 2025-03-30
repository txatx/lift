import { IonContent } from "@ionic/react";
import PropTypes from "prop-types";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

import { ROUTER } from "app_constants";
import PageWithHeader from "components/PageWithHeader";

const AsistenciaSanitariaExtranjero = props => {
  const { setCurrentPageId } = props;
  const { t } = useTranslation();

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.ASISTENCIA_SANITARIA_EXTRANJERO);
  }, []);

  return (
    <PageWithHeader>
      <IonContent className="ion-padding">
        <h1>{t("Asistencia sanitaria en el extranjero")}</h1>
      </IonContent>
    </PageWithHeader>
  );
};

AsistenciaSanitariaExtranjero.propTypes = {
  setCurrentPageId: PropTypes.func.isRequired
};

export default AsistenciaSanitariaExtranjero;
