// /charters/destinations/indonesia — cases Indonesia (client 2026-12-17) : chaque case ouvre la page
// de ses bateaux (admin : region « indonesia » + region / zones), puis « Destinations by Region ».
// Liste de bateaux en bas de page retiree (regle du client pour les pages destination, 2026-12-08) :
// les bateaux sont dans les pages des cases.
import { seo } from '@/lib/seoMeta';
import IndonesiaRegionCards from './IndonesiaRegionCards';
import IndonesiaRegions from './IndonesiaRegions';

// Titre et description Google (SEO etape 3, client 2026-11-01).
export const metadata = seo('/charters/destinations/indonesia');
export const dynamic = 'force-dynamic';

export default function Page() {
  return (
    <>
      <IndonesiaRegionCards />
      {/* Destinations by Region (client 2026-12-17). */}
      <IndonesiaRegions />
    </>
  );
}
