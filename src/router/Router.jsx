import { IonRouterOutlet } from "@ionic/react";
import { IonReactRouter } from "@ionic/react-router";
import PropTypes from "prop-types";
import React, { useEffect } from "react";
import { Redirect, Route } from "react-router";

import { ROUTER } from "app_constants";
import GlobalScreenLock from "components/GlobalScreenLock";
import ConfiguracionGeneral from "pages/ConfiguracionGeneral";
import DatosSalud from "pages/DatosSalud";
import Debug from "pages/Debug";
import { getNewWorkoutData } from "utils/filesystem";
import { getPageUrl } from "utils/router";
import { useToast } from "utils/toasts";

import EjerciciosRoutes from "./routes/EjerciciosRoutes";
import EntrenamientosRoutes from "./routes/EntrenamientosRoutes";
import NatacionRoutes from "./routes/NatacionRoutes";
import ResultadosRoutes from "./routes/ResultadosRoutes";

const Router = props => {
  const { updateNewWorkoutState } = props;
  const { showErrorToast } = useToast();

  useEffect(() => {
    getNewWorkoutData()
      .then(data => {
        updateNewWorkoutState(data);
      })
      .catch(error => {
        console.error("Error al recuperar los datos del entrenamiento: ", error);
        showErrorToast("Error al recuperar los datos del entrenamiento");
      });
  }, [updateNewWorkoutState]);

  return (
    <IonReactRouter>
      <IonRouterOutlet>
        {[
          ...EjerciciosRoutes(),
          ...EntrenamientosRoutes(),
          ...NatacionRoutes(),
          ...ResultadosRoutes(),
          <Route key="debug" component={Debug} exact path="/debug" />,
          <Route
            key="configuracion-general"
            component={ConfiguracionGeneral}
            exact
            path={getPageUrl("", ROUTER.PAGES_IDS.CONFIGURACION_GENERAL)}
          />,
          <Route key="datos-salud" component={DatosSalud} exact path={getPageUrl("", ROUTER.PAGES_IDS.DATOS_SALUD)} />,
          <Route
            key="redirect"
            exact
            path="/"
            render={() => <Redirect to={getPageUrl(ROUTER.TABS.EJERCICIOS, ROUTER.PAGES_IDS.EJERCICIOS)} />}
          />
        ]}
      </IonRouterOutlet>
      <GlobalScreenLock />
    </IonReactRouter>
  );
};

Router.propTypes = {
  updateNewWorkoutState: PropTypes.func.isRequired
};

export default Router;
