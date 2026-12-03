'use client';

import { useEffect, useId, useRef, useState, useSyncExternalStore, type ChangeEvent, type FormEvent, type KeyboardEvent, type MouseEvent } from 'react';
import { api } from '@/lib/api';
import type { CodeStatus, MerchantStats } from '@/lib/api-types';
import { ValidateView, type ValidateModel } from './ValidateView';
import './Validate.css';

/**
 * Staff screen at the venue: type the 6 digits printed after COCO on the guest's screen,
 * see Valid / Already used / No such code, then "Mark as redeemed".
 * Built for a till tablet (834 x 1112). Protect this route with venue authentication in production.
 */
type Status = 'idle' | 'valid' | 'done' | 'used' | 'notfound';
type InitialState = Status;

const two = (n: number) => (n < 10 ? '0' : '') + n;
const fmtTime = (d: Date) => `${two(d.getHours())}:${two(d.getMinutes())}`;
const fmtDay = (d: Date) =>
  `${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()]} ${d.getDate()} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()]}`;

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => ({ d }));
const RESULT = { ok: 'Validated', used: 'Already used', bad: 'No such code' } as const;
// Sample history rows (minutes ago), only on the preview board. The live screen shows real redemptions.
const SAMPLE_ROWS = [
  { m: 9, end: '204', k: 'ok' }, { m: 21, end: '655', k: 'ok' }, { m: 33, end: '380', k: 'used' },
  { m: 47, end: '111', k: 'ok' }, { m: 58, end: '129', k: 'bad' },
] as const;

// The screen's clock, fixed when the page loads. Read through useSyncExternalStore so the server render
// (which has no clock of the guest's day) and the browser hydrate identically, then the times appear.
let pageLoadedAt: Date | null = null;
const getNow = () => (pageLoadedAt ??= new Date());
const noSubscribe = () => () => {};

export function Validate({ initialState = 'idle' }: { initialState?: InitialState }) {
  const [code, setCodeValue] = useState(initialState === 'idle' ? '' : initialState === 'used' ? '111111' : initialState === 'notfound' ? '482971' : '482917');
  const [status, setStatus] = useState<Status>(initialState);
  const [short, setShort] = useState(false);
  const [redeemed, setRedeemed] = useState(initialState === 'done');
  const [doneAt, setDoneAt] = useState('');
  const [usedAt, setUsedAt] = useState('');
  const now = useSyncExternalStore(noSubscribe, getNow, () => null);
  // Live screen only (the preview board starts on another state): counts and history from the Google Sheet.
  const live = initialState === 'idle';
  const [stats, setStats] = useState<MerchantStats | null>(null);
  const loadStats = () => {
    if (live) api.merchantStats().then(setStats).catch(() => {});
  };
  useEffect(loadStats, []); // eslint-disable-line react-hooks/exhaustive-deps

  const inputRef = useRef<HTMLInputElement>(null);
  const latest = useRef(code);
  const inputId = useId();

  const focus = () => setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 60);

  const apply = async (next: string) => {
    latest.current = next;
    setCodeValue(next);
    setShort(false);
    if (next.length < 6) {
      setStatus('idle');
      setUsedAt('');
      return;
    }
    const res = await api.checkCode({ digits: next });
    if (latest.current !== next) return; // a newer entry replaced this one
    const map: Record<CodeStatus, Status> = { valid: 'valid', used: 'used', notfound: 'notfound', expired: 'notfound' };
    setStatus(map[res.status]);
    setUsedAt(res.usedAt ? fmtTime(new Date(res.usedAt)) : '');
  };

  const pressDigit = (d: string) => {
    const base = latest.current.length >= 6 ? '' : latest.current;
    void apply(base + d);
    focus();
  };

  const check = () => {
    const c = latest.current;
    if (c.length < 6) {
      setStatus('idle');
      setShort(c.length > 0);
    } else if (status !== 'valid' && status !== 'done') {
      void apply(c);
    }
    focus();
  };

  const active = code.length < 6 ? code.length : -1;
  const cell = (i: number) => ({ v: code[i] || '', cls: (code[i] ? 'is-filled' : '') + (i === active ? ' is-active' : '') });
  const fieldClass = { idle: '', valid: 'is-valid', done: 'is-done', used: 'is-used', notfound: 'is-bad' }[status];

  const samples = live
    ? (stats?.recent ?? []).map((x) => ({ time: fmtTime(new Date(x.at)), end: x.end, label: RESULT.ok, cls: 'is-ok' }))
    : now
    ? SAMPLE_ROWS.map((r) => ({ time: fmtTime(new Date(now.getTime() - r.m * 60000)), end: r.end, label: RESULT[r.k], cls: `is-${r.k}` }))
    : [];
  // Preview states only: give the sample "done" and "used" states a believable time.
  const shownDoneAt = doneAt || (initialState === 'done' && now ? fmtTime(now) : '');
  const shownUsedAt = usedAt || (initialState === 'used' && status === 'used' && now ? fmtTime(new Date(now.getTime() - 47 * 60000)) : '');
  const fresh = redeemed && shownDoneAt ? [{ time: shownDoneAt, end: code.slice(-3) || '917', label: RESULT.ok, cls: 'is-ok is-new' }] : [];

  const m: ValidateModel = {
    today: now ? fmtDay(now) : '',
    inputId,
    code,
    status,
    count: code.length,
    short: short && status === 'idle',
    hasDigits: code.length > 0,
    cellsA: [0, 1, 2].map(cell),
    cellsB: [3, 4, 5].map(cell),
    fieldClass,
    resultClass: status === 'done' ? 'is-done' : '',
    isIdle: status === 'idle',
    isValid: status === 'valid',
    isDone: status === 'done',
    isUsed: status === 'used',
    isBad: status === 'notfound',
    redeemed,
    doneAt: shownDoneAt,
    usedAt: shownUsedAt,
    rows: [...fresh, ...samples].slice(0, 5),
    keys: KEYS,
    pressKey: (e: MouseEvent<HTMLButtonElement>) => pressDigit(e.currentTarget.dataset.key ?? ''),
    back: () => {
      if (latest.current.length) void apply(latest.current.slice(0, -1));
      focus();
    },
    check,
    submit: (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      check();
    },
    setCode: (e: ChangeEvent<HTMLInputElement>) => {
      const v = String(e.target.value || '').replace(/\D/g, '').slice(0, 6);
      if (v !== latest.current) void apply(v);
    },
    keyDown: (e: KeyboardEvent<HTMLInputElement>) => {
      if (/^\d$/.test(e.key) && latest.current.length >= 6 && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        void apply(e.key);
      }
    },
    mark: async () => {
      const res = await api.redeemCode({ digits: latest.current });
      if (res.ok) {
        setStatus('done');
        setRedeemed(true);
        setDoneAt(fmtTime(new Date(res.at)));
      } else {
        void apply(latest.current);
      }
      focus();
    },
    undo: async () => {
      await api.undoRedeem({ digits: latest.current });
      loadStats();
      setStatus('valid');
      setRedeemed(false);
      setDoneAt('');
      focus();
    },
    countToday: stats ? String(stats.today) : '–',
    countTotal: stats ? String(stats.total) : '–',
    codesTotal: stats?.codesTotal ? String(stats.codesTotal) : '',
    endDate: stats?.endDate ?? '',
    showSample: !live,
    reset: () => {
      loadStats();
      void apply('');
      focus();
    },
  };
  return <ValidateView m={m} inputRef={inputRef} />;
}
