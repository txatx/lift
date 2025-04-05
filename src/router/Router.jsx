import { IonRouterOutlet } from "@ionic/react";
import { IonReactRouter } from "@ionic/react-router";
import React from "react";
import { Redirect, Route } from "react-router";

import { ROUTER } from "app_constants";
import { getPageUrl, getTabUrl } from "utils/router";

import EjerciciosRoutes from "./routes/EjerciciosRoutes";

const Router = props => {
  return (
    <IonReactRouter>
      <IonRouterOutlet>
        {true
          ? [
            ...EjerciciosRoutes(),
            <Route
              key="redirect"
              exact
              path="/"
              render={() => <Redirect to={getPageUrl(ROUTER.TABS.EJERCICIOS, ROUTER.PAGES_IDS.EJERCICIOS)} />}
            />
          ]
          : null}
      </IonRouterOutlet>
    </IonReactRouter>
  );
};

Router.propTypes = {};

export default Router;
