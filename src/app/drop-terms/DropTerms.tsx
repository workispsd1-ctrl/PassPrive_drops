'use client';

import { LegalPage } from '@/components/legal/LegalPage';
import { MAIN_SITE_URL } from '@/lib/drop';
import { useDropInfo } from '@/lib/useDropInfo';

export function DropTerms() {
  const info = useDropInfo();
  const points = [
    `At Cyclone, Cybercity Ebène: a complimentary Homemade Iced Tea with any Chicken Burger, 1 Mini Moelleux Choco with an Entrecôte de Bœuf, Filet de Saumon or Magret de Canard, or a Thé Artisanal with any Pizza${info?.maxPerTable ? `, up to ${info.maxPerTable} per table` : ''}. Dine-in only.`,
    `Valid${info?.endDate ? ` until ${info.endDate}` : ' while the drop is live'}, while codes last${info?.codesTotal ? ` (${info.codesTotal} codes in this drop)` : ''}.`,
    'One code per mobile number, used once. Show the code to staff before you pay. No cash alternative.',
    'The free item comes with the matching dish only. No alcohol is offered as part of this drop.',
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
