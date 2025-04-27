import PropTypes from "prop-types";

const SectionTitle = props => {
  const { className = "", color = "primary", label } = props;

  return <h5 className={`${className} la-text-${color}`}>{label}</h5>;
};

SectionTitle.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  label: PropTypes.string.isRequired
};

export default SectionTitle;
