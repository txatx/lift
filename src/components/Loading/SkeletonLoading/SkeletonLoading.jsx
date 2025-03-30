import { IonSkeletonText } from "@ionic/react";
import PropTypes from "prop-types";

const SkeletonLoading = props => {
  return <IonSkeletonText animated className="la-skeleton-loading" style={{ width: "100%" }} />;
};

SkeletonLoading.propTypes = {};

export default SkeletonLoading;
