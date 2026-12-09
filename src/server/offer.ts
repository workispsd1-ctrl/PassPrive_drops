import 'server-only';
import { dbConfigured, rpc } from './db';

const OFFER_ID = (process.env.DROP_OFFER_ID ?? '').trim();
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export interface DropOffer {
  id: string;
  title: string;
  description: string | null;
  merchantName: string;
  merchantAddress: string | null;
  startsAt: Date | null;
  endsAt: Date | null;
  active: boolean;
}

export const offerConfigured = () => dbConfigured() && UUID.test(OFFER_ID);

const date = (v: unknown) => (typeof v === 'string' && v ? new Date(v) : null);

export async function dropOffer(): Promise<DropOffer | null> {
  if (!offerConfigured()) return null;
  const rows = await rpc<Record<string, unknown>[]>('drop_offer', { p_offer: OFFER_ID }, 60);
  const r = rows?.[0];
  if (!r) throw new Error(`DROP_OFFER_ID ${OFFER_ID} is not a restaurant offer.`);
  return {
    id: String(r.id),
    title: String(r.title ?? '').trim(),
    description: (r.description as string | null) ?? null,
    merchantName: String(r.merchant_name ?? '').trim(),
    merchantAddress: (r.merchant_address as string | null) ?? null,
    startsAt: date(r.start_at),
    endsAt: date(r.end_at),
    active: r.is_active !== false,
  };
}

// The coupon code the merchant gives the guest at the table. Exact match, case-sensitive.
// Temporary: the partner dashboard will generate these per offer; until then every venue uses this one.
export const MERCHANT_COUPON = 'Launchdeal';
export const COUPON_MAX = 32;

export const cleanCoupon = (v: unknown) => String(v ?? '').trim().slice(0, COUPON_MAX);

export function checkCoupon(coupon: string): 'ok' | 'wrong' {
  return coupon === MERCHANT_COUPON ? 'ok' : 'wrong';
}

export function offerLive(o: DropOffer | null, now = Date.now()): boolean {
  if (!o) return true;
  if (!o.active) return false;
  if (o.startsAt && o.startsAt.getTime() > now) return false;
  return !(o.endsAt && o.endsAt.getTime() < now);
}

export const dropKey = () => (UUID.test(OFFER_ID) ? OFFER_ID : 'drop-01');
