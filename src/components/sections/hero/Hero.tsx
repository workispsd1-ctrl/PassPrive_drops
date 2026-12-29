'use client';

import { useReveal } from '@/lib/useReveal';
import { useDropInfo } from '@/lib/useDropInfo';
import type { DropDoor } from '@/lib/doors';
import { setSelectedDrop, useSelectedDrop } from '@/lib/selectedDrop';
import { useSeenDrops } from '@/lib/seenDrops';
import { requestRedeem } from '@/lib/redeemIntent';
import { track } from '@/lib/track';
import { DropStories } from '@/components/stories/DropStories';
import { useState } from 'react';
import { HeroView } from './HeroView';
import { StickyRedeem } from './StickyRedeem';
import './Hero.css';

// Fairy-light colour pattern for the two garlands (front swags alternate a and b).
const A = { c1: '', c2: 'hero-c-peach', c3: 'hero-c-pale', c4: 'hero-c-orange', c5: '', c6: 'hero-c-blue' };
const B = { c1: 'hero-c-orange', c2: '', c3: 'hero-c-blue', c4: 'hero-c-pale', c5: 'hero-c-peach', c6: '' };
const FRONT_SWAGS = [A, B, A, B, A, B];
const BACK_SWAGS = [1, 2, 3, 4, 5];

/** First fold: announcement ribbon, header, hero copy, the deal tile, the Privé Drops strip and the 1-2-3 band. */
export function Hero({ doors }: { doors: DropDoor[] }) {
  const rootRef = useReveal();
  const info = useDropInfo();
  const selected = useSelectedDrop();

  const seen = useSeenDrops();
  const [story, setStory] = useState<number | null>(null);
  const stacked = () => window.matchMedia('(max-width: 1120px)').matches;

  const openStories = (i: number, from: string) => {
    setSelectedDrop(i);
    setStory(i);
    track('drop_story_open', { from, drop: doors[i]?.name ?? '' });
  };

  // Phones and tablets: a card opens the drop as a full-screen story. Desktop: it swaps the deal tile in place.
  const selectDoor = (i: number) => {
    if (stacked()) return openStories(i, 'card');
    setSelectedDrop(i);
    track('drop_select', { drop: doors[i]?.name ?? '' });
    document.getElementById('drop')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  // "Watch all": start on the first drop not seen yet.
  const watchAll = () => {
    const i = doors.findIndex((d) => !seen.has(d.id));
    openStories(i < 0 ? 0 : i, 'watch_all');
  };

  const closeStories = (last: number) => {
    setStory(null);
    setSelectedDrop(last);
  };

  // Redeem from a story: show that drop in the tile, bring the tile up and open its phone step.
  const redeemFromStory = (i: number) => {
    setStory(null);
    setSelectedDrop(i);
    setTimeout(() => {
      document.getElementById('drop')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      requestRedeem();
    }, 60);
  };

  return (
    <>
      <HeroView
        rootRef={rootRef}
        m={{ frontSwags: FRONT_SWAGS, backSwags: BACK_SWAGS, info, doors, selected, selectDoor, seen, watchAll }}
      />
      <StickyRedeem door={doors[selected]} />
      {story !== null && <DropStories doors={doors} start={story} onClose={closeStories} onRedeem={redeemFromStory} />}
    </>
  );
}
