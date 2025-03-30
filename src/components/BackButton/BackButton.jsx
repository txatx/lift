import { App } from "@capacitor/app";
import { IonButton, IonIcon, IonLabel, isPlatform, useIonToast } from "@ionic/react";
import { arrowBack, chevronBackOutline } from "ionicons/icons";
import PropTypes from "prop-types";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

import { ROUTER } from "app_constants";
import { getTabUrl } from "utils/router";

const BackButton = props => {
  const { history } = props;
  const lastPressedTimestamp = useRef();
  const { t } = useTranslation();
  const [presentIonToast] = useIonToast();

  useEffect(() => {
    const backButtonListener = document.addEventListener("ionBackButton", ev => {
      ev.detail.register(90, () => {
        handleClick();
      });
    });

    return () => {
      document.removeEventListener("ionBackButton", backButtonListener);
    };
  }, []);

  function getIsTabInitialPage() {
    const currentPath = history.location.pathname;
    const tabsUrls = Object.values(ROUTER.TABS).map(tab => getTabUrl(tab));
    return tabsUrls.includes(currentPath);
  }

  function getIsInicioPage() {
    const currentPath = history.location.pathname;
    return currentPath === getTabUrl(ROUTER.TABS.INICIO);
  }

  function handleClick() {
    const isTabInitialPage = getIsTabInitialPage();
    const isInicioPage = getIsInicioPage();

    if (isInicioPage) {
      const DURATION = 3000;

      const now = new Date().getTime();
      if (now - lastPressedTimestamp.current < DURATION) {
        App.exitApp();
      } else {
        lastPressedTimestamp.current = now;
        presentIonToast({
          cssClass: "la-toast la-toast-white",
          message: t("Pulsa el botón atrás otra vez para cerrar la aplicación."),
          duration: DURATION,
          position: "bottom"
        });
      }
    } else if (isTabInitialPage) {
      history.push(getTabUrl(ROUTER.TABS.INICIO));
    } else {
      history.goBack();
    }
  }

  const isTabInitialPage = getIsTabInitialPage();

  return isTabInitialPage ? null : (
    <IonButton className="la-back-btn" color="primary" fill="clear" onClick={handleClick}>
      <IonIcon icon={isPlatform("ios") ? chevronBackOutline : arrowBack} />
      {isPlatform("ios") ? <IonLabel>Atrás</IonLabel> : ""}
    </IonButton>
  );
};

BackButton.propTypes = {
  history: PropTypes.object.isRequired
};

export default BackButton;
