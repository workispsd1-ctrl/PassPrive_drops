import { register } from '@/server/membership';
import type { RegisterBody } from '@/lib/api-types';

// Checkout sign-in, new numbers only: create the PassPrivé account (name and email), then sign in.
export async function POST(req: Request) {
  const b = (await req.json().catch(() => ({}))) as Partial<RegisterBody>;
  const res = await register(String(b.signupToken ?? ''), String(b.fullName ?? ''), String(b.email ?? ''));
  return Response.json(res, { status: res.ok ? 200 : 400 });
}
