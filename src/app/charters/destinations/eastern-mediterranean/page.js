// /charters/destinations/eastern-mediterranean — cases Eastern Mediterranean (client 2026-12-22) :
// chaque case ouvre la page de ses bateaux (admin : region « east-mediterranean » + sous-regions).
// Liste de bateaux en bas de page retiree (regle du client pour les pages destination,
// 2026-12-08) : les bateaux sont dans les pages des cases.
import { seo } from '@/lib/seoMeta';
import EasternMedRegionCards from './EasternMedRegionCards';

// Titre et description Google (SEO etape 3, client 2026-11-01).
export const metadata = seo('/charters/destinations/eastern-mediterranean');
export const dynamic = 'force-dynamic';

export default function Page() {
  return <EasternMedRegionCards />;
}
