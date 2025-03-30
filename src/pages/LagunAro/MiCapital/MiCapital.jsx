import { IonContent } from "@ionic/react";
import PropTypes from "prop-types";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

import { ROUTER } from "app_constants";
import PageWithHeader from "components/PageWithHeader";

const MiCapital = props => {
  const { setCurrentPageId } = props;
  const { t } = useTranslation();

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.MI_CAPITAL);
  }, []);

  return (
    <PageWithHeader>
      <IonContent className="ion-padding">
        <h1>{t("Mi capital")}</h1>
      </IonContent>
    </PageWithHeader>
  );
};

MiCapital.propTypes = {
  setCurrentPageId: PropTypes.func.isRequired
};

export default MiCapital;
