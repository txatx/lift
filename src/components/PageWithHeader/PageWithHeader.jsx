import { IonButtons, IonHeader, IonImg, IonPage, IonTitle, IonToolbar } from "@ionic/react";
import PropTypes from "prop-types";

import BackButton from "components/BackButton";

const PageWithHeader = props => {
  const { children, className = "", headerChildren } = props;

  return (
    <IonPage className={`la-page ${className}`}>
      <IonHeader className="la-header">
        <IonToolbar>
          <IonButtons slot="start">
            <BackButton />
          </IonButtons>
          <IonTitle>
            <IonImg src="./Lift-logo-complete-transparent.png" />
          </IonTitle>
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
