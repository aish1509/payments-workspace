import { createSeedPayments } from '../../api/seedPayments';
import { getVisiblePayments } from './getVisiblePayments';

const payments = createSeedPayments(new Date(2027, 0, 15));
const defaultView = {
  search: '',
  status: 'all',
  sortKey: 'payee',
  sortDirection: 'ascending',
} as const;

it('searches by name, ignoring capitals and extra spaces', () => {
  const result = getVisiblePayments(payments, { ...defaultView, search: '  maple ' });
  expect(result.map((payment) => payment.payee)).toEqual(['Maple Internet']);
});

it('filters by status', () => {
  const result = getVisiblePayments(payments, { ...defaultView, status: 'failed' });
  expect(result).toHaveLength(4);
  expect(result.every((payment) => payment.status === 'failed')).toBe(true);
});

it('sorts amounts as numbers, in both directions', () => {
  const ascending = getVisiblePayments(payments, { ...defaultView, sortKey: 'amount' });
  const descending = getVisiblePayments(payments, {
    ...defaultView,
    sortKey: 'amount',
    sortDirection: 'descending',
  });

  expect(ascending[0]?.payee).toBe('Domain Registry');
  expect(descending[0]?.payee).toBe('Harbour Street Offices');
});

it('leaves the original list alone', () => {
  const firstBefore = payments[0];
  getVisiblePayments(payments, { ...defaultView, sortKey: 'amount' });
  expect(payments[0]).toBe(firstBefore);
});
