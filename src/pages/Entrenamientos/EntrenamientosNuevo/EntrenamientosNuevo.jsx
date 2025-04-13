import { Haptics, ImpactStyle } from "@capacitor/haptics";
import { IonButton, IonContent, useIonViewWillEnter } from "@ionic/react";
import PropTypes from "prop-types";
import { useState } from "react";

import PageWithHeader from "components/PageWithHeader";
import Stopwatch from "components/Stopwatch";
import { getNewWorkoutData, writeNewWorkoutData } from "utils/filesystem";
import { useToast } from "utils/toasts";

const EntrenamientosNuevo = props => {
  const { showErrorToast } = useToast();
  const [workoutData, setWorkoutData] = useState(null);

  const isWorkoutStarted = Boolean(workoutData?.startTime);
  const isWorkoutPaused = Boolean(workoutData?.isPaused);
  const isWorkoutFinished = Boolean(workoutData?.isFinished);

  useIonViewWillEnter(() => {
    fetchData();
  });

  function fetchData() {
    getNewWorkoutData()
      .then(data => {
        setWorkoutData(data);
      })
      .catch(error => {
        console.error("Error al recuperar los datos del entrenamiento: ", error);
        showErrorToast("Error al recuperar los datos del entrenamiento");
      });
  }

  function updateWorkoutData(newData) {
    setWorkoutData(prevData => ({
      ...prevData,
      ...newData
    }));
    writeNewWorkoutData({
      ...workoutData,
      ...newData
    });
  }

  function handleStartWorkout() {
    const currentTime = Date.now();
    const newWorkoutData = {
      startTime: currentTime,
      totalPausedTime: 0,
      isPaused: false,
      isFinished: false
    };

    updateWorkoutData(newWorkoutData);
  }

  function handlePauseResumeWorkout() {
    if (isWorkoutPaused) {
      resumeWorkout();
    } else {
      pauseWorkout();
    }
    Haptics.impact({ style: ImpactStyle.Light });
  }
  function handleStopWorkout() {
    const newWorkoutData = {
      isFinished: true
    };
    updateWorkoutData(newWorkoutData);
    saveToHistorical();
    Haptics.vibrate(1000);
  }

  function resumeWorkout() {
    const currentTime = Date.now();
    const pausedDuration = currentTime - workoutData.lastPausedTime;
    const totalPausedTime = workoutData.totalPausedTime + pausedDuration;
    const newWorkoutData = {
      isPaused: false,
      totalPausedTime
    };
    updateWorkoutData(newWorkoutData);
  }

  function pauseWorkout() {
    const newWorkoutData = {
      isPaused: true,
      lastPausedTime: Date.now()
    };
    updateWorkoutData(newWorkoutData);
  }

  function saveToHistorical() {
    setWorkoutData({});
    writeNewWorkoutData({});
  }

  function handleAddExerciseClick() {
    //
  }

  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        {isWorkoutStarted ? (
          <div className="la-flex la-flex-grow la-flex-column la-justify-content-space-between">
            <Stopwatch
              isPaused={isWorkoutPaused}
              lastPausedTime={workoutData.lastPausedTime}
              onClick={handlePauseResumeWorkout}
              onLongPress={handleStopWorkout}
              startTime={workoutData.startTime}
              totalPausedTime={workoutData.totalPausedTime}
            />
            <div>Hola</div>
            <IonButton className="la-btn w-100" onClick={handleAddExerciseClick}>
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

EntrenamientosNuevo.propTypes = {};

export default EntrenamientosNuevo;
