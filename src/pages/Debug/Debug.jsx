import { IonButton, IonContent } from "@ionic/react";
import PropTypes from "prop-types";

import PageTitle from "components/PageTitle";
import PageWithHeader from "components/PageWithHeader";
import {
  writeAllExercises,
  writeGeneralConfiguration,
  writeHealthConnectData,
  writeNewWorkoutData,
  writeResultsHistory,
  writeWorkoutHistory
} from "utils/filesystem";
import { useToast } from "utils/toasts";

import exercises from "./data/exercises";
import generalConfiguration from "./data/generalConfiguration";
import healthConnectData from "./data/healthConnectData";
import newWorkout from "./data/newWorkout";
import resultsHistory from "./data/resultsHistory";
import workoutHistory from "./data/workoutHistory";

const Debug = props => {
  const { showSuccessToast } = useToast();
  function handleSetExercises() {
    writeAllExercises(exercises).then(() => {
      showSuccessToast("Exercises set successfully");
    });
  }

  function handleSetNewWorkout() {
    writeNewWorkoutData(newWorkout).then(() => {
      showSuccessToast("New workout data set successfully");
    });
  }

  function handleSetResultsHistory() {
    writeResultsHistory(resultsHistory).then(() => {
      showSuccessToast("Results history set successfully");
    });
  }

  function handleSetWorkoutHistory() {
    writeWorkoutHistory(workoutHistory).then(() => {
      showSuccessToast("Workout history set successfully");
    });
  }

  function handleSetGeneralConfiguration() {
    writeGeneralConfiguration(generalConfiguration).then(() => {
      showSuccessToast("General configuration set successfully");
    });
  }

  function handleSetHealthConnectData() {
    writeHealthConnectData(healthConnectData).then(() => {
      showSuccessToast("Health Connect data set successfully");
    });
  }

  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        <PageTitle label="Debug" />
        <IonButton className="la-btn" onClick={handleSetExercises}>
          Set Exercises
        </IonButton>
        <IonButton className="la-btn" onClick={handleSetNewWorkout}>
          Set New Workout
        </IonButton>
        <IonButton className="la-btn" onClick={handleSetResultsHistory}>
          Set Results History
        </IonButton>
        <IonButton className="la-btn" onClick={handleSetWorkoutHistory}>
          Set Workout History
        </IonButton>
        <IonButton className="la-btn" onClick={handleSetGeneralConfiguration}>
          Set General Configuration
        </IonButton>
        <IonButton className="la-btn" onClick={handleSetHealthConnectData}>
          Set Health Connect Data
        </IonButton>
      </IonContent>
    </PageWithHeader>
  );
};

Debug.propTypes = {};

export default Debug;
