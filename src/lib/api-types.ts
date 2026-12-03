// Request and response shapes of the page's API routes (src/app/api/**).
// The route handlers currently run a MOCK backend (src/server/mock-backend.ts) that reproduces the
// prototype's behaviour. Keep these contracts and replace the mock with real services.

export type DropMode = 'claim' | 'list';

/** POST /api/drops/otp/request */
export interface OtpRequestBody {
  /** 8 digits, Mauritius mobile, without +230 (e.g. "52512345"). */
  phone: string;
  /** The consent box was ticked; the server records the exact wording version shown. */
  consent: boolean;
  consentVersion: string;
  /** claim = redeem the live drop; list = sold out / ended, join for the next drop. */
  mode: DropMode;
}
export type OtpRequestResponse =
  | { ok: true; resendAfterSec: number; expiresInSec: number }
  | { ok: false; error: 'invalid_phone' | 'consent_required' | 'rate_limited' | 'send_failed'; retryAfterSec?: number };

/** POST /api/drops/otp/verify */
export interface OtpVerifyBody {
  phone: string;
  otp: string;
  mode: DropMode;
}
export type OtpVerifyResponse =
  | { ok: true; outcome: 'code'; code: string; validUntil: string | null; memberNo: number | null }
  | { ok: true; outcome: 'listed' }
  | { ok: false; error: 'wrong_code'; triesLeft: number }
  | { ok: false; error: 'expired' | 'locked' | 'server_error' };

/** POST /api/merchant/codes/check  (staff screen; protect with venue auth in production) */
export interface CodeCheckBody {
  /** The 6 digits after the COCO prefix. */
  digits: string;
}
export type CodeStatus = 'valid' | 'used' | 'notfound' | 'expired';
export type CodeCheckResponse = { status: CodeStatus; usedAt: string | null };

/** POST /api/merchant/codes/redeem and /api/merchant/codes/undo */
export interface CodeRedeemBody {
  digits: string;
}
export type CodeRedeemResponse = { ok: true; at: string } | { ok: false; error: 'not_valid' };

/** POST /api/merchant/interest */
export interface MerchantInterestBody {
  business: string;
  name: string;
  phone: string;
  type: string | null;
  town: string;
}
export type MerchantInterestResponse = { ok: true } | { ok: false; error: 'invalid' | 'server_error' };

/** POST /api/membership/checkout */
export type Tier = 'starter' | 'plus' | 'black';
export interface CheckoutBody {
  tier: Tier;
  method: '1' | '2' | '3';
}
export type CheckoutResponse =
  | { ok: true; orderId: string; redirectUrl: string | null }
  | { ok: false; error: 'invalid' | 'payment_failed' };
