import { Route } from "react-router";

import { ROUTER } from "app_constants";
import AnadirEjercicio from "pages/Entrenamientos/AnadirEjercicio";
import Entrenamientos from "pages/Entrenamientos/Entrenamientos";
import EntrenamientosNuevo from "pages/Entrenamientos/EntrenamientosNuevo";
import { getPageUrl } from "utils/router";

const EntrenamientosRoutes = () => {
  return [
    <Route
      key={ROUTER.PAGES_IDS.ENTRENAMIENTOS}
      component={Entrenamientos}
      exact
      path={getPageUrl(ROUTER.TABS.ENTRENAMIENTOS, ROUTER.PAGES_IDS.ENTRENAMIENTOS)}
    />,
    <Route
      key={ROUTER.PAGES_IDS.ENTRENAMIENTOS_NUEVO}
      component={EntrenamientosNuevo}
      exact
      path={getPageUrl(ROUTER.TABS.ENTRENAMIENTOS, ROUTER.PAGES_IDS.ENTRENAMIENTOS_NUEVO)}
    />,
    <Route
      key={ROUTER.PAGES_IDS.ENTRENAMIENTOS_ANADIR_EJERCICIO}
      component={AnadirEjercicio}
      exact
      path={getPageUrl(ROUTER.TABS.ENTRENAMIENTOS, ROUTER.PAGES_IDS.ENTRENAMIENTOS_ANADIR_EJERCICIO)}
    />
  ];
};

export default EntrenamientosRoutes;
