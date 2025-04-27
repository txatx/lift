import { IonButtons, IonHeader, IonImg, IonPage, IonTitle, IonToolbar } from "@ionic/react";
import PropTypes from "prop-types";

import ActionsMenu from "components/ActionsMenu";
import BackButton from "components/BackButton";
import ConfigurationMenu from "components/ConfigurationMenu";

const PageWithHeader = props => {
  const { children, className = "", headerChildren, options = [] } = props;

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
          <IonButtons slot="end">
            <ConfigurationMenu />
            {options.length > 0 && <ActionsMenu options={options} />}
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
  headerChildren: PropTypes.node,
  options: PropTypes.arrayOf(PropTypes.object)
};

export default PageWithHeader;
