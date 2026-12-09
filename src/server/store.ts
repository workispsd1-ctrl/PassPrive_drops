import 'server-only';
import { rpc } from './db';
import { dropKey } from './offer';

export type DropSettings = Record<string, string>;

export async function dropSettings(): Promise<DropSettings> {
  const rows = await rpc<{ key: string; value: string | null }[]>('drop_settings_get', {}, 30);
  const out: DropSettings = {};
  for (const r of rows) if (r.key) out[r.key] = String(r.value ?? '').trim();
  return out;
}

export function endOf(endDate: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(endDate)) return null;
  return new Date(`${endDate}T23:59:59+04:00`);
}

export interface Member {
  id: string;
  phone: string;
  code: string;
  redeemed_at: string;
  pin_fails: number;
}

const toMember = (r: Record<string, unknown>): Member => ({
  id: String(r.id),
  phone: String(r.phone ?? ''),
  code: String(r.code ?? ''),
  redeemed_at: String(r.redeemed_at ?? ''),
  pin_fails: Number(r.pin_fails) || 0,
});

export async function issuedCount(): Promise<{ issued: number; members: number }> {
  const rows = await rpc<{ issued: number; members: number }[]>('drop_counts', { p_drop: dropKey() });
  return { issued: rows[0]?.issued ?? 0, members: rows[0]?.members ?? 0 };
}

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

export async function recordVerifiedMember(
  phone: string,
  mode: 'claim' | 'list',
  consentVersion: string,
  open: boolean,
): Promise<{ digits: string | null; redeemedAt: string | null }> {
  const settings = await dropSettings();
  const rows = await rpc<{ code: string | null; redeemed_at: string | null }[]>('drop_record_member', {
    p_drop: dropKey(),
    p_phone: `+230${phone}`,
    p_mode: mode,
    p_consent_version: consentVersion,
    p_open: open,
    p_codes_total: Number(settings.codes_total) || 0,
  });
  return { digits: rows[0]?.code ?? null, redeemedAt: rows[0]?.redeemed_at ?? null };
}

export async function findByCode(digits: string): Promise<Member | null> {
  const rows = await rpc<Record<string, unknown>[]>('drop_member_by_code', { p_code: digits });
  return rows?.[0] ? toMember(rows[0]) : null;
}

export async function setRedeemed(m: Member, at: string, via: 'staff' | 'pin' | '' = 'staff'): Promise<void> {
  await rpc('drop_set_redeemed', { p_id: m.id, p_at: at || null, p_via: via || 'staff' });
}

export async function setPinFails(m: Member, fails: number): Promise<void> {
  await rpc('drop_set_pin_fails', { p_id: m.id, p_fails: fails });
}

export async function addLead(l: { business: string; name: string; phone: string; type: string | null; town: string }) {
  await rpc('drop_add_lead', { p_business: l.business, p_name: l.name, p_phone: `+230${l.phone}`, p_type: l.type, p_town: l.town });
}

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
  await rpc('drop_upsert_order', {
    p_session_id: o.session_id,
    p_merchant_trace: o.merchant_trace,
    p_tier: o.tier,
    p_plan_id: o.plan_id,
    p_amount: Number(o.amount_mur) || null,
    p_phone: o.phone,
    p_status: o.status,
  });
}

export async function setOrderStatus(sessionId: string, status: string): Promise<OrderRow | null> {
  const rows = await rpc<Record<string, unknown>[]>('drop_set_order_status', { p_session_id: sessionId, p_status: status });
  const r = rows?.[0];
  if (!r) return null;
  const s = (v: unknown) => (v == null ? '' : String(v));
  return {
    session_id: s(r.session_id),
    merchant_trace: s(r.merchant_trace),
    tier: s(r.tier),
    plan_id: s(r.plan_id),
    amount_mur: s(r.amount_mur),
    phone: s(r.phone),
    status: s(r.status),
  };
}

export async function redemptionStats() {
  const day = (iso: string) => new Date(iso).toLocaleDateString('en-CA', { timeZone: 'Indian/Mauritius' });
  const today = day(new Date().toISOString());
  const done = (await rpc<{ code: string; redeemed_at: string }[]>('drop_redemptions', { p_drop: dropKey() })) ?? [];
  const todays = done.filter((m) => day(m.redeemed_at) === today);
  return {
    today: todays.length,
    total: done.length,
    recent: todays.slice(0, 5).map((m) => ({ at: m.redeemed_at, end: m.code.slice(-3) })),
  };
}
