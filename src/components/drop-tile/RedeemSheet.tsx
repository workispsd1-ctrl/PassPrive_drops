'use client';

import { useEffect, useEffectEvent, useState, useSyncExternalStore, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { DropDoor } from '@/lib/doors';
import './RedeemSheet.css';
import { sized } from '@/lib/imageUrl';

const PHONE_QUERY = '(max-width: 560px)';

/** A deferred history.back() from the last unmount; a remount right after (StrictMode) cancels it. */
let pendingBack: ReturnType<typeof setTimeout> | undefined;

/** True on phone-width screens (false on the server and on the first paint). */
export function usePhoneScreen(): boolean {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(PHONE_QUERY);
      mq.addEventListener('change', cb);
      return () => mq.removeEventListener('change', cb);
    },
    () => window.matchMedia(PHONE_QUERY).matches,
    () => false,
  );
}

export interface RedeemSheetProps {
  door: DropDoor;
  offerLine: string;
  /** 1 = number, 2 = SMS code or details. */
  stage: 1 | 2;
  /** Called once the sheet's history entry is gone (back button, X or Escape). */
  onClose: () => void;
  children: ReactNode;
}

/**
 * Phones only: the redeem steps (number, SMS code, details) as one focused full-screen sheet, the way
 * checkout works in delivery and wallet apps. It sits on the visual viewport, so the main button stays
 * above the keyboard. It owns one history entry: the phone's back button closes it, not the page.
 */
export function RedeemSheet({ door, offerLine, stage, onClose, children }: RedeemSheetProps) {
  const [vv, setVv] = useState<{ h: number; top: number } | null>(null);
  const onPop = useEffectEvent(() => onClose());
  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (e.key === 'Escape') history.back();
  });

  useEffect(() => {
    clearTimeout(pendingBack);
    if (!(history.state && history.state.ppSheet)) history.pushState({ ...history.state, ppSheet: true }, '');
    const pop = () => onPop();
    const key = (e: KeyboardEvent) => onKey(e);
    window.addEventListener('popstate', pop);
    window.addEventListener('keydown', key);
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('popstate', pop);
      window.removeEventListener('keydown', key);
      html.style.overflow = prev;
      // The flow moved on (to the code): drop the entry this sheet added, unless it is mounting again.
      pendingBack = setTimeout(() => {
        if (history.state && history.state.ppSheet) history.back();
      }, 0);
    };
  }, []);

  // Follow the visual viewport, so the sheet shrinks to the space above the on-screen keyboard.
  useEffect(() => {
    const v = window.visualViewport;
    if (!v) return;
    const sync = () => setVv({ h: v.height, top: v.offsetTop });
    sync();
    v.addEventListener('resize', sync);
    v.addEventListener('scroll', sync);
    return () => {
      v.removeEventListener('resize', sync);
      v.removeEventListener('scroll', sync);
    };
  }, []);

  return createPortal(
    <div
      className="pp rs"
      role="dialog"
      aria-modal="true"
      aria-label={`Redeem ${offerLine} at ${door.name}`}
      style={vv ? { height: `${vv.h}px`, top: `${vv.top}px` } : undefined}
    >
      <header className="rs-head">
        <div className="rs-deal">
          {door.photo ? <img className="rs-thumb" src={sized(door.photo, 120)} alt="" decoding="async" referrerPolicy="no-referrer" /> : <span className="rs-thumb" aria-hidden="true" />}
          <p className="rs-deal-t">
            <b>{door.name}</b>
            <span>{offerLine}</span>
          </p>
          <button type="button" className="rs-x" aria-label="Close" onClick={() => history.back()}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <ol className="rs-prog" aria-label={`Step ${stage} of 3`}>
          <li className={stage === 1 ? 'is-on' : 'is-done'}>Number</li>
          <li className={stage === 2 ? 'is-on' : ''}>Verify</li>
          <li>PIN at {door.name}</li>
        </ol>
      </header>
      <div className="rs-body">{children}</div>
    </div>,
    document.body,
  );
}
