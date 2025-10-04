import { Route } from "react-router";

import { ROUTER } from "app_constants";
import Natacion from "pages/Natacion/Natacion";
import NatacionDetalle from "pages/Natacion/NatacionDetalle";
import { getPageUrl } from "utils/router";

const NatacionRoutes = () => {
  return [
    <Route
      key={ROUTER.PAGES_IDS.NATACION}
      component={Natacion}
      exact
      path={getPageUrl(ROUTER.TABS.NATACION, ROUTER.PAGES_IDS.NATACION)}
    />,
    <Route
      key={ROUTER.PAGES_IDS.NATACION_DETALLE}
      component={NatacionDetalle}
      exact
      path={getPageUrl(ROUTER.TABS.NATACION, ROUTER.PAGES_IDS.NATACION_DETALLE)}
    />
  ];
};

export default NatacionRoutes;
