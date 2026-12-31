import type { PaymentStatus } from '../types/payment';
import styles from './StatusBadge.module.css';

const labels: Record<PaymentStatus, string> = {
  scheduled: 'Scheduled',
  paid: 'Paid',
  failed: 'Failed',
  paused: 'Paused',
};

export function StatusBadge({ status }: { status: PaymentStatus }) {
  return <span className={`${styles.badge} ${styles[status]}`}>{labels[status]}</span>;
}
