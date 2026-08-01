import { faPencil, faTrash } from "@fortawesome/free-solid-svg-icons";
import { IonButton, IonContent, IonModal, IonText, useIonRouter, useIonViewWillEnter } from "@ionic/react";
import PropTypes from "prop-types";
import { useRef, useState } from "react";
import { generatePath } from "react-router";
import { v4 as uuidv4 } from "uuid";

import { EXERCISES, ROUTER } from "app_constants";
import { DYNAMIC_PARAMETERS } from "app_constants/router";
import Biselect from "components/Biselect";
import ConfirmationModal from "components/ConfirmationModal";
import FormInput, { INPUT_TYPES } from "components/FormInput";
import MuscleGroupIcon from "components/MuscleGroupIcon/MuscleGroupIcon";
import PageWithHeader from "components/PageWithHeader";
import DatePicker from "components/Pickers/DatePicker";
import ProgressGraph from "components/ProgressGraph";
import { addExerciseHistoryPoint, deleteExercise, getExercise, getWorkoutHistory } from "utils/filesystem";
import { getPageUrl } from "utils/router";
import { useToast } from "utils/toasts";

import Overview from "./Overview";

const EjercicioDetalle = props => {
  const { match } = props;
  const { showErrorToast, showSuccessToast } = useToast();
  const ionRouter = useIonRouter();
  const [exercise, setExercise] = useState({});
  const [workoutHistory, setWorkoutHistory] = useState([]);
  const [dateComponents, setDateComponents] = useState({});
  const [mode, setMode] = useState(null);
  const [weight, setWeight] = useState(null);
  const confirmationModalRef = useRef(null);
  const addWeightModalRef = useRef(null);

  const exerciseId = match.params[DYNAMIC_PARAMETERS.ID_EJERCICIO];

  useIonViewWillEnter(() => {
    fetchData();
  });

  function fetchData() {
    getExercise(exerciseId)
      .then(data => {
        setExercise(data);
        return getWorkoutHistory();
      })
      .then(workouts => {
        setWorkoutHistory(workouts);
      })
      .catch(error => {
        console.error("Error fetching exercise data: ", error);
      });
  }

  function handleDeleteClick() {
    confirmationModalRef.current.present();
  }

  function handleDeleteConfirmationClick() {
    confirmationModalRef.current.dismiss();
    deleteExercise(exerciseId)
      .then(() => {
        showSuccessToast("Ejercicio eliminado correctamente");
        ionRouter.push(getPageUrl(ROUTER.TABS.EJERCICIOS, ROUTER.PAGES_IDS.EJERCICIOS));
      })
      .catch(err => {
        console.error("Error deleting exercise data: ", err);
        showErrorToast("Error deleting exercise data");
      });
  }

  function handleAddWeightClick() {
    addWeightModalRef.current.present();
    setDateComponents({
      day: new Date().getDate(),
      month: new Date().getMonth() + 1,
      year: new Date().getFullYear()
    });
  }

  function handleDateChange(date) {
    setDateComponents(date);
  }

  function handleModeChange(value) {
    setMode(value);
  }

  function handleWeightChange(ev) {
    const value = ev.target.value;
    setWeight(value);
  }

  function handleAddWeight() {
    addWeightModalRef.current.dismiss();
    const newWeight = {
      id: uuidv4(),
      date: new Date(dateComponents.year, dateComponents.month - 1, dateComponents.day).toISOString(),
      mode,
      [EXERCISES.FIELDS.WEIGHT]: weight
    };

    addExerciseHistoryPoint(exerciseId, newWeight)
      .then(() => {
        showSuccessToast("Peso añadido correctamente");
        fetchData();
      })
      .catch(err => {
        console.error("Error adding weight: ", err);
        showErrorToast("Error adding weight");
      });
  }

  const menuOptions = [
    {
      label: "Editar ejercicio",
      icon: faPencil,
      onClick: () => {
        ionRouter.push(
          generatePath(getPageUrl(ROUTER.TABS.EJERCICIOS, ROUTER.PAGES_IDS.EDITAR_EJERCICIO), {
            [DYNAMIC_PARAMETERS.ID_EJERCICIO]: exerciseId
          })
        );
      }
    },
    {
      label: "Eliminar ejercicio",
      icon: faTrash,
      color: "danger",
      onClick: handleDeleteClick
    }
  ];

  const confirmationModalOptions = [
    {
      label: "Cancelar",
      onClick: () => {
        confirmationModalRef.current.dismiss();
      }
    },
    {
      label: "Eliminar",
      color: "danger",
      onClick: handleDeleteConfirmationClick
    }
  ];

  const isAcceptButonDisabled =
    !dateComponents.day || !dateComponents.month || !dateComponents.year || !mode || !weight;

  return (
    <PageWithHeader options={menuOptions}>
      <IonContent className="la-inicio ion-padding">
        <div className="la-page-title">
          <MuscleGroupIcon muscleGroup={exercise[EXERCISES.FIELDS.MUSCLE_GROUP]} />
          {exercise[EXERCISES.FIELDS.NAME]}
        </div>
        <Overview exerciseHistory={exercise.history} exerciseId={exerciseId} workoutHistory={workoutHistory} />
        <div className="la-resultados-overview-box">
          <ProgressGraph exerciseHistory={exercise.history} />
        </div>

        <IonButton className="la-btn" color="primary" onClick={handleAddWeightClick}>
          Añadir peso
        </IonButton>
      </IonContent>
      <ConfirmationModal
        ref={confirmationModalRef}
        options={confirmationModalOptions}
        title="¿Estás seguro de eliminar el ejercicio?"
      />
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
            <Biselect
              label="Modo"
              onChange={handleModeChange}
              options={[
                {
                  value: EXERCISES.MODES.HIPERTROFIA,
                  label: EXERCISES.MODES_LABELS[EXERCISES.MODES.HIPERTROFIA]
                },
                {
                  value: EXERCISES.MODES.TONIFICACION,
                  label: EXERCISES.MODES_LABELS[EXERCISES.MODES.TONIFICACION]
                }
              ]}
              value={mode}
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
    </PageWithHeader>
  );
};

EjercicioDetalle.propTypes = {
  match: PropTypes.object
};

export default EjercicioDetalle;
