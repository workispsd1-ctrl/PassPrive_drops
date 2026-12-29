'use client';

import { useId, useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { requestRedeem } from '@/lib/redeemIntent';
import { track } from '@/lib/track';
import './HowItWorks.css';

const SLIDES = 3;

/**
 * "How it works": a link that opens a sheet with the redeem journey as three swipeable cards
 * (claim on your phone, ask for the PIN, show Validated), the house rules as chips, and one action.
 * Bottom sheet on phones, centred card on wider screens. Uses <dialog>, so focus, Esc and the
 * backdrop are handled by the browser. `cta="redeem"` (the default, used where the tile is on its
 * deal) ends on "Redeem deal at …"; `cta="close"` (mid-flow) ends on "Got it".
 */
export function HowItWorks({
  merchant,
  label = 'How it works',
  className = '',
  cta = 'redeem',
}: {
  merchant?: string;
  label?: string;
  className?: string;
  cta?: 'redeem' | 'close';
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  // The sheet's content is only rendered once it is first opened: the page carries three of these, and
  // keeping them out of the first render saves a few hundred elements on a phone.
  const [mounted, setMounted] = useState(false);
  const titleId = useId();
  const close = () => ref.current?.close();
  const open = () => {
    flushSync(() => {
      setMounted(true);
      setSlide(0);
    });
    trackRef.current?.scrollTo({ left: 0 });
    ref.current?.showModal();
    track('how_it_works_open', { merchant: merchant ?? '' });
  };
  const goTo = (i: number) => {
    const t = trackRef.current;
    if (t) t.scrollTo({ left: i * t.clientWidth, behavior: 'smooth' });
  };
  const onScroll = () => {
    const t = trackRef.current;
    if (!t) return;
    const i = Math.round(t.scrollLeft / Math.max(1, t.clientWidth));
    if (i !== slide) setSlide(i);
  };
  const redeem = () => {
    close();
    track('drop_redeem_tap', { from: 'how_it_works', drop: merchant ?? '' });
    document.getElementById('drop')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    requestRedeem();
  };
  const at = merchant ? ` at ${merchant}` : '';

  return (
    <>
      <button type="button" className={`hiw-open ${className}`} onClick={open} aria-haspopup="dialog">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9.2" />
          <path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.1-2.4 3.6M12 16.9v.2" />
        </svg>
        {label}
      </button>
      <dialog
        ref={ref}
        className="hiw"
        aria-labelledby={titleId}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        {mounted && (
          <div className="hiw-card">
            <header className="hiw-head">
              <span className="hiw-grab" aria-hidden="true" />
              <p className="hiw-kicker">{merchant ? `Privé Drops · ${merchant}` : 'Privé Drops'}</p>
              <h2 id={titleId} className="hiw-title">
                How it works
              </h2>
              <button type="button" className="hiw-x" onClick={close} aria-label="Close">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
                </svg>
              </button>
              <ol className="hiw-prog" aria-label="Steps">
                {['Claim', 'Get the PIN', 'Enjoy'].map((t, i) => (
                  <li key={t}>
                    <button type="button" className={i === slide ? 'is-on' : i < slide ? 'is-done' : ''} onClick={() => goTo(i)} aria-current={i === slide ? 'step' : undefined}>
                      <i aria-hidden="true" />
                      <span>{`${i + 1}. ${t}`}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </header>

            <div className="hiw-body">
              <div className="hiw-track" ref={trackRef} onScroll={onScroll}>
                <section className="hiw-slide" aria-label="Step 1 of 3">
                  <div className="hiw-art hiw-art--a" aria-hidden="true">
                    <span className="hiw-mock">
                      <small>Mobile number</small>
                      <span className="hiw-mock-in">
                        <b>+230</b> 5XXX XXXX
                      </span>
                    </span>
                    <span className="hiw-sms">
                      <small>SMS code</small>
                      482 917
                    </span>
                  </div>
                  <h3 className="hiw-st">Claim it on your phone</h3>
                  <p className="hiw-sd">
                    Tap <b>Redeem deal</b>, enter your Mauritius mobile (it starts with 5) and type the 6-digit code we text you. Under a minute.
                  </p>
                </section>
                <section className="hiw-slide" aria-label="Step 2 of 3">
                  <div className="hiw-art hiw-art--b" aria-hidden="true">
                    <span className="hiw-store">
                      <IconStore />
                    </span>
                    <span className="hiw-code">PIN • • • •</span>
                  </div>
                  <h3 className="hiw-st">Ask the merchant for the PIN</h3>
                  <p className="hiw-sd">
                    Before you pay, the merchant gives you a 4-digit PIN. Type it on the deal and tap <b>Validate my offer</b>.
                  </p>
                </section>
                <section className="hiw-slide" aria-label="Step 3 of 3">
                  <div className="hiw-art hiw-art--c" aria-hidden="true">
                    <span className="hiw-ok-badge">
                      <IconCheck />
                      Validated
                    </span>
                  </div>
                  <h3 className="hiw-st">Show Validated. Enjoy!</h3>
                  <p className="hiw-sd">Show your screen to the merchant and they apply the deal to your bill.</p>
                </section>
              </div>

              <ul className="hiw-rules" aria-label="Good to know">
                <li>
                  <IconOne />
                  <span>
                    <b>One deal a day</b> per restaurant
                  </span>
                </li>
                <li>
                  <IconSpark />
                  <span>
                    <b>Same number</b> at every drop
                  </span>
                </li>
                <li>
                  <IconPlate />
                  <span>
                    <b>Dine-in</b> only
                  </span>
                </li>
              </ul>
            </div>

            <footer className="hiw-foot">
              {slide < SLIDES - 1 && (
                <button type="button" className="hiw-next" onClick={() => goTo(slide + 1)}>
                  Next
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              )}
              {cta === 'redeem' ? (
                <button type="button" className="pp-btn hiw-ok" onClick={redeem}>
                  {`Redeem deal${at}`}
                  <svg className="pp-arrow" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="12" fill="#fff" />
                    <path d="M7.5 12h8.6M12.6 8.2l3.8 3.8-3.8 3.8" fill="none" stroke="#e24400" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              ) : (
                <button type="button" className="pp-btn hiw-ok" onClick={close}>
                  Got it
                </button>
              )}
            </footer>
          </div>
        )}
      </dialog>
    </>
  );
}

const I = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
const IconStore = () => (
  <I>
    <path d="M4 9.5 5.6 4.5h12.8L20 9.5M4 9.5h16M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0M5.5 12.5v7h13v-7M10 19.5v-4h4v4" />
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
