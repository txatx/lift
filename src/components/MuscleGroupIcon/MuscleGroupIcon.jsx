import { IonImg } from "@ionic/react";
import PropTypes from "prop-types";

import { EXERCISES } from "app_constants";

const MuscleGroupIcon = props => {
  const { muscleGroup } = props;
  const muscleGroupImage = EXERCISES.MUSCLE_GROUPS_ICON_PATHS[muscleGroup];

  return <IonImg alt={muscleGroup} className="la-muscle-group-icon" src={muscleGroupImage} />;
};

MuscleGroupIcon.propTypes = {
  muscleGroup: PropTypes.string.isRequired
};

export default MuscleGroupIcon;
