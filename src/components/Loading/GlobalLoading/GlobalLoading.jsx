import { IonModal, IonSpinner } from "@ionic/react";
import PropTypes from "prop-types";

const GlobalLoading = props => {
  return (
    <IonModal backdropDismiss={false} className="la-global-loading" isOpen>
      <IonSpinner />
    </IonModal>
  );
};

GlobalLoading.propTypes = {};

export default GlobalLoading;
