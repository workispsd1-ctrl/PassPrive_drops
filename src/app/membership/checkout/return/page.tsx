import type { Metadata } from 'next';
import { CheckoutReturn } from '@/components/checkout/CheckoutReturn';

export const metadata: Metadata = {
  title: 'Payment · PassPrivé',
  robots: { index: false },
};

export default function CheckoutReturnPage() {
  return <CheckoutReturn />;
}
