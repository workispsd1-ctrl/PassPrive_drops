// Markup for <Checkout>, converted from design/canvas/project/Checkout.dc.html.
// Pure view: all state and handlers come in through `m` (see Checkout.tsx).
import { type ChangeEventHandler, type FormEventHandler, type ReactNode, type Ref } from 'react';
import Link from 'next/link';
import { img } from '@/lib/images';

export interface CheckoutModel {
  isCheckout: boolean;
  isDone: boolean;
  t: {
    now: ReactNode;
    credits: ReactNode;
    pill: string;
    word: ReactNode;
    was: ReactNode;
    save: ReactNode;
  };
  r1: string;
  r2: string;
  r3: string;
  clsStarter: string;
  isStarter: boolean;
  pickStarter: ChangeEventHandler<HTMLInputElement>;
  clsPlus: string;
  isPlus: boolean;
  pickPlus: ChangeEventHandler<HTMLInputElement>;
  clsBlack: string;
  isBlack: boolean;
  pickBlack: ChangeEventHandler<HTMLInputElement>;
  hasWas: boolean;
  noWas: boolean;
  pay: FormEventHandler<HTMLFormElement>;
  /** Starter has no plan in the app yet, so it cannot be bought online. */
  starterOk: boolean;
  /** Account step before paying: the membership is attached to the member's PassPrivé account. */
  acct: 'phone' | 'otp' | 'details' | 'ready';
  masked: string;
  phone: string;
  setPhone: ChangeEventHandler<HTMLInputElement>;
  otp: string;
  setOtp: ChangeEventHandler<HTMLInputElement>;
  fullName: string;
  setFullName: ChangeEventHandler<HTMLInputElement>;
  email: string;
  setEmail: ChangeEventHandler<HTMLInputElement>;
  acctBusy: boolean;
  acctNext: () => void;
  resendCode: () => void;
  changeAcct: () => void;
  err: string;
  paying: boolean;
  notPaying: boolean;
  restart: () => void;
  orderNo: string;
}

