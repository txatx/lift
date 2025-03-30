import { IonImg } from "@ionic/react";
import PropTypes from "prop-types";

const ExerciseOverviewBox = props => {
  const { data, name, icon } = props;

  return (
    <div className="la-exercise-overview-box">
      <div className="la-exercise-overview-box-content">
        <div className="la-exercise-overview-box-icon">
          <IonImg src={icon} />
        </div>
        <div className="la-exercise-overview-box-name">{name}</div>
        <div className="la-exercise-overview-box-details">
          {data.map((item, index) => (
            <div key={index} className="la-exercise-overview-box-details-item">
              <div className="la-mode">{item.mode}</div>
              <div className="la-info">
                <i className="fa-solid fa-weight-hanging" /> {item.weight}
              </div>
              <div className="la-info">
                <i className="fa-solid fa-repeat" /> {item.repetitions}
              </div>
              <div className="la-info">
                <i className="fa-solid fa-hourglass-start" /> {item.rest}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

ExerciseOverviewBox.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      mode: PropTypes.string.isRequired,
      weight: PropTypes.string.isRequired,
      repetitions: PropTypes.string.isRequired,
      rest: PropTypes.string.isRequired
    })
  ).isRequired,
  icon: PropTypes.object.isRequired,
  name: PropTypes.string.isRequired
};

export default ExerciseOverviewBox;
