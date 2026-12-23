'use client';

import { useSyncExternalStore } from 'react';

// The drop the guest picked in the hero strip, shared with sections further down (the FAQ).
let selected = 0;
const listeners = new Set<() => void>();

const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

export function setSelectedDrop(i: number) {
  if (i === selected) return;
  selected = i;
  listeners.forEach((fn) => fn());
}

export function useSelectedDrop(): number {
  return useSyncExternalStore(subscribe, () => selected, () => 0);
}
