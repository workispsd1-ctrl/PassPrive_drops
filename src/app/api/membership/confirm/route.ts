import { confirmPayment } from '@/server/membership';
import type { ConfirmBody } from '@/lib/api-types';

// Back from iVeri: verify the payment, then activate the membership.
export async function POST(req: Request) {
  const b = (await req.json().catch(() => ({}))) as Partial<ConfirmBody>;
  const res = await confirmPayment({ sessionId: String(b.sessionId ?? ''), merchantTrace: String(b.merchantTrace ?? ''), status: String(b.status ?? '') });
  return Response.json(res, { status: res.ok ? 200 : 400 });
}
