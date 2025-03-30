import { App } from "@capacitor/app";
import { useIonToast } from "@ionic/react";
import PropTypes from "prop-types";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

export const BACK_BUTTON_BEHAVIORS = {
  EXIT: "EXIT",
  GO_HOME: "GO_HOME"
};

const BackButtonController = props => {
  const { behavior } = props;
  const lastPressedTimestamp = useRef();
  const { t } = useTranslation();
  const [presentIonToast] = useIonToast();

  useEffect(() => {
    let handlerFunction;
    switch (behavior) {
      case BACK_BUTTON_BEHAVIORS.EXIT:
        handlerFunction = handleExit;
        break;
      case BACK_BUTTON_BEHAVIORS.GO_HOME:
        handlerFunction = handleGoHome;
        break;

      default:
        break;
    }

    addBackButtonClickListener(handlerFunction);

    return () => {
      removeBackButtonClickListener(handlerFunction);
    };
  }, []);

  function addBackButtonClickListener(handlerFunction) {
    document.addEventListener("ionBackButton", handlerFunction);
  }

  function removeBackButtonClickListener(handlerFunction) {
    document.removeEventListener("ionBackButton", handlerFunction);
  }

  function handleExit(e) {
    const DURATION = 3000;

    e.detail.register(10, () => {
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
    });
  }

  function handleGoHome(e) {
    console.log("GO_HOME");
  }
};

BackButtonController.propTypes = {
  behavior: PropTypes.oneOf(Object.values(BACK_BUTTON_BEHAVIORS))
};

export default BackButtonController;
