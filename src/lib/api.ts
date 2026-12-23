// Browser-side calls to the page's API routes. Every UI component goes through these functions.
import type {
  CheckoutBody, CheckoutResponse, ConfirmBody, ConfirmResponse, DropRegisterBody, DropRegisterResponse,
  MeResponse, MemberOtpRequestBody, MemberOtpRequestResponse, MemberOtpVerifyBody, MemberOtpVerifyResponse,
  MerchantInterestBody, MerchantInterestResponse, OtpRequestBody, OtpRequestResponse, OtpVerifyBody, OtpVerifyResponse,
  CodeStatusBody, CodeStatusResponse, PinRedeemBody, PinRedeemResponse,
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
  requestOtp: (b: OtpRequestBody) => post<OtpRequestBody, OtpRequestResponse>('/api/drops/otp/request', b),
  verifyOtp: (b: OtpVerifyBody) => post<OtpVerifyBody, OtpVerifyResponse>('/api/drops/otp/verify', b),
  redeemWithPin: (b: PinRedeemBody) => post<PinRedeemBody, PinRedeemResponse>('/api/drops/redeem-pin', b),
  codeStatus: (b: CodeStatusBody) => post<CodeStatusBody, CodeStatusResponse>('/api/drops/status', b),
  registerDrop: (b: DropRegisterBody) => post<DropRegisterBody, DropRegisterResponse>('/api/drops/register', b),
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
