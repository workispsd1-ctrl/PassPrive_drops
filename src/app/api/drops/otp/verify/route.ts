import { verifyDropOtp } from '@/server/backend';
import type { OtpVerifyBody } from '@/lib/api-types';

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as OtpVerifyBody;
  const res = await verifyDropOtp(body);
  return Response.json(res, { status: res.ok ? 200 : res.error === 'server_error' ? 500 : 400 });
}
