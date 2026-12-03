import { redeemCode } from '@/server/mock-backend';
import type { CodeRedeemBody } from '@/lib/api-types';

// Staff screen: mark a code as used. TODO: require the venue's session.
export async function POST(req: Request) {
  const { digits } = (await req.json()) as CodeRedeemBody;
  const res = await redeemCode(String(digits ?? ''));
  return Response.json(res, { status: res.ok ? 200 : 409 });
}
