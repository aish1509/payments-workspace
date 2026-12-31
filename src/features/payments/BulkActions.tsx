import { useState } from 'react';
import { getErrorMessage, useUpdatePaymentsMutation } from '../../api/paymentsApi';
import { useAppDispatch, useAppSelector } from '../../app/store';
import { Button } from '../../components/Button';
import { Notice } from '../../components/Notice';
import type { BulkAction, BulkResult } from '../../types/payment';
import styles from './BulkActions.module.css';
import { selectionChanged } from './listViewSlice';

const actions: { value: BulkAction; label: string; busyLabel: string }[] = [
  { value: 'retry', label: 'Retry', busyLabel: 'Retrying…' },
  { value: 'pause', label: 'Pause', busyLabel: 'Pausing…' },
  { value: 'resume', label: 'Resume', busyLabel: 'Resuming…' },
];

interface BulkActionsProps {
  onDone: (action: BulkAction, result: BulkResult) => void;
}

export function BulkActions({ onDone }: BulkActionsProps) {
  const dispatch = useAppDispatch();
  const selectedIds = useAppSelector((state) => state.listView.selectedIds);
  const [updatePayments, { isLoading, error }] = useUpdatePaymentsMutation();
  const [currentAction, setCurrentAction] = useState<BulkAction>();

  async function handleAction(action: BulkAction) {
    if (isLoading) return;
    setCurrentAction(action);

    const response = await updatePayments({ action, ids: selectedIds });
    if (response.data) {
      dispatch(selectionChanged([]));
      onDone(action, response.data);
    }
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.bar}>
        <p role="status">
          {selectedIds.length === 0
            ? 'Select payments to retry, pause or resume them.'
            : `${selectedIds.length} selected`}
        </p>
        {selectedIds.length > 0 && (
          <div className={styles.buttons}>
            {actions.map((action) => (
              <Button
                key={action.value}
                variant="secondary"
                isBusy={isLoading && currentAction === action.value}
                busyLabel={action.busyLabel}
                onClick={() => handleAction(action.value)}
              >
                {action.label}
              </Button>
            ))}
          </div>
        )}
      </div>
      {error && selectedIds.length > 0 && (
        <Notice tone="error" title="Nothing was changed">
          <p>{getErrorMessage(error)}</p>
        </Notice>
      )}
    </div>
  );
}
