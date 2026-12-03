import { checkCode } from '@/server/mock-backend';
import type { CodeCheckBody } from '@/lib/api-types';

// Staff screen: look a code up. TODO: require the venue's session before answering.
export async function POST(req: Request) {
  const { digits } = (await req.json()) as CodeCheckBody;
  return Response.json(await checkCode(String(digits ?? '').replace(/\D/g, '').slice(0, 6)));
}
