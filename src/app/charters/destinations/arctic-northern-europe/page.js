// /charters/destinations/arctic-northern-europe — bateaux publies dans l'admin avec la region « northern-europe »
// cochee (client 2026-11-01, comme Caribbean et Bahamas).
import { seo } from '@/lib/seoMeta';
import RegionYachtsPage from '../_shared/RegionYachtsPage';
import NorthernEuropeRegionCards from './NorthernEuropeRegionCards';
import NorthernEuropeRegions from './NorthernEuropeRegions';

// Titre et description Google (SEO etape 3, client 2026-11-01).
export const metadata = seo('/charters/destinations/arctic-northern-europe');
export const dynamic = 'force-dynamic';

// Grille de 8 cases (client 2026-12-08) au-dessus des bateaux.
export default function Page() {
  return (
    <>
      <NorthernEuropeRegionCards />
      {/* Destinations by Region (client 2026-12-08), document du client. */}
      <NorthernEuropeRegions />
      <RegionYachtsPage region="northern-europe" />
    </>
  );
}
