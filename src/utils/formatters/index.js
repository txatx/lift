// Formateamos en alemán porque en castellano no se separan por puntos los numeros del 1.000 al 9.999 (y en alemán sí).
const currencyFormatter = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR"
});

export function formatCurrency(value) {
  return currencyFormatter.format(value);
}

export function formatPercentage(value) {
  return `${value}%`;
}
