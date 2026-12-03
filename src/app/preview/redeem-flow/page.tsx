import type { Metadata } from 'next';
import { Flow } from '@/components/redeem-flow/Flow';

// Internal QA page: every state of the redeem flow side by side. Not linked from the site.
export const metadata: Metadata = {
  title: 'Redeem flow, all states · internal preview',
  robots: { index: false, follow: false },
};

export default function RedeemFlowPreview() {
  return <Flow />;
}
