import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { getErrorMessage, useCreatePaymentMutation } from '../../api/paymentsApi';
import { getMethodLabel, usableMethods } from '../../api/paymentMethods';
import { Button } from '../../components/Button';
import { Field } from '../../components/Field';
import { Notice } from '../../components/Notice';
import { PageHeading } from '../../components/PageHeading';
import type { Frequency } from '../../types/payment';
import { formatDate, toIsoDate } from '../../utils/dates';
import { formatMoney } from '../../utils/money';
import { checkPayeeStep, checkScheduleStep, emptyForm, toNewPayment } from './newPaymentForm';
import type { FormErrors, FormValues } from './newPaymentForm';
import styles from './NewPaymentPage.module.css';

const steps = ['Who and how much', 'When and how', 'Check and confirm'];
const LAST_STEP = steps.length - 1;

const frequencies: { value: Frequency; label: string }[] = [
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'quarterly', label: 'Quarterly' },
  { value: 'yearly', label: 'Yearly' },
];

export function NewPaymentPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [createPayment, { isLoading, error }] = useCreatePaymentMutation();
  const formRef = useRef<HTMLFormElement>(null);
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const hasMovedStep = useRef(false);

  useEffect(() => {
    if (hasMovedStep.current) stepHeadingRef.current?.focus();
  }, [step]);

  useEffect(() => {
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [errors]);

  function updateValue<Name extends keyof FormValues>(name: Name, value: FormValues[Name]) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  function goToStep(nextStep: number) {
    hasMovedStep.current = true;
    setErrors({});
    setStep(nextStep);
  }

  async function handleSubmit() {
    if (step < LAST_STEP) {
      const foundErrors =
        step === 0 ? checkPayeeStep(values) : checkScheduleStep(values, toIsoDate(new Date()));

      if (Object.keys(foundErrors).length > 0) setErrors(foundErrors);
      else goToStep(step + 1);
      return;
    }

    const response = await createPayment(toNewPayment(values));
    if (response.data) {
      navigate(`/payments/${response.data.id}`, { state: { justCreated: true } });
    }
  }

  return (
    <div className={styles.page}>
      <title>Set up a payment | Payments workspace</title>
      <Link to="/" className={styles.back}>
        Back to all payments
      </Link>
      <PageHeading>Set up a payment</PageHeading>

      <form
        ref={formRef}
        noValidate
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault();
          void handleSubmit();
        }}
      >
        <div>
          <p className={styles.progress}>
            Step {step + 1} of {steps.length}
          </p>
          <h2 ref={stepHeadingRef} tabIndex={-1}>
            {steps[step]}
          </h2>
        </div>

        {step === 0 && (
          <>
            <Field label="Who are you paying?" error={errors.payee}>
              {(inputProps) => (
                <input
                  {...inputProps}
                  type="text"
                  autoComplete="off"
                  value={values.payee}
                  onChange={(event) => updateValue('payee', event.target.value)}
                />
              )}
            </Field>
            <Field label="Amount" hint="In Canadian dollars" error={errors.amount}>
              {(inputProps) => (
                <input
                  {...inputProps}
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  value={values.amount}
                  onChange={(event) => updateValue('amount', event.target.value)}
                />
              )}
            </Field>
          </>
        )}

        {step === 1 && (
          <>
            <Field label="How often?">
              {(inputProps) => (
                <select
                  {...inputProps}
                  value={values.frequency}
                  onChange={(event) => updateValue('frequency', event.target.value as Frequency)}
                >
                  {frequencies.map((frequency) => (
                    <option key={frequency.value} value={frequency.value}>
                      {frequency.label}
                    </option>
                  ))}
                </select>
              )}
            </Field>
            <Field label="First payment date" error={errors.nextDate}>
              {(inputProps) => (
                <input
                  {...inputProps}
                  type="date"
                  value={values.nextDate}
                  onChange={(event) => updateValue('nextDate', event.target.value)}
                />
              )}
            </Field>
            <Field label="Pay with" error={errors.methodId}>
              {(inputProps) => (
                <select
                  {...inputProps}
                  value={values.methodId}
                  onChange={(event) => updateValue('methodId', event.target.value)}
                >
                  <option value="">Choose one</option>
                  {usableMethods.map((method) => (
                    <option key={method.id} value={method.id}>
                      {method.label}
                    </option>
                  ))}
                </select>
              )}
            </Field>
          </>
        )}

        {step === LAST_STEP && (
          <dl className={styles.summary}>
            <dt>Paying</dt>
            <dd>{values.payee}</dd>
            <dt>Amount</dt>
            <dd>{formatMoney(toNewPayment(values).amount)}</dd>
            <dt>How often</dt>
            <dd>{frequencies.find(({ value }) => value === values.frequency)?.label}</dd>
            <dt>First payment</dt>
            <dd>{formatDate(values.nextDate)}</dd>
            <dt>Paid with</dt>
            <dd>{getMethodLabel(values.methodId)}</dd>
          </dl>
        )}

        {step === LAST_STEP && error && (
          <Notice tone="error" title="The payment wasn’t set up">
            <p>{getErrorMessage(error)} Your answers are still here.</p>
          </Notice>
        )}

        <div className={styles.buttons}>
          {step > 0 && (
            <Button variant="secondary" onClick={() => goToStep(step - 1)}>
              Back
            </Button>
          )}
          <Button type="submit" isBusy={isLoading} busyLabel="Setting up…">
            {step === LAST_STEP ? 'Set up payment' : 'Continue'}
          </Button>
        </div>
      </form>
    </div>
  );
}
