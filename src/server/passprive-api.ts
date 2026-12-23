// The PassPrivé backend: the same SMS OTP and iVeri payment endpoints the app and passprive.com use
// (app: utils/otpApi.js + utils/paymentApi.js; website: src/app/api/auth/otp/*, src/app/api/payments/membership/*).
import 'server-only';

const API = (process.env.PASSPRIVE_API_URL ?? 'https://nxxacdlmcc.execute-api.ap-south-1.amazonaws.com').replace(/\/+$/, '');
const SUPABASE_URL = (process.env.SUPABASE_URL ?? '').replace(/\/+$/, '');
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY ?? '';

export class ApiError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

type Json = Record<string, unknown>;

async function post(url: string, body: unknown, headers: Record<string, string> = {}): Promise<Json> {
  let res: Response;
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...headers },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(15000),
      cache: 'no-store',
    });
  } catch (err) {
    throw new ApiError((err as Error)?.name === 'TimeoutError' ? 'Request timeout' : 'Network request failed', 503);
  }
  const data = ((await res.json().catch(() => null)) ?? {}) as Json;
  if (!res.ok || data.success === false) {
    throw new ApiError(String(data.message ?? data.error ?? data.error_description ?? data.msg ?? `Request failed (${res.status})`), res.ok ? 400 : res.status);
  }
  return data;
}

/** "52512345" -> "+23052512345" (the backend's format). */
export const fullPhone = (local8: string) => `+230${local8}`;

// ---------- SMS one-time code ----------

export const sendOtp = (local8: string) => post(`${API}/api/auth/send-otp`, { phone: fullPhone(local8) });

export interface VerifyResult {
  registered: boolean;
  session?: { access_token?: string; refresh_token?: string };
  session_token?: string;
  signup_token?: string;
}

export const verifyOtp = async (local8: string, code: string) =>
  (await post(`${API}/api/auth/verify-otp`, { phone: fullPhone(local8), code })) as unknown as VerifyResult;

export const registerPhone = async (signupToken: string, fullName: string, email: string) =>
  (await post(`${API}/api/auth/register-phone`, { signup_token: signupToken, full_name: fullName, email })) as unknown as VerifyResult;

export type OtpErrorKind = 'cooldown' | 'incorrect' | 'locked' | 'expired' | 'blocked' | 'phone' | 'send' | 'network' | 'unknown';

/** Backend wording -> a kind (same rules as the app's describeOtpError). */
export function classifyOtpError(raw: string): { kind: OtpErrorKind; seconds?: number; triesLeft?: number } {
  const wait = raw.match(/wait (\d+) seconds/i);
  if (wait) return { kind: 'cooldown', seconds: Number(wait[1]) };
  const left = raw.match(/(\d+) attempts? remaining/i);
  if (left) return { kind: 'incorrect', triesLeft: Number(left[1]) };
  if (/limit exceeded|too many failed/i.test(raw) && !/hourly/i.test(raw)) return { kind: 'locked' };
  if (/expired|no active otp/i.test(raw)) return { kind: 'expired' };
  if (/hourly/i.test(raw)) return { kind: 'blocked' };
  if (/invalid phone/i.test(raw)) return { kind: 'phone' };
  if (/deliver|sms provider/i.test(raw)) return { kind: 'send' };
  if (/invalid|incorrect|wrong/i.test(raw)) return { kind: 'incorrect' };
  if (/network|timeout/i.test(raw)) return { kind: 'network' };
  return { kind: 'unknown' };
}

// ---------- Supabase session (needed for payments) ----------

export interface Session {
  access_token: string;
  refresh_token: string;
  /** Unix seconds. */
  expires_at: number;
}

