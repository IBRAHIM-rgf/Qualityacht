// /charters/destinations/east-asia — cases East Asia (client 2026-12-11) : chaque case ouvre
// la page de ses bateaux (admin : region « east-asia » + sous-regions du pays).
// Pas de liste de bateaux en bas de page (regle du client pour les pages destination,
// 2026-12-08) : les bateaux sont dans les pages des cases.
import { seo } from '@/lib/seoMeta';
import EastAsiaRegionCards from './EastAsiaRegionCards';
import DestinationCta from '../_shared/DestinationCta';

// Titre et description Google (SEO etape 3, client 2026-11-01).
export const metadata = seo('/charters/destinations/east-asia');
export const dynamic = 'force-dynamic';

export default function Page() {
  return (
    <>
      <EastAsiaRegionCards />
      {/* Image du bas + CTA (client 2026-12-13), comme Oman & The Gulf et Northern Europe. */}
      <DestinationCta photo="/media/client/2026-12-13/east-asia-cta/hong-kong-harbour.jpg" region="East Asia" />
    </>
  );
}
