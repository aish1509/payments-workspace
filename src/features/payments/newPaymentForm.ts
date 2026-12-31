import type { Frequency, NewPayment } from '../../types/payment';
import { parseMoney } from '../../utils/money';

/** What has been typed so far. Everything is text until it has been checked. */
export interface FormValues {
  payee: string;
  amount: string;
  frequency: Frequency;
  nextDate: string;
  methodId: string;
}

export type FormErrors = Partial<Record<keyof FormValues, string>>;

export const emptyForm: FormValues = {
  payee: '',
  amount: '',
  frequency: 'monthly',
  nextDate: '',
  methodId: '',
};

const MAX_AMOUNT_CENTS = 100_000_00;

export function checkPayeeStep(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const amount = parseMoney(values.amount);

  if (!values.payee.trim()) errors.payee = 'Enter who you’re paying.';

  if (!values.amount.trim()) errors.amount = 'Enter an amount.';
  else if (amount === null) errors.amount = 'Enter the amount as a number, such as 1250.50.';
  else if (amount === 0) errors.amount = 'Enter an amount above $0.';
  else if (amount > MAX_AMOUNT_CENTS) errors.amount = 'Enter $100,000 or less.';

  return errors;
}

export function checkScheduleStep(values: FormValues, today: string): FormErrors {
  const errors: FormErrors = {};

  if (!values.nextDate) errors.nextDate = 'Choose the date of the first payment.';
  // Dates written as year-month-day sort in calendar order, so comparing the text is safe.
  else if (values.nextDate < today) errors.nextDate = 'Choose today or a later date.';

  if (!values.methodId) errors.methodId = 'Choose how you want to pay.';

  return errors;
}

/** Only call this once both steps have passed their checks. */
export function toNewPayment(values: FormValues): NewPayment {
  return { ...values, payee: values.payee.trim(), amount: parseMoney(values.amount) ?? 0 };
}
