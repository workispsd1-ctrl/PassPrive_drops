import { dropInfo } from '@/server/backend';

// Live drop facts (stock, dates, counts) from the Drop tab of the Google Sheet.
export async function GET() {
  try {
    return Response.json(await dropInfo(), { headers: { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60' } });
  } catch (e) {
    console.error('[drops/info]', e);
    return Response.json({ error: 'unavailable' }, { status: 503 });
  }
}
