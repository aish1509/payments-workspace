import { useAppDispatch, useAppSelector } from '../../app/store';
import { Field } from '../../components/Field';
import type { Payment } from '../../types/payment';
import { searchChanged, statusChanged } from './listViewSlice';
import type { StatusFilter } from './listViewSlice';
import styles from './PaymentFilters.module.css';

const statusOptions: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'failed', label: 'Failed' },
  { value: 'scheduled', label: 'Scheduled' },
  { value: 'paid', label: 'Paid' },
  { value: 'paused', label: 'Paused' },
];

export function PaymentFilters({ payments }: { payments: Payment[] }) {
  const dispatch = useAppDispatch();
  const { search, status } = useAppSelector((state) => state.listView);

  function countPayments(value: StatusFilter) {
    if (value === 'all') return payments.length;
    return payments.filter((payment) => payment.status === value).length;
  }

  return (
    <div className={styles.filters}>
      <div className={styles.search}>
        <Field label="Search by name">
          {(inputProps) => (
            <input
              {...inputProps}
              type="search"
              value={search}
              onChange={(event) => dispatch(searchChanged(event.target.value))}
            />
          )}
        </Field>
      </div>
      <div role="group" aria-label="Filter by status" className={styles.statuses}>
        {statusOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={option.value === status}
            onClick={() => dispatch(statusChanged(option.value))}
          >
            {option.label} {payments.length > 0 && <span>{countPayments(option.value)}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
