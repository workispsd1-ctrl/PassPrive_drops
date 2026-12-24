'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import './HowItWorks.css';

/**
 * "How it works" infographic: a link that opens a popup with the whole redeem journey.
 * Bottom sheet on phones, centred card on wider screens. Uses <dialog>, so focus, Esc and the
 * backdrop are handled by the browser.
 * With `autoOpen`, it also opens by itself on a visitor's first visit (once per browser).
 */
const SEEN_KEY = 'pp-drops-how-seen';
const AUTO_OPEN_MS = 1200;

export function HowItWorks({ merchant, label = 'How it works', className = '', autoOpen = false }: { merchant?: string; label?: string; className?: string; autoOpen?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  const at = merchant || 'the restaurant';
  const markSeen = () => {
    try {
      localStorage.setItem(SEEN_KEY, '1');
    } catch {}
  };
  const close = () => ref.current?.close();

  useEffect(() => {
    if (!autoOpen) return;
    let seen = false;
    try {
      seen = localStorage.getItem(SEEN_KEY) === '1';
    } catch {}
    if (seen) return;
    const t = setTimeout(() => {
      const d = ref.current;
      // Never on top of another open popup.
      if (!d || d.open || document.querySelector('dialog[open]')) return;
      d.showModal();
      markSeen();
    }, AUTO_OPEN_MS);
    return () => clearTimeout(t);
  }, [autoOpen]);

  return (
    <>
      <button type="button" className={`hiw-open ${className}`} onClick={() => {
          ref.current?.showModal();
          markSeen();
        }}
        aria-haspopup="dialog">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9.2" />
          <path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.1-2.4 3.6M12 16.9v.2" />
        </svg>
        {label}
      </button>
      <dialog
        ref={ref}
        className="hiw"
        aria-labelledby="hiw-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="hiw-card">
          <header className="hiw-head">
            <span className="hiw-grab" aria-hidden="true" />
            <p className="hiw-kicker">Privé Drops</p>
            <h2 id="hiw-title" className="hiw-title">
              How it works
            </h2>
            <p className="hiw-sub">From picking a deal to enjoying it, in under a minute.</p>
            <button type="button" className="hiw-x" onClick={close} aria-label="Close">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
              </svg>
            </button>
          </header>

          <div className="hiw-body">
            <ol className="hiw-steps">
              <Step n={1} tone="orange" title="Pick a drop" icon={<IconGift />}>
                Choose a restaurant and tap <b>Redeem deal</b>.
              </Step>
              <Step n={2} tone="orange" title="Enter your mobile" icon={<IconPhone />}>
                Your Mauritius number, starting with 5.
              </Step>
              <Step n={3} tone="blue" title="Verify by SMS" icon={<IconSms />}>
                Type the 6-digit code we text you. First time? Add your name and email and we create your PassPrivé account.
              </Step>
              <Step n={4} tone="gold" title="Ask the merchant for the PIN" icon={<IconStore />}>
                Order as usual at {at}. Before you pay, the merchant gives you a 4-digit PIN.
              </Step>
              <Step n={5} tone="blue" title="Type the PIN" icon={<IconPin />}>
                <span className="hiw-code">PIN • • • •</span>
                Enter it on the deal and tap <b>Validate my offer</b>.
              </Step>
              <Step n={6} tone="green" title="Deal applied. Enjoy!" icon={<IconCheck />} last>
                Your screen shows <b>Validated</b>. Show it to the staff and they apply the deal to your bill.
              </Step>
            </ol>

            <ul className="hiw-rules" aria-label="Good to know">
              <li>
                <IconOne />
                <span>
                  <b>One deal per number</b> at each restaurant
                </span>
              </li>
              <li>
                <IconSpark />
                <span>
                  <b>Same number works</b> at every other drop
                </span>
              </li>
              <li>
                <IconPlate />
                <span>
                  <b>Dine-in only</b>, ask for the PIN before you pay
                </span>
              </li>
            </ul>
          </div>

          <footer className="hiw-foot">
            <button type="button" className="pp-btn pp-btn--full hiw-ok" onClick={close}>
              Got it
            </button>
          </footer>
        </div>
      </dialog>
    </>
  );
}

function Step({ n, tone, title, icon, children, last }: { n: number; tone: 'orange' | 'blue' | 'gold' | 'green'; title: string; icon: ReactNode; children: ReactNode; last?: boolean }) {
  return (
    <li className={`hiw-step${last ? ' hiw-step--last' : ''}`}>
      <span className={`hiw-node hiw-node--${tone}`} aria-hidden="true">
        {icon}
      </span>
      <div className="hiw-text">
        <p className="hiw-step-t">
          <span className="hiw-n">{n}</span>
          {title}
        </p>
        <p className="hiw-step-d">{children}</p>
      </div>
    </li>
  );
}

const I = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
const IconGift = () => (
  <I>
    <rect x="3.5" y="8" width="17" height="4" rx="1" />
    <path d="M5 12v8h14v-8M12 8v12M12 8S10.6 4 8.4 4a2 2 0 0 0 0 4M12 8s1.4-4 3.6-4a2 2 0 0 1 0 4" />
  </I>
);
const IconPhone = () => (
  <I>
    <rect x="6.5" y="2.8" width="11" height="18.4" rx="2.4" />
    <path d="M10.5 17.6h3" />
  </I>
);
const IconSms = () => (
  <I>
    <path d="M4 5.5h16v10.5H9.5L5.2 19.5V16H4z" />
    <path d="M8 10.7h.01M12 10.7h.01M16 10.7h.01" strokeWidth="2.6" />
  </I>
);
const IconStore = () => (
  <I>
    <path d="M4 9.5 5.6 4.5h12.8L20 9.5M4 9.5h16M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0M5.5 12.5v7h13v-7M10 19.5v-4h4v4" />
  </I>
);
const IconPin = () => (
  <I>
    <rect x="3.5" y="7" width="17" height="10" rx="2.5" />
    <path d="M7.5 12h.01M10.5 12h.01M13.5 12h.01M16.5 12h.01" strokeWidth="2.8" />
  </I>
);
const IconCheck = () => (
  <I>
    <circle cx="12" cy="12" r="8.5" />
    <path d="m8.2 12.3 2.6 2.6 5-5.4" />
  </I>
);
const IconOne = () => (
  <I>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M10.4 9.2 12.6 7.8v8.6" />
  </I>
);
const IconSpark = () => (
  <I>
    <path d="M12 3.5c.6 4.3 2.6 6.3 6.9 6.9-4.3.6-6.3 2.6-6.9 6.9-.6-4.3-2.6-6.3-6.9-6.9 4.3-.6 6.3-2.6 6.9-6.9Z" />
    <path d="M18.5 16.5c.2 1.4.9 2.1 2.3 2.3-1.4.2-2.1.9-2.3 2.3-.2-1.4-.9-2.1-2.3-2.3 1.4-.2 2.1-.9 2.3-2.3Z" />
  </I>
);
const IconPlate = () => (
  <I>
    <circle cx="12" cy="13" r="6.5" />
    <circle cx="12" cy="13" r="3" />
    <path d="M3.5 4v5.5M3.5 9.5v10M2 4v3.5a1.5 1.5 0 0 0 3 0V4M21 4c-1.4 1-2 2.8-2 5h2v10.5" />
  </I>
);
