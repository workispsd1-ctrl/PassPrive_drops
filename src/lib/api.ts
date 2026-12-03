// Browser-side calls to the page's API routes. Every UI component goes through these functions.
import type {
  CheckoutBody, CheckoutResponse, CodeCheckBody, CodeCheckResponse, CodeRedeemBody, CodeRedeemResponse,
  MerchantInterestBody, MerchantInterestResponse, OtpRequestBody, OtpRequestResponse, OtpVerifyBody, OtpVerifyResponse,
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

export const api = {
  requestOtp: (b: OtpRequestBody) => post<OtpRequestBody, OtpRequestResponse>('/api/drops/otp/request', b),
  verifyOtp: (b: OtpVerifyBody) => post<OtpVerifyBody, OtpVerifyResponse>('/api/drops/otp/verify', b),
  checkCode: (b: CodeCheckBody) => post<CodeCheckBody, CodeCheckResponse>('/api/merchant/codes/check', b),
  redeemCode: (b: CodeRedeemBody) => post<CodeRedeemBody, CodeRedeemResponse>('/api/merchant/codes/redeem', b),
  undoRedeem: (b: CodeRedeemBody) => post<CodeRedeemBody, CodeRedeemResponse>('/api/merchant/codes/undo', b),
  merchantInterest: (b: MerchantInterestBody) => post<MerchantInterestBody, MerchantInterestResponse>('/api/merchant/interest', b),
  checkout: (b: CheckoutBody) => post<CheckoutBody, CheckoutResponse>('/api/membership/checkout', b),
};
