// Markup for <Merchants>, converted from design/canvas/project/Merchants.dc.html.
// Pure view: all state and handlers come in through `m` (see Merchants.tsx).
import type { DropInfo } from '@/lib/api-types';
import { Fragment, type CSSProperties, type ChangeEventHandler, type FormEventHandler, type Ref } from 'react';
import Link from 'next/link';
import { img } from '@/lib/images';
import { LazyImg } from '@/components/shared/LazyImg';

export interface MerchantsModel {
  /** Live drop facts from the Google Sheet; null until loaded or when not set. */
  info: DropInfo | null;
  fxSwags: readonly unknown[];
  showForm: boolean;
  /** Phones: the form is open (it starts behind the "Express your interest" button). */
  open: boolean;
  openForm: () => void;
  submit: FormEventHandler<HTMLFormElement>;
  bizCls: string;
  biz: string;
  setBiz: ChangeEventHandler<HTMLInputElement>;
  errBiz: boolean;
  nameCls: string;
  person: string;
  setPerson: ChangeEventHandler<HTMLInputElement>;
  errName: boolean;
  phoneCls: string;
  phone: string;
  setPhone: ChangeEventHandler<HTMLInputElement>;
  errPhone: boolean;
  sending: boolean;
  sendErr: boolean;
  k0: string;
  p0: boolean;
  pick0: () => void;
  k1: string;
  p1: boolean;
  pick1: () => void;
  k2: string;
  p2: boolean;
  pick2: () => void;
  k3: string;
  p3: boolean;
  pick3: () => void;
  k4: string;
  p4: boolean;
  pick4: () => void;
  town: string;
  setTown: ChangeEventHandler<HTMLInputElement>;
  done: boolean;
  again: () => void;
}

