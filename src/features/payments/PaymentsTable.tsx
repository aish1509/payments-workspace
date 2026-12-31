import { Link } from 'react-router';
import { useAppDispatch, useAppSelector } from '../../app/store';
import { StatusBadge } from '../../components/StatusBadge';
import type { Payment } from '../../types/payment';
import { formatDate } from '../../utils/dates';
import { formatMoney } from '../../utils/money';
import { paymentToggled, selectionChanged, sorted } from './listViewSlice';
import type { SortKey } from './listViewSlice';
import styles from './PaymentsTable.module.css';

export function PaymentsTable({ payments }: { payments: Payment[] }) {
  const dispatch = useAppDispatch();
  const { selectedIds, sortKey, sortDirection } = useAppSelector((state) => state.listView);

  const allSelected = payments.every((payment) => selectedIds.includes(payment.id));
  const someSelected = selectedIds.length > 0 && !allSelected;

  function renderSortHeader(key: SortKey, label: string, className?: string) {
    const isSorted = key === sortKey;

    return (
      <th scope="col" className={className} aria-sort={isSorted ? sortDirection : undefined}>
        <button type="button" onClick={() => dispatch(sorted(key))}>
          {label}
          <span aria-hidden="true">{isSorted && (sortDirection === 'ascending' ? '▲' : '▼')}</span>
        </button>
      </th>
    );
  }

  return (
    <table className={styles.table}>
      <caption className="visually-hidden">Recurring payments</caption>
      <thead>
        <tr>
          <td className={styles.checkbox}>
            <label>
              <span className="visually-hidden">Select all payments shown</span>
              <input
                type="checkbox"
                checked={allSelected}
                ref={(input) => {
                  // "Some selected" can only be set from code, not in HTML.
                  if (input) input.indeterminate = someSelected;
                }}
                onChange={() =>
                  dispatch(selectionChanged(allSelected ? [] : payments.map(({ id }) => id)))
                }
              />
            </label>
          </td>
          {renderSortHeader('payee', 'Payee')}
          <th scope="col" className={styles.wideOnly}>
            Status
          </th>
          {renderSortHeader('nextDate', 'Date', styles.wideOnly)}
          {renderSortHeader('amount', 'Amount', styles.amount)}
        </tr>
      </thead>
      <tbody>
        {payments.map((payment) => (
          <tr key={payment.id} data-selected={selectedIds.includes(payment.id)}>
            <td className={styles.checkbox}>
              <label>
                <span className="visually-hidden">Select {payment.payee}</span>
                <input
                  type="checkbox"
                  checked={selectedIds.includes(payment.id)}
                  onChange={() => dispatch(paymentToggled(payment.id))}
                />
              </label>
            </td>
            <th scope="row">
              <Link to={`/payments/${payment.id}`}>{payment.payee}</Link>
              <span className={styles.secondary}>{payment.frequency}</span>
              <span className={styles.narrowOnly}>
                <StatusBadge status={payment.status} />
              </span>
            </th>
            <td className={styles.wideOnly}>
              <StatusBadge status={payment.status} />
            </td>
            <td className={styles.wideOnly}>{formatDate(payment.nextDate)}</td>
            <td className={styles.amount}>
              {formatMoney(payment.amount)}
              <span className={`${styles.secondary} ${styles.narrowOnly}`}>
                {formatDate(payment.nextDate)}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
