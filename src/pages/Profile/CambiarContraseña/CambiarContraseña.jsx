import { IonButton, IonContent, IonIcon, IonInput, IonItem, IonLabel, IonList, IonRouterLink } from "@ionic/react";
import { lockClosedOutline, mailOutline } from "ionicons/icons";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { ROUTER } from "app_constants";
import FormInput, { INPUT_TYPES } from "components/FormInput";
import PageWithHeader from "components/PageWithHeader";
import { getPageUrl } from "utils/router";

const CambiarContraseña = props => {
  const { currentTabId, setCurrentPageId } = props;
  const { t } = useTranslation();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newPasswordRepeat, setNewPasswordRepeat] = useState("");

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.MIS_DATOS);
  }, []);

  function handleCurrentPasswordChange(e) {
    const value = e.detail.value;
    setCurrentPassword(value);
  }

  function handleNewPasswordChange(e) {
    const value = e.detail.value;
    setNewPassword(value);
  }

  function handleNewPasswordRepeatChange(e) {
    const value = e.detail.value;
    setNewPasswordRepeat(value);
  }

  return (
    <PageWithHeader>
      <IonContent className="ion-padding">
        <h1>{t("Cambiar contraseña")}</h1>
        <p>
          {t(
            "La contraseña debe tener al menos 6 caracteres e incluir una combinación de números, letras y caracteres especiales (!$@%)."
          )}
        </p>
        <p>
          <IonRouterLink routerLink={getPageUrl(ROUTER.TABS.PROFILE, ROUTER.PAGES_IDS.RESTABLECER_CONTRASENA)}>
            {t("¿Has olvidado la contraseña?")}
          </IonRouterLink>
        </p>

        <div className="la-form">
          <FormInput
            inputType={INPUT_TYPES.TEXT}
            label={t("Contraseña actual")}
            onIonInput={handleCurrentPasswordChange}
            type="password"
            value={currentPassword}
          />
          <FormInput
            inputType={INPUT_TYPES.TEXT}
            label={t("Nueva contraseña")}
            onIonInput={handleNewPasswordChange}
            type="password"
            value={newPassword}
          />
          <FormInput
            inputType={INPUT_TYPES.TEXT}
            label={t("Repetir nueva contraseña")}
            onIonInput={handleNewPasswordRepeatChange}
            type="password"
            value={newPasswordRepeat}
          />
          <IonButton className="la-btn" color="primary" size="large">
            {t("Cambiar contraseña")}
          </IonButton>
        </div>
      </IonContent>
    </PageWithHeader>
  );
};

CambiarContraseña.propTypes = {
  currentTabId: PropTypes.string.isRequired,
  setCurrentPageId: PropTypes.func.isRequired
};

export default CambiarContraseña;
