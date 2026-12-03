import type { Metadata } from 'next';
import { Validate } from '@/components/merchant-validate/Validate';
import './page.css';

// Staff-only screen. TODO before launch: put it behind venue authentication (PIN or login), see docs/HANDOFF.md.
export const metadata: Metadata = {
  title: 'Validate a code · PassPrivé for CocoChill',
  robots: { index: false, follow: false },
};

export default function ValidatePage() {
  return (
    <div className="val-page">
      <Validate />
    </div>
  );
}
