import { Route } from "react-router";

import { ROUTER } from "app_constants";
import Entrenamientos from "pages/Entrenamientos/Entrenamientos";
import { getPageUrl } from "utils/router";

const EntrenamientosRoutes = () => {
  return [
    <Route
      key={ROUTER.PAGES_IDS.ENTRENAMIENTOS}
      component={Entrenamientos}
      exact
      path={getPageUrl(ROUTER.TABS.ENTRENAMIENTOS, ROUTER.PAGES_IDS.ENTRENAMIENTOS)}
    />
  ];
};

export default EntrenamientosRoutes;
