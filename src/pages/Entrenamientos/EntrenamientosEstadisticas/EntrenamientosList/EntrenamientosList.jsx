import { IonLabel, IonRippleEffect, IonText } from "@ionic/react";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { Link, generatePath } from "react-router-dom";

import { ROUTER } from "app_constants";
import { formatDate } from "utils/dates";
import { getWorkoutHistory } from "utils/filesystem";
import { getPageUrl } from "utils/router";
import { getWorkoutTotalWeight } from "utils/workoutStats";

const EntrenamientosList = props => {
  const [isShowAll, setIsComplete] = useState(false);
  const [workoutHistory, setWorkoutHistory] = useState([]);

  useEffect(() => {
    getWorkoutHistory().then(data => {
      setWorkoutHistory(data);
    });
  }, []);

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
        const time = workout.finishTime - workout.startTime;
        const hours = (Math.floor(time / 3600000) + "").padStart(1, "0");
        const minutes = (Math.floor(time % 3600000 / 60000) + "").padStart(2, "0");
        const seconds = (Math.floor(time % 60000 / 1000) + "").padStart(2, "0");
        const formattedTime = `${hours}:${minutes}:${seconds}`;
        const totalWeight = getWorkoutTotalWeight(workout);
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
                <IonText>{totalWeight} kg</IonText>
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

EntrenamientosList.propTypes = {};

export default EntrenamientosList;
