import { IonIcon } from "@ionic/react";
import {} from "ionicons/icons";
import PropTypes from "prop-types";

const InfoBox = props => {
  const { className = "", icon, text, variant } = props;

  let infoBoxVariantClass = "";

  switch (variant) {
    case undefined:
    case "default":
      infoBoxVariantClass = "la-info-box-default";
      break;

    default:
      break;
  }

  return (
    <div className={`la-info-box ${infoBoxVariantClass} ${className}`}>
      <div className="la-info-box-content">
        <div className="la-info-box-icon">
          <IonIcon icon={icon} />
        </div>
        <div className="la-info-box-text">{text}</div>
      </div>
    </div>
  );
};

InfoBox.propTypes = {
  className: PropTypes.string,
  icon: PropTypes.any,
  text: PropTypes.any.isRequired,
  variant: PropTypes.oneOf([undefined, "default"])
};

export default InfoBox;
