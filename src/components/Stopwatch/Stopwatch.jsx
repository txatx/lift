import { Haptics, ImpactStyle } from "@capacitor/haptics";
import PropTypes from "prop-types";
import { useEffect, useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";

import { addNewWorkoutHistoryEntry } from "utils/filesystem";

const Stopwatch = props => {
  const { newWorkoutState, setNewWorkoutState, updateNewWorkoutState } = props;

  const isPaused = Boolean(newWorkoutState?.isPaused);
  const startTime = newWorkoutState?.startTime;
  const lastPausedTime = newWorkoutState?.lastPausedTime;
  const totalPausedTime = newWorkoutState?.totalPausedTime;

  const LONG_PRESS_DELAY = 200;
  const LONG_PRESS_DURATION = 1500;
  const longPressDurationCssVariable = `${(LONG_PRESS_DURATION - LONG_PRESS_DELAY - 200) / 1000}s`;

  const [elapsedTime, setElapsedTime] = useState(getElapsedTime());
  const [isLongPressActive, setIsLongPressActive] = useState(false);
  const longPressStartTimeoutIdRef = useRef(null);
  const longPressTimeoutIdRef = useRef(null);

  useEffect(() => {
    if (!elapsedTime) {
      setElapsedTime(getElapsedTime());
    }
  }, [newWorkoutState]);

  useEffect(() => {
    let intervalId;

    if (!isPaused) {
      intervalId = setInterval(() => {
        setElapsedTime(getElapsedTime());
      }, 1000);
    }

    return () => {
      clearInterval(intervalId);
    };
  }, [isPaused, startTime]);

  function getElapsedTime() {
    const currentPauseElapsedTime = isPaused ? Date.now() - lastPausedTime : 0;
    return Date.now() - startTime - totalPausedTime - currentPauseElapsedTime;
  }

  function handleClick() {
    if (isLongPressActive) {
      return;
    }

    if (isPaused) {
      resumeWorkout();
    } else {
      pauseWorkout();
    }
    Haptics.impact({ style: ImpactStyle.Light });
  }

  function handleTouchStart() {
    longPressStartTimeoutIdRef.current = setTimeout(() => {
      setIsLongPressActive(true);
    }, LONG_PRESS_DELAY);

    longPressTimeoutIdRef.current = setTimeout(() => {
      handleLongPress();
    }, LONG_PRESS_DURATION);
  }

  function handleTouchEnd() {
    clearTimeout(longPressStartTimeoutIdRef.current);
    clearTimeout(longPressTimeoutIdRef.current);
    setIsLongPressActive(false);
  }

  function handleLongPress() {
    stopWorkout();
    Haptics.vibrate(1000);
  }

  function resumeWorkout() {
    const currentTime = Date.now();
    const pausedDuration = currentTime - lastPausedTime;
    const newTotalPausedTime = totalPausedTime + pausedDuration;
    const newWorkoutData = {
      isPaused: false,
      totalPausedTime: newTotalPausedTime
    };
    updateNewWorkoutState(newWorkoutData);
  }

  function pauseWorkout() {
    const newWorkoutData = {
      isPaused: true,
      lastPausedTime: Date.now()
    };
    updateNewWorkoutState(newWorkoutData);
  }

  function stopWorkout() {
    const updatedNewWorkoutState = {
      ...newWorkoutState,
      finishTime: Date.now(),
      id: uuidv4()
    };
    addNewWorkoutHistoryEntry(updatedNewWorkoutState);
    setNewWorkoutState({});
  }

  const seconds = (Math.floor(elapsedTime / 1000 % 60) + "").padStart(2, "0");
  const minutes = (Math.floor(elapsedTime / (1000 * 60) % 60) + "").padStart(2, "0");
  const hours = (Math.floor(elapsedTime / (1000 * 60 * 60) % 24) + "").padStart(2, "0");

  return (
    <div
      className={`la-stopwatch ${isPaused ? "paused" : ""} ${isLongPressActive ? "long-pressed" : ""}`}
      onClick={handleClick}
      onTouchEnd={handleTouchEnd}
      onTouchStart={handleTouchStart}
      style={{
        "--long-press-duration": longPressDurationCssVariable
      }}
    >
      {`${hours}:${minutes}:${seconds}`}
    </div>
  );
};

Stopwatch.propTypes = {
  newWorkoutState: PropTypes.object.isRequired,
  setNewWorkoutState: PropTypes.func.isRequired,
  updateNewWorkoutState: PropTypes.func.isRequired
};

export default Stopwatch;
