'use client';

import { LegalPage } from '@/components/legal/LegalPage';
import { MAIN_SITE_URL } from '@/lib/drop';
import { useDropInfo } from '@/lib/useDropInfo';

export function DropTerms() {
  const info = useDropInfo();
  const points = [
    `One free mocktail with every plate ordered at CocoChill, Pointe aux Canonniers${info?.maxPerTable ? `, up to ${info.maxPerTable} per table` : ''}. Dine-in only. Closed on Tuesdays.`,
    `Valid${info?.endDate ? ` until ${info.endDate}` : ' while the drop is live'}, while codes last${info?.codesTotal ? ` (${info.codesTotal} codes in this drop)` : ''}.`,
    'One code per mobile number, used once. Show the code to staff before you pay. No cash alternative.',
    'Strictly mocktails: no alcohol is offered as part of this drop.',
  ];
  return (
    <LegalPage title="Drop 01 terms" lead="The short version of what this drop includes." points={points}>
      <p className="pp-lead">
        {'These terms add to the PassPrivé '}
        <a className="pp-link" href={`${MAIN_SITE_URL}/terms`}>Terms</a>
        {' and '}
        <a className="pp-link" href={`${MAIN_SITE_URL}/privacy`}>Privacy Notice</a>.
      </p>
    </LegalPage>
  );
}
