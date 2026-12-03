'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';
import type { Tier } from '@/lib/api-types';
import { img } from '@/lib/images';
import { Checkout, CHECKOUT_KEY, type SavedCheckout } from './Checkout';
import '../legal/LegalPlaceholder.css';

type Phase =
  | { k: 'checking'; text: string }
  | { k: 'done'; tier: Tier; orderNo: string; masked: string }
  | { k: 'pending'; text: string }
  | { k: 'failed'; text: string };

/** Back from iVeri: verify the payment, activate the membership, then show the "welcome" screen. */
export function CheckoutReturn() {
  const [phase, setPhase] = useState<Phase>({ k: 'checking', text: 'Checking your payment…' });
  const ran = useRef(false);

  const run = async () => {
    setPhase({ k: 'checking', text: 'Checking your payment…' });
    const q = new URLSearchParams(window.location.search);
    let saved: Partial<SavedCheckout> = {};
    try {
      saved = JSON.parse(sessionStorage.getItem(CHECKOUT_KEY) ?? '{}') as SavedCheckout;
    } catch { /* ignore */ }
    const sessionId = q.get('session_id') ?? q.get('sessionId') ?? saved.sessionId ?? '';
    const merchantTrace = q.get('merchant_trace') ?? q.get('merchantTrace') ?? saved.merchantTrace ?? '';
    const status = q.get('outcome') ?? q.get('status') ?? q.get('payment_status') ?? '';
    if (!sessionId) {
      setPhase({ k: 'failed', text: 'We could not find your payment session. If you were charged, contact PassPrivé support.' });
      return;
    }
    try {
      const r = await api.confirm({ sessionId, merchantTrace, status });
      if (!r.ok) setPhase({ k: 'failed', text: r.error });
      else if (r.outcome === 'success') {
        sessionStorage.removeItem(CHECKOUT_KEY);
        setPhase({ k: 'done', tier: r.tier ?? saved.tier ?? 'black', orderNo: r.orderId, masked: r.masked ?? '' });
      } else if (r.outcome === 'pending') setPhase({ k: 'pending', text: r.message });
      else setPhase({ k: 'failed', text: r.message });
    } catch {
      setPhase({ k: 'pending', text: 'No connection. Check your internet, then check again.' });
    }
  };

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    run();
  }, []);

  if (phase.k === 'done') {
    return <Checkout initialView="done" initialTier={phase.tier} receipt={{ orderNo: phase.orderNo, masked: phase.masked }} />;
  }
  return (
    <main className="pp legal-root">
      <div className="legal-in" aria-live="polite">
        <Link href="/" className="legal-back" aria-label="PassPrivé, back to the page">
          <img src={img.logo.src} alt="PassPrivé" width={163} height={39} />
        </Link>
        <h1 className="pp-h2">
          {phase.k === 'checking' ? 'One moment' : phase.k === 'pending' ? 'Payment processing' : 'Payment not completed'}
        </h1>
        <p className="pp-lead">{phase.text}</p>
        {phase.k === 'pending' && (
          <button type="button" className="pp-btn" onClick={run}>Check again</button>
        )}
        {phase.k === 'failed' && (
          <Link className="pp-btn" href="/membership/checkout">Try again</Link>
        )}
      </div>
    </main>
  );
}
