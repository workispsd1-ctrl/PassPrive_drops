// Markup for <Faq>, converted from design/canvas/project/Faq.dc.html.
// Pure view: all state and handlers come in through `m` (see Faq.tsx).
import type { DropInfo } from '@/lib/api-types';
import type { DropDoor } from '@/lib/doors';
import { type CSSProperties, type Ref } from 'react';
import { img } from '@/lib/images';

export interface FaqModel {
  /** Live drop facts from the Google Sheet; null until loaded or when not set. */
  info: DropInfo | null;
  /** The drop picked in the hero strip; the redeem question follows it. */
  door: DropDoor;
  c0: string;
  o0: boolean;
  t0: () => void;
  c1: string;
  o1: boolean;
  t1: () => void;
  c2: string;
  o2: boolean;
  t2: () => void;
  c3: string;
  o3: boolean;
  t3: () => void;
  c4: string;
  o4: boolean;
  t4: () => void;
  c5: string;
  o5: boolean;
  t5: () => void;
}

export function FaqView({ m, rootRef }: { m: FaqModel; rootRef: Ref<HTMLElement> }) {
  return (
    <section className="pp faq-root" id="faq" ref={rootRef}>
      <div className="pp-wrap pp-sec">
        <div className="faq-grid">
          <div data-reveal="1">
            <p className="pp-chip">Questions</p>
            <h2 className="pp-h2" style={{ marginTop: "20px" } as CSSProperties}>
              Good to know
              <span className="pp-serif">before you sip.</span>
            </h2>
            <figure className="faq-fig">
              <div className="faq-photo">
                <img src={img.burgerMocktail.src} alt="A grilled burger and fries with an orange mocktail in front" loading="lazy" decoding="async" />
              </div>
              <span className="faq-coin" aria-hidden="true">
                <img src={img.coin.src} alt="" loading="lazy" decoding="async" />
              </span>
              {' '}
              <span className="pp-stat faq-cap">
                <img src={img.coin.src} alt="" loading="lazy" decoding="async" />
                {"1 meal "}
                <b>+</b>
                {" 1 treat"}
              </span>
            </figure>
          </div>
          <div data-reveal="1" style={{ "--d": ".1s" } as CSSProperties}>
            <div className="faq-list">
              <div className={`faq-item ${m.c0}`}>
                <h3 className="faq-q">
                  <button type="button" className="faq-btn" aria-expanded={m.o0} onClick={m.t0}>
                    <span>What is PassPrivé?</span>
                    <i className="faq-ic" aria-hidden="true" />
                  </button>
                </h3>
                {m.o0 && (
                  <div className="faq-a">
                    <p>
                      {"Mauritius' everyday savings app. Find outlets, book tables, pay your bill in the app, redeem deals and earn cashback as Privé Credits."}
                      {m.info?.launchWindow ? ` The app launches ${m.info.launchWindow}.` : ''}
                    </p>
                  </div>
                )}
              </div>
              <div className={`faq-item ${m.c1}`}>
                <h3 className="faq-q">
                  <button type="button" className="faq-btn" aria-expanded={m.o1} onClick={m.t1}>
                    <span>What is a Privé Drop?</span>
                    <i className="faq-ic" aria-hidden="true" />
                  </button>
                </h3>
                {m.o1 && (
                  <div className="faq-a">
                    <p>
                      A handpicked deal released to early members before the app launches, with new drops added over time. Each drop has a set number of codes and an end date. When the codes are gone, so is the drop.
                    </p>
                  </div>
                )}
              </div>
              <div className={`faq-item ${m.c2}`}>
                <h3 className="faq-q">
                  <button type="button" className="faq-btn" aria-expanded={m.o2} onClick={m.t2}>
                    <span>{`How do I redeem my deal at ${m.door.name}?`}</span>
                    <i className="faq-ic" aria-hidden="true" />
                  </button>
                </h3>
                {m.o2 && (
                  <div className="faq-a">
                    <p>
                      {`${m.door.support.trim().replace(/([^.!?])$/, '$1.')} Verify your number here, then ask the merchant for the 4-digit PIN before you pay and type it in`}
                      {m.info?.maxPerTable ? `, up to ${m.info.maxPerTable} per table` : ''}
                      {". Dine-in only"}
                      {m.info?.endDate ? `, until ${m.info.endDate}` : ''}
                      .
                    </p>
                  </div>
                )}
              </div>
              <div className={`faq-item ${m.c3}`}>
                <h3 className="faq-q">
                  <button type="button" className="faq-btn" aria-expanded={m.o3} onClick={m.t3}>
                    <span>Why do you need my mobile number?</span>
                    <i className="faq-ic" aria-hidden="true" />
                  </button>
                </h3>
                {m.o3 && (
                  <div className="faq-a">
                    <p>
                      It is your membership, and it keeps each drop to one deal per person a day at each restaurant. We use it to verify you and to tell you when the app is live. You can opt out anytime.
                    </p>
                  </div>
                )}
              </div>
              <div className={`faq-item ${m.c4}`}>
                <h3 className="faq-q">
                  <button type="button" className="faq-btn" aria-expanded={m.o4} onClick={m.t4}>
                    <span>How does founding membership work?</span>
                    <i className="faq-ic" aria-hidden="true" />
                  </button>
                </h3>
                {m.o4 && (
                  <div className="faq-a">
                    <p>
                      Pay the founding price today. The same amount comes back as Privé Credits when the app launches, and your 12 months start that day.
                    </p>
                  </div>
                )}
              </div>
              <div className={`faq-item ${m.c5}`}>
                <h3 className="faq-q">
                  <button type="button" className="faq-btn" aria-expanded={m.o5} onClick={m.t5}>
                    <span>When does my 12-month membership start?</span>
                    <i className="faq-ic" aria-hidden="true" />
                  </button>
                </h3>
                {m.o5 && (
                  <div className="faq-a">
                    <p>
                      {"Your 12 months begin on launch day, not the day you sign up, so even if our launch timeline shifts, you still get your full year. If you change your mind before launch, contact PassPrivé support for a refund processed back to the card you paid with."}
                    </p>
                  </div>
                )}
              </div>
            </div>
            <div className="faq-end">
              <p>
                {"A free treat, "}
                <span className="pp-serif">with your meal.</span>
              </p>
              <a className="pp-btn pp-btn--sm" href="#drop">
                Redeem deal
                <svg className="pp-arrow" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="12" fill="#fff" />
                  <path d="M7.5 12h8.6M12.6 8.2l3.8 3.8-3.8 3.8" fill="none" stroke="#e24400" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
            <p className="faq-more">
              {"Got more questions? We're happy to help at "}
              <a className="pp-link" href="mailto:hello@passpriveadmin.com">hello@passpriveadmin.com</a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
