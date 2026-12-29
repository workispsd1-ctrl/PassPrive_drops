// Markup for <Statement>, converted from design/canvas/project/Statement.dc.html.
// Pure view: the logic lives in Statement.tsx.
import { type CSSProperties, type Ref } from 'react';
import { img } from '@/lib/images';
import { StatementCard } from './StatementCard';
import { LazyImg } from '@/components/shared/LazyImg';

export function StatementView({ rootRef }: { rootRef: Ref<HTMLElement> }) {
  return (
    <section className="pp stm-root" ref={rootRef} aria-label="What PassPrivé does">
      {' '}
      <span className="fx-petal stm-petal stm-hide-s" style={{ "--w": "26px", "--r": "38deg", right: "9%", top: "16%" } as CSSProperties} aria-hidden="true">
        <svg viewBox="-16 -44 32 46">
          <use href="#fx-pet" fill="#ee3a12" />
        </svg>
      </span>
      {' '}
      <span className="fx-petal stm-petal stm-hide-s" style={{ "--w": "17px", "--r": "-64deg", right: "4.5%", top: "44%" } as CSSProperties} aria-hidden="true">
        <svg viewBox="-16 -44 32 46">
          <use href="#fx-pet" fill="#ff7a4d" />
        </svg>
      </span>
      {' '}
      <span className="fx-petal stm-petal stm-hide-s" style={{ "--w": "20px", "--r": "112deg", right: "13%", bottom: "15%" } as CSSProperties} aria-hidden="true">
        <svg viewBox="-16 -44 32 46">
          <use href="#fx-pet" fill="#ee3a12" />
        </svg>
      </span>
      {' '}
      <svg className="fx-spark stm-spark" style={{ right: "7%", top: "27%", width: "15px", height: "15px" } as CSSProperties} viewBox="0 0 24 24" aria-hidden="true">
        <use href="#fx-sp" />
      </svg>
      {' '}
      <svg className="fx-spark stm-spark stm-hide-s" style={{ right: "17%", bottom: "27%", width: "11px", height: "11px" } as CSSProperties} viewBox="0 0 24 24" aria-hidden="true">
        <use href="#fx-sp" />
      </svg>
      <div className="pp-wrap stm-in">
        <StatementCard />
        <h2 className="stm-h">
          <span className="stm-l">
            <span className="stm-w" data-w="1">Mauritius</span>
            {' '}
            <span className="stm-pic stm-pic--a" data-w="1">
              <LazyImg src={img.leMorneAerial.src} alt="Le Morne and its turquoise lagoon from the air" loading="lazy" decoding="async" />
            </span>
            {' '}
            <span className="stm-nb">
              <span className="stm-w" data-w="1">goes</span>
              {' '}
              <span className="stm-w" data-w="1">out.</span>
              {' '}
              <span className="stm-pic stm-pic--b" data-w="1">
                <LazyImg src={img.sharedTable.src} alt="A table of shared plates seen from above" loading="lazy" decoding="async" />
              </span>
            </span>
          </span>
          {' '}
          <span className="stm-l">
            <span className="stm-w" data-w="1">PassPrivé</span>
            {' '}
            <span className="stm-coin" data-w="1">
              <LazyImg src={img.coin.src} alt="A Privé Credits coin" loading="lazy" decoding="async" />
            </span>
            {' '}
            <span className="stm-nb">
              <span className="stm-w stm-serif" data-w="1">pays</span>
              {' '}
              <span className="stm-w stm-serif" data-w="1">you</span>
              {' '}
              <span className="stm-w stm-serif" data-w="1">back.</span>
            </span>
          </span>
        </h2>
        <div className="stm-foot">
          <span className="pp-stat">
            <LazyImg src={img.coin.src} alt="" loading="lazy" decoding="async" />
            {"1 credit "}
            <b>=</b>
            {" MUR 1"}
          </span>
          {' '}
          <span className="stm-note">Cashback on every bill, paid in Privé Credits.</span>
        </div>
      </div>
    </section>
  );
}
