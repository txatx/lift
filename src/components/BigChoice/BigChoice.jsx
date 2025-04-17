import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IonRippleEffect, IonText } from "@ionic/react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";

const BigChoice = props => {
  const { options = [] } = props;

  return (
    <div className="la-big-choice">
      {options.map((option, index) => (
        <Link key={index} className="la-big-choice-option ion-activatable" to={option.routerLink}>
          <IonRippleEffect style={{ color: "var(--ripple-color)" }} />
          <div className="la-big-choice-option-content">
            <div className="la-big-choice-icon">
              <FontAwesomeIcon icon={option.icon} />
            </div>
            <div className="la-big-choice-label">
              <IonText>{option.label}</IonText>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

BigChoice.propTypes = {
  options: PropTypes.arrayOf(
    PropTypes.shape({
      icon: PropTypes.any,
      label: PropTypes.string,
      routerLink: PropTypes.string
    })
  )
};

export default BigChoice;
