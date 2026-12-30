// /charters/destinations/south-east-asia — cases South East Asia (client 2026-12-16) : chaque case
// ouvre la page de ses bateaux (admin : region « south-east-asia » + sous-region du pays).
// Hero video et image du bas + CTA (client 2026-12-20) : memes fichiers que East Asia (choix du client).
// Pas de liste de bateaux en bas de page (regle du client pour les pages destination,
// 2026-12-08) : les bateaux sont dans les pages des cases.
import { seo } from '@/lib/seoMeta';
import Link from 'next/link';
import VideoHero from '@/components/vibe/VideoHero';
import SouthEastAsiaRegionCards from './SouthEastAsiaRegionCards';
import SouthEastAsiaRegions from './SouthEastAsiaRegions';
import DestinationCta from '../_shared/DestinationCta';
import DestinationFaq from '../_shared/DestinationFaq';

// Titre et description Google (SEO etape 3, client 2026-11-01).
export const metadata = seo('/charters/destinations/south-east-asia');
export const dynamic = 'force-dynamic';

// Hero video : meme fichier que East Asia (client 2026-12-20).
const HERO = '/media/client/2026-12-17/east-asia-hero';

export default function Page() {
  return (
    <>
      <div className="bg-[#26272a] text-[#acb0cd] overflow-x-clip">
        <VideoHero
          videoLandscape={`${HERO}/hero.mp4`}
          posterLandscape={`${HERO}/poster.jpg`}
          kicker="Qualityacht · South East Asia"
          title="South East Asia"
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
      <SouthEastAsiaRegionCards />
      {/* Destinations by Region (client 2026-12-17), document du client. */}
      <SouthEastAsiaRegions />
      {/* Image du bas + CTA (client 2026-12-20). */}
      <DestinationCta photo="/media/client/2026-12-17/east-asia-cta/vietnam-fisherman-sunset.jpg" region="South East Asia" />
      {/* FAQ, comme la page Caraibes (client 2026-12-30). */}
      <DestinationFaq />
    </>
  );
}
