import type { BulkAction, BulkResult, NewPayment, Payment } from '../types/payment';
import { toIsoDate } from '../utils/dates';
import { getMethodLabel, paymentMethods } from './paymentMethods';
import { createSeedPayments } from './seedPayments';

/**
 * A stand-in for a real backend. It answers REST-style requests from memory,
 * with a delay, and can fail in the ways a real one would.
 */
export interface ApiRequest {
  method: 'GET' | 'POST';
  url: string;
  body?: unknown;
}

export interface ApiError {
  status: number;
  message: string;
}

type ApiResponse = { data: unknown } | { error: ApiError };

const DEFAULT_DELAY_MS = 600;

let payments = createSeedPayments(new Date());
let delayMs = DEFAULT_DELAY_MS;
let offline = false;

function addHistory(payment: Payment, description: string) {
  payment.history = [{ date: toIsoDate(new Date()), description }, ...payment.history];
}

/** Tries to take the payment again. Returns an error message if it still can't go through. */
function retryPayment(payment: Payment, methodId: string) {
  const method = paymentMethods.find((candidate) => candidate.id === methodId);

  if (!method || method.expired) {
    return 'This card has expired. Choose another way to pay.';
  }
  if (payment.failureReason === 'bank_declined' && payment.methodId === methodId) {
    addHistory(payment, 'Retry failed: the bank declined the payment');
    return 'The bank declined it again. Choose another way to pay, or call the bank.';
  }

  payment.status = 'paid';
  payment.methodId = methodId;
  delete payment.failureReason;
  addHistory(payment, `Payment went through with ${getMethodLabel(methodId)}`);
  return null;
}

function runBulkAction(action: BulkAction, ids: string[]): BulkResult {
  const result: BulkResult = { succeeded: [], failed: [] };

  for (const payment of payments.filter((candidate) => ids.includes(candidate.id))) {
    let problem: string | null = null;

    if (action === 'retry') {
      problem =
        payment.status === 'failed'
          ? retryPayment(payment, payment.methodId)
          : 'Only failed payments can be retried.';
    } else if (action === 'pause') {
      if (payment.status === 'scheduled' || payment.status === 'paid') {
        payment.status = 'paused';
        addHistory(payment, 'Payments paused');
      } else {
        problem = 'Only scheduled or paid payments can be paused.';
      }
    } else if (payment.status === 'paused') {
      payment.status = 'scheduled';
      addHistory(payment, 'Payments resumed');
    } else {
      problem = 'Only paused payments can be resumed.';
    }

    if (problem) {
      result.failed.push({ id: payment.id, payee: payment.payee, message: problem });
    } else {
      result.succeeded.push(payment.id);
    }
  }

  return result;
}

function createPayment(details: NewPayment): Payment {
  const payment: Payment = {
    ...details,
    id: String(payments.length + 1),
    status: 'scheduled',
    history: [{ date: toIsoDate(new Date()), description: 'Payment set up' }],
  };
  payments = [payment, ...payments];
  return payment;
}

function route({ method, url, body }: ApiRequest): ApiResponse {
  if (method === 'GET' && url === '/payments') return { data: payments };
  if (method === 'POST' && url === '/payments') return { data: createPayment(body as NewPayment) };

  if (method === 'POST' && url === '/payments/bulk') {
    const { action, ids } = body as { action: BulkAction; ids: string[] };
    return { data: runBulkAction(action, ids) };
  }

  const [, id, subPath] = url.match(/^\/payments\/([^/]+)(\/retry)?$/) ?? [];
  const payment = payments.find((candidate) => candidate.id === id);

  if (!payment) return { error: { status: 404, message: 'We couldn’t find that payment.' } };
  if (method === 'GET' && !subPath) return { data: payment };

  if (method === 'POST' && subPath) {
    const problem = retryPayment(payment, (body as { methodId: string }).methodId);
    return problem ? { error: { status: 422, message: problem } } : { data: payment };
  }

  return { error: { status: 405, message: 'That request isn’t supported.' } };
}

export const mockServer = {
  async handle(request: ApiRequest): Promise<ApiResponse> {
    await new Promise((resolve) => setTimeout(resolve, delayMs));

    if (offline) {
      return {
        error: { status: 503, message: 'We can’t reach the server. Check your connection.' },
      };
    }

    // Copy the response, as a network would, so the app can't change server data by accident.
    return JSON.parse(JSON.stringify(route(request)));
  },

  setOffline(value: boolean) {
    offline = value;
  },

  /** Puts everything back to the start. Used between tests. */
  reset({ delay = DEFAULT_DELAY_MS } = {}) {
    payments = createSeedPayments(new Date());
    offline = false;
    delayMs = delay;
  },
};
