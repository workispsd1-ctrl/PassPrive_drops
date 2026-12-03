import { merchantStats } from '@/server/backend';

// Staff screen: today's and total redemptions, and the latest five. TODO: require the venue's session.
export async function GET() {
  try {
    return Response.json(await merchantStats(), { headers: { 'Cache-Control': 'no-store' } });
  } catch (e) {
    console.error('[merchant/stats]', e);
    return Response.json(null, { status: 503 });
  }
}
