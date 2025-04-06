import {
  IonButton,
  IonButtons,
  IonHeader,
  IonIcon,
  IonImg,
  IonLabel,
  IonList,
  IonPage,
  IonPopover,
  IonTitle,
  IonToolbar
} from "@ionic/react";
import { ellipsisVertical } from "ionicons/icons";
import PropTypes from "prop-types";
import React, { useId, useRef } from "react";

import BackButton from "components/BackButton";

const PageWithHeader = props => {
  const { children, className = "", headerChildren, options = [] } = props;
  const moreOptionsButtonId = useId();
  const moreOptionsMenuRef = useRef(null);

  return (
    <IonPage className={`la-page ${className}`}>
      <IonHeader className="la-header">
        <IonToolbar>
          <IonButtons slot="start">
            <BackButton />
          </IonButtons>
          <IonTitle>
            <IonImg src="./Lift-logo-complete-transparent.png" />
          </IonTitle>
          {options.length > 0 && (
            <IonButtons slot="end">
              <IonButton className="la-btn" color="primary" id={moreOptionsButtonId}>
                <IonIcon icon={ellipsisVertical} />
              </IonButton>
              <IonPopover
                ref={moreOptionsMenuRef}
                className="la-option-menu"
                showBackdrop={false}
                trigger={moreOptionsButtonId}
                triggerAction="click"
              >
                <IonList>
                  {options.map((option, index) => (
                    <IonButton
                      key={index}
                      className={`la-btn la-option-color-${option.color ?? "default"} ${option.className}`}
                      fill="clear"
                      onClick={() => {
                        if (moreOptionsMenuRef.current) {
                          setTimeout(() => {
                            moreOptionsMenuRef.current.dismiss();
                          }, 200);
                        }
                        option.onClick();
                      }}
                    >
                      <div className="la-option-menu-item-content">
                        {option.icon && <IonIcon icon={option.icon} />}
                        {option.label && <IonLabel>{option.label}</IonLabel>}
                      </div>
                    </IonButton>
                  ))}
                </IonList>
              </IonPopover>
            </IonButtons>
          )}
        </IonToolbar>
        {headerChildren}
      </IonHeader>

      {children}
    </IonPage>
  );
};

PageWithHeader.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  headerChildren: PropTypes.node,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string,
      color: PropTypes.string,
      icon: PropTypes.string,
      className: PropTypes.string,
      onClick: PropTypes.func
    })
  )
};

export default PageWithHeader;
