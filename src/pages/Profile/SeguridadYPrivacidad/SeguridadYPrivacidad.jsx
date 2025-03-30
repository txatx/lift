import { IonContent } from "@ionic/react";
import { fingerPrintOutline, lockClosedOutline, mailOutline } from "ionicons/icons";
import PropTypes from "prop-types";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

import { ROUTER } from "app_constants";
import NavigationList from "components/NavigationList";
import PageWithHeader from "components/PageWithHeader";
import { getPageUrl } from "utils/router";

const SeguridadYPrivacidad = props => {
  const { setCurrentPageId } = props;
  const { t } = useTranslation();

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.MIS_DATOS);
  }, []);

  const items = [
    {
      icon: mailOutline,
      routerLink: getPageUrl(ROUTER.TABS.PROFILE, ROUTER.PAGES_IDS.CAMBIAR_CONTRASENA),
      label: t("Cambiar correo electrónico")
    },
    {
      icon: lockClosedOutline,
      routerLink: getPageUrl(ROUTER.TABS.PROFILE, ROUTER.PAGES_IDS.CAMBIAR_CONTRASENA),
      label: t("Cambiar contraseña")
    },
    {
      icon: fingerPrintOutline,
      routerLink: getPageUrl(ROUTER.TABS.PROFILE, ROUTER.PAGES_IDS.INICIO_SESION_BIOMETRICO),
      label: t("Inicio de sesión biométrico")
    }
  ];

  return (
    <PageWithHeader>
      <IonContent className="ion-padding">
        <h1>{t("Seguridad y privacidad")}</h1>
        <NavigationList items={items} />
      </IonContent>
    </PageWithHeader>
  );
};

SeguridadYPrivacidad.propTypes = {
  setCurrentPageId: PropTypes.func.isRequired
};

export default SeguridadYPrivacidad;
