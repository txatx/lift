import { IonContent, IonFooter } from "@ionic/react";
import { cashOutline, fitnessOutline } from "ionicons/icons";
import PropTypes from "prop-types";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

import { ROUTER } from "app_constants";
import NavigationBox from "components/Boxes/NavigationBox";
import { afiliacionCotizacionIcon, asistenciaSanitariaIcon } from "components/Icons";
import NavigationList from "components/NavigationList";
import PageWithHeader from "components/PageWithHeader";
import Tabs from "components/Tabs";
import { getPageUrl } from "utils/router";

const LagunAro = props => {
  const { setCurrentPageId } = props;
  const { t } = useTranslation();

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.LAGUNARO);
  }, []);

  const items = [
    {
      icon: afiliacionCotizacionIcon,
      isCustomIcon: true,
      routerLink: getPageUrl(ROUTER.TABS.LAGUNARO, ROUTER.PAGES_IDS.AFILIACION_Y_COTIZACION),
      label: t("Afiliación y cotización")
    },
    {
      icon: fitnessOutline,
      label: t("Asistencia sanitaria"),
      children: [
        {
          label: t("Cuadro médico"),
          routerLink: getPageUrl(ROUTER.TABS.LAGUNARO, ROUTER.PAGES_IDS.CUADRO_MEDICO)
        },
        {
          label: t("Asistencia sanitaria en el extranjero"),
          routerLink: getPageUrl(ROUTER.TABS.LAGUNARO, ROUTER.PAGES_IDS.ASISTENCIA_SANITARIA_EXTRANJERO)
        }
      ]
    },
    {
      icon: cashOutline,
      routerLink: getPageUrl(ROUTER.TABS.LAGUNARO, ROUTER.PAGES_IDS.MI_CAPITAL),
      label: t("Mi capital")
    }
  ];

  return (
    <PageWithHeader>
      <IonContent className="ion-padding">
        <h1>{t("LagunAro")}</h1>
        <NavigationList items={items} />
      </IonContent>
      <IonFooter className="ion-padding la-footer">
        <NavigationBox
          icon={asistenciaSanitariaIcon}
          iconText="24 h."
          isCustomIcon
          label={t("Asistencia sanitaria")}
          phoneNumber="913 833 066"
          variant="secondary"
        />
      </IonFooter>
      <Tabs />
    </PageWithHeader>
  );
};

LagunAro.propTypes = {
  setCurrentPageId: PropTypes.func.isRequired
};

export default LagunAro;
