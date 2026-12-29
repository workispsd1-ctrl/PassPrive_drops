'use client';

/** Fired when something outside the deal tile (the stories viewer) asks it to start the redeem flow. */
export const REDEEM_EVENT = 'pp:redeem';

export function requestRedeem() {
  window.dispatchEvent(new Event(REDEEM_EVENT));
}
