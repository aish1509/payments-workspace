import { useState } from 'react';
import { Link } from 'react-router';
import { getErrorMessage, useGetPaymentsQuery } from '../../api/paymentsApi';
import { useAppDispatch, useAppSelector } from '../../app/store';
import { Button } from '../../components/Button';
import { LoadingRows } from '../../components/LoadingRows';
import { Notice } from '../../components/Notice';
import { PageHeading } from '../../components/PageHeading';
import type { BulkAction, BulkResult } from '../../types/payment';
import { BulkActions } from './BulkActions';
import { BulkResultNotice } from './BulkResultNotice';
import { getVisiblePayments } from './getVisiblePayments';
import { filtersCleared } from './listViewSlice';
import { PaymentFilters } from './PaymentFilters';
import styles from './PaymentsPage.module.css';
import { PaymentsTable } from './PaymentsTable';

export function PaymentsPage() {
  const dispatch = useAppDispatch();
  const view = useAppSelector((state) => state.listView);
  const { data: payments, error, isFetching, refetch } = useGetPaymentsQuery();
  const [lastResult, setLastResult] = useState<{ action: BulkAction; result: BulkResult }>();

  function renderList() {
    if (!payments && error) {
      return (
        <Notice tone="error" title="We couldn’t load your payments">
          <p>{getErrorMessage(error)}</p>
          <Button isBusy={isFetching} busyLabel="Trying again…" onClick={refetch}>
            Try again
          </Button>
        </Notice>
      );
    }

    if (!payments) return <LoadingRows label="Loading payments" />;

    const visiblePayments = getVisiblePayments(payments, view);

    if (visiblePayments.length === 0) {
      return (
        <div className={styles.empty}>
          <h2>No payments match</h2>
          <p>Try a different name or status.</p>
          <Button variant="secondary" onClick={() => dispatch(filtersCleared())}>
            Clear filters
          </Button>
        </div>
      );
    }

    return (
      <>
        <BulkActions onDone={(action, result) => setLastResult({ action, result })} />
        <PaymentsTable payments={visiblePayments} />
      </>
    );
  }

  return (
    <>
      <title>All payments | Payments workspace</title>
      <div className={styles.top}>
        <PageHeading>Recurring payments</PageHeading>
        <Link to="/payments/new" className={styles.newPayment}>
          Set up a payment
        </Link>
      </div>
      {lastResult && (
        <BulkResultNotice
          action={lastResult.action}
          result={lastResult.result}
          onDismiss={() => setLastResult(undefined)}
        />
      )}
      <PaymentFilters payments={payments ?? []} />
      {renderList()}
    </>
  );
}
