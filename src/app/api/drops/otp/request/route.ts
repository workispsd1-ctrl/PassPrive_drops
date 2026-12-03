import { requestOtp } from '@/server/mock-backend';
import type { OtpRequestBody } from '@/lib/api-types';

// Step 1 of the redeem flow: validate the number, record consent, send the 6-digit SMS code.
export async function POST(req: Request) {
  const body = (await req.json()) as OtpRequestBody;
  const res = await requestOtp(body);
  return Response.json(res, { status: res.ok ? 200 : res.error === 'rate_limited' ? 429 : 400 });
}
