import type { Metadata } from 'next';
import { LegalPlaceholder } from '@/components/legal/LegalPlaceholder';

export const metadata: Metadata = { title: 'Privacy Notice · PassPrivé', robots: { index: false } };

export default function PrivacyPage() {
  return (
    <LegalPlaceholder
      title="Privacy Notice"
      needs={[
        'Controller identity and privacy contact (Data Protection Act 2017, s.23).',
        'Why the mobile number is collected, who receives it (SMS and WhatsApp providers, countries), retention period.',
        'Rights: access, correction, deletion, objecting to marketing, withdrawing consent, complaint to the Data Protection Commissioner.',
        'Opt-out method used in every message.',
      ]}
    />
  );
}
