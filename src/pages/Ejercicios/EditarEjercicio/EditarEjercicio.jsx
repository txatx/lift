import {
  IonAccordion,
  IonAccordionGroup,
  IonButton,
  IonContent,
  IonItem,
  IonLabel,
  useIonRouter,
  useIonViewWillEnter
} from "@ionic/react";
import { trashOutline } from "ionicons/icons";
import _isEqual from "lodash/isEqual";
import PropTypes from "prop-types";
import { useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";

import { EXERCISES, ROUTER } from "app_constants";
import { DYNAMIC_PARAMETERS } from "app_constants/router";
import Biselect from "components/Biselect";
import ConfirmationModal from "components/ConfirmationModal";
import FormInput, { INPUT_TYPES } from "components/FormInput";
import IconSelector from "components/IconSelector";
import PageWithHeader from "components/PageWithHeader";
import {
  addNewExerciseData,
  addNewExerciseHistoryEntry,
  deleteExerciseData,
  getExerciseData,
  getExerciseHistoryLastEntry,
  updateExerciseData
} from "utils/filesystem";
import { getPageUrl } from "utils/router";
import { useToast } from "utils/toasts";

const EditarEjercicio = props => {
  const { match } = props;
  const ionRouter = useIonRouter();
  const { showErrorToast, showSuccessToast } = useToast();
  const [exerciseData, setExerciseData] = useState({});
  const [exerciseHistoryLastEntry, setExerciseHistoryLastEntry] = useState({});
  const [exerciseHistoryEntryData, setExerciseHistoryEntryData] = useState({});
  const confirmationModalRef = useRef(null);

  const exerciseId = match.params[DYNAMIC_PARAMETERS.ID_EJERCICIO];
  const isNewExercise = exerciseId === "new";

  const hipertrofiaData = exerciseHistoryEntryData[EXERCISES.EXERCISE_MODES.HIPERTROFIA] || {};
  const tonificacionData = exerciseHistoryEntryData[EXERCISES.EXERCISE_MODES.TONIFICACION] || {};

  const muscleGroupOptions = Object.keys(EXERCISES.MUSCLE_GROUPS).map(key => ({
    id: EXERCISES.MUSCLE_GROUPS[key],
    icon: EXERCISES.MUSCLE_GROUPS_ICON_PATHS[EXERCISES.MUSCLE_GROUPS[key]]
  }));

  useIonViewWillEnter(() => {
    fetchData();
  });

  function fetchData() {
    getExerciseData(exerciseId)
      .then(exercisesData => {
        setExerciseData(exercisesData);

        return getExerciseHistoryLastEntry(exerciseId);
      })
      .then(exerciseHistoryEntry => {
        if (isNewExercise) {
          setExerciseHistoryLastEntry({});
          setExerciseHistoryEntryData(EXERCISES.EXERCISE_HISTORY_ENTRY_DATA_DEFAULT_VALUES);
        } else {
          setExerciseHistoryLastEntry(exerciseHistoryEntry);
          setExerciseHistoryEntryData(exerciseHistoryEntry.data ?? {});
        }
      })
      .catch(error => {
        console.error("Error al recuperar los datos del ejercicio: ", error);
        showErrorToast("Error al recuperar los datos del ejercicio");
      });
  }

  function handleNameChange(ev) {
    const value = ev.target.value;
    setExerciseData(prevData => ({
      ...prevData,
      name: value
    }));
  }

  function handleMuscleGroupChange(option) {
    setExerciseData(prevData => ({
      ...prevData,
      muscleGroup: option.id
    }));
  }

  function handleDataFieldChange(field, value) {
    const mode = field.split(".")[0];
    const fieldName = field.split(".")[1];

    const newHistoryEntryData = {
      ...exerciseHistoryEntryData,
      [mode]: {
        ...exerciseHistoryEntryData[mode],
        [fieldName]: value
      }
    };

    setExerciseHistoryEntryData(newHistoryEntryData);
  }

  function handleSaveClick() {
    const newExerciseId = isNewExercise ? uuidv4() : exerciseId;
    const newExerciseData = {
      id: newExerciseId,
      createdDate: isNewExercise ? new Date().toISOString() : exerciseData.createdDate,
      modifiedDate: new Date().toISOString(),
      name: exerciseData.name,
      muscleGroup: exerciseData.muscleGroup
    };

    const newHistoryEntry = {
      date: new Date().toISOString(),
      data: exerciseHistoryEntryData
    };

    const isHistoryEntryDataChanged = !_isEqual(newHistoryEntry.data, exerciseHistoryLastEntry.data);
    if (isHistoryEntryDataChanged) {
      addNewExerciseHistoryEntry(exerciseId, newHistoryEntry);
    }

    let saveExercisePromise;
    if (isNewExercise) {
      saveExercisePromise = addNewExerciseData(newExerciseData);
    } else {
      saveExercisePromise = updateExerciseData(exerciseId, newExerciseData);
    }

    saveExercisePromise
      .then(() => isHistoryEntryDataChanged && addNewExerciseHistoryEntry(newExerciseId, newHistoryEntry))
      .catch(err => {
        console.error("Error al guardar el ejercicio: ", err);
        showErrorToast("Error al guardar el ejercicio");
      })
      .then(() => {
        showSuccessToast("Ejercicio guardado correctamente");
        ionRouter.push(getPageUrl(ROUTER.TABS.EJERCICIOS, ROUTER.PAGES_IDS.EJERCICIOS));
      });
  }

  function handleDeleteClick() {
    confirmationModalRef.current.present();
  }

  function handleDeleteConfirmationClick() {
    confirmationModalRef.current.dismiss();
    deleteExerciseData(exerciseId)
      .then(() => {
        showSuccessToast("Ejercicio eliminado correctamente");
        ionRouter.push(getPageUrl(ROUTER.TABS.EJERCICIOS, ROUTER.PAGES_IDS.EJERCICIOS));
      })
      .catch(err => {
        console.error("Error deleting exercise data: ", err);
        showErrorToast("Error deleting exercise data");
      });
  }

  const menuOptions = isNewExercise
    ? []
    : [
      {
        label: "Eliminar ejercicio",
        icon: trashOutline,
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

  return (
    <PageWithHeader options={menuOptions}>
      <IonContent className="ion-padding">
        <h1>{isNewExercise ? "Nuevo ejercicio" : "Editar ejercicio"}</h1>
        <div className="la-form">
          <FormInput
            inputType={INPUT_TYPES.TEXT}
            label="Nombre"
            onIonInput={handleNameChange}
            value={exerciseData.name}
          />
          <IconSelector
            label="Grupo muscular"
            onChange={handleMuscleGroupChange}
            options={muscleGroupOptions}
            value={exerciseData.muscleGroup}
          />

          <div className="la-exercise-data">
            <div className="la-exercise-data-label">
              {EXERCISES.EXERCISE_MODES_LABELS[EXERCISES.EXERCISE_MODES.HIPERTROFIA]}
            </div>
            <div className="la-exercise-data-fields">
              <FormInput
                inputType={INPUT_TYPES.TEXT}
                label={EXERCISES.EXERCISE_FIELDS_LABELS[EXERCISES.EXERCISE_FIELDS.WEIGHT]}
                onIonInput={ev =>
                  handleDataFieldChange(
                    `${EXERCISES.EXERCISE_MODES.HIPERTROFIA}.${EXERCISES.EXERCISE_FIELDS.WEIGHT}`,
                    Number(ev.target.value)
                  )
                }
                placeholder="0"
                type="number"
                units={EXERCISES.EXERCISE_FIELDS_UNITS[EXERCISES.EXERCISE_FIELDS.WEIGHT]}
                value={hipertrofiaData?.[EXERCISES.EXERCISE_FIELDS.WEIGHT]}
              />
              <Biselect
                label={EXERCISES.EXERCISE_FIELDS_LABELS[EXERCISES.EXERCISE_FIELDS.LATERALITY]}
                onChange={v =>
                  handleDataFieldChange(
                    `${EXERCISES.EXERCISE_MODES.HIPERTROFIA}.${EXERCISES.EXERCISE_FIELDS.LATERALITY}`,
                    v
                  )
                }
                options={[
                  {
                    value: EXERCISES.EXERCISE_LATERALITY.UNILATERAL,
                    label: EXERCISES.EXERCISE_LATERALITY_LABELS[EXERCISES.EXERCISE_LATERALITY.UNILATERAL]
                  },
                  {
                    value: EXERCISES.EXERCISE_LATERALITY.BILATERAL,
                    label: EXERCISES.EXERCISE_LATERALITY_LABELS[EXERCISES.EXERCISE_LATERALITY.BILATERAL]
                  }
                ]}
                value={hipertrofiaData?.[EXERCISES.EXERCISE_FIELDS.LATERALITY]}
              />
            </div>
            <hr className="la-hr mt-2" />
            <IonAccordionGroup className="la-accordion">
              <IonAccordion>
                <IonItem color="light" slot="header">
                  <IonLabel>Configuración avanzada</IonLabel>
                </IonItem>
                <div className="mt-1 la-grid-2" slot="content">
                  <FormInput
                    inputType={INPUT_TYPES.TEXT}
                    label={EXERCISES.EXERCISE_FIELDS_LABELS[EXERCISES.EXERCISE_FIELDS.REPETITIONS]}
                    onIonInput={ev =>
                      handleDataFieldChange(
                        `${EXERCISES.EXERCISE_MODES.HIPERTROFIA}.${EXERCISES.EXERCISE_FIELDS.REPETITIONS}`,
                        Number(ev.target.value)
                      )
                    }
                    placeholder={
                      EXERCISES.EXERCISE_HISTORY_ENTRY_DATA_DEFAULT_VALUES[EXERCISES.EXERCISE_MODES.HIPERTROFIA][
                        EXERCISES.EXERCISE_FIELDS.REPETITIONS
                      ]
                    }
                    type="number"
                    units={EXERCISES.EXERCISE_FIELDS_UNITS[EXERCISES.EXERCISE_FIELDS.REPETITIONS]}
                    value={hipertrofiaData?.[EXERCISES.EXERCISE_FIELDS.REPETITIONS]}
                  />
                  <FormInput
                    inputType={INPUT_TYPES.TEXT}
                    label={EXERCISES.EXERCISE_FIELDS_LABELS[EXERCISES.EXERCISE_FIELDS.SERIES_TIME]}
                    onIonInput={ev =>
                      handleDataFieldChange(
                        `${EXERCISES.EXERCISE_MODES.HIPERTROFIA}.${EXERCISES.EXERCISE_FIELDS.SERIES_TIME}`,
                        Number(ev.target.value)
                      )
                    }
                    placeholder={
                      EXERCISES.EXERCISE_HISTORY_ENTRY_DATA_DEFAULT_VALUES[EXERCISES.EXERCISE_MODES.HIPERTROFIA][
                        EXERCISES.EXERCISE_FIELDS.SERIES_TIME
                      ]
                    }
                    type="number"
                    units={EXERCISES.EXERCISE_FIELDS_UNITS[EXERCISES.EXERCISE_FIELDS.SERIES_TIME]}
                    value={hipertrofiaData?.[EXERCISES.EXERCISE_FIELDS.SERIES_TIME]}
                  />
                  <FormInput
                    inputType={INPUT_TYPES.TEXT}
                    label={EXERCISES.EXERCISE_FIELDS_LABELS[EXERCISES.EXERCISE_FIELDS.REST]}
                    onIonInput={ev =>
                      handleDataFieldChange(
                        `${EXERCISES.EXERCISE_MODES.HIPERTROFIA}.${EXERCISES.EXERCISE_FIELDS.REST}`,
                        Number(ev.target.value)
                      )
                    }
                    placeholder={
                      EXERCISES.EXERCISE_HISTORY_ENTRY_DATA_DEFAULT_VALUES[EXERCISES.EXERCISE_MODES.HIPERTROFIA][
                        EXERCISES.EXERCISE_FIELDS.REST
                      ]
                    }
                    type="number"
                    units={EXERCISES.EXERCISE_FIELDS_UNITS[EXERCISES.EXERCISE_FIELDS.REST]}
                    value={hipertrofiaData?.[EXERCISES.EXERCISE_FIELDS.REST]}
                  />
                </div>
              </IonAccordion>
            </IonAccordionGroup>
          </div>
          <div className="la-exercise-data">
            <div className="la-exercise-data-label">
              {EXERCISES.EXERCISE_MODES_LABELS[EXERCISES.EXERCISE_MODES.TONIFICACION]}
            </div>
            <div className="la-exercise-data-fields">
              <FormInput
                inputType={INPUT_TYPES.TEXT}
                label={EXERCISES.EXERCISE_FIELDS_LABELS[EXERCISES.EXERCISE_FIELDS.WEIGHT]}
                onIonInput={ev =>
                  handleDataFieldChange(
                    `${EXERCISES.EXERCISE_MODES.TONIFICACION}.${EXERCISES.EXERCISE_FIELDS.WEIGHT}`,
                    Number(ev.target.value)
                  )
                }
                placeholder="0"
                type="number"
                units={EXERCISES.EXERCISE_FIELDS_UNITS[EXERCISES.EXERCISE_FIELDS.WEIGHT]}
                value={tonificacionData?.[EXERCISES.EXERCISE_FIELDS.WEIGHT]}
              />
              <Biselect
                label={EXERCISES.EXERCISE_FIELDS_LABELS[EXERCISES.EXERCISE_FIELDS.LATERALITY]}
                onChange={v =>
                  handleDataFieldChange(
                    `${EXERCISES.EXERCISE_MODES.TONIFICACION}.${EXERCISES.EXERCISE_FIELDS.LATERALITY}`,
                    v
                  )
                }
                options={[
                  {
                    value: EXERCISES.EXERCISE_LATERALITY.UNILATERAL,
                    label: EXERCISES.EXERCISE_LATERALITY_LABELS[EXERCISES.EXERCISE_LATERALITY.UNILATERAL]
                  },
                  {
                    value: EXERCISES.EXERCISE_LATERALITY.BILATERAL,
                    label: EXERCISES.EXERCISE_LATERALITY_LABELS[EXERCISES.EXERCISE_LATERALITY.BILATERAL]
                  }
                ]}
                value={tonificacionData?.[EXERCISES.EXERCISE_FIELDS.LATERALITY]}
              />
            </div>
            <hr className="la-hr mt-2" />
            <IonAccordionGroup className="la-accordion">
              <IonAccordion>
                <IonItem color="light" slot="header">
                  <IonLabel>Configuración avanzada</IonLabel>
                </IonItem>
                <div className="mt-1 la-grid-2" slot="content">
                  <FormInput
                    inputType={INPUT_TYPES.TEXT}
                    label={EXERCISES.EXERCISE_FIELDS_LABELS[EXERCISES.EXERCISE_FIELDS.REPETITIONS]}
                    onIonInput={ev =>
                      handleDataFieldChange(
                        `${EXERCISES.EXERCISE_MODES.TONIFICACION}.${EXERCISES.EXERCISE_FIELDS.REPETITIONS}`,
                        Number(ev.target.value)
                      )
                    }
                    placeholder={
                      EXERCISES.EXERCISE_HISTORY_ENTRY_DATA_DEFAULT_VALUES[EXERCISES.EXERCISE_MODES.TONIFICACION][
                        EXERCISES.EXERCISE_FIELDS.REPETITIONS
                      ]
                    }
                    type="number"
                    units={EXERCISES.EXERCISE_FIELDS_UNITS[EXERCISES.EXERCISE_FIELDS.REPETITIONS]}
                    value={tonificacionData?.[EXERCISES.EXERCISE_FIELDS.REPETITIONS]}
                  />
                  <FormInput
                    inputType={INPUT_TYPES.TEXT}
                    label={EXERCISES.EXERCISE_FIELDS_LABELS[EXERCISES.EXERCISE_FIELDS.SERIES_TIME]}
                    onIonInput={ev =>
                      handleDataFieldChange(
                        `${EXERCISES.EXERCISE_MODES.TONIFICACION}.${EXERCISES.EXERCISE_FIELDS.SERIES_TIME}`,
                        Number(ev.target.value)
                      )
                    }
                    placeholder={
                      EXERCISES.EXERCISE_HISTORY_ENTRY_DATA_DEFAULT_VALUES[EXERCISES.EXERCISE_MODES.TONIFICACION][
                        EXERCISES.EXERCISE_FIELDS.SERIES_TIME
                      ]
                    }
                    type="number"
                    units={EXERCISES.EXERCISE_FIELDS_UNITS[EXERCISES.EXERCISE_FIELDS.SERIES_TIME]}
                    value={tonificacionData?.[EXERCISES.EXERCISE_FIELDS.SERIES_TIME]}
                  />
                  <FormInput
                    inputType={INPUT_TYPES.TEXT}
                    label={EXERCISES.EXERCISE_FIELDS_LABELS[EXERCISES.EXERCISE_FIELDS.REST]}
                    onIonInput={ev =>
                      handleDataFieldChange(
                        `${EXERCISES.EXERCISE_MODES.TONIFICACION}.${EXERCISES.EXERCISE_FIELDS.REST}`,
                        Number(ev.target.value)
                      )
                    }
                    placeholder={
                      EXERCISES.EXERCISE_HISTORY_ENTRY_DATA_DEFAULT_VALUES[EXERCISES.EXERCISE_MODES.TONIFICACION][
                        EXERCISES.EXERCISE_FIELDS.REST
                      ]
                    }
                    type="number"
                    units={EXERCISES.EXERCISE_FIELDS_UNITS[EXERCISES.EXERCISE_FIELDS.REST]}
                    value={tonificacionData?.[EXERCISES.EXERCISE_FIELDS.REST]}
                  />
                </div>
              </IonAccordion>
            </IonAccordionGroup>
          </div>
        </div>
        <IonButton className="la-btn w-100 mt-2" color="primary" onClick={handleSaveClick}>
          Guardar
        </IonButton>
      </IonContent>
      <ConfirmationModal
        ref={confirmationModalRef}
        options={confirmationModalOptions}
        title="¿Estás seguro de eliminar el ejercicio?"
      />
    </PageWithHeader>
  );
};

EditarEjercicio.propTypes = {
  match: PropTypes.object
};

export default EditarEjercicio;
