import { undoRedeem } from '@/server/mock-backend';
import type { CodeRedeemBody } from '@/lib/api-types';

// Staff screen: undo a redemption (allow within 60 seconds). TODO: require the venue's session.
export async function POST(req: Request) {
  const { digits } = (await req.json()) as CodeRedeemBody;
  return Response.json(await undoRedeem(String(digits ?? '')));
}
