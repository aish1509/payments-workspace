import type { FailureReason, Frequency, Payment, PaymentStatus } from '../types/payment';
import { addDays, toIsoDate } from '../utils/dates';

interface Seed {
  payee: string;
  amount: number;
  frequency: Frequency;
  /** Days from today. Negative numbers are in the past. */
  due: number;
  status: PaymentStatus;
  methodId: string;
  failureReason?: FailureReason;
}

const seeds: Seed[] = [
  {
    payee: 'Harbour Street Offices',
    amount: 240000,
    frequency: 'monthly',
    due: -1,
    status: 'failed',
    methodId: 'visa-4417',
    failureReason: 'card_expired',
  },
  {
    payee: 'Northwind Cloud Hosting',
    amount: 31000,
    frequency: 'monthly',
    due: -3,
    status: 'paid',
    methodId: 'mastercard-2093',
  },
  {
    payee: 'Swift Lane Couriers',
    amount: 14550,
    frequency: 'weekly',
    due: -2,
    status: 'paid',
    methodId: 'mastercard-2093',
  },
  {
    payee: 'Pixel & Grid Software',
    amount: 8900,
    frequency: 'monthly',
    due: -2,
    status: 'failed',
    methodId: 'mastercard-2093',
    failureReason: 'bank_declined',
  },
  {
    payee: 'Lakeview Insurance',
    amount: 52000,
    frequency: 'quarterly',
    due: 9,
    status: 'scheduled',
    methodId: 'chequing-6610',
  },
  {
    payee: 'Bright Desk Cleaning',
    amount: 36000,
    frequency: 'monthly',
    due: -4,
    status: 'failed',
    methodId: 'chequing-6610',
    failureReason: 'insufficient_funds',
  },
  {
    payee: 'Maple Internet',
    amount: 12999,
    frequency: 'monthly',
    due: 4,
    status: 'scheduled',
    methodId: 'mastercard-2093',
  },
  {
    payee: 'Corner Roast Coffee',
    amount: 7425,
    frequency: 'weekly',
    due: 2,
    status: 'scheduled',
    methodId: 'mastercard-2093',
  },
  {
    payee: 'Ledger & Co Accounting',
    amount: 95000,
    frequency: 'quarterly',
    due: 21,
    status: 'scheduled',
    methodId: 'chequing-6610',
  },
  {
    payee: 'Parkside Storage',
    amount: 18500,
    frequency: 'monthly',
    due: 12,
    status: 'paused',
    methodId: 'visa-4417',
  },
  {
    payee: 'Signal Phone Plans',
    amount: 26475,
    frequency: 'monthly',
    due: -6,
    status: 'paid',
    methodId: 'chequing-6610',
  },
  {
    payee: 'Fernway Plant Care',
    amount: 6000,
    frequency: 'monthly',
    due: -1,
    status: 'failed',
    methodId: 'visa-4417',
    failureReason: 'card_expired',
  },
  {
    payee: 'Union Print Shop',
    amount: 21030,
    frequency: 'monthly',
    due: 15,
    status: 'scheduled',
    methodId: 'mastercard-2093',
  },
  {
    payee: 'Tidewater Water Delivery',
    amount: 4850,
    frequency: 'weekly',
    due: 3,
    status: 'paused',
    methodId: 'mastercard-2093',
  },
  {
    payee: 'Safeguard Alarm Services',
    amount: 5999,
    frequency: 'monthly',
    due: -8,
    status: 'paid',
    methodId: 'mastercard-2093',
  },
  {
    payee: 'Domain Registry',
    amount: 4200,
    frequency: 'yearly',
    due: 47,
    status: 'scheduled',
    methodId: 'chequing-6610',
  },
];

export const failureDescriptions: Record<FailureReason, string> = {
  card_expired: 'The card has expired',
  insufficient_funds: 'There wasn’t enough money in the account',
  bank_declined: 'The bank declined the payment',
};

export function createSeedPayments(today: Date): Payment[] {
  return seeds.map((seed, index) => {
    const { due, ...details } = seed;
    const history = [{ date: toIsoDate(addDays(today, -40)), description: 'Payment went through' }];

    if (seed.status === 'paid') {
      history.unshift({
        date: toIsoDate(addDays(today, due)),
        description: 'Payment went through',
      });
    }
    if (seed.status === 'paused') {
      history.unshift({ date: toIsoDate(addDays(today, -5)), description: 'Payments paused' });
    }
    if (seed.failureReason) {
      history.unshift({
        date: toIsoDate(addDays(today, due)),
        description: `Payment failed: ${failureDescriptions[seed.failureReason].toLowerCase()}`,
      });
    }

    return {
      ...details,
      id: String(index + 1),
      nextDate: toIsoDate(addDays(today, due)),
      history,
    };
  });
}
