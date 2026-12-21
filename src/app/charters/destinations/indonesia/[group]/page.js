// /charters/destinations/indonesia/<region> — une page par case Indonesia (client 2026-12-17),
// meme modele que Central America (SubregionClient), avec les bateaux publies de ses
// sous-regions (admin : « Indonésie » + region / zones).

import { notFound } from 'next/navigation';
import SubregionClient from '../../carabbean/_shared/SubregionClient';
import { INDONESIA_GROUPS } from '../indonesiaGroups';
import { fetchTaggedYachtsForSubRegion } from '@/lib/yachts';

export const dynamic = 'force-dynamic';

const findGroup = (slug) => INDONESIA_GROUPS.find((g) => g.slug === slug) || null;

export async function generateMetadata({ params }) {
  const { group: slug } = await params;
  const g = findGroup(slug);
  return g ? {
    title: `${g.name} — Indonesia Yacht Charter | Qualityacht`,
    description: `Private yacht charters in ${g.name}, Indonesia. Browse the yachts available and request a quote for your dates.`,
  } : {};
}

export default async function IndonesiaRegionPage({ params }) {
  const { group: slug } = await params;
  const g = findGroup(slug);
  if (!g) notFound();
  const config = {
    name: g.name,
    // Hero : photo floue de la case puis photo reelle en couleur, comme les cases (client 2026-12-21).
    heroImage: g.photoFiltered || g.photo,
    heroImageOriginal: g.photo,
    topIslands: g.places.map((p) => p[0]),
    fleetTitle: 'Yachts in Indonesia',
    hideCaribbeanDestination: true,
    guideArticle: '',
    titleLgClass: g.name.length > 20 ? 'lg:text-5xl' : 'lg:text-7xl',
  };
  try {
    // Plusieurs sous-regions par pays (ex. Panama Caribbean + Pacific) : bateaux reunis, sans doublon.
    const lists = await Promise.all(g.keys.map((k) => fetchTaggedYachtsForSubRegion('indonesia', k)));
    const seen = new Set();
    const yachts = lists.flatMap((l) => l.yachts || []).filter((y) => !seen.has(y.id) && seen.add(y.id));
    return <SubregionClient {...config} initialData={yachts} totalYachts={yachts.length} />;
  } catch (error) {
    console.error('Indonesia region page error:', error);
    return <SubregionClient {...config} initialData={[]} totalYachts={0} />;
  }
}
