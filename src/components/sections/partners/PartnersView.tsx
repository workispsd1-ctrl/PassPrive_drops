// Markup for <Partners>, converted from design/canvas/project/Partners.dc.html.
// Pure view: the logic lives in Partners.tsx.
import { type CSSProperties, type Ref } from 'react';

export function PartnersView({ rootRef }: { rootRef: Ref<HTMLElement> }) {
  return (
    <section className="pp part-root" id="partners" ref={rootRef}>
      <svg className="fx-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <g id="part-g">
            <path d="M2.88 11.64C-5.12 3.63 5.02 -2.37 15.54 1.91C7.65 4.58 5.6 8.27 4.84 11.01C4.6 11.9 3.53 12.3 2.88 11.64Z" />
            <path d="M10.59 12.59C12.78 12.59 14.56 14.37 14.56 16.56C14.56 17.61 14.15 18.56 13.49 19.27C13.12 19.65 12.86 20.15 12.9 20.68L13.3 26.17C13.36 27.04 12.67 27.78 11.81 27.78H9.46C8.59 27.78 7.91 27.03 7.97 26.17L8.38 20.78C8.42 20.24 8.14 19.72 7.76 19.33C7.06 18.62 6.63 17.64 6.63 16.56C6.63 14.37 8.4 12.59 10.59 12.59Z" />
            <path d="M18.15 18.29C18.42 4.88 7.84 1.36 3.63 1.36C23.42 -5.14 32.26 13.5 19.79 19.47C19 19.85 18.13 19.18 18.15 18.29Z" />
          </g>
          <path id="part-sp" d="M12 0C12.8 7.5 16.5 11.2 24 12C16.5 12.8 12.8 16.5 12 24C11.2 16.5 7.5 12.8 0 12C7.5 11.2 11.2 7.5 12 0Z" />
        </defs>
      </svg>
      {' '}
      <svg className="part-spark" style={{ right: "6%", top: "74px", width: "15px", height: "15px" } as CSSProperties} viewBox="0 0 24 24" aria-hidden="true">
        <use href="#part-sp" />
      </svg>
      {' '}
      <svg className="part-spark" style={{ left: "3.2%", bottom: "120px", width: "11px", height: "11px" } as CSSProperties} viewBox="0 0 24 24" aria-hidden="true">
        <use href="#part-sp" />
      </svg>
      <div className="pp-wrap pp-sec">
        <div className="part-head" data-reveal="1">
          <div>
            <p className="pp-chip">Corporate partners</p>
            <h2 className="pp-h2" style={{ marginTop: "20px" } as CSSProperties}>
              Squint.
              <span className="pp-serif">You know a few of these.</span>
            </h2>
          </div>
          <p className="pp-lead part-lead">Telecom, payments, banking and more. Revealed when the app launches.</p>
        </div>
        <ul className="part-grid" aria-label="Eight partner logos, blurred until launch">
          <li className="part-door part-l1" data-reveal="1" style={{ "--d": ".02s" } as CSSProperties}>
            <div className="part-logo" aria-hidden="true">
              <span className="part-mark" />
              <span className="part-word">
                <i style={{ width: "108px" } as CSSProperties} />
                <i style={{ width: "70px" } as CSSProperties} />
              </span>
            </div>
            <span className="part-leaf part-leaf--l" aria-hidden="true" />
            <span className="part-leaf part-leaf--r" aria-hidden="true" />
            <b className="part-no" aria-hidden="true">01</b>
            <span className="part-lock" aria-hidden="true">
              <svg viewBox="0 0 25.56 27.78">
                <use href="#part-g" />
              </svg>
            </span>
            <span className="pp-sr">Partner one, under wraps</span>
          </li>
          <li className="part-door part-l2" data-reveal="1" style={{ "--d": ".07s" } as CSSProperties}>
            <div className="part-logo" aria-hidden="true">
              <span className="part-mark" />
              <span className="part-word">
                <i style={{ width: "92px" } as CSSProperties} />
              </span>
            </div>
            <span className="part-leaf part-leaf--l" aria-hidden="true" />
            <span className="part-leaf part-leaf--r" aria-hidden="true" />
            <b className="part-no" aria-hidden="true">02</b>
            <span className="part-lock" aria-hidden="true">
              <svg viewBox="0 0 25.56 27.78">
                <use href="#part-g" />
              </svg>
            </span>
            <span className="pp-sr">Partner two, under wraps</span>
          </li>
          <li className="part-door part-l3" data-reveal="1" style={{ "--d": ".12s" } as CSSProperties}>
            <div className="part-logo" aria-hidden="true">
              <span className="part-mark" />
              <span className="part-word">
                <i style={{ width: "120px" } as CSSProperties} />
                <i style={{ width: "84px" } as CSSProperties} />
              </span>
            </div>
            <span className="part-leaf part-leaf--l" aria-hidden="true" />
            <span className="part-leaf part-leaf--r" aria-hidden="true" />
            <b className="part-no" aria-hidden="true">03</b>
            <span className="part-lock" aria-hidden="true">
              <svg viewBox="0 0 25.56 27.78">
                <use href="#part-g" />
              </svg>
            </span>
            <span className="pp-sr">Partner three, under wraps</span>
          </li>
          <li className="part-door part-l4" data-reveal="1" style={{ "--d": ".17s" } as CSSProperties}>
            <div className="part-logo" aria-hidden="true">
              <span className="part-mark" />
              <span className="part-word">
                <i style={{ width: "86px" } as CSSProperties} />
              </span>
            </div>
            <span className="part-leaf part-leaf--l" aria-hidden="true" />
            <span className="part-leaf part-leaf--r" aria-hidden="true" />
            <b className="part-no" aria-hidden="true">04</b>
            <span className="part-lock" aria-hidden="true">
              <svg viewBox="0 0 25.56 27.78">
                <use href="#part-g" />
              </svg>
            </span>
            <span className="pp-sr">Partner four, under wraps</span>
          </li>
          <li className="part-door part-l5" data-reveal="1" style={{ "--d": ".06s" } as CSSProperties}>
            <div className="part-logo" aria-hidden="true">
              <span className="part-mark" />
              <span className="part-word">
                <i style={{ width: "100px" } as CSSProperties} />
                <i style={{ width: "62px" } as CSSProperties} />
              </span>
            </div>
            <span className="part-leaf part-leaf--l" aria-hidden="true" />
            <span className="part-leaf part-leaf--r" aria-hidden="true" />
            <b className="part-no" aria-hidden="true">05</b>
            <span className="part-lock" aria-hidden="true">
              <svg viewBox="0 0 25.56 27.78">
                <use href="#part-g" />
              </svg>
            </span>
            <span className="pp-sr">Partner five, under wraps</span>
          </li>
          <li className="part-door part-l6" data-reveal="1" style={{ "--d": ".11s" } as CSSProperties}>
            <div className="part-logo" aria-hidden="true">
              <span className="part-mark" />
              <span className="part-word">
                <i style={{ width: "112px" } as CSSProperties} />
              </span>
            </div>
            <span className="part-leaf part-leaf--l" aria-hidden="true" />
            <span className="part-leaf part-leaf--r" aria-hidden="true" />
            <b className="part-no" aria-hidden="true">06</b>
            <span className="part-lock" aria-hidden="true">
              <svg viewBox="0 0 25.56 27.78">
                <use href="#part-g" />
              </svg>
            </span>
            <span className="pp-sr">Partner six, under wraps</span>
          </li>
          <li className="part-door part-l7" data-reveal="1" style={{ "--d": ".16s" } as CSSProperties}>
            <div className="part-logo" aria-hidden="true">
              <span className="part-mark" />
              <span className="part-word">
                <i style={{ width: "96px" } as CSSProperties} />
                <i style={{ width: "74px" } as CSSProperties} />
              </span>
            </div>
            <span className="part-leaf part-leaf--l" aria-hidden="true" />
            <span className="part-leaf part-leaf--r" aria-hidden="true" />
            <b className="part-no" aria-hidden="true">07</b>
            <span className="part-lock" aria-hidden="true">
              <svg viewBox="0 0 25.56 27.78">
                <use href="#part-g" />
              </svg>
            </span>
            <span className="pp-sr">Partner seven, under wraps</span>
          </li>
          <li className="part-door part-l8" data-reveal="1" style={{ "--d": ".21s" } as CSSProperties}>
            <div className="part-logo" aria-hidden="true">
              <span className="part-mark" />
              <span className="part-word">
                <i style={{ width: "104px" } as CSSProperties} />
              </span>
            </div>
            <span className="part-leaf part-leaf--l" aria-hidden="true" />
            <span className="part-leaf part-leaf--r" aria-hidden="true" />
            <b className="part-no" aria-hidden="true">08</b>
            <span className="part-lock" aria-hidden="true">
              <svg viewBox="0 0 25.56 27.78">
                <use href="#part-g" />
              </svg>
            </span>
            <span className="pp-sr">Partner eight, under wraps</span>
          </li>
        </ul>
        <div className="part-foot" data-reveal="1">
          <span className="part-tag">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="5" y="11" width="14" height="9" rx="2.5" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
            Revealed at launch
          </span>
          {' '}
          <span className="part-note">
            {"Early members find out first. "}
            <a className="pp-link" href="#drop">Become one</a>
          </span>
        </div>
      </div>
    </section>
  );
}
