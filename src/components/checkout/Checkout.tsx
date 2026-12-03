'use client';

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import type { PlansResponse, Tier } from '@/lib/api-types';
import { formatMuMobile, maskMuMobile, muMobileError, normaliseMuMobile } from '@/lib/phone';
import { CheckoutView, type CheckoutModel } from './CheckoutView';
import './Checkout.css';

/** Design prices. The amount charged always comes from the app's plans (/api/membership/plans). */
const TIERS: Record<Tier, CheckoutModel['t']> = {
  starter: { word: 'Starter', now: '100', was: '', save: '', credits: '100', pill: 'co-pill--starter' },
  plus: { word: 'Plus', now: '4,000', was: '8,000', save: '4,000', credits: '4,000', pill: 'co-pill--plus' },
  black: { word: 'Black', now: '7,000', was: '14,000', save: '7,000', credits: '7,000', pill: 'co-pill--black' },
};
const isTier = (v: string): v is Tier => v === 'starter' || v === 'plus' || v === 'black';
const fmt = (n: number) => n.toLocaleString('en-US');

/** Saved before leaving for iVeri, read back on /membership/checkout/return. */
export const CHECKOUT_KEY = 'pp_drops_checkout';
export type SavedCheckout = { sessionId: string; merchantTrace: string; tier: Tier };

function submitForm(url: string, fields: Record<string, string>) {
  const form = document.createElement('form');
  form.method = 'POST';
  form.action = url;
  for (const [name, value] of Object.entries(fields)) {
    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = name;
    input.value = value;
    form.appendChild(input);
  }
  document.body.appendChild(form);
  form.submit();
}

/**
 * Founding membership checkout (Choose, Review, Pay), opened from the tier cards as /membership/checkout#<tier>.
 * The member verifies their number (PassPrivé account, same SMS login as the app), then pays by card
 * through iVeri, the same MEMBERSHIP payment the app and passprive.com use.
 */
