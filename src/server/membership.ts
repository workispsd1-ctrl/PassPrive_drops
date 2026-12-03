// Founding-membership checkout: sign in with the PassPrivé account (SMS code, same as the app),
// then pay through iVeri exactly as passprive.com does (payment_context MEMBERSHIP).
// The member's Supabase session is kept in an httpOnly cookie, never exposed to the page's scripts.
import 'server-only';
import { cookies } from 'next/headers';
import type { CheckoutResponse, ConfirmBody, ConfirmResponse, PlansResponse, Tier } from '@/lib/api-types';
import { maskMuMobile, muMobileError, normaliseMuMobile } from '@/lib/phone';
import { SITE_URL } from '@/lib/drop';
import {
  classifyOtpError, classifyPayment, iveriActivate, iveriInitiate, iveriVerify, refreshSession, registerPhone,
  resolveGatewayUrl, resolveMerchantTrace, resolveSessionId, sendOtp, sessionFromResult, verifyOtp, yearlyPlans,
  type Plan, type Session,
} from './passprive-api';
import { addOrder, setOrderStatus } from './store';
import { sheetsConfigured } from './google-sheets';

const COOKIE = 'pp_member';
const msg = (e: unknown) => (e instanceof Error ? e.message : String(e));

/** Drop-page tier -> the app's plan (subscription.product_id). Starter has no plan in the app yet. */
const PRODUCT: Record<Tier, string | undefined> = {
  starter: process.env.STARTER_PRODUCT_ID || undefined,
  plus: 'BasePlan_1',
  black: 'black_tier',
};

async function planFor(tier: Tier): Promise<Plan | null> {
  const product = PRODUCT[tier];
  if (!product) return null;
  return (await yearlyPlans()).find((p) => p.product_id === product && Number(p.amount) > 0) ?? null;
}

export async function plans(): Promise<PlansResponse> {
  try {
    const all = await yearlyPlans();
    const pick = (t: Tier) => {
      const p = PRODUCT[t] ? all.find((x) => x.product_id === PRODUCT[t] && Number(x.amount) > 0) : undefined;
      return p ? { now: Number(p.amount), was: Number(p.original_amount) > Number(p.amount) ? Number(p.original_amount) : null } : null;
    };
    return { ok: true, tiers: { starter: pick('starter'), plus: pick('plus'), black: pick('black') } };
  } catch (e) {
    console.error('[membership/plans]', msg(e));
    return { ok: false };
  }
}

// ---------------- Session cookie ----------------

type Stored = Session & { phone: string };

async function saveSession(s: Session, phone: string) {
  (await cookies()).set(COOKIE, JSON.stringify({ ...s, phone } satisfies Stored), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
}

/** The signed-in member's session, refreshed when it is about to expire. */
async function currentSession(): Promise<Stored | null> {
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw) return null;
  let s: Stored;
  try {
    s = JSON.parse(raw) as Stored;
  } catch {
    return null;
  }
  if (s.expires_at - 120 > Date.now() / 1000) return s;
  try {
    const fresh = await refreshSession(s.refresh_token);
    await saveSession(fresh, s.phone);
    return { ...fresh, phone: s.phone };
  } catch {
    (await cookies()).delete(COOKIE);
    return null;
  }
}

export async function me() {
  const s = await currentSession();
  return { signedIn: !!s, masked: s ? maskMuMobile(s.phone) : null };
}

export async function signOut() {
  (await cookies()).delete(COOKIE);
}

// ---------------- Sign in with an SMS code ----------------

const OTP_TEXT: Record<string, string> = {
  incorrect: 'That code is not right. Check the SMS and try again.',
  expired: 'This code has expired. Request a new one.',
  locked: 'Too many incorrect attempts. Request a new code.',
  blocked: 'Too many codes requested. Please try again in an hour.',
  phone: 'Enter a valid Mauritian mobile number.',
  send: "We couldn't send the SMS. Please try again.",
  network: 'No connection. Check your internet and try again.',
  unknown: 'Something went wrong. Please try again.',
};

export async function requestCode(rawPhone: string) {
  const phone = normaliseMuMobile(rawPhone);
  if (muMobileError(phone)) return { ok: false as const, error: OTP_TEXT.phone };
  try {
    await sendOtp(phone);
    return { ok: true as const };
  } catch (e) {
    const c = classifyOtpError(msg(e));
    if (c.kind === 'cooldown') return { ok: false as const, error: `Please wait ${c.seconds}s before requesting a new code.`, retryAfterSec: c.seconds };
    return { ok: false as const, error: OTP_TEXT[c.kind] ?? OTP_TEXT.unknown };
  }
}

export async function verifyCode(rawPhone: string, otp: string) {
  const phone = normaliseMuMobile(rawPhone);
  if (muMobileError(phone) || !/^\d{6}$/.test(otp)) return { ok: false as const, error: 'Enter the 6-digit code.' };
  try {
    const r = await verifyOtp(phone, otp);
    const session = await sessionFromResult(r);
    if (session) {
      await saveSession(session, phone);
      return { ok: true as const, needsDetails: false as const };
    }
    if (!r.registered && r.signup_token) {
      // New number: the account is created on the next step. Remember the number for it.
      (await cookies()).set('pp_signup_phone', phone, { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 900 });
      return { ok: true as const, needsDetails: true as const, signupToken: r.signup_token };
    }
    return { ok: false as const, error: 'Could not sign you in. Please try again.' };
  } catch (e) {
    const c = classifyOtpError(msg(e));
    if (c.kind === 'incorrect' && c.triesLeft !== undefined) {
      return { ok: false as const, error: `Incorrect code. ${c.triesLeft} ${c.triesLeft === 1 ? 'attempt' : 'attempts'} left.` };
    }
    return { ok: false as const, error: OTP_TEXT[c.kind] ?? msg(e) };
  }
}

