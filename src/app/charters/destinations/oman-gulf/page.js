import { seo } from '@/lib/seoMeta';
import YachtPageClient from '@/app/yachts/YachtPageClient';
import { fetchYachtsForDestination } from '@/lib/yachts';
import OmanGulfRegionCards from './OmanGulfRegionCards';
import OmanGulfRegions from './OmanGulfRegions';


// Titre et description Google (SEO etape 3, client 2026-11-01).
export const metadata = seo('/charters/destinations/oman-gulf');
export const dynamic = 'force-dynamic';

// Cases + « Oman & The Gulf — Yacht Charter Destinations » (client 2026-12-08) au-dessus des bateaux.
export default async function Page() {
  const { yachts, totalYachts, filters } = await fetchYachtsForDestination('arabian-gulf');

  return (
    <>
      <OmanGulfRegionCards />
      <OmanGulfRegions />
      <YachtPageClient
        initialFilters={filters}
        initialData={yachts}
        totalYachts={totalYachts}
      />
    </>
  );
}
