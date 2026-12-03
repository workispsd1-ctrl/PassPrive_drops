import { redirect } from 'next/navigation';
import { MAIN_SITE_URL } from '@/lib/drop';

// The PassPrivé terms page on passprive.com covers the app, memberships and Drops.
export default function Page() {
  redirect(`${MAIN_SITE_URL}/terms`);
}
