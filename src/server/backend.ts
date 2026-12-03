// The drop page's backend: early members, promo codes and redemptions in the Google Sheet.
// Set DROPS_MOCK=1 to run against the in-memory mock instead (e2e tests, offline design work).
import 'server-only';
import type {
  CodeCheckResponse, CodeRedeemResponse, DropInfo, MerchantInterestBody, MerchantStats, MerchantInterestResponse,
  ClaimBody, ClaimResponse,
} from '@/lib/api-types';
import { DROP } from '@/lib/drop';
import { muMobileError } from '@/lib/phone';
import * as mock from './mock-backend';
import { ApiError } from './passprive-api';
import { addLead, dropSettings, endOf, findByCode, isValidCodeDigits, issuedCount, recordVerifiedMember, redemptionStats, setRedeemed } from './store';

export const useMock = process.env.DROPS_MOCK === '1';

const UNDO_WINDOW_MS = 60_000;
const msg = (e: unknown) => (e instanceof Error ? e.message : String(e));

/** Number + consent: record the early member and issue one promo code per number while stock lasts. */
export async function claim(b: ClaimBody): Promise<ClaimResponse> {
  if (useMock) return mock.claim(b);
  const phone = String(b.phone ?? '').replace(/\D/g, '');
  if (muMobileError(phone)) return { ok: false, error: 'invalid_phone' };
  if (!b.consent) return { ok: false, error: 'consent_required' };
  try {
    const { digits } = await recordVerifiedMember(phone, b.mode === 'list' ? 'list' : 'claim', b.consentVersion || DROP.consentVersion);
    if (!digits) return { ok: true, outcome: 'listed' };
    const s = await dropSettings();
    return {
      ok: true,
      outcome: 'code',
      code: `${DROP.codePrefix} ${digits.slice(0, 3)} ${digits.slice(3)}`,
      validUntil: endOf(s.end_date ?? '')?.toISOString() ?? null,
      memberNo: null,
    };
  } catch (e) {
    console.error('[drops/claim]', msg(e));
    return { ok: false, error: 'server_error' };
  }
}

export async function checkCode(digits: string): Promise<CodeCheckResponse> {
  if (useMock) return mock.checkCode(digits);
  if (!isValidCodeDigits(digits)) return { status: 'notfound', usedAt: null };
  const m = await findByCode(digits);
  if (!m) return { status: 'notfound', usedAt: null };
  if (m.redeemed_at) return { status: 'used', usedAt: m.redeemed_at };
  const end = endOf((await dropSettings()).end_date ?? '');
  if (end && end.getTime() < Date.now()) return { status: 'expired', usedAt: null };
  return { status: 'valid', usedAt: null };
}

export async function redeemCode(digits: string): Promise<CodeRedeemResponse> {
  if (useMock) return mock.redeemCode(digits);
  if ((await checkCode(digits)).status !== 'valid') return { ok: false, error: 'not_valid' };
  const m = (await findByCode(digits))!;
  const at = new Date().toISOString();
  await setRedeemed(m, at);
  return { ok: true, at };
}

export async function undoRedeem(digits: string): Promise<CodeRedeemResponse> {
  if (useMock) return mock.undoRedeem(digits);
  const m = await findByCode(digits);
  if (!m?.redeemed_at || Date.now() - new Date(m.redeemed_at).getTime() > UNDO_WINDOW_MS) return { ok: false, error: 'not_valid' };
  await setRedeemed(m, '');
  return { ok: true, at: new Date().toISOString() };
}

export async function merchantInterest(b: MerchantInterestBody): Promise<MerchantInterestResponse> {
  if (useMock) return mock.merchantInterest(b);
  const business = String(b.business ?? '').trim();
  const name = String(b.name ?? '').trim();
  const phone = String(b.phone ?? '').replace(/\D/g, '');
  if (business.length < 2 || name.length < 2 || muMobileError(phone)) return { ok: false, error: 'invalid' };
  try {
    await addLead({ business, name, phone, type: b.type, town: String(b.town ?? '').trim() });
    return { ok: true };
  } catch (e) {
    console.error('[merchant/interest]', msg(e));
    return { ok: false, error: 'server_error' };
  }
}

const EMPTY_INFO: DropInfo = {
  codesTotal: null, codesLeft: null, endDate: null, nextDropDate: null, maxPerTable: null, launchWindow: null,
  callbackSla: null, partners: null, members: null, dropsLive: null, closed: false,
};

export async function dropInfo(): Promise<DropInfo> {
  if (useMock) return EMPTY_INFO;
  const [s, counts] = await Promise.all([dropSettings(), issuedCount()]);
  const total = Number(s.codes_total) || null;
  const end = endOf(s.end_date ?? '');
  const left = total === null ? null : Math.max(0, total - counts.issued);
  const v = (k: string) => s[k] || null;
  return {
    codesTotal: total,
    codesLeft: left,
    endDate: end ? end.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'Indian/Mauritius' }) : null,
    nextDropDate: v('next_drop_date'),
    maxPerTable: v('max_per_table'),
    launchWindow: v('launch_window'),
    callbackSla: v('callback_sla'),
    partners: v('partners_count'),
    members: counts.members || null,
    dropsLive: v('drops_live'),
    closed: left === 0 || (!!end && end.getTime() < Date.now()),
  };
}

export async function merchantStats(): Promise<MerchantStats | null> {
  if (useMock) return null;
  const [s, r] = await Promise.all([dropSettings(), redemptionStats()]);
  const end = endOf(s.end_date ?? '');
  return {
    ...r,
    codesTotal: Number(s.codes_total) || null,
    endDate: end ? end.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'Indian/Mauritius' }) : null,
  };
}

export { ApiError };
