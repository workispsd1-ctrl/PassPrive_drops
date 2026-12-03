// Everything the drop page stores lives in one Google Sheet, reached through the Apps Script web app
// (see google-sheets.ts and docs/launch-sheet.gs).
// Tabs are created automatically, with their header row, the first time the site touches the sheet:
//   Drop            key / value settings the team edits by hand (stock, dates, counts shown on the page)
//   Members         one row per verified number: consent record, promo code, redemption
//   Merchant leads  the "Want to be the next drop?" form
//   Orders          founding-membership payments (iVeri)
// A Sheet is not a database: two guests verifying in the same second could both take the last code.
// Fine for a soft launch with a few hundred codes; move to a database before larger drops.
import 'server-only';
import { appendRows, ensureTabs, readTab, updateRow, type Row } from './google-sheets';

export const TABS = {
  drop: 'Drop',
  members: 'Members',
  leads: 'Merchant leads',
  orders: 'Orders',
} as const;

const MEMBER_COLS = ['created_at', 'phone', 'mode', 'consent_version', 'verified_at', 'code', 'code_issued_at', 'redeemed_at'] as const;
const ORDER_COLS = ['created_at', 'session_id', 'merchant_trace', 'tier', 'plan_id', 'amount_mur', 'phone', 'status', 'updated_at'] as const;

/** The Drop tab: what the team fills in. Empty values are simply not shown on the page. */
const DROP_KEYS: [key: string, note: string][] = [
  ['codes_total', 'Number of promo codes in this drop, e.g. 300. When all are issued the tile shows "sold out". Blank = no cap.'],
  ['end_date', 'Last day codes can be used, YYYY-MM-DD. After it codes show as expired.'],
  ['next_drop_date', 'When Drop 02 lands, as text to show, e.g. "15 January".'],
  ['max_per_table', 'Most free mocktails per table, e.g. 4.'],
  ['launch_window', 'When the app launches, as text, e.g. "in early 2027".'],
  ['callback_sla', 'Merchant form promise, e.g. "2 working days".'],
  ['partners_count', 'Partner count shown in the merchant section.'],
  ['drops_live', 'Number of drops live, shown in the merchant section.'],
];

const setup = () =>
  ensureTabs({
    [TABS.drop]: { header: ['key', 'value', 'what it is'], seed: DROP_KEYS.map(([k, n]) => [k, '', n]) },
    [TABS.members]: { header: [...MEMBER_COLS] },
    [TABS.leads]: { header: ['created_at', 'business', 'name', 'phone', 'type', 'town'] },
    [TABS.orders]: { header: [...ORDER_COLS] },
  });

const str = (v: unknown) => (v === undefined || v === null ? '' : String(v).trim());
const nowIso = () => new Date().toISOString();

// ---------------- Drop settings ----------------

export type DropSettings = Record<string, string>;

export async function dropSettings(): Promise<DropSettings> {
  await setup();
  const rows = await readTab(TABS.drop);
  const out: DropSettings = {};
  for (const r of rows.slice(1)) if (str(r[0])) out[str(r[0])] = str(r[1]);
  return out;
}

/** End of the end date, Mauritius time (UTC+4). */
export function endOf(endDate: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(endDate)) return null;
  return new Date(`${endDate}T23:59:59+04:00`);
}

// ---------------- Members and promo codes ----------------

export interface Member {
  rowNumber: number;
  created_at: string;
  phone: string;
  mode: string;
  consent_version: string;
  verified_at: string;
  code: string;
  code_issued_at: string;
  redeemed_at: string;
}

async function members(): Promise<Member[]> {
  await setup();
  const rows = await readTab(TABS.members);
  return rows.slice(1).map((r, i) => {
    const m = { rowNumber: i + 2 } as Member;
    MEMBER_COLS.forEach((c, j) => (m[c] = str(r[j])));
    return m;
  });
}

const memberRow = (m: Member): Row => MEMBER_COLS.map((c) => m[c]);

export async function issuedCount(): Promise<{ issued: number; members: number }> {
  const all = await members();
  return { issued: all.filter((m) => m.code).length, members: all.length };
}

/** Luhn check digit for a string of digits. */
function luhn(digits: string): string {
  let sum = 0;
  for (let i = 0; i < digits.length; i++) {
    let d = Number(digits[digits.length - 1 - i]);
    if (i % 2 === 0) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
  }
  return String((10 - (sum % 10)) % 10);
}

