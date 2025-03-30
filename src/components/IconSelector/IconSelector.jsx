import { IonButton, IonLabel } from "@ionic/react";
import PropTypes from "prop-types";

const IconSelector = props => {
  const { label, disabled, options, onChange, value } = props;

  const handleOptionClick = option => {
    if (disabled) return;
    onChange(option);
  };

  return (
    <div className="la-icon-selector">
      {label && <IonLabel className={`la-form-label ${disabled ? "la-disabled" : ""}`}>{label}</IonLabel>}
      <div className="la-icon-selector-options">
        {options?.map(option => (
          <IonButton
            key={option.id}
            className={`la-icon-selector-option ${option.id === value ? "selected" : ""}`}
            fill="clear"
            onClick={() => handleOptionClick(option)}
          >
            <img alt={option.label} className="la-icon-selector-option-image" src={option.icon} />
          </IonButton>
        ))}
      </div>
    </div>
  );
};

IconSelector.propTypes = {
  disabled: PropTypes.bool,
  label: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      icon: PropTypes.string.isRequired
    })
  ),
  value: PropTypes.string
};

export default IconSelector;
