import { App } from "@capacitor/app";
import { IonButton, IonIcon, IonLabel, isPlatform, useIonRouter, useIonToast } from "@ionic/react";
import { arrowBack, chevronBackOutline } from "ionicons/icons";
import PropTypes from "prop-types";
import { useEffect, useRef } from "react";

import { ROUTER } from "app_constants";
import { getPageUrl, getTabUrl } from "utils/router";

const BackButton = props => {
  const { history, isGlobalScreenLocked } = props;
  const lastPressedTimestamp = useRef();
  const [presentIonToast] = useIonToast();
  const ionRouter = useIonRouter();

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
    return currentPath === getPageUrl(ROUTER.TABS.EJERCICIOS, ROUTER.PAGES_IDS.EJERCICIOS);
  }

  function handleClick() {
    const isTabInitialPage = getIsTabInitialPage();
    const isInicioPage = getIsInicioPage();

    console.log("isGlobalScreenLocked: ", isGlobalScreenLocked);
    if (isGlobalScreenLocked) {
      presentIonToast({
        cssClass: "la-toast la-toast-white",
        message: "Desbloquea la pantalla para volver atrás.",
        duration: 2000,
        position: "bottom"
      });
      return;
    } else if (isInicioPage) {
      const DURATION = 3000;

      const now = new Date().getTime();
      if (now - lastPressedTimestamp.current < DURATION) {
        App.exitApp();
      } else {
        lastPressedTimestamp.current = now;
        presentIonToast({
          cssClass: "la-toast la-toast-white",
          message: "Pulsa el botón atrás otra vez para cerrar la aplicación.",
          duration: DURATION,
          position: "bottom"
        });
      }
    } else if (isTabInitialPage) {
      ionRouter.push(getPageUrl(ROUTER.TABS.EJERCICIOS, ROUTER.PAGES_IDS.EJERCICIOS), "back", "pop");
    } else {
      ionRouter.goBack();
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
  history: PropTypes.object.isRequired,
  isGlobalScreenLocked: PropTypes.bool.isRequired
};

export default BackButton;
