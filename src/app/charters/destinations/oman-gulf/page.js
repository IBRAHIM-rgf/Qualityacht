import { seo } from '@/lib/seoMeta';
import OmanGulfRegionCards from './OmanGulfRegionCards';
import OmanGulfRegions from './OmanGulfRegions';
import DestinationCta from '../_shared/DestinationCta';

// Titre et description Google (SEO etape 3, client 2026-11-01).
export const metadata = seo('/charters/destinations/oman-gulf');
export const dynamic = 'force-dynamic';

// Cases + « Oman & The Gulf — Yacht Charter Destinations » (client 2026-12-08).
// Liste des bateaux en bas de page retiree (client 2026-12-08), comme Caribbean et
// Central America : les bateaux sont dans les pages des cases et des destinations.
export default function Page() {
  return (
    <>
      <OmanGulfRegionCards />
      <OmanGulfRegions />
      {/* Image du bas + CTA (client 2026-12-08) : photo de la mosquee du client. */}
      <DestinationCta photo="/media/client/2026-12-08/oman-gulf/gulf-mosque.webp" region="Oman & The Gulf" />
    </>
  );
}
