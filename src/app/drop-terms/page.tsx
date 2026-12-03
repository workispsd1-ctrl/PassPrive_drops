import type { Metadata } from 'next';
import { LegalPlaceholder } from '@/components/legal/LegalPlaceholder';

export const metadata: Metadata = { title: 'Drop 01 terms · PassPrivé', robots: { index: false } };

export default function DropTermsPage() {
  return (
    <LegalPlaceholder
      title="Drop 01 terms"
      needs={[
        'Valid [START DATE] to [END DATE] at CocoChill, [ADDRESS]. Dine-in only. Closed on Tuesdays [CONFIRM].',
        'One free mocktail from [ELIGIBLE MOCKTAILS] with each [ELIGIBLE DISHES] ordered, up to [MAX PER TABLE] per table.',
        'One code per mobile number, one use. [CODES TOTAL] codes. Not combinable with other offers [CONFIRM]. No cash alternative.',
      ]}
    />
  );
}
