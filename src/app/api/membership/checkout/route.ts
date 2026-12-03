import { checkout } from '@/server/mock-backend';
import type { CheckoutBody } from '@/lib/api-types';

// Founding membership: create the order and the payment session.
export async function POST(req: Request) {
  const body = (await req.json()) as CheckoutBody;
  const res = await checkout(body);
  return Response.json(res, { status: res.ok ? 200 : 400 });
}
