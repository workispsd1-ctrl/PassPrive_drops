// MOCK BACKEND. It reproduces the clickable prototype so the page works end to end without services.
// Replace each function with the real implementation (SMS provider, database, payment provider).
// State lives in memory: it resets on every server restart and is not shared between serverless instances.
import 'server-only';
import type {
  CodeStatusBody, CodeStatusResponse, MerchantInterestBody, MerchantInterestResponse,
  DropRegisterBody, DropRegisterResponse, OtpRequestBody, OtpRequestResponse, OtpVerifyBody, OtpVerifyResponse, PinRedeemBody, PinRedeemResponse,
} from '@/lib/api-types';
import { DROP } from '@/lib/drop';
import { muMobileError, normaliseMuMobile } from '@/lib/phone';
import { cleanCoupon } from './offer';

/** The sample venue PIN for offline design work. */
const MOCK_PIN = '1234';

const SAMPLE_CODE_DIGITS = '482917';
const redeemed = new Map<string, string>(); // `${phone}:${digits}:${restaurantId}:${day}` -> ISO time (one deal per restaurant per day)
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Indian/Mauritius' }).format(new Date());

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function requestOtp(b: OtpRequestBody): Promise<OtpRequestResponse> {
  await wait(350);
  if (muMobileError(b.phone)) return { ok: false, error: 'invalid_phone' };
  if (!b.consent) return { ok: false, error: 'consent_required' };
  return { ok: true, resendAfterSec: 30, expiresInSec: 300 };
}

export async function verifyOtp(b: OtpVerifyBody): Promise<OtpVerifyResponse> {
  await wait(550);
  if (muMobileError(b.phone)) return { ok: false, error: 'invalid_phone' };
  if (!b.consent) return { ok: false, error: 'consent_required' };
  if (!/^\d{6}$/.test(b.otp) || b.otp === '000000') return { ok: false, error: 'wrong_code', triesLeft: 4 };
  if (b.otp === '111111') return { ok: true, outcome: 'details' };
  if (b.mode === 'list') return { ok: true, outcome: 'listed' };
  return { ok: true, outcome: 'code', code: `${DROP.codePrefix} 482 917`, validUntil: null, memberNo: null, redeemedAt: null };
}

/** Mock: OTP "111111" plays a new number (asks for name and email first). */
export async function registerDrop(b: DropRegisterBody): Promise<DropRegisterResponse> {
  await wait(450);
  if (String(b.fullName ?? '').trim().length < 2) return { ok: false, error: 'invalid_name' };
  if (!/^\S+@\S+\.\S+$/.test(String(b.email ?? ''))) return { ok: false, error: 'invalid_email' };
  return { ok: true, outcome: 'code', code: `${DROP.codePrefix} 482 917`, validUntil: null, memberNo: null, redeemedAt: null };
}

export async function redeemWithPin(b: PinRedeemBody): Promise<PinRedeemResponse> {
  await wait(300);
  const digits = String(b.code ?? '').replace(/\D/g, '').slice(-6);
  const coupon = cleanCoupon(b.pin);
  if (muMobileError(b.phone) || !coupon) return { ok: false, error: 'invalid' };
  if (digits !== SAMPLE_CODE_DIGITS) return { ok: false, error: 'not_found' };
  if (coupon !== MOCK_PIN) return { ok: false, error: 'wrong_pin', triesLeft: 4 };
  const key = `${normaliseMuMobile(b.phone)}:${digits}:${b.restaurantId}:${today()}`;
  if (redeemed.has(key)) return { ok: false, error: 'used' };
  const at = new Date().toISOString();
  redeemed.set(key, at);
  return { ok: true, at };
}

export async function codeStatus(b: CodeStatusBody): Promise<CodeStatusResponse> {
  await wait(80);
  const digits = String(b.code ?? '').replace(/\D/g, '').slice(-6);
  if (muMobileError(b.phone)) return { status: 'notfound', usedAt: null };
  if (digits !== SAMPLE_CODE_DIGITS) return { status: 'notfound', usedAt: null };
  const at = redeemed.get(`${normaliseMuMobile(b.phone)}:${digits}:${b.restaurantId}:${today()}`);
  return at ? { status: 'used', usedAt: at } : { status: 'valid', usedAt: null };
}

/** Real version: store the lead and notify the partnerships team (email, CRM). */
export async function merchantInterest(b: MerchantInterestBody): Promise<MerchantInterestResponse> {
  await wait(400);
  if (b.business.length < 2 || b.name.length < 2 || muMobileError(b.phone)) return { ok: false, error: 'invalid' };
  return { ok: true };
}
