import { IonLabel } from "@ionic/react";
import PropTypes from "prop-types";

import TextInput from "./TextInput";
import Typeahead from "./Typeahead";

export const INPUT_TYPES = {
  TYPEAHEAD: "TYPEAHEAD",
  TEXT: "TEXT",
  PASSWORD: "PASSWORD"
};

const FormInput = props => {
  const { disabled, label, inputType, wrapperClassName = "", ...componentProps } = props;

  let Component,
    hasPasswordToggle = false;
  switch (inputType) {
    case INPUT_TYPES.TYPEAHEAD:
      Component = Typeahead;
      break;
    case INPUT_TYPES.TEXT:
      Component = TextInput;
      break;
    case INPUT_TYPES.PASSWORD:
      Component = TextInput;
      hasPasswordToggle = true;
      break;
  }

  return (
    <div className={`la-form-input ${wrapperClassName}`}>
      {label && <IonLabel className={`la-form-label ${disabled ? "la-disabled" : ""}`}>{label}</IonLabel>}
      <Component {...componentProps} disabled={disabled} hasPasswordToggle={hasPasswordToggle} />
    </div>
  );
};

FormInput.propTypes = {
  disabled: PropTypes.bool,
  inputType: PropTypes.oneOf(Object.values(INPUT_TYPES)).isRequired,
  label: PropTypes.string,
  wrapperClassName: PropTypes.string
};

FormInput.InputTypes = INPUT_TYPES;

export default FormInput;
