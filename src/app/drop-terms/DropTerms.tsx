'use client';

import { LegalPage } from '@/components/legal/LegalPage';
import { MAIN_SITE_URL } from '@/lib/drop';
import { useDropInfo } from '@/lib/useDropInfo';
import type { DropDoor } from '@/lib/doors';

export function DropTerms({ doors }: { doors: DropDoor[] }) {
  const info = useDropInfo();
  const end = (t: string) => t.trim().replace(/([^.!?])$/, '$1.');
  const points = [
    ...doors.map((d) => `At ${d.name}, ${d.place}: ${end(d.support)} Dine-in only.`),
    `Valid${info?.endDate ? ` until ${info.endDate}` : ' while the drop is live'}, while codes last${info?.maxPerTable ? `, up to ${info.maxPerTable} per table` : ''}.`,
    'One sign-up per mobile number. It can be redeemed once a day at each drop restaurant, using the 4-digit PIN the merchant gives you before you pay. No cash alternative.',
    'Each deal applies only as described for that restaurant.',
  ];
  return (
    <LegalPage title="Drop terms" lead="The short version of what each drop includes." points={points}>
      <p className="pp-lead">
        {'These terms add to the PassPrivé '}
        <a className="pp-link" href={`${MAIN_SITE_URL}/terms`}>Terms</a>
        {' and '}
        <a className="pp-link" href={`${MAIN_SITE_URL}/privacy`}>Privacy Notice</a>.
      </p>
    </LegalPage>
  );
}
