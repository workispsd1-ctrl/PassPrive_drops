'use client';

import { useState } from 'react';
import type { Tier } from '@/lib/api-types';
import { useReveal } from '@/lib/useReveal';
import { TiersView } from './TiersView';
import './Tiers.css';

const AMOUNT: Record<Tier, string> = { starter: '100', plus: '4,000', black: '7,000' };

/**
 * Founding membership pre-sale: "pay X today, get X back as Privé Credits". The equation at the top
 * follows the tier the visitor picks or hovers; the card buttons open /membership/checkout#<tier>.
 */
export function Tiers({ exampleTier = 'black' }: { exampleTier?: Tier }) {
  const rootRef = useReveal();
  const [tier, setTier] = useState<Tier>(exampleTier);
  const pick = (k: Tier) => () => setTier(k);
  const amount = AMOUNT[tier];
  return (
    <TiersView
      rootRef={rootRef}
      m={{
        isStarter: tier === 'starter',
        isPlus: tier === 'plus',
        isBlack: tier === 'black',
        optStarter: tier === 'starter' ? 'is-on' : '',
        optPlus: tier === 'plus' ? 'is-on' : '',
        optBlack: tier === 'black' ? 'is-on' : '',
        pickStarter: pick('starter'),
        pickPlus: pick('plus'),
        pickBlack: pick('black'),
        eqLabel: `Pay MUR ${amount} today, get ${amount} Privé Credits back when the app launches.`,
      }}
    />
  );
}
