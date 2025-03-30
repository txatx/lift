import { IonButton, IonButtons, IonHeader, IonIcon, IonImg, IonPage, IonTitle, IonToolbar } from "@ionic/react";
import { callOutline } from "ionicons/icons";
import PropTypes from "prop-types";

import { ROUTER } from "app_constants";
import BackButton from "components/BackButton";
import { getPageUrl } from "utils/router";

const PageWithHeader = props => {
  const { children, className, headerChildren } = props;

  return (
    <IonPage className={`la-page ${className}`}>
      <IonHeader className="la-header">
        <IonToolbar>
          <IonButtons slot="start">
            <BackButton />
          </IonButtons>
          <IonTitle>
            <IonImg src="./logo.png" />
          </IonTitle>
          <IonButtons slot="end">
            <IonButton className="mr-1" routerLink={getPageUrl(ROUTER.TABS.PROFILE, ROUTER.PAGES_IDS.CONTACTO)}>
              <IonIcon icon={callOutline} slot="icon-only" />
            </IonButton>
          </IonButtons>
        </IonToolbar>
        {headerChildren}
      </IonHeader>

      {children}
    </IonPage>
  );
};

PageWithHeader.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  headerChildren: PropTypes.node
};

export default PageWithHeader;
