// MOCK BACKEND. It reproduces the clickable prototype so the page works end to end without services.
// Replace each function with the real implementation (SMS provider, database, payment provider).
// State lives in memory: it resets on every server restart and is not shared between serverless instances.
import 'server-only';
import type {
  CodeCheckResponse, CodeRedeemResponse, CodeStatusBody, CodeStatusResponse, MerchantInterestBody, MerchantInterestResponse,
  OtpRequestBody, OtpRequestResponse, OtpVerifyBody, OtpVerifyResponse, PinRedeemBody, PinRedeemResponse,
} from '@/lib/api-types';
import { DROP } from '@/lib/drop';
import { muMobileError } from '@/lib/phone';
import { checkCoupon, cleanCoupon } from './offer';

const SAMPLE_CODE_DIGITS = '482917';
const ALREADY_USED_SAMPLE = '111111';
const redeemed = new Map<string, string>(); // digits -> ISO time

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
  if (b.mode === 'list') return { ok: true, outcome: 'listed' };
  return { ok: true, outcome: 'code', code: `${DROP.codePrefix} 482 917`, validUntil: null, memberNo: null, redeemedAt: redeemed.get(SAMPLE_CODE_DIGITS) ?? null };
}

export async function redeemWithPin(b: PinRedeemBody): Promise<PinRedeemResponse> {
  await wait(300);
  const digits = String(b.code ?? '').replace(/\D/g, '').slice(-6);
  const coupon = cleanCoupon(b.pin);
  if (muMobileError(b.phone) || !coupon) return { ok: false, error: 'invalid' };
  if (digits !== SAMPLE_CODE_DIGITS) return { ok: false, error: 'not_found' };
  if (checkCoupon(coupon) === 'wrong') return { ok: false, error: 'wrong_pin', triesLeft: 4 };
  if (redeemed.has(digits)) return { ok: false, error: 'used' };
  const at = new Date().toISOString();
  redeemed.set(digits, at);
  return { ok: true, at };
}

export async function codeStatus(b: CodeStatusBody): Promise<CodeStatusResponse> {
  await wait(80);
  const digits = String(b.code ?? '').replace(/\D/g, '').slice(-6);
  if (muMobileError(b.phone)) return { status: 'notfound', usedAt: null };
  const r = await checkCode(digits);
  return { status: r.status, usedAt: r.usedAt };
}

/** Real version: look the code up for this venue's drop; staff never see the guest's full number. */
export async function checkCode(digits: string): Promise<CodeCheckResponse> {
  await wait(120);
  if (digits === SAMPLE_CODE_DIGITS) {
    const at = redeemed.get(digits);
    return at ? { status: 'used', usedAt: at } : { status: 'valid', usedAt: null };
  }
  if (digits === ALREADY_USED_SAMPLE) return { status: 'used', usedAt: new Date(Date.now() - 47 * 60000).toISOString() };
  return { status: 'notfound', usedAt: null };
}

/** Real version: mark the code used (server timestamp) so the guest's screen flips to "Used". */
export async function redeemCode(digits: string): Promise<CodeRedeemResponse> {
  await wait(150);
  if (digits !== SAMPLE_CODE_DIGITS || redeemed.has(digits)) return { ok: false, error: 'not_valid' };
  const at = new Date().toISOString();
  redeemed.set(digits, at);
  return { ok: true, at };
}

/** Real version: allow undo for 60 seconds after a redemption. */
export async function undoRedeem(digits: string): Promise<CodeRedeemResponse> {
  await wait(100);
  redeemed.delete(digits);
  return { ok: true, at: new Date().toISOString() };
}

/** Real version: store the lead and notify the partnerships team (email, CRM). */
export async function merchantInterest(b: MerchantInterestBody): Promise<MerchantInterestResponse> {
  await wait(400);
  if (b.business.length < 2 || b.name.length < 2 || muMobileError(b.phone)) return { ok: false, error: 'invalid' };
  return { ok: true };
}
