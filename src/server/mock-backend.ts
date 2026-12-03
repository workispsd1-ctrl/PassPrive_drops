// MOCK BACKEND. It reproduces the clickable prototype so the page works end to end without services.
// Replace each function with the real implementation (SMS provider, database, payment provider).
// State lives in memory: it resets on every server restart and is not shared between serverless instances.
import 'server-only';
import type {
  CheckoutBody, CheckoutResponse, CodeCheckResponse, CodeRedeemResponse, MerchantInterestBody, MerchantInterestResponse,
  OtpRequestBody, OtpRequestResponse, OtpVerifyBody, OtpVerifyResponse,
} from '@/lib/api-types';
import { DROP } from '@/lib/drop';
import { muMobileError } from '@/lib/phone';

const SAMPLE_CODE_DIGITS = '482917';
const ALREADY_USED_SAMPLE = '111111';
const redeemed = new Map<string, string>(); // digits -> ISO time

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Real version: rate-limit (3 sends per number per 15 min, 5 per day), store the consent record
 * (number, wording version, timestamp), generate a 6-digit OTP valid 5 minutes, send it by SMS:
 * "482917 is your PassPrive code. Valid for 5 minutes. Never share it.\n\n@<domain> #482917"
 */
export async function requestOtp(b: OtpRequestBody): Promise<OtpRequestResponse> {
  await wait(350);
  if (muMobileError(b.phone)) return { ok: false, error: 'invalid_phone' };
  if (!b.consent) return { ok: false, error: 'consent_required' };
  return { ok: true, resendAfterSec: 30, expiresInSec: 300 };
}

/**
 * Real version: check the OTP (5 tries, then a 15-minute lock), create or find the early member,
 * then for mode "claim" issue (or return the existing) promo code for this number, while stock lasts,
 * and text it: "PassPrive: your CocoChill code is COCO 482 917. Free mocktail with every plate. Valid to <date>. Show it to staff."
 * Codes: prefix + 6 digits, the last one a check digit (Luhn), digits only.
 */
export async function verifyOtp(b: OtpVerifyBody): Promise<OtpVerifyResponse> {
  await wait(550);
  if (!/^\d{6}$/.test(b.otp)) return { ok: false, error: 'wrong_code', triesLeft: 4 };
  if (b.mode === 'list') return { ok: true, outcome: 'listed' };
  return { ok: true, outcome: 'code', code: `${DROP.codePrefix} 482 917`, validUntil: null, memberNo: null };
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

/**
 * Real version: create the order and a payment session with the provider (MCB Juice, my.t money,
 * cards...) and return its redirect URL; confirm the payment by webhook before issuing the membership.
 */
export async function checkout(b: CheckoutBody): Promise<CheckoutResponse> {
  await wait(900);
  if (!['starter', 'plus', 'black'].includes(b.tier)) return { ok: false, error: 'invalid' };
  return { ok: true, orderId: `MOCK-${Date.now().toString(36).toUpperCase()}`, redirectUrl: null };
}
