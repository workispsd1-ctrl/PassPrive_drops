'use client';

import { useReveal } from '@/lib/useReveal';
import { useDropInfo } from '@/lib/useDropInfo';
import { HeroView } from './HeroView';
import './Hero.css';

// Fairy-light colour pattern for the two garlands (front swags alternate a and b).
const A = { c1: '', c2: 'hero-c-peach', c3: 'hero-c-pale', c4: 'hero-c-orange', c5: '', c6: 'hero-c-blue' };
const B = { c1: 'hero-c-orange', c2: '', c3: 'hero-c-blue', c4: 'hero-c-pale', c5: 'hero-c-peach', c6: '' };
const FRONT_SWAGS = [A, B, A, B, A, B];
const BACK_SWAGS = [1, 2, 3, 4, 5];

/** First fold: announcement ribbon, header, hero copy, the deal tile, the Privé Drops strip and the 1-2-3 band. */
export function Hero() {
  const rootRef = useReveal();
  const info = useDropInfo();
  return <HeroView rootRef={rootRef} m={{ frontSwags: FRONT_SWAGS, backSwags: BACK_SWAGS, info }} />;
}
