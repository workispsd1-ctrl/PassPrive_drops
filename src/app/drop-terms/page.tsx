import type { Metadata } from 'next';
import { dropDoors } from '@/server/drop-doors';
import { DropTerms } from './DropTerms';

export const metadata: Metadata = { title: 'Drop terms · PassPrivé', robots: { index: false } };

export default async function DropTermsPage() {
  const doors = await dropDoors();
  return <DropTerms doors={doors} />;
}
