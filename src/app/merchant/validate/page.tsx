import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal/LegalPage';

// The old public staff screen. Codes are now validated in the PassPrivé partner dashboard (Privé Drops),
// which checks the staff member's restaurant before anything is redeemed.
export const metadata: Metadata = {
  title: 'Validate a code · PassPrivé Drops',
  robots: { index: false, follow: false },
};

export default function ValidatePage() {
  return (
    <LegalPage
      title="Validate codes in your dashboard"
      lead="Drop codes are now validated in the PassPrivé partner dashboard."
      points={[
        'Sign in to the partner dashboard with your restaurant account.',
        'Open Privé Drops in the sidebar.',
        "Type the 6 digits on the guest's screen and tap Validate.",
      ]}
    />
  );
}
