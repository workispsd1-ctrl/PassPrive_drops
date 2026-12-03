import { claim } from '@/server/backend';
import type { ClaimBody } from '@/lib/api-types';

// The redeem flow: validate the number, record consent, issue the promo code (or join the list when sold out).
export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as ClaimBody;
  const res = await claim(body);
  return Response.json(res, { status: res.ok ? 200 : res.error === 'server_error' ? 500 : 400 });
}
