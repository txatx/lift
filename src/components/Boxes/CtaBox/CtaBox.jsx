import { IonIcon, IonItem, IonList, IonText } from "@ionic/react";
import PropTypes from "prop-types";

const CtaBox = props => {
  const { actions = [], className = "", ctaText, variant } = props;

  let ctaBoxVariantClass = "";
  switch (variant) {
    case undefined:
    case "default":
      ctaBoxVariantClass = "la-cta-box-default";
      break;

    default:
      break;
  }
  return (
    <div className={`la-cta-box ${ctaBoxVariantClass} ${className}`}>
      <div className="la-cta-box-content">
        <IonText className="la-cta-box-cta-text">{ctaText}</IonText>
        {actions.length > 0 && (
          <IonList className="la-cta-box-actions-list">
            {actions?.map((action, index) => (
              <IonItem key={index} className="la-cta-box-action" routerLink={action.routerLink}>
                <IonIcon icon={action.icon} />
                <IonText>{action.label}</IonText>
              </IonItem>
            ))}
          </IonList>
        )}
      </div>
    </div>
  );
};

CtaBox.propTypes = {
  actions: PropTypes.arrayOf(
    PropTypes.shape({
      icon: PropTypes.any,
      label: PropTypes.string.isRequired,
      routerLink: PropTypes.string.isRequired
    })
  ),
  className: PropTypes.string,
  ctaText: PropTypes.string.isRequired,
  variant: PropTypes.oneOf([undefined, "default"])
};

export default CtaBox;