export const isValidCodeDigits = (d: string) => /^\d{6}$/.test(d) && luhn(d.slice(0, 5)) === d[5];

/**
 * Records the verified number and its consent; for "claim" issues one promo code per number while stock lasts.
 * Returns the code digits, or null when the drop is sold out or has ended (the guest is then put on the list).
 */
export async function recordVerifiedMember(phone: string, mode: 'claim' | 'list', consentVersion: string): Promise<{ digits: string | null; total: number }> {
  const [settings, all] = await Promise.all([dropSettings(), members()]);
  const now = nowIso();
  const fullPhone = `+230${phone}`;
  let me = all.find((m) => m.phone === fullPhone);

  if (!me) {
    me = { rowNumber: 0, created_at: now, phone: fullPhone, mode, consent_version: consentVersion, verified_at: now, code: '', code_issued_at: '', redeemed_at: '' };
  } else {
    me.verified_at = now;
    if (consentVersion) me.consent_version = consentVersion;
  }

  const total = Number(settings.codes_total) || 0;
  const end = endOf(settings.end_date ?? '');
  const ended = !!end && end.getTime() < Date.now();
  const issued = all.filter((m) => m.code).length;

  // A blank codes_total means no stock cap.
  if (mode === 'claim' && !me.code && !ended && (total === 0 || issued < total)) {
    const taken = new Set(all.map((m) => m.code));
    let digits = '';
    do {
      const base = String(Math.floor(Math.random() * 100000)).padStart(5, '0');
      digits = base + luhn(base);
    } while (taken.has(digits));
    me.code = digits;
    me.code_issued_at = now;
    me.mode = 'claim';
  }

  if (me.rowNumber) await updateRow(TABS.members, me.rowNumber, memberRow(me));
  else await appendRows(TABS.members, [memberRow(me)]);

  return { digits: mode === 'claim' ? me.code || null : null, total };
}

export async function findByCode(digits: string): Promise<Member | null> {
  return (await members()).find((m) => m.code === digits) ?? null;
}

export async function setRedeemed(m: Member, at: string): Promise<void> {
  await updateRow(TABS.members, m.rowNumber, memberRow({ ...m, redeemed_at: at }));
}

// ---------------- Merchant leads ----------------

export async function addLead(l: { business: string; name: string; phone: string; type: string | null; town: string }) {
  await setup();
  await appendRows(TABS.leads, [[nowIso(), l.business, l.name, `+230${l.phone}`, l.type ?? '', l.town]]);
}

// ---------------- Orders ----------------

export interface OrderRow {
  session_id: string;
  merchant_trace: string;
  tier: string;
  plan_id: string;
  amount_mur: string;
  phone: string;
  status: string;
}

export async function addOrder(o: OrderRow) {
  await setup();
  const now = nowIso();
  await appendRows(TABS.orders, [[now, o.session_id, o.merchant_trace, o.tier, o.plan_id, o.amount_mur, o.phone, o.status, now]]);
}

export async function setOrderStatus(sessionId: string, status: string): Promise<OrderRow | null> {
  await setup();
  const rows = await readTab(TABS.orders);
  const i = rows.findIndex((r, n) => n > 0 && str(r[1]) === sessionId);
  if (i < 0) return null;
  const r = rows[i].map(str);
  while (r.length < ORDER_COLS.length) r.push('');
  r[7] = status;
  r[8] = nowIso();
  await updateRow(TABS.orders, i + 1, r);
  return { session_id: r[1], merchant_trace: r[2], tier: r[3], plan_id: r[4], amount_mur: r[5], phone: r[6], status };
}

/** Staff screen: redemption counts and the latest redemptions (today = Mauritius day). */
export async function redemptionStats() {
  const all = await members();
  const day = (iso: string) => new Date(iso).toLocaleDateString('en-CA', { timeZone: 'Indian/Mauritius' });
  const today = day(nowIso());
  const done = all.filter((m) => m.redeemed_at).sort((a, b) => b.redeemed_at.localeCompare(a.redeemed_at));
  return {
    today: done.filter((m) => day(m.redeemed_at) === today).length,
    total: done.length,
    recent: done.filter((m) => day(m.redeemed_at) === today).slice(0, 5).map((m) => ({ at: m.redeemed_at, end: m.code.slice(-3) })),
  };
}
