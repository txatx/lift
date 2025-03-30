import { IonButton, IonIcon, IonImg, IonRippleEffect, IonText, isPlatform } from "@ionic/react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";

import PhoneButton from "components/PhoneButton";

const NavigationBox = props => {
  const {
    buttonIcon,
    buttonOnClick,
    buttonText,
    className = "",
    detailsIcon,
    detailsText,
    icon,
    iconText,
    image,
    isCustomIcon,
    label,
    layoutDirection = "row",
    phoneNumber,
    routerLink,
    variant,
    value
  } = props;

  let buttonColor = "",
    navigationBoxVariantClass = "";

  switch (variant) {
    case undefined:
    case "default":
      buttonColor = "primary";
      navigationBoxVariantClass = "la-navigation-box-default";
      break;

    case "secondary":
      buttonColor = "primary";
      navigationBoxVariantClass = "la-navigation-box-secondary";
      break;

    case "outline":
      buttonColor = "primary";
      navigationBoxVariantClass = "la-navigation-box-outline";
      break;

    default:
      break;
  }

  const isActivatable = Boolean(routerLink);
  const isIos = isPlatform("ios");

  return (
    <Link
      className={`la-navigation-box ${isActivatable ? "ion-activatable" : ""} ${navigationBoxVariantClass} ${image ? "la-navigation-box-with-image" : ""} ${isIos ? "ios" : ""} ${className}`}
      to={routerLink}
    >
      {isIos ? null : <IonRippleEffect style={{ color: "var(--ripple-color)" }} />}
      <div className="la-navigation-box-content">
        <div className={`la-navigation-box-main-content la-navigation-box-main-content-layout-${layoutDirection}`}>
          {Boolean(icon) && (
            <div className="la-navigation-box-icon-container">
              <IonIcon className={`la-navigation-box-icon ${isCustomIcon ? "la-custom-icon" : ""}`} icon={icon} />
              {Boolean(iconText) && <IonText className="la-navigation-box-icon-text">{iconText}</IonText>}
            </div>
          )}
          <h4 className="la-navigation-box-label">{label}</h4>
          {(Boolean(buttonIcon) || Boolean(buttonText)) && (
            <IonButton className="la-btn" color={buttonColor} onClick={buttonOnClick}>
              {Boolean(buttonIcon) && <IonIcon icon={buttonIcon} />}
              {Boolean(buttonText) && buttonText}
            </IonButton>
          )}
          {Boolean(phoneNumber) && <PhoneButton color={buttonColor} phoneNumber={phoneNumber} />}
          {Boolean(image) && <IonImg className="la-navigation-box-image" src={image} />}
          {Boolean(value) && <IonText className="la-navigation-box-value">{value}</IonText>}
        </div>
        {Boolean(detailsText) && (
          <div className="la-navigation-box-details-content">
            <IonIcon className="mr-1" icon={detailsIcon} />
            <IonText>{detailsText}</IonText>
          </div>
        )}
      </div>
    </Link>
  );
};

NavigationBox.propTypes = {
  buttonIcon: PropTypes.any,
  buttonOnClick: PropTypes.func,
  buttonText: PropTypes.string,
  className: PropTypes.string,
  detailsIcon: PropTypes.any,
  detailsText: PropTypes.any,
  icon: PropTypes.any,
  iconText: PropTypes.string,
  image: PropTypes.any,
  isCustomIcon: PropTypes.bool,
  label: PropTypes.any.isRequired,
  layoutDirection: PropTypes.oneOf(["column", "row"]),
  phoneNumber: PropTypes.string,
  routerLink: PropTypes.any,
  value: PropTypes.any,
  variant: PropTypes.oneOf([undefined, "default", "secondary", "outline"])
};

export default NavigationBox;
