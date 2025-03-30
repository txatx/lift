import { IonButton, IonIcon, IonInput } from "@ionic/react";
import { eyeOffOutline, eyeOutline } from "ionicons/icons";
import PropTypes from "prop-types";
import { useState } from "react";

const TextInput = props => {
  const { hasPasswordToggle, type } = props;
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  function handlePasswordToggleClick() {
    setIsPasswordVisible(!isPasswordVisible);
  }

  let showAsType;
  if (type === "password") {
    showAsType = isPasswordVisible ? "text" : "password";
  } else {
    showAsType = type;
  }

  return (
    <IonInput fill="outline" label="" labelPlacement="stacked" mode="md" {...props} type={showAsType}>
      {hasPasswordToggle && (
        <IonButton className="la-btn" fill="clear" onClick={handlePasswordToggleClick} slot="end" tabIndex="-1">
          <IonIcon icon={isPasswordVisible ? eyeOffOutline : eyeOutline} />
        </IonButton>
      )}
    </IonInput>
  );
};

TextInput.propTypes = {
  hasPasswordToggle: PropTypes.bool,
  type: PropTypes.string
};

export default TextInput;
