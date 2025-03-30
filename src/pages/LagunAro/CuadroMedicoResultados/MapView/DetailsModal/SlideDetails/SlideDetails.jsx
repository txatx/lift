import { IonButton, IonIcon } from "@ionic/react";
import { addOutline, callOutline, globeOutline, locationOutline, mailOutline } from "ionicons/icons";
import PropTypes from "prop-types";
import { forwardRef } from "react";
import { useTranslation } from "react-i18next";

import ExternalLink from "components/ExternalLink";

const SlideDetails = forwardRef((props, ref) => {
  const { data } = props;
  const { t } = useTranslation();

  const label = data.nombre ? data.nombre : data.centro;
  const centro = data.nombre ? data.centro : "";
  const isUrlEmailAddress = data.url?.includes("@");

  return (
    <div className="la-swiper-slide">
      <div ref={ref} className="la-swiper-slide-header">
        <h4>{label}</h4>

        <div className="la-flex">
          <IonButton className="la-btn mr-1" expand="block" fill="solid" size="small">
            <IonIcon icon={locationOutline} />
            {t("Cómo llegar")}
          </IonButton>
          <IonButton className="la-btn" expand="block" fill="outline" size="small">
            <IonIcon icon={addOutline} />
            {t("Más información")}
          </IonButton>
        </div>
      </div>
      <div className="la-swiper-slide-content">
        {centro && <p>{centro}</p>}
        <p>{data.direccion}</p>
        <p>
          {data.codigoPostal}, {data.poblacion}
        </p>
        {data.url && (
          <div className="la-url-info">
            <IonIcon className="ion-margin-end" color="primary" icon={isUrlEmailAddress ? mailOutline : globeOutline} />
            <ExternalLink to={isUrlEmailAddress ? `mailto:${data.url}` : data.url}>
              {isUrlEmailAddress ? data.url : t("Ver página web")}
            </ExternalLink>
          </div>
        )}
        {data.telefono1 && (
          <IonButton className="la-btn" fill="outline" size="small">
            <IonIcon icon={callOutline} />
            {data.telefono1}
          </IonButton>
        )}
      </div>
    </div>
  );
});

SlideDetails.propTypes = {
  data: PropTypes.object.isRequired
};

export default SlideDetails;
