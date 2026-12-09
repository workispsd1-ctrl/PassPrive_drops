import { codeStatus } from '@/server/backend';
import type { CodeStatusBody } from '@/lib/api-types';

// The guest's own code: has it been used yet? Answers only when the phone number owns the code.
export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as CodeStatusBody;
  return Response.json(await codeStatus(body), { headers: { 'Cache-Control': 'no-store' } });
}
