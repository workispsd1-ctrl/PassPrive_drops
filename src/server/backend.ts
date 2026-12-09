// The drop page's backend: early members, promo codes and redemptions in the Google Sheet.
// Set DROPS_MOCK=1 to run against the in-memory mock instead (e2e tests, offline design work).
import 'server-only';
import type {
  CodeCheckResponse, CodeRedeemResponse, CodeStatusBody, CodeStatusResponse, DropInfo, MerchantInterestBody, MerchantStats, MerchantInterestResponse,
  OtpRequestBody, OtpRequestResponse, OtpVerifyBody, OtpVerifyResponse, PinRedeemBody, PinRedeemResponse,
} from '@/lib/api-types';
import { DROP } from '@/lib/drop';
import { muMobileError, normaliseMuMobile } from '@/lib/phone';
import * as mock from './mock-backend';
import { ApiError, classifyOtpError, sendOtp, verifyOtp } from './passprive-api';
import { checkCoupon, cleanCoupon, dropOffer, offerLive, type DropOffer } from './offer';
import { addLead, dropSettings, endOf, findByCode, isValidCodeDigits, issuedCount, recordVerifiedMember, redemptionStats, setPinFails, setRedeemed } from './store';

export const useMock = process.env.DROPS_MOCK === '1';

const UNDO_WINDOW_MS = 60_000;
const msg = (e: unknown) => (e instanceof Error ? e.message : String(e));

async function safeOffer(): Promise<DropOffer | null> {
  try {
    return await dropOffer();
  } catch (e) {
    console.error('[drops/offer]', msg(e));
    return null;
  }
}

async function dropWindow() {
  const [settings, offer] = await Promise.all([dropSettings(), safeOffer()]);
  const end = offer?.endsAt ?? endOf(settings.end_date ?? '');
  const live = offerLive(offer) && !(end && end.getTime() < Date.now());
  return { settings, offer, end, live };
}

const displayDate = (d: Date | null) =>
  d ? d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'Indian/Mauritius' }) : null;

const RESEND_AFTER_SEC = 30;
const OTP_VALID_SEC = 300;
const PIN_TRIES = 5;

export async function requestDropOtp(b: OtpRequestBody): Promise<OtpRequestResponse> {
  if (useMock) return mock.requestOtp(b);
  const phone = normaliseMuMobile(String(b.phone ?? ''));
  if (muMobileError(phone)) return { ok: false, error: 'invalid_phone' };
  if (!b.consent) return { ok: false, error: 'consent_required' };
  try {
    await sendOtp(phone);
    return { ok: true, resendAfterSec: RESEND_AFTER_SEC, expiresInSec: OTP_VALID_SEC };
  } catch (e) {
    const c = classifyOtpError(msg(e));
    if (c.kind === 'cooldown') return { ok: false, error: 'rate_limited', retryAfterSec: c.seconds };
    if (c.kind === 'blocked') return { ok: false, error: 'rate_limited', retryAfterSec: 3600 };
    if (c.kind === 'phone') return { ok: false, error: 'invalid_phone' };
    console.error('[drops/otp/request]', msg(e));
    return { ok: false, error: 'send_failed' };
  }
}

export async function verifyDropOtp(b: OtpVerifyBody): Promise<OtpVerifyResponse> {
  if (useMock) return mock.verifyOtp(b);
  const phone = normaliseMuMobile(String(b.phone ?? ''));
  const otp = String(b.otp ?? '').replace(/\D/g, '');
  if (muMobileError(phone)) return { ok: false, error: 'invalid_phone' };
  if (!b.consent) return { ok: false, error: 'consent_required' };
  if (otp.length !== 6) return { ok: false, error: 'wrong_code', triesLeft: 0 };

  try {
    await verifyOtp(phone, otp);
  } catch (e) {
    const c = classifyOtpError(msg(e));
    if (c.kind === 'incorrect') return { ok: false, error: 'wrong_code', triesLeft: c.triesLeft ?? 0 };
    if (c.kind === 'expired') return { ok: false, error: 'expired' };
    if (c.kind === 'locked' || c.kind === 'blocked') return { ok: false, error: 'locked' };
    console.error('[drops/otp/verify]', msg(e));
    return { ok: false, error: 'server_error' };
  }

  try {
    const w = await dropWindow();
    const { digits, redeemedAt } = await recordVerifiedMember(phone, b.mode === 'list' ? 'list' : 'claim', b.consentVersion || DROP.consentVersion, w.live);
    if (!digits) return { ok: true, outcome: 'listed' };
    return {
      ok: true,
      outcome: 'code',
      code: `${DROP.codePrefix} ${digits.slice(0, 3)} ${digits.slice(3)}`,
      validUntil: w.end?.toISOString() ?? null,
      memberNo: null,
      redeemedAt,
    };
  } catch (e) {
    console.error('[drops/otp/verify] issue', msg(e));
    return { ok: false, error: 'server_error' };
  }
}

