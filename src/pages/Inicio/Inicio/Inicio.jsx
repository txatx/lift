import { IonContent, IonIcon } from "@ionic/react";
import { calendarOutline, documentTextOutline, fitnessOutline } from "ionicons/icons";
import PropTypes from "prop-types";
import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";

import { ROUTER } from "app_constants";
import NavigationBox from "components/Boxes/NavigationBox";
import { asistenciaSanitariaIcon, lagunaroBigIcon } from "components/Icons";
import PageWithHeader from "components/PageWithHeader";
import Tabs from "components/Tabs";
import { formatCurrency } from "utils/formatters";
import { getPageUrl } from "utils/router";

const Inicio = props => {
  const { setCurrentPageId } = props;
  const { t } = useTranslation();

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.INICIO);
  }, []);

  return (
    <PageWithHeader>
      <IonContent className="la-inicio ion-padding">
        <IonIcon className="la-background-icon la-custom-icon" icon={lagunaroBigIcon} />
        <NavigationBox
          icon={asistenciaSanitariaIcon}
          iconText="24 h."
          isCustomIcon
          label={t("Asistencia sanitaria")}
          phoneNumber="913 833 066"
        />
        <NavigationBox
          icon={fitnessOutline}
          image="img/equipo-medico.png"
          label={t("Cuadro médico")}
          routerLink={getPageUrl(ROUTER.TABS.LAGUNARO, ROUTER.PAGES_IDS.CUADRO_MEDICO)}
        />
      </IonContent>
    </PageWithHeader>
  );
};

Inicio.propTypes = {
  setCurrentPageId: PropTypes.func.isRequired
};

export default Inicio;
