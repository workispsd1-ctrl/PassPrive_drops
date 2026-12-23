// The drop page's backend: early members, promo codes and redemptions in the Google Sheet.
// Set DROPS_MOCK=1 to run against the in-memory mock instead (e2e tests, offline design work).
import 'server-only';
import { cookies } from 'next/headers';
import type {
  CodeStatusBody, CodeStatusResponse, DropInfo, DropMode, DropRegisterBody, DropRegisterResponse, MerchantInterestBody, MerchantInterestResponse,
  OtpRequestBody, OtpRequestResponse, OtpVerifyBody, OtpVerifyResponse, PinRedeemBody, PinRedeemResponse,
} from '@/lib/api-types';
import { DROP } from '@/lib/drop';
import { muMobileError, normaliseMuMobile } from '@/lib/phone';
import * as mock from './mock-backend';
import { ApiError, classifyOtpError, registerPhone, sendOtp, sessionFromResult, userFromSession, verifyOtp, type Session } from './passprive-api';
import { cleanCoupon, dropOffer, isPin, offerLive, type DropOffer } from './offer';
import { sendLeadToSheet } from './leads-sheet';
import { addLead, codeStatusAt, dropSettings, endOf, isValidCodeDigits, issuedCount, pinRedeem, recordVerifiedMember } from './store';

export const useMock = process.env.DROPS_MOCK === '1';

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

  let r: Awaited<ReturnType<typeof verifyOtp>>;
  try {
    r = await verifyOtp(phone, otp);
  } catch (e) {
    const c = classifyOtpError(msg(e));
    if (c.kind === 'incorrect') return { ok: false, error: 'wrong_code', triesLeft: c.triesLeft ?? 0 };
    if (c.kind === 'expired') return { ok: false, error: 'expired' };
    if (c.kind === 'locked' || c.kind === 'blocked') return { ok: false, error: 'locked' };
    console.error('[drops/otp/verify]', msg(e));
    return { ok: false, error: 'server_error' };
  }

  // Already a PassPrivé account: link the drop to it. New number: create the account on the next step.
  try {
    if (!r.registered) {
      if (!r.signup_token) return { ok: false, error: 'server_error' };
      await saveSignup({ token: r.signup_token, mode: b.mode === 'list' ? 'list' : 'claim', consentVersion: b.consentVersion || DROP.consentVersion });
      return { ok: true, outcome: 'details' };
    }
    let userId: string | null = null;
    try {
      const session = await sessionFromResult(r);
      if (session) userId = (await userFromSession(session)).id;
    } catch (e) {
      // The code is still issued; the member row is linked to the account on their next verification.
      console.error('[drops/otp/verify] account', msg(e));
    }
    return await issue(phone, b.mode === 'list' ? 'list' : 'claim', b.consentVersion || DROP.consentVersion, userId);
  } catch (e) {
    console.error('[drops/otp/verify] issue', msg(e));
    return { ok: false, error: 'server_error' };
  }
}

/** Record the verified member (with their account) and hand out their code, as the SMS step always did. */
async function issue(phone: string, mode: DropMode, consentVersion: string, userId: string | null) {
  const w = await dropWindow();
  const { digits, redeemedAt } = await recordVerifiedMember(phone, mode, consentVersion, w.live, userId);
  if (!digits) return { ok: true as const, outcome: 'listed' as const };
  return {
    ok: true as const,
    outcome: 'code' as const,
    code: `${DROP.codePrefix} ${digits.slice(0, 3)} ${digits.slice(3)}`,
    validUntil: w.end?.toISOString() ?? null,
    memberNo: null,
    redeemedAt,
  };
}

// ---------------- New numbers: create the PassPrivé account ----------------

// The backend's signup token (signed, bound to the verified phone), kept out of the page's scripts.
const SIGNUP_COOKIE = 'pp_drop_signup';
type Signup = { token: string; mode: DropMode; consentVersion: string };

async function saveSignup(s: Signup) {
  (await cookies()).set(SIGNUP_COOKIE, JSON.stringify(s), {
    httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/api/drops', maxAge: 900,
  });
}

async function readSignup(): Promise<Signup | null> {
  const raw = (await cookies()).get(SIGNUP_COOKIE)?.value;
  if (!raw) return null;
  try {
    const s = JSON.parse(raw) as Signup;
    return typeof s.token === 'string' && s.token ? { token: s.token, mode: s.mode === 'list' ? 'list' : 'claim', consentVersion: String(s.consentVersion || DROP.consentVersion) } : null;
  } catch {
    return null;
  }
}

