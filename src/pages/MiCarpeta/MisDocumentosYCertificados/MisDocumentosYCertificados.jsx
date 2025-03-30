import { IonContent } from "@ionic/react";
import PropTypes from "prop-types";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

import { ROUTER } from "app_constants";
import PageWithHeader from "components/PageWithHeader";

const MisDocumentosYCertificados = props => {
  const { setCurrentPageId } = props;
  const { t } = useTranslation();

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.MIS_DOCUMENTOS_Y_CERTIFICADOS);
  }, []);

  return (
    <PageWithHeader>
      <IonContent className="ion-padding">
        <h1>{t("Mis documentos y certificados")}</h1>
      </IonContent>
    </PageWithHeader>
  );
};

MisDocumentosYCertificados.propTypes = {
  setCurrentPageId: PropTypes.func.isRequired
};

export default MisDocumentosYCertificados;
