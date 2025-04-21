import { Route } from "react-router";

import { ROUTER } from "app_constants";
import Entrenamientos from "pages/Entrenamientos/Entrenamientos";
import EntrenamientosDetalle from "pages/Entrenamientos/EntrenamientosDetalle";
import EntrenamientosDetalleEditar from "pages/Entrenamientos/EntrenamientosDetalleEditar";
import EntrenamientosEstadisticas from "pages/Entrenamientos/EntrenamientosEstadisticas";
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
      key={ROUTER.PAGES_IDS.ENTRENAMIENTOS_ESTADISTICAS}
      component={EntrenamientosEstadisticas}
      exact
      path={getPageUrl(ROUTER.TABS.ENTRENAMIENTOS, ROUTER.PAGES_IDS.ENTRENAMIENTOS_ESTADISTICAS)}
    />,
    <Route
      key={ROUTER.PAGES_IDS.ENTRENAMIENTOS_DETALLE}
      component={EntrenamientosDetalle}
      exact
      path={getPageUrl(ROUTER.TABS.ENTRENAMIENTOS, ROUTER.PAGES_IDS.ENTRENAMIENTOS_DETALLE)}
    />,
    <Route
      key={ROUTER.PAGES_IDS.ENTRENAMIENTOS_DETALLE_EDITAR}
      component={EntrenamientosDetalleEditar}
      exact
      path={getPageUrl(ROUTER.TABS.ENTRENAMIENTOS, ROUTER.PAGES_IDS.ENTRENAMIENTOS_DETALLE_EDITAR)}
    />
  ];
};

export default EntrenamientosRoutes;
