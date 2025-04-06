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
import { addNewExerciseData, deleteExerciseData, getExercisesData, updateExerciseData } from "utils/filesystem";
import { getPageUrl } from "utils/router";
import { useToast } from "utils/toasts";

const EditarEjercicio = props => {
  const { match } = props;
  const ionRouter = useIonRouter();
  const { showErrorToast, showSuccessToast } = useToast();
  const [exerciseData, setExerciseData] = useState({ data: EXERCISES.EXERCISE_DATA_DEFAULT_VALUES });
  const confirmationModalRef = useRef(null);

  const idExercise = match.params[DYNAMIC_PARAMETERS.ID_EJERCICIO];
  const isNewExercise = idExercise === "new";

  const hipertrofiaData = exerciseData.data.find(data => data.mode === EXERCISES.EXERCISE_MODES.HIPERTROFIA);
  const tonificacionData = exerciseData.data.find(data => data.mode === EXERCISES.EXERCISE_MODES.TONIFICACION);

  const muscleGroupOptions = Object.keys(EXERCISES.MUSCLE_GROUPS).map(key => ({
    id: EXERCISES.MUSCLE_GROUPS[key],
    icon: EXERCISES.MUSCLE_GROUPS_ICON_PATHS[EXERCISES.MUSCLE_GROUPS[key]]
  }));

  useIonViewWillEnter(() => {
    fetchExerciseData();
  });

  function fetchExerciseData() {
    getExercisesData()
      .then(exercisesData => {
        const selectedExerciseData = exercisesData.find(exercise => exercise.id === idExercise);
        if (selectedExerciseData) {
          setExerciseData(selectedExerciseData);
        } else {
          setExerciseData({ data: EXERCISES.EXERCISE_DATA_DEFAULT_VALUES });
        }
      })
      .catch(error => {
        console.error("Error fetching exercise data: ", error);
        showErrorToast("Error fetching exercise data");
      });
  }

  function handleMuscleGroupChange(option) {
    setExerciseData(prevData => ({
      ...prevData,
      muscleGroup: option.id
    }));
  }

  function handleNameChange(ev) {
    const value = ev.target.value;
    setExerciseData(prevData => ({
      ...prevData,
      name: value
    }));
  }

  function handleDataFieldChange(ev, field) {
    const value = Number(ev.target.value);
    const fieldName = field.split(".")[1];
    const fieldType = field.split(".")[0];
    const newExerciseData = exerciseData.data.map(data => {
      if (data.mode === fieldType) {
        return {
          ...data,
          [fieldName]: value
        };
      }
      return data;
    });

    setExerciseData(prevData => ({
      ...prevData,
      data: newExerciseData
    }));
  }

  function handleLateralityChange(field, value) {
    const fieldName = field.split(".")[1];
    const fieldType = field.split(".")[0];
    const newExerciseData = exerciseData.data.map(data => {
      if (data.mode === fieldType) {
        return {
          ...data,
          [fieldName]: value
        };
      }
      return data;
    });

    setExerciseData(prevData => ({
      ...prevData,
      data: newExerciseData
    }));
  }

  function handleSaveClick() {
    const newExerciseData = {
      id: isNewExercise ? uuidv4() : idExercise,
      createdDate: isNewExercise ? new Date().toISOString() : exerciseData.createdDate,
      modifiedDate: new Date().toISOString(),
      name: exerciseData.name,
      muscleGroup: exerciseData.muscleGroup,
      data: [
        {
          mode: EXERCISES.EXERCISE_MODES.HIPERTROFIA,
          [EXERCISES.EXERCISE_FIELDS.LATERALIRY]: hipertrofiaData?.[EXERCISES.EXERCISE_FIELDS.LATERALIRY],
          [EXERCISES.EXERCISE_FIELDS.WEIGHT]: hipertrofiaData?.[EXERCISES.EXERCISE_FIELDS.WEIGHT],
          [EXERCISES.EXERCISE_FIELDS.REPETITIONS]: hipertrofiaData?.[EXERCISES.EXERCISE_FIELDS.REPETITIONS],
          [EXERCISES.EXERCISE_FIELDS.REST]: hipertrofiaData?.[EXERCISES.EXERCISE_FIELDS.REST]
        },
        {
          mode: EXERCISES.EXERCISE_MODES.TONIFICACION,
          [EXERCISES.EXERCISE_FIELDS.LATERALIRY]: tonificacionData?.[EXERCISES.EXERCISE_FIELDS.LATERALIRY],
          [EXERCISES.EXERCISE_FIELDS.WEIGHT]: tonificacionData?.[EXERCISES.EXERCISE_FIELDS.WEIGHT],
          [EXERCISES.EXERCISE_FIELDS.REPETITIONS]: tonificacionData?.[EXERCISES.EXERCISE_FIELDS.REPETITIONS],
          [EXERCISES.EXERCISE_FIELDS.REST]: tonificacionData?.[EXERCISES.EXERCISE_FIELDS.REST]
        }
      ]
    };

    if (isNewExercise) {
      addNewExerciseData(newExerciseData)
        .then(() => {
          showSuccessToast("Ejercicio guardado correctamente");
          ionRouter.push(getPageUrl(ROUTER.TABS.EJERCICIOS, ROUTER.PAGES_IDS.EJERCICIOS));
        })
        .catch(err => {
          console.error("Error writing exercise data: ", err);
          showErrorToast("Error writing exercise data");
        });
    } else {
      updateExerciseData(idExercise, newExerciseData)
        .then(() => {
          showSuccessToast("Ejercicio guardado correctamente");
          ionRouter.push(getPageUrl(ROUTER.TABS.EJERCICIOS, ROUTER.PAGES_IDS.EJERCICIOS));
        })
        .catch(err => {
          console.error("Error writing exercise data: ", err);
          showErrorToast("Error writing exercise data");
        });
    }
  }

  function handleDeleteClick() {
    confirmationModalRef.current.present();
  }

  function handleDeleteConfirmationClick() {
    confirmationModalRef.current.dismiss();
    deleteExerciseData(idExercise)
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
                    ev,
                    `${EXERCISES.EXERCISE_MODES.HIPERTROFIA}.${EXERCISES.EXERCISE_FIELDS.WEIGHT}`
                  )
                }
                placeholder="0"
                type="number"
                units={EXERCISES.EXERCISE_FIELDS_UNITS[EXERCISES.EXERCISE_FIELDS.WEIGHT]}
                value={hipertrofiaData?.[EXERCISES.EXERCISE_FIELDS.WEIGHT]}
              />
              <Biselect
                label={EXERCISES.EXERCISE_FIELDS_LABELS[EXERCISES.EXERCISE_FIELDS.LATERALIRY]}
                onChange={v =>
                  handleLateralityChange(
                    `${EXERCISES.EXERCISE_MODES.HIPERTROFIA}.${EXERCISES.EXERCISE_FIELDS.LATERALIRY}`,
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
                value={hipertrofiaData?.[EXERCISES.EXERCISE_FIELDS.LATERALIRY]}
              />
            </div>
            <hr className="la-hr mt-2" />
            <IonAccordionGroup className="la-accordion">
              <IonAccordion>
                <IonItem color="light" slot="header">
                  <IonLabel>Configuración avanzada</IonLabel>
                </IonItem>
                <div className="mt-1 la-grid-auto" slot="content">
                  <FormInput
                    inputType={INPUT_TYPES.TEXT}
                    label={EXERCISES.EXERCISE_FIELDS_LABELS[EXERCISES.EXERCISE_FIELDS.REPETITIONS]}
                    onIonInput={ev =>
                      handleDataFieldChange(
                        ev,
                        `${EXERCISES.EXERCISE_MODES.HIPERTROFIA}.${EXERCISES.EXERCISE_FIELDS.REPETITIONS}`
                      )
                    }
                    type="number"
                    units={EXERCISES.EXERCISE_FIELDS_UNITS[EXERCISES.EXERCISE_FIELDS.REPETITIONS]}
                    value={hipertrofiaData?.[EXERCISES.EXERCISE_FIELDS.REPETITIONS]}
                  />
                  <FormInput
                    inputType={INPUT_TYPES.TEXT}
                    label={EXERCISES.EXERCISE_FIELDS_LABELS[EXERCISES.EXERCISE_FIELDS.REST]}
                    onIonInput={ev =>
                      handleDataFieldChange(
                        ev,
                        `${EXERCISES.EXERCISE_MODES.HIPERTROFIA}.${EXERCISES.EXERCISE_FIELDS.REST}`
                      )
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
                    ev,
                    `${EXERCISES.EXERCISE_MODES.TONIFICACION}.${EXERCISES.EXERCISE_FIELDS.WEIGHT}`
                  )
                }
                placeholder="0"
                type="number"
                units={EXERCISES.EXERCISE_FIELDS_UNITS[EXERCISES.EXERCISE_FIELDS.WEIGHT]}
                value={tonificacionData?.[EXERCISES.EXERCISE_FIELDS.WEIGHT]}
              />
              <Biselect
                label={EXERCISES.EXERCISE_FIELDS_LABELS[EXERCISES.EXERCISE_FIELDS.LATERALIRY]}
                onChange={v =>
                  handleLateralityChange(
                    `${EXERCISES.EXERCISE_MODES.TONIFICACION}.${EXERCISES.EXERCISE_FIELDS.LATERALIRY}`,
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
                value={tonificacionData?.[EXERCISES.EXERCISE_FIELDS.LATERALIRY]}
              />
            </div>
            <hr className="la-hr mt-2" />
            <IonAccordionGroup className="la-accordion">
              <IonAccordion>
                <IonItem color="light" slot="header">
                  <IonLabel>Configuración avanzada</IonLabel>
                </IonItem>
                <div className="mt-1 la-grid-auto" slot="content">
                  <FormInput
                    inputType={INPUT_TYPES.TEXT}
                    label={EXERCISES.EXERCISE_FIELDS_LABELS[EXERCISES.EXERCISE_FIELDS.REPETITIONS]}
                    onIonInput={ev =>
                      handleDataFieldChange(
                        ev,
                        `${EXERCISES.EXERCISE_MODES.TONIFICACION}.${EXERCISES.EXERCISE_FIELDS.REPETITIONS}`
                      )
                    }
                    type="number"
                    units={EXERCISES.EXERCISE_FIELDS_UNITS[EXERCISES.EXERCISE_FIELDS.REPETITIONS]}
                    value={tonificacionData?.[EXERCISES.EXERCISE_FIELDS.REPETITIONS]}
                  />
                  <FormInput
                    inputType={INPUT_TYPES.TEXT}
                    label={EXERCISES.EXERCISE_FIELDS_LABELS[EXERCISES.EXERCISE_FIELDS.REST]}
                    onIonInput={ev =>
                      handleDataFieldChange(
                        ev,
                        `${EXERCISES.EXERCISE_MODES.TONIFICACION}.${EXERCISES.EXERCISE_FIELDS.REST}`
                      )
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
