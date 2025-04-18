import PropTypes from "prop-types";

import { EXERCISES } from "app_constants";
import FormInput, { INPUT_TYPES } from "components/FormInput";

const ParamField = props => {
  const { onChange, data, field, mode } = props;

  return (
    <FormInput
      inputType={INPUT_TYPES.TEXT}
      label={EXERCISES.EXERCISE_FIELDS_LABELS[field]}
      onIonInput={ev => onChange(`${mode}.${field}`, Number(ev.target.value))}
      placeholder={EXERCISES.EXERCISE_HISTORY_ENTRY_DATA_DEFAULT_VALUES[mode][field]}
      type="number"
      units={EXERCISES.EXERCISE_FIELDS_UNITS[field]}
      value={data?.[field]}
    />
  );
};

ParamField.propTypes = {
  data: PropTypes.object.isRequired,
  field: PropTypes.string.isRequired,
  mode: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired
};

export default ParamField;
