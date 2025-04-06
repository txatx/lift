import { IonRouterOutlet } from "@ionic/react";
import { IonReactRouter } from "@ionic/react-router";
import React from "react";
import { Redirect, Route } from "react-router";

import { ROUTER } from "app_constants";
import { getPageUrl, getTabUrl } from "utils/router";

import EjerciciosRoutes from "./routes/EjerciciosRoutes";
import EntrenamientosRoutes from "./routes/EntrenamientosRoutes";
import NatacionRoutes from "./routes/NatacionRoutes";

const Router = props => {
  return (
    <IonReactRouter>
      <IonRouterOutlet>
        {[
          ...EjerciciosRoutes(),
          ...EntrenamientosRoutes(),
          ...NatacionRoutes(),
          <Route
            key="redirect"
            exact
            path="/"
            render={() => <Redirect to={getPageUrl(ROUTER.TABS.EJERCICIOS, ROUTER.PAGES_IDS.EJERCICIOS)} />}
          />
        ]}
      </IonRouterOutlet>
    </IonReactRouter>
  );
};

Router.propTypes = {};

export default Router;
