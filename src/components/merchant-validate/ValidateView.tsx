// Markup for <Validate>, converted from design/canvas/project/Validate.dc.html.
// Pure view: all state and handlers come in through `m` (see Validate.tsx).
import { Fragment, type CSSProperties, type ChangeEventHandler, type FormEventHandler, type KeyboardEventHandler, type MouseEventHandler, type ReactNode, type Ref } from 'react';
import { img } from '@/lib/images';

export interface ValidateModel {
  today: ReactNode;
  redeemed: boolean;
  submit: FormEventHandler<HTMLFormElement>;
  inputId: string;
  hasDigits: boolean;
  reset: () => void;
  fieldClass: string;
  code: string;
  setCode: ChangeEventHandler<HTMLInputElement>;
  keyDown: KeyboardEventHandler<HTMLInputElement>;
  cellsA: Array<{
    cls: string;
    v: ReactNode;
  }>;
  cellsB: Array<{
    cls: string;
    v: ReactNode;
  }>;
  resultClass: string;
  status: string;
  isIdle: boolean;
  short: boolean;
  count: ReactNode;
  isValid: boolean;
  mark: () => void;
  isDone: boolean;
  doneAt: ReactNode;
  undo: () => void;
  isUsed: boolean;
  usedAt: ReactNode;
  isBad: boolean;
  countToday: string;
  countTotal: string;
  codesTotal: string;
  endDate: string;
  showSample: boolean;
  rows: Array<{
    cls: string;
    time: ReactNode;
    end: ReactNode;
    label: ReactNode;
  }>;
  keys: Array<{
    d: string;
  }>;
  /** Keypad digit buttons: the digit is read from the button's data-key. */
  pressKey: MouseEventHandler<HTMLButtonElement>;
  back: () => void;
  check: () => void;
}

