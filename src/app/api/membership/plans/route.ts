import { plans } from '@/server/membership';

// Founding-membership prices, from the app's subscription plans.
export async function GET() {
  const res = await plans();
  return Response.json(res, { status: res.ok ? 200 : 503 });
}
