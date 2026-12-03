// Google Sheet access through the PassPrivé Apps Script web app (NEXT_PUBLIC_LAUNCH_SHEET_URL),
// the same /exec URL the launch popup posts to. The script must be the upgraded version in
// docs/launch-sheet.gs, with the DROPS_TOKEN script property equal to DROPS_SHEET_TOKEN here.
// Server-only: the token never reaches the browser.
import 'server-only';

export type Cell = string | number | boolean;
export type Row = Cell[];

function env() {
  const url = process.env.LAUNCH_SHEET_URL || process.env.NEXT_PUBLIC_LAUNCH_SHEET_URL;
  const token = process.env.DROPS_SHEET_TOKEN;
  if (!url || !token) throw new Error('Google Sheet is not configured: set NEXT_PUBLIC_LAUNCH_SHEET_URL and DROPS_SHEET_TOKEN.');
  return { url, token };
}

export const sheetsConfigured = () =>
  !!((process.env.LAUNCH_SHEET_URL || process.env.NEXT_PUBLIC_LAUNCH_SHEET_URL) && process.env.DROPS_SHEET_TOKEN);

type Reply = { ok?: boolean; error?: string; tabs?: string[]; values?: Row[] };

async function parse(res: Response): Promise<Reply> {
  const text = await res.text();
  let data: Reply;
  try {
    data = JSON.parse(text) as Reply;
  } catch {
    // The original launch script answers the GET with plain text: it has not been upgraded yet.
    if (/launch capture is running/i.test(text)) {
      throw new Error('The Apps Script is the old launch-only version: install docs/launch-sheet.gs and redeploy.');
    }
    throw new Error(`Apps Script returned non-JSON (status ${res.status}). Check the deployment access is "Anyone".`);
  }
  if (!data.ok) throw new Error(`Apps Script: ${data.error ?? 'request failed'}`);
  return data;
}

async function get(params: Record<string, string>): Promise<Reply> {
  const { url, token } = env();
  const q = new URLSearchParams({ ...params, token });
  const res = await fetch(`${url}?${q}`, { redirect: 'follow', cache: 'no-store', signal: AbortSignal.timeout(20000) });
  return parse(res);
}

async function post(body: Record<string, unknown>): Promise<Reply> {
  const { url, token } = env();
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...body, token }),
    redirect: 'follow',
    cache: 'no-store',
    signal: AbortSignal.timeout(20000),
  });
  return parse(res);
}

/** Every row of a tab (header row included), as text. */
export async function readTab(tab: string): Promise<Row[]> {
  return (await get({ action: 'read', tab })).values ?? [];
}

/** Appends rows below the last row of a tab, stored as plain text. */
export async function appendRows(tab: string, rows: Row[]): Promise<void> {
  await post({ action: 'append', tab, rows });
}

/** Overwrites one row (1-based sheet row number, so the header is row 1). */
export async function updateRow(tab: string, rowNumber: number, row: Row): Promise<void> {
  await post({ action: 'update', tab, row: rowNumber, values: row });
}

let tabsChecked: Promise<void> | null = null;

/**
 * Creates any missing tab with its header row (and seed rows), so the sheet works the first time
 * the site uses it. Runs once per server instance. The launch popup's first tab is never touched.
 */
export function ensureTabs(tabs: Record<string, { header: string[]; seed?: Row[] }>): Promise<void> {
  tabsChecked ??= (async () => {
    const have = new Set((await get({ action: 'tabs' })).tabs ?? []);
    const missing = Object.keys(tabs).filter((t) => !have.has(t));
    if (!missing.length) return;
    await post({ action: 'addTabs', tabs: missing.map((title) => ({ title, rows: [tabs[title].header, ...(tabs[title].seed ?? [])] })) });
  })().catch((err) => {
    tabsChecked = null; // retry on the next request
    throw err;
  });
  return tabsChecked;
}
