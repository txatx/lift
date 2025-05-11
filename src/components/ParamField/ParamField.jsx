import PropTypes from "prop-types";

import { EXERCISES } from "app_constants";
import FormInput, { INPUT_TYPES } from "components/FormInput";

const ParamField = props => {
  const { className = "", data, defaultValues, field, mode, onChange, wrapperClassName = "" } = props;

  return (
    <FormInput
      className={className}
      inputType={INPUT_TYPES.TEXT}
      label={EXERCISES.FIELDS_LABELS[field]}
      onIonInput={ev => onChange(mode, field, ev.target.value)}
      placeholder={defaultValues?.[mode]?.[field] || ""}
      type="number"
      units={EXERCISES.FIELDS_UNITS[field]}
      value={data?.[field]}
      wrapperClassName={wrapperClassName}
    />
  );
};

ParamField.propTypes = {
  className: PropTypes.string,
  data: PropTypes.object.isRequired,
  defaultValues: PropTypes.object,
  field: PropTypes.string.isRequired,
  mode: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  wrapperClassName: PropTypes.string
};

export default ParamField;
