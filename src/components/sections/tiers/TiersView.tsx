// Markup for <Tiers>, converted from design/canvas/project/Tiers.dc.html.
// Pure view: all state and handlers come in through `m` (see Tiers.tsx).
import { type CSSProperties, type Ref } from 'react';
import Link from 'next/link';
import { img } from '@/lib/images';

export interface TiersModel {
  optStarter: string;
  isStarter: boolean;
  pickStarter: () => void;
  optPlus: string;
  isPlus: boolean;
  pickPlus: () => void;
  optBlack: string;
  isBlack: boolean;
  pickBlack: () => void;
  eqLabel: string;
}

export function TiersView({ m, rootRef }: { m: TiersModel; rootRef: Ref<HTMLElement> }) {
  return (
    <section className="pp tier-root" id="membership" aria-labelledby="tier-h" ref={rootRef}>
      <svg className="fx-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          {' '}
          {' '}
          <linearGradient id="fx-pg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="-42">
            <stop offset="0" stopColor="#b81f0a" />
            <stop offset=".45" stopColor="#ee3a12" />
            <stop offset="1" stopColor="#ff6a30" />
          </linearGradient>
          <linearGradient id="fx-pd" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="-42">
            <stop offset="0" stopColor="#8e1708" />
            <stop offset=".5" stopColor="#cf2c0c" />
            <stop offset="1" stopColor="#ee4a1c" />
          </linearGradient>
          <linearGradient id="fx-ps" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="-46">
            <stop offset="0" stopColor="#ffd9a8" />
            <stop offset=".5" stopColor="#fff3e4" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
          <path id="fx-p" d="M0 0C-1.2-7-2.5-12-8-18C-15-25.5-15-37-6.5-41C-2.5-42.8 2.5-42.8 6.5-41C15-37 15-25.5 8-18C2.5-12 1.2-7 0 0Z" />
          <g id="fx-fl">
            <use href="#fx-p" fill="url(#fx-pg)" transform="rotate(72)" />
            <use href="#fx-p" fill="url(#fx-pg)" transform="rotate(144)" />
            <use href="#fx-p" fill="url(#fx-pg)" transform="rotate(216)" />
            <use href="#fx-p" fill="url(#fx-pg)" transform="rotate(288)" />
            <g transform="scale(1.1)">
              <use href="#fx-p" fill="url(#fx-ps)" stroke="#ee3a12" strokeWidth=".8" />
              <ellipse cx="0" cy="-17" rx="4.2" ry="8" fill="#ffc53d" opacity=".6" />
              <path d="M0-8V-31M-2-10L-5.5-28M2-10L5.5-28M-3.8-14L-9.5-25M3.8-14L9.5-25" stroke="#d62a10" strokeWidth="1.1" strokeLinecap="round" fill="none" />
            </g>
            <path d="M0 0Q9 8 8 22M0 0Q3 12-2 25M0 0Q-8 9-11 20M0 0Q14 4 19 14M0 0Q-13 3-20 11" stroke="#b81f0a" fill="none" strokeLinecap="round" />
            <g fill="#ffc53d">
              <circle cx="8" cy="22" r="1.5" />
              <circle cx="-2" cy="25" r="1.5" />
              <circle cx="-11" cy="20" r="1.5" />
              <circle cx="19" cy="14" r="1.5" />
              <circle cx="-20" cy="11" r="1.5" />
            </g>
            <circle r="3.4" fill="#7e1406" />
          </g>
          <g id="fx-fb">
            <use href="#fx-p" fill="url(#fx-pd)" />
            <use href="#fx-p" fill="url(#fx-pd)" transform="rotate(72)" />
            <use href="#fx-p" fill="url(#fx-pd)" transform="rotate(144)" />
            <use href="#fx-p" fill="url(#fx-pd)" transform="rotate(216)" />
            <use href="#fx-p" fill="url(#fx-pd)" transform="rotate(288)" />
            <circle r="3.4" fill="#5e0f04" />
          </g>
          <g id="fx-fr">
            <path d="M0 0Q85 -32 170 0" fill="none" strokeWidth="1.8" strokeLinecap="round" />
            <g strokeDasharray="2.2 1.5">
              <line x1="14.9" y1="-7.1" x2="18.3" y2="-47.2" strokeWidth="7.3" />
              <line x1="16" y1="-3.5" x2="41.6" y2="27.7" strokeWidth="7.3" />
              <line x1="44.8" y1="-14.3" x2="52.7" y2="-52.2" strokeWidth="6.7" />
              <line x1="45.4" y1="-10.6" x2="66" y2="22.1" strokeWidth="6.7" />
              <line x1="74.6" y1="-17.6" x2="86.2" y2="-51.2" strokeWidth="6.1" />
              <line x1="74.8" y1="-13.9" x2="89.7" y2="18.3" strokeWidth="6.1" />
              <line x1="104.4" y1="-17" x2="118.2" y2="-44.5" strokeWidth="5.5" />
              <line x1="104.1" y1="-13.3" x2="113.2" y2="16" strokeWidth="5.5" />
              <line x1="134.2" y1="-12.5" x2="147.8" y2="-32.7" strokeWidth="4.9" />
              <line x1="133.4" y1="-8.9" x2="137.6" y2="15.1" strokeWidth="4.9" />
              <line x1="163.9" y1="-4.2" x2="174.7" y2="-16.5" strokeWidth="4.3" />
              <line x1="162.7" y1="-0.7" x2="163.6" y2="15.7" strokeWidth="4.3" />
              <g strokeOpacity=".72">
                <line x1="29.9" y1="-11.2" x2="35.5" y2="-50.5" strokeWidth="7" />
                <line x1="30.7" y1="-7.6" x2="54" y2="24.6" strokeWidth="7" />
                <line x1="59.7" y1="-16.4" x2="69.6" y2="-52.4" strokeWidth="6.4" />
                <line x1="60.1" y1="-12.8" x2="77.9" y2="20" strokeWidth="6.4" />
                <line x1="89.5" y1="-17.8" x2="102.5" y2="-48.5" strokeWidth="5.8" />
                <line x1="89.4" y1="-14.1" x2="101.4" y2="17" strokeWidth="5.8" />
                <line x1="119.3" y1="-15.3" x2="133.3" y2="-39.2" strokeWidth="5.2" />
                <line x1="118.7" y1="-11.6" x2="125.3" y2="15.4" strokeWidth="5.2" />
                <line x1="149" y1="-8.8" x2="161.6" y2="-25.2" strokeWidth="4.6" />
                <line x1="148.1" y1="-5.3" x2="150.4" y2="15.2" strokeWidth="4.6" />
              </g>
            </g>
          </g>
        </defs>
      </svg>
      {' '}
      <svg className="fx-canopy fx-canopy--flip tier-canopy" viewBox="0 0 880 240" aria-hidden="true" focusable="false">
        <g>
          <use href="#fx-fr" transform="translate(738 8) rotate(92) scale(0.8)" stroke="#12402e" />
          <use href="#fx-fr" transform="translate(700 26) rotate(128) scale(0.8)" stroke="#2a5136" />
          <use href="#fx-fr" transform="translate(640 36) rotate(64) scale(0.9)" stroke="#40663c" />
          <use href="#fx-fr" transform="translate(585 36) rotate(138) scale(0.86)" stroke="#12402e" />
          <use href="#fx-fr" transform="translate(530 38) rotate(84) scale(0.92)" stroke="#2a5136" />
          <use href="#fx-fr" transform="translate(470 42) rotate(50) scale(0.9)" stroke="#40663c" />
          <use href="#fx-fr" transform="translate(420 50) rotate(132) scale(0.9)" stroke="#12402e" />
          <use href="#fx-fr" transform="translate(352 66) rotate(76) scale(0.92)" stroke="#2a5136" />
          <use href="#fx-fr" transform="translate(300 88) rotate(150) scale(0.9)" stroke="#40663c" />
          <use href="#fx-fr" transform="translate(246 112) rotate(100) scale(0.68)" stroke="#12402e" />
          <use href="#fx-fr" transform="translate(180 126) rotate(164) scale(1)" stroke="#2a5136" />
          <use href="#fx-fr" transform="translate(130 128) rotate(118) scale(1.1)" stroke="#40663c" />
          <use href="#fx-fr" transform="translate(622 136) rotate(86) scale(0.6)" stroke="#12402e" />
          <use href="#fx-fr" transform="translate(416 146) rotate(128) scale(0.5)" stroke="#2a5136" />
          <use href="#fx-fr" transform="translate(500 4) rotate(14) scale(0.8)" stroke="#40663c" />
          <use href="#fx-fr" transform="translate(96 128) rotate(196) scale(0.7)" stroke="#12402e" />
        </g>
        <g fill="none" stroke="#5a3e2e" strokeLinecap="round">
          <path d="M800-44C770 6 700 30 590 34C480 38 400 44 330 72C270 96 210 124 110 128" strokeWidth="8" />
          <path d="M650 32C656 70 646 104 622 136" strokeWidth="4" />
          <path d="M470 40C464 80 446 116 416 146" strokeWidth="4" />
          <path d="M300 86C292 124 270 156 240 182" strokeWidth="3.5" />
          <path d="M560 36C540 16 524 -6 512 -40" strokeWidth="5" />
        </g>
        <g>
          <use href="#fx-fb" transform="translate(699 53) rotate(187) scale(0.77)" />
          <use href="#fx-fb" transform="translate(688 6) rotate(256) scale(0.66)" />
          <use href="#fx-fb" transform="translate(709 63) rotate(176) scale(0.65)" />
          <use href="#fx-fb" transform="translate(551 47) rotate(305) scale(0.71)" />
          <use href="#fx-fb" transform="translate(583 59) rotate(337) scale(0.95)" />
          <use href="#fx-fb" transform="translate(636 62) rotate(222) scale(0.87)" />
          <use href="#fx-fb" transform="translate(516 62) rotate(260) scale(0.74)" />
          <use href="#fx-fb" transform="translate(424 73) rotate(339) scale(0.86)" />
          <use href="#fx-fb" transform="translate(431 31) rotate(347) scale(0.64)" />
          <use href="#fx-fb" transform="translate(388 114) rotate(174) scale(0.66)" />
          <use href="#fx-fb" transform="translate(345 62) rotate(219) scale(0.84)" />
          <use href="#fx-fb" transform="translate(368 107) rotate(15) scale(0.84)" />
          <use href="#fx-fb" transform="translate(187 149) rotate(277) scale(0.92)" />
          <use href="#fx-fb" transform="translate(222 117) rotate(149) scale(0.59)" />
          <use href="#fx-fb" transform="translate(191 140) rotate(118) scale(0.75)" />
          <use href="#fx-fb" transform="translate(639 123) rotate(218) scale(0.52)" />
          <use href="#fx-fb" transform="translate(630 130) rotate(6) scale(0.59)" />
          <use href="#fx-fb" transform="translate(382 149) rotate(261) scale(0.58)" />
          <use href="#fx-fb" transform="translate(384 150) rotate(49) scale(0.55)" />
          <use href="#fx-fb" transform="translate(235 188) rotate(238) scale(0.49)" />
          <use href="#fx-fb" transform="translate(236 196) rotate(255) scale(0.48)" />
          <use href="#fx-fb" transform="translate(90 138) rotate(4) scale(0.51)" />
          <use href="#fx-fb" transform="translate(140 122) rotate(149) scale(0.55)" />
        </g>
        <path d="M556 96q-8 14 -14 28" fill="none" stroke="#6f7d3a" strokeWidth="1.4" strokeLinecap="round" />
        <ellipse cx="542" cy="124" rx="4.6" ry="5.8" fill="#c8431a" />
        <path d="M680 84q6 12 14 26" fill="none" stroke="#6f7d3a" strokeWidth="1.4" strokeLinecap="round" />
        <ellipse cx="694" cy="110" rx="4.6" ry="5.8" fill="#d94a1c" />
        <path d="M316 150q-4 12 -8 24" fill="none" stroke="#6f7d3a" strokeWidth="1.4" strokeLinecap="round" />
        <ellipse cx="308" cy="174" rx="4.6" ry="5.8" fill="#c8431a" />
        <path d="M476 118q8 10 16 22" fill="none" stroke="#6f7d3a" strokeWidth="1.4" strokeLinecap="round" />
        <ellipse cx="492" cy="140" rx="4.6" ry="5.8" fill="#b9c26a" />
        <path d="M170 168q-6 10 -12 20" fill="none" stroke="#6f7d3a" strokeWidth="1.4" strokeLinecap="round" />
        <ellipse cx="158" cy="188" rx="4.6" ry="5.8" fill="#b9c26a" />
        <g>
          <use href="#fx-fl" transform="translate(389 167) rotate(108) scale(0.56)" />
          <use href="#fx-fl" transform="translate(631 159) rotate(289) scale(0.57)" />
          <use href="#fx-fl" transform="translate(423 155) rotate(77) scale(0.6)" />
          <use href="#fx-fl" transform="translate(271 125) rotate(14) scale(0.64)" />
          <use href="#fx-fl" transform="translate(266 149) rotate(109) scale(0.64)" />
          <use href="#fx-fl" transform="translate(201 164) rotate(133) scale(0.67)" />
          <use href="#fx-fl" transform="translate(625 145) rotate(347) scale(0.67)" />
          <use href="#fx-fl" transform="translate(234 199) rotate(99) scale(0.68)" />
          <use href="#fx-fl" transform="translate(106 135) rotate(220) scale(0.69)" />
          <use href="#fx-fl" transform="translate(236 188) rotate(56) scale(0.69)" />
          <use href="#fx-fl" transform="translate(611 118) rotate(279) scale(0.69)" />
          <use href="#fx-fl" transform="translate(416 57) rotate(325) scale(0.7)" />
          <use href="#fx-fl" transform="translate(315 68) rotate(307) scale(0.7)" />
          <use href="#fx-fl" transform="translate(703 60) rotate(15) scale(0.72)" />
          <use href="#fx-fl" transform="translate(239 190) rotate(23) scale(0.72)" />
          <use href="#fx-fl" transform="translate(733 48) rotate(85) scale(0.72)" />
          <use href="#fx-fl" transform="translate(409 157) rotate(242) scale(0.72)" />
          <use href="#fx-fl" transform="translate(555 33) rotate(117) scale(0.73)" />
          <use href="#fx-fl" transform="translate(304 98) rotate(298) scale(0.74)" />
          <use href="#fx-fl" transform="translate(137 125) rotate(53) scale(0.74)" />
          <use href="#fx-fl" transform="translate(139 121) rotate(12) scale(0.75)" />
          <use href="#fx-fl" transform="translate(423 159) rotate(20) scale(0.76)" />
          <use href="#fx-fl" transform="translate(646 58) rotate(10) scale(0.77)" />
          <use href="#fx-fl" transform="translate(212 132) rotate(265) scale(0.78)" />
          <use href="#fx-fl" transform="translate(655 138) rotate(305) scale(0.8)" />
          <use href="#fx-fl" transform="translate(439 72) rotate(320) scale(0.81)" />
          <use href="#fx-fl" transform="translate(616 48) rotate(179) scale(0.82)" />
          <use href="#fx-fl" transform="translate(632 59) rotate(26) scale(0.84)" />
          <use href="#fx-fl" transform="translate(203 115) rotate(89) scale(0.89)" />
          <use href="#fx-fl" transform="translate(691 14) rotate(92) scale(0.91)" />
          <use href="#fx-fl" transform="translate(485 70) rotate(328) scale(0.91)" />
          <use href="#fx-fl" transform="translate(528 69) rotate(303) scale(0.92)" />
          <use href="#fx-fl" transform="translate(670 45) rotate(323) scale(0.93)" />
          <use href="#fx-fl" transform="translate(721 43) rotate(212) scale(0.95)" />
          <use href="#fx-fl" transform="translate(318 62) rotate(139) scale(0.96)" />
          <use href="#fx-fl" transform="translate(501 60) rotate(196) scale(0.98)" />
          <use href="#fx-fl" transform="translate(625 73) rotate(337) scale(0.99)" />
          <use href="#fx-fl" transform="translate(313 103) rotate(149) scale(1.13)" />
          <use href="#fx-fl" transform="translate(357 55) rotate(196) scale(1.16)" />
          <use href="#fx-fl" transform="translate(294 87) rotate(220) scale(1.2)" />
          <use href="#fx-fl" transform="translate(631 41) rotate(27) scale(1.22)" />
        </g>
      </svg>
      <div className="tier-decor" aria-hidden="true">
        <span className="fx-petal tier-pt tier-pt--a" style={{ "--w": "26px", "--r": "28deg" } as CSSProperties}>
          <svg viewBox="-16 -44 32 46">
            <use href="#fx-pet" fill="#ee3a12" />
          </svg>
        </span>
        {' '}
        <span className="fx-petal tier-pt tier-pt--b" style={{ "--w": "17px", "--r": "-62deg" } as CSSProperties}>
          <svg viewBox="-16 -44 32 46">
            <use href="#fx-pet" fill="#ff7a4d" />
          </svg>
        </span>
        {' '}
        <span className="fx-petal tier-pt tier-pt--c" style={{ "--w": "22px", "--r": "140deg" } as CSSProperties}>
          <svg viewBox="-16 -44 32 46">
            <use href="#fx-pet" fill="#ee3a12" />
          </svg>
        </span>
        {' '}
        <span className="fx-petal tier-pt tier-pt--d" style={{ "--w": "19px", "--r": "-20deg" } as CSSProperties}>
          <svg viewBox="-16 -44 32 46">
            <use href="#fx-pet" fill="#ff7a4d" />
          </svg>
        </span>
        {' '}
        <span className="fx-petal tier-pt tier-pt--e" style={{ "--w": "15px", "--r": "70deg" } as CSSProperties}>
          <svg viewBox="-16 -44 32 46">
            <use href="#fx-pet" fill="#ee3a12" />
          </svg>
        </span>
        {' '}
        <svg className="tier-sp tier-sp--a" viewBox="0 0 24 24">
          <use href="#fx-sp" />
        </svg>
        {' '}
        <svg className="tier-sp tier-sp--b" viewBox="0 0 24 24">
          <use href="#fx-sp" />
        </svg>
      </div>
      <div className="pp-wrap pp-sec tier-in">
        <div className="tier-head">
          <div className="tier-intro" data-reveal="1">
            <p className="pp-chip">Founding membership · pre-sale</p>
            <h2 className="pp-h2 tier-h" id="tier-h">
              50% off.
              <span className="pp-serif">100% back in Privé Credits.</span>
            </h2>
            <p className="pp-lead tier-lead">
              {"Whatever you pay today comes back as Privé Credits when the app launches. "}
              <span className="tier-nb">1 credit = MUR 1.</span>
            </p>
            <div className="tier-pick" role="group" aria-label="Show the example for a tier">
              <span className="tier-pick-l">Try a tier</span>
              {' '}
              <button type="button" className={`tier-opt ${m.optStarter}`} aria-pressed={m.isStarter} aria-label="Privé Starter" onClick={m.pickStarter}>
                <span className="tier-pill tier-pill--starter">
                  <i>Privé</i>
                  <b>Starter</b>
                </span>
              </button>
              {' '}
              <button type="button" className={`tier-opt ${m.optPlus}`} aria-pressed={m.isPlus} aria-label="Privé Plus" onClick={m.pickPlus}>
                <span className="tier-pill tier-pill--plus">
                  <i>Privé</i>
                  <b>Plus</b>
                </span>
              </button>
              {' '}
              <button type="button" className={`tier-opt ${m.optBlack}`} aria-pressed={m.isBlack} aria-label="Privé Black" onClick={m.pickBlack}>
                <span className="tier-pill tier-pill--black">
                  <i>Privé</i>
                  <b>Black</b>
                </span>
              </button>
            </div>
          </div>
          <div className="tier-eq" role="img" aria-label={m.eqLabel} data-reveal="1" style={{ "--d": ".12s" } as CSSProperties}>
            <div className="tier-hang tier-hang--tkt">
              <div className="tier-tkt">
                {m.isBlack && (
                  <span className="tier-pill tier-pill--black tier-pop">
                    <i>Privé</i>
                    <b>Black</b>
                  </span>
                )}
                {m.isPlus && (
                  <span className="tier-pill tier-pill--plus tier-pop">
                    <i>Privé</i>
                    <b>Plus</b>
                  </span>
                )}
                {m.isStarter && (
                  <span className="tier-pill tier-pill--starter tier-pop">
                    <i>Privé</i>
                    <b>Starter</b>
                  </span>
                )}
                <span className="tier-eq-l">You pay today</span>
                {' '}
                <span className="tier-eq-v">
                  <small>MUR</small>
                  {m.isBlack && (
                    <span className="tier-pop">7,000</span>
                  )}
                  {m.isPlus && (
                    <span className="tier-pop">4,000</span>
                  )}
                  {m.isStarter && (
                    <span className="tier-pop">100</span>
                  )}
                </span>
              </div>
            </div>
            <span className="tier-arc" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4.5 12h14M13 6.5l5.5 5.5-5.5 5.5" />
              </svg>
            </span>
            <div className="tier-hang tier-hang--coin">
              <img className="tier-coin" src={img.coin.src} alt="" loading="lazy" decoding="async" />
              <div className="tier-got">
                <span className="tier-eq-l">Back at launch</span>
                {' '}
                <span className="tier-eq-v">
                  {m.isBlack && (
                    <span className="tier-pop">7,000</span>
                  )}
                  {m.isPlus && (
                    <span className="tier-pop">4,000</span>
                  )}
                  {m.isStarter && (
                    <span className="tier-pop">100</span>
                  )}
                  <small>Privé Credits</small>
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="tier-cards">
          <article className="tier-card tier-card--starter" data-reveal="1" onMouseEnter={m.pickStarter}>
            <span className="fx-bauble fx-bauble--green tier-bb" aria-hidden="true">
              <i>
                <svg viewBox="0 0 25.56 27.78">
                  <use href="#fx-g" />
                </svg>
              </i>
            </span>
            <div className="tier-body">
              <div className="tier-top">
                <h3 className="tier-name" aria-label="Privé Starter">
                  <span className="tier-pill tier-pill--starter">
                    <i>Privé</i>
                    <b>Starter</b>
                  </span>
                </h3>
              </div>
              <p className="tier-say">The easy way in.</p>
              <div className="tier-price">
                <p className="tier-was">
                  <span className="tier-fp">Founding price</span>
                </p>
                <p className="tier-now">
                  <span>MUR</span>
                  <b>100</b>
                </p>
              </div>
              <p className="tier-back">
                <img src={img.coin.src} alt="" loading="lazy" decoding="async" />
                <span>
                  {"Pay MUR 100 today, get "}
                  <b>100 Privé Credits back</b>
                </span>
              </p>
              <p className="tier-soon" aria-hidden="true" />
              <ul className="tier-stats">
                <li className="tier-stat">
                  <b>10</b>
                  <span>deal reveals a month</span>
                </li>
                <li className="tier-stat">
                  <b>0.5%</b>
                  <span>cashback</span>
                </li>
              </ul>
              <p className="tier-perk">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="4.5" y="11" width="15" height="9" rx="2" />
                  <path d="M3.5 7.5h17V11h-17zM12 7.5V20M12 7.5C10.8 4.2 6.9 4 6.9 6.2c0 1.1 1 1.3 5.1 1.3zM12 7.5c1.2-3.3 5.1-3.5 5.1-1.3 0 1.1-1 1.3-5.1 1.3z" />
                </svg>
                Every Privé Drop before launch
              </p>
            </div>
            <Link className="pp-btn pp-btn--line pp-btn--full tier-cta" href="/membership/checkout#starter">Get Starter · MUR 100</Link>
          </article>
          <article className="tier-card tier-card--plus" data-reveal="1" style={{ "--d": ".08s" } as CSSProperties} onMouseEnter={m.pickPlus}>
            <span className="fx-bauble fx-bauble--blue tier-bb" aria-hidden="true">
              <i>
                <svg viewBox="0 0 25.56 27.78">
                  <use href="#fx-g" />
                </svg>
              </i>
            </span>
            <div className="tier-body">
              <div className="tier-top">
                <h3 className="tier-name" aria-label="Privé Plus">
                  <span className="tier-pill tier-pill--plus">
                    <i>Privé</i>
                    <b>Plus</b>
                  </span>
                </h3>
              </div>
              <p className="tier-say">For the weekly regular.</p>
              <div className="tier-price">
                <p className="tier-was">
                  <span className="pp-sr">{"Was "}</span>
                  <s>MUR 8,000</s>
                  <span className="tier-off">50% off</span>
                </p>
                <p className="tier-now">
                  <span>MUR</span>
                  <b>4,000</b>
                  <i>/yr</i>
                </p>
              </div>
              <p className="tier-back">
                <img src={img.coin.src} alt="" loading="lazy" decoding="async" />
                <span>
                  {"Pay MUR 4,000 today, get "}
                  <b>4,000 Privé Credits back</b>
                </span>
              </p>
              <p className="tier-soon">
                <span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="8.5" />
                    <path d="M12 7.6V12l3 2" />
                  </svg>
                  Coming soon with the app
                </span>
              </p>
              <ul className="tier-stats">
                <li className="tier-stat">
                  <b>50</b>
                  <span>deal reveals a month</span>
                </li>
                <li className="tier-stat">
                  <b>1.5%</b>
                  <span>cashback</span>
                  <em className="tier-x">
                    <img src={img.coin.src} alt="" loading="lazy" decoding="async" />
                    3x
                  </em>
                </li>
              </ul>
              <p className="tier-perk">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="4.5" y="11" width="15" height="9" rx="2" />
                  <path d="M3.5 7.5h17V11h-17zM12 7.5V20M12 7.5C10.8 4.2 6.9 4 6.9 6.2c0 1.1 1 1.3 5.1 1.3zM12 7.5c1.2-3.3 5.1-3.5 5.1-1.3 0 1.1-1 1.3-5.1 1.3z" />
                </svg>
                Every Privé Drop before launch
              </p>
            </div>
            <Link className="pp-btn pp-btn--full tier-cta tier-cta--plus" href="/membership/checkout#plus">Get Plus · MUR 4,000</Link>
          </article>
          <article className="tier-card tier-card--black pp-on-dark" data-reveal="1" style={{ "--d": ".16s" } as CSSProperties} onMouseEnter={m.pickBlack}>
            <span className="fx-bauble fx-bauble--night tier-bb" aria-hidden="true">
              <i>
                <svg viewBox="0 0 25.56 27.78">
                  <use href="#fx-g" />
                </svg>
              </i>
            </span>
            <div className="tier-body">
              <div className="tier-top">
                <h3 className="tier-name" aria-label="Privé Black">
                  <span className="tier-pill tier-pill--black">
                    <i>Privé</i>
                    <b>Black</b>
                  </span>
                </h3>
                <span className="tier-most">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <use href="#fx-sp" />
                  </svg>
                  Most perks
                </span>
              </div>
              <div className="tier-duo">
                <p className="tier-say">Everything, and first in line.</p>
                <div className="tier-price">
                  <p className="tier-was">
                    <span className="pp-sr">{"Was "}</span>
                    <s>MUR 14,000</s>
                    <span className="tier-off">50% off</span>
                  </p>
                  <p className="tier-now">
                    <span>MUR</span>
                    <b>7,000</b>
                    <i>/yr</i>
                  </p>
                </div>
              </div>
              <p className="tier-back">
                <img src={img.coin.src} alt="" loading="lazy" decoding="async" />
                <span>
                  {"Pay MUR 7,000 today, get "}
                  <b>7,000 Privé Credits back</b>
                </span>
              </p>
              <p className="tier-soon">
                <span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="8.5" />
                    <path d="M12 7.6V12l3 2" />
                  </svg>
                  Coming soon with the app
                </span>
              </p>
              <ul className="tier-stats tier-stats--3">
                <li className="tier-stat">
                  <b>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M7.6 8.2c-2.4 0-4.3 1.7-4.3 3.8s1.9 3.8 4.3 3.8c3.9 0 4.9-7.6 8.8-7.6 2.4 0 4.3 1.7 4.3 3.8s-1.9 3.8-4.3 3.8c-3.9 0-4.9-7.6-8.8-7.6z" />
                    </svg>
                  </b>
                  <span>Unlimited deal reveals</span>
                </li>
                <li className="tier-stat">
                  <b>3%</b>
                  <span>cashback</span>
                  <em className="tier-x">
                    <img src={img.coin.src} alt="" loading="lazy" decoding="async" />
                    6x
                  </em>
                </li>
                <li className="tier-stat">
                  <b>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 13.5V12a7 7 0 0 1 14 0v1.5" />
                      <rect x="3.4" y="13" width="4.2" height="6.4" rx="1.7" />
                      <rect x="16.4" y="13" width="4.2" height="6.4" rx="1.7" />
                      <path d="M18.6 19.4c0 1.5-1.7 2.3-4.2 2.3" />
                    </svg>
                  </b>
                  <span>Priority support</span>
                </li>
              </ul>
              <ul className="tier-pics">
                <li className="tier-pic tier-pic--a">
                  <img src={img.stringLightsSunset.src} alt="String lights against an orange sunset sky on a beach" loading="lazy" decoding="async" />
                  <b>Curated events</b>
                  <span>Members only</span>
                </li>
                <li className="tier-pic tier-pic--b">
                  <img src={img.watermelonCoconut.src} alt="Watermelon juice and a fresh coconut with frangipani flowers by the sea" loading="lazy" decoding="async" />
                  <b>Bottomless mocktails</b>
                  <span>Selected restaurants</span>
                </li>
                <li className="tier-pic tier-pic--c">
                  <img src={img.sharedTable.src} alt="A round table of shared plates seen from above" loading="lazy" decoding="async" />
                  <b>1+1 offers</b>
                  <span>Buy one, get one</span>
                </li>
              </ul>
            </div>
            <Link className="pp-btn pp-btn--full tier-cta" href="/membership/checkout#black">
              Get Black · MUR 7,000
              <svg className="pp-arrow" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="12" fill="#fff" />
                <path d="M7.5 12h8.6M12.6 8.2l3.8 3.8-3.8 3.8" fill="none" stroke="#e24400" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </article>
        </div>
        <div className="tier-foot" data-reveal="1">
          <p className="tier-sure">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="4" y="5.5" width="16" height="14.5" rx="3" />
              <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M9 14.8l2.1 2.1 3.9-4" />
            </svg>
            Your 12 months start the day the app launches, not today.
          </p>
          <p className="tier-pay">
            {"Pay with "}
            <span className="pp-ph">[PAYMENT METHODS]</span>
            {" · Prices include VAT "}
            <span className="pp-ph">[CONFIRM]</span>
          </p>
        </div>
      </div>
    </section>
  );
}
