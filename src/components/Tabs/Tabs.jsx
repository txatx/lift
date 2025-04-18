import { faCalendarDays, faDumbbell, faPersonSwimming, faTrophy } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IonButton, IonLabel } from "@ionic/react";
import PropTypes from "prop-types";

import { ROUTER } from "app_constants";
import { getPageUrl } from "utils/router";

const Tabs = props => {
  const { location } = props;

  const currentPath = location.pathname;

  return (
    <div className="la-tabs">
      <div className="la-tabs-button-container">
        <IonButton
          className="la-tabs-button"
          color={currentPath === getPageUrl(ROUTER.TABS.EJERCICIOS, ROUTER.PAGES_IDS.EJERCICIOS) ? "primary" : "white"}
          fill="clear"
          routerLink={getPageUrl(ROUTER.TABS.EJERCICIOS, ROUTER.PAGES_IDS.EJERCICIOS)}
        >
          <div className="la-tabs-button-content">
            <FontAwesomeIcon icon={faDumbbell} />
            <IonLabel>Ejercicios</IonLabel>
          </div>
        </IonButton>
        <IonButton
          className="la-tabs-button"
          color={
            currentPath === getPageUrl(ROUTER.TABS.ENTRENAMIENTOS, ROUTER.PAGES_IDS.ENTRENAMIENTOS)
              ? "primary"
              : "white"
          }
          fill="clear"
          routerLink={getPageUrl(ROUTER.TABS.ENTRENAMIENTOS, ROUTER.PAGES_IDS.ENTRENAMIENTOS)}
        >
          <div className="la-tabs-button-content">
            <FontAwesomeIcon icon={faCalendarDays} />
            <IonLabel>Entrenamientos</IonLabel>
          </div>
        </IonButton>
        <IonButton
          className="la-tabs-button"
          color={currentPath === getPageUrl(ROUTER.TABS.NATACION, ROUTER.PAGES_IDS.NATACION) ? "primary" : "white"}
          fill="clear"
          routerLink={getPageUrl(ROUTER.TABS.NATACION, ROUTER.PAGES_IDS.NATACION)}
        >
          <div className="la-tabs-button-content">
            <FontAwesomeIcon icon={faPersonSwimming} />
            <IonLabel>Natación</IonLabel>
          </div>
        </IonButton>
        <IonButton
          className="la-tabs-button"
          color={currentPath === getPageUrl(ROUTER.TABS.RESULTADOS, ROUTER.PAGES_IDS.RESULTADOS) ? "primary" : "white"}
          fill="clear"
          routerLink={getPageUrl(ROUTER.TABS.RESULTADOS, ROUTER.PAGES_IDS.RESULTADOS)}
        >
          <div className="la-tabs-button-content">
            <FontAwesomeIcon icon={faTrophy} />
            <IonLabel>Resultados</IonLabel>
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
