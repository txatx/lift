export const TABS = {
  EJERCICIOS: "EJERCICIOS"
};

export const TABS_URLS = {
  [TABS.EJERCICIOS]: "/ejercicios"
};

export const PAGES_IDS = {
  EJERCICIOS: "EJERCICIOS",
  EDITAR_EJERCICIO: "EDITAR_EJERCICIO"
};

export const DYNAMIC_PARAMETERS = {
  ID_EJERCICIO: "idEjercicio"
};

export const PAGES_URLS = {
  [PAGES_IDS.EJERCICIOS]: "",
  [PAGES_IDS.EDITAR_EJERCICIO]: `/editar-ejercicio/:${DYNAMIC_PARAMETERS.ID_EJERCICIO}`
};
