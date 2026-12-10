
export function formatCurrency(
  amount: number,
  currency = "NGN"
): string {
  try {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toLocaleString()}`;
  }
}

// Keep this helper only if another page still imports it.
export function naira(amount: number): string {
  return formatCurrency(amount, "NGN");
}
