// /charters/destinations/arctic-northern-europe/<groupe> — une page par case Northern Europe
// (client 2026-12-08), meme modele que Central America (SubregionClient), avec les
// bateaux publies de la sous-region (admin : « Europe du Nord » + sous-region).

import { notFound } from 'next/navigation';
import SubregionClient from '../../carabbean/_shared/SubregionClient';
import { NORTHERN_EUROPE_GROUPS } from '../northernEuropeGroups';
import { fetchTaggedYachtsForSubRegion } from '@/lib/yachts';

export const dynamic = 'force-dynamic';

const findGroup = (slug) => NORTHERN_EUROPE_GROUPS.find((g) => g.slug === slug) || null;

export async function generateMetadata({ params }) {
  const { group: slug } = await params;
  const g = findGroup(slug);
  return g ? {
    title: `${g.name} — Northern Europe Yacht Charter | Qualityacht`,
    description: `Private yacht charters in ${g.name}, Northern Europe. Browse the yachts available and request a quote for your dates.`,
  } : {};
}

export default async function NorthernEuropeGroupPage({ params }) {
  const { group: slug } = await params;
  const g = findGroup(slug);
  if (!g) notFound();
  const config = {
    name: g.name,
    // Hero : photo floue de la case puis photo reelle en couleur, comme les cases (client 2026-12-21).
    heroImage: g.photoFiltered || g.photo,
    heroImageOriginal: g.photo,
    topIslands: g.places.slice(0, 6).map((p) => p[0]),
    fleetTitle: 'Yachts in Northern Europe',
    hideCaribbeanDestination: true,
    guideArticle: '',
    titleLgClass: g.name.length > 20 ? 'lg:text-5xl' : 'lg:text-7xl',
  };
  try {
    // Une sous-region par case.
    const lists = await Promise.all([fetchTaggedYachtsForSubRegion('northern-europe', g.key)]);
    const seen = new Set();
    const yachts = lists.flatMap((l) => l.yachts || []).filter((y) => !seen.has(y.id) && seen.add(y.id));
    return <SubregionClient {...config} initialData={yachts} totalYachts={yachts.length} />;
  } catch (error) {
    console.error('Northern Europe group page error:', error);
    return <SubregionClient {...config} initialData={[]} totalYachts={0} />;
  }
}
