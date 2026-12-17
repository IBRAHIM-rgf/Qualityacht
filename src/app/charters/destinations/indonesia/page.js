// /charters/destinations/indonesia — section « Destinations by Region » (client 2026-12-17) au-dessus
// de la liste des bateaux (inchangee).
import { seo } from '@/lib/seoMeta';
import YachtPageClient from '@/app/yachts/YachtPageClient';
import { fetchYachtsForDestination } from '@/lib/yachts';
import IndonesiaRegions from './IndonesiaRegions';


// Titre et description Google (SEO etape 3, client 2026-11-01).
export const metadata = seo('/charters/destinations/indonesia');
export const dynamic = 'force-dynamic';

export default async function Page() {
  const { yachts, totalYachts, filters } = await fetchYachtsForDestination('indian-ocean');

  return (
    <>
      <IndonesiaRegions />
      <YachtPageClient
        initialFilters={filters}
        initialData={yachts}
        totalYachts={totalYachts}
      />
    </>
  );
}
