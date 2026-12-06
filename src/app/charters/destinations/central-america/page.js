// /charters/destinations/central-america — bateaux publies dans l'admin avec la region « central-america »
// cochee (client 2026-11-01, comme Caribbean et Bahamas).
import { seo } from '@/lib/seoMeta';
import RegionYachtsPage from '../_shared/RegionYachtsPage';
import CentralAmericaRegions from './CentralAmericaRegions';
import CentralAmericaRegionCards from './CentralAmericaRegionCards';

// Titre et description Google (SEO etape 3, client 2026-11-01).
export const metadata = seo('/charters/destinations/central-america');
export const dynamic = 'force-dynamic';

// Grille « Destinations by Region » (client 2026-11-17) au-dessus des bateaux.
export default function Page() {
  return (
    <>
      {/* Cases 12 colonnes (client 2026-12-06), au-dessus de Destinations by Region. */}
      <CentralAmericaRegionCards />
      <CentralAmericaRegions />
      <RegionYachtsPage region="central-america" />
    </>
  );
}
