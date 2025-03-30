import { IonSpinner } from "@ionic/react";
import PropTypes from "prop-types";

const SectionLoading = props => {
  const { size = 50 } = props;
  return <IonSpinner color="primary" style={{ "--size": size + "px", height: "var(--size)", width: "var(--size)" }} />;
};

SectionLoading.propTypes = {
  size: PropTypes.number
};

export default SectionLoading;
