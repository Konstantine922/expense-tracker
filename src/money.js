
export function formatCurrency(cents) {
  return "$" + (cents / 100).toFixed(2);
}

export function toCents(dollarString) {
  const amount = Number(dollarString);
  const cents = Math.round(amount * 100);

  if (!Number.isFinite(amount) || amount <= 0 || cents <= 0 || !Number.isSafeInteger(cents)) {
    throw new Error("Please enter a valid positive amount.");
  }

  return cents;
}