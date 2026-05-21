/** Indian Rupee (U+20B9) — explicit escape avoids encoding issues in some editors/builds */
export const CURRENCY_SYMBOL = '\u20B9';

export function formatPrice(amount, decimals) {
  const value = Number(amount);
  if (Number.isNaN(value)) return `${CURRENCY_SYMBOL}0`;
  if (decimals !== undefined) {
    return `${CURRENCY_SYMBOL}${value.toFixed(decimals)}`;
  }
  return `${CURRENCY_SYMBOL}${value}`;
}

export function formatPricePlus(amount, decimals = 0) {
  const value = Number(amount);
  if (Number.isNaN(value)) return `+${CURRENCY_SYMBOL}0`;
  return `+${CURRENCY_SYMBOL}${value.toFixed(decimals)}`;
}
