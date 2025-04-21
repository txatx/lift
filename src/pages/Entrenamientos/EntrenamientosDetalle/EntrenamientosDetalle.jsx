import { faPencil, faTrash } from "@fortawesome/free-solid-svg-icons";
import { IonContent, useIonRouter, useIonViewWillEnter } from "@ionic/react";
import PropTypes from "prop-types";
import { useRef, useState } from "react";
import { generatePath } from "react-router";

import { ROUTER } from "app_constants";
import ConfirmationModal from "components/ConfirmationModal";
import PageTitle from "components/PageTitle";
import PageWithHeader from "components/PageWithHeader";
import { deleteWorkoutHistoryEntry, getWorkoutHistory } from "utils/filesystem";
import { getPageUrl } from "utils/router";
import { useToast } from "utils/toasts";

const EntrenamientosDetalle = props => {
  const { match } = props;
  const ionRouter = useIonRouter();
  const { showSuccessToast, showErrorToast } = useToast();
  const [workoutData, setWorkoutData] = useState([]);
  const confirmationModalRef = useRef(null);

  const workoutId = match.params[ROUTER.DYNAMIC_PARAMETERS.ID_ENTRENAMIENTO];

  useIonViewWillEnter(() => {
    fetchData();
  });

  function fetchData() {
    getWorkoutHistory().then(data => {
      const thisWorkout = data.find(workout => workout.id === workoutId);
      setWorkoutData(thisWorkout);
    });
  }

  function handleDeleteClick() {
    confirmationModalRef.current.present();
  }

  function handleDeleteConfirmationClick() {
    confirmationModalRef.current.dismiss();
    deleteWorkoutHistoryEntry(workoutId)
      .then(() => {
        showSuccessToast("Entrenamiento eliminado correctamente");
        ionRouter.push(getPageUrl(ROUTER.TABS.ENTRENAMIENTOS, ROUTER.PAGES_IDS.ENTRENAMIENTOS));
      })
      .catch(err => {
        console.error("Error deleting workout data: ", err);
        showErrorToast("Error deleting workout data");
      });
  }

  const menuOptions = [
    {
      label: "Editar entrenamiento",
      icon: faPencil,
      onClick: () => {
        ionRouter.push(
          generatePath(getPageUrl(ROUTER.TABS.ENTRENAMIENTOS, ROUTER.PAGES_IDS.ENTRENAMIENTOS_DETALLE_EDITAR), {
            [ROUTER.DYNAMIC_PARAMETERS.ID_ENTRENAMIENTO]: workoutId
          })
        );
      }
    },
    {
      label: "Eliminar entrenamiento",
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
      <IonContent className="la-inicio ion-padding">
        <PageTitle label="Entrenamientos detalle" />
      </IonContent>
      <ConfirmationModal
        ref={confirmationModalRef}
        options={confirmationModalOptions}
        title="¿Estás seguro de eliminar el entrenamiento?"
      />
    </PageWithHeader>
  );
};

EntrenamientosDetalle.propTypes = {
  match: PropTypes.object.isRequired
};

export default EntrenamientosDetalle;
