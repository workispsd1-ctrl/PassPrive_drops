import { verifyOtp } from '@/server/mock-backend';
import type { OtpVerifyBody } from '@/lib/api-types';

// Step 2: check the SMS code, enrol the early member, issue the promo code (or join the list when sold out).
export async function POST(req: Request) {
  const body = (await req.json()) as OtpVerifyBody;
  const res = await verifyOtp(body);
  return Response.json(res, { status: res.ok ? 200 : res.error === 'server_error' ? 500 : 400 });
}