function supabaseHeaders() {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) throw new ApiError('Sign-in is not configured (SUPABASE_URL, SUPABASE_ANON_KEY).', 500);
  return { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` };
}

function toSession(d: Json): Session {
  const access = String(d.access_token ?? '');
  const refresh = String(d.refresh_token ?? '');
  if (!access || !refresh) throw new ApiError('Could not sign you in. Please try again.', 502);
  const exp = Number(d.expires_at) || Math.floor(Date.now() / 1000) + (Number(d.expires_in) || 3600);
  return { access_token: access, refresh_token: refresh, expires_at: exp };
}

/** The backend's verify/register result -> a Supabase session (app parity: establishSessionFromOtp). */
export async function sessionFromResult(r: VerifyResult): Promise<Session | null> {
  if (r.session?.access_token && r.session.refresh_token) {
    return refreshSession(r.session.refresh_token).catch(() => ({
      access_token: r.session!.access_token!,
      refresh_token: r.session!.refresh_token!,
      expires_at: Math.floor(Date.now() / 1000) + 3000,
    }));
  }
  if (r.session_token) {
    const d = await post(`${SUPABASE_URL}/auth/v1/verify`, { type: 'magiclink', token_hash: r.session_token }, supabaseHeaders());
    return toSession(d);
  }
  return null;
}

/** The signed-in account behind a session: its id and the phone it was created with. */
export async function userFromSession(s: Session): Promise<{ id: string; phone: string | null }> {
  let res: Response;
  try {
    res = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
      headers: { ...supabaseHeaders(), Authorization: `Bearer ${s.access_token}` },
      signal: AbortSignal.timeout(10000),
      cache: 'no-store',
    });
  } catch {
    throw new ApiError('Network request failed', 503);
  }
  const d = ((await res.json().catch(() => null)) ?? {}) as Json;
  const id = String(d.id ?? '');
  if (!res.ok || !/^[0-9a-f-]{36}$/i.test(id)) throw new ApiError('Could not read the account.', res.ok ? 502 : res.status);
  const meta = (d.user_metadata ?? {}) as Json;
  const raw = String(meta.phone ?? d.phone ?? '').replace(/[^\d+]/g, '');
  const phone = raw ? (raw.startsWith('+') ? raw : `+${raw}`) : null;
  return { id, phone };
}

export async function refreshSession(refreshToken: string): Promise<Session> {
  const d = await post(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, { refresh_token: refreshToken }, supabaseHeaders());
  return toSession(d);
}

// ---------- Membership plans ----------

export interface Plan {
  id: string;
  plan_name: string;
  amount: string;
  original_amount: string | null;
  type: string;
  product_id: string;
  price_id: string;
}

/** Active yearly plans from the same `subscription` table the app reads. */
export async function yearlyPlans(): Promise<Plan[]> {
  const url = `${SUPABASE_URL}/rest/v1/subscription?select=id,plan_name,amount,original_amount,type,product_id,price_id&is_active=eq.true&type=eq.1year&order=sort_order`;
  const res = await fetch(url, { headers: supabaseHeaders(), next: { revalidate: 300 }, signal: AbortSignal.timeout(10000) });
  if (!res.ok) throw new ApiError('Could not load membership plans.', 502);
  return (await res.json()) as Plan[];
}

// ---------- iVeri payments (MEMBERSHIP context, as on passprive.com) ----------

const bearer = (s: Session) => ({ Authorization: `Bearer ${s.access_token}` });

export const iveriInitiate = (s: Session, plan: Plan, returnUrl: string) =>
  post(`${API}/api/payments/iveri/initiate`, {
    payment_context: 'MEMBERSHIP',
    platform: 'web',
    return_url: returnUrl,
    membership_payload: {
      plan_id: plan.id,
      plan_name: plan.plan_name.trim(),
      plan_type: plan.type,
      product_id: plan.product_id,
      price_id: plan.price_id,
      amount: Number(plan.amount),
      currency_code: 'MUR',
    },
  }, bearer(s));

export const iveriVerify = (s: Session, body: { session_id: string; merchant_trace?: string; status?: string }) =>
  post(`${API}/api/payments/iveri/verify`, body, bearer(s));

export const iveriActivate = (s: Session, sessionId: string) =>
  post(`${API}/api/payments/iveri/membership/success`, { session_id: sessionId }, bearer(s));

// Response-shape helpers, copied from passprive.com src/lib/utils/payment.ts.

function nested(p: Json): Json {
  return ((p?.payment_session ?? p?.session ?? p) as Json) ?? {};
}

export function resolveSessionId(p: Json): string {
  const s = nested(p);
  return String(s?.id ?? s?.session_id ?? p?.session_id ?? p?.id ?? '');
}

export function resolveMerchantTrace(p: Json): string {
  const s = nested(p);
  return String(s?.merchant_trace ?? s?.merchantTrace ?? p?.merchant_trace ?? p?.merchantTrace ?? '');
}

export function resolveGatewayUrl(p: Json): string {
  const s = nested(p);
  const keys = ['redirect_url', 'redirectUrl', 'payment_url', 'paymentUrl', 'hosted_url', 'hostedUrl', 'launch_url', 'launchUrl', 'gateway_url', 'gatewayUrl', 'url'];
  for (const k of keys) for (const o of [p, s]) if (typeof o?.[k] === 'string' && (o[k] as string).trim()) return (o[k] as string).trim();
  return '';
}

export function classifyPayment(d: Json): 'success' | 'pending' | 'failure' {
  if (d?.verified === true) return 'success';
  const status = String(d?.status ?? d?.payment_status ?? d?.transaction_status ?? d?.outcome ?? d?.inferred_outcome ?? d?.result ?? '').toLowerCase();
  if (['success', 'approved', 'completed', 'authorized', 'finalized', 'paid', 'verified_success'].includes(status)) return 'success';
  if (String(d?.gateway_status) === '0') return 'success';
  if (String(d?.result_description ?? '').toLowerCase() === 'approved') return 'success';
  if (['pending', 'processing', 'in_progress'].includes(status)) return 'pending';
  const auth = d?.authorization_code ?? d?.auth_code ?? d?.authCode;
  if (auth && !['failed', 'declined', 'error', 'cancelled'].includes(status)) return 'success';
  if (!status) return 'pending';
  return 'failure';
}