export function Checkout({
  initialTier = 'black',
  initialView = 'checkout',
  receipt,
}: {
  initialTier?: Tier;
  initialView?: 'checkout' | 'done';
  receipt?: { orderNo: string; masked: string };
}) {
  const router = useRouter();
  const [picked, setTier] = useState<Tier>(initialTier);
  const view = initialView;
  const [paying, setPaying] = useState(false);
  const [err, setErr] = useState('');
  const [plans, setPlans] = useState<Extract<PlansResponse, { ok: true }>['tiers'] | null>(null);

  const [acct, setAcct] = useState<CheckoutModel['acct']>('phone');
  const [masked, setMasked] = useState(receipt?.masked ?? '');
  const [phone, setPhoneValue] = useState('');
  const [otp, setOtpValue] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [signupToken, setSignupToken] = useState('');
  const [acctBusy, setAcctBusy] = useState(false);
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

  // Live prices, and whether this browser is already signed in.
  useEffect(() => {
    api.plans().then((p) => p.ok && setPlans(p.tiers)).catch(() => {});
    if (initialView === 'checkout') {
      api.me().then((r) => {
        if (r.signedIn) {
          setAcct('ready');
          setMasked(r.masked ?? '');
        }
      }).catch(() => {});
    }
  }, [initialView]);

  const starterOk = !plans || !!plans.starter;
  const tier: Tier = picked === 'starter' && !starterOk ? 'plus' : picked;

  useEffect(() => {
    if (initialView !== 'done') return;
    window.scrollTo(0, 0);
    doneRef.current?.focus({ preventScroll: true });
  }, [initialView]);

  // Design price, corrected to the plan's real amount if they differ.
  const base = TIERS[tier];
  const live = plans?.[tier];
  const t: CheckoutModel['t'] =
    live && fmt(live.now) !== base.now
      ? { ...base, now: fmt(live.now), credits: fmt(live.now), was: '', save: '' }
      : base;

  const done = view === 'done';
  const stage = done ? 4 : acct === 'ready' ? 3 : 2;
  const rail = (n: number) => (n < stage ? 'is-done' : n === stage ? 'is-on' : '');
  const on = (b: boolean) => (b ? 'is-on' : '');

  const sendCode = async () => {
    const d = normaliseMuMobile(phone);
    if (muMobileError(d)) {
      setErr('Enter your 8-digit mobile number, starting with 5.');
      return;
    }
    setAcctBusy(true);
    setErr('');
    try {
      const r = await api.memberOtpRequest({ phone: d });
      if (r.ok) {
        setOtpValue('');
        setAcct('otp');
      } else setErr(r.error);
    } catch {
      setErr('No connection. Check your internet and try again.');
    } finally {
      setAcctBusy(false);
    }
  };

  const acctNext = async () => {
    if (acctBusy) return;
    if (acct === 'phone') return sendCode();
    setAcctBusy(true);
    setErr('');
    const d = normaliseMuMobile(phone);
    try {
      if (acct === 'otp') {
        if (!/^\d{6}$/.test(otp)) {
          setErr('Enter the 6-digit code from the SMS.');
          return;
        }
        const r = await api.memberOtpVerify({ phone: d, otp });
        if (!r.ok) {
          setErr(r.error);
          setOtpValue('');
        } else if (r.needsDetails) {
          setSignupToken(r.signupToken);
          setAcct('details');
        } else {
          setMasked(maskMuMobile(d));
          setAcct('ready');
        }
      } else if (acct === 'details') {
        const r = await api.register({ signupToken, fullName, email });
        if (!r.ok) setErr(r.error);
        else {
          setMasked(maskMuMobile(d));
          setAcct('ready');
        }
      }
    } catch {
      setErr('No connection. Check your internet and try again.');
    } finally {
      setAcctBusy(false);
    }
  };

  const m: CheckoutModel = {
    isCheckout: !done,
    isDone: done,
    r1: rail(1), r2: rail(2), r3: rail(3),
    t,
    hasWas: !!t.was,
    noWas: !t.was,
    isStarter: tier === 'starter', isPlus: tier === 'plus', isBlack: tier === 'black',
    clsStarter: on(tier === 'starter'), clsPlus: on(tier === 'plus'), clsBlack: on(tier === 'black'),
    pickStarter: () => starterOk && setTier('starter'),
    pickPlus: () => setTier('plus'),
    pickBlack: () => setTier('black'),
    starterOk,
    acct,
    masked,
    phone: formatMuMobile(phone),
    setPhone: (e: ChangeEvent<HTMLInputElement>) => setPhoneValue(normaliseMuMobile(e.target.value)),
    otp,
    setOtp: (e: ChangeEvent<HTMLInputElement>) => setOtpValue(e.target.value.replace(/\D/g, '').slice(0, 6)),
    fullName,
    setFullName: (e: ChangeEvent<HTMLInputElement>) => setFullName(e.target.value),
    email,
    setEmail: (e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value),
    acctBusy,
    acctNext,
    resendCode: sendCode,
    changeAcct: () => {
      if (acct === 'ready') api.signOut().catch(() => {});
      setAcct('phone');
      setOtpValue('');
      setErr('');
    },
    err,
    paying,
    notPaying: !paying,
    orderNo: receipt?.orderNo ?? '',
    pay: async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (paying) return;
      // Enter in a field of the account step moves that step on.
      if (acct !== 'ready') {
        acctNext();
        return;
      }
      if (tier === 'starter' && !starterOk) {
        setErr('Starter cannot be bought online yet. Choose Plus or Black.');
        return;
      }
      setPaying(true);
      setErr('');
      try {
        const res = await api.checkout({ tier });
        if (!res.ok) {
          setErr(res.error);
          if (res.signIn) setAcct('phone');
          setPaying(false);
          return;
        }
        const saved: SavedCheckout = { sessionId: res.orderId, merchantTrace: res.merchantTrace, tier };
        sessionStorage.setItem(CHECKOUT_KEY, JSON.stringify(saved));
        if (res.gateway) submitForm(res.gateway.url, res.gateway.fields);
        else if (res.redirectUrl) window.location.assign(res.redirectUrl);
      } catch {
        setErr('No connection. Check your internet and try again.');
        setPaying(false);
      }
    },
    restart: () => {
      router.push('/membership/checkout');
    },
  };
  return <CheckoutView m={m} doneRef={doneRef} />;
}
