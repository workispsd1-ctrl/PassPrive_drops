// MOCK BACKEND. It reproduces the clickable prototype so the page works end to end without services.
// Replace each function with the real implementation (SMS provider, database, payment provider).
// State lives in memory: it resets on every server restart and is not shared between serverless instances.
import 'server-only';
import type {
  CodeCheckResponse, CodeRedeemResponse, MerchantInterestBody, MerchantInterestResponse,
  ClaimBody, ClaimResponse,
} from '@/lib/api-types';
import { DROP } from '@/lib/drop';
import { muMobileError } from '@/lib/phone';

const SAMPLE_CODE_DIGITS = '482917';
const ALREADY_USED_SAMPLE = '111111';
const redeemed = new Map<string, string>(); // digits -> ISO time

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Number + consent -> the sample promo code (or the list in "list" mode). */
export async function claim(b: ClaimBody): Promise<ClaimResponse> {
  await wait(450);
  if (muMobileError(b.phone)) return { ok: false, error: 'invalid_phone' };
  if (!b.consent) return { ok: false, error: 'consent_required' };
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
