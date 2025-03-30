import { IonButton, IonContent, IonIcon, IonLabel, useIonRouter } from "@ionic/react";
import { searchOutline } from "ionicons/icons";
import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import API from "API";
import { CUADRO_MEDICO, ROUTER } from "app_constants";
import FormInput, { INPUT_TYPES } from "components/FormInput";
import PageWithHeader from "components/PageWithHeader";
import { getPageUrl } from "utils/router";

const CuadroMedico = props => {
  const { setCurrentPageId } = props;
  const { t, i18n } = useTranslation();
  const ionRouter = useIonRouter();
  const [especialidadesData, setEspecialidadesData] = useState([]);
  const [provinciasData, setProvinciasData] = useState([]);
  const [municipiosData, setMunicipiosData] = useState([]);
  const [isEspecialidadesLoading, setIsEspecialidadesLoading] = useState(false);
  const [isProvinciasLoading, setIsProvinciasLoading] = useState(false);
  const [isMunicipiosLoading, setIsMunicipiosLoading] = useState(false);
  const [selectedEspecialidad, setSelectedEspecialidad] = useState("");
  const [selectedProvincia, setSelectedProvincia] = useState(CUADRO_MEDICO.ALL_VALUE);
  const [selectedMunicipio, setSelectedMunicipio] = useState(CUADRO_MEDICO.ALL_VALUE);
  const [selectedMedicoCentro, setselectedMedicoCentro] = useState("");

  useEffect(() => {
    setCurrentPageId(ROUTER.PAGES_IDS.CUADRO_MEDICO);
  }, []);

  useEffect(() => {
    fetchEspecialidades();
  }, [i18n.language]);

  useEffect(() => {
    fetchProvinciasAndMunicipiosData();
  }, [i18n.language, selectedEspecialidad]);

  useEffect(() => {
    fetchMunicipiosData();
  }, [i18n.language, selectedProvincia]);

  function fetchEspecialidades() {
    setIsEspecialidadesLoading(true);
    API.get({
      entity: API.ENTITIES.CUADRO_MEDICO.FILTERS,
      params: {
        idioma: i18n.language
      },
      onSuccess: response => {
        setEspecialidadesData(response.especialidades);
      },
      onError: error => {
        console.error("Error fetching cuadro medico filters", error);
      },
      onFinally: () => {
        setTimeout(() => {
          console.warn("Simulating slow API response");
          setIsEspecialidadesLoading(false);
        }, 1000);
      }
    });
  }

  function fetchProvinciasAndMunicipiosData() {
    setIsProvinciasLoading(true);
    setIsMunicipiosLoading(true);
    API.get({
      entity: API.ENTITIES.CUADRO_MEDICO.FILTERS,
      params: {
        idioma: i18n.language,
        especialidad: selectedEspecialidad
      },
      onSuccess: response => {
        setProvinciasData(response.provincias);
        setMunicipiosData(response.municipios);
        resetSelectedProvincia();
        resetSelectedMunicipio();
      },
      onError: error => {
        console.error("Error fetching cuadro medico filters", error);
      },
      onFinally: () => {
        setTimeout(() => {
          console.warn("Simulating slow API response");
          setIsProvinciasLoading(false);
          setIsMunicipiosLoading(false);
        }, 1000);
      }
    });
  }

  function fetchMunicipiosData() {
    setIsMunicipiosLoading(true);
    API.get({
      entity: API.ENTITIES.CUADRO_MEDICO.FILTERS,
      params: {
        idioma: i18n.language,
        especialidad: selectedEspecialidad,
        provincia: selectedProvincia === CUADRO_MEDICO.ALL_VALUE ? "" : selectedProvincia
      },
      onSuccess: response => {
        setMunicipiosData(response.municipios);
        resetSelectedMunicipio();
      },
      onError: error => {
        console.error("Error fetching cuadro medico filters", error);
      },
      onFinally: () => {
        setTimeout(() => {
          console.warn("Simulating slow API response");
          setIsMunicipiosLoading(false);
        }, 1000);
      }
    });
  }

  function resetSelectedProvincia() {
    setSelectedProvincia(CUADRO_MEDICO.ALL_VALUE);
  }

  function resetSelectedMunicipio() {
    setSelectedMunicipio(CUADRO_MEDICO.ALL_VALUE);
  }

  function handleEspecialidadChange(value) {
    setSelectedEspecialidad(value);
  }

  function handleProvinciaChange(value) {
    setSelectedProvincia(value);
  }

  function handleMunicipioChange(value) {
    setSelectedMunicipio(value);
  }

  function handleMedicoCentroChange(e) {
    const value = e.detail.value;
    setselectedMedicoCentro(value);
  }

  function handleSearchClick(e) {
    e.preventDefault();

    const urlParams = new URLSearchParams({
      [CUADRO_MEDICO.QUERY_PARAMS.ESPECIALIDAD]: selectedEspecialidad,
      [CUADRO_MEDICO.QUERY_PARAMS.PROVINCIA]: selectedProvincia,
      [CUADRO_MEDICO.QUERY_PARAMS.MUNICIPIO]: selectedMunicipio,
      [CUADRO_MEDICO.QUERY_PARAMS.MEDICO_CENTRO]: selectedMedicoCentro
    }).toString();

    ionRouter.push(getPageUrl(ROUTER.TABS.LAGUNARO, ROUTER.PAGES_IDS.CUADRO_MEDICO_RESULTADOS) + "?" + urlParams);
  }

  const especialidadItems =
    especialidadesData.map(especialidad => {
      return {
        value: especialidad,
        label: especialidad
      };
    }) || [];

  const provinciaItems = [{ value: CUADRO_MEDICO.ALL_VALUE, label: t("TODAS") }].concat(
    provinciasData?.map(provincia => {
      return {
        value: provincia,
        label: provincia
      };
    }) || []
  );

  const municipioItems = [{ value: CUADRO_MEDICO.ALL_VALUE, label: t("TODOS") }].concat(
    municipiosData?.map(municipio => {
      return {
        value: municipio,
        label: municipio
      };
    }) || []
  );

  const isSearchButtonDisabled =
    !selectedEspecialidad || isEspecialidadesLoading || isProvinciasLoading || isMunicipiosLoading;

  return (
    <PageWithHeader>
      <IonContent className="ion-padding">
        <h1>{t("Cuadro médico")}</h1>

        <div className="la-form">
          <FormInput
            emptyLabel={t("Seleccione una especialidad")}
            inputType={INPUT_TYPES.TYPEAHEAD}
            isLoading={isEspecialidadesLoading}
            items={especialidadItems}
            label={t("Especialidad")}
            onChange={handleEspecialidadChange}
            selectedItem={selectedEspecialidad}
            title={t("Especialidad")}
          />
          <FormInput
            disabled={!selectedEspecialidad}
            inputType={INPUT_TYPES.TYPEAHEAD}
            isLoading={isProvinciasLoading}
            items={provinciaItems}
            label={t("Provincia")}
            onChange={handleProvinciaChange}
            selectedItem={selectedProvincia}
            title={t("Provincia")}
          />
          <FormInput
            disabled={!selectedEspecialidad}
            inputType={INPUT_TYPES.TYPEAHEAD}
            isLoading={isMunicipiosLoading}
            items={municipioItems}
            label={t("Municipio")}
            onChange={handleMunicipioChange}
            selectedItem={selectedMunicipio}
            title={t("Municipio")}
          />
          <FormInput
            inputType={INPUT_TYPES.TEXT}
            label={t("Médico / Centro")}
            onIonInput={handleMedicoCentroChange}
            type="text"
            value={selectedMedicoCentro}
          />

          <IonButton
            className="la-btn"
            color="primary"
            disabled={isSearchButtonDisabled}
            onClick={handleSearchClick}
            size="large"
          >
            <IonIcon icon={searchOutline} />
            <IonLabel>{t("Buscar")}</IonLabel>
          </IonButton>
        </div>
      </IonContent>
    </PageWithHeader>
  );
};

CuadroMedico.propTypes = {
  history: PropTypes.object.isRequired,
  setCurrentPageId: PropTypes.func.isRequired
};

export default CuadroMedico;
