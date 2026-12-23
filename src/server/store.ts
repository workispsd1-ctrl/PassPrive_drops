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
  userId: string | null,
): Promise<{ digits: string | null; redeemedAt: string | null }> {
  const settings = await dropSettings();
  const rows = await rpc<{ code: string | null; redeemed_at: string | null }[]>('drop_record_member', {
    p_drop: dropKey(),
    p_phone: `+230${phone}`,
    p_mode: mode,
    p_consent_version: consentVersion,
    p_open: open,
    p_codes_total: Number(settings.codes_total) || 0,
    p_user_id: userId,
  });
  return { digits: rows[0]?.code ?? null, redeemedAt: rows[0]?.redeemed_at ?? null };
}

/** The guest's code at one restaurant (one deal per number per restaurant). */
export async function codeStatusAt(digits: string, fullPhone: string, restaurantId: string) {
  const rows = await rpc<{ found: boolean; redeemed_at: string | null }[]>('drop_code_status', {
    p_code: digits, p_phone: fullPhone, p_restaurant: restaurantId,
  });
  return { found: !!rows?.[0]?.found, redeemedAt: rows?.[0]?.redeemed_at ?? null };
}

export type PinResult = 'ok' | 'used' | 'not_found' | 'locked' | 'not_partner' | 'no_pin' | 'wrong';

/** Redeem with the restaurant's PIN, in one locked database step (see drop_pin_redeem). */
export async function pinRedeem(digits: string, fullPhone: string, restaurantId: string, pin: string, maxFails: number) {
  const rows = await rpc<{ result: PinResult; tries_left: number; at: string | null }[]>('drop_pin_redeem', {
    p_code: digits, p_phone: fullPhone, p_restaurant: restaurantId, p_pin: pin, p_max_fails: maxFails,
  });
  const r = rows?.[0];
  if (!r) throw new Error('drop_pin_redeem returned nothing');
  return { result: r.result, triesLeft: Number(r.tries_left) || 0, at: r.at };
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
