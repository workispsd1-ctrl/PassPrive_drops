// Markup for <Hero>, converted from design/canvas/project/Hero.dc.html.
// Pure view: all state and handlers come in through `m` (see Hero.tsx).
import type { DropInfo } from '@/lib/api-types';
import { Fragment, type CSSProperties, type Ref } from 'react';
import { img } from '@/lib/images';
import { DropTile } from '@/components/drop-tile/DropTile';

export interface HeroModel {
  /** Live drop facts from the Google Sheet; null until loaded or when not set. */
  info: DropInfo | null;
  backSwags: readonly unknown[];
  frontSwags: Array<{
    c1: string;
    c2: string;
    c3: string;
    c4: string;
    c5: string;
    c6: string;
  }>;
}

export function HeroView({ m, rootRef }: { m: HeroModel; rootRef: Ref<HTMLElement> }) {
  return (
    <header className="pp hero" id="top" ref={rootRef}>
      <svg className="hero-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <g id="hero-g">
            <path d="M2.88 11.64C-5.12 3.63 5.02 -2.37 15.54 1.91C7.65 4.58 5.6 8.27 4.84 11.01C4.6 11.9 3.53 12.3 2.88 11.64Z" />
            <path d="M10.59 12.59C12.78 12.59 14.56 14.37 14.56 16.56C14.56 17.61 14.15 18.56 13.49 19.27C13.12 19.65 12.86 20.15 12.9 20.68L13.3 26.17C13.36 27.04 12.67 27.78 11.81 27.78H9.46C8.59 27.78 7.91 27.03 7.97 26.17L8.38 20.78C8.42 20.24 8.14 19.72 7.76 19.33C7.06 18.62 6.63 17.64 6.63 16.56C6.63 14.37 8.4 12.59 10.59 12.59Z" />
            <path d="M18.15 18.29C18.42 4.88 7.84 1.36 3.63 1.36C23.42 -5.14 32.26 13.5 19.79 19.47C19 19.85 18.13 19.18 18.15 18.29Z" />
          </g>
          <pattern id="hero-paper" width="72" height="72" patternUnits="userSpaceOnUse" patternTransform="scale(.6)">
            <g fill="#ece9ba" fillOpacity=".17">
              <use href="#hero-g" transform="translate(9 8) scale(.72)" />
              <use href="#hero-g" transform="translate(45 44) rotate(-18 9 10) scale(.72)" />
            </g>
            <path fill="#f9d25a" fillOpacity=".8" d="M52 6c.4 3.8 2.2 5.6 6 6-3.8.4-5.6 2.2-6 6-.4-3.8-2.2-5.6-6-6 3.8-.4 5.6-2.2 6-6Z" />
            <circle cx="17" cy="53" r="1.8" fill="#f9d25a" fillOpacity=".45" />
          </pattern>
          <radialGradient id="hero-b-gold" cx="64%" cy="28%" r="80%">
            <stop offset="0" stopColor="#fff3c4" />
            <stop offset=".35" stopColor="#f9d25a" />
            <stop offset=".72" stopColor="#d9a93a" />
            <stop offset="1" stopColor="#9a7420" />
          </radialGradient>
          <radialGradient id="hero-b-night" cx="64%" cy="28%" r="80%">
            <stop offset="0" stopColor="#6a5844" />
            <stop offset=".35" stopColor="#272020" />
            <stop offset=".8" stopColor="#0e0c18" />
            <stop offset="1" stopColor="#050408" />
          </radialGradient>
          <radialGradient id="hero-b-orange" cx="36%" cy="28%" r="80%">
            <stop offset="0" stopColor="#ffc09c" />
            <stop offset=".3" stopColor="#ff6a30" />
            <stop offset=".62" stopColor="#ff4e08" />
            <stop offset="1" stopColor="#b92f00" />
          </radialGradient>
          <linearGradient id="hero-cap" x1="0" x2="1">
            <stop offset="0" stopColor="#a89039" />
            <stop offset=".35" stopColor="#f7df95" />
            <stop offset=".7" stopColor="#f9d25a" />
            <stop offset="1" stopColor="#a07c22" />
          </linearGradient>
          <path id="hero-sp" d="M12 0C12.8 7.5 16.5 11.2 24 12C16.5 12.8 12.8 16.5 12 24C11.2 16.5 7.5 12.8 0 12C7.5 11.2 11.2 7.5 12 0Z" />
          <g id="hero-pet">
            <path d="M0 0C-1.2-7-2.5-12-8-18C-15-25.5-15-37-6.5-41C-2.5-42.8 2.5-42.8 6.5-41C15-37 15-25.5 8-18C2.5-12 1.2-7 0 0Z" />
            <path d="M0-6C-.8-15-.8-25 0-36" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="1.3" strokeLinecap="round" />
          </g>
        </defs>
      </svg>
      <div className="hero-night pp-on-dark">
        <i className="hero-bk hero-bk--1" aria-hidden="true" />
        <i className="hero-bk hero-bk--2" aria-hidden="true" />
        <i className="hero-bk hero-bk--3" aria-hidden="true" />
        <i className="hero-bk hero-bk--4" aria-hidden="true" />
        <i className="hero-bk hero-bk--5" aria-hidden="true" />
        <i className="hero-bk hero-bk--6" aria-hidden="true" />
        <i className="hero-bk hero-bk--7" aria-hidden="true" />
        <i className="hero-bk hero-bk--8" aria-hidden="true" />
        {' '}
        <svg className="hero-spark hero-spark--1" viewBox="0 0 24 24" aria-hidden="true">
          <use href="#hero-sp" />
        </svg>
        <svg className="hero-spark hero-spark--2" viewBox="0 0 24 24" aria-hidden="true">
          <use href="#hero-sp" />
        </svg>
        <svg className="hero-spark hero-spark--3" viewBox="0 0 24 24" aria-hidden="true">
          <use href="#hero-sp" />
        </svg>
        <svg className="hero-spark hero-spark--4" viewBox="0 0 24 24" aria-hidden="true">
          <use href="#hero-sp" />
        </svg>
        <svg className="hero-spark hero-spark--5" viewBox="0 0 24 24" aria-hidden="true">
          <use href="#hero-sp" />
        </svg>
        <p className="hero-ribbon">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <use href="#hero-sp" />
          </svg>
          <span className="pp-serif">Zwaye Nwel</span>
          <i aria-hidden="true">·</i>
          <span>Drop 01 is live</span>
          <i aria-hidden="true">·</i>
          <span>early members only</span>
        </p>
        <div className="hero-bar">
          <a className="hero-logo" href="#top">
            <img src={img.logoWhite.src} alt="PassPrivé" decoding="async" />
          </a>
          <nav className="hero-nav" aria-label="Main">
            <a href="#drop">Drops</a>
            <a href="#membership">Membership</a>
            <a href="#app">The app</a>
            <a href="#merchants">For merchants</a>
          </nav>
          <a className="pp-btn pp-btn--blue pp-btn--sm hero-navcta" href="#drop">Redeem deal</a>
        </div>
        <div className="hero-eave" aria-hidden="true">
          <div className="hero-gl hero-gl--back">
            {m.backSwags.map((s, $index) => (
              <Fragment key={$index}>
                <div className="hero-swag">
                  <svg className="hero-cable" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M0 0Q50 200 100 0" vectorEffect="non-scaling-stroke" />
                  </svg>
                  <i className="hero-bulb hero-c-pale" />
                  <i className="hero-bulb" />
                  <i className="hero-bulb hero-c-orange" />
                  <i className="hero-bulb hero-c-pale" />
                  <i className="hero-bulb hero-c-peach" />
                  <i className="hero-bulb" />
                </div>
              </Fragment>
            ))}
          </div>
          <div className="hero-gl">
            {m.frontSwags.map((s, $index) => (
              <Fragment key={$index}>
                <div className="hero-swag">
                  <svg className="hero-cable" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M0 0Q50 200 100 0" vectorEffect="non-scaling-stroke" />
                  </svg>
                  <i className={`hero-bulb ${s.c1}`} />
                  <i className={`hero-bulb ${s.c2}`} />
                  <i className={`hero-bulb ${s.c3}`} />
                  <i className={`hero-bulb ${s.c4}`} />
                  <i className={`hero-bulb ${s.c5}`} />
                  <i className={`hero-bulb ${s.c6}`} />
                </div>
              </Fragment>
            ))}
          </div>
        </div>
        <div className="hero-grid pp-wrap">
          <div className="hero-bb hero-bb--night" aria-hidden="true">
            <svg viewBox="0 0 100 120">
              <circle cx="50" cy="7" r="5" fill="none" stroke="#d9a93a" strokeWidth="2.4" />
              <rect x="40" y="11" width="20" height="13" rx="3" fill="url(#hero-cap)" />
              <circle cx="50" cy="70" r="46" fill="url(#hero-b-night)" />
              <circle cx="50" cy="70" r="45.2" fill="none" stroke="#fde09c" strokeOpacity=".7" strokeWidth="1.2" />
              <g transform="translate(31 49.4) scale(1.487)">
                <use href="#hero-g" fill="#fdd77c" />
              </g>
              <ellipse cx="70" cy="50" rx="6" ry="13" transform="rotate(-32 70 50)" fill="#fff" fillOpacity=".2" />
            </svg>
          </div>
          <div className="hero-bb hero-bb--gold" aria-hidden="true">
            <svg viewBox="0 0 100 120">
              <circle cx="50" cy="7" r="5" fill="none" stroke="#d9a93a" strokeWidth="2.4" />
              <rect x="40" y="11" width="20" height="13" rx="3" fill="url(#hero-cap)" />
              <circle cx="50" cy="70" r="46" fill="url(#hero-b-gold)" />
              <g transform="translate(31.8 50.6) scale(1.487)">
                <use href="#hero-g" fill="#000" fillOpacity=".18" />
              </g>
              <g transform="translate(31 49.4) scale(1.487)">
                <use href="#hero-g" fill="#0e192d" />
              </g>
              <ellipse cx="70" cy="50" rx="7" ry="14" transform="rotate(-32 70 50)" fill="#fff" fillOpacity=".4" />
              <circle cx="77" cy="68" r="2.2" fill="#fff" fillOpacity=".55" />
            </svg>
          </div>
          <div className="hero-left">
            <div className="hero-copy">
              <p className="pp-chip hero-flag">
                <img src={img.flagMauritius.src} alt="" decoding="async" />
                The #1 everyday savings app of Mauritius
              </p>
              <h1 className="hero-h1">
                <span className="hero-h1-a">The app lands soon.</span>
                <span className="hero-h1-b pp-serif">The deals start now.</span>
              </h1>
              <p className="hero-sub">
                <b>PassPrivé</b>
                {" opens with Privé Drops: one deal at a time, for early members only."}
                <span className="hero-sub-2">{" Redeem the first and you're in."}</span>
              </p>
            </div>
            <div className="hero-extras">
              <p className="pp-kicker pp-kicker--dark">Coming with the app</p>
              <ul className="hero-coming">
                <li className="pp-cat pp-cat--dark">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3.5 12.6V5a1.5 1.5 0 0 1 1.5-1.5h7.6a1.5 1.5 0 0 1 1.06.44l6.9 6.9a1.5 1.5 0 0 1 0 2.12l-7.6 7.6a1.5 1.5 0 0 1-2.12 0l-6.9-6.9a1.5 1.5 0 0 1-.44-1.06Z" />
                    <circle cx="8.3" cy="8.3" r="1.4" />
                  </svg>
                  Deals
                </li>
                <li className="pp-cat pp-cat--dark">
                  <img src={img.coin.src} alt="" loading="lazy" decoding="async" />
                  Cashback
                </li>
                <li className="pp-cat pp-cat--dark">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
                    <path d="M3.5 10h17M8 3v4M16 3v4M8.5 15l2.3 2.3 4.7-4.6" />
                  </svg>
                  Table booking
                </li>
                <li className="pp-cat pp-cat--dark">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="6.5" y="2.5" width="11" height="19" rx="3" />
                    <path d="M10 18h4M9.5 9.5h5M9.5 12.5h3" />
                  </svg>
                  Pay in app
                </li>
                <li className="pp-cat pp-cat--dark">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 9V6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5V9a3 3 0 0 0 0 6v2.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5V15a3 3 0 0 0 0-6Z" />
                    <path d="M12 9.2l.9 2 2.1.2-1.6 1.4.5 2.1-1.9-1.1-1.9 1.1.5-2.1L9 11.4l2.1-.2.9-2Z" />
                  </svg>
                  Events
                </li>
              </ul>
              <div className="hero-drops" id="drops">
                <div className="hero-drops-top">
                  <h2 className="hero-drops-h">
                    <span>Privé Drops</span>
                    <span className="pp-serif">Christmas, one drop at a time.</span>
                  </h2>
                  <a className="pp-link pp-link--dark hero-howlink" href="#how">
                    How it works
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 5v14M6 13l6 6 6-6" />
                    </svg>
                  </a>
                </div>
                <ol className="hero-doors">
                  <li className="hero-door hero-door--live">
                    <a className="hero-door-in" href="#drop" aria-label="Drop 01, live now: CocoChill">
                      <img src={img.dealLemonCooler.src} alt="" loading="lazy" decoding="async" />
                      <b className="hero-door-tab" aria-hidden="true">01</b>
                      <strong className="hero-door-name" aria-hidden="true">CocoChill</strong>
                      <span className="hero-door-cap" aria-hidden="true">Live now</span>
                    </a>
                    <div className="hero-door-leaf" aria-hidden="true">
                      <svg className="hero-paper">
                        <rect width="100%" height="100%" fill="url(#hero-paper)" />
                      </svg>
                    </div>
                  </li>
                  <li className="hero-door hero-door--next" aria-label="Drop 02, lands on a date to be announced">
                    <div className="hero-door-leaf">
                      <svg className="hero-paper" aria-hidden="true">
                        <rect width="100%" height="100%" fill="url(#hero-paper)" />
                      </svg>
                      <b className="hero-door-no">02</b>
                      <span className="hero-door-lock" aria-hidden="true">
                        <svg viewBox="0 0 25.56 27.78">
                          <use href="#hero-g" />
                        </svg>
                      </span>
                      <span className="hero-door-cap">
                        {m.info?.nextDropDate ? `Lands ${m.info.nextDropDate}` : 'Coming soon'}
                      </span>
                    </div>
                  </li>
                  <li className="hero-door hero-door--locked" aria-label="Drop 03, under wraps">
                    <div className="hero-door-leaf">
                      <svg className="hero-paper" aria-hidden="true">
                        <rect width="100%" height="100%" fill="url(#hero-paper)" />
                      </svg>
                      <b className="hero-door-no">03</b>
                      <span className="hero-door-lock" aria-hidden="true">
                        <svg viewBox="0 0 25.56 27.78">
                          <use href="#hero-g" />
                        </svg>
                      </span>
                      <span className="hero-door-cap">Under wraps</span>
                    </div>
                  </li>
                  <li className="hero-door hero-door--locked" aria-label="Drop 04, under wraps">
                    <div className="hero-door-leaf">
                      <svg className="hero-paper" aria-hidden="true">
                        <rect width="100%" height="100%" fill="url(#hero-paper)" />
                      </svg>
                      <b className="hero-door-no">04</b>
                      <span className="hero-door-lock" aria-hidden="true">
                        <svg viewBox="0 0 25.56 27.78">
                          <use href="#hero-g" />
                        </svg>
                      </span>
                      <span className="hero-door-cap">Under wraps</span>
                    </div>
                  </li>
                  <li className="hero-door hero-door--locked" aria-label="Drop 05, under wraps">
                    <div className="hero-door-leaf">
                      <svg className="hero-paper" aria-hidden="true">
                        <rect width="100%" height="100%" fill="url(#hero-paper)" />
                      </svg>
                      <b className="hero-door-no">05</b>
                      <span className="hero-door-lock" aria-hidden="true">
                        <svg viewBox="0 0 25.56 27.78">
                          <use href="#hero-g" />
                        </svg>
                      </span>
                      <span className="hero-door-cap">Under wraps</span>
                    </div>
                  </li>
                </ol>
              </div>
            </div>
          </div>
          <div className="hero-tilecol" id="drop">
            <div className="hero-tileglow" aria-hidden="true" />
            <div className="hero-spill" aria-hidden="true" />
            <svg className="hero-burst hero-burst--a" viewBox="-64 -64 128 128" aria-hidden="true">
              <path stroke="#f9d25a" strokeWidth="2.2" d="M0 -16L0 -50M12.5 -10L39.1 -31.2M15.6 3.6L48.7 11.1M6.9 14.4L21.7 45M-6.9 14.4L-21.7 45M-15.6 3.6L-48.7 11.1M-12.5 -10L-39.1 -31.2" />
              <path stroke="#ffa582" strokeWidth="1.5" d="M9.5 -19.8L16.5 -34.2M21.4 -4.9L37 -8.5M17.2 13.7L29.7 23.7M0 22L0 38M-17.2 13.7L-29.7 23.7M-21.4 -4.9L-37 -8.5M-9.5 -19.8L-16.5 -34.2" />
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
            <svg className="hero-burst hero-burst--b" viewBox="-64 -64 128 128" aria-hidden="true">
              <path stroke="#ffa582" strokeWidth="2.2" d="M0 -16L0 -50M15.2 -4.9L47.6 -15.5M9.4 12.9L29.4 40.5M-9.4 12.9L-29.4 40.5M-15.2 -4.9L-47.6 -15.5" />
              <path stroke="#f9d25a" strokeWidth="1.5" d="M12.9 -17.8L22.3 -30.7M20.9 6.8L36.1 11.7M0 22L0 38M-20.9 6.8L-36.1 11.7M-12.9 -17.8L-22.3 -30.7" />
              <g fill="#ff6a30" stroke="none">
                <circle cx="0" cy="-60" r="2" />
                <circle cx="57.1" cy="-18.5" r="2" />
                <circle cx="35.3" cy="48.5" r="2" />
                <circle cx="-35.3" cy="48.5" r="2" />
                <circle cx="-57.1" cy="-18.5" r="2" />
              </g>
            </svg>
            {' '}
            <svg className="hero-burst hero-burst--c" viewBox="-64 -64 128 128" aria-hidden="true">
              <path stroke="#ff6a30" strokeWidth="2.2" d="M0 -16L0 -50M12.5 -10L39.1 -31.2M15.6 3.6L48.7 11.1M6.9 14.4L21.7 45M-6.9 14.4L-21.7 45M-15.6 3.6L-48.7 11.1M-12.5 -10L-39.1 -31.2" />
              <path stroke="#f9d25a" strokeWidth="1.5" d="M9.5 -19.8L16.5 -34.2M21.4 -4.9L37 -8.5M17.2 13.7L29.7 23.7M0 22L0 38M-17.2 13.7L-29.7 23.7M-21.4 -4.9L-37 -8.5M-9.5 -19.8L-16.5 -34.2" />
            </svg>
            <div className="hero-frame">
              <DropTile initialStep="deal" />
            </div>
          </div>
        </div>
      </div>
      <div className="hero-seam" aria-hidden="true">
        <span className="hero-pt" style={{ "--x": "3.4%", "--y": "-60px", "--w": "22px", "--r": "-40deg" } as CSSProperties}>
          <svg viewBox="-16 -44 32 46">
            <use href="#hero-pet" fill="#ff7a4d" />
          </svg>
        </span>
        {' '}
        <span className="hero-pt" style={{ "--x": "15%", "--y": "-19px", "--w": "32px", "--r": "28deg" } as CSSProperties}>
          <svg viewBox="-16 -44 32 46">
            <use href="#hero-pet" fill="#ee3a12" />
          </svg>
        </span>
        {' '}
        <span className="hero-pt" style={{ "--x": "28.5%", "--y": "30px", "--w": "20px", "--r": "112deg" } as CSSProperties}>
          <svg viewBox="-16 -44 32 46">
            <use href="#hero-pet" fill="#ff7a4d" />
          </svg>
        </span>
        {' '}
        <span className="hero-pt" style={{ "--x": "61%", "--y": "-36px", "--w": "18px", "--r": "150deg" } as CSSProperties}>
          <svg viewBox="-16 -44 32 46">
            <use href="#hero-pet" fill="#ee3a12" />
          </svg>
        </span>
        {' '}
        <span className="hero-pt" style={{ "--x": "70.5%", "--y": "12px", "--w": "28px", "--r": "-62deg" } as CSSProperties}>
          <svg viewBox="-16 -44 32 46">
            <use href="#hero-pet" fill="#ee3a12" />
          </svg>
        </span>
        {' '}
        <span className="hero-pt" style={{ "--x": "90.5%", "--y": "-14px", "--w": "23px", "--r": "74deg" } as CSSProperties}>
          <svg viewBox="-16 -44 32 46">
            <use href="#hero-pet" fill="#ff7a4d" />
          </svg>
        </span>
        {' '}
        <span className="hero-pt" style={{ "--x": "95.5%", "--y": "58px", "--w": "16px", "--r": "200deg" } as CSSProperties}>
          <svg viewBox="-16 -44 32 46">
            <use href="#hero-pet" fill="#ee3a12" />
          </svg>
        </span>
      </div>
      <section className="hero-how" id="how" aria-label="How it works">
        <div className="pp-wrap">
          <ol className="hero-steps">
            <li className="hero-step" data-reveal="1" style={{ "--len": "58px" } as CSSProperties}>
              <span className="hero-step-b" aria-hidden="true">
                <svg viewBox="0 0 100 120">
                  <circle cx="50" cy="7" r="5" fill="none" stroke="#d9a93a" strokeWidth="2.4" />
                  <rect x="40" y="11" width="20" height="13" rx="3" fill="url(#hero-cap)" />
                  <circle cx="50" cy="70" r="46" fill="url(#hero-b-orange)" />
                  <ellipse cx="30" cy="50" rx="7" ry="14" transform="rotate(32 30 50)" fill="#fff" fillOpacity=".34" />
                </svg>
                <b>1</b>
              </span>
              <div className="hero-step-img hero-step-img--1">
                <img src={img.dealLemonCooler.src} alt="An iced lemon cooler with a lemon wheel" loading="lazy" decoding="async" />
              </div>
              <h3 className="hero-step-t">
                Redeem
                <em>the drop</em>
              </h3>
            </li>
            <li className="hero-step" data-reveal="1" style={{ "--len": "67px", "--d": ".08s" } as CSSProperties}>
              <span className="hero-step-b" aria-hidden="true">
                <svg viewBox="0 0 100 120">
                  <circle cx="50" cy="7" r="5" fill="none" stroke="#d9a93a" strokeWidth="2.4" />
                  <rect x="40" y="11" width="20" height="13" rx="3" fill="url(#hero-cap)" />
                  <circle cx="50" cy="70" r="46" fill="url(#hero-b-orange)" />
                  <ellipse cx="30" cy="50" rx="7" ry="14" transform="rotate(32 30 50)" fill="#fff" fillOpacity=".34" />
                </svg>
                <b>2</b>
              </span>
              <div className="hero-step-img hero-step-img--2">
                <svg className="hero-paper" aria-hidden="true">
                  <rect width="100%" height="100%" fill="url(#hero-paper)" />
                </svg>
                <span className="hero-minitag" role="img" aria-label="A gift tag with a code on it">
                  <small>Your code</small>
                  COCO 482 917
                </span>
              </div>
              <h3 className="hero-step-t">
                Get
                <em>your code</em>
              </h3>
            </li>
            <li className="hero-step" data-reveal="1" style={{ "--len": "61px", "--d": ".16s" } as CSSProperties}>
              <span className="hero-step-b" aria-hidden="true">
                <svg viewBox="0 0 100 120">
                  <circle cx="50" cy="7" r="5" fill="none" stroke="#d9a93a" strokeWidth="2.4" />
                  <rect x="40" y="11" width="20" height="13" rx="3" fill="url(#hero-cap)" />
                  <circle cx="50" cy="70" r="46" fill="url(#hero-b-orange)" />
                  <ellipse cx="30" cy="50" rx="7" ry="14" transform="rotate(32 30 50)" fill="#fff" fillOpacity=".34" />
                </svg>
                <b>3</b>
              </span>
              <div className="hero-step-img hero-step-img--3">
                <img src={img.burgerMocktail.src} alt="A grilled burger with fries and an orange mocktail" loading="lazy" decoding="async" />
              </div>
              <h3 className="hero-step-t">
                Show it,
                <em>sip it</em>
              </h3>
            </li>
          </ol>
        </div>
      </section>
    </header>
  );
}
