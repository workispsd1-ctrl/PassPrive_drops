import { Hero } from '@/components/sections/hero/Hero';
import { Tiers } from '@/components/sections/tiers/Tiers';
import { Statement } from '@/components/sections/statement/Statement';
import { AppShow } from '@/components/sections/app-show/AppShow';
import { Partners } from '@/components/sections/partners/Partners';
import { Faq } from '@/components/sections/faq/Faq';
import { Merchants } from '@/components/sections/merchants/Merchants';
import { SharedSymbols } from '@/components/shared/SharedSymbols';
import { dropDoors } from '@/server/drop-doors';
import './page.css';

/**
 * The landing page. Ground sequence: night hero, white 1-2-3 band, peach membership, white statement,
 * navy app stage, peach partners, white FAQ, night merchants, black footer.
 */
export default async function Home() {
  const doors = await dropDoors();
  return (
    <main className="pp main-root">
      <SharedSymbols />
      <Hero doors={doors} />
      <Tiers />
      <Statement />
      <AppShow />
      <Partners />
      <Faq doors={doors} />
      <Merchants />
    </main>
  );
}
