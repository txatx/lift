import PropTypes from "prop-types";

const SectionTitle = props => {
  const { label } = props;

  return <h4 className="mt-3 mb-1 ml-2">{label}</h4>;
};

SectionTitle.propTypes = {
  label: PropTypes.string.isRequired
};

export default SectionTitle;
