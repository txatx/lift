import { Route } from "react-router";

import { ROUTER } from "app_constants";
import Inicio from "pages/Inicio/Inicio";
import { getTabUrl } from "utils/router";

const InicioRoutes = () => {
  return [<Route key={ROUTER.PAGES_IDS.INICIO} component={Inicio} exact path={getTabUrl(ROUTER.TABS.INICIO)} />];
};

export default InicioRoutes;
