import { IonRouterOutlet } from "@ionic/react";
import { IonReactRouter } from "@ionic/react-router";
import React from "react";
import { Redirect, Route } from "react-router";

import { ROUTER } from "app_constants";
import { getTabUrl } from "utils/router";

import InicioRoutes from "./routes/InicioRoutes";

const Router = props => {
  return (
    <IonReactRouter>
      <IonRouterOutlet>
        {true
          ? [
            ...InicioRoutes(),
            <Route key="redirect" exact path="/" render={() => <Redirect to={getTabUrl(ROUTER.TABS.INICIO)} />} />
          ]
          : null}
      </IonRouterOutlet>
    </IonReactRouter>
  );
};

Router.propTypes = {};

export default Router;
