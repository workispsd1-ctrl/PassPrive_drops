import 'server-only';

/**
 * Appends a merchant lead to the "Merchant leads" Google Sheet through its Apps Script web app
 * (docs/merchant-leads-sheet.gs). Off unless MERCHANT_LEADS_SHEET_URL and _TOKEN are set.
 * Never throws: the lead is already saved in the database.
 */
export async function sendLeadToSheet(l: { business: string; name: string; phone: string; type: string | null; town: string }) {
  const url = process.env.MERCHANT_LEADS_SHEET_URL;
  const token = process.env.MERCHANT_LEADS_SHEET_TOKEN;
  if (!url || !token) return;
  const receivedAt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Indian/Mauritius', dateStyle: 'medium', timeStyle: 'short',
  }).format(new Date());
  const phone = `+230 ${l.phone.slice(0, 4)} ${l.phone.slice(4)}`;
  try {
    // Apps Script answers POST with a redirect to the result; fetch follows it.
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ token, receivedAt, business: l.business, name: l.name, phone, type: l.type ?? '', town: l.town }),
      signal: AbortSignal.timeout(8000),
      cache: 'no-store',
    });
    const out = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!out?.ok) console.error('[merchant/sheet]', res.status, out?.error ?? 'bad response');
  } catch (e) {
    console.error('[merchant/sheet]', e instanceof Error ? e.message : String(e));
  }
}
