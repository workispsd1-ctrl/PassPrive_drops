// Markup for <DropTile>, converted from design/canvas/project/DropTile.dc.html.
// Pure view: all state and handlers come in through `m` (see DropTile.tsx).
import type { DropInfo } from '@/lib/api-types';
import type { DropDoor } from '@/lib/doors';
import { Fragment, type CSSProperties, type ChangeEventHandler, type FormEventHandler, type ReactNode, type Ref } from 'react';
import Link from 'next/link';
import { img } from '@/lib/images';

export interface DropTileModel {
  /** Live drop facts from the Google Sheet; null until loaded or when not set. */
  info: DropInfo | null;
  ids: { phone: string; help: string; agree: string; pin: string; name: string; email: string };
  code: string;
  codeGroups: string[];
  apiError: string;
  busy: boolean;
  sendLabel: string;
  otpErrText: string;
  directionsHref: string;
  shareHref: string;
  showTab: boolean;
  showPhoto: boolean;
  mediaClass: string;
  isLive: boolean;
  isDeal: boolean;
  redeem: () => void;
  isOut: boolean;
  stripClass: string;
  headClass: string;
  showFlowRail: boolean;
  r1: string;
  r2: string;
  r3: string;
  isPhone: boolean;
  sendCode: FormEventHandler<HTMLFormElement>;
  phoneFieldClass: string;
  phone: string;
  setPhone: ChangeEventHandler<HTMLInputElement>;
  errLen: boolean;
  errStart: boolean;
  consentClass: string;
  agreed: boolean;
  toggleAgree: ChangeEventHandler<HTMLInputElement>;
  errAgree: boolean;
  howOpen: boolean;
  toggleHow: () => void;
  isOtp: boolean;
  verify: FormEventHandler<HTMLFormElement>;
  masked: ReactNode;
  changeNumber: () => void;
  otpClass: string;
  otp: string;
  setOtp: ChangeEventHandler<HTMLInputElement>;
  cells: Array<{
    cls: string;
    v: ReactNode;
  }>;
  otpErr: boolean;
  resendWait: boolean;
  secsLabel: ReactNode;
  resendReady: boolean;
  resend: () => void;
  verifyLabel: ReactNode;
  /** When the code was redeemed, for the "validated" screen. Null = unknown. */
  usedWhen: string | null;
  isDetails: boolean;
  fullName: string;
  email: string;
  detailsErr: string;
  detailsLabel: string;
  setFullName: ChangeEventHandler<HTMLInputElement>;
  setEmail: ChangeEventHandler<HTMLInputElement>;
  submitDetails: FormEventHandler<HTMLFormElement>;
  pin: string;
  pinErr: string;
  pinLabel: string;
  setPin: ChangeEventHandler<HTMLInputElement>;
  submitPin: FormEventHandler<HTMLFormElement>;
  merchant: string;
  offerLine: string;
  door: DropDoor;
  isCode: boolean;
  copy: () => void;
  notCopied: boolean;
  copied: boolean;
  showVenue: () => void;
  startOver: () => void;
  isVenue: boolean;
  closeVenue: () => void;
  isUsed: boolean;
  tellMe: () => void;
  isListed: boolean;
}