export async function redeemWithPin(b: PinRedeemBody): Promise<PinRedeemResponse> {
  if (useMock) return mock.redeemWithPin(b);
  const phone = normaliseMuMobile(String(b.phone ?? ''));
  const digits = String(b.code ?? '').replace(/\D/g, '').slice(-6);
  const coupon = cleanCoupon(b.pin);
  if (muMobileError(phone) || !isValidCodeDigits(digits) || !coupon) return { ok: false, error: 'invalid' };

  try {
    const w = await dropWindow();

    const m = await findByCode(digits);
    if (!m || m.phone !== `+230${phone}`) return { ok: false, error: 'not_found' };
    if (m.redeemed_at) return { ok: false, error: 'used' };
    const fails = m.pin_fails;
    if (fails >= PIN_TRIES) return { ok: false, error: 'locked' };
    if (w.end && w.end.getTime() < Date.now()) return { ok: false, error: 'expired' };

    if (checkCoupon(coupon) === 'wrong') {
      await setPinFails(m, fails + 1);
      const left = PIN_TRIES - fails - 1;
      return left > 0 ? { ok: false, error: 'wrong_pin', triesLeft: left } : { ok: false, error: 'locked' };
    }

    const at = new Date().toISOString();
    await setRedeemed(m, at, 'pin');
    return { ok: true, at };
  } catch (e) {
    console.error('[drops/redeem-pin]', msg(e));
    return { ok: false, error: 'server_error' };
  }
}

export async function codeStatus(b: CodeStatusBody): Promise<CodeStatusResponse> {
  if (useMock) return mock.codeStatus(b);
  const phone = normaliseMuMobile(String(b.phone ?? ''));
  const digits = String(b.code ?? '').replace(/\D/g, '').slice(-6);
  if (muMobileError(phone) || !isValidCodeDigits(digits)) return { status: 'notfound', usedAt: null };
  try {
    const m = await findByCode(digits);
    if (!m || m.phone !== `+230${phone}`) return { status: 'notfound', usedAt: null };
    if (m.redeemed_at) return { status: 'used', usedAt: m.redeemed_at };
    const { end } = await dropWindow();
    if (end && end.getTime() < Date.now()) return { status: 'expired', usedAt: null };
    return { status: 'valid', usedAt: null };
  } catch (e) {
    console.error('[drops/status]', msg(e));
    return { status: 'error', usedAt: null };
  }
}

export async function checkCode(digits: string): Promise<CodeCheckResponse> {
  if (useMock) return mock.checkCode(digits);
  if (!isValidCodeDigits(digits)) return { status: 'notfound', usedAt: null };
  const m = await findByCode(digits);
  if (!m) return { status: 'notfound', usedAt: null };
  if (m.redeemed_at) return { status: 'used', usedAt: m.redeemed_at };
  const { end } = await dropWindow();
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
  await setRedeemed(m, '', '');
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
  callbackSla: null, partners: null, members: null, dropsLive: null, closed: false, merchantName: null, offerTitle: null,
};

export async function dropInfo(): Promise<DropInfo> {
  if (useMock) return EMPTY_INFO;
  const [{ settings: s, offer, end, live }, counts] = await Promise.all([dropWindow(), issuedCount()]);
  const total = Number(s.codes_total) || null;
  const left = total === null ? null : Math.max(0, total - counts.issued);
  const v = (k: string) => s[k] || null;
  return {
    codesTotal: total,
    codesLeft: left,
    endDate: displayDate(end),
    nextDropDate: v('next_drop_date'),
    maxPerTable: v('max_per_table'),
    launchWindow: v('launch_window'),
    callbackSla: v('callback_sla'),
    partners: v('partners_count'),
    members: counts.members || null,
    dropsLive: v('drops_live'),
    closed: left === 0 || !live,
    merchantName: offer?.merchantName || null,
    offerTitle: offer?.title || null,
  };
}

export async function merchantStats(): Promise<MerchantStats | null> {
  if (useMock) return null;
  const [{ settings: s, end }, r] = await Promise.all([dropWindow(), redemptionStats()]);
  return {
    ...r,
    codesTotal: Number(s.codes_total) || null,
    endDate: displayDate(end),
  };
}

export { ApiError };
