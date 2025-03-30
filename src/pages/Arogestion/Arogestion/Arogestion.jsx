import { IonContent } from "@ionic/react";
import { analyticsOutline } from "ionicons/icons";
import PropTypes from "prop-types";
import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";

import { ROUTER } from "app_constants";
import NavigationList from "components/NavigationList";
import PageWithHeader from "components/PageWithHeader";
import Tabs from "components/Tabs";
import { getPageUrl } from "utils/router";

const Arogestion = props => {
  const { setCurrentPageId } = props;
  const { t } = useTranslation();

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.AROGESTION);
  }, []);

  const items = [
    {
      label: t("Mi plan de previsión"),
      routerLink: getPageUrl(ROUTER.TABS.AROGESTION, ROUTER.PAGES_IDS.MI_PLAN_PREVISION),
      icon: analyticsOutline
    }
  ];

  return (
    <PageWithHeader>
      <IonContent className="ion-padding">
        <h1>{t("Arogestión")}</h1>
        <NavigationList items={items} />
      </IonContent>
      <Tabs />
    </PageWithHeader>
  );
};

Arogestion.propTypes = {
  setCurrentPageId: PropTypes.func.isRequired
};

export default Arogestion;
