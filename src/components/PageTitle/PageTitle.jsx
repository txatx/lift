import PropTypes from "prop-types";

import SkeletonLoading from "components/Loading/SkeletonLoading";

const PageTitle = props => {
  const { isLoading = false, fallbackLabel = "", label = "" } = props;

  return <h1> {isLoading ? <SkeletonLoading /> : label || fallbackLabel}</h1>;
};

PageTitle.propTypes = {
  fallbackLabel: PropTypes.string,
  isLoading: PropTypes.bool,
  label: PropTypes.string
};

export default PageTitle;
