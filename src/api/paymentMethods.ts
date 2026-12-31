export interface PaymentMethod {
  id: string;
  label: string;
  expired?: boolean;
}

export const paymentMethods: PaymentMethod[] = [
  { id: 'visa-4417', label: 'Visa ending in 4417', expired: true },
  { id: 'mastercard-2093', label: 'Mastercard ending in 2093' },
  { id: 'chequing-6610', label: 'Chequing account ending in 6610' },
];

export const usableMethods = paymentMethods.filter((method) => !method.expired);

export function getMethodLabel(id: string) {
  return paymentMethods.find((method) => method.id === id)?.label ?? 'Unknown method';
}
