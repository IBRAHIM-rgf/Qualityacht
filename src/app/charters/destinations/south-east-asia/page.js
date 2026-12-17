// /charters/destinations/south-east-asia — cases South East Asia (client 2026-12-16) : chaque case
// ouvre la page de ses bateaux (admin : region « south-east-asia » + sous-region du pays).
// Pas de liste de bateaux en bas de page (regle du client pour les pages destination,
// 2026-12-08) : les bateaux sont dans les pages des cases.
import { seo } from '@/lib/seoMeta';
import SouthEastAsiaRegionCards from './SouthEastAsiaRegionCards';
import SouthEastAsiaRegions from './SouthEastAsiaRegions';

// Titre et description Google (SEO etape 3, client 2026-11-01).
export const metadata = seo('/charters/destinations/south-east-asia');
export const dynamic = 'force-dynamic';

export default function Page() {
  return (
    <>
      <SouthEastAsiaRegionCards />
      {/* Destinations by Region (client 2026-12-17), document du client. */}
      <SouthEastAsiaRegions />
    </>
  );
}
