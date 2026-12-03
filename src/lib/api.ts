// Browser-side calls to the page's API routes. Every UI component goes through these functions.
import type {
  CheckoutBody, CheckoutResponse, CodeCheckBody, CodeCheckResponse, CodeRedeemBody, CodeRedeemResponse, ConfirmBody, ConfirmResponse,
  MeResponse, MemberOtpRequestBody, MemberOtpRequestResponse, MemberOtpVerifyBody, MemberOtpVerifyResponse,
  MerchantInterestBody, MerchantInterestResponse, MerchantStats, ClaimBody, ClaimResponse,
  PlansResponse, RegisterBody, RegisterResponse,
} from './api-types';

async function post<TBody, TRes>(url: string, body: TBody): Promise<TRes> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  // Error responses carry a typed JSON body too; only a broken response throws.
  return (await res.json()) as TRes;
}

async function get<TRes>(url: string): Promise<TRes> {
  return (await (await fetch(url, { cache: 'no-store' })).json()) as TRes;
}

export const api = {
  claim: (b: ClaimBody) => post<ClaimBody, ClaimResponse>('/api/drops/claim', b),
  checkCode: (b: CodeCheckBody) => post<CodeCheckBody, CodeCheckResponse>('/api/merchant/codes/check', b),
  redeemCode: (b: CodeRedeemBody) => post<CodeRedeemBody, CodeRedeemResponse>('/api/merchant/codes/redeem', b),
  undoRedeem: (b: CodeRedeemBody) => post<CodeRedeemBody, CodeRedeemResponse>('/api/merchant/codes/undo', b),
  merchantStats: () => get<MerchantStats | null>('/api/merchant/stats'),
  merchantInterest: (b: MerchantInterestBody) => post<MerchantInterestBody, MerchantInterestResponse>('/api/merchant/interest', b),
  // Founding membership (PassPrivé account + iVeri)
  plans: () => get<PlansResponse>('/api/membership/plans'),
  me: () => get<MeResponse>('/api/membership/me'),
  signOut: () => post<object, { ok: true }>('/api/membership/signout', {}),
  memberOtpRequest: (b: MemberOtpRequestBody) => post<MemberOtpRequestBody, MemberOtpRequestResponse>('/api/membership/otp/request', b),
  memberOtpVerify: (b: MemberOtpVerifyBody) => post<MemberOtpVerifyBody, MemberOtpVerifyResponse>('/api/membership/otp/verify', b),
  register: (b: RegisterBody) => post<RegisterBody, RegisterResponse>('/api/membership/register', b),
  checkout: (b: CheckoutBody) => post<CheckoutBody, CheckoutResponse>('/api/membership/checkout', b),
  confirm: (b: ConfirmBody) => post<ConfirmBody, ConfirmResponse>('/api/membership/confirm', b),
};
