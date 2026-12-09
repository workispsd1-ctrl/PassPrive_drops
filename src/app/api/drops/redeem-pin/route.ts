import { redeemWithPin } from '@/server/backend';
import type { PinRedeemBody } from '@/lib/api-types';

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as PinRedeemBody;
  const res = await redeemWithPin(body);
  return Response.json(res, { status: res.ok ? 200 : res.error === 'server_error' ? 500 : res.error === 'locked' ? 429 : 400 });
}
