'use client';

import { useEffect, useState } from 'react';
import type { DropDoor } from '@/lib/doors';
import { img } from '@/lib/images';
import { requestRedeem } from '@/lib/redeemIntent';
import { track } from '@/lib/track';
import { sized } from '@/lib/imageUrl';

/**
 * Phones and tablets: a bottom bar with the picked drop and a Redeem button, shown while the tile's own
 * Redeem button is off screen and the tile is still on the deal (not mid-way through the flow).
 */
export function StickyRedeem({ door }: { door: DropDoor | undefined }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const btn = document.querySelector('.dt-card--deal .dt-go');
      const r = btn?.getBoundingClientRect();
      // Out of the way once the merchants form and footer come up.
      const mer = document.getElementById('merchants')?.getBoundingClientRect();
      const nearEnd = !!mer && mer.top < window.innerHeight * 0.75;
      setShow(!!r && !nearEnd && (r.top > window.innerHeight - 70 || r.bottom < 0));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    // The tile changes step without scrolling (redeem started, code shown): re-check on DOM changes there.
    const tile = document.getElementById('drop');
    const mo = tile ? new MutationObserver(onScroll) : null;
    if (tile && mo) mo.observe(tile, { childList: true, subtree: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      mo?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  if (!door) return null;
  const go = () => {
    track('drop_redeem_tap', { from: 'sticky_bar', drop: door.name });
    document.getElementById('drop')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    requestRedeem();
  };

  return (
    <div className={`pp hero-sticky${show ? ' is-on' : ''}`} aria-hidden={!show}>
      <img src={door.photo ? sized(door.photo, 120) : img.dealLemonCooler.src} alt="" referrerPolicy="no-referrer" />
      <p>
        <b>{door.name}</b>
        <span>{door.head[0]}</span>
      </p>
      <button type="button" className="pp-btn" onClick={go} tabIndex={show ? 0 : -1}>
        Redeem
      </button>
    </div>
  );
}
