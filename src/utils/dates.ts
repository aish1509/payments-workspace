/** Turns a Date into a calendar date such as 2027-01-15, using the local day. */
export function toIsoDate(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function addDays(date: Date, days: number) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

const formatter = new Intl.DateTimeFormat('en-CA', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

/**
 * Formats a calendar date for reading. Parsing and formatting both use UTC,
 * otherwise anyone west of London would see the day before.
 */
export function formatDate(isoDate: string) {
  return formatter.format(new Date(`${isoDate}T00:00:00Z`));
}
