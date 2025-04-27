import { IonButton, IonContent } from "@ionic/react";
import PropTypes from "prop-types";

import PageTitle from "components/PageTitle";
import PageWithHeader from "components/PageWithHeader";
import {
  writeAllExercisesData,
  writeAllExercisesHistory,
  writeNewWorkoutData,
  writeResultsHistory,
  writeWorkoutHistory
} from "utils/filesystem";
import { useToast } from "utils/toasts";

const Debug = props => {
  const { showSuccessToast } = useToast();
  function handleSetExerciseData() {
    const exerciseData = [];
    writeAllExercisesData(exerciseData).then(() => {
      showSuccessToast("Exercise data set successfully");
    });
  }

  function handleSetExerciseHistory() {
    const exerciseHistory = [
      {
        id: "f6b72a60-c2e5-4062-af70-d4ccb360e9d8",
        history: [
          {
            date: "2025-04-06T15:36:52.667Z",
            data: {
              HIPERTROFIA: {
                LATERALITY: "BILATERAL",
                WEIGHT: 45,
                REPETITIONS: 7,
                REST: 120
              },
              TONIFICACION: {
                LATERALITY: "BILATERAL",
                REPETITIONS: 15,
                REST: 90
              }
            }
          }
        ]
      },
      {
        id: "234b6731-f72b-442e-b387-ced2488dcd52",
        history: [
          {
            date: "2025-03-06T16:08:56.964Z",
            data: {
              HIPERTROFIA: {
                LATERALITY: "BILATERAL",
                WEIGHT: 150,
                REPETITIONS: 7,
                REST: 120
              },
              TONIFICACION: {
                LATERALITY: "BILATERAL",
                REPETITIONS: 15,
                REST: 90
              }
            }
          },
          {
            date: "2025-03-06T16:15:56.964Z",
            data: {
              HIPERTROFIA: {
                LATERALITY: "BILATERAL",
                WEIGHT: 120,
                REPETITIONS: 7,
                REST: 120
              },
              TONIFICACION: {
                LATERALITY: "BILATERAL",
                REPETITIONS: 15,
                REST: 90
              }
            }
          },
          {
            date: "2025-02-06T16:09:09.943Z",
            data: {
              HIPERTROFIA: {
                LATERALITY: "BILATERAL",
                WEIGHT: 10,
                REPETITIONS: 7,
                REST: 120
              },
              TONIFICACION: {
                LATERALITY: "BILATERAL",
                REPETITIONS: 15,
                REST: 90
              }
            }
          },
          {
            date: "2025-01-06T16:09:09.943Z",
            data: {
              HIPERTROFIA: {
                LATERALITY: "BILATERAL",
                WEIGHT: 10,
                REPETITIONS: 7,
                REST: 120
              },
              TONIFICACION: {
                LATERALITY: "BILATERAL",
                REPETITIONS: 15,
                REST: 90
              }
            }
          }
        ]
      },
      {
        id: "beb4ca7a-c859-45d2-a35d-cff9bd4e8b95",
        history: [
          {
            date: "2025-04-13T16:22:22.266Z",
            data: {
              HIPERTROFIA: {
                LATERALITY: "BILATERAL",
                WEIGHT: 15,
                REPETITIONS: 7,
                REST: 120
              },
              TONIFICACION: {
                LATERALITY: "BILATERAL",
                WEIGHT: 10,
                REPETITIONS: 15,
                REST: 90
              }
            }
          }
        ]
      },
      {
        id: "708a8d53-d709-4e18-9fcc-90e9c54c5d10",
        history: [
          {
            date: "2025-04-13T16:22:35.629Z",
            data: {
              HIPERTROFIA: {
                LATERALITY: "BILATERAL",
                WEIGHT: 56,
                REPETITIONS: 7,
                REST: 120
              },
              TONIFICACION: {
                LATERALITY: "BILATERAL",
                WEIGHT: 54,
                REPETITIONS: 15,
                REST: 90
              }
            }
          }
        ]
      },
      {
        id: "1c42ef1b-cd78-45d9-bc46-70cd3ba54e42",
        history: [
          {
            date: "2025-04-13T16:22:50.393Z",
            data: {
              HIPERTROFIA: {
                LATERALITY: "UNILATERAL",
                WEIGHT: 45,
                REPETITIONS: 7,
                REST: 120
              },
              TONIFICACION: {
                LATERALITY: "UNILATERAL",
                WEIGHT: 44,
                REPETITIONS: 15,
                REST: 90
              }
            }
          }
        ]
      },
      {
        id: "a2d3bb94-1e30-4ba6-aebe-fbab42baa099",
        history: [
          {
            date: "2025-04-13T16:23:03.991Z",
            data: {
              HIPERTROFIA: {
                LATERALITY: "BILATERAL",
                WEIGHT: 49,
                REPETITIONS: 7,
                REST: 120
              },
              TONIFICACION: {
                LATERALITY: "BILATERAL",
                WEIGHT: 32,
                REPETITIONS: 15,
                REST: 90
              }
            }
          },
          {
            date: "2025-04-18T10:59:25.217Z",
            data: {
              HIPERTROFIA: {
                LATERALITY: "BILATERAL",
                WEIGHT: 49,
                REPETITIONS: 7,
                REST: 120,
                SERIES_TIME: 80
              },
              TONIFICACION: {
                LATERALITY: "BILATERAL",
                WEIGHT: 32,
                REPETITIONS: 15,
                REST: 90
              }
            }
          },
          {
            date: "2025-04-18T10:59:25.217Z",
            data: {
              HIPERTROFIA: {
                LATERALITY: "BILATERAL",
                WEIGHT: 49,
                REPETITIONS: 7,
                REST: 120,
                SERIES_TIME: 80
              },
              TONIFICACION: {
                LATERALITY: "BILATERAL",
                WEIGHT: 32,
                REPETITIONS: 15,
                REST: 90
              }
            }
          }
        ]
      },
      {
        id: "49bd4be0-6d31-4ba2-a58d-c8c958812e81",
        history: [
          {
            date: "2025-04-13T16:23:26.729Z",
            data: {
              HIPERTROFIA: {
                LATERALITY: "BILATERAL",
                REPETITIONS: 7,
                REST: 120
              },
              TONIFICACION: {
                LATERALITY: "BILATERAL",
                WEIGHT: 22,
                REPETITIONS: 15,
                REST: 90
              }
            }
          }
        ]
      }
    ];
    writeAllExercisesHistory(exerciseHistory).then(() => {
      showSuccessToast("Exercise history set successfully");
    });
  }

  function handleSetNewWorkout() {
    const newWorkout = {};
    writeNewWorkoutData(newWorkout).then(() => {
      showSuccessToast("New workout data set successfully");
    });
  }

  function handleSetResultsHistory() {
    const resultsHistory = [];
    writeResultsHistory(resultsHistory).then(() => {
      showSuccessToast("Results history set successfully");
    });
  }

  function handleSetWorkoutHistory() {
    const workoutHistory = [];
    writeWorkoutHistory(workoutHistory).then(() => {
      showSuccessToast("Workout history set successfully");
    });
  }

  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        <PageTitle label="Debug" />
        <IonButton className="la-btn" onClick={handleSetExerciseData}>
          Set Exercise Data
        </IonButton>
        <IonButton className="la-btn" onClick={handleSetExerciseHistory}>
          Set Exercise History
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
      </IonContent>
    </PageWithHeader>
  );
};

Debug.propTypes = {};

export default Debug;
