// ══ /charters/pet-friendly/<destination> ══
// Pages Pet-Friendly par destination (client 2026-12-17) : meme presentation que
// /charters/pet-friendly/bahamas, texte adapte a chaque destination (petDestinations.js).
// Bahamas et Caribbean gardent leur propre page.
import { notFound } from 'next/navigation';
import PetFriendlyIntro from '../PetFriendlyIntro';
import PetCompanions from '../_companions/PetCompanions';
import { PET_DESTINATIONS, PET_DESTINATION_BY_SLUG } from '../petDestinations';

export const dynamicParams = false;

export function generateStaticParams() {
  return PET_DESTINATIONS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const d = PET_DESTINATION_BY_SLUG[slug];
  if (!d) return {};
  return {
    title: `Pet-Friendly Charter — ${d.title} | Qualityacht`,
    description: `Pet-friendly yacht charters in ${d.title}: entry rules for dogs and cats, documents and a dedicated team to plan your cruise with your companion.`,
  };
}

export default async function PetFriendlyDestinationPage({ params }) {
  const { slug } = await params;
  const d = PET_DESTINATION_BY_SLUG[slug];
  if (!d) notFound();
  return (
    <main className="bg-[#26272a]">
      <PetFriendlyIntro
        kicker="Pet-Friendly Charter"
        title={d.title}
        subtitle={d.subtitle}
        intro={d.intro}
        // Memes photos que la page Bahamas.
        heroImage="/media/client/pet-friendly/2026-10-05/hero-sleeping-cat.webp"
        heroAlt="White and tabby cat sleeping on a cushion"
        afterHeroImage={{ src: '/media/client/pet-friendly/2026-10-01/hero-beach-dogs.webp', alt: 'Young man standing in the sea at dusk with two white dogs' }}
      />
      <PetCompanions />
    </main>
  );
}
