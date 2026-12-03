'use client';

import { useCallback } from 'react';

/**
 * Scroll reveal, as progressive enhancement: content is visible in the server HTML. Once the section
 * mounts, its root gets `pp-js` (which hides [data-reveal] children, see base.css) and each child gets
 * `in` the first time it scrolls into view. With reduced motion the CSS keeps everything visible.
 *
 * Usage: const rootRef = useReveal(); <section ref={rootRef}> ... <div data-reveal="1"> ...
 */
export function useReveal<T extends HTMLElement = HTMLElement>() {
  return useCallback((root: T | null) => {
    if (!root || typeof IntersectionObserver === 'undefined') return;
    const els = root.querySelectorAll('[data-reveal]');
    root.classList.add('pp-js');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      }),
      { threshold: 0.12 },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}
