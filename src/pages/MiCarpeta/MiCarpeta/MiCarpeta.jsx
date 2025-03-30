import { IonContent } from "@ionic/react";
import { documentAttachOutline, receiptOutline } from "ionicons/icons";
import PropTypes from "prop-types";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

import { ROUTER } from "app_constants";
import NavigationList from "components/NavigationList";
import PageWithHeader from "components/PageWithHeader";
import Tabs from "components/Tabs";
import { getPageUrl } from "utils/router";

const MiCarpeta = props => {
  const { setCurrentPageId } = props;
  const { t } = useTranslation();

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.MI_CARPETA);
  }, []);

  const items = [
    {
      icon: documentAttachOutline,
      routerLink: getPageUrl(ROUTER.TABS.MI_CARPETA, ROUTER.PAGES_IDS.MIS_DOCUMENTOS_Y_CERTIFICADOS),
      label: t("Mis documentos y certificados")
    },
    {
      icon: receiptOutline,
      routerLink: getPageUrl(ROUTER.TABS.MI_CARPETA, ROUTER.PAGES_IDS.MIS_RECIBOS),
      label: t("Mis recibos")
    }
  ];

  return (
    <PageWithHeader>
      <IonContent className="ion-padding">
        <h1>{t("Mi carpeta")}</h1>
        <NavigationList items={items} />
      </IonContent>
      <Tabs />
    </PageWithHeader>
  );
};

MiCarpeta.propTypes = {
  setCurrentPageId: PropTypes.func.isRequired
};

export default MiCarpeta;
