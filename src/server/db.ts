import 'server-only';

const URL_ = (process.env.SUPABASE_URL ?? '').replace(/\/+$/, '');
const ANON_KEY = process.env.SUPABASE_ANON_KEY ?? '';
const SECRET = process.env.DROPS_DB_SECRET ?? '';

export const dbConfigured = () => !!URL_ && !!ANON_KEY && SECRET.length >= 32;

export async function rpc<T>(fn: string, args: Record<string, unknown> = {}, revalidate?: number): Promise<T> {
  if (!dbConfigured()) throw new Error('Database is not configured (SUPABASE_URL, SUPABASE_ANON_KEY, DROPS_DB_SECRET).');
  const res = await fetch(`${URL_}/rest/v1/rpc/${fn}`, {
    method: 'POST',
    headers: { apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ p_secret: SECRET, ...args }),
    signal: AbortSignal.timeout(10000),
    ...(revalidate ? { next: { revalidate } } : { cache: 'no-store' as const }),
  });
  if (!res.ok) throw new Error(`Database ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const text = await res.text();
  return (text ? JSON.parse(text) : null) as T;
}
