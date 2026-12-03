import { me } from '@/server/membership';

export async function GET() {
  return Response.json(await me(), { headers: { 'Cache-Control': 'no-store' } });
}
