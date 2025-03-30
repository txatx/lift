import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonPage,
  IonText,
  IonToolbar,
  isPlatform,
  useIonRouter
} from "@ionic/react";
import { arrowBack, callOutline, chevronBackOutline } from "ionicons/icons";
import PropTypes from "prop-types";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { ROUTER } from "app_constants";
import NavigationBox from "components/Boxes/NavigationBox";
import FormInput, { INPUT_TYPES } from "components/FormInput";
import { asistenciaSanitariaIcon, lagunaroIcon } from "components/Icons";
import GlobalLoading from "components/Loading/GlobalLoading";
import { getBiometricVerification, getIsBiometricVerificationAvailable } from "utils/biometrics";
import { getPageUrl, getTabUrl } from "utils/router";

const IniciarSesion = props => {
  const { setCurrentPageId, setIsAuthorized } = props;
  const { t } = useTranslation();
  const ionRouter = useIonRouter();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.INICIAR_SESION);
    initializeBiometricVerification();
  }, []);

  async function initializeBiometricVerification() {
    const isBiometricVerificationAvailable = await getIsBiometricVerificationAvailable();

    if (isBiometricVerificationAvailable) {
      const biometricVerification = await getBiometricVerification();
      if (biometricVerification) {
        setIsLoading(true);
        setTimeout(() => {
          setIsAuthorized(true);
          ionRouter.push(getTabUrl(ROUTER.TABS.INICIO), "root", "push");
        }, 3000);
      }
    }
  }

  function handleLoginClick() {
    setIsLoading(true);
    setTimeout(() => {
      setIsAuthorized(true);
      ionRouter.push(getTabUrl(ROUTER.TABS.INICIO), "root", "push");
    }, 3000);
  }

  return (
    <IonPage className="la-iniciar-sesion-page">
      {isLoading && <GlobalLoading />}
      <IonHeader className="la-iniciar-sesion-header la-with-backdrop">
        <IonToolbar>
          <IonButtons slot="start">
            <IonButton
              className="la-btn la-back-button"
              color="white"
              fill="clear"
              routerDirection="back"
              routerLink={getPageUrl(ROUTER.TABS.UNAUTHORIZED, ROUTER.PAGES_IDS.LANDING)}
            >
              <IonIcon icon={isPlatform("ios") ? chevronBackOutline : arrowBack} />
              {t("Atrás")}
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent className="la-iniciar-sesion la-with-backdrop ion-padding">
        <div className="la-page-content">
          <div className="la-lagunaro-icon-container">
            <IonIcon className="la-lagunaro-icon" icon={lagunaroIcon} />
            <IonText>EPSV</IonText>
          </div>

          <h2>{t("Iniciar sesión")}</h2>
          <div className="la-form">
            <FormInput inputType={INPUT_TYPES.TEXT} label={t("DNI")} />
            <FormInput inputType={INPUT_TYPES.PASSWORD} label={t("Contraseña")} type="password" />
          </div>

          <IonButton className="la-btn" color="white" expand="block" fill="clear">
            {t("¿Has olvidado tu contraseña?")}
          </IonButton>
          <IonButton className="la-btn" disabled={isLoading} onClick={handleLoginClick}>
            {t("Iniciar sesión")}
          </IonButton>
        </div>
        <NavigationBox
          icon={asistenciaSanitariaIcon}
          isCustomIcon
          label={t("¿Necesitas ayuda?")}
          phoneNumber="943 794 222"
        />
      </IonContent>
    </IonPage>
  );
};

IniciarSesion.propTypes = {
  setCurrentPageId: PropTypes.func.isRequired,
  setIsAuthorized: PropTypes.func.isRequired
};

export default IniciarSesion;
