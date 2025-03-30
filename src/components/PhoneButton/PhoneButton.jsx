import { IonButton, IonIcon } from "@ionic/react";
import { callOutline } from "ionicons/icons";
import PropTypes from "prop-types";

const PhoneButton = props => {
  const { color, phoneNumber } = props;

  function handleClick() {
    const cleanPhoneNumber = phoneNumber.replace(/[^0-9+]/g, "");
    window.open(`tel:${cleanPhoneNumber}`);
  }

  return (
    <IonButton className="la-btn" color={color} onClick={handleClick}>
      <IonIcon icon={callOutline} />
      {phoneNumber}
    </IonButton>
  );
};

PhoneButton.propTypes = {
  color: PropTypes.string,
  phoneNumber: PropTypes.string.isRequired
};

export default PhoneButton;
