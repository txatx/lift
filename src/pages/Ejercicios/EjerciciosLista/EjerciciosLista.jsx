import { Directory, Encoding, Filesystem } from "@capacitor/filesystem";
import { IonButton, IonContent, IonIcon } from "@ionic/react";
import PropTypes from "prop-types";
import React, { useEffect, useState } from "react";

import { FILESYSTEM, ROUTER } from "app_constants";
import ExerciseOverviewBox from "components/Boxes/ExerciseOverviewBox";
import PageWithHeader from "components/PageWithHeader";
import { getPageUrl } from "utils/router";

const EjerciciosLista = props => {
  const { setCurrentPageId } = props;
  // const [exerciseData, setExerciseData] = useState([]);

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.EJERCICIOS);
  }, []);

  // useEffect(() => {
  //   retrieveExerciseData();
  // }, []);

  // function retrieveExerciseData() {
  //   Filesystem.readFile({
  //     path: FILESYSTEM.EXERCISE_DATA_PATH,
  //     directory: Directory.Documents,
  //     encoding: Encoding.UTF8
  //   }).then(data => {
  //     console.log("data: ", data);
  //     setExerciseData(JSON.parse(data.data));
  //   });
  // }

  const exerciseData = [
    {
      id: 1,
      name: "Pecho máquina",
      icon: "./Icono-chest-machine.png",
      data: [
        {
          mode: "Hipertrofia",
          weight: "75 kg",
          repetitions: "7 rep",
          rest: "120 s"
        },
        {
          mode: "Tonificación",
          weight: "- kg",
          repetitions: "15 rep",
          rest: "90 s"
        }
      ]
    },
    {
      id: 2,
      name: "Tríceps máquina",
      icon: "/Icono-triceps-machine.png",
      data: [
        {
          mode: "Hipertrofia",
          weight: "60 kg",
          repetitions: "7 rep",
          rest: "120 s"
        },
        {
          mode: "Tonificación",
          weight: "- kg",
          repetitions: "15 rep",
          rest: "90 s"
        }
      ]
    },
    {
      id: 3,
      name: "Bíceps barra",
      icon: "./Icono-biceps-barra.png",
      data: [
        {
          mode: "Hipertrofia",
          weight: "- kg",
          repetitions: "7 rep",
          rest: "120 s"
        },
        {
          mode: "Tonificación",
          weight: "7.5 kg",
          repetitions: "15 rep",
          rest: "90 s"
        }
      ]
    },
    {
      id: 4,
      name: "Cuadriceps máquina",
      icon: "./Front.png",
      data: [
        {
          mode: "Hipertrofia",
          weight: "- kg",
          repetitions: "7 rep",
          rest: "120 s"
        },
        {
          mode: "Tonificación",
          weight: "20 kg",
          repetitions: "15 rep",
          rest: "90 s"
        }
      ]
    }
  ];

  async function handleClick() {
    Filesystem.mkdir({
      path: FILESYSTEM.ROOT_DIRECTORY,
      directory: Directory.Documents,
      recursive: true
    }).then(() => {
      Filesystem.writeFile({
        path: FILESYSTEM.EXERCISE_DATA_PATH,
        data: JSON.stringify(exerciseData),
        directory: Directory.Documents,
        encoding: Encoding.UTF8
      });
    });
  }

  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        {exerciseData.map((exercise, index) => (
          <ExerciseOverviewBox key={index} data={exercise.data} icon={exercise.icon} name={exercise.name} />
        ))}
        {/* <IonButton onClick={handleClick}>Guardar</IonButton> */}
        <IonButton
          className="la-btn"
          color="primary"
          routerLink={getPageUrl(ROUTER.TABS.EJERCICIOS, ROUTER.PAGES_IDS.EDITAR_EJERCICIO)}
        >
          Nuevo ejercicio
        </IonButton>
      </IonContent>
    </PageWithHeader>
  );
};

EjerciciosLista.propTypes = {
  setCurrentPageId: PropTypes.func.isRequired
};

export default EjerciciosLista;
