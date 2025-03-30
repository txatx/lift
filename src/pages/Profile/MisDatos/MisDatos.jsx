import { IonContent } from "@ionic/react";
import { lockClosedOutline } from "ionicons/icons";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import API from "API";
import { ROUTER } from "app_constants";
import CtaBox from "components/Boxes/CtaBox";
import FieldList from "components/FieldList";
import PageWithHeader from "components/PageWithHeader";
import { formatDate } from "utils/dates";
import { getPageUrl } from "utils/router";

const MisDatos = props => {
  const { setCurrentPageId } = props;
  const { t, i18n } = useTranslation();
  const [misDatosData, setMisDatosData] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.MIS_DATOS);
  }, []);

  useEffect(() => {
    fetchData();
  }, [i18n.language]);

  function fetchData() {
    setIsLoading(true);
    API.get({
      entity: API.ENTITIES.MIS_DATOS.ALL,
      params: {
        idioma: i18n.language
      },
      onSuccess: response => {
        setMisDatosData(response);
      },
      onError: () => {
        console.error("Error fetching mis datos");
      },
      onFinally: () => {
        return setTimeout(() => {
          console.warn("Simulating slow API response");
          setIsLoading(false);
        }, 2000);
      }
    });
  }

  const fields = [
    {
      label: t("Nombre"),
      value: misDatosData.nombre
    },
    {
      label: t("DNI"),
      value: misDatosData.dni
    },
    {
      label: t("Fecha de nacimiento"),
      value: formatDate(misDatosData.fechaNacimiento, i18n.language)
    },
    {
      label: t("Código socio"),
      value: misDatosData.codigoSocio
    },
    {
      label: t("Nº Tarjeta Asistencia Sanitaria"),
      value: misDatosData.numeroTarjetaSanitaria
    },
    {
      label: t("Nº Autónomos"),
      value: misDatosData.numeroSeguridadSocial
    },
    {
      label: t("Dirección postal"),
      value: `${misDatosData.direccionCalle}, ${misDatosData.direccionCiudad}`
    },
    {
      label: t("Correo electrónico"),
      value: misDatosData.email
    }
  ];

  return (
    <PageWithHeader>
      <IonContent className="la-mis-datos ion-padding">
        <h1>{t("Mis datos")}</h1>
        <FieldList fields={fields} isLoading={isLoading} />

        <CtaBox
          actions={[
            {
              icon: lockClosedOutline,
              label: t("Seguridad y privacidad"),
              routerLink: getPageUrl(ROUTER.TABS.PROFILE, ROUTER.PAGES_IDS.SEGURIDAD_Y_PRIVACIDAD)
            }
          ]}
          className="mt-3"
          ctaText={t("¿Quieres modificar tu correo electrónico o tu contraseña?")}
        />
      </IonContent>
    </PageWithHeader>
  );
};

MisDatos.propTypes = {
  setCurrentPageId: PropTypes.func.isRequired
};

export default MisDatos;
