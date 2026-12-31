import { createApi } from '@reduxjs/toolkit/query/react';
import type { BaseQueryFn } from '@reduxjs/toolkit/query/react';
import type { BulkAction, BulkResult, NewPayment, Payment } from '../types/payment';
import { mockServer } from './mockServer';
import type { ApiError, ApiRequest } from './mockServer';

// To use a real backend, replace this with fetchBaseQuery({ baseUrl }).
const baseQuery: BaseQueryFn<ApiRequest, unknown, ApiError> = (request) =>
  mockServer.handle(request);

export const paymentsApi = createApi({
  reducerPath: 'paymentsApi',
  baseQuery,
  tagTypes: ['Payment'],
  endpoints: (build) => ({
    getPayments: build.query<Payment[], void>({
      query: () => ({ method: 'GET', url: '/payments' }),
      providesTags: ['Payment'],
    }),
    getPayment: build.query<Payment, string>({
      query: (id) => ({ method: 'GET', url: `/payments/${id}` }),
      providesTags: ['Payment'],
    }),
    createPayment: build.mutation<Payment, NewPayment>({
      query: (body) => ({ method: 'POST', url: '/payments', body }),
      invalidatesTags: (_result, error) => (error ? [] : ['Payment']),
    }),
    retryPayment: build.mutation<Payment, { id: string; methodId: string }>({
      query: ({ id, methodId }) => ({
        method: 'POST',
        url: `/payments/${id}/retry`,
        body: { methodId },
      }),
      // Refresh even when it fails, because the failed attempt is added to the history.
      invalidatesTags: ['Payment'],
    }),
    updatePayments: build.mutation<BulkResult, { action: BulkAction; ids: string[] }>({
      query: (body) => ({ method: 'POST', url: '/payments/bulk', body }),
      invalidatesTags: ['Payment'],
    }),
  }),
});

export const {
  useGetPaymentsQuery,
  useGetPaymentQuery,
  useCreatePaymentMutation,
  useRetryPaymentMutation,
  useUpdatePaymentsMutation,
} = paymentsApi;

/** Every failed request should end up as a sentence we can show. */
export function getErrorMessage(error: unknown) {
  if (typeof error === 'object' && error !== null && 'message' in error) {
    return String(error.message);
  }
  return 'Something went wrong. Try again.';
}
