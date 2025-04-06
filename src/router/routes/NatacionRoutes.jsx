import { Route } from "react-router";

import { ROUTER } from "app_constants";
import Natacion from "pages/Natacion/Natacion";
import { getPageUrl } from "utils/router";

const NatacionRoutes = () => {
  return [
    <Route
      key={ROUTER.PAGES_IDS.NATACION}
      component={Natacion}
      exact
      path={getPageUrl(ROUTER.TABS.NATACION, ROUTER.PAGES_IDS.NATACION)}
    />
  ];
};

export default NatacionRoutes;
