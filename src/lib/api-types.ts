// Request and response shapes of the page's API routes (src/app/api/**).
// The route handlers currently run a MOCK backend (src/server/mock-backend.ts) that reproduces the
// prototype's behaviour. Keep these contracts and replace the mock with real services.

export type DropMode = 'claim' | 'list';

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

export interface OtpVerifyBody {
  phone: string;
  otp: string;
  consent: boolean;
  consentVersion: string;
  mode: DropMode;
}
export type OtpVerifyResponse =
  | { ok: true; outcome: 'code'; code: string; validUntil: string | null; memberNo: number | null; redeemedAt: string | null }
  | { ok: true; outcome: 'listed' }
  /** New number: no PassPrivé account yet. Ask for name and email, then POST /api/drops/register. */
  | { ok: true; outcome: 'details' }
  | { ok: false; error: 'wrong_code'; triesLeft: number }
  | { ok: false; error: 'invalid_phone' | 'consent_required' | 'expired' | 'locked' | 'server_error' };

/** POST /api/drops/register: creates the guest's PassPrivé account after a verified SMS code, then issues the code. */
export interface DropRegisterBody {
  fullName: string;
  email: string;
}
export type DropRegisterResponse =
  | { ok: true; outcome: 'code'; code: string; validUntil: string | null; memberNo: number | null; redeemedAt: string | null }
  | { ok: true; outcome: 'listed' }
  | { ok: false; error: 'invalid_name' | 'invalid_email' | 'email_taken' | 'expired' | 'server_error' };

export interface PinRedeemBody {
  phone: string;
  code: string;
  /** The restaurant's PIN, as staff gave it to the guest. */
  pin: string;
  /** The drop the guest picked (restaurant id): the PIN must be that restaurant's. */
  restaurantId: string;
}
export type PinRedeemResponse =
  | { ok: true; at: string }
  | { ok: false; error: 'wrong_pin'; triesLeft: number }
  | { ok: false; error: 'invalid' | 'not_found' | 'used' | 'expired' | 'locked' | 'not_enabled' | 'not_partner' | 'server_error' };

/** POST /api/drops/status: the guest's own code at one restaurant. Unknown, or not this number's code, = notfound.
 * One deal per number per restaurant: "used" means used at this restaurant; the code still works at the others. */
export interface CodeStatusBody {
  phone: string;
  code: string;
  restaurantId: string;
}
export type CodeStatusResponse = { status: 'valid' | 'used' | 'expired' | 'notfound' | 'error'; usedAt: string | null };

/** POST /api/merchant/interest */
export interface MerchantInterestBody {
  business: string;
  name: string;
  phone: string;
  type: string | null;
  town: string;
}
export type MerchantInterestResponse = { ok: true } | { ok: false; error: 'invalid' | 'server_error' };

/** GET /api/drops/info: live drop facts from the Drop tab of the Google Sheet. Null = not set, hide it. */
export interface DropInfo {
  codesTotal: number | null;
  codesLeft: number | null;
  /** Display date, e.g. "31 December". */
  endDate: string | null;
  nextDropDate: string | null;
  maxPerTable: string | null;
  launchWindow: string | null;
  callbackSla: string | null;
  partners: string | null;
  members: number | null;
  dropsLive: string | null;
  /** All codes issued, or the end date has passed: the tile opens on "sold out". */
  closed: boolean;
  merchantName: string | null;
  offerTitle: string | null;
}

// ---------------- Founding membership (paid through iVeri, as on the app and passprive.com) ----------------

export type Tier = 'starter' | 'plus' | 'black';

/** GET /api/membership/plans: prices from the app's subscription table. Null = not sold online. */
export type PlansResponse = { ok: true; tiers: Record<Tier, { now: number; was: number | null } | null> } | { ok: false };

/** GET /api/membership/me */
export type MeResponse = { signedIn: boolean; masked: string | null };

/** POST /api/membership/otp/request */
export interface MemberOtpRequestBody { phone: string }
export type MemberOtpRequestResponse = { ok: true } | { ok: false; error: string; retryAfterSec?: number };

/** POST /api/membership/otp/verify. A new number has no account yet: it needs name and email first. */
export interface MemberOtpVerifyBody { phone: string; otp: string }
export type MemberOtpVerifyResponse = { ok: true; needsDetails: false } | { ok: true; needsDetails: true; signupToken: string } | { ok: false; error: string };

/** POST /api/membership/register */
export interface RegisterBody { signupToken: string; fullName: string; email: string }
export type RegisterResponse = { ok: true } | { ok: false; error: string };

/** POST /api/membership/checkout: starts the iVeri payment. */
export interface CheckoutBody { tier: Tier }
export type CheckoutResponse =
  | { ok: true; orderId: string; merchantTrace: string; redirectUrl: string | null; gateway: { url: string; fields: Record<string, string> } | null }
  | { ok: false; error: string; signIn?: boolean };

/** POST /api/membership/confirm: after iVeri returns, verify the payment and activate the membership. */
export interface ConfirmBody { sessionId: string; merchantTrace: string; status: string }
export type ConfirmResponse =
  | { ok: true; outcome: 'success'; tier: Tier | null; orderId: string; masked: string | null }
  | { ok: true; outcome: 'pending' | 'failure'; message: string }
  | { ok: false; error: string };
