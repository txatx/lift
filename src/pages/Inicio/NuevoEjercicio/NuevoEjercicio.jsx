import { Directory, Encoding, Filesystem } from "@capacitor/filesystem";
import { IonButton, IonContent } from "@ionic/react";
import PropTypes from "prop-types";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

import { EXERCISES, FILESYSTEM } from "app_constants";
import FormInput, { INPUT_TYPES } from "components/FormInput";
import IconSelector from "components/IconSelector";
import PageWithHeader from "components/PageWithHeader";

const NuevoEjercicio = props => {
  const [iconSelected, setIconSelected] = useState(null);
  const [name, setName] = useState(null);
  const [exerciseData, setExerciseData] = useState(EXERCISES.EXERCISE_DATA_DEFAULT_VALUES);

  const hipertrofiaData = exerciseData.find(data => data.mode === EXERCISES.EXERCISE_MODES.HIPERTROFIA);
  const tonificacionData = exerciseData.find(data => data.mode === EXERCISES.EXERCISE_MODES.TONIFICACION);

  const iconOptions = [
    {
      id: "chest",
      icon: "./Icono-chest-machine.png"
    },
    {
      id: "triceps",
      icon: "./Icono-triceps-machine.png"
    },
    {
      id: "cuadra",
      icon: "./Icono-cuadra-machine.png"
    },
    {
      id: "biceps",
      icon: "./Icono-biceps-barra.png"
    }
  ];

  function handleIconChange(option) {
    console.log("option: ", option);
    setIconSelected(option.id);
  }

  function handleNameChange(ev) {
    console.log("ev.target.value: ", ev.target.value);
    setName(ev.target.value);
  }

  function handleDataFieldChange(ev, field) {
    const value = Number(ev.target.value);
    const fieldName = field.split(".")[1];
    const fieldType = field.split(".")[0];
    const newExerciseData = exerciseData.map(data => {
      if (data.mode === fieldType) {
        return {
          ...data,
          [fieldName]: value
        };
      }
      return data;
    });
    setExerciseData(newExerciseData);
    console.log("newExerciseData: ", newExerciseData);
  }

  async function handleSaveClick() {
    const newExercise = {
      id: uuidv4(),
      name,
      icon: iconSelected,
      data: [
        {
          mode: EXERCISES.EXERCISE_MODES.HIPERTROFIA,
          weight: hipertrofiaData.weight,
          repetitions: hipertrofiaData.repetitions,
          rest: hipertrofiaData.rest
        },
        {
          mode: EXERCISES.EXERCISE_MODES.TONIFICACION,
          weight: tonificacionData.weight,
          repetitions: tonificacionData.repetitions,
          rest: tonificacionData.rest
        }
      ]
    };

    const exercisesData = await Filesystem.readFile({
      path: FILESYSTEM.EXERCISE_DATA_PATH,
      directory: Directory.Documents,
      encoding: Encoding.UTF8
    });

    const newExerciseData = JSON.parse(exercisesData.data);
    newExerciseData.push(newExercise);

    Filesystem.writeFile({
      path: FILESYSTEM.EXERCISE_DATA_PATH,
      data: JSON.stringify(newExerciseData),
      directory: Directory.Documents,
      encoding: Encoding.UTF8
    });
  }

  return (
    <PageWithHeader>
      <IonContent className="ion-padding">
        <h1>Nuevo ejercicio</h1>
        <div className="la-form">
          <IconSelector label="Icono" onChange={handleIconChange} options={iconOptions} value={iconSelected} />
          <FormInput inputType={INPUT_TYPES.TEXT} label="Nombre" onIonInput={handleNameChange} value={name} />

          <div className="la-exercise-data">
            <div className="la-exercise-data-label">
              {EXERCISES.EXERCISE_MODES_LABELS[EXERCISES.EXERCISE_MODES.HIPERTROFIA]}
            </div>
            <div className="la-exercise-data-fields">
              <FormInput
                inputType={INPUT_TYPES.TEXT}
                label="Peso"
                onIonInput={ev => handleDataFieldChange(ev, EXERCISES.EXERCISE_MODES.HIPERTROFIA + ".weight")}
                type="number"
                units="kg"
                value={hipertrofiaData?.weight}
              />
              <FormInput
                inputType={INPUT_TYPES.TEXT}
                label="Repeticiones"
                onIonInput={ev => handleDataFieldChange(ev, EXERCISES.EXERCISE_MODES.HIPERTROFIA + ".repetitions")}
                type="number"
                units="reps"
                value={hipertrofiaData?.repetitions}
              />
              <FormInput
                inputType={INPUT_TYPES.TEXT}
                label="Descanso"
                onIonInput={ev => handleDataFieldChange(ev, EXERCISES.EXERCISE_MODES.HIPERTROFIA + ".rest")}
                type="number"
                units="s"
                value={hipertrofiaData?.rest}
              />
            </div>
          </div>
          <div className="la-exercise-data">
            <div className="la-exercise-data-label">
              {EXERCISES.EXERCISE_MODES_LABELS[EXERCISES.EXERCISE_MODES.TONIFICACION]}
            </div>
            <div className="la-exercise-data-fields">
              <FormInput
                inputType={INPUT_TYPES.TEXT}
                label="Peso"
                onIonInput={ev => handleDataFieldChange(ev, EXERCISES.EXERCISE_MODES.TONIFICACION + ".weight")}
                type="number"
                units="kg"
                value={tonificacionData?.weight}
              />
              <FormInput
                inputType={INPUT_TYPES.TEXT}
                label="Repeticiones"
                onIonInput={ev => handleDataFieldChange(ev, EXERCISES.EXERCISE_MODES.TONIFICACION + ".repetitions")}
                type="number"
                units="reps"
                value={tonificacionData?.repetitions}
              />
              <FormInput
                inputType={INPUT_TYPES.TEXT}
                label="Descanso"
                onIonInput={ev => handleDataFieldChange(ev, EXERCISES.EXERCISE_MODES.TONIFICACION + ".rest")}
                type="number"
                units="s"
                value={tonificacionData?.rest}
              />
            </div>
          </div>
        </div>
        <IonButton className="la-button la-button-primary w-100 mt-2" onClick={handleSaveClick}>
          Guardar
        </IonButton>
      </IonContent>
    </PageWithHeader>
  );
};

NuevoEjercicio.propTypes = {};

export default NuevoEjercicio;
