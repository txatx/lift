import {
  faAngleLeft,
  faAngleRight,
  faCaretDown,
  faCaretUp,
  faEquals,
  faPencil,
  faTrash
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IonButton, IonLabel, IonModal, IonText } from "@ionic/react";
import PropTypes from "prop-types";
import { useEffect, useRef, useState } from "react";

import FormInput, { INPUT_TYPES } from "components/FormInput";
import DatePicker from "components/Pickers/DatePicker";
import { formatDate } from "utils/formatters";

const ResultadosIndividualPoints = props => {
  const { resultsHistory = [], onDeletePoint, onEditPoint, onChange } = props;
  const pointOptionsModalRef = useRef(null);
  const editPointModalRef = useRef(null);
  const [selectedPointIndex, setSelectedPointIndex] = useState(0);
  const [dateComponents, setDateComponents] = useState({});
  const [weight, setWeight] = useState(null);

  const orderedResultsHistory = resultsHistory.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  useEffect(() => {
    if (orderedResultsHistory.length > 0) {
      setSelectedPointIndex(orderedResultsHistory.length - 1);
      const selectedPoint = orderedResultsHistory.at(orderedResultsHistory.length - 1);
      const selectedPointId = selectedPoint.id;
      onChange(selectedPointId);
    }
  }, [orderedResultsHistory]);

  function handlePointClick() {
    pointOptionsModalRef.current.present();
  }

  function handleNextPoint() {
    if (selectedPointIndex < orderedResultsHistory.length - 1) {
      setSelectedPointIndex(selectedPointIndex + 1);

      const selectedPoint = orderedResultsHistory.at(selectedPointIndex + 1);
      const selectedPointId = selectedPoint.id;
      onChange(selectedPointId);
    }
  }

  function handlePreviousPoint() {
    if (selectedPointIndex > 0) {
      setSelectedPointIndex(selectedPointIndex - 1);

      const selectedPoint = orderedResultsHistory.at(selectedPointIndex - 1);
      const selectedPointId = selectedPoint.id;
      onChange(selectedPointId);
    }
  }

  function handleDeletePointClick() {
    pointOptionsModalRef.current.dismiss();
    const selectedPoint = orderedResultsHistory.at(selectedPointIndex);
    const selectedPointId = selectedPoint.id;
    onDeletePoint(selectedPointId);
  }

  function handleEditPointClick() {
    pointOptionsModalRef.current.dismiss();
    const selectedPoint = orderedResultsHistory.at(selectedPointIndex);
    const selectedPointDate = new Date(selectedPoint.date);
    const selectedPointWeight = selectedPoint.weight;
    setDateComponents({
      day: selectedPointDate.getDate(),
      month: selectedPointDate.getMonth() + 1,
      year: selectedPointDate.getFullYear()
    });
    setWeight(selectedPointWeight);
    editPointModalRef.current.present();
  }

  function handleDateChange(date) {
    setDateComponents(date);
  }

  function handleWeightChange(ev) {
    const value = ev.target.value;
    setWeight(value);
  }

  function handleEditPoint() {
    const selectedPoint = orderedResultsHistory.at(selectedPointIndex);
    const selectedPointId = selectedPoint.id;
    editPointModalRef.current.dismiss();
    onEditPoint(selectedPointId, {
      date: new Date(dateComponents.year, dateComponents.month - 1, dateComponents.day),
      weight: Number(weight)
    });
  }

  function renderIcon(variation) {
    return variation < 0 ? (
      <FontAwesomeIcon className="la-text-success mr-1" icon={faCaretDown} />
    ) : variation > 0 ? (
      <FontAwesomeIcon className="la-text-danger mr-1" icon={faCaretUp} />
    ) : (
      <FontAwesomeIcon className="la-text-warning mr-1" icon={faEquals} />
    );
  }

  const firstPoint = orderedResultsHistory.at(0);
  const selectedPoint = orderedResultsHistory.at(selectedPointIndex);
  const previousPoint = orderedResultsHistory.at(selectedPointIndex - 1);

  const selectedPointDate = formatDate(new Date(selectedPoint?.date));
  const selectedPointWeight = selectedPoint?.weight.toFixed(1);
  const selectedPointVariation =
    selectedPointIndex === 0 ? 0 : (selectedPoint?.weight - previousPoint?.weight).toFixed(1);
  const selectedPointTotalVariation = (selectedPoint?.weight - firstPoint?.weight).toFixed(1);

  const isPreviousPointButtonDisabled = selectedPointIndex === 0;
  const isNextPointButtonDisabled = selectedPointIndex === orderedResultsHistory.length - 1;

  const isAcceptButonDisabled = !dateComponents.day || !dateComponents.month || !dateComponents.year || !weight;

  return (
    <div className="la-resultados-individual-points">
      <div className="la-resultados-individual-points-header">
        <IonButton
          className="la-btn"
          disabled={isPreviousPointButtonDisabled}
          fill="clear"
          onClick={handlePreviousPoint}
        >
          <FontAwesomeIcon icon={faAngleLeft} />
        </IonButton>
        <IonText onClick={handlePointClick}>{selectedPointDate}</IonText>
        <IonButton className="la-btn" disabled={isNextPointButtonDisabled} fill="clear" onClick={handleNextPoint}>
          <FontAwesomeIcon icon={faAngleRight} />
        </IonButton>
      </div>
      <div className="la-resultados-individual-points-content">
        <div className="la-point-item">
          <IonLabel>Peso</IonLabel>
          <IonText>{selectedPointWeight} kg</IonText>
        </div>
        <div className="la-point-item">
          <IonLabel>Variación</IonLabel>
          <IonText>
            {renderIcon(selectedPointVariation)}
            {Math.abs(selectedPointVariation)} kg
          </IonText>
        </div>
        <div className="la-point-item">
          <IonLabel>Variación total</IonLabel>
          <IonText>
            {renderIcon(selectedPointTotalVariation)}
            {Math.abs(selectedPointTotalVariation)} kg
          </IonText>
        </div>
      </div>
      <IonModal
        ref={pointOptionsModalRef}
        breakpoints={[0, 0.25]}
        className="la-resultados-individual-points-modal"
        initialBreakpoint={0.25}
      >
        <div className="la-resultados-individual-points-modal-content">
          <IonText>Opciones</IonText>
          <IonButton className="la-btn w-100" color="white" fill="outline" onClick={handleEditPointClick}>
            <FontAwesomeIcon className="mr-1" icon={faPencil} />
            Editar
          </IonButton>
          <IonButton className="la-btn w-100" color="danger" fill="outline" onClick={handleDeletePointClick}>
            <FontAwesomeIcon className="mr-1" icon={faTrash} />
            Eliminar
          </IonButton>
        </div>
      </IonModal>
      <IonModal ref={editPointModalRef} className="la-enter-data-modal">
        <div className="la-enter-data-modal-content">
          <IonText className="mb-2">Editar peso</IonText>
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
                editPointModalRef.current.dismiss();
              }}
            >
              Cancelar
            </IonButton>
            <IonButton className="la-btn la-flex-grow" disabled={isAcceptButonDisabled} onClick={handleEditPoint}>
              Aceptar
            </IonButton>
          </div>
        </div>
      </IonModal>
    </div>
  );
};

ResultadosIndividualPoints.propTypes = {
  onChange: PropTypes.func,
  onDeletePoint: PropTypes.func,
  onEditPoint: PropTypes.func,
  resultsHistory: PropTypes.array
};

export default ResultadosIndividualPoints;
