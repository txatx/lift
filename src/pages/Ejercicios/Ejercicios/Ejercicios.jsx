import { IonButton, IonContent, useIonViewWillEnter } from "@ionic/react";
import { HealthConnect } from "capacitor-health-connect";
import PropTypes from "prop-types";
import React, { useEffect, useState } from "react";
import { generatePath } from "react-router";

import { EXERCISES, ROUTER } from "app_constants";
import { DYNAMIC_PARAMETERS } from "app_constants/router";
import ExerciseOverviewBox from "components/Boxes/ExerciseOverviewBox";
import PageTitle from "components/PageTitle";
import PageWithHeader from "components/PageWithHeader";
import SectionTitle from "components/SectionTitle";
import Tabs from "components/Tabs";
import { getAllExercises, getGeneralConfiguration } from "utils/filesystem";
import { getPageUrl } from "utils/router";
import { useToast } from "utils/toasts";

const Ejercicios = props => {
  const { setCurrentPageId } = props;
  const { showErrorToast } = useToast();
  const [allExercises, setAllExercises] = useState([]);
  const [generalConfiguration, setGeneralConfiguration] = useState({});

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.EJERCICIOS);
    cosa();
  }, []);

  useIonViewWillEnter(() => {
    retrieveExercisesData();
  });

  function retrieveExercisesData() {
    getGeneralConfiguration()
      .then(config => {
        setGeneralConfiguration(config);
        return getAllExercises();
      })
      .then(data => {
        setAllExercises(data);
      })

      .catch(error => {
        showErrorToast("Error retrieving exercise data");
        console.error("Error retrieving exercise data:", error);
      });
  }

  async function cosa() {
    console.log("EXECUTING COSA");
    const result = await HealthConnect.getSteps({
      startTime: "2025-08-01T00:00:00Z",
      endTime: "2025-08-02T00:00:00Z"
    });

    console.log(result.steps);
  }

  function renderExercises() {
    return Object.values(EXERCISES.MUSCLE_GROUP_CATEGORIES).map(category => {
      const exercisesInCategory = allExercises
        .filter(exercise => {
          return Object.values(EXERCISES.MUSCLE_GROUP_CATEGORIES_VALUES[category]).includes(
            exercise[EXERCISES.FIELDS.MUSCLE_GROUP]
          );
        })
        .sort((exerciseA, exerciseB) => {
          return (
            EXERCISES.MUSCLE_GROUP_CATEGORIES_VALUES[category].indexOf(exerciseA[EXERCISES.FIELDS.MUSCLE_GROUP]) -
            EXERCISES.MUSCLE_GROUP_CATEGORIES_VALUES[category].indexOf(exerciseB[EXERCISES.FIELDS.MUSCLE_GROUP])
          );
        });

      return (
        <React.Fragment key={category}>
          <SectionTitle label={EXERCISES.MUSCLE_GROUP_CATEGORIES_LABELS[category]} />
          {exercisesInCategory.map(exercise => (
            <ExerciseOverviewBox key={exercise.id} exercise={exercise} generalConfiguration={generalConfiguration} />
          ))}
        </React.Fragment>
      );
    });
  }

  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        <PageTitle label="Ejercicios" />
        {renderExercises()}

        <IonButton
          className="la-btn"
          color="primary"
          routerLink={generatePath(getPageUrl(ROUTER.TABS.EJERCICIOS, ROUTER.PAGES_IDS.EDITAR_EJERCICIO), {
            [DYNAMIC_PARAMETERS.ID_EJERCICIO]: "new"
          })}
        >
          Nuevo ejercicio
        </IonButton>
      </IonContent>
      <Tabs />
    </PageWithHeader>
  );
};

Ejercicios.propTypes = {
  setCurrentPageId: PropTypes.func.isRequired
};

export default Ejercicios;
