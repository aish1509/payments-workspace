import type { Payment } from '../../types/payment';
import type { ListView } from './listViewSlice';

type ViewSettings = Pick<ListView, 'search' | 'status' | 'sortKey' | 'sortDirection'>;

/** Applies the search, the status filter and the sort order to the full list. */
export function getVisiblePayments(payments: Payment[], view: ViewSettings) {
  const search = view.search.trim().toLowerCase();
  const direction = view.sortDirection === 'ascending' ? 1 : -1;

  return payments
    .filter((payment) => view.status === 'all' || payment.status === view.status)
    .filter((payment) => payment.payee.toLowerCase().includes(search))
    .sort((a, b) => {
      if (view.sortKey === 'amount') return (a.amount - b.amount) * direction;
      return a[view.sortKey].localeCompare(b[view.sortKey]) * direction;
    });
}
