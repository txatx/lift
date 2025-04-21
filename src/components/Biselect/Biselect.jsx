import { IonButton, IonLabel } from "@ionic/react";
import PropTypes from "prop-types";

const Biselect = props => {
  const { className = "", label, options, onChange, value } = props;

  return (
    <div className={`la-biselect ${className}`}>
      <IonLabel className="la-biselect-label">{label}</IonLabel>
      <div className="la-biselect-option-container">
        {options.map(option => (
          <IonButton
            key={option.value}
            className="la-biselect-option"
            color={option.value === value ? "primary" : "dark-secondary"}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </IonButton>
        ))}
      </div>
    </div>
  );
};

Biselect.propTypes = {
  className: PropTypes.string,
  label: PropTypes.string,
  onChange: PropTypes.func,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired
    })
  ).isRequired,
  value: PropTypes.string
};

export default Biselect;
