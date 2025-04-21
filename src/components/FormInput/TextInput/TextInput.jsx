import { IonButton, IonIcon, IonInput } from "@ionic/react";
import { eyeOffOutline, eyeOutline } from "ionicons/icons";
import PropTypes from "prop-types";
import { useState } from "react";

const TextInput = props => {
  const { hasPasswordToggle, units, type, ...restProps } = props;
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
    <IonInput fill="outline" label="" labelPlacement="stacked" mode="md" {...restProps} type={showAsType}>
      {hasPasswordToggle && (
        <IonButton className="la-btn" fill="clear" onClick={handlePasswordToggleClick} slot="end" tabIndex="-1">
          <IonIcon icon={isPasswordVisible ? eyeOffOutline : eyeOutline} />
        </IonButton>
      )}
      {units && (
        <div className="la-units" slot="end">
          {units}
        </div>
      )}
    </IonInput>
  );
};

TextInput.propTypes = {
  hasPasswordToggle: PropTypes.bool,
  type: PropTypes.string,
  units: PropTypes.string
};

export default TextInput;
