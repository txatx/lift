import { IonButton, IonContent, IonModal, IonText } from "@ionic/react";
import { Health } from "capacitor-health";
import { useEffect, useRef, useState } from "react";

import PageTitle from "components/PageTitle";
import PageWithHeader from "components/PageWithHeader";
import DatePicker from "components/Pickers/DatePicker";
import { getHealthConnectData, updateHealthConnectData } from "utils/filesystem";
import { formatDate } from "utils/formatters";
import { getLatestDataDate } from "utils/healthConnectStats";
import { useToast } from "utils/toasts";

const DatosSalud = props => {
  const { showSuccessToast, showErrorToast } = useToast();
  const [dateComponents, setDateComponents] = useState({
    day: new Date().getDate(),
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear() - 1
  });
  const [healthConnectData, setHealthConnectData] = useState([]);
  const syncDataModalRef = useRef(null);

  useEffect(() => {
    fetchHealthConnectData();
  }, []);

  function fetchHealthConnectData() {
    getHealthConnectData().then(data => {
      setHealthConnectData(data);
    });
  }

  function handleRequestPermissions() {
    Health.isHealthAvailable().then(resultAvailability => {
      if (resultAvailability.available) {
        Health.checkHealthPermissions({
          permissions: [
            "READ_STEPS",
            "READ_WORKOUTS",
            "READ_CALORIES",
            "READ_DISTANCE",
            "READ_HEART_RATE",
            "READ_HEALTH_DATA_HISTORY"
          ]
        }).then(resultCheck => {
          const permissionsToRequest = [];
          Object.entries(resultCheck.permissions).forEach(([key, value]) => {
            if (value === false) {
              permissionsToRequest.push(key);
            }
          });

          if (permissionsToRequest.length > 0) {
            Health.requestHealthPermissions({
              permissions: permissionsToRequest
            }).then(result => {
              const deniedPermissions = [];
              Object.entries(result.permissions).forEach(([key, value]) => {
                if (value === false) {
                  deniedPermissions.push(key);
                }
              });
              if (deniedPermissions.length > 0) {
                showErrorToast(`Permissions denied: ${deniedPermissions.join(", ")}`);
              } else {
                showSuccessToast("All requested permissions granted");
              }
            });
          } else {
            showSuccessToast("All permissions already granted");
          }
        });
      }
    });
  }

  function handleSyncDataClick() {
    syncDataModalRef.current.present();
  }

  function handleDateChange(date) {
    setDateComponents(date);
  }

  function handleSyncData() {
    syncDataModalRef.current.dismiss();

    const startDate = new Date(dateComponents.year, dateComponents.month - 1, dateComponents.day).toISOString();
    const endDate = new Date().toISOString();
    Health.isHealthAvailable().then(resultAvailability => {
      if (resultAvailability.available) {
        Health.queryWorkouts({
          startDate,
          endDate,
          includeHeartRate: true
        })
          .then(result => {
            return updateHealthConnectData(result.workouts).then(() => {
              showSuccessToast("Data synchronized successfully");
              fetchHealthConnectData();
            });
          })
          .catch(err => {
            showErrorToast("Error synchronizing data");
            console.error(err);
          });
      }
    });
  }

  const isAcceptButtonDisabled = !dateComponents.day || !dateComponents.month || !dateComponents.year;

  const lastDataDate = getLatestDataDate(healthConnectData);

  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        <PageTitle label="Datos de HealthConnect" />
        <p className="la-text-white">Fecha del último registro: {formatDate(lastDataDate)}</p>
        <IonButton className="la-btn" color="primary" onClick={handleRequestPermissions}>
          Solicitar permisos de HealthConnect
        </IonButton>
        <IonButton className="la-btn" color="primary" onClick={handleSyncDataClick}>
          Sincronizar datos de HealthConnect
        </IonButton>
        <IonModal ref={syncDataModalRef} className="la-enter-data-modal">
          <div className="la-enter-data-modal-content">
            <IonText className="mb-2">Sincronizar datos</IonText>
            <div className="la-form">
              <DatePicker
                dateSelectors={[
                  DatePicker.DateSelectors.DAY,
                  DatePicker.DateSelectors.MONTH,
                  DatePicker.DateSelectors.YEAR
                ]}
                day={dateComponents.day}
                label="Recuperar datos desde"
                month={dateComponents.month}
                onChange={handleDateChange}
                variant={DatePicker.Variants.FIELD}
                year={dateComponents.year}
              />
            </div>
            <div className="mt-2 la-flex la-flex-row la-flex-gap la-justify-content-space-between">
              <IonButton
                className="la-btn la-flex-grow"
                color="white"
                fill="clear"
                onClick={() => {
                  syncDataModalRef.current.dismiss();
                }}
              >
                Cancelar
              </IonButton>
              <IonButton className="la-btn la-flex-grow" disabled={isAcceptButtonDisabled} onClick={handleSyncData}>
                Aceptar
              </IonButton>
            </div>
          </div>
        </IonModal>
      </IonContent>
    </PageWithHeader>
  );
};

DatosSalud.propTypes = {};

export default DatosSalud;
