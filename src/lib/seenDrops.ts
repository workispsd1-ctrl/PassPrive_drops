'use client';

import { useMemo, useSyncExternalStore } from 'react';

// Which drops this device has already watched in the stories viewer, so unseen ones keep their ring.
const KEY = 'pp-drops-seen:v1';
let cache: string | null = null;
const listeners = new Set<() => void>();

const read = () => {
  if (cache === null) {
    try {
      cache = localStorage.getItem(KEY) ?? '';
    } catch {
      cache = '';
    }
  }
  return cache;
};

const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

export function markSeen(id: string) {
  const ids = new Set(read().split(',').filter(Boolean));
  if (ids.has(id)) return;
  ids.add(id);
  cache = [...ids].join(',');
  try {
    localStorage.setItem(KEY, cache);
  } catch {
    // Private mode: still tracked for this visit.
  }
  listeners.forEach((fn) => fn());
}

export function useSeenDrops(): Set<string> {
  const raw = useSyncExternalStore(subscribe, read, () => '');
  return useMemo(() => new Set(raw.split(',').filter(Boolean)), [raw]);
}
