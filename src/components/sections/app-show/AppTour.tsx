'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { img } from '@/lib/images';
import { track } from '@/lib/track';
import { LazyImg } from '@/components/shared/LazyImg';

/** How long each step plays before the next (keep in step with .app-tab .is-run). */
const STEP_MS = 4200;

const STEPS = [
  {
    tab: 'Discover',
    title: 'Reveal deals near you',
    text: 'Switch on Deals Mode and see what restaurants around you are offering right now.',
    src: img.appDealsMode.src,
    alt: 'Deals Mode in the app: a restaurant card with a flat 20% off deal',
  },
  {
    tab: 'Book',
    title: 'Book tables, skip the call',
    text: 'Pick the day, the time and how many of you. Tap Book Now and you are set.',
    src: img.appBookingDetails.src,
    alt: 'Booking a table in the app: Monday, 6:00 PM, three guests, with a Book Now button',
  },
  {
    tab: 'Pay',
    title: 'Pay the bill in app',
    text: 'Settle up from your phone and see the Privé Credits you earn on that bill.',
    src: img.appBillSummary.src,
    alt: "The app's bill summary: 25 Privé Credits earned on a MUR 5,000 bill, with a Proceed to pay button",
  },
  {
    tab: 'Repeat',
    title: 'Cashback on every bill',
    text: 'Spend your credits at the next place. 1 credit is worth MUR 1.',
    src: img.appUseCashback.src,
    alt: 'The Use Cashback list in the app: a merchant card with cashback badges',
  },
] as const;

/**
 * Phones: the app's loop (Discover, Book, Pay, Repeat) as a tour. One phone plays the screen for each step;
 * the tabs fill like story bars and move on by themselves while the section is on screen. Tap a tab, or swipe
 * the phone, to jump. Desktop keeps the five-phone stage instead (see AppShow.css).
 */
export function AppTour() {
  const [step, setStep] = useState(0);
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false);
  const [touched, setTouched] = useState(false);
  const [reduced] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const rootRef = useRef<HTMLDivElement>(null);
  const press = useRef<{ x: number; y: number } | null>(null);
  const seenSteps = useRef(new Set<number>());

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || seenSteps.current.has(step)) return;
    seenSteps.current.add(step);
    track('app_tour_step', { step: STEPS[step].tab, position: step + 1 });
  }, [inView, step]);

  // Auto-play runs while the tour is on screen, until the guest takes over (then it waits for them).
  const auto = inView && !held && !touched && !reduced;
  const go = (i: number, by: 'tap' | 'swipe') => {
    setTouched(true);
    setStep((i + STEPS.length) % STEPS.length);
    track('app_tour_tap', { step: STEPS[(i + STEPS.length) % STEPS.length].tab, by });
  };

  const down = (e: PointerEvent<HTMLDivElement>) => {
    press.current = { x: e.clientX, y: e.clientY };
    setHeld(true);
  };
  const up = (e: PointerEvent<HTMLDivElement>) => {
    const p = press.current;
    press.current = null;
    setHeld(false);
    if (!p) return;
    const dx = e.clientX - p.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - p.y)) go(step + (dx < 0 ? 1 : -1), 'swipe');
  };
  const cancel = () => {
    press.current = null;
    setHeld(false);
  };

  const s = STEPS[step];
  return (
    <div className="app-tour" ref={rootRef}>
      <div className="app-tabs" role="tablist" aria-label="What you can do in the app">
        {STEPS.map((t, i) => (
          <button
            key={t.tab}
            type="button"
            role="tab"
            id={`app-tab-${i}`}
            aria-selected={i === step}
            aria-controls="app-tour-panel"
            className={`app-tab${i === step ? ' is-on' : ''}${i < step ? ' is-done' : ''}`}
            onClick={() => go(i, 'tap')}
          >
            <span className="app-tab-n">{String(i + 1).padStart(2, '0')}</span>
            {t.tab}
            <i className="app-tab-bar" aria-hidden="true">
              <i
                className={i === step && auto ? 'is-run' : ''}
                key={i === step ? `run-${step}` : undefined}
                style={i === step && auto ? { animationDuration: `${STEP_MS}ms` } : undefined}
                onAnimationEnd={i === step && auto ? () => setStep((step + 1) % STEPS.length) : undefined}
              />
            </i>
          </button>
        ))}
      </div>

      <div className="app-tour-copy" id="app-tour-panel" role="tabpanel" aria-labelledby={`app-tab-${step}`} key={step}>
        <h3>{s.title}</h3>
        <p>{s.text}</p>
      </div>
      <div className="app-tour-stage" onPointerDown={down} onPointerUp={up} onPointerCancel={cancel} onPointerLeave={cancel}>
        <i className="app-tour-glow" aria-hidden="true" />
        <div className="app-tour-dev">
          {STEPS.map((t, i) => (
            <LazyImg
              key={t.tab}
              className={i === step ? 'is-on' : ''}
              src={t.src}
              alt={i === step ? t.alt : ''}
              aria-hidden={i !== step}
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          ))}
        </div>
      </div>

      <p className="app-tour-hint" aria-hidden="true">
        {touched ? 'Swipe the phone for the next step' : 'Tap a step, or swipe the phone'}
      </p>
    </div>
  );
}
