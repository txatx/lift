import PropTypes from "prop-types";
import { useEffect, useRef, useState } from "react";

const Stopwatch = props => {
  const { isPaused, lastPausedTime, startTime, totalPausedTime, onClick, onLongPress } = props;
  const [elapsedTime, setElapsedTime] = useState(getElapsedTime());
  const [isLongPressActive, setIsLongPressActive] = useState(false);
  const longPressStartTimeoutIdRef = useRef(null);
  const longPressTimeoutIdRef = useRef(null);

  const LONG_PRESS_DELAY = 200;
  const LONG_PRESS_DURATION = 1500;
  const longPressDurationCssVariable = `${(LONG_PRESS_DURATION - LONG_PRESS_DELAY - 200) / 1000}s`;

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

    onClick();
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
    onLongPress();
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
  isPaused: PropTypes.bool,
  lastPausedTime: PropTypes.number,
  onClick: PropTypes.func,
  onLongPress: PropTypes.func,
  startTime: PropTypes.number,
  totalPausedTime: PropTypes.number
};

export default Stopwatch;
