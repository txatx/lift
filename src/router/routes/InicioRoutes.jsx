import { Route } from "react-router";

import { ROUTER } from "app_constants";
import Inicio from "pages/Inicio/Inicio";
import NuevoEjercicio from "pages/Inicio/NuevoEjercicio";
import { getPageUrl, getTabUrl } from "utils/router";

const InicioRoutes = () => {
  return [
    <Route key={ROUTER.PAGES_IDS.INICIO} component={Inicio} exact path={getTabUrl(ROUTER.TABS.INICIO)} />,
    <Route
      key={ROUTER.PAGES_IDS.NUEVO_EJERCICIO}
      component={NuevoEjercicio}
      exact
      path={getPageUrl(ROUTER.TABS.INICIO, ROUTER.PAGES_IDS.NUEVO_EJERCICIO)}
    />
  ];
};

export default InicioRoutes;
