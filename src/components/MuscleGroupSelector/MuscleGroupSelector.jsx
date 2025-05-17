import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonLabel,
  IonModal,
  IonRippleEffect,
  IonText,
  IonTitle,
  IonToolbar
} from "@ionic/react";
import PropTypes from "prop-types";
import React, { useId, useRef } from "react";

import { EXERCISES } from "app_constants";
import MuscleGroupIcon from "components/MuscleGroupIcon/MuscleGroupIcon";
import SectionTitle from "components/SectionTitle";

const MuscleGroupSelector = props => {
  const { label, onChange, value } = props;
  const buttonId = useId();
  const modalRef = useRef();

  function handleDismissClick() {
    modalRef.current.dismiss();
  }

  function handleClick(muscleGroup) {
    if (onChange) {
      onChange(muscleGroup);
    }
    modalRef.current.dismiss();
  }

  return (
    <div className="la-muscle-group-selector">
      <IonLabel className="la-form-label">{label}</IonLabel>
      <IonButton className="la-muscle-group-selector-button" fill="outline" id={buttonId}>
        {value && (
          <div className="la-muscle-group-selector-button-content">
            <MuscleGroupIcon muscleGroup={value} />
            <IonText>{EXERCISES.MUSCLE_GROUPS_LABELS[value]}</IonText>
          </div>
        )}
      </IonButton>
      <IonModal ref={modalRef} className="la-muscle-group-selector-modal" trigger={buttonId}>
        <IonHeader>
          <IonToolbar>
            <IonTitle color="primary">{label}</IonTitle>
            <IonButtons slot="end">
              <IonButton color="primary" onClick={handleDismissClick}>
                <FontAwesomeIcon icon={faXmark} />
              </IonButton>
            </IonButtons>
          </IonToolbar>
        </IonHeader>
        <IonContent class="ion-padding">
          <div className="la-option-list">
            {Object.values(EXERCISES.MUSCLE_GROUP_CATEGORIES).map(category => {
              const muscleGroupsInCategory = EXERCISES.MUSCLE_GROUP_CATEGORIES_VALUES[category];

              return (
                <React.Fragment key={category}>
                  <SectionTitle label={EXERCISES.MUSCLE_GROUP_CATEGORIES_LABELS[category]} />
                  {muscleGroupsInCategory.map(muscleGroup => (
                    <div
                      key={muscleGroup}
                      className="la-option ion-activatable"
                      onClick={() => handleClick(muscleGroup)}
                    >
                      <IonRippleEffect style={{ color: "var(--ripple-color)" }} />
                      <MuscleGroupIcon muscleGroup={muscleGroup} />
                      <IonText>{EXERCISES.MUSCLE_GROUPS_LABELS[muscleGroup]}</IonText>
                    </div>
                  ))}
                </React.Fragment>
              );
            })}
          </div>
        </IonContent>
      </IonModal>
    </div>
  );
};

MuscleGroupSelector.propTypes = {
  label: PropTypes.string,
  onChange: PropTypes.func,
  value: PropTypes.string
};

export default MuscleGroupSelector;
