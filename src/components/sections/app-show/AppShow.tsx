'use client';

import { useReveal } from '@/lib/useReveal';
import { AppShowView } from './AppShowView';
import './AppShow.css';

/** "And that's just the first drop": five app screens on the navy stage. The parallax is CSS only (animation-timeline: view()). */
export function AppShow() {
  const rootRef = useReveal();
  return <AppShowView rootRef={rootRef} />;
}
