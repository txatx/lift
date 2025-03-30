import { IonContent } from "@ionic/react";
import PropTypes from "prop-types";
import { useTranslation } from "react-i18next";
import { generatePath } from "react-router";

import { CUADRO_MEDICO, ROUTER } from "app_constants";
import NavigationList from "components/NavigationList";
import { getPageUrl } from "utils/router";

const ListView = props => {
  const { data, queryParams, isLoading } = props;
  const { t } = useTranslation();

  const especialidad = queryParams?.[CUADRO_MEDICO.QUERY_PARAMS.ESPECIALIDAD];
  const provincia = queryParams?.[CUADRO_MEDICO.QUERY_PARAMS.PROVINCIA];
  const municipio = queryParams?.[CUADRO_MEDICO.QUERY_PARAMS.MUNICIPIO];

  const items = data.map(item => {
    const label = item.nombre ? item.nombre : item.centro;
    const extraInfo = [...item.nombre ? [item.centro] : [], item.direccion, item.poblacion];

    const urlParams = new URLSearchParams(queryParams).toString();

    return {
      label,
      extraInfo,
      routerLink:
        generatePath(getPageUrl(ROUTER.TABS.LAGUNARO, ROUTER.PAGES_IDS.CUADRO_MEDICO_DETALLE), {
          [ROUTER.DYNAMIC_PARAMETERS.ID_CUADRO_MEDICO]: item.id
        }) +
        "?" +
        urlParams
    };
  });

  const placeName =
    municipio && municipio !== CUADRO_MEDICO.ALL_VALUE
      ? municipio
      : provincia && provincia !== CUADRO_MEDICO.ALL_VALUE
        ? provincia
        : null;

  return (
    <IonContent className="ion-padding la-cuadro-medico-resultados">
      <h1>{t("Resultados de la búsqueda")}</h1>

      <div className="la-info-busqueda">
        {t("Búsqueda")}: {especialidad} {placeName ? `(${placeName})` : ""}
      </div>

      <NavigationList isLoading={isLoading} items={items} />
    </IonContent>
  );
};

ListView.propTypes = {
  data: PropTypes.array.isRequired,
  isLoading: PropTypes.bool.isRequired,
  queryParams: PropTypes.object.isRequired
};

export default ListView;
