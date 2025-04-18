import { faEllipsisV } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IonButton, IonLabel, IonList, IonPopover } from "@ionic/react";
import PropTypes from "prop-types";
import React, { useId, useRef } from "react";

const ActionsMenu = props => {
  const { className = "", color = "primary", options = [] } = props;
  const actionsButtonId = useId();
  const actionsMenuRef = useRef(null);

  return (
    <React.Fragment>
      <IonButton className={`la-btn ${className}`} color={color} fill="clear" id={actionsButtonId}>
        <FontAwesomeIcon icon={faEllipsisV} />
      </IonButton>
      <IonPopover
        ref={actionsMenuRef}
        className="la-option-menu"
        showBackdrop={false}
        trigger={actionsButtonId}
        triggerAction="click"
      >
        <IonList>
          {options.map((option, index) => (
            <IonButton
              key={index}
              className={`la-btn la-option-color-${option.color ?? "default"} ${option.className}`}
              fill="clear"
              onClick={() => {
                if (actionsMenuRef.current) {
                  setTimeout(() => {
                    actionsMenuRef.current.dismiss();
                  }, 200);
                }
                option.onClick();
              }}
            >
              <div className="la-option-menu-item-content">
                {option.icon && <FontAwesomeIcon icon={option.icon} />}
                {option.label && <IonLabel>{option.label}</IonLabel>}
              </div>
            </IonButton>
          ))}
        </IonList>
      </IonPopover>
    </React.Fragment>
  );
};

ActionsMenu.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string,
      color: PropTypes.string,
      icon: PropTypes.any,
      className: PropTypes.string,
      onClick: PropTypes.func
    })
  )
};

export default ActionsMenu;
