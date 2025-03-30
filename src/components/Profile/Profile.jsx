import {
  IonButton,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonItemDivider,
  IonItemGroup,
  IonLabel,
  IonModal,
  IonText,
  IonToolbar,
  useIonRouter
} from "@ionic/react";
import {
  cardOutline,
  exitOutline,
  flagOutline,
  informationCircleOutline,
  lockClosedOutline,
  peopleOutline,
  personOutline
} from "ionicons/icons";
import PropTypes from "prop-types";
import React, { useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { ROUTER } from "app_constants";
import Avatar from "components/Avatar";
import LanguageSelector from "components/LanguageSelector";
import GlobalLoading from "components/Loading/GlobalLoading";
import { getPageUrl } from "utils/router";

const Profile = props => {
  const { setIsAuthorized } = props;
  const [isLoading, setIsLoading] = useState(false);
  const modalRef = useRef();
  const modalButtonId = useId();
  const select = useRef();
  const { t } = useTranslation();
  const ionRouter = useIonRouter();

  function handleLanguageChangeClick() {
    select.current.open();
    modalRef.current.dismiss();
  }

  function handleItemClick(e) {
    modalRef.current.dismiss();
  }

  function handleLogoutClick() {
    modalRef.current.dismiss();
    setIsLoading(true);
    setTimeout(() => {
      console.warn("Simulating logout...");
      setIsLoading(false);
      setIsAuthorized(false);
      ionRouter.push(getPageUrl(ROUTER.TABS.UNAUTHORIZED, ROUTER.PAGES_IDS.LANDING), "root", "replace");
    }, 2000);
  }

  return (
    <React.Fragment>
      <IonButton expand="block" id={modalButtonId}>
        <Avatar />
      </IonButton>
      <IonModal
        ref={modalRef}
        breakpoints={[0, 0.75, 1]}
        className="la-profile"
        initialBreakpoint={0.75}
        trigger={modalButtonId}
      >
        <IonHeader>
          <IonToolbar>
            <div className="la-toolbar-content">
              <Avatar />
              <h4 className="ion-margin-start">José Ignacio Fernández</h4>
            </div>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">
          <IonItemGroup>
            <IonItemDivider>
              <IonLabel className="la-item-divider-label">{t("Mi perfil")}</IonLabel>
            </IonItemDivider>
            <IonItem
              detail={false}
              onClick={handleItemClick}
              routerLink={getPageUrl(ROUTER.TABS.PROFILE, ROUTER.PAGES_IDS.MIS_DATOS)}
            >
              <IonIcon icon={personOutline} />
              <IonText className="ion-margin-start">{t("Mis datos")}</IonText>
            </IonItem>
            <IonItem
              detail={false}
              onClick={handleItemClick}
              routerLink={getPageUrl(ROUTER.TABS.PROFILE, ROUTER.PAGES_IDS.MIS_BENEFICIARIOS)}
            >
              <IonIcon icon={peopleOutline} />
              <IonText className="ion-margin-start">{t("Mis beneficiarios")}</IonText>
            </IonItem>
            <IonItem
              detail={false}
              onClick={handleItemClick}
              routerLink={getPageUrl(ROUTER.TABS.PROFILE, ROUTER.PAGES_IDS.MIS_TARJETAS_ASISTENCIA_SANITARIA)}
            >
              <IonIcon icon={cardOutline} />
              <IonText className="ion-margin-start">{t("Mis tarjetas de asistencia sanitaria")}</IonText>
            </IonItem>
          </IonItemGroup>
          <div className="la-divider" />
          <IonItemGroup className="ion-margin-top">
            <IonItemDivider>
              <IonLabel className="la-item-divider-label">{t("Configuración")}</IonLabel>
            </IonItemDivider>
            <IonItem detail={false} onClick={handleLanguageChangeClick}>
              <IonIcon icon={flagOutline} />
              <IonText className="ion-margin-start">{t("Idioma")}</IonText>
            </IonItem>
            <IonItem
              detail={false}
              onClick={handleItemClick}
              routerLink={getPageUrl(ROUTER.TABS.PROFILE, ROUTER.PAGES_IDS.SEGURIDAD_Y_PRIVACIDAD)}
            >
              <IonIcon icon={lockClosedOutline} />
              <IonText className="ion-margin-start">{t("Seguridad y privacidad")}</IonText>
            </IonItem>
          </IonItemGroup>
          <div className="la-divider" />
          <IonItemGroup className="ion-margin-top">
            <IonItem detail={false} onClick={handleItemClick} routerLink="">
              <IonIcon icon={informationCircleOutline} />
              <IonText className="ion-margin-start">{t("Sobre la aplicación")}</IonText>
            </IonItem>
            <IonItem detail={false} onClick={handleLogoutClick} routerLink="">
              <IonIcon color="danger" icon={exitOutline} />
              <IonText className="ion-margin-start" color="danger">
                {t("Cerrar sesión")}
              </IonText>
            </IonItem>
          </IonItemGroup>
        </IonContent>
      </IonModal>
      <LanguageSelector ref={select} />
      {isLoading && <GlobalLoading />}
    </React.Fragment>
  );
};

Profile.propTypes = {
  setIsAuthorized: PropTypes.func.isRequired
};

export default Profile;
