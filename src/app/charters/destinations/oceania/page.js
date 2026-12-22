// /charters/destinations/oceania — cases Oceania (client 2026-12-20) : chaque case ouvre la page
// de ses bateaux (admin : region « oceania » + sous-region), puis image du bas + CTA.
// Liste de bateaux en bas de page retiree (regle du client pour les pages destination,
// 2026-12-08) : les bateaux sont dans les pages des cases.
import { seo } from '@/lib/seoMeta';
import OceaniaRegionCards from './OceaniaRegionCards';
import OceaniaRegions from './OceaniaRegions';
import DestinationCta from '../_shared/DestinationCta';

// Titre et description Google (SEO etape 3, client 2026-11-01).
export const metadata = seo('/charters/destinations/oceania');
export const dynamic = 'force-dynamic';

export default function Page() {
  return (
    <>
      <OceaniaRegionCards />
      {/* Destinations by Region (client 2026-12-22). */}
      <OceaniaRegions />
      {/* Image du bas + CTA (client 2026-12-20). */}
      <DestinationCta photo="/media/client/2026-12-20/oceania-cta/tahiti-flower-crown.jpg" region="Oceania" />
    </>
  );
}
