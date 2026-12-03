'use client';
// Live drop facts (stock, dates, counts) from /api/drops/info, i.e. the Drop tab of the Google Sheet.
// Fetched once per page load and shared by every section. A fact that is not set yet stays null,
// and the copy that needs it is simply not shown: the page never prints a placeholder.
import { useEffect, useState } from 'react';
import type { DropInfo } from './api-types';

let pending: Promise<DropInfo | null> | null = null;

function load(): Promise<DropInfo | null> {
  pending ??= fetch('/api/drops/info')
    .then((r) => (r.ok ? (r.json() as Promise<DropInfo>) : null))
    .catch(() => null);
  return pending;
}

export function useDropInfo(): DropInfo | null {
  const [info, setInfo] = useState<DropInfo | null>(null);
  useEffect(() => {
    let live = true;
    load().then((d) => live && setInfo(d));
    return () => {
      live = false;
    };
  }, []);
  return info;
}
