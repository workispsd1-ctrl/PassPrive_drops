'use client';

import { useEffect, useEffectEvent, useRef, useState, type PointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { directionsUrl, type DropDoor } from '@/lib/doors';
import { SITE_URL } from '@/lib/drop';
import { img } from '@/lib/images';
import { markSeen } from '@/lib/seenDrops';
import { track } from '@/lib/track';
import './DropStories.css';
import { sized } from '@/lib/imageUrl';

/** How long one drop stays on screen before the next one plays (keep in step with .ds-bar .is-run). */
const STORY_MS = 6500;

export interface DropStoriesProps {
  doors: DropDoor[];
  /** The drop to open on. */
  start: number;
  /** Closed (X, swipe down, back button, Escape). `last` is the drop that was on screen. */
  onClose: (last: number) => void;
  /** "Redeem this deal" on drop `index`. The viewer is already closed when this runs. */
  onRedeem: (index: number) => void;
}

const shareUrl = (d: DropDoor) =>
  `https://wa.me/?text=${encodeURIComponent(`${d.head.filter(Boolean).join(' ')} at ${d.name}, ${d.place}. Early members only on PassPrivé: ${SITE_URL}`)}`;

/**
 * Full-screen, story-style viewer for the Privé Drops (phones and tablets): one drop per screen, auto-advancing,
 * tap right/left to skip, hold to pause, swipe down to close. Ends on a card listing every drop.
 * It owns one history entry, so the phone's back button closes it instead of leaving the page.
 */
export function DropStories({ doors, start, onClose, onRedeem }: DropStoriesProps) {
  const n = doors.length;
  const [idx, setIdx] = useState(start);
  const [paused, setPaused] = useState(false);
  const [dragY, setDragY] = useState(0);
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const closeRef = useRef<HTMLButtonElement>(null);
  const press = useRef<{ x: number; y: number; t: number } | null>(null);
  const redeemAfterClose = useRef<number | null>(null);

  const atEnd = idx >= n;
  const door = doors[Math.min(idx, n - 1)];
  const next = doors[idx + 1];

  const close = () => history.back();
  const redeem = (i: number) => {
    track('drop_redeem_tap', { from: 'story', drop: doors[i].name });
    redeemAfterClose.current = i;
    history.back();
  };
  const goNext = () => (atEnd ? close() : setIdx(idx + 1));
  const goPrev = () => setIdx(Math.max(0, idx - 1));

  const onPop = useEffectEvent(() => {
    const r = redeemAfterClose.current;
    if (r !== null) onRedeem(r);
    else {
      track('drop_story_close', { at: atEnd ? 'end' : door.name });
      onClose(Math.min(idx, n - 1));
    }
  });
  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') goNext();
    else if (e.key === 'ArrowLeft') goPrev();
  });

  // Own a history entry (back closes the viewer), lock the page behind, move focus in.
  useEffect(() => {
    if (!(history.state && history.state.ppStory)) history.pushState({ ...history.state, ppStory: true }, '');
    const pop = () => onPop();
    const key = (e: KeyboardEvent) => onKey(e);
    window.addEventListener('popstate', pop);
    window.addEventListener('keydown', key);
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = 'hidden';
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener('popstate', pop);
      window.removeEventListener('keydown', key);
      html.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    if (atEnd) {
      track('drop_story_end', { drops: n });
      return;
    }
    markSeen(door.id);
    track('drop_story_view', { drop: door.name, position: idx + 1 });
  }, [atEnd, door.id, door.name, idx, n]);

  // Tap zones, hold to pause, swipe sideways to skip, swipe down to close. Buttons and links opt out.
  const nav = (e: PointerEvent) => !(e.target as HTMLElement).closest('[data-nonav]');
  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (!nav(e)) return;
    press.current = { x: e.clientX, y: e.clientY, t: e.timeStamp };
    e.currentTarget.setPointerCapture(e.pointerId);
    setPaused(true);
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const p = press.current;
    if (p) setDragY(Math.max(0, e.clientY - p.y));
  };
  const up = (e: PointerEvent<HTMLDivElement>) => {
    const p = press.current;
    press.current = null;
    setPaused(false);
    setDragY(0);
    if (!p) return;
    const dx = e.clientX - p.x;
    const dy = e.clientY - p.y;
    if (dy > 90 && dy > Math.abs(dx)) return close();
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) return dx < 0 ? goNext() : goPrev();
    if (e.timeStamp - p.t < 300 && Math.abs(dx) < 12 && Math.abs(dy) < 12) {
      const r = e.currentTarget.getBoundingClientRect();
      if (e.clientX - r.left < r.width * 0.3) goPrev();
      else goNext();
    }
  };
  const cancel = () => {
    press.current = null;
    setPaused(false);
    setDragY(0);
  };

  const photo = (d: DropDoor) => (d.photo ? sized(d.photo, 900) : img.dealLemonCooler.src);
  const runState = paused ? 'paused' : 'running';

  return createPortal(
    <div className="pp ds" role="dialog" aria-modal="true" aria-label="Privé Drops">
      <div
        className="ds-stage"
        style={dragY ? { transform: `translateY(${dragY}px) scale(${1 - Math.min(dragY, 300) / 2000})`, transition: 'none' } : undefined}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={cancel}
      >
        {!atEnd && (
          <>
            <img
              className="ds-photo"
              key={door.id}
              src={photo(door)}
              alt={`At ${door.name}`}
              decoding="async"
              referrerPolicy="no-referrer"
              draggable={false}
              style={{ animationPlayState: runState }}
            />
            {next && <img className="ds-preload" src={photo(next)} alt="" referrerPolicy="no-referrer" />}
            <div className="ds-shade" aria-hidden="true" />
          </>
        )}

        <div className="ds-top">
          <div className="ds-bars" aria-hidden="true">
            {doors.map((d, i) => {
              const done = i < idx || (i === idx && reduced);
              const run = i === idx && !reduced;
              return (
                <span className="ds-bar" key={d.id}>
                  <i
                    className={done ? 'is-done' : run ? 'is-run' : ''}
                    style={run ? { animationDuration: `${STORY_MS}ms`, animationPlayState: runState } : undefined}
                    onAnimationEnd={run ? goNext : undefined}
                  />
                </span>
              );
            })}
          </div>
          <div className="ds-head">
            {!atEnd && <img className="ds-ava" src={photo(door)} alt="" referrerPolicy="no-referrer" draggable={false} />}
            <p className="ds-who">
              {atEnd ? (
                <b>Privé Drops</b>
              ) : (
                <>
                  <b>{door.name}</b>
                  <span>
                    {door.place} · Drop {door.no} of {String(n).padStart(2, '0')}
                  </span>
                </>
              )}
            </p>
            <button type="button" className="ds-x" ref={closeRef} onClick={close} aria-label="Close" data-nonav>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
        </div>

        {!atEnd ? (
          <div className="ds-body" key={door.id}>
            <p className="ds-tags">
              <span className="ds-live">
                <i aria-hidden="true" />
                Live now
              </span>
              <span>Early members only</span>
            </p>
            <h2 className="ds-h">
              <span>{door.head[0]}</span>
              {door.head[1] ? <span className="ds-h2 pp-serif">{door.head[1]}</span> : null}
            </h2>
            <p className="ds-sup">{door.support}</p>
            <button type="button" className="pp-btn ds-cta" onClick={() => redeem(idx)} data-nonav>
              Redeem this deal
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="12" fill="#fff" />
                <path d="M7.5 12h8.6M12.6 8.2l3.8 3.8-3.8 3.8" fill="none" stroke="#e24400" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="ds-row">
              <a href={directionsUrl(door)} target="_blank" rel="noopener noreferrer" data-nonav onClick={() => track('drop_directions_tap', { from: 'story', drop: door.name })}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
                  <circle cx="12" cy="10" r="2.4" />
                </svg>
                Directions
              </a>
              <a href={shareUrl(door)} target="_blank" rel="noopener noreferrer" data-nonav onClick={() => track('drop_share_tap', { from: 'story', drop: door.name })}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 20l1.4-4.3A8 8 0 1 1 8.4 19L4 20Z" />
                </svg>
                Send to a friend
              </a>
            </div>
            <p className="ds-hint">Tap for the next drop · swipe down to close</p>
          </div>
        ) : (
          <div className="ds-end">
            <h2 className="ds-end-h">
              {`That's all ${n} drops.`}
              <span className="pp-serif">Which one is yours?</span>
            </h2>
            <ul className="ds-list" data-nonav>
              {doors.map((d, i) => (
                <li className="ds-item" key={d.id}>
                  <img src={photo(d)} alt="" loading="lazy" referrerPolicy="no-referrer" />
                  <div>
                    <b>{d.name}</b>
                    <span>
                      {d.head[0]} · {d.place}
                    </span>
                  </div>
                  <button type="button" onClick={() => redeem(i)}>
                    Redeem
                  </button>
                </li>
              ))}
            </ul>
            <button type="button" className="ds-again" onClick={() => setIdx(0)} data-nonav>
              Watch again
            </button>
          </div>
        )}

        {!atEnd && (
          <>
            <button type="button" className="ds-sr" onClick={goPrev} disabled={idx === 0}>
              Previous drop
            </button>
            <button type="button" className="ds-sr" onClick={goNext}>
              Next drop
            </button>
          </>
        )}
      </div>
    </div>,
    document.body,
  );
}
