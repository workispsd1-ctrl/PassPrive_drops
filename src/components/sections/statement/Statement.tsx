'use client';

import { useCallback } from 'react';
import { StatementView } from './StatementView';
import './Statement.css';

/**
 * "Mauritius goes out. PassPrivé pays you back." Words (and the pictures inside the sentence) light up
 * one by one as the section scrolls through the viewport. Without script, or with reduced motion,
 * everything is shown at full strength.
 */
export function Statement() {
  const rootRef = useCallback((root: HTMLElement | null) => {
    if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>('[data-w]'));
    const lightAll = () => items.forEach((e) => e.classList.add('lit'));
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      lightAll();
      return;
    }
    root.classList.add('stm-js');
    let lit = 0;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = root.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the section's top reaches 82% of the viewport, 1 when its middle reaches 46%.
      const p = Math.max(0, Math.min(1, (vh * 0.82 - r.top) / (vh * 0.36 + r.height * 0.5)));
      const n = Math.ceil(p * items.length);
      while (lit < n) {
        items[lit].classList.add('lit');
        lit += 1;
      }
      if (lit >= items.length) window.removeEventListener('scroll', onScroll);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);
  return <StatementView rootRef={rootRef} />;
}
