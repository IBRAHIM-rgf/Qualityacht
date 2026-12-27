// ══ /charters/pet-friendly/bahamas ══
// Page Pet-Friendly Bahamas (client 2026-10-01) : uniquement le hero et les
// 2 sections avec les 3 photos du client (deplaces depuis /charters/pet-friendly),
// titre adapte aux Bahamas, meme presentation que la page Pet-Friendly Caraibes.
import { seo } from '@/lib/seoMeta';
import PetFriendlyIntro from '../PetFriendlyIntro';
import PetCompanions from '../_companions/PetCompanions';
import PetEntryMap from '../_companions/PetEntryMap';

export const metadata = {
  ...seo('/charters/pet-friendly/bahamas'),
  title: 'Pet-Friendly Charter — The Bahamas | Qualityacht',
};

export default function PetFriendlyBahamasPage() {
  return (
    <main className="bg-[#26272a]">
      <PetFriendlyIntro
        kicker="Pet-Friendly Charter"
        title="The Bahamas"
        subtitle="Cruising the Islands, Together"
        // Hero du client (2026-10-05).
        heroImage="/media/client/pet-friendly/2026-10-05/hero-sleeping-cat.webp"
        heroAlt="White and tabby cat sleeping on a cushion"
        // Client 2026-12-27 : coins arrondis sur la photo du chat ; les 3 photos suivantes
        // (chiens sur la plage, Shiba, teckel) supprimees, les textes restent.
        heroRounded
        hideSectionPhotos
        stepsTwoColumns
      />
      {/* Planisphere juste sous « How to Book » (client 2026-12-27), puis Onboard Companions. */}
      <PetEntryMap />
      <PetCompanions mapBetween={false} />
    </main>
  );
}
