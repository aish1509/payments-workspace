import { useState } from 'react';
import { getErrorMessage, useRetryPaymentMutation } from '../../api/paymentsApi';
import { usableMethods } from '../../api/paymentMethods';
import { Button } from '../../components/Button';
import { Field } from '../../components/Field';
import type { FailureReason, Payment } from '../../types/payment';
import { formatMoney } from '../../utils/money';
import styles from './RetryPayment.module.css';

const advice: Record<FailureReason, { title: string; text: string }> = {
  card_expired: {
    title: 'The card has expired',
    text: 'Choose another way to pay, then try again.',
  },
  insufficient_funds: {
    title: 'There wasn’t enough money in the account',
    text: 'Top up the account or choose another way to pay, then try again.',
  },
  bank_declined: {
    title: 'The bank declined this payment',
    text: 'You can try once more, choose another way to pay, or call the bank.',
  },
};

interface RetryPaymentProps {
  payment: Payment;
  onSuccess: () => void;
}

export function RetryPayment({ payment, onSuccess }: RetryPaymentProps) {
  const currentMethodWorks = usableMethods.some((method) => method.id === payment.methodId);
  const [methodId, setMethodId] = useState(currentMethodWorks ? payment.methodId : '');
  const [fieldError, setFieldError] = useState('');
  const [retryPayment, { isLoading, isSuccess, error }] = useRetryPaymentMutation();

  const { title, text } = advice[payment.failureReason ?? 'bank_declined'];

  async function handleSubmit() {
    if (!methodId) {
      setFieldError('Choose how you want to pay.');
      return;
    }

    const response = await retryPayment({ id: payment.id, methodId });
    if (response.data) onSuccess();
  }

  return (
    <section className={styles.panel}>
      <h2>{title}</h2>
      <p>{text}</p>
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          void handleSubmit();
        }}
      >
        <Field label="Pay with" error={fieldError || (error && getErrorMessage(error))}>
          {(inputProps) => (
            <select
              {...inputProps}
              value={methodId}
              onChange={(event) => {
                setMethodId(event.target.value);
                setFieldError('');
              }}
            >
              {!currentMethodWorks && <option value="">Choose one</option>}
              {usableMethods.map((method) => (
                <option key={method.id} value={method.id}>
                  {method.label}
                </option>
              ))}
            </select>
          )}
        </Field>
        {/* Stay busy after it works, until this panel closes, so nobody can pay twice. */}
        <Button type="submit" isBusy={isLoading || isSuccess} busyLabel="Trying again…">
          Pay {formatMoney(payment.amount)}
        </Button>
      </form>
    </section>
  );
}
