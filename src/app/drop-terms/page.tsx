import type { Metadata } from 'next';
import { DropTerms } from './DropTerms';

export const metadata: Metadata = { title: 'Drop 01 terms · PassPrivé', robots: { index: false } };

export default function DropTermsPage() {
  return <DropTerms />;
}
