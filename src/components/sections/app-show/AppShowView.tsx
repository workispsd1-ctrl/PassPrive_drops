// Markup for <AppShow>, converted from design/canvas/project/AppShow.dc.html.
// Pure view: the logic lives in AppShow.tsx.
import { type CSSProperties, type Ref } from 'react';
import { img } from '@/lib/images';
import { AppTour } from './AppTour';
import { LazyImg } from '@/components/shared/LazyImg';

export function AppShowView({ rootRef }: { rootRef: Ref<HTMLElement> }) {
  return (
    <section className="pp app-root" id="app" aria-labelledby="app-h" ref={rootRef}>
      <div className="app-panel pp-on-dark">
        <div className="pp-wrap app-head" data-reveal="1">
          <p className="pp-chip pp-chip--dark">Coming with the app</p>
          <h2 className="pp-h2 pp-h2--dark" id="app-h" style={{ marginTop: "20px" } as CSSProperties}>
            Drops are just
            <span className="pp-serif pp-tg pp-tg--dawn">the start.</span>
          </h2>
          <p className="app-loop">
            <span className="pp-cat pp-cat--dark">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1z" />
              </svg>
              Discover
            </span>
            {' '}
            <i className="app-loop-sep" aria-hidden="true" />
            {' '}
            <span className="pp-cat pp-cat--dark">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="4" y="5.5" width="16" height="14.5" rx="3" />
                <path d="M8 3.5v4M16 3.5v4M4 10.5h16M9.3 15.2l1.9 1.9 3.6-3.6" />
              </svg>
              Book
            </span>
            {' '}
            <i className="app-loop-sep" aria-hidden="true" />
            {' '}
            <span className="pp-cat pp-cat--dark">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="6" width="18" height="12.5" rx="3" />
                <path d="M3 10.5h18M7 15h3.5" />
              </svg>
              Pay
            </span>
            {' '}
            <i className="app-loop-sep" aria-hidden="true" />
            {' '}
            <span className="pp-cat pp-cat--dark">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M17 3.5 20.5 7 17 10.5" />
                <path d="M3.5 11.5V10a3 3 0 0 1 3-3h14" />
                <path d="M7 20.5 3.5 17 7 13.5" />
                <path d="M20.5 12.5V14a3 3 0 0 1-3 3h-14" />
              </svg>
              Repeat
            </span>
          </p>
        </div>
        <div className="pp-wrap">
          <AppTour />
        </div>
        <div className="app-scene">
          <div className="app-bg" aria-hidden="true">
            <i className="app-glow app-glow--b" />
            {' '}
            <i className="app-glow app-glow--o" />
            {' '}
            <i className="app-ring app-ring--3" />
            {' '}
            <i className="app-ring app-ring--2" />
            {' '}
            <i className="app-ring app-ring--1" />
            {' '}
            <i className="app-floor" />
            {' '}
            <svg className="fx-spark app-spk app-m1" style={{ "--x": "262", "--y": "14", width: "14px", height: "14px" } as CSSProperties} viewBox="0 0 24 24">
              <use href="#fx-sp" />
            </svg>
            {' '}
            <svg className="fx-spark app-spk" style={{ "--x": "1012", "--y": "96", width: "11px", height: "11px" } as CSSProperties} viewBox="0 0 24 24">
              <use href="#fx-sp" />
            </svg>
            {' '}
            <svg className="fx-spark app-spk app-m2" style={{ "--x": "-52", "--y": "262", width: "12px", height: "12px" } as CSSProperties} viewBox="0 0 24 24">
              <use href="#fx-sp" />
            </svg>
            {' '}
            <svg className="fx-spark app-spk" style={{ "--x": "1262", "--y": "392", width: "16px", height: "16px" } as CSSProperties} viewBox="0 0 24 24">
              <use href="#fx-sp" />
            </svg>
            {' '}
            <span className="app-fl app-par app-m3" style={{ "--x": "-104", "--y": "318", "--py": "-26px" } as CSSProperties}>
              <span className="app-petal app-petal--far" style={{ "--w": "16px", "--r": "118deg" } as CSSProperties}>
                <svg viewBox="-16 -44 32 46">
                  <use href="#fx-pet" fill="#ff7a4d" />
                </svg>
              </span>
            </span>
            {' '}
            <span className="app-fl app-par" style={{ "--x": "968", "--y": "-58", "--py": "-20px" } as CSSProperties}>
              <span className="app-petal app-petal--far" style={{ "--w": "17px", "--r": "-34deg" } as CSSProperties}>
                <svg viewBox="-16 -44 32 46">
                  <use href="#fx-pet" fill="#ee3a12" />
                </svg>
              </span>
            </span>
            {' '}
            <span className="app-fl app-par" style={{ "--x": "1290", "--y": "226", "--py": "-30px" } as CSSProperties}>
              <span className="app-petal app-petal--far" style={{ "--w": "17px", "--r": "64deg" } as CSSProperties}>
                <svg viewBox="-16 -44 32 46">
                  <use href="#fx-pet" fill="#ff7a4d" />
                </svg>
              </span>
            </span>
          </div>
          <div className="app-row" role="group" aria-label="Five screens from the PassPrivé app">
            <figure className="app-ph app-ph--c" data-reveal="1" style={{ "--d": ".05s" } as CSSProperties}>
              <div className="app-par app-box">
                <div className="app-dev">
                  <LazyImg src={img.appBillSummary.src} alt="The app's bill summary: 25 Privé Credits earned on a MUR 5,000 bill, with a Proceed to pay button" loading="lazy" decoding="async" />
                </div>
                <figcaption className="app-cap">Pay the bill in app</figcaption>
              </div>
            </figure>
            <figure className="app-ph app-ph--l1" data-reveal="1" style={{ "--d": ".14s" } as CSSProperties}>
              <div className="app-par app-box">
                <div className="app-dev">
                  <LazyImg src={img.appDealsMode.src} alt="Deals Mode in the app: a restaurant card with a flat 20% off deal" loading="lazy" decoding="async" />
                </div>
                <figcaption className="app-cap">Reveal deals near you</figcaption>
              </div>
            </figure>
            <figure className="app-ph app-ph--r1" data-reveal="1" style={{ "--d": ".14s" } as CSSProperties}>
              <div className="app-par app-box">
                <div className="app-dev">
                  <LazyImg src={img.appBookingDetails.src} alt="Booking a table in the app: Monday, 6:00 PM, three guests, with a Book Now button" loading="lazy" decoding="async" />
                </div>
                <figcaption className="app-cap">Book tables, skip the call</figcaption>
              </div>
            </figure>
            <figure className="app-ph app-ph--r2" data-reveal="1" style={{ "--d": ".23s" } as CSSProperties}>
              <div className="app-par app-box">
                <div className="app-dev">
                  <LazyImg src={img.appUseCashback.src} alt="The Use Cashback list in the app: a merchant card with cashback badges" loading="lazy" decoding="async" />
                </div>
                <figcaption className="app-cap">Cashback on every bill</figcaption>
              </div>
            </figure>
            <figure className="app-ph app-ph--l2" data-reveal="1" style={{ "--d": ".23s" } as CSSProperties}>
              <div className="app-par app-box">
                <div className="app-dev">
                  <LazyImg src={img.appHome.src} alt="The app's home screen with tabs for dining, shopping and wellness" loading="lazy" decoding="async" />
                </div>
                <figcaption className="app-cap">Dining, shopping, wellness</figcaption>
              </div>
            </figure>
          </div>
          <div className="app-sats">
            <figure className="app-sat app-sat--rc" data-reveal="1" style={{ "--d": ".32s" } as CSSProperties}>
              <div className="app-par app-box">
                <div className="app-rc" role="img" aria-label="A paper receipt for MUR 2,450 framed in a camera viewfinder, with a Privé coin popping out">
                  <span className="app-rc-sh">
                    <span className="app-rc-paper">
                      {' '}
                      <span className="app-rc-logo">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M7 3v7a2.5 2.5 0 0 0 5 0V3M9.5 3v18M17 21V3c-2 1.2-3 3.6-3 7v2.5h3" />
                        </svg>
                      </span>
                      {' '}
                      <i className="app-rc-l" style={{ width: "58%" } as CSSProperties} />
                      {' '}
                      <i className="app-rc-l" style={{ width: "36%" } as CSSProperties} />
                      {' '}
                      <i className="app-rc-div" />
                      {' '}
                      <span className="app-rc-row">
                        <i style={{ width: "52%" } as CSSProperties} />
                        <i style={{ width: "18%" } as CSSProperties} />
                      </span>
                      {' '}
                      <span className="app-rc-row">
                        <i style={{ width: "38%" } as CSSProperties} />
                        <i style={{ width: "14%" } as CSSProperties} />
                      </span>
                      {' '}
                      <span className="app-rc-row">
                        <i style={{ width: "46%" } as CSSProperties} />
                        <i style={{ width: "18%" } as CSSProperties} />
                      </span>
                      {' '}
                      <i className="app-rc-div" />
                      {' '}
                      <span className="app-rc-tot">
                        <small>Total</small>
                        MUR 2,450
                      </span>
                      {' '}
                      <i className="app-rc-bar" />
                      {' '}
                    </span>
                  </span>
                  {' '}
                  <span className="app-rc-vf" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  {' '}
                  <LazyImg className="app-rc-coin" src={img.coin.src} alt="" loading="lazy" decoding="async" />
                </div>
                <figcaption className="app-cap">Snap a receipt, get cashback</figcaption>
              </div>
            </figure>
            <figure className="app-sat app-sat--tk" data-reveal="1" style={{ "--d": ".38s" } as CSSProperties}>
              <div className="app-par app-box">
                <div className="app-tk">
                  <span className="app-tk-in">
                    {' '}
                    <span className="app-tk-pic">
                      <LazyImg className="app-tk-ph" src={img.eventSunsetGathering.src} alt="Friends in silhouette under palms and a string of lights at sunset by the sea" loading="lazy" decoding="async" />
                    </span>
                    {' '}
                    <span className="app-tk-stub" aria-hidden="true">
                      <span className="app-tk-seal">
                        <svg viewBox="0 0 25.56 27.78">
                          <use href="#fx-g" />
                        </svg>
                      </span>
                      <i className="app-tk-code" />
                    </span>
                    {' '}
                  </span>
                  {' '}
                  <span className="app-tk-tag">
                    <svg viewBox="0 0 25.56 27.78" aria-hidden="true">
                      <use href="#fx-g" />
                    </svg>
                    Members only
                  </span>
                </div>
                <figcaption className="app-cap">Events for members only</figcaption>
              </div>
            </figure>
            <div className="app-coin" data-reveal="1" style={{ "--d": ".44s" } as CSSProperties}>
              <div className="app-par">
                <LazyImg src={img.coin.src} alt="" loading="lazy" decoding="async" />
                {' '}
                <span className="pp-stat">
                  {"1 credit "}
                  <b>=</b>
                  {" MUR 1"}
                </span>
              </div>
            </div>
          </div>
          <div className="app-bg app-bg--front" aria-hidden="true">
            <span className="app-fl app-par app-m4" style={{ "--x": "-52", "--y": "508", "--py": "84px" } as CSSProperties}>
              <span className="app-petal app-petal--near" style={{ "--w": "52px", "--r": "38deg" } as CSSProperties}>
                <svg viewBox="-16 -44 32 46">
                  <use href="#fx-pet" fill="#ee3a12" />
                </svg>
              </span>
            </span>
            {' '}
            <span className="app-fl app-par" style={{ "--x": "8", "--y": "612", "--py": "44px" } as CSSProperties}>
              <span className="app-petal" style={{ "--w": "24px", "--r": "-72deg" } as CSSProperties}>
                <svg viewBox="-16 -44 32 46">
                  <use href="#fx-pet" fill="#ff7a4d" />
                </svg>
              </span>
            </span>
            {' '}
            <span className="app-fl app-par" style={{ "--x": "1052", "--y": "626", "--py": "36px" } as CSSProperties}>
              <span className="app-petal" style={{ "--w": "22px", "--r": "152deg" } as CSSProperties}>
                <svg viewBox="-16 -44 32 46">
                  <use href="#fx-pet" fill="#ee3a12" />
                </svg>
              </span>
            </span>
          </div>
        </div>
        <div className="pp-wrap app-foot">
          <div className="app-cta" data-reveal="1">
            <p className="app-cta-t">
              {"Early members get it "}
              <span className="pp-serif">first.</span>
            </p>
            <a className="pp-btn" href="#drop">
              Redeem a drop
              <svg className="pp-arrow" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="12" fill="#fff" />
                <path d="M7.5 12h8.6M12.6 8.2l3.8 3.8-3.8 3.8" fill="none" stroke="#e24400" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
