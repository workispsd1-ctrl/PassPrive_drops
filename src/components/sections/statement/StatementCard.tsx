'use client';

import { useEffect, useRef, useState } from 'react';
import { img } from '@/lib/images';
import { LazyImg } from '@/components/shared/LazyImg';

// The worked example from the app's own bill summary screen (0.5% cashback on a MUR 5,000 bill).
const BILL = 5000;
const CREDITS = 25;

/**
 * Phones: the statement as one card. Le Morne behind the line, then a worked example of "pays you back":
 * the bill, an arrow, and the credits counting up once the card is on screen.
 */
export function StatementCard() {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const t = setTimeout(() => setN(CREDITS), 0);
      return () => clearTimeout(t);
    }
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / 1100);
          setN(Math.round(CREDITS * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="stm-card" ref={ref}>
      <LazyImg className="stm-card-bg" src={img.leMorneAerial.src} alt="" loading="lazy" decoding="async" />
      <div className="stm-card-in">
        <h2 className="stm-card-h">
          Mauritius goes out.
          <span className="pp-serif">PassPrivé pays you back.</span>
        </h2>
        <div className="stm-bill" role="img" aria-label={`Example: a MUR ${BILL.toLocaleString('en-US')} bill earns ${CREDITS} Privé Credits back`}>
          <div className="stm-bill-a">
            <small>Your bill</small>
            <b>MUR {BILL.toLocaleString('en-US')}</b>
          </div>
          <svg className="stm-bill-arrow" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="stm-bill-b">
            <LazyImg src={img.coin.src} alt="" loading="lazy" decoding="async" />
            <span>
              <small>Back in credits</small>
              <b>+{n}</b>
            </span>
          </div>
        </div>
        <p className="stm-card-note">
          <b>1 credit = MUR 1.</b> Cashback on every bill, paid in Privé Credits. Example at 0.5%.
        </p>
      </div>
    </div>
  );
}