export function ValidateView({ m, inputRef }: { m: ValidateModel; inputRef: Ref<HTMLInputElement> }) {
  return (
    <div className="pp val-root" style={{ width: "834px", minHeight: "1112px" } as CSSProperties}>
      <svg className="val-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <g id="val-g">
            <path d="M2.88 11.64C-5.12 3.63 5.02 -2.37 15.54 1.91C7.65 4.58 5.6 8.27 4.84 11.01C4.6 11.9 3.53 12.3 2.88 11.64Z" />
            <path d="M10.59 12.59C12.78 12.59 14.56 14.37 14.56 16.56C14.56 17.61 14.15 18.56 13.49 19.27C13.12 19.65 12.86 20.15 12.9 20.68L13.3 26.17C13.36 27.04 12.67 27.78 11.81 27.78H9.46C8.59 27.78 7.91 27.03 7.97 26.17L8.38 20.78C8.42 20.24 8.14 19.72 7.76 19.33C7.06 18.62 6.63 17.64 6.63 16.56C6.63 14.37 8.4 12.59 10.59 12.59Z" />
            <path d="M18.15 18.29C18.42 4.88 7.84 1.36 3.63 1.36C23.42 -5.14 32.26 13.5 19.79 19.47C19 19.85 18.13 19.18 18.15 18.29Z" />
          </g>
          <pattern id="val-paper" width="72" height="72" patternUnits="userSpaceOnUse">
            <g fill="#ece9ba" fillOpacity=".16">
              <use href="#val-g" transform="translate(9 8) scale(.72)" />
              <use href="#val-g" transform="translate(45 44) rotate(-18 9 10) scale(.72)" />
            </g>
            <circle cx="54" cy="12" r="1.5" fill="#f9d25a" fillOpacity=".34" />
            <circle cx="17" cy="53" r="1.5" fill="#f9d25a" fillOpacity=".34" />
          </pattern>
        </defs>
      </svg>
      <p className="val-ribbon">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 1c.8 7 4 10.2 11 11-7 .8-10.2 4-11 11-.8-7-4-10.2-11-11 7-.8 10.2-4 11-11Z" />
        </svg>
        <span className="pp-serif">Zwaye Nwel</span>
        <span className="val-ribbon-dot" aria-hidden="true">·</span>
        <span>Privé Drops</span>
        <span className="val-ribbon-dot" aria-hidden="true">·</span>
        <span>staff check-in</span>
      </p>
      <header className="val-head">
        <svg className="val-spark val-spark--1" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 1c.8 7 4 10.2 11 11-7 .8-10.2 4-11 11-.8-7-4-10.2-11-11 7-.8 10.2-4 11-11Z" />
        </svg>
        {' '}
        <svg className="val-spark val-spark--2" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 1c.8 7 4 10.2 11 11-7 .8-10.2 4-11 11-.8-7-4-10.2-11-11 7-.8 10.2-4 11-11Z" />
        </svg>
        <div className="val-tabwrap">
          <p className="val-tab">
            {"Drop "}
            <span className="val-tab-n">01</span>
          </p>
        </div>
        <div className="val-top">
          <img className="val-logo" src={img.logoWhite.src} alt="PassPrivé" loading="lazy" decoding="async" />
          <p className="val-date">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3.5" y="5" width="17" height="15" rx="3" />
              <path d="M3.5 10h17M8 3v4M16 3v4" />
            </svg>
            {"Today "}
            <span className="val-date-b">
              {m.today}
            </span>
          </p>
        </div>
        <div className="val-venue">
          <div>
            <h1 className="val-name">CocoChill</h1>
            <p className="val-deal">
              {"Free mocktail "}
              <span className="pp-serif">with every plate</span>
            </p>
          </div>
          <div className="val-counters">
            <div className="val-count">
              <p className="val-count-n">
                <span>{m.countToday}</span>
                {m.redeemed && (
                  <span className="val-plus">+1</span>
                )}
              </p>
              <p className="val-count-l">Redeemed today</p>
            </div>
            <div className="val-count">
              <p className="val-count-n">
                <span>{m.countTotal}</span>
                {m.redeemed && (
                  <span className="val-plus">+1</span>
                )}
                {m.codesTotal && <span className="val-count-of">of {m.codesTotal}</span>}
              </p>
              <p className="val-count-l">Total redeemed</p>
            </div>
          </div>
        </div>
      </header>
      <main className="val-body">
        <form className="val-entry" onSubmit={m.submit}>
          <div className="val-entry-top">
            <label className="val-label" htmlFor={m.inputId}>Enter promo code</label>
            {m.hasDigits && (
              <button type="button" className="val-link" onClick={m.reset}>Clear</button>
            )}
          </div>
          <div className={`val-field ${m.fieldClass}`}>
            <span className="val-prefix">COCO</span>
            <div className="val-cells">
              <input id={m.inputId} className="val-input" type="text" inputMode="none" pattern="[0-9]*" autoComplete="off" value={m.code} onChange={m.setCode} onKeyDown={m.keyDown} ref={inputRef} />
              {m.cellsA.map((c, $index) => (
                <Fragment key={$index}>
                  <span className={`val-cell ${c.cls}`} aria-hidden="true">{c.v}</span>
                </Fragment>
              ))}
              <span className="val-dash" aria-hidden="true" />
              {m.cellsB.map((c, $index) => (
                <Fragment key={$index}>
                  <span className={`val-cell ${c.cls}`} aria-hidden="true">{c.v}</span>
                </Fragment>
              ))}
            </div>
          </div>
        </form>
        <div className={`val-result ${m.resultClass}`} role="status" aria-live="polite" data-state={m.status}>
          {m.isIdle && (
            <div className="val-card val-card--idle">
              <div className="val-ph" aria-hidden="true">
                <div className="val-ph-screen">
                  <svg className="val-ph-glyph" viewBox="0 0 25.56 27.78" fill="#ff4e08">
                    <use href="#val-g" />
                  </svg>
                  {' '}
                  <span className="val-ph-strip">CocoChill</span>
                  {' '}
                  <span className="val-ph-coco">COCO</span>
                  {' '}
                  <span className="val-ph-digits">482 917</span>
                  {' '}
                  <span className="val-ph-chip">Not used yet</span>
                </div>
                <span className="val-ph-flag">6 digits</span>
              </div>
              <div className="val-idle-main">
                <h2 className="val-hint">
                  <span>Type the 6 digits</span>
                  {' '}
                  <span className="pp-serif">on the guest's screen.</span>
                </h2>
                {m.short && (
                  <p className="val-short" data-short="1">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7.5v5.5M12 16.5v.2" />
                    </svg>
                    <span>That's {m.count} of 6 digits. Keep going.</span>
                  </p>
                )}
                <ol className="val-rail" aria-label="How it works">
                  <li className="val-rs is-on">
                    <span className="val-rs-n">1</span>
                    Type the code
                  </li>
                  <li className="val-rs-line" aria-hidden="true" />
                  <li className="val-rs">
                    <span className="val-rs-n">2</span>
                    Mark as redeemed
                  </li>
                  <li className="val-rs-line" aria-hidden="true" />
                  <li className="val-rs">
                    <span className="val-rs-n">3</span>
                    Serve the mocktail
                  </li>
                </ol>
              </div>
            </div>
          )}
          {m.isValid && (
            <div className="val-card val-card--valid">
              <div className="val-st">
                <span className="val-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <div className="val-st-main">
                  <h2 className="val-verdict">Valid</h2>
                  <p className="val-offer">
                    {"Free mocktail "}
                    <span className="pp-serif">with every plate</span>
                  </p>
                </div>
              </div>
              <ul className="val-facts">
                <li className="pp-chip val-fact">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4.5 20.5c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5" />
                  </svg>
                  Early member · +230 5••• ••45
                </li>
                <li className="pp-chip val-fact">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3.5" y="5" width="17" height="15" rx="3" />
                    <path d="M3.5 10h17M8 3v4M16 3v4" />
                  </svg>
                  {m.endDate ? `Valid until ${m.endDate}` : 'One use per code'}
                </li>
              </ul>
              <div className="val-actions">
                <button type="button" className="pp-btn val-btn-main" onClick={m.mark}>
                  Mark as redeemed
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="12" fill="#fff" />
                    <path d="M6.8 12.4l3.5 3.5 6.9-7.3" fill="none" stroke="#e24400" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                {' '}
                <button type="button" className="pp-btn pp-btn--line val-btn-2" onClick={m.reset}>Cancel</button>
              </div>
            </div>
          )}
          {m.isDone && (
            <div className="val-card val-card--done">
              <svg className="val-paper" aria-hidden="true">
                <rect width="100%" height="100%" fill="url(#val-paper)" />
              </svg>
              {' '}
              <span className="val-petal val-petal--1" aria-hidden="true">
                <svg viewBox="-16 -44 32 46">
                  <path fill="#ee3a12" d="M0 0C-1.2-7-2.5-12-8-18C-15-25.5-15-37-6.5-41C-2.5-42.8 2.5-42.8 6.5-41C15-37 15-25.5 8-18C2.5-12 1.2-7 0 0Z" />
                </svg>
              </span>
              {' '}
              <span className="val-petal val-petal--2" aria-hidden="true">
                <svg viewBox="-16 -44 32 46">
                  <path fill="#ff7a4d" d="M0 0C-1.2-7-2.5-12-8-18C-15-25.5-15-37-6.5-41C-2.5-42.8 2.5-42.8 6.5-41C15-37 15-25.5 8-18C2.5-12 1.2-7 0 0Z" />
                </svg>
              </span>
              {' '}
              <span className="val-petal val-petal--3" aria-hidden="true">
                <svg viewBox="-16 -44 32 46">
                  <path fill="#ff7a4d" d="M0 0C-1.2-7-2.5-12-8-18C-15-25.5-15-37-6.5-41C-2.5-42.8 2.5-42.8 6.5-41C15-37 15-25.5 8-18C2.5-12 1.2-7 0 0Z" />
                </svg>
              </span>
              {' '}
              <span className="val-petal val-petal--4" aria-hidden="true">
                <svg viewBox="-16 -44 32 46">
                  <path fill="#ee3a12" d="M0 0C-1.2-7-2.5-12-8-18C-15-25.5-15-37-6.5-41C-2.5-42.8 2.5-42.8 6.5-41C15-37 15-25.5 8-18C2.5-12 1.2-7 0 0Z" />
                </svg>
              </span>
              {' '}
              <svg className="val-dsp val-dsp--1" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 1c.8 7 4 10.2 11 11-7 .8-10.2 4-11 11-.8-7-4-10.2-11-11 7-.8 10.2-4 11-11Z" />
              </svg>
              {' '}
              <svg className="val-dsp val-dsp--2" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 1c.8 7 4 10.2 11 11-7 .8-10.2 4-11 11-.8-7-4-10.2-11-11 7-.8 10.2-4 11-11Z" />
              </svg>
              {' '}
              <svg className="val-dsp val-dsp--3" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 1c.8 7 4 10.2 11 11-7 .8-10.2 4-11 11-.8-7-4-10.2-11-11 7-.8 10.2-4 11-11Z" />
              </svg>
              {' '}
              <svg className="val-dsp val-dsp--4" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 1c.8 7 4 10.2 11 11-7 .8-10.2 4-11 11-.8-7-4-10.2-11-11 7-.8 10.2-4 11-11Z" />
              </svg>
              <div className="val-stampwrap" aria-hidden="true">
                <svg className="val-burst" viewBox="-64 -64 128 128">
                  <path stroke="#f9d25a" strokeWidth="1.6" d="M0 -16L0 -50M12.5 -10L39.1 -31.2M15.6 3.6L48.7 11.1M6.9 14.4L21.7 45M-6.9 14.4L-21.7 45M-15.6 3.6L-48.7 11.1M-12.5 -10L-39.1 -31.2" />
                  <path stroke="#ffa582" strokeWidth="1.2" d="M9.5 -19.8L16.5 -34.2M21.4 -4.9L37 -8.5M17.2 13.7L29.7 23.7M0 22L0 38M-17.2 13.7L-29.7 23.7M-21.4 -4.9L-37 -8.5M-9.5 -19.8L-16.5 -34.2" />
                  <g fill="#f9d25a" stroke="none">
                    <circle cx="0" cy="-60" r="1.6" />
                    <circle cx="46.9" cy="-37.4" r="1.6" />
                    <circle cx="58.5" cy="13.4" r="1.6" />
                    <circle cx="26" cy="54.1" r="1.6" />
                    <circle cx="-26" cy="54.1" r="1.6" />
                    <circle cx="-58.5" cy="13.4" r="1.6" />
                    <circle cx="-46.9" cy="-37.4" r="1.6" />
                  </g>
                </svg>
                {' '}
                <span className="val-ringfx" />
                <div className="val-stamp" data-stamp="1">
                  <span className="val-pt" />
                  <span className="val-pt val-pt--2" />
                  <span className="val-pt val-pt--3" />
                  {' '}
                  <span className="val-face">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                    <span className="val-face-w">Validated</span>
                  </span>
                </div>
              </div>
              <div className="val-done-main">
                <p className="val-eyebrow">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                  COCO 482 917 · early member
                </p>
                <h2 className="val-done-title">
                  <span className="pp-serif">Validated</span>
                  {' '}
                  <span>· {m.doneAt}</span>
                </h2>
                <p className="val-done-sub">Serve the mocktail. The guest's phone now shows Used.</p>
                <div className="val-done-actions">
                  <button type="button" className="pp-btn val-btn-next" onClick={m.reset}>
                    Next code
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="12" r="12" fill="#fff" />
                      <path d="M7.5 12h8.6M12.6 8.2l3.8 3.8-3.8 3.8" fill="none" stroke="#e24400" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  {' '}
                  <button type="button" className="pp-btn val-btn-ghost" onClick={m.undo}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M8 5 4 9l4 4" />
                      <path d="M4 9h10a6 6 0 0 1 0 12h-4" />
                    </svg>
                    Undo
                  </button>
                </div>
              </div>
            </div>
          )}
          {m.isUsed && (
            <div className="val-card val-card--used">
              <div className="val-st">
                <span className="val-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3.6 21.4 19.8H2.6L12 3.6Z" />
                    <path d="M12 9.8v4.6M12 17v.2" />
                  </svg>
                </span>
                <div className="val-st-main">
                  <h2 className="val-verdict">Already used</h2>
                  <p className="val-line">
                    {"Validated here "}
                    <span className="val-line-b">today at {m.usedAt}</span>
                    . Don't serve the free mocktail again.
                  </p>
                </div>
              </div>
              <div className="val-actions">
                <button type="button" className="pp-btn val-btn-plain" onClick={m.reset}>
                  Next code
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h13M12.5 6.5 18 12l-5.5 5.5" />
                  </svg>
                </button>
              </div>
            </div>
          )}
          {m.isBad && (
            <div className="val-card val-card--bad">
              <div className="val-st">
                <span className="val-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
                  </svg>
                </span>
                <div className="val-st-main">
                  <h2 className="val-verdict">No such code</h2>
                  <p className="val-line">Check the 6 digits with the guest, then type them again.</p>
                </div>
              </div>
              <div className="val-actions">
                <button type="button" className="pp-btn val-btn-plain" onClick={m.reset}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5" />
                    <path d="M4.5 4.5v4.2h4.2" />
                  </svg>
                  Try again
                </button>
              </div>
            </div>
          )}
        </div>
        <div className="val-lower">
          <section className="val-log" aria-label="Last 5 today">
            <div className="val-log-top">
              <h2 className="val-log-title">Last 5 today</h2>
              {m.showSample && <span className="val-sample">Sample rows</span>}
            </div>
            <ol className="val-rows">
              {m.rows.map((r, $index) => (
                <Fragment key={$index}>
                  <li className={`val-row ${r.cls}`}>
                    <span className="val-row-time">{r.time}</span>
                    <span className="val-row-end">
                      <span className="val-row-dots" aria-hidden="true">···</span>
                      {' '}
                      {r.end}
                    </span>
                    <span className="val-row-res">
                      <svg className="val-ri-ok" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                      <svg className="val-ri-used" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 3.6 21.4 19.8H2.6L12 3.6Z" />
                        <path d="M12 9.8v4.6M12 17v.2" />
                      </svg>
                      <svg className="val-ri-bad" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
                      </svg>
                      {r.label}
                    </span>
                  </li>
                </Fragment>
              ))}
            </ol>
          </section>
          <div className="val-pad" role="group" aria-label="Number keypad">
            {m.keys.map((k, $index) => (
              <Fragment key={$index}>
                <button type="button" className="val-key" data-key={k.d} onClick={m.pressKey}>{k.d}</button>
              </Fragment>
            ))}
            <button type="button" className="val-key" data-key="back" aria-label="Delete the last digit" onClick={m.back}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 5h10.5A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5H9l-6-7 6-7Z" />
                <path d="M12 9.5l5 5M17 9.5l-5 5" />
              </svg>
            </button>
            {' '}
            <button type="button" className="val-key" data-key="0" onClick={m.pressKey}>0</button>
            {' '}
            <button type="button" className="val-key val-key--check" data-key="check" onClick={m.check}>Check code</button>
          </div>
        </div>
        <p className="val-proto">
          <span className="val-sample">Prototype</span>
          <span>
            {"Try "}
            <span className="val-proto-b">482 917</span>
            {" (valid) or "}
            <span className="val-proto-b">111 111</span>
            {" (already used). Any other 6 digits: no such code."}
          </span>
        </p>
      </main>
    </div>
  );
}
