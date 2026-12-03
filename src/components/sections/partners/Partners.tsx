'use client';

import { useReveal } from '@/lib/useReveal';
import { PartnersView } from './PartnersView';
import './Partners.css';

/**
 * Corporate partners teaser. The eight blurred marks are abstract stand-ins: swap each for the partner's
 * real logo (same blur) only once that partner has agreed to be shown.
 */
export function Partners() {
  const rootRef = useReveal();
  return <PartnersView rootRef={rootRef} />;
}
