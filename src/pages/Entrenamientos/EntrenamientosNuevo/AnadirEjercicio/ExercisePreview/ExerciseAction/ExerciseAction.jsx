import { faPlay } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IonButton } from "@ionic/react";
import PropTypes from "prop-types";
import React, { useEffect, useRef, useState } from "react";

import { EXERCISES } from "app_constants";
import ConfirmationModal from "components/ConfirmationModal";
import { playMiddle, playReady, playStart, playStop } from "utils/sounds";

const PHASES = {
  GRACE_PERIOD: "GRACE_PERIOD",
  READY: "READY",
  WORKOUT: "WORKOUT",
  WORKOUT_RIGHT_SIDE: "WORKOUT_RIGHT_SIDE",
  WORKOUT_LEFT_SIDE: "WORKOUT_LEFT_SIDE",
  REST: "REST"
};

const ExerciseAction = props => {
  const { exerciseData, mode, onStart, onFinish, startTime } = props;
  const confirmationModalRef = useRef(null);
  const [progressPercentage, setProgressPercentage] = useState(0);
  const [numberOfSeriesCompleted, setNumberOfSeriesCompleted] = useState(0);
  const [totalPhases, setTotalPhases] = useState([]);

  const intervalIdRef = useRef(null);

  const isExerciseStarted = Boolean(startTime);

  useEffect(() => {
    if (!isExerciseStarted) return;
    intervalIdRef.current = setInterval(() => {
      const currentPhase = totalPhases.at(-1) || "";
      const phaseDuration = getPhaseDuration(currentPhase);
      const phaseElapsedTime = getPhaseElapsedTime();
      const percentage = Math.min(phaseElapsedTime / phaseDuration * 100, 100);

      setProgressPercentage(percentage);
      if (percentage >= 100) {
        clearInterval(intervalIdRef.current);
        setProgressPercentage(0);
        advanceToNextPhase();
      }
    }, 25);
    return () => {
      clearInterval(intervalIdRef.current);
    };
  }, [totalPhases, startTime]);

  function getPhaseElapsedTime() {
    if (!startTime) return 0;

    const now = Date.now();
    const completedPhases = totalPhases.slice(0, -1);
    const completedPhasesDuration = completedPhases.reduce((acc, phase) => {
      const phaseDuration = getPhaseDuration(phase);
      return acc + phaseDuration;
    }, 0);

    const phaseElapsedTime = now - startTime - completedPhasesDuration;
    return phaseElapsedTime;
  }

  function getPhaseDuration(phase) {
    switch (phase) {
      case PHASES.GRACE_PERIOD:
        return 10_000;

      case PHASES.READY:
        return 10_000;

      case PHASES.WORKOUT:
        return (
          (exerciseData?.[EXERCISES.EXERCISE_FIELDS.SERIES_TIME] ??
            EXERCISES.EXERCISE_HISTORY_ENTRY_DATA_DEFAULT_VALUES[mode][EXERCISES.EXERCISE_FIELDS.SERIES_TIME]) * 1000
        );

      case PHASES.WORKOUT_RIGHT_SIDE:
        return (
          (exerciseData?.[EXERCISES.EXERCISE_FIELDS.SERIES_TIME] ??
            EXERCISES.EXERCISE_HISTORY_ENTRY_DATA_DEFAULT_VALUES[mode][EXERCISES.EXERCISE_FIELDS.SERIES_TIME]) * 1000
        );

      case PHASES.WORKOUT_LEFT_SIDE:
        return (
          (exerciseData?.[EXERCISES.EXERCISE_FIELDS.SERIES_TIME] ??
            EXERCISES.EXERCISE_HISTORY_ENTRY_DATA_DEFAULT_VALUES[mode][EXERCISES.EXERCISE_FIELDS.SERIES_TIME]) * 1000
        );

      case PHASES.REST:
        return exerciseData?.[EXERCISES.EXERCISE_FIELDS.REST] * 1000;

      default:
        break;
    }
  }

  function getPhaseLabel(phase) {
    switch (phase) {
      case PHASES.GRACE_PERIOD:
        return "Iniciando";
      case PHASES.READY:
        return "Preparado";
      case PHASES.WORKOUT:
        return "Ejercicio";
      case PHASES.WORKOUT_RIGHT_SIDE:
        return "Ejercicio lado derecho";
      case PHASES.WORKOUT_LEFT_SIDE:
        return "Ejercicio lado izquierdo";
      case PHASES.REST:
        return "Descanso";
      default:
        return "";
    }
  }

  function getPhaseColor(phase) {
    if (!isExerciseStarted) return "primary";

    switch (phase) {
      default:
      case PHASES.GRACE_PERIOD:
        return "white";
      case PHASES.READY:
        return "warning";
      case PHASES.WORKOUT:
        return "primary";
      case PHASES.WORKOUT_RIGHT_SIDE:
        return "primary";
      case PHASES.WORKOUT_LEFT_SIDE:
        return "primary";
      case PHASES.REST:
        return "secondary";
    }
  }

  function advanceToNextPhase() {
    const availablePhases = [
      ...numberOfSeriesCompleted === 0 ? [PHASES.GRACE_PERIOD] : [],
      PHASES.READY,
      ...exerciseData?.[EXERCISES.EXERCISE_FIELDS.LATERALITY] === EXERCISES.EXERCISE_LATERALITY.UNILATERAL
        ? [PHASES.WORKOUT_RIGHT_SIDE, PHASES.WORKOUT_LEFT_SIDE]
        : [PHASES.WORKOUT],
      PHASES.REST
    ];
    const currentPhase = totalPhases.at(-1) || "";
    const isRestPhase = currentPhase === PHASES.REST;

    let nextPhase;
    if (isRestPhase) {
      nextPhase = PHASES.READY;
    } else {
      const currentPhaseIndex = availablePhases.indexOf(currentPhase);
      nextPhase = availablePhases[currentPhaseIndex + 1];
    }

    if (nextPhase === PHASES.REST) {
      setNumberOfSeriesCompleted(prev => prev + 1);
    }

    setTotalPhases(prev => [...prev, nextPhase]);
    playSoundForPhase(nextPhase);
  }

  function playSoundForPhase(phase) {
    switch (phase) {
      case PHASES.READY:
        playReady();
        break;

      case PHASES.WORKOUT:
        playStart();
        break;

      case PHASES.WORKOUT_RIGHT_SIDE:
        playStart();
        break;

      case PHASES.WORKOUT_LEFT_SIDE:
        playMiddle();
        break;

      case PHASES.REST:
        playStop();
        break;

      default:
        break;
    }
  }

  function initializeExercise() {
    intervalIdRef.current && clearInterval(intervalIdRef.current);

    advanceToNextPhase();
  }

  function finishExercise() {
    confirmationModalRef.current?.dismiss();
    intervalIdRef.current && clearInterval(intervalIdRef.current);

    setProgressPercentage(0);
    setTotalPhases([]);
    setNumberOfSeriesCompleted(0);
    onFinish(numberOfSeriesCompleted);
  }

  function handleClick() {
    if (isExerciseStarted) {
      confirmationModalRef.current?.present();
    } else {
      initializeExercise();
      onStart(exerciseData);
    }
  }

  const angle = progressPercentage / 100 * 360 + "deg";
  const currentPhase = totalPhases.at(-1) || "";
  const currentPhaseLabel = getPhaseLabel(currentPhase);
  const currentPhaseColor = getPhaseColor(currentPhase);

  const phaseDuration = getPhaseDuration(currentPhase);
  const phaseElapsedTime = getPhaseElapsedTime();
  const phaseRemainingTime = Math.ceil((phaseDuration - phaseElapsedTime) / 1000) || 0;

  return (
    <React.Fragment>
      <IonButton
        className="la-exercise-action"
        onClick={handleClick}
        style={{
          "--angle": angle,
          "--ring-color": `var(--ion-color-${currentPhaseColor})`
        }}
      >
        {isExerciseStarted ? (
          <div className="la-exercise-action-content">
            <div className="la-phase-label">{currentPhaseLabel}</div>
            <div className="la-phase-timer">{phaseRemainingTime}</div>
          </div>
        ) : (
          <div className="la-exercise-action-content">
            <div className="la-phase-label">Iniciar ejercicio</div>
            <div className="la-phase-timer">
              <FontAwesomeIcon icon={faPlay} />
            </div>
          </div>
        )}
      </IonButton>
      <ConfirmationModal
        ref={confirmationModalRef}
        options={[
          {
            label: "Cancelar",
            onClick: () => confirmationModalRef.current?.dismiss()
          },
          {
            label: "Terminar",
            color: "danger",
            onClick: finishExercise
          }
        ]}
        title="¿Terminar el ejercicio?"
      />
    </React.Fragment>
  );
};

ExerciseAction.propTypes = {
  exerciseData: PropTypes.object,
  mode: PropTypes.string,
  onFinish: PropTypes.func,
  onStart: PropTypes.func,
  startTime: PropTypes.number
};

export default ExerciseAction;
