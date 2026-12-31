import { addDays, formatDate, toIsoDate } from './dates';

it('keeps the calendar day when formatting', () => {
  expect(formatDate('2027-01-01')).toMatch(/Jan.* 1, 2027/);
});

it('uses the local day, even late at night', () => {
  expect(toIsoDate(new Date(2027, 0, 31, 23, 59))).toBe('2027-01-31');
});

it('adds days across the end of a year without changing the original', () => {
  const start = new Date(2026, 11, 31);
  expect(toIsoDate(addDays(start, 1))).toBe('2027-01-01');
  expect(toIsoDate(start)).toBe('2026-12-31');
});
