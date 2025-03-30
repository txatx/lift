import { IonContent, IonIcon, IonText } from "@ionic/react";
import { callOutline, locationOutline, mailOutline } from "ionicons/icons";
import PropTypes from "prop-types";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

import { ROUTER } from "app_constants";
import NavigationBox from "components/Boxes/NavigationBox";
import GoogleMaps from "components/GoogleMaps/GoogleMaps";
import { asistenciaSanitariaIcon } from "components/Icons";
import PageWithHeader from "components/PageWithHeader";

const Contacto = props => {
  const { setCurrentPageId } = props;
  const { t } = useTranslation();

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.CONTACTO);
  }, []);

  const markers = [
    {
      position: {
        lat: 43.061443329186545,
        lng: -2.4956977624440926
      }
    }
  ];

  return (
    <PageWithHeader>
      <IonContent className="la-contacto ion-padding">
        <h1>{t("Contacto")}</h1>

        <div className="la-flex la-flex-column la-flex-gap">
          <NavigationBox label="LagunAro, EPSV" phoneNumber="943 790 100" />
          <NavigationBox
            icon={asistenciaSanitariaIcon}
            iconText="24 h."
            isCustomIcon
            label={t("Asistencia sanitaria")}
            phoneNumber="943 790 100"
          />
          <NavigationBox
            detailsIcon={mailOutline}
            detailsText="au.ataria@lagnaro.es"
            label={t("Atención usuarios Web")}
            phoneNumber="943 794 222"
          />
        </div>

        <div className="mt-2 p-2">
          <h6>{t("Dirección postal")}</h6>
          <div className="la-direccion">
            <IonIcon icon={locationOutline} />
            <div className="la-texto-multilinea">
              <IonText>Paseo J.M. Arizmendiarrieta, 1</IonText>
              <IonText>20500 Arrasate-Mondragon (Gipuzkoa)</IonText>
            </div>
          </div>
        </div>

        <GoogleMaps markers={markers} />
      </IonContent>
    </PageWithHeader>
  );
};

Contacto.propTypes = {
  setCurrentPageId: PropTypes.func.isRequired
};

export default Contacto;
