// Markup for <Hero>, converted from design/canvas/project/Hero.dc.html.
// Pure view: all state and handlers come in through `m` (see Hero.tsx).
import type { DropInfo } from '@/lib/api-types';
import type { DropDoor } from '@/lib/doors';
import type { CSSProperties, Ref } from 'react';
import { img } from '@/lib/images';
import { DropTile } from '@/components/drop-tile/DropTile';
import { sized } from '@/lib/imageUrl';
import { LazyImg } from '@/components/shared/LazyImg';

export interface HeroModel {
  /** Live drop facts from the Google Sheet; null until loaded or when not set. */
  info: DropInfo | null;
  /** Privé Drops cards in drop order; all live, the picked one fills the deal tile. */
  doors: DropDoor[];
  /** Index of the drop shown in the deal tile. */
  selected: number;
  selectDoor: (index: number) => void;
  /** Drops already watched in the stories viewer on this device. */
  seen: Set<string>;
  /** Open the stories viewer on the first unseen drop. */
  watchAll: () => void;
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
        <div className="hero-band" role="note">
          <span className="hero-band-pill">Pre-launch</span>
          <p>
            <b>Free early access, for a limited time.</b> Grab deals before the app launches. All you need is your mobile number.
          </p>
        </div>
        <div className="hero-bar">
          <a className="hero-logo" href="#top">
            <img src={img.logoWhite.src} alt="PassPrivé" decoding="async" />
          </a>
          <nav className="hero-nav" aria-label="Main">
            <a href="#drops">Drops</a>
            <a href="#app">The app</a>
            <a href="#merchants">For merchants</a>
          </nav>
          <a className="hero-home" href="#top">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 11l9-7 9 7" />
              <path d="M5 10v10h5v-6h4v6h5V10" />
            </svg>
            Home
          </a>
        </div>
        <svg className="hero-lights" viewBox="0 0 390 40" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 4 Q97 26 195 6 T390 4" stroke="#4F7A4B" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke" />
          <ellipse cx="22" cy="17" rx="4" ry="6" fill="#F7D36B" />
          <ellipse cx="70" cy="22" rx="4" ry="6" fill="#F08A6A" />
          <ellipse cx="118" cy="24" rx="4" ry="6" fill="#F7D36B" />
          <ellipse cx="166" cy="19" rx="4" ry="6" fill="#7FA2F5" />
          <ellipse cx="214" cy="13" rx="4" ry="6" fill="#F08A6A" />
          <ellipse cx="262" cy="17" rx="4" ry="6" fill="#F7D36B" />
          <ellipse cx="310" cy="22" rx="4" ry="6" fill="#7FA2F5" />
          <ellipse cx="358" cy="17" rx="4" ry="6" fill="#F7D36B" />
        </svg>
        <div className="hero-grid pp-wrap">
          <div className="hero-copy">
            <p className="hero-chip">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <use href="#hero-sp" />
              </svg>
              <span className="pp-serif">Bonne Année</span>
              <i aria-hidden="true">·</i>
              {`${m.doors.length} drops live`}
            </p>
            <h1 className="hero-h1">
              <span className="hero-h1-a">Mauritius&apos;s #1 savings app.</span>
              <span className="hero-h1-b pp-serif">Pre-launch deals, free.</span>
            </h1>
            <p className="hero-sub">
              Handpicked deals at restaurants and cafés across the island. Enter your number, verify it by SMS and one code unlocks every drop.
            </p>
          </div>
          <div className="hero-tilecol" id="drop">
            <DropTile initialStep="deal" door={m.doors[m.selected]} />
          </div>
          <div className="hero-drops" id="drops">
            <div className="hero-drops-top">
              <h2 className="hero-drops-h">Privé Drops</h2>
              <button type="button" className="hero-drops-watch" onClick={m.watchAll}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
                </svg>
                {m.doors.every((d) => m.seen.has(d.id)) ? 'Watch again' : `Watch all ${m.doors.length}`}
              </button>
            </div>
            <ol className="hero-doors" aria-label="Privé Drops. Pick one to see it in the deal card.">
              {m.doors.map((d, i) => (
                <li className={`hero-door${i === m.selected ? ' is-on' : ''}`} key={d.no}>
                  <button type="button" className="hero-door-in" onClick={() => m.selectDoor(i)} aria-pressed={i === m.selected} aria-label={`${d.name}, ${d.place}: ${d.head[0]}${d.left ? `, ${d.left} left` : ''}`}>
                    {d.photo ? (
                      <LazyImg idle className="hero-door-photo" src={sized(d.photo, 400, 62)} alt="" decoding="async" referrerPolicy="no-referrer" />
                    ) : (
                      <img className="hero-door-photo" src={img.dealLemonCooler.src} alt="" loading="lazy" decoding="async" />
                    )}
                    <span className="hero-door-place" aria-hidden="true">{d.place}</span>
                    {!!d.left && d.left > 0 && (
                      <span className="hero-door-left" aria-hidden="true">{`${d.left} left`}</span>
                    )}
                    <span className="hero-door-txt" aria-hidden="true">
                      <b>{d.name}</b>
                      <small>{d.head[0]}</small>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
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
                <LazyImg src={img.dealLemonCooler.src} alt="An iced lemon cooler with a lemon wheel" loading="lazy" decoding="async" />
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
                <span className="hero-minitag" role="img" aria-label="A tag with an SMS code on it">
                  <small>SMS code</small>
                  482 917
                </span>
              </div>
              <h3 className="hero-step-t">
                Verify
                <em>your number</em>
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
                <LazyImg src={img.burgerMocktail.src} alt="A grilled burger with fries and a cold drink" loading="lazy" decoding="async" />
              </div>
              <h3 className="hero-step-t">
                Enter the PIN,
                <em>enjoy it</em>
              </h3>
            </li>
          </ol>
        </div>
      </section>
    </header>
  );
}
