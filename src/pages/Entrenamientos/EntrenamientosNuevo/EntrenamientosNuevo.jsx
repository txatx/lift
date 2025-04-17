import { Haptics } from "@capacitor/haptics";
import { IonButton, IonContent } from "@ionic/react";
import PropTypes from "prop-types";

import { ROUTER } from "app_constants";
import PageWithHeader from "components/PageWithHeader";
import Stopwatch from "components/Stopwatch";
import { getPageUrl } from "utils/router";

const EntrenamientosNuevo = props => {
  const { newWorkoutState, updateNewWorkoutState, setNewWorkoutState } = props;

  const isWorkoutStarted = Boolean(newWorkoutState?.startTime);
  const isWorkoutPaused = Boolean(newWorkoutState?.isPaused);
  const isWorkoutFinished = Boolean(newWorkoutState?.isFinished);

  function handleStartWorkout() {
    const currentTime = Date.now();
    const newWorkoutData = {
      startTime: currentTime,
      totalPausedTime: 0,
      isPaused: false,
      isFinished: false
    };

    updateNewWorkoutState(newWorkoutData);
    Haptics.vibrate(1000);
  }

  function saveToHistorical() {
    setNewWorkoutState({});
  }

  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        {isWorkoutStarted ? (
          <div className="la-flex la-flex-grow la-flex-column la-justify-content-space-between">
            <Stopwatch />
            <div>Hola</div>
            <IonButton
              className="la-btn w-100"
              routerLink={getPageUrl(ROUTER.TABS.ENTRENAMIENTOS, ROUTER.PAGES_IDS.ENTRENAMIENTOS_ANADIR_EJERCICIO)}
            >
              Añadir ejercicio
            </IonButton>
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
  setNewWorkoutState: PropTypes.func.isRequired,
  updateNewWorkoutState: PropTypes.func.isRequired
};

export default EntrenamientosNuevo;
