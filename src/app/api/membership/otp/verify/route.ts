import { verifyCode } from '@/server/membership';
import type { MemberOtpVerifyBody } from '@/lib/api-types';

// Checkout sign-in, step 2: check the code and sign the member in (session kept in an httpOnly cookie).
export async function POST(req: Request) {
  const b = (await req.json().catch(() => ({}))) as Partial<MemberOtpVerifyBody>;
  const res = await verifyCode(String(b.phone ?? ''), String(b.otp ?? ''));
  return Response.json(res, { status: res.ok ? 200 : 400 });
}
