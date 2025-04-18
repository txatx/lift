import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { IonButton, IonContent, IonModal, IonText } from "@ionic/react";
import PropTypes from "prop-types";
import { useRef, useState } from "react";

import ActionsMenu from "components/ActionsMenu";
import FormInput, { INPUT_TYPES } from "components/FormInput";
import PageTitle from "components/PageTitle";
import PageWithHeader from "components/PageWithHeader";
import DatePicker from "components/Pickers/DatePicker";
import SectionTitle from "components/SectionTitle";
import Tabs from "components/Tabs";
import { formatDate } from "utils/dates";
import { addResultsHistoryEntry } from "utils/filesystem";

import ResultadosProgressGraph from "./ResultadosProgressGraph";

const Resultados = props => {
  const addWeightModalRef = useRef(null);
  const [dateComponents, setDateComponents] = useState({});
  const [weight, setWeight] = useState(null);

  function handleAddWeightClick() {
    addWeightModalRef.current.present();
  }

  function handleDateChange(date) {
    setDateComponents(date);
  }

  function handleWeightChange(ev) {
    const value = Number(ev.target.value);
    setWeight(value);
  }

  function handleAddWeight() {
    addWeightModalRef.current.dismiss();
    addResultsHistoryEntry({
      date: new Date(dateComponents.year, dateComponents.month - 1, dateComponents.day),
      weight
    });
  }

  const menuOptions = [
    {
      label: "Añadir peso",
      color: "primary",
      icon: faPlus,
      onClick: handleAddWeightClick
    }
  ];

  const isAcceptButonDisabled = !dateComponents.day || !dateComponents.month || !dateComponents.year || !weight;

  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        <PageTitle label="Resultados" />
        <div className="la-resultados-overview-box">
          <div className="la-resultados-overview-header">
            <IonText>Peso</IonText>
            <ActionsMenu color="white" options={menuOptions} />
          </div>
          <div className="la-resultados-overview-content">
            <ResultadosProgressGraph />
          </div>
        </div>
        <IonModal ref={addWeightModalRef} className="la-enter-data-modal">
          <div className="la-enter-data-modal-content">
            <IonText className="mb-2">Añadir peso</IonText>
            <div className="la-form">
              <DatePicker
                dateSelectors={[
                  DatePicker.DateSelectors.DAY,
                  DatePicker.DateSelectors.MONTH,
                  DatePicker.DateSelectors.YEAR
                ]}
                day={dateComponents.day}
                label="Fecha"
                month={dateComponents.month}
                onChange={handleDateChange}
                variant={DatePicker.Variants.FIELD}
                year={dateComponents.year}
              />
              <FormInput
                inputType={INPUT_TYPES.TEXT}
                label="Peso"
                onIonInput={handleWeightChange}
                placeholder="0.0"
                type="number"
                units="kg"
              />
            </div>
            <div className="mt-2 la-flex la-flex-row la-flex-gap la-justify-content-space-between">
              <IonButton
                className="la-btn la-flex-grow"
                color="white"
                fill="clear"
                onClick={() => {
                  addWeightModalRef.current.dismiss();
                }}
              >
                Cancelar
              </IonButton>
              <IonButton className="la-btn la-flex-grow" disabled={isAcceptButonDisabled} onClick={handleAddWeight}>
                Aceptar
              </IonButton>
            </div>
          </div>
        </IonModal>
      </IonContent>
      <Tabs />
    </PageWithHeader>
  );
};

Resultados.propTypes = {};

export default Resultados;
