// /charters/destinations/western-mediterranean — « Destinations by Region » (client 2026-12-27) :
// cases (chaque case ouvre la page de ses bateaux), les 15 regions et leurs sous-regions,
// puis image du bas + CTA.
// Liste de bateaux retiree (regle du client pour les pages destination, 2026-12-08).
import { seo } from '@/lib/seoMeta';
import WestMedRegionCards from './WestMedRegionCards';
import WestMedRegions from './WestMedRegions';
import DestinationCta from '../_shared/DestinationCta';

// Titre et description Google (SEO etape 3, client 2026-11-01).
export const metadata = seo('/charters/destinations/western-mediterranean');
export const dynamic = 'force-dynamic';

export default function Page() {
  return (
    <>
      {/* Cases (client 2026-12-27) : chaque case ouvre la page de ses bateaux. */}
      <WestMedRegionCards />
      {/* Destinations by Region (client 2026-12-27). */}
      <WestMedRegions />
      {/* Image du bas + CTA (client 2026-12-27). */}
      <DestinationCta photo="/media/client/2026-12-27/west-med-cta/wedding-car.jpg" region="Western Mediterranean" />
    </>
  );
}
