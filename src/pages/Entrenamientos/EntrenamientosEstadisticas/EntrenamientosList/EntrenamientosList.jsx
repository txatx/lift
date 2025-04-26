import { IonLabel, IonRippleEffect, IonText } from "@ionic/react";
import PropTypes from "prop-types";
import { useState } from "react";
import { Link, generatePath } from "react-router-dom";

import { ROUTER } from "app_constants";
import { formatDate, formatWeight, formatWorkoutTime } from "utils/formatters";
import { getPageUrl } from "utils/router";
import { getWorkoutTotalWeight } from "utils/workoutStats";

const EntrenamientosList = props => {
  const { workoutHistory } = props;
  const [isShowAll, setIsComplete] = useState(false);

  function handleShowAllClick() {
    setIsComplete(!isShowAll);
  }

  const workouts = workoutHistory
    .sort((a, b) => {
      const aDate = new Date(a.startTime);
      const bDate = new Date(b.startTime);
      return bDate - aDate;
    })
    .slice(0, isShowAll ? workoutHistory.length : 3);

  const isShowAllToggleVisible = workoutHistory.length > 3;

  return (
    <div className="la-workout-list">
      {isShowAllToggleVisible && (
        <div className="la-workout-list-header">
          {isShowAll ? (
            <div onClick={handleShowAllClick}>Ver menos</div>
          ) : (
            <div onClick={handleShowAllClick}>Ver todos</div>
          )}
        </div>
      )}
      {workouts.map((workout, index) => {
        const date = formatDate(workout.startTime);
        const formattedTime = formatWorkoutTime(workout.startTime, workout.finishTime);
        const totalWeight = formatWeight(getWorkoutTotalWeight(workout));
        const numberOfExercises = workout.exercises.length;

        const path = workout.id
          ? generatePath(getPageUrl(ROUTER.TABS.ENTRENAMIENTOS, ROUTER.PAGES_IDS.ENTRENAMIENTOS_DETALLE), {
            [ROUTER.DYNAMIC_PARAMETERS.ID_ENTRENAMIENTO]: workout.id
          })
          : "#";

        return (
          <Link key={index} className="la-workout-list-item ion-activatable" to={path}>
            <IonRippleEffect style={{ color: "var(--ripple-color)" }} />
            <div className="la-workout-date">{date}</div>
            <div className="la-workout-fields">
              <div className="la-workout-field">
                <IonLabel>Tiempo</IonLabel>
                <IonText>{formattedTime}</IonText>
              </div>
              <div className="la-workout-field">
                <IonLabel>Peso</IonLabel>
                <IonText>{totalWeight}</IonText>
              </div>
              <div className="la-workout-field">
                <IonLabel>Ejercicios</IonLabel>
                <IonText>{numberOfExercises}</IonText>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

EntrenamientosList.propTypes = {
  workoutHistory: PropTypes.array.isRequired
};

export default EntrenamientosList;
