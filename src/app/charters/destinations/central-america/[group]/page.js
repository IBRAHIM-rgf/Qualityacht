// /charters/destinations/central-america/<pays> — une page par case Central America
// (client 2026-12-07), meme modele que les cases Arctic (SubregionClient), avec les
// bateaux publies de ses sous-regions (admin : « Amérique Centrale » + sous-region).

import { notFound } from 'next/navigation';
import SubregionClient from '../../carabbean/_shared/SubregionClient';
import { CENTRAL_AMERICA_GROUPS } from '../centralAmericaGroups';
import { fetchTaggedYachtsForSubRegion } from '@/lib/yachts';

export const dynamic = 'force-dynamic';

const findGroup = (slug) => CENTRAL_AMERICA_GROUPS.find((g) => g.slug === slug) || null;

export async function generateMetadata({ params }) {
  const { group: slug } = await params;
  const g = findGroup(slug);
  return g ? {
    title: `${g.name} — Central America Yacht Charter | Qualityacht`,
    description: `Private yacht charters in ${g.name}, Central America. Browse the yachts available and request a quote for your dates.`,
  } : {};
}

export default async function CentralAmericaCountryPage({ params }) {
  const { group: slug } = await params;
  const g = findGroup(slug);
  if (!g) notFound();
  const config = {
    name: g.name,
    // Hero : photo floue de la case puis photo reelle en couleur, comme les cases (client 2026-12-21).
    heroImage: g.photoFiltered || g.photo,
    heroImageOriginal: g.photo,
    heroPosition: g.heroPosition,
    topIslands: g.places,
    fleetTitle: 'Yachts in Central America',
    hideCaribbeanDestination: true,
    guideArticle: '',
    titleLgClass: g.name.length > 20 ? 'lg:text-5xl' : 'lg:text-7xl',
  };
  try {
    // Plusieurs sous-regions par pays (ex. Panama Caribbean + Pacific) : bateaux reunis, sans doublon.
    const lists = await Promise.all(g.keys.map((k) => fetchTaggedYachtsForSubRegion('central-america', k)));
    const seen = new Set();
    const yachts = lists.flatMap((l) => l.yachts || []).filter((y) => !seen.has(y.id) && seen.add(y.id));
    return <SubregionClient {...config} initialData={yachts} totalYachts={yachts.length} />;
  } catch (error) {
    console.error('Central America country page error:', error);
    return <SubregionClient {...config} initialData={[]} totalYachts={0} />;
  }
}
