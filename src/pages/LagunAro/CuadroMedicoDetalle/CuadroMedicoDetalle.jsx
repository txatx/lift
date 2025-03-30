import { IonButton, IonContent } from "@ionic/react";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router";

import API from "API";
import { CUADRO_MEDICO, ROUTER } from "app_constants";
import { CENTER_LANGUAGES_LABELS } from "app_constants/cuadroMedico";
import FieldList from "components/FieldList";
import GoogleMaps from "components/GoogleMaps";
import PageWithHeader from "components/PageWithHeader";
import Table from "components/Table";
import { formatWeekDayName } from "utils/dates";

const CuadroMedicoDetalle = props => {
  const { setCurrentPageId } = props;
  const { t, i18n } = useTranslation();
  const [isLoading, setIsLoading] = useState(true);
  const [cuadroMedicoDetalleData, setCuadroMedicoDetalleData] = useState([]);

  const urlParams = new URLSearchParams(location.search);
  const queryParams = Object.fromEntries(urlParams.entries());
  const { [ROUTER.DYNAMIC_PARAMETERS.ID_CUADRO_MEDICO]: cuadroMedicoId } = useParams();

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.CUADRO_MEDICO_DETALLE);
  }, []);

  useEffect(() => {
    fetchData();
  }, [i18n.language]);

  function fetchData() {
    setIsLoading(true);
    API.get({
      entity: API.ENTITIES.CUADRO_MEDICO.QUERY,
      params: {
        idioma: i18n.language,
        especialidad:
          queryParams?.[CUADRO_MEDICO.QUERY_PARAMS.ESPECIALIDAD] === CUADRO_MEDICO.ALL_VALUE
            ? ""
            : queryParams?.[CUADRO_MEDICO.QUERY_PARAMS.ESPECIALIDAD],
        provincia:
          queryParams?.[CUADRO_MEDICO.QUERY_PARAMS.PROVINCIA] === CUADRO_MEDICO.ALL_VALUE
            ? ""
            : queryParams?.[CUADRO_MEDICO.QUERY_PARAMS.PROVINCIA],
        municipio:
          queryParams?.[CUADRO_MEDICO.QUERY_PARAMS.MUNICIPIO] === CUADRO_MEDICO.ALL_VALUE
            ? ""
            : queryParams?.[CUADRO_MEDICO.QUERY_PARAMS.MUNICIPIO],
        medicoCentro: queryParams?.[CUADRO_MEDICO.QUERY_PARAMS.MEDICO_CENTRO]
      },
      onSuccess: async response => {
        const data = response
          .map((item, index) => {
            return {
              ...item,
              id: index
            };
          })
          .find(item => String(item.id) === String(cuadroMedicoId));

        const coordinates = await GoogleMaps.getCoordinatesFromAddress(
          `${data.direccion}, ${data.codigoPostal}, ${data.poblacion}`
        );

        setCuadroMedicoDetalleData({ ...data, coordenadas: coordinates });
      },
      onError: error => {
        console.error("Error fetching cuadro medico", error);
      },
      onFinally: () => {
        setTimeout(() => {
          console.warn("Simulating slow API response");
          setIsLoading(false);
        }, 2000);
      }
    });
  }

  const fields = [
    {
      label: t("Nombre"),
      value: cuadroMedicoDetalleData?.nombre
    },
    {
      label: t("Centro"),
      value: cuadroMedicoDetalleData?.centro
    },
    {
      label: t("Teléfono"),
      value: cuadroMedicoDetalleData?.telefono1
    },
    {
      label: t("URL"),
      value: cuadroMedicoDetalleData?.url
    },
    {
      label: t("Observaciones"),
      value: cuadroMedicoDetalleData?.observaciones
    }
  ];

  const horarioColumns = [
    {
      id: "day",
      label: t("Día")
    },
    {
      id: "schedule",
      label: t("Horario")
    }
  ];

  const horarioRows =
    cuadroMedicoDetalleData?.horarios?.map(horario => {
      const isClosedMorning = horario.horaInicioMañana === horario.horaFinMañana;
      const isClosedAfternoon = horario.horaInicioTarde === horario.horaFinTarde;
      const morning = isClosedMorning ? t("Cerrado") : `${horario.horaInicioMañana} - ${horario.horaFinMañana}`;
      const afternoon = isClosedAfternoon ? t("Cerrado") : `${horario.horaInicioTarde} - ${horario.horaFinTarde}`;
      const schedule =
        isClosedMorning && isClosedAfternoon
          ? t("Cerrado")
          : isClosedMorning
            ? afternoon
            : isClosedAfternoon
              ? morning
              : `${morning}, ${afternoon}`;
      return {
        day: formatWeekDayName(horario.dia, t),
        schedule
      };
    }) || [];

  const idiomas = cuadroMedicoDetalleData?.idiomas?.map(idioma => CENTER_LANGUAGES_LABELS[idioma])?.join(", ") || "";
  const markers = isLoading
    ? []
    : [
      {
        position: {
          lat: cuadroMedicoDetalleData?.coordenadas?.lat,
          lng: cuadroMedicoDetalleData?.coordenadas?.lng
        }
      }
    ];

  console.log("markers: ", markers);

  return (
    <PageWithHeader>
      <IonContent className="ion-padding">
        <h1>{t("Detalle del centro / especialista")}</h1>
        <FieldList fields={fields} isLoading={isLoading} />
        <div>Horario</div>
        <Table columns={horarioColumns} rows={horarioRows} />
        <div>
          <strong>{t("Idiomas")}</strong>
        </div>
        <div>{idiomas}</div>
        <div>
          <strong>{t("Ubicación")}</strong>
        </div>
        <div>{cuadroMedicoDetalleData.centro}</div>
        <div>{cuadroMedicoDetalleData.direccion}</div>
        <div>
          {cuadroMedicoDetalleData.codigoPostal}, {cuadroMedicoDetalleData.poblacion}
        </div>
        <IonButton color="primary">{t("Cómo llegar")}</IonButton>
        <GoogleMaps markers={markers} />
      </IonContent>
    </PageWithHeader>
  );
};

CuadroMedicoDetalle.propTypes = {
  setCurrentPageId: PropTypes.func.isRequired
};

export default CuadroMedicoDetalle;