export function CheckoutView({ m, doneRef }: { m: CheckoutModel; doneRef: Ref<HTMLHeadingElement> }) {
  return (
    <div className="pp co-root">
      <svg className="co-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <g id="co-g">
            <path d="M2.88 11.64C-5.12 3.63 5.02 -2.37 15.54 1.91C7.65 4.58 5.6 8.27 4.84 11.01C4.6 11.9 3.53 12.3 2.88 11.64Z" />
            <path d="M10.59 12.59C12.78 12.59 14.56 14.37 14.56 16.56C14.56 17.61 14.15 18.56 13.49 19.27C13.12 19.65 12.86 20.15 12.9 20.68L13.3 26.17C13.36 27.04 12.67 27.78 11.81 27.78H9.46C8.59 27.78 7.91 27.03 7.97 26.17L8.38 20.78C8.42 20.24 8.14 19.72 7.76 19.33C7.06 18.62 6.63 17.64 6.63 16.56C6.63 14.37 8.4 12.59 10.59 12.59Z" />
            <path d="M18.15 18.29C18.42 4.88 7.84 1.36 3.63 1.36C23.42 -5.14 32.26 13.5 19.79 19.47C19 19.85 18.13 19.18 18.15 18.29Z" />
          </g>
          <path id="co-pet" d="M0 0C-1.2-7-2.5-12-8-18C-15-25.5-15-37-6.5-41C-2.5-42.8 2.5-42.8 6.5-41C15-37 15-25.5 8-18C2.5-12 1.2-7 0 0Z" />
          <path id="co-tick" d="M5 12.5l4.5 4.5L19 7.5" />
          <path id="co-left" d="M19 12H5.5M11 6.5L5.5 12l5.5 5.5" />
          <pattern id="co-paper" width="72" height="72" patternUnits="userSpaceOnUse">
            <g fill="#ece9ba" fillOpacity=".16">
              <use href="#co-g" transform="translate(9 8) scale(.72)" />
              <use href="#co-g" transform="translate(45 44) rotate(-18 9 10) scale(.72)" />
            </g>
            <path fill="#f9d25a" fillOpacity=".8" d="M52 6c.4 3.8 2.2 5.6 6 6-3.8.4-5.6 2.2-6 6-.4-3.8-2.2-5.6-6-6 3.8-.4 5.6-2.2 6-6Z" />
            <circle cx="17" cy="53" r="1.8" fill="#f9d25a" fillOpacity=".45" />
          </pattern>
          <radialGradient id="co-b-gold" cx="64%" cy="28%" r="80%">
            <stop offset="0" stopColor="#fff3c4" />
            <stop offset=".35" stopColor="#f9d25a" />
            <stop offset=".72" stopColor="#d9a93a" />
            <stop offset="1" stopColor="#9a7420" />
          </radialGradient>
          <radialGradient id="co-b-orange" cx="36%" cy="28%" r="80%">
            <stop offset="0" stopColor="#ffc09c" />
            <stop offset=".3" stopColor="#ff6a30" />
            <stop offset=".62" stopColor="#ff4e08" />
            <stop offset="1" stopColor="#b92f00" />
          </radialGradient>
          <linearGradient id="co-cap" x1="0" x2="1">
            <stop offset="0" stopColor="#a89039" />
            <stop offset=".35" stopColor="#f7df95" />
            <stop offset=".7" stopColor="#f9d25a" />
            <stop offset="1" stopColor="#a07c22" />
          </linearGradient>
        </defs>
      </svg>
      <p className="co-ribbon">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 0C12.8 7.5 16.5 11.2 24 12C16.5 12.8 12.8 16.5 12 24C11.2 16.5 7.5 12.8 0 12C7.5 11.2 11.2 7.5 12 0Z" />
        </svg>
        <span className="pp-serif">Zwaye Nwel</span>
        <i aria-hidden="true">·</i>
        <span>Founding membership</span>
        <i aria-hidden="true">·</i>
        <span>pre-sale</span>
      </p>
      <header className="co-head">
        <div className="pp-wrap co-head-in">
          <Link className="co-logo" href="/">
            <img src={img.logo.src} alt="PassPrivé" loading="lazy" decoding="async" />
          </Link>
          {' '}
          <Link className="co-back" href="/">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <use href="#co-left" />
            </svg>
            <span>Back to the page</span>
          </Link>
        </div>
      </header>
      <main className="co-main">
        {m.isCheckout && (
          <>
            <div className="co-bb co-bb--orange" aria-hidden="true">
              <svg viewBox="0 0 100 120">
                <circle cx="50" cy="7" r="5" fill="none" stroke="#d9a93a" strokeWidth="2.4" />
                <rect x="40" y="11" width="20" height="13" rx="3" fill="url(#co-cap)" />
                <circle cx="50" cy="70" r="46" fill="url(#co-b-orange)" />
                <g transform="translate(31 49.4) scale(1.487)">
                  <use href="#co-g" fill="#fff" />
                </g>
                <ellipse cx="32" cy="50" rx="6" ry="13" transform="rotate(32 32 50)" fill="#fff" fillOpacity=".3" />
              </svg>
            </div>
            <div className="co-bb co-bb--gold" aria-hidden="true">
              <svg viewBox="0 0 100 120">
                <circle cx="50" cy="7" r="5" fill="none" stroke="#d9a93a" strokeWidth="2.4" />
                <rect x="40" y="11" width="20" height="13" rx="3" fill="url(#co-cap)" />
                <circle cx="50" cy="70" r="46" fill="url(#co-b-gold)" />
                <g transform="translate(31.8 50.6) scale(1.487)">
                  <use href="#co-g" fill="#000" fillOpacity=".18" />
                </g>
                <g transform="translate(31 49.4) scale(1.487)">
                  <use href="#co-g" fill="#0e192d" />
                </g>
                <ellipse cx="70" cy="50" rx="7" ry="14" transform="rotate(-32 70 50)" fill="#fff" fillOpacity=".38" />
              </svg>
            </div>
            <span className="co-pet co-pet--1" aria-hidden="true">
              <svg viewBox="-16 -44 32 46">
                <use href="#co-pet" fill="#ee3a12" />
              </svg>
            </span>
            {' '}
            <span className="co-pet co-pet--2" aria-hidden="true">
              <svg viewBox="-16 -44 32 46">
                <use href="#co-pet" fill="#ff7a4d" />
              </svg>
            </span>
            {' '}
            <span className="co-pet co-pet--3" aria-hidden="true">
              <svg viewBox="-16 -44 32 46">
                <use href="#co-pet" fill="#ff7a4d" />
              </svg>
            </span>
            {' '}
            <span className="co-pet co-pet--4" aria-hidden="true">
              <svg viewBox="-16 -44 32 46">
                <use href="#co-pet" fill="#ee3a12" />
              </svg>
            </span>
            {' '}
            <span className="co-pet co-pet--5" aria-hidden="true">
              <svg viewBox="-16 -44 32 46">
                <use href="#co-pet" fill="#ff7a4d" />
              </svg>
            </span>
          </>
        )}
        <div className="pp-wrap co-body">
          <div className="co-top">
            {m.isCheckout && (
              <div className="co-top-l">
                <p className="pp-kicker">Founding membership · pre-sale</p>
                <h1 className="pp-h2 co-h1">
                  Pay today.
                  <span className="pp-serif">100% back in Privé Credits.</span>
                </h1>
              </div>
            )}
            {m.isDone && (
              <p className="co-paid" role="status">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <use href="#co-tick" />
                </svg>
                <span data-co="paidchip">Payment received · MUR {m.t.now}</span>
              </p>
            )}
            <ol className="co-rail" aria-label="Checkout steps">
              <li className={`co-rs ${m.r1}`}>
                <span className="co-rs-n">
                  <span>1</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <use href="#co-tick" />
                  </svg>
                </span>
                Choose
              </li>
              <li className="co-rs-line" aria-hidden="true" />
              <li className={`co-rs ${m.r2}`}>
                <span className="co-rs-n">
                  <span>2</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <use href="#co-tick" />
                  </svg>
                </span>
                Review
              </li>
              <li className="co-rs-line" aria-hidden="true" />
              <li className={`co-rs ${m.r3}`}>
                <span className="co-rs-n">
                  <span>3</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <use href="#co-tick" />
                  </svg>
                </span>
                Pay
              </li>
            </ol>
          </div>
          {m.isCheckout && (
            <div className="co-grid">
              <div className="co-col">
                <section className="co-card" aria-labelledby="co-h-choose">
                  <div className="co-card-head">
                    <span className="co-bn" aria-hidden="true">1</span>
                    <h2 className="co-card-title" id="co-h-choose">Choose your tier</h2>
                  </div>
                  <fieldset className="co-tiers">
                    <legend className="pp-sr">Founding membership tier</legend>
                    <label className={`co-tier ${m.clsStarter}`} htmlFor="co-t-starter" data-tier="starter">
                      {' '}
                      <input className="co-in" type="radio" name="co-tier" id="co-t-starter" value="starter" checked={m.isStarter} onChange={m.pickStarter} disabled={!m.starterOk} />
                      {' '}
                      <span className="co-pill co-pill--starter">
                        <i>Privé</i>
                        <b>Starter</b>
                      </span>
                      {' '}
                      <span className="co-tier-txt">
                        <span className="co-tier-t">10 deal reveals a month</span>
                        <span className="co-tier-s">{m.starterOk ? '0.5% cashback' : '0.5% cashback · not sold online yet'}</span>
                      </span>
                      {' '}
                      <span className="co-price">
                        <span className="co-now">MUR 100</span>
                      </span>
                      {' '}
                      <span className="co-radio" aria-hidden="true" />
                      {' '}
                    </label>
                    {' '}
                    <label className={`co-tier ${m.clsPlus}`} htmlFor="co-t-plus" data-tier="plus">
                      {' '}
                      <input className="co-in" type="radio" name="co-tier" id="co-t-plus" value="plus" checked={m.isPlus} onChange={m.pickPlus} />
                      {' '}
                      <span className="co-pill co-pill--plus">
                        <i>Privé</i>
                        <b>Plus</b>
                      </span>
                      {' '}
                      <span className="co-tier-txt">
                        <span className="co-tier-t">50 deal reveals a month</span>
                        <span className="co-tier-s">1.5% cashback (3x)</span>
                      </span>
                      {' '}
                      <span className="co-price">
                        <span className="co-was">
                          <span className="pp-sr">{"Was "}</span>
                          <s>MUR 8,000</s>
                          <span className="co-off">50% off</span>
                        </span>
                        <span className="co-now">
                          MUR 4,000
                          <small>/yr</small>
                        </span>
                      </span>
                      {' '}
                      <span className="co-radio" aria-hidden="true" />
                      {' '}
                    </label>
                    {' '}
                    <label className={`co-tier ${m.clsBlack}`} htmlFor="co-t-black" data-tier="black">
                      {' '}
                      <input className="co-in" type="radio" name="co-tier" id="co-t-black" value="black" checked={m.isBlack} onChange={m.pickBlack} />
                      {' '}
                      <span className="co-pill co-pill--black">
                        <i>Privé</i>
                        <b>Black</b>
                      </span>
                      {' '}
                      <span className="co-tier-txt">
                        <span className="co-tier-t">
                          Unlimited deal reveals
                          <span className="co-most">Most perks</span>
                        </span>
                        <span className="co-tier-s">3% cashback (6x) · events · 1+1 offers</span>
                      </span>
                      {' '}
                      <span className="co-price">
                        <span className="co-was">
                          <span className="pp-sr">{"Was "}</span>
                          <s>MUR 14,000</s>
                          <span className="co-off">50% off</span>
                        </span>
                        <span className="co-now">
                          MUR 7,000
                          <small>/yr</small>
                        </span>
                      </span>
                      {' '}
                      <span className="co-radio" aria-hidden="true" />
                      {' '}
                    </label>
                  </fieldset>
                </section>
                <section className="co-card" aria-labelledby="co-h-review">
                  <div className="co-card-head">
                    <span className="co-bn" aria-hidden="true">2</span>
                    <h2 className="co-card-title" id="co-h-review">Review your order</h2>
                    <p className="co-card-aside">
                      {"Buying as "}
                      <b>+230 5XXX XX45</b>
                    </p>
                  </div>
                  <div className="co-coin" data-co="credits">
                    <p className="pp-sr" data-co="credits-sr">
                      {m.t.credits} Privé Credits back at launch
                    </p>
                    <span className="co-coin-eye" aria-hidden="true">100% back at launch</span>
                    <p className="co-coin-big" aria-hidden="true">
                      {m.t.credits}
                      <i>Privé</i>
                      <span>Credits</span>
                    </p>
                    <p className="co-coin-sub">1 credit = MUR 1</p>
                    <img className="co-coin-img" src={img.coin.src} alt="" loading="lazy" decoding="async" />
                  </div>
                  <dl className="co-bill">
                    <div className="co-bill-row">
                      <dt>
                        <span className={`co-pill co-pill--sm ${m.t.pill}`}>
                          <i>Privé</i>
                          <b>
                            {m.t.word}
                          </b>
                        </span>
                        <span>Privé {m.t.word} · founding membership</span>
                      </dt>
                      {m.hasWas && (
                        <dd data-co="was">
                          <s>MUR {m.t.was}</s>
                        </dd>
                      )}
                      {m.noWas && (
                        <dd data-co="was">MUR {m.t.now}</dd>
                      )}
                    </div>
                    {m.hasWas && (
                      <div className="co-bill-row">
                        <dt>
                          Founding price
                          <span className="co-off">50% off</span>
                        </dt>
                        <dd className="co-minus" data-co="save">− MUR {m.t.save}</dd>
                      </div>
                    )}
                    <div className="co-bill-row co-bill-total">
                      <dt>To be paid today</dt>
                      <dd data-co="total">MUR {m.t.now}</dd>
                    </div>
                  </dl>
                </section>
              </div>
              <div className="co-col">
                <section className="co-card co-card--pay" aria-labelledby="co-h-pay">
                  <div className="co-card-head">
                    <span className="co-bn" aria-hidden="true">3</span>
                    <h2 className="co-card-title" id="co-h-pay">Pay</h2>
                  </div>
                  <form className="co-payform" onSubmit={m.pay} noValidate>
                    <div className="co-acct">
                      <p className="co-legend">Your PassPrivé account</p>
                      {m.acct === 'ready' ? (
                        <p className="co-acct-on">
                          <span>
                            {'Signed in as '}
                            <b>{m.masked}</b>
                          </span>
                          <button type="button" className="co-a co-acct-link" onClick={m.changeAcct}>Change</button>
                        </p>
                      ) : (
                        <>
                          <p className="co-acct-help">
                            {m.acct === 'phone' && 'Your membership is added to the PassPrivé account on this number. New here? We create it for you.'}
                            {m.acct === 'otp' && (
                              <>
                                {'We texted a 6-digit code to '}
                                <b>+230 {m.phone}</b>
                                {'. '}
                                <button type="button" className="co-a co-acct-link" onClick={m.changeAcct}>Change number</button>
                              </>
                            )}
                            {m.acct === 'details' && 'New to PassPrivé: tell us who you are to create your account.'}
                          </p>
                          {m.acct === 'phone' && (
                            <label className="co-field">
                              <span className="co-field-l">Mobile number</span>
                              <span className="co-field-box">
                                <span className="co-field-pre">+230</span>
                                <input className="co-input" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="5XXX XXXX" value={m.phone} onChange={m.setPhone} />
                              </span>
                            </label>
                          )}
                          {m.acct === 'otp' && (
                            <label className="co-field">
                              <span className="co-field-l">6-digit code</span>
                              <span className="co-field-box">
                                <input className="co-input co-input--code" type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={m.otp} onChange={m.setOtp} />
                              </span>
                            </label>
                          )}
                          {m.acct === 'details' && (
                            <>
                              <label className="co-field">
                                <span className="co-field-l">Full name</span>
                                <span className="co-field-box">
                                  <input className="co-input" type="text" autoComplete="name" value={m.fullName} onChange={m.setFullName} />
                                </span>
                              </label>
                              <label className="co-field">
                                <span className="co-field-l">Email</span>
                                <span className="co-field-box">
                                  <input className="co-input" type="email" autoComplete="email" value={m.email} onChange={m.setEmail} />
                                </span>
                              </label>
                            </>
                          )}
                          <div className="co-acct-row">
                            <button type="button" className="pp-btn pp-btn--line co-acct-btn" onClick={m.acctNext} disabled={m.acctBusy} aria-busy={m.acctBusy}>
                              {m.acctBusy ? 'Please wait…' : m.acct === 'phone' ? 'Send code' : m.acct === 'otp' ? 'Verify' : 'Create account'}
                            </button>
                            {m.acct === 'otp' && (
                              <button type="button" className="co-a co-acct-link" onClick={m.resendCode} disabled={m.acctBusy}>Resend code</button>
                            )}
                          </div>
                        </>
                      )}
                      <p className="co-legend co-legend--pay">Pay with</p>
                      <div className="co-method is-on">
                        <span className="co-slot" aria-hidden="true">Card</span>
                        <span className="co-method-name">
                          Visa or Mastercard
                          <span className="co-method-sub">Secured by iVeri · 3D Secure</span>
                        </span>
                      </div>
                    </div>
                    {m.err && (
                      <p className="co-err" role="alert">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                          <circle cx="12" cy="12" r="9" />
                          <path d="M12 7.5v5.5M12 16.5v.2" />
                        </svg>
                        <span data-co="err">{m.err}</span>
                      </p>
                    )}
                    <ul className="co-know" aria-label="Good to know">
                      <li>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect x="3.5" y="5" width="17" height="15.5" rx="3.5" />
                          <path d="M8 3v4M16 3v4M3.5 10.5h17" />
                        </svg>
                        12 months, starting on launch day
                      </li>
                      <li>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M4.2 12a7.8 7.8 0 1 0 2.5-5.7" />
                          <path d="M4 4.6v4.2h4.2" />
                        </svg>
                        Added to your PassPrivé account, ready in the app
                      </li>
                      <li>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M6 3.5h12v17l-2.4-1.5-2.4 1.5-2.4-1.5-2.4 1.5L6 19z" />
                          <path d="M9.3 8.5h5.4M9.3 12.5h5.4" />
                        </svg>
                        <span>Paid in MUR. Your bank sends the receipt.</span>
                      </li>
                    </ul>
                    <p className="co-total">
                      <span className="co-total-l">Total today</span>
                      <span className="co-total-v" data-co="paytotal">MUR {m.t.now}</span>
                    </p>
                    <button type="submit" className="pp-btn pp-btn--full co-pay" aria-busy={m.paying} data-co="pay">
                      {m.notPaying && (
                        <>
                          <span data-co="paylabel">Pay MUR {m.t.now}</span>
                          <svg className="co-payarrow" viewBox="0 0 24 24" aria-hidden="true">
                            <circle cx="12" cy="12" r="12" fill="#fff" />
                            <path d="M7.5 12h8.6M12.6 8.2l3.8 3.8-3.8 3.8" fill="none" stroke="#e24400" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </>
                      )}
                      {m.paying && (
                        <>
                          <span className="co-spin" aria-hidden="true" />
                          <span>Processing…</span>
                        </>
                      )}
                    </button>
                    {m.notPaying && (
                      <p className="co-after">
                        <img src={img.coin.src} alt="" loading="lazy" decoding="async" />
                        <span data-co="after">Comes back as {m.t.credits} Privé Credits on launch day.</span>
                      </p>
                    )}
                    {m.paying && (
                      <p className="co-after" role="status">Taking you to the secure payment page…</p>
                    )}
                    <p className="co-fine">
                      {"By paying you agree to the "}
                      <Link className="co-a" href="/terms">Terms</Link>
                      {" and "}
                      <Link className="co-a" href="/privacy">Privacy Notice</Link>
                      .
                    </p>
                  </form>
                </section>
                <footer className="co-foot" id="co-legal">
                  <p>
                    {"Sold by PassPrivé · "}
                    <Link className="co-a" href="/terms">Terms</Link>
                    {" · "}
                    <Link className="co-a" href="/privacy">Privacy Notice</Link>
                  </p>
                </footer>
              </div>
            </div>
          )}
          {m.isDone && (
            <>
              <section className="co-gift pp-on-dark" aria-labelledby="co-h-done" data-co="done">
                <svg className="co-paper" aria-hidden="true">
                  <rect width="100%" height="100%" fill="url(#co-paper)" />
                </svg>
                {' '}
                <svg className="co-burst co-burst--a" viewBox="-64 -64 128 128" aria-hidden="true">
                  <path stroke="#f9d25a" strokeWidth="2.4" d="M0 -16L0 -50M12.5 -10L39.1 -31.2M15.6 3.6L48.7 11.1M6.9 14.4L21.7 45M-6.9 14.4L-21.7 45M-15.6 3.6L-48.7 11.1M-12.5 -10L-39.1 -31.2" />
                  <path stroke="#ffa582" strokeWidth="1.6" d="M9.5 -19.8L16.5 -34.2M21.4 -4.9L37 -8.5M17.2 13.7L29.7 23.7M0 22L0 38M-17.2 13.7L-29.7 23.7M-21.4 -4.9L-37 -8.5M-9.5 -19.8L-16.5 -34.2" />
                  <g fill="#f9d25a" stroke="none">
                    <circle cx="0" cy="-60" r="2" />
                    <circle cx="46.9" cy="-37.4" r="2" />
                    <circle cx="58.5" cy="13.4" r="2" />
                    <circle cx="26" cy="54.1" r="2" />
                    <circle cx="-26" cy="54.1" r="2" />
                    <circle cx="-58.5" cy="13.4" r="2" />
                    <circle cx="-46.9" cy="-37.4" r="2" />
                  </g>
                </svg>
                {' '}
                <svg className="co-burst co-burst--b" viewBox="-64 -64 128 128" aria-hidden="true">
                  <path stroke="#ffa582" strokeWidth="2.4" d="M0 -16L0 -50M15.2 -4.9L47.6 -15.5M9.4 12.9L29.4 40.5M-9.4 12.9L-29.4 40.5M-15.2 -4.9L-47.6 -15.5" />
                  <path stroke="#f9d25a" strokeWidth="1.6" d="M12.9 -17.8L22.3 -30.7M20.9 6.8L36.1 11.7M0 22L0 38M-20.9 6.8L-36.1 11.7M-12.9 -17.8L-22.3 -30.7" />
                  <g fill="#ff4e08" stroke="none">
                    <circle cx="0" cy="-60" r="2" />
                    <circle cx="57.1" cy="-18.5" r="2" />
                    <circle cx="35.3" cy="48.5" r="2" />
                    <circle cx="-35.3" cy="48.5" r="2" />
                    <circle cx="-57.1" cy="-18.5" r="2" />
                  </g>
                </svg>
                {' '}
                <span className="co-fall co-fall--1" aria-hidden="true">
                  <svg viewBox="-16 -44 32 46">
                    <use href="#co-pet" fill="#ee3a12" />
                  </svg>
                </span>
                {' '}
                <span className="co-fall co-fall--2" aria-hidden="true">
                  <svg viewBox="-16 -44 32 46">
                    <use href="#co-pet" fill="#ff7a4d" />
                  </svg>
                </span>
                {' '}
                <span className="co-fall co-fall--3" aria-hidden="true">
                  <svg viewBox="-16 -44 32 46">
                    <use href="#co-pet" fill="#ff7a4d" />
                  </svg>
                </span>
                {' '}
                <span className="co-fall co-fall--4" aria-hidden="true">
                  <svg viewBox="-16 -44 32 46">
                    <use href="#co-pet" fill="#ee3a12" />
                  </svg>
                </span>
                {' '}
                <span className="co-fall co-fall--5" aria-hidden="true">
                  <svg viewBox="-16 -44 32 46">
                    <use href="#co-pet" fill="#ee3a12" />
                  </svg>
                </span>
                <div className="co-gift-l">
                  <span className="co-rib" aria-hidden="true" />
                  {' '}
                  <svg className="co-bow" viewBox="0 0 120 84" aria-hidden="true">
                    <g fill="#d9a93a">
                      <path d="M56 44L34 80L45 75L50 83L64 48Z" />
                      <path d="M64 44L86 80L75 75L70 83L56 48Z" />
                    </g>
                    <g fill="#f9d25a">
                      <path d="M60 40C42 8 8 4 5 28C2 52 40 56 60 40Z" />
                      <path d="M60 40C78 8 112 4 115 28C118 52 80 56 60 40Z" />
                    </g>
                    <path d="M60 40C46 22 22 18 18 30C15 41 40 46 60 40Z" fill="#000" fillOpacity=".16" />
                    <path d="M60 40C74 22 98 18 102 30C105 41 80 46 60 40Z" fill="#000" fillOpacity=".16" />
                    <rect x="51" y="29" width="18" height="22" rx="7" fill="#f7df95" />
                  </svg>
                  <div className="co-tagwrap">
                    <span className="co-string" aria-hidden="true" />
                    <div className="co-tag">
                      <span className={`co-pill ${m.t.pill}`}>
                        <i>Privé</i>
                        <b>
                          {m.t.word}
                        </b>
                      </span>
                      <h1 className="co-tag-title" id="co-h-done" tabIndex={-1} ref={doneRef}>
                        Welcome,
                        <span className="pp-serif">founding member.</span>
                      </h1>
                      <p className="co-tag-credits" aria-hidden="true">
                        <img className="co-tag-coin" src={img.coin.src} alt="" loading="lazy" decoding="async" />
                        <span className="co-tag-num" data-co="tagnum">
                          {m.t.credits}
                        </span>
                        <span className="co-tag-unit">
                          <i>Privé</i>
                          Credits
                        </span>
                      </p>
                      <p className="co-tag-line" data-co="tagline">Your {m.t.credits} Privé Credits arrive on launch day.</p>
                    </div>
                  </div>
                </div>
                <div className="co-gift-r">
                  <h2 className="co-next-h">
                    {"What happens "}
                    <span className="pp-serif">next</span>
                  </h2>
                  <ol className="co-next">
                    <li>
                      <span className="co-bn" aria-hidden="true">1</span>
                      We text you on launch day
                    </li>
                    <li>
                      <span className="co-bn" aria-hidden="true">2</span>
                      Download the app, sign in with your number
                    </li>
                    <li>
                      <span className="co-bn" aria-hidden="true">3</span>
                      Your membership and credits are waiting
                    </li>
                  </ol>
                  <div className="co-done-actions">
                    <Link className="pp-btn pp-btn--gold" href="/" data-co="backlink">
                      <svg className="co-btnarrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <use href="#co-left" />
                      </svg>
                      <span>Back to the page</span>
                    </Link>
                    {' '}
                    <button type="button" className="co-restart" onClick={m.restart}>Start over</button>
                  </div>
                </div>
              </section>
              <dl className="co-receipt" aria-label="Receipt">
                <div className="co-rc">
                  <dt>Membership</dt>
                  <dd>
                    <span className={`co-pill co-pill--sm ${m.t.pill}`}>
                      <i>Privé</i>
                      <b>
                        {m.t.word}
                      </b>
                    </span>
                    <span className="co-rc-s">12 months from launch day</span>
                  </dd>
                </div>
                <div className="co-rc">
                  <dt>Paid today</dt>
                  <dd>
                    <span data-co="paid">MUR {m.t.now}</span>
                  </dd>
                </div>
                <div className="co-rc">
                  <dt>Paid with</dt>
                  <dd>
                    Card, through iVeri
                  </dd>
                </div>
                <div className="co-rc">
                  <dt>
                    {"Order "}
                    {m.orderNo}
                  </dt>
                  <dd>
                    <span className="co-rc-s">Added to the account on</span>
                    {m.masked}
                  </dd>
                </div>
              </dl>
              <footer className="co-foot co-foot--done">
                <p>
                  {"Sold by PassPrivé · "}
                  <Link className="co-a" href="/terms">Terms</Link>
                  {" · "}
                  <Link className="co-a" href="/privacy">Privacy Notice</Link>
                </p>
              </footer>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
