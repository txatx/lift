import { Haptics } from "@capacitor/haptics";
import { IonButton, IonContent } from "@ionic/react";
import PropTypes from "prop-types";

import PageWithHeader from "components/PageWithHeader";
import Stopwatch from "components/Stopwatch";

import AnadirEjercicio from "./AnadirEjercicio";

const EntrenamientosNuevo = props => {
  const { newWorkoutState, updateNewWorkoutState } = props;

  const isWorkoutStarted = Boolean(newWorkoutState?.startTime);

  function handleStartWorkout() {
    const currentTime = Date.now();
    const newWorkoutData = {
      startTime: currentTime,
      totalPausedTime: 0,
      isPaused: false,
      exercises: []
    };

    updateNewWorkoutState(newWorkoutData);
    Haptics.vibrate(1000);
  }

  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        {isWorkoutStarted ? (
          <div className="la-flex la-flex-grow la-flex-column la-justify-content-space-between la-flex-gap">
            <Stopwatch />
            <AnadirEjercicio />
          </div>
        ) : (
          <div className="la-flex la-align-items-center la-flex-grow">
            <IonButton className="la-btn w-100" onClick={handleStartWorkout} size="xxl-large">
              Empezar entrenamiento
            </IonButton>
          </div>
        )}
      </IonContent>
    </PageWithHeader>
  );
};

EntrenamientosNuevo.propTypes = {
  newWorkoutState: PropTypes.object.isRequired,
  updateNewWorkoutState: PropTypes.func.isRequired
};

export default EntrenamientosNuevo;
