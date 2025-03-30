import { IonContent, IonToggle } from "@ionic/react";
import PropTypes from "prop-types";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

import { ROUTER } from "app_constants";
import PageWithHeader from "components/PageWithHeader";
import { deleteCredentials, setCredentials } from "utils/biometrics";

const InicioSesionBiometrico = props => {
  const { setCurrentPageId } = props;
  const { t } = useTranslation();

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.MIS_DATOS);
  }, []);

  function handleBiometricLoginToggle(e) {
    const checked = e.detail.checked;
    if (checked) {
      setCredentials();
    } else {
      deleteCredentials();
    }
  }

  return (
    <PageWithHeader>
      <IonContent className="ion-padding">
        <h1>{t("Inicio de sesión biométrico")}</h1>

        {t("Activar el inicio de sesión biométrico")}
        <IonToggle color="primary" onIonChange={handleBiometricLoginToggle} />
      </IonContent>
    </PageWithHeader>
  );
};

InicioSesionBiometrico.propTypes = {
  setCurrentPageId: PropTypes.func.isRequired
};

export default InicioSesionBiometrico;