export async function register(signupToken: string, fullName: string, email: string) {
  const name = String(fullName ?? '').trim();
  const mail = String(email ?? '').trim().toLowerCase();
  if (!signupToken) return { ok: false as const, error: 'Your verification has expired. Please verify your number again.' };
  if (name.length < 2) return { ok: false as const, error: 'Enter your full name.' };
  if (!/^\S+@\S+\.\S+$/.test(mail)) return { ok: false as const, error: 'Enter a valid email address.' };
  try {
    const r = await registerPhone(signupToken, name, mail);
    const session = await sessionFromResult(r);
    if (!session) return { ok: false as const, error: 'Could not sign you in. Please try again.' };
    const store = await cookies();
    await saveSession(session, store.get('pp_signup_phone')?.value ?? '');
    store.delete('pp_signup_phone');
    return { ok: true as const };
  } catch (e) {
    return { ok: false as const, error: msg(e) };
  }
}

// ---------------- iVeri payment ----------------

export async function startCheckout(tier: Tier): Promise<CheckoutResponse> {
  const s = await currentSession();
  if (!s) return { ok: false, error: 'Please verify your number first.', signIn: true };
  let plan: Plan | null;
  try {
    plan = await planFor(tier);
  } catch (e) {
    console.error('[checkout] plans', msg(e));
    return { ok: false, error: 'Could not load the membership price. Please try again.' };
  }
  if (!plan) return { ok: false, error: 'This membership cannot be bought online yet.' };

  try {
    const data = await iveriInitiate(s, plan, `${SITE_URL}/membership/checkout/return`);
    const sessionId = resolveSessionId(data);
    if (!sessionId) return { ok: false, error: 'No payment session returned. Please try again.' };
    const merchantTrace = resolveMerchantTrace(data);
    const g = data.gateway as { url?: string; fields?: Record<string, string> } | undefined;
    const gateway = g?.url && g.fields && typeof g.fields === 'object' ? { url: g.url, fields: g.fields } : null;
    const redirectUrl = gateway ? null : resolveGatewayUrl(data) || null;
    if (!gateway && !redirectUrl) return { ok: false, error: 'No payment page returned by the gateway. Please try again.' };

    if (sheetsConfigured()) {
      await addOrder({ session_id: sessionId, merchant_trace: merchantTrace, tier, plan_id: plan.id, amount_mur: plan.amount, phone: s.phone ? `+230${s.phone}` : '', status: 'started' })
        .catch((e) => console.error('[checkout] sheet', msg(e)));
    }
    return { ok: true, orderId: sessionId, merchantTrace, redirectUrl, gateway };
  } catch (e) {
    console.error('[checkout] initiate', msg(e));
    if (/log in|unauthori[sz]ed|jwt|token/i.test(msg(e))) {
      await signOut();
      return { ok: false, error: 'Your session has expired. Please verify your number again.', signIn: true };
    }
    return { ok: false, error: msg(e) || 'Payment could not be started. Please try again.' };
  }
}

const TIERS: Tier[] = ['starter', 'plus', 'black'];

export async function confirmPayment(b: ConfirmBody): Promise<ConfirmResponse> {
  const s = await currentSession();
  if (!s) return { ok: false, error: 'Your session has expired. If you were charged, your membership will still be activated: contact support with your order number.' };
  if (!b.sessionId) return { ok: false, error: 'Payment session not found.' };

  let outcome: 'success' | 'pending' | 'failure';
  let data: Record<string, unknown>;
  try {
    data = await iveriVerify(s, { session_id: b.sessionId, merchant_trace: b.merchantTrace || undefined, status: b.status || undefined });
    outcome = classifyPayment(data);
  } catch (e) {
    return { ok: false, error: msg(e) || 'Could not verify the payment. Please contact support.' };
  }

  const record = (status: string) =>
    sheetsConfigured() ? setOrderStatus(b.sessionId, status).catch((e) => (console.error('[confirm] sheet', msg(e)), null)) : Promise.resolve(null);

  if (outcome === 'pending') {
    await record('pending');
    return { ok: true, outcome, message: 'Your bank is still processing this payment. Your membership is activated as soon as it is confirmed.' };
  }
  if (outcome === 'failure') {
    await record('failed');
    return { ok: true, outcome, message: String(data.message ?? data.error ?? 'The payment was not successful. You have not been charged.') };
  }

  try {
    await iveriActivate(s, b.sessionId);
  } catch (e) {
    await record('paid, activation failed');
    return { ok: false, error: `Payment received, but the membership could not be activated (${msg(e)}). Contact support with order ${b.sessionId}.` };
  }
  const row = await record('paid');
  const tier = TIERS.find((t) => t === row?.tier) ?? null;
  return { ok: true, outcome: 'success', tier, orderId: b.sessionId, masked: s.phone ? maskMuMobile(s.phone) : null };
}
