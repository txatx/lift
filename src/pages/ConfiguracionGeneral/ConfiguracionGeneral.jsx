import { IonButton, IonContent, IonLabel, IonToggle, useIonRouter, useIonViewWillEnter } from "@ionic/react";
import PropTypes from "prop-types";
import { useState } from "react";

import { EXERCISES, GENERAL_CONFIGURATION } from "app_constants";
import FormInput from "components/FormInput";
import PageTitle from "components/PageTitle";
import PageWithHeader from "components/PageWithHeader";
import SectionTitle from "components/SectionTitle";
import { getGeneralConfiguration, writeGeneralConfiguration } from "utils/filesystem";
import { useToast } from "utils/toasts";

const ConfiguracionGeneral = props => {
  const { showSuccessToast, showErrorToast } = useToast();
  const ionRouter = useIonRouter();
  const [generalConfigurationData, setGeneralConfigurationData] = useState({});

  useIonViewWillEnter(() => {
    getGeneralConfiguration()
      .then(generalConfiguration => {
        setGeneralConfigurationData(generalConfiguration);
      })
      .catch(err => {
        console.error("Error al obtener la configuración general", err);
      });
  });

  function handleFieldChange(parameter, value) {
    setGeneralConfigurationData(prevState => ({
      ...prevState,
      [parameter]: value
    }));
  }

  function handleSaveClick() {
    writeGeneralConfiguration(generalConfigurationData)
      .then(() => {
        showSuccessToast("Configuración guardada correctamente");
        ionRouter.goBack();
      })
      .catch(err => {
        console.error("Error al guardar la configuración general", err);
        showErrorToast("Error al guardar la configuración general");
      });
  }

  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        <PageTitle label="Configuración general" />
        <div className="la-general-configuration-container">
          <SectionTitle label="Preferencias" />
          <div className="la-general-configuration-parameter">
            <IonLabel>Vibración</IonLabel>
            <IonToggle
              checked={generalConfigurationData?.[GENERAL_CONFIGURATION.PARAMETERS.VIBRATION_ENABLED]}
              onIonChange={ev =>
                handleFieldChange(GENERAL_CONFIGURATION.PARAMETERS.VIBRATION_ENABLED, ev.detail.checked)
              }
            />
          </div>
          <div className="la-general-configuration-parameter">
            <IonLabel>Sonido</IonLabel>
            <IonToggle
              checked={generalConfigurationData?.[GENERAL_CONFIGURATION.PARAMETERS.SOUND_ENABLED]}
              onIonChange={ev => handleFieldChange(GENERAL_CONFIGURATION.PARAMETERS.SOUND_ENABLED, ev.detail.checked)}
            />
          </div>
          <div className="la-general-configuration-parameter">
            <IonLabel>Tiempo de descanso inteligente</IonLabel>
            <IonToggle
              checked={generalConfigurationData?.[GENERAL_CONFIGURATION.PARAMETERS.SMART_REST_TIME]}
              onIonChange={ev => handleFieldChange(GENERAL_CONFIGURATION.PARAMETERS.SMART_REST_TIME, ev.detail.checked)}
            />
          </div>
          <div className="la-general-configuration-parameter">
            <IonLabel>Mostrar tiempo de serie</IonLabel>
            <IonToggle
              checked={generalConfigurationData?.[GENERAL_CONFIGURATION.PARAMETERS.SHOW_SET_TIME]}
              onIonChange={ev => handleFieldChange(GENERAL_CONFIGURATION.PARAMETERS.SHOW_SET_TIME, ev.detail.checked)}
            />
          </div>
        </div>
        <div className="la-general-configuration-container">
          <SectionTitle label="Valores por defecto generales" />
          <div className="la-general-configuration-parameter la-form">
            <IonLabel>Tiempo de preparación</IonLabel>
            <FormInput
              inputType={FormInput.InputTypes.TEXT}
              onIonInput={ev => handleFieldChange(GENERAL_CONFIGURATION.PARAMETERS.PREPARATION_TIME, ev.target.value)}
              type="number"
              units={EXERCISES.EXERCISE_FIELDS_UNITS[EXERCISES.EXERCISE_FIELDS.REST]}
              value={generalConfigurationData?.[GENERAL_CONFIGURATION.PARAMETERS.PREPARATION_TIME]}
            />
          </div>
          <div className="la-general-configuration-parameter la-form">
            <IonLabel>Tiempo de cambio</IonLabel>
            <FormInput
              inputType={FormInput.InputTypes.TEXT}
              onIonInput={ev => handleFieldChange(GENERAL_CONFIGURATION.PARAMETERS.CHANGE_TIME, ev.target.value)}
              type="number"
              units={EXERCISES.EXERCISE_FIELDS_UNITS[EXERCISES.EXERCISE_FIELDS.REST]}
              value={generalConfigurationData?.[GENERAL_CONFIGURATION.PARAMETERS.CHANGE_TIME]}
            />
          </div>
        </div>
        <div className="la-general-configuration-container">
          <SectionTitle label="Valores por defecto hipertrofia" />
          <div className="la-general-configuration-parameter la-form">
            <IonLabel>Repeticiones</IonLabel>
            <FormInput
              inputType={FormInput.InputTypes.TEXT}
              onIonInput={ev => handleFieldChange(GENERAL_CONFIGURATION.PARAMETERS.HIPERTROPHY_REPS, ev.target.value)}
              type="number"
              value={generalConfigurationData?.[GENERAL_CONFIGURATION.PARAMETERS.HIPERTROPHY_REPS]}
            />
          </div>
          <div className="la-general-configuration-parameter la-form">
            <IonLabel>Series</IonLabel>
            <FormInput
              inputType={FormInput.InputTypes.TEXT}
              onIonInput={ev => handleFieldChange(GENERAL_CONFIGURATION.PARAMETERS.HIPERTROPHY_SETS, ev.target.value)}
              type="number"
              value={generalConfigurationData?.[GENERAL_CONFIGURATION.PARAMETERS.HIPERTROPHY_SETS]}
            />
          </div>
          <div className="la-general-configuration-parameter la-form">
            <IonLabel>Tiempo de serie</IonLabel>
            <FormInput
              inputType={FormInput.InputTypes.TEXT}
              onIonInput={ev =>
                handleFieldChange(GENERAL_CONFIGURATION.PARAMETERS.HIPERTROPHY_SERIES_TIME, ev.target.value)
              }
              type="number"
              units={EXERCISES.EXERCISE_FIELDS_UNITS[EXERCISES.EXERCISE_FIELDS.SERIES_TIME]}
              value={generalConfigurationData?.[GENERAL_CONFIGURATION.PARAMETERS.HIPERTROPHY_SERIES_TIME]}
            />
          </div>
          <div className="la-general-configuration-parameter la-form">
            <IonLabel>Tiempo de descanso</IonLabel>
            <FormInput
              inputType={FormInput.InputTypes.TEXT}
              onIonInput={ev =>
                handleFieldChange(GENERAL_CONFIGURATION.PARAMETERS.HIPERTROPHY_REST_TIME, ev.target.value)
              }
              type="number"
              units={EXERCISES.EXERCISE_FIELDS_UNITS[EXERCISES.EXERCISE_FIELDS.REST]}
              value={generalConfigurationData?.[GENERAL_CONFIGURATION.PARAMETERS.HIPERTROPHY_REST_TIME]}
            />
          </div>
        </div>
        <div className="la-general-configuration-container">
          <SectionTitle label="Valores por defecto tonificación" />
          <div className="la-general-configuration-parameter la-form">
            <IonLabel>Repeticiones</IonLabel>
            <FormInput
              inputType={FormInput.InputTypes.TEXT}
              onIonInput={ev => handleFieldChange(GENERAL_CONFIGURATION.PARAMETERS.TONIFICATION_REPS, ev.target.value)}
              type="number"
              value={generalConfigurationData?.[GENERAL_CONFIGURATION.PARAMETERS.TONIFICATION_REPS]}
            />
          </div>
          <div className="la-general-configuration-parameter la-form">
            <IonLabel>Series</IonLabel>
            <FormInput
              inputType={FormInput.InputTypes.TEXT}
              onIonInput={ev => handleFieldChange(GENERAL_CONFIGURATION.PARAMETERS.TONIFICATION_SETS, ev.target.value)}
              type="number"
              value={generalConfigurationData?.[GENERAL_CONFIGURATION.PARAMETERS.TONIFICATION_SETS]}
            />
          </div>
          <div className="la-general-configuration-parameter la-form">
            <IonLabel>Tiempo de serie</IonLabel>
            <FormInput
              inputType={FormInput.InputTypes.TEXT}
              onIonInput={ev =>
                handleFieldChange(GENERAL_CONFIGURATION.PARAMETERS.TONIFICATION_SERIES_TIME, ev.target.value)
              }
              type="number"
              units={EXERCISES.EXERCISE_FIELDS_UNITS[EXERCISES.EXERCISE_FIELDS.SERIES_TIME]}
              value={generalConfigurationData?.[GENERAL_CONFIGURATION.PARAMETERS.TONIFICATION_SERIES_TIME]}
            />
          </div>
          <div className="la-general-configuration-parameter la-form">
            <IonLabel>Tiempo de descanso</IonLabel>
            <FormInput
              inputType={FormInput.InputTypes.TEXT}
              onIonInput={ev =>
                handleFieldChange(GENERAL_CONFIGURATION.PARAMETERS.TONIFICATION_REST_TIME, ev.target.value)
              }
              type="number"
              units={EXERCISES.EXERCISE_FIELDS_UNITS[EXERCISES.EXERCISE_FIELDS.REST]}
              value={generalConfigurationData?.[GENERAL_CONFIGURATION.PARAMETERS.TONIFICATION_REST_TIME]}
            />
          </div>
        </div>
        <IonButton className="la-btn" onClick={handleSaveClick}>
          Guardar
        </IonButton>
      </IonContent>
    </PageWithHeader>
  );
};

ConfiguracionGeneral.propTypes = {};

export default ConfiguracionGeneral;
