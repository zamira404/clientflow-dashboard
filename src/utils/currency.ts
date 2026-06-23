export const currencyFormatter = new Intl.NumberFormat("it-IT", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

export function parseCurrencyValue(value: string) {
  const digits = value.replace(/[^0-9-]/g, "");
  const amount = Number(digits);

  return Number.isFinite(amount) ? amount : 0;
}
