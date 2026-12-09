import { requestDropOtp } from '@/server/backend';
import type { OtpRequestBody } from '@/lib/api-types';

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as OtpRequestBody;
  const res = await requestDropOtp(body);
  return Response.json(res, { status: res.ok ? 200 : res.error === 'rate_limited' ? 429 : res.error === 'send_failed' ? 502 : 400 });
}
