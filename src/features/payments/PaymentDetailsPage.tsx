import { useState } from 'react';
import { Link, useLocation, useParams } from 'react-router';
import {
  getErrorMessage,
  useGetPaymentQuery,
  useUpdatePaymentsMutation,
} from '../../api/paymentsApi';
import { getMethodLabel } from '../../api/paymentMethods';
import { Button } from '../../components/Button';
import { LoadingRows } from '../../components/LoadingRows';
import { Notice } from '../../components/Notice';
import { PageHeading } from '../../components/PageHeading';
import { StatusBadge } from '../../components/StatusBadge';
import { formatDate } from '../../utils/dates';
import { formatMoney } from '../../utils/money';
import styles from './PaymentDetailsPage.module.css';
import { RetryPayment } from './RetryPayment';

export function PaymentDetailsPage() {
  const { id = '' } = useParams();
  const location = useLocation();
  const { data: payment, error, isFetching, refetch } = useGetPaymentQuery(id);
  const [updatePayments, pauseRequest] = useUpdatePaymentsMutation();
  const [wasRetried, setWasRetried] = useState(false);

  if (!payment) {
    return (
      <>
        <title>Payment details | Payments workspace</title>
        <PageHeading>Payment details</PageHeading>
        <div className={styles.section}>
          {error ? (
            <Notice tone="error" title="We couldn’t open this payment">
              <p>{getErrorMessage(error)}</p>
              <Button isBusy={isFetching} busyLabel="Trying again…" onClick={refetch}>
                Try again
              </Button>
            </Notice>
          ) : (
            <LoadingRows label="Loading payment" count={4} />
          )}
        </div>
        <Link to="/">Back to all payments</Link>
      </>
    );
  }

  const isPaused = payment.status === 'paused';

  return (
    <>
      <title>{`${payment.payee} | Payments workspace`}</title>
      <Link to="/" className={styles.back}>
        Back to all payments
      </Link>
      <PageHeading>{payment.payee}</PageHeading>

      {location.state?.justCreated && (
        <div className={styles.section}>
          <Notice tone="success" title="Payment set up">
            <p>The first payment is on {formatDate(payment.nextDate)}.</p>
          </Notice>
        </div>
      )}
      {wasRetried && payment.status === 'paid' && (
        <div className={styles.section}>
          <Notice tone="success" title="Payment went through" takesFocus>
            <p>
              {formatMoney(payment.amount)} was paid with {getMethodLabel(payment.methodId)}.
            </p>
          </Notice>
        </div>
      )}

      {payment.status === 'failed' && (
        <RetryPayment payment={payment} onSuccess={() => setWasRetried(true)} />
      )}

      <div className={styles.columns}>
        <section>
          <h2>Details</h2>
          <dl className={styles.details}>
            <dt>Status</dt>
            <dd>
              <StatusBadge status={payment.status} />
            </dd>
            <dt>Amount</dt>
            <dd>{formatMoney(payment.amount)}</dd>
            <dt>How often</dt>
            <dd className={styles.capitalized}>{payment.frequency}</dd>
            <dt>Date</dt>
            <dd>{formatDate(payment.nextDate)}</dd>
            <dt>Paid with</dt>
            <dd>{getMethodLabel(payment.methodId)}</dd>
          </dl>
          {payment.status !== 'failed' && (
            <Button
              variant="secondary"
              isBusy={pauseRequest.isLoading || isFetching}
              onClick={() =>
                updatePayments({ action: isPaused ? 'resume' : 'pause', ids: [payment.id] })
              }
            >
              {isPaused ? 'Resume payments' : 'Pause payments'}
            </Button>
          )}
          {pauseRequest.error && (
            <div className={styles.section}>
              <Notice tone="error" title="Nothing was changed">
                <p>{getErrorMessage(pauseRequest.error)}</p>
              </Notice>
            </div>
          )}
        </section>

        <section>
          <h2>History</h2>
          <ol className={styles.history}>
            {payment.history.map((event, index) => (
              <li key={payment.history.length - index}>
                <span>{formatDate(event.date)}</span>
                {event.description}
              </li>
            ))}
          </ol>
        </section>
      </div>
    </>
  );
}
