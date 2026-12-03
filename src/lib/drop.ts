// Facts about the live drop that code (not just copy) depends on.
// Visible copy, including every [PLACEHOLDER], lives in the view files: search the code for "pp-ph".

export const DROP = {
  number: '01',
  merchant: 'CocoChill',
  /** Printed prefix of every promo code for this drop; staff only type the 6 digits after it. */
  codePrefix: 'COCO',
  /** Directions button. [CONFIRM] the pin with the venue. */
  directionsUrl: 'https://www.google.com/maps/search/?api=1&query=CocoChill%2C%20Pointe%20aux%20Canonniers%2C%20Mauritius',
  /** Version tag stored with every consent record; bump it whenever the consent wording changes. */
  consentVersion: '2026-11-drop01-v1',
} as const;

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

/** WhatsApp share link. It shares the page, never the visitor's code (each friend needs their own). */
export function whatsappShareUrl(): string {
  const text = `I just got a free mocktail code for CocoChill from PassPrivé. Early members only, limited codes. Get yours: ${SITE_URL}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

/** "COCO 482 917" -> ["COCO", "482", "917"] */
export function codeGroups(code: string): string[] {
  return code.trim().split(/\s+/);
}
