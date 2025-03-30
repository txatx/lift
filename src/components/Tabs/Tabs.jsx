import { IonButton, IonIcon, IonLabel } from "@ionic/react";
import { folderOpenOutline, homeOutline } from "ionicons/icons";
import PropTypes from "prop-types";
import { useTranslation } from "react-i18next";

import { ROUTER } from "app_constants";
import { lagunaroSmallIcon } from "components/Icons";
import { getTabUrl } from "utils/router";

const Tabs = props => {
  const { location } = props;
  const { t } = useTranslation();

  const currentPath = location.pathname;

  return (
    <div className="la-tabs">
      <div className="la-tabs-button-container">
        <IonButton
          className="la-tabs-button"
          color={currentPath === getTabUrl(ROUTER.TABS.INICIO) ? "secondary" : "white"}
          fill="clear"
          routerLink={getTabUrl(ROUTER.TABS.INICIO)}
        >
          <div className="la-tabs-button-content">
            <IonIcon icon={homeOutline} />
            <IonLabel>{t("Inicio")}</IonLabel>
          </div>
        </IonButton>
        <IonButton
          className="la-tabs-button"
          color={currentPath === getTabUrl(ROUTER.TABS.MI_CARPETA) ? "secondary" : "white"}
          fill="clear"
          routerLink={getTabUrl(ROUTER.TABS.MI_CARPETA)}
        >
          <div className="la-tabs-button-content">
            <IonIcon icon={folderOpenOutline} />
            <IonLabel>{t("Mi carpeta")}</IonLabel>
          </div>
        </IonButton>
        <IonButton
          className="la-tabs-button"
          color={currentPath === getTabUrl(ROUTER.TABS.LAGUNARO) ? "secondary" : "white"}
          fill="clear"
          routerLink={getTabUrl(ROUTER.TABS.LAGUNARO)}
        >
          <div className="la-tabs-button-content">
            <IonIcon className="la-custom-icon la-no-stroke" icon={lagunaroSmallIcon} />
            <IonLabel>{t("LagunAro")}</IonLabel>
          </div>
        </IonButton>
        <IonButton
          className="la-tabs-button"
          color={currentPath === getTabUrl(ROUTER.TABS.AROGESTION) ? "secondary" : "white"}
          fill="clear"
          routerLink={getTabUrl(ROUTER.TABS.AROGESTION)}
        >
          <div className="la-tabs-button-content">
            <IonIcon className="la-custom-icon la-no-stroke" icon={lagunaroSmallIcon} />
            <IonLabel>{t("Arogestión")}</IonLabel>
          </div>
        </IonButton>
      </div>
    </div>
  );
};

Tabs.propTypes = {
  location: PropTypes.object
};

export default Tabs;
