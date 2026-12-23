import { registerDropMember } from '@/server/backend';
import type { DropRegisterBody } from '@/lib/api-types';

// New number after a verified SMS code: create the PassPrivé account, then issue the drop code.
export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as DropRegisterBody;
  const res = await registerDropMember(body);
  return Response.json(res, {
    status: res.ok ? 200 : res.error === 'server_error' ? 500 : res.error === 'expired' ? 401 : res.error === 'email_taken' ? 409 : 400,
    headers: { 'Cache-Control': 'no-store' },
  });
}
