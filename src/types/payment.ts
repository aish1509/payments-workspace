export type PaymentStatus = 'scheduled' | 'paid' | 'failed' | 'paused';
export type Frequency = 'weekly' | 'monthly' | 'quarterly' | 'yearly';
export type FailureReason = 'card_expired' | 'insufficient_funds' | 'bank_declined';

export interface PaymentEvent {
  date: string;
  description: string;
}

export interface Payment {
  id: string;
  payee: string;
  /** In cents, so that adding amounts never loses a penny to rounding. */
  amount: number;
  frequency: Frequency;
  /** A calendar date such as 2027-01-15, with no time or time zone. */
  nextDate: string;
  status: PaymentStatus;
  methodId: string;
  failureReason?: FailureReason;
  /** Newest first. */
  history: PaymentEvent[];
}

export type NewPayment = Pick<Payment, 'payee' | 'amount' | 'frequency' | 'nextDate' | 'methodId'>;

export type BulkAction = 'retry' | 'pause' | 'resume';

export interface BulkResult {
  succeeded: string[];
  failed: { id: string; payee: string; message: string }[];
}
