import { Route } from "react-router";

import { ROUTER } from "app_constants";
import Resultados from "pages/Resultados/Resultados";
import { getPageUrl } from "utils/router";

const ResultadosRoutes = () => {
  return [
    <Route
      key={ROUTER.PAGES_IDS.RESULTADOS}
      component={Resultados}
      exact
      path={getPageUrl(ROUTER.TABS.RESULTADOS, ROUTER.PAGES_IDS.RESULTADOS)}
    />
  ];
};

export default ResultadosRoutes;
