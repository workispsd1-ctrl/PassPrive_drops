import { startCheckout } from '@/server/membership';
import type { CheckoutBody, Tier } from '@/lib/api-types';

// Founding membership: start the iVeri payment (same MEMBERSHIP flow as the app and passprive.com).
export async function POST(req: Request) {
  const b = (await req.json().catch(() => ({}))) as Partial<CheckoutBody>;
  const tier = (['starter', 'plus', 'black'] as Tier[]).find((t) => t === b.tier);
  if (!tier) return Response.json({ ok: false, error: 'Choose a membership.' }, { status: 400 });
  const res = await startCheckout(tier);
  return Response.json(res, { status: res.ok ? 200 : res.signIn ? 401 : 400 });
}
