import { IonButton, IonContent, useIonViewWillEnter } from "@ionic/react";
import PropTypes from "prop-types";
import React, { useEffect, useState } from "react";
import { generatePath } from "react-router";

import { ROUTER } from "app_constants";
import { DYNAMIC_PARAMETERS } from "app_constants/router";
import ExerciseOverviewBox from "components/Boxes/ExerciseOverviewBox";
import PageTitle from "components/PageTitle";
import PageWithHeader from "components/PageWithHeader";
import Tabs from "components/Tabs";
import { getAllExercisesData, getAllExercisesHistory, getExerciseHistoryLastEntry } from "utils/filesystem";
import { getPageUrl } from "utils/router";
import { useToast } from "utils/toasts";

const Ejercicios = props => {
  const { setCurrentPageId } = props;
  const { showErrorToast } = useToast();
  const [allExercisesData, setAllExercisesData] = useState([]);
  const [allExercisesHistoryLastEntry, setAllExercisesHistoryLastEntry] = useState({});

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.EJERCICIOS);
  }, []);

  useIonViewWillEnter(() => {
    retrieveExercisesData();
  });

  function retrieveExercisesData() {
    getAllExercisesData()
      .then(data => {
        setAllExercisesData(data);
        const exerciseIds = data.map(exercise => exercise.id);
        return Promise.all([exerciseIds, ...exerciseIds.map(id => getExerciseHistoryLastEntry(id))]);
      })
      .then(promises => {
        const [exerciseIds, ...exerciseHistoryEntries] = promises;
        const exerciseHistoryEntriesMap = exerciseIds.reduce((acc, id, index) => {
          return {
            ...acc,
            [id]: exerciseHistoryEntries[index]
          };
        }, {});

        setAllExercisesHistoryLastEntry(exerciseHistoryEntriesMap);
      })
      .catch(error => {
        showErrorToast("Error retrieving exercise data");
        console.error("Error retrieving exercise data:", error);
      });
  }

  function renderExercises() {
    return allExercisesData.map(exercise => {
      const historyLastEntry = allExercisesHistoryLastEntry[exercise.id];
      return (
        <ExerciseOverviewBox
          key={exercise.id}
          historyEntry={historyLastEntry ?? {}}
          id={exercise.id}
          muscleGroup={exercise.muscleGroup}
          name={exercise.name}
        />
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