export async function registerDropMember(b: DropRegisterBody): Promise<DropRegisterResponse> {
  if (useMock) return mock.registerDrop(b);
  const name = String(b.fullName ?? '').trim().replace(/\s+/g, ' ').slice(0, 80);
  const email = String(b.email ?? '').trim().toLowerCase().slice(0, 120);
  if (name.length < 2) return { ok: false, error: 'invalid_name' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: 'invalid_email' };
  const signup = await readSignup();
  if (!signup) return { ok: false, error: 'expired' };

  let session: Session | null;
  try {
    session = await sessionFromResult(await registerPhone(signup.token, name, email));
  } catch (e) {
    const m = msg(e);
    if (/email is already in use/i.test(m)) return { ok: false, error: 'email_taken' };
    if (/full name/i.test(m)) return { ok: false, error: 'invalid_name' };
    if (/valid email/i.test(m)) return { ok: false, error: 'invalid_email' };
    if (/expired|already has an account/i.test(m)) {
      (await cookies()).delete({ name: SIGNUP_COOKIE, path: '/api/drops' });
      return { ok: false, error: 'expired' };
    }
    console.error('[drops/register]', m);
    return { ok: false, error: 'server_error' };
  }

  try {
    if (!session) throw new Error('no session after register');
    // The number comes from the new account (it was bound to the signed token), never from the browser.
    const user = await userFromSession(session);
    const local = user.phone?.startsWith('+230') ? user.phone.slice(4) : '';
    if (muMobileError(local)) throw new Error('account has no Mauritian mobile');
    (await cookies()).delete({ name: SIGNUP_COOKIE, path: '/api/drops' });
    return await issue(local, signup.mode, signup.consentVersion, user.id);
  } catch (e) {
    console.error('[drops/register] issue', msg(e));
    return { ok: false, error: 'server_error' };
  }
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function redeemWithPin(b: PinRedeemBody): Promise<PinRedeemResponse> {
  if (useMock) return mock.redeemWithPin(b);
  const phone = normaliseMuMobile(String(b.phone ?? ''));
  const digits = String(b.code ?? '').replace(/\D/g, '').slice(-6);
  const pin = cleanCoupon(b.pin);
  const restaurantId = String(b.restaurantId ?? '');
  if (muMobileError(phone) || !isValidCodeDigits(digits) || !UUID.test(restaurantId)) return { ok: false, error: 'invalid' };
  if (!isPin(pin)) return { ok: false, error: 'wrong_pin', triesLeft: PIN_TRIES };

  try {
    const w = await dropWindow();
    if (w.end && w.end.getTime() < Date.now()) return { ok: false, error: 'expired' };
    const r = await pinRedeem(digits, `+230${phone}`, restaurantId, pin, PIN_TRIES);
    switch (r.result) {
      case 'ok': return { ok: true, at: r.at ?? new Date().toISOString() };
      case 'wrong': return r.triesLeft > 0 ? { ok: false, error: 'wrong_pin', triesLeft: r.triesLeft } : { ok: false, error: 'locked' };
      case 'used': return { ok: false, error: 'used' };
      case 'locked': return { ok: false, error: 'locked' };
      case 'not_found': return { ok: false, error: 'not_found' };
      case 'not_partner': return { ok: false, error: 'not_partner' };
      default: return { ok: false, error: 'not_enabled' };
    }
  } catch (e) {
    console.error('[drops/redeem-pin]', msg(e));
    return { ok: false, error: 'server_error' };
  }
}

export async function codeStatus(b: CodeStatusBody): Promise<CodeStatusResponse> {
  if (useMock) return mock.codeStatus(b);
  const phone = normaliseMuMobile(String(b.phone ?? ''));
  const digits = String(b.code ?? '').replace(/\D/g, '').slice(-6);
  const restaurantId = String(b.restaurantId ?? '');
  if (muMobileError(phone) || !isValidCodeDigits(digits) || !UUID.test(restaurantId)) return { status: 'notfound', usedAt: null };
  try {
    const m = await codeStatusAt(digits, `+230${phone}`, restaurantId);
    if (!m.found) return { status: 'notfound', usedAt: null };
    if (m.redeemedAt) return { status: 'used', usedAt: m.redeemedAt };
    const { end } = await dropWindow();
    if (end && end.getTime() < Date.now()) return { status: 'expired', usedAt: null };
    return { status: 'valid', usedAt: null };
  } catch (e) {
    console.error('[drops/status]', msg(e));
    return { status: 'error', usedAt: null };
  }
}

export async function merchantInterest(b: MerchantInterestBody): Promise<MerchantInterestResponse> {
  if (useMock) return mock.merchantInterest(b);
  const business = String(b.business ?? '').trim();
  const name = String(b.name ?? '').trim();
  const phone = String(b.phone ?? '').replace(/\D/g, '');
  if (business.length < 2 || name.length < 2 || muMobileError(phone)) return { ok: false, error: 'invalid' };
  try {
    const lead = { business, name, phone, type: b.type, town: String(b.town ?? '').trim() };
    await addLead(lead);
    // The database row is the record; the sheet is the team's working copy, so a sheet failure is only logged.
    await sendLeadToSheet(lead);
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

export { ApiError };
