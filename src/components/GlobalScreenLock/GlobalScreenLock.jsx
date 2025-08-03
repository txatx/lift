import { faLock } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IonButton, IonText } from "@ionic/react";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";

const GlobalScreenLock = props => {
  const { isGlobalScreenLocked, setIsGlobalScreenLocked } = props;
  const [firstClickTimestamp, setFirstClickTimestamp] = useState(null);
  const [clickCount, setClickCount] = useState(0);
  const [isStartAnimation, setIsStartAnimation] = useState(false);

  const TIME_TO_UNLOCK = 3000; // 3 seconds
  const CLICKS_TO_UNLOCK = 3;

  useEffect(() => {
    setIsStartAnimation(false);
  }, [isGlobalScreenLocked]);

  function handleClick() {
    const now = Date.now();
    const timeSinceFirstClick = now - firstClickTimestamp;

    if (!firstClickTimestamp || timeSinceFirstClick > TIME_TO_UNLOCK) {
      setFirstClickTimestamp(now);
      setClickCount(1);
    } else if (clickCount + 1 < CLICKS_TO_UNLOCK) {
      setClickCount(prevCount => prevCount + 1);
    } else {
      setFirstClickTimestamp(null);
      setClickCount(0);
      setIsStartAnimation(true);
      setTimeout(() => {
        setIsStartAnimation(false);
        setIsGlobalScreenLocked(false);
      }, 300);
    }
  }

  return isGlobalScreenLocked ? (
    <div className={`la-global-screen-lock ${isStartAnimation ? "la-global-screen-lock-animation" : ""}`}>
      <div className="la-global-screen-lock-content">
        <IonButton className="la-btn" color="white" onClick={handleClick}>
          <FontAwesomeIcon icon={faLock} />
        </IonButton>
        <IonText>Pulsa 3 veces para desbloquear la pantalla</IonText>
      </div>
    </div>
  ) : null;
};

GlobalScreenLock.propTypes = {
  isGlobalScreenLocked: PropTypes.bool.isRequired,
  setIsGlobalScreenLocked: PropTypes.func.isRequired
};

export default GlobalScreenLock;
