'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { api } from '@/lib/api';
import type { Tier } from '@/lib/api-types';
import { CheckoutView, type CheckoutModel } from './CheckoutView';
import './Checkout.css';

const TIERS: Record<Tier, CheckoutModel['t']> = {
  starter: { word: 'Starter', now: '100', was: '', save: '', credits: '100', pill: 'co-pill--starter' },
  plus: { word: 'Plus', now: '4,000', was: '8,000', save: '4,000', credits: '4,000', pill: 'co-pill--plus' },
  black: { word: 'Black', now: '7,000', was: '14,000', save: '7,000', credits: '7,000', pill: 'co-pill--black' },
};
const isTier = (v: string): v is Tier => v === 'starter' || v === 'plus' || v === 'black';

/**
 * Founding membership checkout (Choose, Review, Pay), opened from the tier cards as /membership/checkout#<tier>.
 * Payment is mocked: wire /api/membership/checkout to the payment provider and redirect to its page.
 */
export function Checkout({ initialTier = 'black', initialView = 'checkout' }: { initialTier?: Tier; initialView?: 'checkout' | 'done' }) {
  const [tier, setTier] = useState<Tier>(initialTier);
  const [method, setMethod] = useState<'' | '1' | '2' | '3'>('');
  const [view, setView] = useState(initialView);
  const [paying, setPaying] = useState(false);
  const [errMethod, setErrMethod] = useState(false);
  const doneRef = useRef<HTMLHeadingElement>(null);

  // The tier comes from the link's hash (#starter, #plus, #black).
  useEffect(() => {
    const read = () => {
      const h = window.location.hash.replace('#', '');
      if (isTier(h)) setTier(h);
    };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);

  const toTop = () => {
    const calm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
    setTimeout(() => doneRef.current?.focus({ preventScroll: true }), 120);
  };

  const done = view === 'done';
  const stage = done ? 4 : method ? 3 : 2;
  const rail = (n: number) => (n < stage ? 'is-done' : n === stage ? 'is-on' : '');
  const on = (b: boolean) => (b ? 'is-on' : '');
  const t = TIERS[tier];

  const m: CheckoutModel = {
    isCheckout: !done,
    isDone: done,
    r1: rail(1), r2: rail(2), r3: rail(3),
    t,
    hasWas: !!t.was,
    noWas: !t.was,
    isStarter: tier === 'starter', isPlus: tier === 'plus', isBlack: tier === 'black',
    clsStarter: on(tier === 'starter'), clsPlus: on(tier === 'plus'), clsBlack: on(tier === 'black'),
    pickStarter: () => setTier('starter'),
    pickPlus: () => setTier('plus'),
    pickBlack: () => setTier('black'),
    m1: method === '1', m2: method === '2', m3: method === '3',
    clsM1: on(method === '1'), clsM2: on(method === '2'), clsM3: on(method === '3'),
    pickM1: () => { setMethod('1'); setErrMethod(false); },
    pickM2: () => { setMethod('2'); setErrMethod(false); },
    pickM3: () => { setMethod('3'); setErrMethod(false); },
    methodNo: method || '1',
    methodsCls: errMethod ? 'is-err' : '',
    errMethod,
    paying,
    notPaying: !paying,
    pay: async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (paying) return;
      if (!method) {
        setErrMethod(true);
        return;
      }
      setPaying(true);
      setErrMethod(false);
      try {
        const res = await api.checkout({ tier, method });
        if (res.ok && res.redirectUrl) {
          window.location.assign(res.redirectUrl);
          return;
        }
        if (res.ok) {
          setView('done');
          toTop();
        }
      } finally {
        setPaying(false);
      }
    },
    restart: () => {
      setView('checkout');
      setMethod('');
      setPaying(false);
      setErrMethod(false);
      window.scrollTo(0, 0);
    },
  };
  return <CheckoutView m={m} doneRef={doneRef} />;
}
