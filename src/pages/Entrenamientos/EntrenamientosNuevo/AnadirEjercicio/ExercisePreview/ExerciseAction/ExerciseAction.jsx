import { faPlay } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IonButton } from "@ionic/react";
import PropTypes from "prop-types";
import React, { useEffect, useRef, useState } from "react";

import { EXERCISES, GENERAL_CONFIGURATION } from "app_constants";
import ConfirmationModal from "components/ConfirmationModal";
import { getExerciseConfigurationField } from "utils/exercises";
import { playMiddle, playReady, playStart, playStop } from "utils/sounds";

const PHASES = {
  GRACE_PERIOD: "GRACE_PERIOD",
  READY: "READY",
  CHANGE: "CHANGE",
  WORKOUT: "WORKOUT",
  WORKOUT_RIGHT_SIDE: "WORKOUT_RIGHT_SIDE",
  WORKOUT_LEFT_SIDE: "WORKOUT_LEFT_SIDE",
  REST: "REST"
};

const ExerciseAction = props => {
  const { exercise, mode, onStart, onFinish, startTime, onCompletedSetsChange, generalConfiguration } = props;
  const confirmationModalRef = useRef(null);
  const intervalIdRef = useRef(null);
  const previousPhaseRef = useRef(null);
  const [progressPercentage, setProgressPercentage] = useState(0);

  const isExerciseStarted = Boolean(startTime);
  const { currentPhase, [EXERCISES.FIELDS.COMPLETED_SETS]: completedSets } = getExerciseState();

  useEffect(() => {
    if (!isExerciseStarted) return;

    if (currentPhase !== previousPhaseRef.current) {
      clearInterval(intervalIdRef.current);
      playSoundForPhase(currentPhase);
      previousPhaseRef.current = currentPhase;
      onCompletedSetsChange(completedSets);
    }

    intervalIdRef.current = setInterval(() => {
      const phaseDuration = getPhaseDuration(currentPhase);
      const phaseElapsedTime = getPhaseElapsedTime();
      const percentage = Math.min(phaseElapsedTime / phaseDuration * 100, 100);

      setProgressPercentage(percentage);
    }, 25);
    return () => {
      clearInterval(intervalIdRef.current);
    };
  }, [currentPhase, startTime]);

  useEffect(() => {
    getExerciseState();
  }, []);

  function getExerciseState() {
    if (!isExerciseStarted || !exercise || !generalConfiguration) {
      return {};
    }

    let _currentPhase,
      _completedSets = 0,
      _completedPhasesDuration = 0;
    let phaseOngoing = false;

    while (!phaseOngoing) {
      const now = Date.now();
      const elapsedTime = now - startTime;
      const currentPhaseDuration = getPhaseDuration(_currentPhase);
      _completedPhasesDuration += currentPhaseDuration;
      const nextPhase = getNextPhase(_currentPhase);
      const nextPhaseDuration = getPhaseDuration(nextPhase);

      const currentPhaseFinishTime = _completedPhasesDuration + nextPhaseDuration;
      if (currentPhaseFinishTime > elapsedTime) {
        phaseOngoing = true;
      }

      _currentPhase = nextPhase;

      if (_currentPhase === PHASES.REST) {
        _completedSets++;
      }
    }

    return {
      currentPhase: _currentPhase,
      [EXERCISES.FIELDS.COMPLETED_SETS]: _completedSets,
      completedPhasesDuration: _completedPhasesDuration
    };
  }

  function getPhaseElapsedTime() {
    if (!startTime) return 0;

    const now = Date.now();
    const { completedPhasesDuration } = getExerciseState();

    const phaseElapsedTime = now - startTime - completedPhasesDuration;
    return phaseElapsedTime;
  }

  function getPhaseDuration(phase) {
    const preparationTime = Number(generalConfiguration?.[GENERAL_CONFIGURATION.PARAMETERS.PREPARATION_TIME]) * 1000;
    const changeTime = Number(generalConfiguration?.[GENERAL_CONFIGURATION.PARAMETERS.CHANGE_TIME]) * 1000;
    const setTime =
      Number(
        getExerciseConfigurationField({
          exerciseConfiguration: exercise?.configuration,
          generalConfiguration,
          mode,
          field: EXERCISES.FIELDS.SET_TIME
        })
      ) * 1000;
    const restTime =
      Number(
        getExerciseConfigurationField({
          exerciseConfiguration: exercise?.configuration,
          generalConfiguration,
          mode,
          field: EXERCISES.FIELDS.REST_TIME
        })
      ) * 1000;

    switch (phase) {
      case PHASES.GRACE_PERIOD:
        return 10_000;

      case PHASES.READY:
        return preparationTime;

      case PHASES.CHANGE:
        return changeTime;

      case PHASES.WORKOUT:
        return setTime;

      case PHASES.WORKOUT_RIGHT_SIDE:
        return setTime;

      case PHASES.WORKOUT_LEFT_SIDE:
        return setTime;

      case PHASES.REST:
        return restTime;

      default:
        return 0;
    }
  }

  function getPhaseLabel(phase) {
    switch (phase) {
      case PHASES.GRACE_PERIOD:
        return "Iniciando";
      case PHASES.READY:
        return "Preparado";
      case PHASES.CHANGE:
        return "Cambio";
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
      case PHASES.CHANGE:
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

  function getNextPhase(phase) {
    let nextPhase;
    switch (phase) {
      case PHASES.GRACE_PERIOD:
        nextPhase = PHASES.READY;
        break;
      case PHASES.READY:
        if (exercise?.[EXERCISES.FIELDS.LATERALITY] === EXERCISES.LATERALITIES.UNILATERAL) {
          nextPhase = PHASES.WORKOUT_RIGHT_SIDE;
        } else {
          nextPhase = PHASES.WORKOUT;
        }
        break;
      case PHASES.WORKOUT:
        nextPhase = PHASES.REST;
        break;
      case PHASES.WORKOUT_RIGHT_SIDE:
        nextPhase = PHASES.CHANGE;
        break;
      case PHASES.CHANGE:
        nextPhase = PHASES.WORKOUT_LEFT_SIDE;
        break;
      case PHASES.WORKOUT_LEFT_SIDE:
        nextPhase = PHASES.REST;
        break;
      case PHASES.REST:
        nextPhase = PHASES.READY;
        break;
      default:
        nextPhase = PHASES.GRACE_PERIOD;
        break;
    }

    return nextPhase;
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

      case PHASES.CHANGE:
        playMiddle();
        break;

      case PHASES.WORKOUT_LEFT_SIDE:
        playStart();
        break;

      case PHASES.REST:
        playStop();
        break;

      default:
        break;
    }
  }

  function finishExercise() {
    confirmationModalRef.current?.dismiss();
    intervalIdRef.current && clearInterval(intervalIdRef.current);

    setProgressPercentage(0);
    onFinish(completedSets);
  }

  function handleClick() {
    if (isExerciseStarted) {
      confirmationModalRef.current?.present();
    } else {
      intervalIdRef.current && clearInterval(intervalIdRef.current);
      onStart(exercise);
    }
  }

  const angle = progressPercentage / 100 * 360 + "deg";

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
  exercise: PropTypes.object,
  generalConfiguration: PropTypes.object,
  mode: PropTypes.string,
  onCompletedSetsChange: PropTypes.func,
  onFinish: PropTypes.func,
  onStart: PropTypes.func,
  startTime: PropTypes.number
};

export default ExerciseAction;
