import { IonContent, IonIcon } from "@ionic/react";
import PropTypes from "prop-types";
import React, { useEffect } from "react";

import { ROUTER } from "app_constants";
import ExerciseOverviewBox from "components/Boxes/ExerciseOverviewBox";
import PageWithHeader from "components/PageWithHeader";
import { getPageUrl } from "utils/router";

const Inicio = props => {
  const { setCurrentPageId } = props;

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.INICIO);
  }, []);

  const exerciseData = [
    {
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
      name: "Cuadriceps máquina",
      icon: "./Icono-cuadra-machine.png",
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

  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        {exerciseData.map((exercise, index) => (
          <ExerciseOverviewBox key={index} data={exercise.data} icon={exercise.icon} name={exercise.name} />
        ))}
      </IonContent>
    </PageWithHeader>
  );
};

Inicio.propTypes = {
  setCurrentPageId: PropTypes.func.isRequired
};

export default Inicio;
