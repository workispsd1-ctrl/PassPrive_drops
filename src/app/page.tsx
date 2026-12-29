import { Hero } from '@/components/sections/hero/Hero';
import { Statement } from '@/components/sections/statement/Statement';
import { AppShow } from '@/components/sections/app-show/AppShow';
import { Faq } from '@/components/sections/faq/Faq';
import { Merchants } from '@/components/sections/merchants/Merchants';
import { SharedSymbols } from '@/components/shared/SharedSymbols';
import { dropDoors } from '@/server/drop-doors';
import './page.css';

/**
 * The landing page. Ground sequence: night hero, white 1-2-3 band, white statement,
 * navy app stage, white FAQ, night merchants, black footer.
 */
export default async function Home() {
  const doors = await dropDoors();
  return (
    <main className="pp main-root">
      <SharedSymbols />
      <Hero doors={doors} />
      <Statement />
      <AppShow />
      <Faq doors={doors} />
      <Merchants />
    </main>
  );
}
