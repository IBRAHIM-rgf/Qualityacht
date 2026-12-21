// /charters/destinations/south-east-asia/<pays> — une page par case South East Asia (client 2026-12-16),
// meme modele que Central America (SubregionClient), avec les bateaux publies de ses
// sous-regions (admin : « Asie du Sud-Est » + sous-region).

import { notFound } from 'next/navigation';
import SubregionClient from '../../carabbean/_shared/SubregionClient';
import { SOUTH_EAST_ASIA_GROUPS } from '../southEastAsiaGroups';
import { fetchTaggedYachtsForSubRegion } from '@/lib/yachts';

export const dynamic = 'force-dynamic';

const findGroup = (slug) => SOUTH_EAST_ASIA_GROUPS.find((g) => g.slug === slug) || null;

export async function generateMetadata({ params }) {
  const { group: slug } = await params;
  const g = findGroup(slug);
  return g ? {
    title: `${g.name} — South East Asia Yacht Charter | Qualityacht`,
    description: `Private yacht charters in ${g.name}, South East Asia. Browse the yachts available and request a quote for your dates.`,
  } : {};
}

export default async function SouthEastAsiaCountryPage({ params }) {
  const { group: slug } = await params;
  const g = findGroup(slug);
  if (!g) notFound();
  const config = {
    name: g.name,
    // Hero : photo floue de la case puis photo reelle en couleur, comme les cases (client 2026-12-21).
    heroImage: g.photoFiltered || g.photo,
    heroImageOriginal: g.photo,
    topIslands: g.places.map((p) => p[0]),
    fleetTitle: 'Yachts in South East Asia',
    hideCaribbeanDestination: true,
    guideArticle: '',
    titleLgClass: g.name.length > 20 ? 'lg:text-5xl' : 'lg:text-7xl',
  };
  try {
    // Plusieurs sous-regions par pays (ex. Panama Caribbean + Pacific) : bateaux reunis, sans doublon.
    const lists = await Promise.all(g.keys.map((k) => fetchTaggedYachtsForSubRegion('south-east-asia', k)));
    const seen = new Set();
    const yachts = lists.flatMap((l) => l.yachts || []).filter((y) => !seen.has(y.id) && seen.add(y.id));
    return <SubregionClient {...config} initialData={yachts} totalYachts={yachts.length} />;
  } catch (error) {
    console.error('South East Asia country page error:', error);
    return <SubregionClient {...config} initialData={[]} totalYachts={0} />;
  }
}
