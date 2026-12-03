import { signOut } from '@/server/membership';

export async function POST() {
  await signOut();
  return Response.json({ ok: true });
}
