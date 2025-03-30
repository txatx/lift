import { IonButton, IonContent, IonFooter, IonIcon, IonPage, IonText, useIonRouter } from "@ionic/react";
import { flagOutline } from "ionicons/icons";
import PropTypes from "prop-types";
import React, { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

import { I18N, ROUTER } from "app_constants";
import { lagunaroIcon } from "components/Icons";
import LanguageSelector from "components/LanguageSelector";
import { getPageUrl } from "utils/router";

const Landing = props => {
  const { setCurrentPageId } = props;
  const { t, i18n } = useTranslation();

  const languageSelectorRef = useRef();

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.LANDING);
  }, []);

  function handleLanguageChangeClick() {
    languageSelectorRef.current.open();
  }

  return (
    <IonPage className="la-landing-page">
      <IonContent className="la-landing ion-padding">
        <div className="la-page-content">
          <div>
            <div className="la-lagunaro-icon-container">
              <IonIcon className="la-lagunaro-icon" icon={lagunaroIcon} />
              <IonText>EPSV</IonText>
            </div>
            <p className="la-description">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec non condimentum mi. Sed tristique nulla ut
              turpis congue.
            </p>
          </div>

          <div className="la-buttons">
            <IonButton className="la-btn" color="white" fill="outline">
              {t("Darse de alta")}
            </IonButton>
            <IonButton
              className="la-btn"
              routerLink={getPageUrl(ROUTER.TABS.UNAUTHORIZED, ROUTER.PAGES_IDS.INICIAR_SESION)}
            >
              {t("Iniciar sesión")}
            </IonButton>
          </div>
        </div>
      </IonContent>
      <IonFooter className="ion-padding la-footer">
        <IonButton className="la-btn" color="white" expand="block" fill="clear" onClick={handleLanguageChangeClick}>
          <IonIcon icon={flagOutline} />
          <IonText>{I18N.AVAILABLE_LANGUAGES_LABELS[i18n.language]}</IonText>
        </IonButton>
      </IonFooter>
      <LanguageSelector ref={languageSelectorRef} />
    </IonPage>
  );
};

Landing.propTypes = {
  setCurrentPageId: PropTypes.func.isRequired
};

export default Landing;
