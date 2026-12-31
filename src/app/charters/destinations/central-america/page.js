// /charters/destinations/central-america — page destination sur le modele Caribbean (client
// 2026-12-07) : hero video, cases (chacune ouvre la page de ses bateaux), Destinations by Region.
import { seo } from '@/lib/seoMeta';
import Link from 'next/link';
import VideoHero from '@/components/vibe/VideoHero';
import CentralAmericaEclat from './CentralAmericaEclat';
import CentralAmericaRegions from './CentralAmericaRegions';
import CentralAmericaRegionCards from './CentralAmericaRegionCards';
import CentralAmericaCta from './CentralAmericaCta';
import DestinationFaq from '../_shared/DestinationFaq';

// Titre et description Google (SEO etape 3, client 2026-11-01).
export const metadata = seo('/charters/destinations/central-america');
export const dynamic = 'force-dynamic';

// Hero video (client 2026-12-07), comme la page Arctic.
const HERO = '/media/client/2026-12-07/central-america-hero';

// Grille « Destinations by Region » (client 2026-11-17) au-dessus des bateaux.
export default function Page() {
  return (
    <>
      <div className="bg-[#26272a] text-[#acb0cd] overflow-x-clip">
        <VideoHero
          videoLandscape={`${HERO}/hero.mp4`}
          posterLandscape={`${HERO}/poster.jpg`}
          kicker="Qualityacht · Central America"
          title="Central America"
          subtitle="The Ultimate Luxury Yachting Destination"
          align="center"
          contentClassName="pt-[210px] md:pt-[190px]"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/request-quote"
              className="inline-flex min-h-[48px] max-w-full items-center justify-center text-center rounded-full border border-[#C0C0C0] bg-[#26272a] px-8 py-3.5 text-[13px] font-semibold uppercase tracking-[0.18em] text-[#c2622a] shadow-[0_0_18px_rgba(192,192,192,0.35)] transition-[border-color,box-shadow] duration-300 hover:border-[#c2622a] hover:shadow-[0_0_24px_rgba(194,98,42,0.45)] focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c2622a]"
            >
              Design Your Charter
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#C0C0C0] bg-[#26272a]/40 backdrop-blur-sm px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C0C0C0] transition-colors duration-300 hover:border-[#c2622a] hover:text-[#c2622a] focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c2622a]"
            >
              Contact a Broker
            </Link>
          </div>
        </VideoHero>
      </div>
      {/* Eclat (cartes flottantes), comme l'Arctic : juste sous le hero (client 2026-12-31). */}
      <CentralAmericaEclat />
      {/* Cases 12 colonnes (client 2026-12-06), au-dessus de Destinations by Region. */}
      <CentralAmericaRegionCards />
      <CentralAmericaRegions />
      {/* Liste des bateaux en bas de page retiree (client 2026-12-07), comme Caribbean :
          les bateaux sont dans les pages des cases. */}
      {/* Image du bas + CTA (client 2026-12-08), comme Arctic. */}
      <CentralAmericaCta />
      {/* FAQ, comme la page Caraibes (client 2026-12-30). */}
      <DestinationFaq />
    </>
  );
}
