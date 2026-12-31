const formatter = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' });

export function formatMoney(cents: number) {
  return formatter.format(cents / 100);
}

/** Reads an amount someone typed, such as "$1,250.50". Returns cents, or null if it isn't valid. */
export function parseMoney(text: string) {
  const cleaned = text.replace(/[$,\s]/g, '');
  if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) return null;
  return Math.round(Number(cleaned) * 100);
}
