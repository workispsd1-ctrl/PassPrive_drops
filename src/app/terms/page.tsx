import type { Metadata } from 'next';
import { LegalPlaceholder } from '@/components/legal/LegalPlaceholder';

export const metadata: Metadata = { title: 'Terms · PassPrivé', robots: { index: false } };

export default function TermsPage() {
  return (
    <LegalPlaceholder
      title="Terms"
      needs={[
        'Early member terms: who can redeem, one code per mobile number, minimum age.',
        'Founding membership terms: what is paid, when the 12 months start, credits issue and expiry, refunds if the launch slips, renewal.',
        'Seller details: legal name, BRN, address, VAT status.',
      ]}
    />
  );
}
