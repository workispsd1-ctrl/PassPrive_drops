import { merchantInterest } from '@/server/mock-backend';
import type { MerchantInterestBody } from '@/lib/api-types';

// "Want to be the next drop?" form.
export async function POST(req: Request) {
  const body = (await req.json()) as MerchantInterestBody;
  const res = await merchantInterest(body);
  return Response.json(res, { status: res.ok ? 200 : 400 });
}
