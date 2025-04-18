export function formatDate(date) {
  const dateObject = new Date(date);

  if (dateObject) {
    const year = "" + dateObject.getFullYear();
    const month = ("" + (dateObject.getMonth() + 1)).padStart(2, "0");
    const day = ("" + dateObject.getDate()).padStart(2, "0");

    return `${year}/${month}/${day}`;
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
