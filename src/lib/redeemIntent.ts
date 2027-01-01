'use client';

/** Fired when something outside the deal tile (stories, FAQ, the number box) asks it to start the redeem flow. */
export const REDEEM_EVENT = 'pp:redeem';

export interface RedeemDetail {
  /** 8-digit Mauritius mobile typed in the floating number box: the phone step opens with it filled in. */
  phone?: string;
}

export function requestRedeem(detail: RedeemDetail = {}) {
  window.dispatchEvent(new CustomEvent<RedeemDetail>(REDEEM_EVENT, { detail }));
}
