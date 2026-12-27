// /charters/destinations/pacific-ocean — Pacific Ocean (client 2026-12-27) : case remise,
// Hawaii retire d'Oceania et place ici. Meme modele que Oceania : hero, case(s) qui ouvrent
// la page de leurs bateaux, puis « Destinations by Region ». Pas de liste de bateaux en bas de
// page (regle du client pour les pages destination, 2026-12-08).
import { seo } from '@/lib/seoMeta';
import Link from 'next/link';
import VideoHero from '@/components/vibe/VideoHero';
import PacificRegionCards from './PacificRegionCards';
import PacificRegions from './PacificRegions';

// Titre et description Google (SEO etape 3, client 2026-11-01).
export const metadata = seo('/charters/destinations/pacific-ocean');
export const dynamic = 'force-dynamic';

// Hero : photo Hawaii (pas encore de video pour Pacific Ocean).
const HERO_PHOTO = '/media/client/2026-12-20/oceania-cards/hawaii.webp';

export default function Page() {
  return (
    <>
      <div className="bg-[#26272a] text-[#acb0cd] overflow-x-clip">
        <VideoHero
          posterLandscape={HERO_PHOTO}
          kicker="Qualityacht · Pacific Ocean"
          title="Pacific Ocean"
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
      <PacificRegionCards />
      {/* Destinations by Region (client 2026-12-27). */}
      <PacificRegions />
    </>
  );
}
