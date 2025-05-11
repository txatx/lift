import { faTrash } from "@fortawesome/free-solid-svg-icons";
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
import _isEmpty from "lodash/isEmpty";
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
import ParamField from "components/ParamField";
import { getLastExerciseHistoryPointByMode } from "utils/exerciseStats";
import { addNewExercise, deleteExercise, getExercise, getGeneralConfiguration, updateExercise } from "utils/filesystem";
import { getDefaultValue } from "utils/generalConfiguration";
import { getPageUrl } from "utils/router";
import { useToast } from "utils/toasts";

const EditarEjercicio = props => {
  const { match } = props;
  const ionRouter = useIonRouter();
  const { showErrorToast, showSuccessToast } = useToast();
  const [exercise, setExercise] = useState({});
  const [defaultValues, setDefaultValues] = useState({});
  const [hipertrofiaHistoryPoint, setHipertrofiaHistoryPoint] = useState({});
  const [tonificacionHistoryPoint, setTonificacionHistoryPoint] = useState({});
  const confirmationModalRef = useRef(null);

  const exerciseId = match.params[DYNAMIC_PARAMETERS.ID_EJERCICIO];
  const isNewExercise = exerciseId === "new";

  const hipertrofiaConfiguration = exercise?.configuration?.[EXERCISES.MODES.HIPERTROFIA] || {};
  const tonificacionConfiguration = exercise?.configuration?.[EXERCISES.MODES.TONIFICACION] || {};

  const muscleGroupOptions = Object.keys(EXERCISES.MUSCLE_GROUPS).map(key => ({
    id: EXERCISES.MUSCLE_GROUPS[key],
    icon: EXERCISES.MUSCLE_GROUPS_ICON_PATHS[EXERCISES.MUSCLE_GROUPS[key]]
  }));

  useIonViewWillEnter(() => {
    fetchData();
  });

  function fetchData() {
    getGeneralConfiguration()
      .then(generalConfiguration => {
        const data = {
          [EXERCISES.MODES.HIPERTROFIA]: {
            [EXERCISES.FIELDS.REPETITIONS]: getDefaultValue(
              generalConfiguration,
              EXERCISES.MODES.HIPERTROFIA,
              EXERCISES.FIELDS.REPETITIONS
            ),
            [EXERCISES.FIELDS.NUMBER_OF_SETS]: getDefaultValue(
              generalConfiguration,
              EXERCISES.MODES.HIPERTROFIA,
              EXERCISES.FIELDS.NUMBER_OF_SETS
            ),
            [EXERCISES.FIELDS.SET_TIME]: getDefaultValue(
              generalConfiguration,
              EXERCISES.MODES.HIPERTROFIA,
              EXERCISES.FIELDS.SET_TIME
            ),
            [EXERCISES.FIELDS.REST_TIME]: getDefaultValue(
              generalConfiguration,
              EXERCISES.MODES.HIPERTROFIA,
              EXERCISES.FIELDS.REST_TIME
            )
          },
          [EXERCISES.MODES.TONIFICACION]: {
            [EXERCISES.FIELDS.REPETITIONS]: getDefaultValue(
              generalConfiguration,
              EXERCISES.MODES.TONIFICACION,
              EXERCISES.FIELDS.REPETITIONS
            ),
            [EXERCISES.FIELDS.NUMBER_OF_SETS]: getDefaultValue(
              generalConfiguration,
              EXERCISES.MODES.TONIFICACION,
              EXERCISES.FIELDS.NUMBER_OF_SETS
            ),
            [EXERCISES.FIELDS.SET_TIME]: getDefaultValue(
              generalConfiguration,
              EXERCISES.MODES.TONIFICACION,
              EXERCISES.FIELDS.SET_TIME
            ),
            [EXERCISES.FIELDS.REST_TIME]: getDefaultValue(
              generalConfiguration,
              EXERCISES.MODES.TONIFICACION,
              EXERCISES.FIELDS.REST_TIME
            )
          }
        };

        setDefaultValues(data);

        return getExercise(exerciseId);
      })
      .then(data => {
        setExercise(data);
        setHipertrofiaHistoryPoint(getLastExerciseHistoryPointByMode(data.history, EXERCISES.MODES.HIPERTROFIA));
        setTonificacionHistoryPoint(getLastExerciseHistoryPointByMode(data.history, EXERCISES.MODES.TONIFICACION));
      })
      .catch(error => {
        console.error("Error al recuperar los datos del ejercicio: ", error);
        showErrorToast("Error al recuperar los datos del ejercicio");
      });
  }

  function handleNameChange(ev) {
    const value = ev.target.value;
    setExercise(prevData => ({
      ...prevData,
      [EXERCISES.FIELDS.NAME]: value
    }));
  }

  function handleMuscleGroupChange(option) {
    setExercise(prevData => ({
      ...prevData,
      [EXERCISES.FIELDS.MUSCLE_GROUP]: option.id
    }));
  }

  function handleLateralityChange(value) {
    setExercise(prevData => ({
      ...prevData,
      [EXERCISES.FIELDS.LATERALITY]: value
    }));
  }

  function handleHistoryPointChange(mode, field, value) {
    if (mode === EXERCISES.MODES.HIPERTROFIA) {
      setHipertrofiaHistoryPoint(prevData => ({
        ...prevData,
        [field]: value
      }));
    } else {
      setTonificacionHistoryPoint(prevData => ({
        ...prevData,
        [field]: value
      }));
    }
  }

  function handleConfigurationParamChange(mode, field, value) {
    setExercise(prevData => ({
      ...prevData,
      configuration: {
        ...prevData.configuration,
        [mode]: {
          ...prevData.configuration?.[mode],
          [field]: value
        }
      }
    }));
  }

  function getModifiedExerciseHistory() {
    const oldHistory = exercise?.history || [];
    const hipertrofiaLastPoint = getLastExerciseHistoryPointByMode(oldHistory, EXERCISES.MODES.HIPERTROFIA);
    const tonificacionLastPoint = getLastExerciseHistoryPointByMode(oldHistory, EXERCISES.MODES.TONIFICACION);

    const isHipertrofiaHistoryEmpty = _isEmpty(hipertrofiaLastPoint);
    const isTonificacionHistoryEmpty = _isEmpty(tonificacionLastPoint);

    const isNewHipertrofiaPointEmpty = _isEmpty(hipertrofiaHistoryPoint);
    const isNewTonificacionPointEmpty = _isEmpty(tonificacionHistoryPoint);

    const newHistory = [
      ...oldHistory,
      ...isHipertrofiaHistoryEmpty && !isNewHipertrofiaPointEmpty
        ? [
          {
            id: uuidv4(),
            date: new Date().toISOString(),
            mode: EXERCISES.MODES.HIPERTROFIA,
            ...hipertrofiaHistoryPoint
          }
        ]
        : [],
      ...isTonificacionHistoryEmpty && !isNewTonificacionPointEmpty
        ? [
          {
            id: uuidv4(),
            date: new Date().toISOString(),
            mode: EXERCISES.MODES.TONIFICACION,
            ...tonificacionHistoryPoint
          }
        ]
        : []
    ].map(point => {
      if (point.id === hipertrofiaLastPoint.id) {
        return {
          ...point,
          ...hipertrofiaHistoryPoint
        };
      }
      if (point.id === tonificacionLastPoint.id) {
        return {
          ...point,
          ...tonificacionHistoryPoint
        };
      }
      return point;
    });

    return newHistory;
  }

  function handleSaveClick() {
    const newExerciseId = isNewExercise ? uuidv4() : exerciseId;
    const newHistory = getModifiedExerciseHistory();
    const newExercise = {
      id: newExerciseId,
      createdDate: isNewExercise ? new Date().toISOString() : exercise.createdDate,
      modifiedDate: new Date().toISOString(),
      ...exercise,
      history: newHistory
    };

    let saveExercisePromise;
    if (isNewExercise) {
      saveExercisePromise = addNewExercise(newExercise);
    } else {
      saveExercisePromise = updateExercise(exerciseId, newExercise);
    }

    saveExercisePromise
      .catch(err => {
        console.error("Error al guardar el ejercicio: ", err);
        showErrorToast("Error al guardar el ejercicio");
      })
      .then(() => {
        showSuccessToast("Ejercicio guardado correctamente");
        ionRouter.push(getPageUrl(ROUTER.TABS.EJERCICIOS, ROUTER.PAGES_IDS.EJERCICIOS), "back", "pop");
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

  const menuOptions = isNewExercise
    ? []
    : [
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

  return (
    <PageWithHeader options={menuOptions}>
      <IonContent className="ion-padding">
        <h1>{isNewExercise ? "Nuevo ejercicio" : "Editar ejercicio"}</h1>
        <div className="la-form">
          <FormInput
            inputType={INPUT_TYPES.TEXT}
            label="Nombre"
            onIonInput={handleNameChange}
            value={exercise?.[EXERCISES.FIELDS.NAME]}
          />
          <IconSelector
            label="Grupo muscular"
            onChange={handleMuscleGroupChange}
            options={muscleGroupOptions}
            value={exercise?.[EXERCISES.FIELDS.MUSCLE_GROUP]}
          />
          <Biselect
            label={EXERCISES.FIELDS_LABELS[EXERCISES.FIELDS.LATERALITY]}
            onChange={handleLateralityChange}
            options={[
              {
                value: EXERCISES.LATERALITIES.UNILATERAL,
                label: EXERCISES.LATERALITIES_LABELS[EXERCISES.LATERALITIES.UNILATERAL]
              },
              {
                value: EXERCISES.LATERALITIES.BILATERAL,
                label: EXERCISES.LATERALITIES_LABELS[EXERCISES.LATERALITIES.BILATERAL]
              }
            ]}
            value={exercise?.[EXERCISES.FIELDS.LATERALITY]}
          />

          <div className="la-exercise-data">
            <div className="la-exercise-data-label">{EXERCISES.MODES_LABELS[EXERCISES.MODES.HIPERTROFIA]}</div>
            <div className="la-exercise-data-fields">
              <FormInput
                inputType={INPUT_TYPES.TEXT}
                label={EXERCISES.FIELDS_LABELS[EXERCISES.FIELDS.WEIGHT]}
                onIonInput={ev =>
                  handleHistoryPointChange(EXERCISES.MODES.HIPERTROFIA, EXERCISES.FIELDS.WEIGHT, ev.target.value)
                }
                placeholder="0"
                type="number"
                units={EXERCISES.FIELDS_UNITS[EXERCISES.FIELDS.WEIGHT]}
                value={hipertrofiaHistoryPoint?.[EXERCISES.FIELDS.WEIGHT]}
                wrapperClassName="w-100"
              />
            </div>
            <hr className="la-hr mt-2" />
            <IonAccordionGroup className="la-accordion">
              <IonAccordion>
                <IonItem color="light" slot="header">
                  <IonLabel>Configuración avanzada</IonLabel>
                </IonItem>
                <div className="mt-1 la-grid-2" slot="content">
                  <ParamField
                    data={hipertrofiaConfiguration}
                    defaultValues={defaultValues}
                    field={EXERCISES.FIELDS.REPETITIONS}
                    mode={EXERCISES.MODES.HIPERTROFIA}
                    onChange={handleConfigurationParamChange}
                  />
                  <ParamField
                    data={hipertrofiaConfiguration}
                    defaultValues={defaultValues}
                    field={EXERCISES.FIELDS.NUMBER_OF_SETS}
                    mode={EXERCISES.MODES.HIPERTROFIA}
                    onChange={handleConfigurationParamChange}
                  />
                  <ParamField
                    data={hipertrofiaConfiguration}
                    defaultValues={defaultValues}
                    field={EXERCISES.FIELDS.SET_TIME}
                    mode={EXERCISES.MODES.HIPERTROFIA}
                    onChange={handleConfigurationParamChange}
                  />
                  <ParamField
                    data={hipertrofiaConfiguration}
                    defaultValues={defaultValues}
                    field={EXERCISES.FIELDS.REST_TIME}
                    mode={EXERCISES.MODES.HIPERTROFIA}
                    onChange={handleConfigurationParamChange}
                  />
                </div>
              </IonAccordion>
            </IonAccordionGroup>
          </div>
          <div className="la-exercise-data">
            <div className="la-exercise-data-label">{EXERCISES.MODES_LABELS[EXERCISES.MODES.TONIFICACION]}</div>
            <div className="la-exercise-data-fields">
              <FormInput
                inputType={INPUT_TYPES.TEXT}
                label={EXERCISES.FIELDS_LABELS[EXERCISES.FIELDS.WEIGHT]}
                onIonInput={ev =>
                  handleHistoryPointChange(EXERCISES.MODES.TONIFICACION, EXERCISES.FIELDS.WEIGHT, ev.target.value)
                }
                placeholder="0"
                type="number"
                units={EXERCISES.FIELDS_UNITS[EXERCISES.FIELDS.WEIGHT]}
                value={tonificacionHistoryPoint?.[EXERCISES.FIELDS.WEIGHT]}
                wrapperClassName="w-100"
              />
            </div>
            <hr className="la-hr mt-2" />
            <IonAccordionGroup className="la-accordion">
              <IonAccordion>
                <IonItem color="light" slot="header">
                  <IonLabel>Configuración avanzada</IonLabel>
                </IonItem>
                <div className="mt-1 la-grid-2" slot="content">
                  <ParamField
                    data={tonificacionConfiguration}
                    defaultValues={defaultValues}
                    field={EXERCISES.FIELDS.REPETITIONS}
                    mode={EXERCISES.MODES.TONIFICACION}
                    onChange={handleConfigurationParamChange}
                  />
                  <ParamField
                    data={tonificacionConfiguration}
                    defaultValues={defaultValues}
                    field={EXERCISES.FIELDS.NUMBER_OF_SETS}
                    mode={EXERCISES.MODES.TONIFICACION}
                    onChange={handleConfigurationParamChange}
                  />
                  <ParamField
                    data={tonificacionConfiguration}
                    defaultValues={defaultValues}
                    field={EXERCISES.FIELDS.SET_TIME}
                    mode={EXERCISES.MODES.TONIFICACION}
                    onChange={handleConfigurationParamChange}
                  />
                  <ParamField
                    data={tonificacionConfiguration}
                    defaultValues={defaultValues}
                    field={EXERCISES.FIELDS.REST_TIME}
                    mode={EXERCISES.MODES.TONIFICACION}
                    onChange={handleConfigurationParamChange}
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
