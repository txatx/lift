import { Route } from "react-router";

import { ROUTER } from "app_constants";
import EditarEjercicio from "pages/Ejercicios/EditarEjercicio";
import Ejercicios from "pages/Ejercicios/Ejercicios";
import { getPageUrl } from "utils/router";

const InicioRoutes = () => {
  return [
    <Route
      key={ROUTER.PAGES_IDS.EJERCICIOS}
      component={Ejercicios}
      exact
      path={getPageUrl(ROUTER.TABS.EJERCICIOS, ROUTER.PAGES_IDS.EJERCICIOS)}
    />,
    <Route
      key={ROUTER.PAGES_IDS.EDITAR_EJERCICIO}
      component={EditarEjercicio}
      exact
      path={getPageUrl(ROUTER.TABS.EJERCICIOS, ROUTER.PAGES_IDS.EDITAR_EJERCICIO)}
    />
  ];
};

export default InicioRoutes;
