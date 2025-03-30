import { IonSelect, IonSelectOption } from "@ionic/react";
import { forwardRef } from "react";
import { useTranslation } from "react-i18next";

import { I18N } from "app_constants";

const LanguageSelector = forwardRef((props, ref) => {
  const { t, i18n } = useTranslation();

  function handleChange(e) {
    const value = e.currentTarget.value;
    i18n.changeLanguage(value);
  }

  return (
    <IonSelect
      ref={ref}
      cancelText={t("Cancelar")}
      label={t("Idioma")}
      okText={t("Aceptar")}
      onIonDismiss={handleChange}
      style={{ display: "none" }}
      value={i18n.language}
    >
      <IonSelectOption value={I18N.AVAILABLE_LANGUAGES.BASQUE}>Euskara</IonSelectOption>
      <IonSelectOption value={I18N.AVAILABLE_LANGUAGES.SPANISH}>Castellano</IonSelectOption>
    </IonSelect>
  );
});

LanguageSelector.propTypes = {};

export default LanguageSelector;
