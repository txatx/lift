import { I18N } from "app_constants";

export function formatDate(date, language = I18N.AVAILABLE_LANGUAGES.SPANISH) {
  const dateObject = new Date(date);

  if (dateObject) {
    const year = "" + dateObject.getFullYear();
    const month = ("" + (dateObject.getMonth() + 1)).padStart(2, "0");
    const day = ("" + dateObject.getDate()).padStart(2, "0");

    if (language === I18N.AVAILABLE_LANGUAGES.SPANISH) {
      return `${day}/${month}/${year}`;
    } else if (language === I18N.AVAILABLE_LANGUAGES.BASQUE) {
      return `${year}/${month}/${day}`;
    } else {
      console.warn("Language not supported when formating date", language);
      return "";
    }
  } else {
    console.warn("Invalid date when formating date", date);
    return "";
  }
}

export function formatWeekDayName(weekDayNumber, t) {
  switch (weekDayNumber) {
    case 1:
      return t("Lunes");
    case 2:
      return t("Martes");
    case 3:
      return t("Miércoles");
    case 4:
      return t("Jueves");
    case 5:
      return t("Viernes");
    case 6:
      return t("Sábado");
    case 7:
      return t("Domingo");

    default:
      return "";
  }
}
