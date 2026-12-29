'use client';

import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react';

const BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

/**
 * An image that only starts downloading when it is about to scroll into view (also sideways, in a swipe row). The page is
 * short on phones, so the browser's own loading="lazy" fetches every photo straight away, and those
 * downloads compete with the deal photo on a slow connection. With `idle`, it also loads 1.5 s after the
 * page has finished loading.
 */
export function LazyImg({ src, srcSet, alt, idle = false, ...rest }: ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string; idle?: boolean }) {
  const ref = useRef<HTMLImageElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: '150px 40px' },
    );
    io.observe(el);
    // idle: also load once the page has settled (swipe rows, so the next card is never blank).
    let t: ReturnType<typeof setTimeout> | undefined;
    const later = () => {
      t = setTimeout(() => setNear(true), 1500);
    };
    if (idle) {
      if (document.readyState === 'complete') later();
      else window.addEventListener('load', later, { once: true });
    }
    return () => {
      io.disconnect();
      clearTimeout(t);
      window.removeEventListener('load', later);
    };
  }, [near, idle]);
  return <img ref={ref} {...rest} alt={alt} src={near ? src : BLANK} srcSet={near ? srcSet : undefined} />;
}
