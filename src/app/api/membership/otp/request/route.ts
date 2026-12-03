import { requestCode } from '@/server/membership';
import type { MemberOtpRequestBody } from '@/lib/api-types';

// Checkout sign-in, step 1: text a code to the number (PassPrivé account login, same as the app).
export async function POST(req: Request) {
  const b = (await req.json().catch(() => ({}))) as Partial<MemberOtpRequestBody>;
  const res = await requestCode(String(b.phone ?? ''));
  return Response.json(res, { status: res.ok ? 200 : 400 });
}
