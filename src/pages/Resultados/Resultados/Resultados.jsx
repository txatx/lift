import { IonButton, IonContent, IonModal, IonText, useIonViewWillEnter } from "@ionic/react";
import PropTypes from "prop-types";
import { useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";

import FormInput, { INPUT_TYPES } from "components/FormInput";
import PageTitle from "components/PageTitle";
import PageWithHeader from "components/PageWithHeader";
import DatePicker from "components/Pickers/DatePicker";
import SectionTitle from "components/SectionTitle";
import Tabs from "components/Tabs";
import { addResultsHistoryEntry, getResultsHistory, writeResultsHistory } from "utils/filesystem";

import ResultadosIndividualPoints from "./ResultadosIndividualPoints";
import ResultadosProgressGraph from "./ResultadosProgressGraph";
import ResultadosVariationGraph from "./ResultadosVariationGraph";

const Resultados = props => {
  const addWeightModalRef = useRef(null);
  const [dateComponents, setDateComponents] = useState({
    day: new Date().getDate(),
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear()
  });
  const [weight, setWeight] = useState(null);
  const [resultsHistory, setResultsHistory] = useState([]);
  const [selectedPointId, setSelectedPointId] = useState(null);

  useIonViewWillEnter(() => {
    fetchResultsHistory();
  });

  function fetchResultsHistory() {
    getResultsHistory().then(data => {
      setResultsHistory(data);
    });
  }

  function handleAddWeightClick() {
    addWeightModalRef.current.present();
  }

  function handleDateChange(date) {
    setDateComponents(date);
  }

  function handleWeightChange(ev) {
    const value = ev.target.value;
    setWeight(value);
  }

  function handleAddWeight() {
    addWeightModalRef.current.dismiss();
    addResultsHistoryEntry({
      id: uuidv4(),
      date: new Date(dateComponents.year, dateComponents.month - 1, dateComponents.day),
      weight: Number(weight)
    }).then(() => {
      fetchResultsHistory();
    });
  }

  function handleEditPoint(id, data) {
    const updatedResultsHistory = resultsHistory.map(entry => {
      if (entry.id === id) {
        return { ...entry, ...data };
      }
      return entry;
    });
    writeResultsHistory(updatedResultsHistory).then(() => {
      fetchResultsHistory();
    });
  }

  function handleDeletePoint(id) {
    const updatedResultsHistory = resultsHistory.filter(entry => entry.id !== id);
    writeResultsHistory(updatedResultsHistory).then(() => {
      fetchResultsHistory();
    });
  }

  const isAcceptButonDisabled = !dateComponents.day || !dateComponents.month || !dateComponents.year || !weight;

  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        <PageTitle label="Resultados" />
        <div className="la-resultados-overview-box">
          <SectionTitle label="Peso" />
          <div className="la-resultados-overview-content">
            <ResultadosProgressGraph resultsHistory={resultsHistory} selectedPointId={selectedPointId} />
          </div>
        </div>
        <div className="la-resultados-overview-box">
          <div className="la-resultados-overview-content">
            <ResultadosIndividualPoints
              onChange={setSelectedPointId}
              onDeletePoint={handleDeletePoint}
              onEditPoint={handleEditPoint}
              resultsHistory={resultsHistory}
            />
          </div>
        </div>
        <div className="la-resultados-overview-box">
          <SectionTitle label="Variación del peso" />
          <div className="la-resultados-overview-content">
            <ResultadosVariationGraph resultsHistory={resultsHistory} selectedPointId={selectedPointId} />
          </div>
        </div>
        <IonButton className="la-btn" onClick={handleAddWeightClick}>
          Añadir peso
        </IonButton>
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
                value={weight}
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
