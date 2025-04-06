import { IonButton, IonModal, IonText } from "@ionic/react";
import PropTypes from "prop-types";
import { forwardRef } from "react";

const ConfirmationModal = forwardRef((props, ref) => {
  const { options = [], title } = props;

  return (
    <IonModal ref={ref} className="la-confirmation-modal">
      <div className="la-confirmation-modal-content">
        <IonText>{title}</IonText>
        <div className="la-confirmation-modal-buttons">
          {options.map((option, index) => (
            <IonButton
              key={index}
              className={`la-btn la-button-color-${option.color ?? "default"}`}
              fill="clear"
              onClick={() => {
                option.onClick();
              }}
            >
              {option.label}
            </IonButton>
          ))}
        </div>
      </div>
    </IonModal>
  );
});

ConfirmationModal.propTypes = {
  options: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string,
      onClick: PropTypes.func,
      color: PropTypes.string
    })
  ),
  title: PropTypes.string
};

export default ConfirmationModal;