export function DropTileView({ m, phoneRef, otpRef, pinRef, nameRef }: { m: DropTileModel; phoneRef: Ref<HTMLInputElement>; otpRef: Ref<HTMLInputElement>; pinRef: Ref<HTMLInputElement>; nameRef: Ref<HTMLInputElement> }) {
  return (
    <div className="pp dt">
      <svg className="dt-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <g id="dt-g">
            <path d="M2.88 11.64C-5.12 3.63 5.02 -2.37 15.54 1.91C7.65 4.58 5.6 8.27 4.84 11.01C4.6 11.9 3.53 12.3 2.88 11.64Z" />
            <path d="M10.59 12.59C12.78 12.59 14.56 14.37 14.56 16.56C14.56 17.61 14.15 18.56 13.49 19.27C13.12 19.65 12.86 20.15 12.9 20.68L13.3 26.17C13.36 27.04 12.67 27.78 11.81 27.78H9.46C8.59 27.78 7.91 27.03 7.97 26.17L8.38 20.78C8.42 20.24 8.14 19.72 7.76 19.33C7.06 18.62 6.63 17.64 6.63 16.56C6.63 14.37 8.4 12.59 10.59 12.59Z" />
            <path d="M18.15 18.29C18.42 4.88 7.84 1.36 3.63 1.36C23.42 -5.14 32.26 13.5 19.79 19.47C19 19.85 18.13 19.18 18.15 18.29Z" />
          </g>
          <pattern id="dt-paper" width="72" height="72" patternUnits="userSpaceOnUse">
            <g fill="#ece9ba" fillOpacity=".16">
              <use href="#dt-g" transform="translate(9 8) scale(.72)" />
              <use href="#dt-g" transform="translate(45 44) rotate(-18 9 10) scale(.72)" />
            </g>
            <path fill="#f9d25a" fillOpacity=".8" d="M52 6c.4 3.8 2.2 5.6 6 6-3.8.4-5.6 2.2-6 6-.4-3.8-2.2-5.6-6-6 3.8-.4 5.6-2.2 6-6Z" />
            <circle cx="17" cy="53" r="1.8" fill="#f9d25a" fillOpacity=".45" />
          </pattern>
          <g id="dt-arr">
            <circle cx="12" cy="12" r="12" fill="#fff" />
            <path d="M7.5 12h8.6M12.6 8.2l3.8 3.8-3.8 3.8" fill="none" stroke="#e24400" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <path id="dt-pet" d="M0 0C-1.2-7-2.5-12-8-18C-15-25.5-15-37-6.5-41C-2.5-42.8 2.5-42.8 6.5-41C15-37 15-25.5 8-18C2.5-12 1.2-7 0 0Z" />
        </defs>
      </svg>
      <div className="dt-card">
        {m.showTab && (
          <div className="dt-tabwrap">
            <div className="dt-tab">
              {"Drop"}
              <svg className="dt-tab-mark" viewBox="0 0 25.56 27.78" aria-hidden="true">
                <use href="#dt-g" />
              </svg>
            </div>
          </div>
        )}
        {m.showPhoto && (
          <>
            <div className={`dt-media ${m.mediaClass}`}>
              <div className="dt-photo-wrap">
                {m.door.photo ? (
                  <img className="dt-photo dt-photo--venue" key={m.door.no} src={m.door.photo} alt={`At ${m.door.name}`} decoding="async" referrerPolicy="no-referrer" />
                ) : (
                  <img className="dt-photo" src={img.dealLemonCooler.src} alt="A tall iced tea with a lemon wheel, beside a sandwich on a turquoise table" fetchPriority="high" decoding="async" />
                )}
              </div>
              <div className="dt-notch dt-notch--badges">
                {m.isLive && (
                  <span className="dt-badge">
                    <img className="dt-badge-coin" src={img.coin.src} alt="" loading="lazy" decoding="async" />
                    Live now
                  </span>
                )}
                <span className="dt-badge dt-badge--aqua">
                  <img className="dt-badge-coin" src={img.coin.src} alt="" loading="lazy" decoding="async" />
                  Early members
                  <span>&nbsp;only</span>
                </span>
              </div>
              {m.isDeal && (
                <div className="dt-notch dt-notch--cta">
                  <button type="button" className="pp-btn dt-cta" onClick={m.redeem}>
                    Redeem deal
                    <svg className="dt-arrow" viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="12" r="12" fill="#fff" />
                      <path d="M7.5 12h8.6M12.6 8.2l3.8 3.8-3.8 3.8" fill="none" stroke="#e24400" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              )}
              {m.isOut && (
                <p className="dt-stamp">
                  {m.info?.codesTotal ? `All ${m.info.codesTotal}` : 'All codes'}
                  <br />
                  {m.info?.codesTotal ? 'codes claimed' : 'claimed'}
                </p>
              )}
            </div>
            <div className={`dt-strip ${m.stripClass}`}>
              <span className="dt-strip-name">{m.merchant}</span>
              {' '}
              <span className="dt-strip-meta">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <span>
                  Restaurant
                  <i aria-hidden="true">{" · "}</i>
                  <b>{m.door.place}</b>
                </span>
              </span>
            </div>
            {m.isDeal && (
              <div className="dt-facts">
                {m.door.pill && (
                  <span className="pp-stat dt-plus">
                    <img src={img.coin.src} alt="" loading="lazy" decoding="async" />
                    {`${m.door.pill[0]} `}
                    <b>+</b>
                    {` ${m.door.pill[1]}`}
                  </span>
                )}
                {' '}
                <span className="dt-proof">
                  <i className="dt-pill-dot" aria-hidden="true" />
                  <span>
                    {m.info?.codesLeft != null && m.info.codesTotal ? `${m.info.codesLeft} of ${m.info.codesTotal} codes left` : 'Limited codes'}
                  </span>
                </span>
              </div>
            )}
            <div className={`dt-headwrap ${m.headClass}`}>
              <h3 className="dt-head">
                <span className="dt-head-1">{m.door.head[0]}</span>
                {m.door.head[1] ? <span className="dt-head-2">{m.door.head[1]}</span> : null}
              </h3>
            </div>
          </>
        )}
        {m.isDeal && (
          <div className="dt-body">
            <p className="dt-support">{m.door.support}</p>
            <button type="button" className="pp-btn dt-btn-full dt-go" onClick={m.redeem}>
              Redeem deal
              <svg className="dt-arrow" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#dt-arr" />
              </svg>
            </button>
            <p className="dt-micro">Under a minute. Your mobile number, plus name and email the first time.</p>
            <ol className="dt-rail dt-rail--deal" aria-label="How to get your code">
              <li className="dt-rs">
                <b className="dt-rs-n">
                  <span>1</span>
                </b>
                Your number
              </li>
              <li className="dt-rs-line" aria-hidden="true" />
              <li className="dt-rs">
                <b className="dt-rs-n">
                  <span>2</span>
                </b>
                Verify by SMS
              </li>
              <li className="dt-rs-line" aria-hidden="true" />
              <li className="dt-rs">
                <b className="dt-rs-n">
                  <span>3</span>
                </b>
                Get your code
              </li>
            </ol>
            <p className="dt-ways-h dt-ways-h--deal">At {m.merchant}, either:</p>
            <ul className="dt-ways-deal" aria-label="Two ways to redeem">
              <li>
                <span className="dt-ways-tag">Option 1</span>
                <span><b>Show your code.</b> Staff enter it.</span>
              </li>
              <li>
                <span className="dt-ways-tag">Option 2</span>
                <span><b>Staff give you a PIN.</b> Type it under your code.</span>
              </li>
            </ul>
            <p className="dt-terms">
              {m.info?.endDate ? `Until ${m.info.endDate} · ` : ''}
              {"Dine-in · one deal per number here · "}
              <Link className="dt-a" href="/terms">Terms</Link>
            </p>
          </div>
        )}
        {m.showFlowRail && (
          <ol className="dt-rail dt-rail--flow" aria-label="Progress">
            <li className={`dt-rs ${m.r1}`}>
              <b className="dt-rs-n">
                <span>1</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="#e24400" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </b>
              Your number
            </li>
            <li className="dt-rs-line" aria-hidden="true" />
            <li className={`dt-rs ${m.r2}`}>
              <b className="dt-rs-n">
                <span>2</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="#e24400" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </b>
              Verify by SMS
            </li>
            <li className="dt-rs-line" aria-hidden="true" />
            <li className={`dt-rs ${m.r3}`}>
              <b className="dt-rs-n">
                <span>3</span>
              </b>
              Redeem at {m.merchant}
            </li>
          </ol>
        )}
        {m.isPhone && (
          <form className="dt-panel" onSubmit={m.sendCode}>
            <h4 className="dt-title">Your number is your membership</h4>
            <label className="dt-label" htmlFor={m.ids.phone}>Mobile number</label>
            <div className={`dt-field ${m.phoneFieldClass}`}>
              <span className="dt-prefix">+230</span>
              {' '}
              <input className="dt-input" id={m.ids.phone} type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="5XXX XXXX" value={m.phone} onChange={m.setPhone} ref={phoneRef} aria-describedby={m.ids.help} />
            </div>
            {m.errLen && (
              <p className="dt-err" role="alert">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7.5v5.5M12 16.5v.2" />
                </svg>
                <span data-err="phone">Mobile numbers have 8 digits.</span>
              </p>
            )}
            {m.errStart && (
              <p className="dt-err" role="alert">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7.5v5.5M12 16.5v.2" />
                </svg>
                <span data-err="phone">Check the number. Mauritius mobiles start with 5.</span>
              </p>
            )}
            <p className="dt-help" id={m.ids.help}>We&apos;ll text a 6-digit code to check it&apos;s you. Mauritian mobiles only. One deal per number at each restaurant.</p>
            <label className={`dt-consent ${m.consentClass}`} htmlFor={m.ids.agree}>
              {' '}
              <span className="dt-check">
                <input className="dt-check-in" id={m.ids.agree} type="checkbox" checked={m.agreed} onChange={m.toggleAgree} />
                <span className="dt-check-box" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </span>
              {' '}
              <span className="dt-consent-text">
                {"I'm 18 or over and agree to the "}
                <Link className="dt-a" href="/terms">Terms</Link>
                {" and "}
                <Link className="dt-a" href="/privacy">Privacy Notice</Link>
                . PassPrivé may text or WhatsApp me about this Drop, new Drops and the app launch. I can opt out anytime.
              </span>
              {' '}
            </label>
            {m.errAgree && (
              <p className="dt-err" role="alert">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7.5v5.5M12 16.5v.2" />
                </svg>
                <span data-err="agree">Tick the box to become an early member and get your code.</span>
              </p>
            )}
            {m.apiError && (
              <p className="dt-err" role="alert">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7.5v5.5M12 16.5v.2" />
                </svg>
                <span data-err="api">{m.apiError}</span>
              </p>
            )}
            <button type="button" className="dt-linkbtn" aria-expanded={m.howOpen} onClick={m.toggleHow}>
              How we use your number
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            {m.howOpen && (
              <ul className="dt-how">
                <li>To check it&apos;s you, keep it to one deal per number at each restaurant, and tell you about Drops and the launch.</li>
                <li>{m.merchant} sees only your first name and the last two digits of your number.</li>
                <li>
                  {"Kept until you opt out. Controller: PassPrivé. "}
                  <Link className="dt-a" href="/privacy">Privacy notice</Link>
                </li>
              </ul>
            )}
            <button type="submit" className="pp-btn dt-btn-full" disabled={m.busy}>
              {m.sendLabel}
              <svg className="dt-arrow" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#dt-arr" />
              </svg>
            </button>
            <p className="dt-safe">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="5" y="11" width="14" height="9" rx="2.5" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
              No spam. We never sell your number.
            </p>
          </form>
        )}
        {m.isOtp && (
          <form className="dt-panel" onSubmit={m.verify}>
            <h4 className="dt-title">Enter the 6-digit code</h4>
            <p className="dt-sub">
              Sent by SMS to {m.masked} ·
              {' '}
              <button type="button" className="dt-linkbtn" style={{ margin: "0", minHeight: "0", fontSize: "14px" } as CSSProperties} onClick={m.changeNumber}>Change number</button>
            </p>
            <div className={`dt-otp ${m.otpClass}`}>
              <input className="dt-otp-input" type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={6} aria-label="6-digit code from the SMS" value={m.otp} onChange={m.setOtp} ref={otpRef} />
              {m.cells.map((c, $index) => (
                <Fragment key={$index}>
                  <span className={`dt-otp-cell ${c.cls}`} aria-hidden="true">{c.v}</span>
                </Fragment>
              ))}
            </div>
            {m.otpErr && (
              <p className="dt-err" role="alert">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7.5v5.5M12 16.5v.2" />
                </svg>
                <span data-err="otp">{m.otpErrText}</span>
              </p>
            )}
            {m.apiError && (
              <p className="dt-err" role="alert">
                <span>{m.apiError}</span>
              </p>
            )}
            {m.resendWait && (
              <p className="dt-resend">Resend code in {m.secsLabel}</p>
            )}
            {m.resendReady && (
              <p className="dt-resend">
                <button type="button" className="dt-linkbtn" style={{ margin: "0", minHeight: "0" } as CSSProperties} onClick={m.resend}>Resend code</button>
              </p>
            )}
            <button type="submit" className="pp-btn dt-btn-full">
              {m.verifyLabel}
            </button>
          </form>
        )}
        {m.isDetails && (
          <form className="dt-panel" onSubmit={m.submitDetails} noValidate>
            <h4 className="dt-title">Last step: your PassPrivé account</h4>
            <p className="dt-sub">Number verified. Add your name and email to create your account, then your code appears. Use the same number to sign in to the app at launch.</p>
            <label className="dt-label" htmlFor={m.ids.name}>Full name</label>
            <div className="dt-field">
              <input className="dt-input dt-input--text" id={m.ids.name} type="text" autoComplete="name" placeholder="Your full name" value={m.fullName} onChange={m.setFullName} ref={nameRef} />
            </div>
            <label className="dt-label" htmlFor={m.ids.email}>Email</label>
            <div className="dt-field">
              <input className="dt-input dt-input--text" id={m.ids.email} type="email" inputMode="email" autoComplete="email" autoCapitalize="off" spellCheck={false} placeholder="you@example.com" value={m.email} onChange={m.setEmail} />
            </div>
            {m.detailsErr && (
              <p className="dt-err" role="alert">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7.5v5.5M12 16.5v.2" />
                </svg>
                <span data-err="details">{m.detailsErr}</span>
              </p>
            )}
            <button type="submit" className="pp-btn dt-btn-full">
              {m.detailsLabel}
              <svg className="dt-arrow" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#dt-arr" />
              </svg>
            </button>
            <p className="dt-safe">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="5" y="11" width="14" height="9" rx="2.5" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
              Only PassPrivé sees your email. Restaurants never do.
            </p>
          </form>
        )}
        {m.isCode && (
          <>
            <div className="dt-gift">
              <svg className="dt-gift-paper" aria-hidden="true">
                <rect width="100%" height="100%" fill="url(#dt-paper)" />
              </svg>
              {' '}
              <svg className="dt-burst dt-burst--a" viewBox="-64 -64 128 128" aria-hidden="true">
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
              <svg className="dt-burst dt-burst--b" viewBox="-64 -64 128 128" aria-hidden="true">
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
              <span className="dt-petal dt-petal--1" aria-hidden="true">
                <svg viewBox="-16 -44 32 46">
                  <use href="#dt-pet" fill="#ee3a12" />
                </svg>
              </span>
              {' '}
              <span className="dt-petal dt-petal--2" aria-hidden="true">
                <svg viewBox="-16 -44 32 46">
                  <use href="#dt-pet" fill="#ff7a4d" />
                </svg>
              </span>
              {' '}
              <span className="dt-petal dt-petal--3" aria-hidden="true">
                <svg viewBox="-16 -44 32 46">
                  <use href="#dt-pet" fill="#ff7a4d" />
                </svg>
              </span>
              {' '}
              <span className="dt-petal dt-petal--4" aria-hidden="true">
                <svg viewBox="-16 -44 32 46">
                  <use href="#dt-pet" fill="#ee3a12" />
                </svg>
              </span>
              {' '}
              <span className="dt-petal dt-petal--5" aria-hidden="true">
                <svg viewBox="-16 -44 32 46">
                  <use href="#dt-pet" fill="#ee3a12" />
                </svg>
              </span>
              <p className="dt-eyebrow">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                You're in · early member
              </p>
              <h4 className="dt-gift-title">
                <span className="pp-serif">Alavot.</span>
                {' '}
                <span>Here's your code.</span>
              </h4>
              <div className="dt-tagwrap">
                <svg className="dt-tag-string" viewBox="0 0 60 66" fill="none" aria-hidden="true">
                  <path d="M54 62C34 62 28 40 16 30C6 22 0 12 6 0" stroke="#f9d25a" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
                {' '}
                <button type="button" className="dt-tag" onClick={m.copy} aria-label={`Copy your code, ${m.code}`}>
                  {' '}
                  <span className="dt-code" data-code="1">
                    {m.codeGroups.map((group, g) => (
                      <Fragment key={g}>
                        {g > 0 && ' '}
                        {group.split('').map((ch, i) => (
                          <span className="dt-ch" key={i}>{ch}</span>
                        ))}
                      </Fragment>
                    ))}
                  </span>
                  {m.notCopied && (
                    <span className="dt-tag-hint">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="9" y="9" width="11" height="11" rx="2.5" />
                        <path d="M5 15V6.5A1.5 1.5 0 0 1 6.5 5H15" />
                      </svg>
                      Tap to copy
                    </span>
                  )}
                  {m.copied && (
                    <span className="dt-tag-hint" role="status">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                      Copied
                    </span>
                  )}
                </button>
              </div>
              <div className="dt-wrapc" aria-hidden="true">
                <div className="dt-wrapc-half dt-wrapc-l">
                  <svg>
                    <rect width="100%" height="100%" fill="url(#dt-paper)" />
                  </svg>
                </div>
                <div className="dt-wrapc-half dt-wrapc-r">
                  <svg>
                    <rect width="100%" height="100%" fill="url(#dt-paper)" />
                  </svg>
                </div>
                <svg className="dt-bow" viewBox="0 0 120 84">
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
              </div>
            </div>
            <ol className="dt-rail dt-rail--flow" aria-label="Progress">
              <li className="dt-rs is-done">
                <b className="dt-rs-n">
                  <span>1</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#e24400" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </b>
                Your number
              </li>
              <li className="dt-rs-line" aria-hidden="true" />
              <li className="dt-rs is-done">
                <b className="dt-rs-n">
                  <span>2</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#e24400" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </b>
                Verify by SMS
              </li>
              <li className="dt-rs-line" aria-hidden="true" />
              <li className="dt-rs is-on">
                <b className="dt-rs-n">
                  <span>3</span>
                </b>
                Redeem at {m.merchant}
              </li>
            </ol>
            <div className="dt-sum">
              <img className="dt-sum-thumb" src={m.door.photo ?? img.dealLemonCooler.src} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" />
              <p className="dt-sum-text" style={{ margin: "0" } as CSSProperties}>
                {m.merchant} · {m.offerLine}
                <span>
                  {m.info?.endDate ? `Valid until ${m.info.endDate} · ` : ''}
                  {"Dine-in · One deal here per number"}
                </span>
              </p>
            </div>
            <div className="dt-meta">
              <span className="dt-status">Not used yet</span>
            </div>
            <div className="dt-body">
              <p className="dt-ways-h">Two ways to redeem at {m.merchant}</p>
              <p className="dt-way-h"><span>Option 1</span>Staff enter your code</p>
              <ol className="dt-venue-steps" aria-label="Option 1: staff enter your code">
                <li className="dt-vs">
                  <b>1</b>
                  Order as usual
                </li>
                <li className="dt-vs">
                  <b>2</b>
                  Tap Show at venue
                </li>
                <li className="dt-vs">
                  <b>3</b>
                  Staff enter your code. The deal is applied.
                </li>
              </ol>
              <p className="dt-way-h"><span>Option 2</span>Staff give you a PIN</p>
              <ol className="dt-venue-steps" aria-label="Option 2: staff give you a PIN">
                <li className="dt-vs">
                  <b>1</b>
                  Ask staff for the PIN
                </li>
                <li className="dt-vs">
                  <b>2</b>
                  Tap Show at venue
                </li>
                <li className="dt-vs">
                  <b>3</b>
                  Type it under your promo code. The deal is applied.
                </li>
              </ol>
              <div className="dt-actions">
                <button type="button" className="pp-btn dt-act-main" onClick={m.showVenue}>
                  Show at venue
                  <svg className="dt-arrow" viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#dt-arr" />
                  </svg>
                </button>
                {' '}
                <a className="pp-btn pp-btn--line dt-act" href={m.directionsHref} target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  Directions
                </a>
                {' '}
                <a className="pp-btn pp-btn--line dt-act" href={m.shareHref} target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 20l1.4-4.3A8 8 0 1 1 8.4 19L4 20Z" />
                  </svg>
                  Share on WhatsApp
                </a>
              </div>
              <p className="dt-note">Each friend needs their own code.</p>
              <p className="dt-bridge" style={{ marginBottom: "0" } as CSSProperties}>
                <img src={img.coin.src} alt="" loading="lazy" decoding="async" />
                <span>
                  {"Founding members save 50%. "}
                  <a className="dt-a" href="#membership">See founding prices</a>
                </span>
              </p>
              <button type="button" className="dt-restart" onClick={m.startOver}>Start over</button>
            </div>
          </>
        )}
        {m.isVenue && (
          <div className="dt-venue">
            <div className="dt-venue-top">
              <img className="dt-venue-logo" src={img.logo.src} alt="PassPrivé" loading="lazy" decoding="async" />
              <button type="button" className="dt-close" aria-label="Close" onClick={m.closeVenue}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <p className="dt-venue-deal">
              <b>{m.merchant}</b>
              {m.offerLine}
            </p>
            <p className="dt-way-h dt-way-h--venue"><span>Option 1</span>Show this code to staff</p>
            <div className="dt-venue-code" data-code="venue">
              <span>{m.codeGroups[0]}</span>
              <span>{m.codeGroups.slice(1).join(' ')}</span>
            </div>
            <div className="dt-venue-row">
              <span>{m.info?.endDate ? `Valid until ${m.info.endDate}` : 'One deal here per number'}</span>
              <span className="dt-status">Not used yet</span>
            </div>
            <form className="dt-pin" onSubmit={m.submitPin} noValidate>
              <p className="dt-way-h dt-way-h--pin"><span>Option 2</span>Staff gave you a PIN?</p>
              <ol className="dt-pin-steps">
                <li><b>1</b>Ask the staff for the PIN</li>
                <li><b>2</b>Type it below</li>
                <li><b>3</b>Tap Validate my offer. The deal is applied.</li>
              </ol>
              <label className="dt-pin-label" htmlFor={m.ids.pin}>PIN from the staff</label>
              <input
                id={m.ids.pin}
                ref={pinRef}
                className={`dt-pin-input ${m.pinErr ? 'is-err' : ''}`}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                autoComplete="off"
                maxLength={6}
                placeholder="Enter PIN"
                value={m.pin}
                onChange={m.setPin}
                aria-invalid={m.pinErr ? true : undefined}
              />
              {m.pinErr && (
                <p className="dt-err" role="alert">
                  <span data-err="pin">{m.pinErr}</span>
                </p>
              )}
              <button type="submit" className="pp-btn dt-btn-full">{m.pinLabel}</button>
            </form>
            <button type="button" className="pp-btn pp-btn--line dt-btn-full" onClick={m.closeVenue}>Close</button>
          </div>
        )}
        {m.isUsed && (
          <div className="dt-panel">
            <h4 className="dt-title">Validated at {m.merchant}. Enjoy.</h4>
            <div className="dt-usedtag">
              <span className="dt-usedtick">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
              <span className="dt-code">{m.code}</span>
            </div>
            <p className="dt-usednote" data-used="note">
              {m.usedWhen ? `Redeemed ${m.usedWhen}. ` : 'Already redeemed. '}
              One deal per number here. Your code still works at the other drop restaurants: pick another drop above.
            </p>
            <p className="dt-next">
              <svg viewBox="0 0 25.56 27.78" fill="#ff4e08" aria-hidden="true">
                <use href="#dt-g" />
              </svg>
              <span>
                {m.info?.nextDropDate ? `More drops land ${m.info.nextDropDate}. ` : 'More drops are on their way. '}
                You&apos;ll hear first.
              </span>
            </p>
            <button type="button" className="dt-restart" onClick={m.startOver}>Claim with another number</button>
          </div>
        )}
        {m.isOut && (
          <div className="dt-panel">
            <button type="button" className="pp-btn dt-btn-full" style={{ marginTop: "0" } as CSSProperties} onClick={m.tellMe}>
              Tell me first
              <svg className="dt-arrow" viewBox="0 0 24 24" aria-hidden="true">
                <use href="#dt-arr" />
              </svg>
            </button>
            <p className="dt-next">
              <svg viewBox="0 0 25.56 27.78" fill="#ff4e08" aria-hidden="true">
                <use href="#dt-g" />
              </svg>
              <span>
                {m.info?.nextDropDate ? `More drops land ${m.info.nextDropDate}. ` : 'More drops are on their way. '}
                Early members hear first.
              </span>
            </p>
          </div>
        )}
        {m.isListed && (
          <div className="dt-panel">
            <h4 className="dt-title">You're in.</h4>
            <p className="dt-next">
              <svg viewBox="0 0 25.56 27.78" fill="#ff4e08" aria-hidden="true">
                <use href="#dt-g" />
              </svg>
              <span>We'll text you the moment new drops land.</span>
            </p>
            <button type="button" className="dt-restart" onClick={m.startOver}>Start over</button>
          </div>
        )}
      </div>
    </div>
  );
}
