export function getComparableString(string = "") {
  return ("" + string)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[,.:;_]/g, "")
    .trim();
}
