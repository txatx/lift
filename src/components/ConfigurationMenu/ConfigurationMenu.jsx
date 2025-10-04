import { faBug, faGear, faHeartPulse } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IonButton, IonLabel, IonList, IonPopover, useIonRouter } from "@ionic/react";
import PropTypes from "prop-types";
import React, { useId, useRef } from "react";

import { ROUTER } from "app_constants";
import { getPageUrl } from "utils/router";

const ConfigurationMenu = props => {
  const actionsButtonId = useId();
  const actionsMenuRef = useRef(null);
  const ionRouter = useIonRouter();

  const options = [
    {
      label: "Debug",
      color: "warning",
      icon: faBug,
      onClick: () => {
        ionRouter.push("/debug");
      }
    },
    {
      label: "Configuración",
      color: "white",
      icon: faGear,
      onClick: () => {
        ionRouter.push(getPageUrl("", ROUTER.PAGES_IDS.CONFIGURACION_GENERAL));
      }
    },
    {
      label: "Datos de Salud",
      color: "white",
      icon: faHeartPulse,
      onClick: () => {
        ionRouter.push(getPageUrl("", ROUTER.PAGES_IDS.DATOS_SALUD));
      }
    }
  ];

  return (
    <React.Fragment>
      <IonButton className="la-btn" color="primary" fill="clear" id={actionsButtonId}>
        <FontAwesomeIcon icon={faGear} />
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

ConfigurationMenu.propTypes = {};

export default ConfigurationMenu;