export function MerchantsView({ m, rootRef }: { m: MerchantsModel; rootRef: Ref<HTMLElement> }) {
  return (
    <section className="pp pp-on-dark mer-root" id="merchants" ref={rootRef}>
      <svg className="fx-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <path id="mer-sp" d="M12 0C12.8 7.5 16.5 11.2 24 12C16.5 12.8 12.8 16.5 12 24C11.2 16.5 7.5 12.8 0 12C7.5 11.2 11.2 7.5 12 0Z" />
        </defs>
      </svg>
      <div className="mer-panel">
        <div className="mer-gar">
          <div className="fx-eave" aria-hidden="true">
            <div className="fx-gl">
              {m.fxSwags.map((s, $index) => (
                <Fragment key={$index}>
                  <div className="fx-swag">
                    <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                      <path d="M0 0Q50 200 100 0" vectorEffect="non-scaling-stroke" />
                    </svg>
                    <i className="fx-bulb" />
                    <i className="fx-bulb" />
                    <i className="fx-bulb" />
                    <i className="fx-bulb" />
                    <i className="fx-bulb" />
                    <i className="fx-bulb" />
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
        </div>
        <svg className="mer-spark" style={{ left: "46%", top: "150px", width: "13px", height: "13px" } as CSSProperties} viewBox="0 0 24 24" aria-hidden="true">
          <use href="#mer-sp" />
        </svg>
        {' '}
        <svg className="mer-spark" style={{ left: "3%", bottom: "90px", width: "10px", height: "10px" } as CSSProperties} viewBox="0 0 24 24" aria-hidden="true">
          <use href="#mer-sp" />
        </svg>
        <div className="pp-wrap pp-sec">
          <div className="mer-grid">
            <div data-reveal="1">
              <p className="pp-chip pp-chip--dark">For merchants</p>
              <h2 className="pp-h2 pp-h2--dark" style={{ marginTop: "20px" } as CSSProperties}>
                Want to be
                <span className="pp-serif pp-tg pp-tg--dawn">the next drop?</span>
              </h2>
              <p className="pp-lead pp-lead--dark" style={{ marginTop: "14px" } as CSSProperties}>
                {"Fill your quiet tables with new regulars. Tell us about your place and we'll call you"}
                {m.info?.callbackSla ? ` within ${m.info.callbackSla}` : ' back'}
                .
              </p>
              <figure className="mer-fig">
                <div className="mer-photo">
                  <LazyImg src={img.gardenTable.src} alt="A garden restaurant table with prawns served in a pineapple, salads and two iced teas" loading="lazy" decoding="async" />
                </div>
                <div className="mer-stats">
                  {m.info?.partners && <span className="pp-stat">{`${m.info.partners} partners`}</span>}
                  {' '}
                  {m.info?.members && <span className="pp-stat">{`${m.info.members} early members`}</span>}
                  {' '}
                  {m.info?.dropsLive && <span className="pp-stat">{`${m.info.dropsLive} ${m.info.dropsLive === '1' ? 'drop' : 'drops'} live`}</span>}
                </div>
              </figure>
            </div>
            <div className={`mer-card${m.open ? ' is-open' : ''}`} data-reveal="1" style={{ "--d": ".1s" } as CSSProperties}>
              {m.showForm && !m.open && (
                <div className="mer-teaser">
                  <p className="mer-ft">Express your interest</p>
                  <p className="mer-fs">Five quick answers. We call you back.</p>
                  <button type="button" className="pp-btn pp-btn--blue pp-btn--full" onClick={m.openForm}>
                    {"I'm interested"}
                  </button>
                </div>
              )}
              {m.showForm && (
                <form onSubmit={m.submit} noValidate>
                  <h3 className="mer-ft">Express your interest</h3>
                  <p className="mer-fs">Five quick answers. We call you back.</p>
                  <label className="mer-label" htmlFor="mer-biz">Business name</label>
                  <div className={`mer-field ${m.bizCls}`}>
                    <input id="mer-biz" className="mer-input" type="text" autoComplete="organization" placeholder="Your restaurant, shop or venue" value={m.biz} onChange={m.setBiz} />
                  </div>
                  {m.errBiz && (
                    <p className="mer-err" role="alert">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7.5v5.5M12 16.5v.2" />
                      </svg>
                      Tell us your business name.
                    </p>
                  )}
                  <div className="mer-row">
                    <div>
                      <label className="mer-label" htmlFor="mer-name">Your name</label>
                      <div className={`mer-field ${m.nameCls}`}>
                        <input id="mer-name" className="mer-input" type="text" autoComplete="name" placeholder="First and last name" value={m.person} onChange={m.setPerson} />
                      </div>
                      {m.errName && (
                        <p className="mer-err" role="alert">
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M12 7.5v5.5M12 16.5v.2" />
                          </svg>
                          Tell us your name.
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="mer-label" htmlFor="mer-phone">Mobile number</label>
                      <div className={`mer-field ${m.phoneCls}`}>
                        <span className="mer-prefix" aria-hidden="true">+230</span>
                        <input id="mer-phone" className="mer-input" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="5XXX XXXX" value={m.phone} onChange={m.setPhone} />
                      </div>
                      {m.errPhone && (
                        <p className="mer-err" role="alert">
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M12 7.5v5.5M12 16.5v.2" />
                          </svg>
                          Enter 8 digits, starting with 5.
                        </p>
                      )}
                    </div>
                  </div>
                  <p className="mer-label" id="mer-type-l">Type of business</p>
                  <div className="mer-types" role="group" aria-labelledby="mer-type-l">
                    <button type="button" className={`mer-type ${m.k0}`} aria-pressed={m.p0} onClick={m.pick0}>Restaurant or café</button>
                    {' '}
                    <button type="button" className={`mer-type ${m.k1}`} aria-pressed={m.p1} onClick={m.pick1}>Shop</button>
                    {' '}
                    <button type="button" className={`mer-type ${m.k2}`} aria-pressed={m.p2} onClick={m.pick2}>Hotel or spa</button>
                    {' '}
                    <button type="button" className={`mer-type ${m.k3}`} aria-pressed={m.p3} onClick={m.pick3}>Activity</button>
                    {' '}
                    <button type="button" className={`mer-type ${m.k4}`} aria-pressed={m.p4} onClick={m.pick4}>Other</button>
                  </div>
                  <label className="mer-label" htmlFor="mer-town">Town or area</label>
                  <div className="mer-field">
                    <input id="mer-town" className="mer-input" type="text" autoComplete="address-level2" placeholder="Where guests find you" value={m.town} onChange={m.setTown} />
                  </div>
                  <p className="mer-consent">
                    {"We'll use these details only to contact you about partnering with PassPrivé. "}
                    <Link className="pp-link" href="/privacy">Privacy Notice</Link>
                  </p>
                  {m.sendErr && (
                    <p className="mer-err mer-err--send" role="alert">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7.5v5.5M12 16.5v.2" />
                      </svg>
                      {"We couldn't send that. Check your connection and try again, or email hello@passpriveadmin.com."}
                    </p>
                  )}
                  <button type="submit" className="pp-btn pp-btn--blue pp-btn--full" disabled={m.sending} aria-busy={m.sending}>
                    {m.sending ? 'Sending…' : "I'm interested"}
                  </button>
                </form>
              )}
              {m.done && (
                <div className="mer-done" role="status">
                  <span className="mer-tick" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  <p className="mer-done-t">
                    Thanks.
                    <span className="pp-serif">You're on our list.</span>
                  </p>
                  <p className="mer-done-s">
                    {m.info?.callbackSla ? `We'll call you within ${m.info.callbackSla}.` : "We'll call you soon."}
                  </p>
                  <button type="button" className="mer-again" onClick={m.again}>Send another</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <footer className="mer-foot">
        <div className="pp-wrap mer-foot-in">
          <div className="mer-foot-top">
            <a href="#top" aria-label="PassPrivé, back to the top">
              <LazyImg className="mer-logo" src={img.logoWhite.src} alt="PassPrivé" loading="lazy" decoding="async" />
            </a>
            <a className="mer-top" href="#top">
              Back to top
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 19V5M6 11l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <ul className="mer-nav">
              <li>
                <a href="#drop">Drops</a>
              </li>
              <li>
                <a href="#app">The app</a>
              </li>
              <li>
                <a href="#merchants">For merchants</a>
              </li>
            </ul>
          </div>
          <p className="mer-sign">Zwaye Nwel from all of us at PassPrivé.</p>
          <p className="mer-kick">Discover · Book · Pay · Repeat</p>
          <div className="mer-legal">
            <p>
              {"© 2026 PassPrivé · "}
              <Link href="/terms">Terms</Link>
              {" · "}
              <Link href="/privacy">Privacy Notice</Link>
              {" · "}
              <Link href="/drop-terms">Drop terms</Link>
            </p>
            <p>Photography: Unsplash and Pexels contributors, stand-ins until merchant photos arrive.</p>
          </div>
        </div>
      </footer>
    </section>
  );
}
